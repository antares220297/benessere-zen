(() => {
  'use strict';
  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const euro = cents => (cents / 100).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€';

  if (!HTMLScriptElement.supports?.('speculationrules')) {
    const prefetched = new Set();
    let hoverTimer;

    const prefetch = link => {
      if (!link || navigator.connection?.saveData || link.hasAttribute('download')) return;
      let url;
      try { url = new URL(link.href); } catch { return; }
      const path = url.pathname.replace(/^\/[a-z]{2}(?:-[a-z]{2})?(?=\/)/i, '');
      if (url.origin !== location.origin || !['https:', 'http:'].includes(url.protocol) ||
          /^\/(cart|checkout|account)/i.test(path) || /add/i.test(url.search)) return;
      url.hash = '';
      if (url.href === location.origin + location.pathname + location.search || prefetched.has(url.href)) return;
      prefetched.add(url.href);
      const hint = document.createElement('link');
      hint.rel = 'prefetch';
      hint.href = url.href;
      document.head.append(hint);
    };

    document.addEventListener('pointerenter', event => {
      if (!event.target.matches?.('a[href]') || event.pointerType === 'touch') return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => prefetch(event.target), 65);
    }, true);
    document.addEventListener('pointerleave', event => {
      if (event.target.matches?.('a[href]')) clearTimeout(hoverTimer);
    }, true);
    document.addEventListener('touchstart', event => {
      prefetch(event.target.closest?.('a[href]'));
    }, { passive: true });
  }

  const hoursNode = q('#bz-hours');
  const hours = hoursNode ? JSON.parse(hoursNode.textContent) : { note: '', free: 45, days: ['', '', '', '', '', '', ''], exceptions: '' };
  const parseRanges = value => String(value || '').split(',').flatMap(part => {
    const range = /^(\d{1,2}):([0-5]\d)\s*-\s*(\d{1,2}):([0-5]\d)$/.exec(part.trim());
    if (!range) return [];
    const [, startHour, startMinute, endHour, endMinute] = range.map(Number);
    const start = startHour * 60 + startMinute;
    const end = endHour * 60 + endMinute;
    return startHour < 24 && end <= 1440 && start < end ? [[start, end]] : [];
  }).sort((a, b) => a[0] - b[0]);
  const H = hours.days.map(parseRanges);
  const decemberRanges = parseRanges('09:30-12:30,16:00-19:30');
  const exceptions = String(hours.exceptions || '').split('\n').map(line => line.trim()).filter(Boolean);
  const DAYS = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const SHORT = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
  const fmt = m => String(Math.floor(m / 60)).padStart(1, '0').replace(/^0(\d)/, '$1') + ':' + String(m % 60).padStart(2, '0');
  const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

  function parts(date) {
    const values = formatter.formatToParts(date);
    const get = type => values.find(value => value.type === type).value;
    const y = +get('year'), mo = +get('month'), d = +get('day');
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), min: (+get('hour') % 24) * 60 + +get('minute'), y, mo, d };
  }
  function romeNow() {
    const override = params.get('now');
    if (override) {
      const local = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(override);
      if (local) {
        const year = +local[1], month = +local[2], day = +local[3], hour = +local[4], minute = +local[5];
        const date = new Date(Date.UTC(year, month - 1, day));
        return { day: date.getUTCDay(), min: hour * 60 + minute, y: year, mo: month, d: day };
      }
    }
    return parts(new Date());
  }
  function shiftDate(now, offset) {
    const date = new Date(Date.UTC(now.y, now.mo - 1, now.d + offset));
    return { day: date.getUTCDay(), y: date.getUTCFullYear(), mo: date.getUTCMonth() + 1, d: date.getUTCDate() };
  }
  function rangesFor(now) {
    const key = `${now.y}-${String(now.mo).padStart(2, '0')}-${String(now.d).padStart(2, '0')}`;
    const hit = exceptions.find(line => line === key || line.startsWith(key + ' '));
    if (hit) {
      const rest = hit.slice(key.length).trim();
      if (!rest || rest === 'closed' || rest === 'chiuso') return [];
      return parseRanges(rest);
    }
    const ranges = H[now.day] || [];
    if (!ranges.length && now.mo === 12 && now.d >= 1 && now.d <= 24) return decemberRanges;
    return ranges;
  }
  function status(now = romeNow()) {
    const ranges = rangesFor(now);
    const { day, min } = now;
    for (const [start, end] of ranges) {
      if (min >= start && min < end) {
        const closing = end - min <= 30;
        const state = closing ? 'Chiude alle ' + fmt(end) : 'Aperto ora';
        const more = closing ? '' : ' · chiude alle ' + fmt(end);
        return { open: true, closing, state, more, text: state + more, key: (closing ? 'closing-' : 'open-') + end, day, min, ranges };
      }
    }
    let next = ranges.find(([start]) => min < start);
    let when = 'oggi';
    if (!next) {
      for (let offset = 1; offset <= 7; offset++) {
        const date = shiftDate(now, offset);
        const nextRanges = rangesFor(date);
        if (nextRanges.length) { next = nextRanges[0]; when = DAYS[date.day]; break; }
      }
    }
    if (!next) return { open: false, closing: false, state: 'Chiuso', more: '', text: 'Chiuso', key: 'none', day, min, ranges };
    const more = ' · riapre ' + when + ' alle ' + fmt(next[0]);
    return { open: false, closing: false, state: 'Chiuso', more, text: 'Chiuso' + more, key: 'closed-' + when, day, min, ranges };
  }

  const badgeStates = new WeakMap();
  const badgeObservers = new WeakMap();
  function armBadgePulse(el) {
    const trigger = () => {
      const dot = q('.ob-dot', el);
      if (!dot) return;
      dot.classList.remove('ob-pulse');
      void dot.offsetWidth;
      dot.classList.add('ob-pulse');
    };
    if (!('IntersectionObserver' in window)) {
      trigger();
      return;
    }
    badgeObservers.get(el)?.disconnect();
    const obs = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      obs.disconnect();
      badgeObservers.delete(el);
      trigger();
    }, { threshold: 0.4 });
    badgeObservers.set(el, obs);
    obs.observe(el);
  }

  function paintBadges(now) {
    const s = status(now);
    qa('[data-open-badge]').forEach(el => {
      const full = el.dataset.openBadge === 'full';
      const showDetails = el.dataset.openBadge !== 'status';
      const hoursLabel = s.ranges.map(([start, end]) => {
        const text = fmt(start) + '–' + fmt(end);
        return s.min >= start && s.min < end ? '<b>' + text + '</b>' : text;
      }).join(' · ');
      const html = '<span class="ob-dot" aria-hidden="true"></span><span class="ob-state">' + s.state + '</span>' +
        (showDetails && s.more ? '<span class="ob-more' + (s.open ? '' : ' ob-next') + '">' + s.more.replace(/^ /, '\u00a0') + '</span>' : '') +
        (full && hoursLabel ? '<span class="ob-sep" aria-hidden="true"></span><span class="ob-hours">Oggi ' + hoursLabel + '</span>' : '');
      const previous = badgeStates.get(el);
      if (!previous || previous.html !== html) el.innerHTML = html;
      el.classList.toggle('closed', !s.open);
      el.classList.toggle('closing', s.closing);
      if (s.open && (!previous || previous.key !== s.key) && !reduced.matches && params.get('static') !== '1') {
        armBadgePulse(el);
      }
      badgeStates.set(el, { key: s.key, html });
    });
  }
  const chartDays = new WeakMap();
  function buildChart(el, now) {
    const first = !chartDays.has(el);
    const monday = shiftDate(now, -((now.day + 6) % 7));
    const columns = [1, 2, 3, 4, 5, 6, 0].map((day, index) => {
      const today = day === now.day;
      const ranges = rangesFor(shiftDate(monday, index));
      const bars = ranges.map(([start, end], slot) => {
        const label = fmt(start) + '–' + fmt(end);
        return '<div class="bw-slot" tabindex="0" aria-label="' + DAYS[day] + ': ' + label + '" style="--bw-top:' + ((start - 540) / 660 * 100) + '%;--bw-size:' + ((end - start) / 660 * 100) + '%;--bw-delay:' + ((index * 2 + slot) * 40) + 'ms"><span class="bw-bar"></span><span class="bw-time">' + label + '</span></div>';
      }).join('');
      const empty = ranges.length ? '' : '<span class="bw-closed">chiuso</span>';
      return '<div class="bw-day' + (today ? ' bw-today' : '') + '"><span class="bw-name">' + SHORT[day] + '</span><div class="bw-track">' + bars + empty + (today ? '<span class="bw-now" hidden><span></span></span>' : '') + '</div></div>';
    }).join('');
    el.innerHTML = '<p class="bw-heading">Questa settimana</p><div class="bw-plot" role="img" aria-label="Orari settimanali. ' + (q('[data-hours-summary]')?.textContent || hours.note) + '"><div class="bw-guides" aria-hidden="true">' + [540, 780, 1020, 1200].map(m => '<span style="--bw-guide:' + ((m - 540) / 660 * 100) + '%"><i>' + fmt(m) + '</i></span>').join('') + '</div><div class="bw-days">' + columns + '</div></div>';
    chartDays.set(el, now.d);
    el.classList.add('bw-ready');
  }
  function paintCharts(now) {
    qa('[data-week-chart]').forEach(el => {
      if (chartDays.get(el) !== now.d) buildChart(el, now);
      const line = q('.bw-now', el);
      if (!line) return;
      line.hidden = now.min < 540 || now.min > 1200;
      line.style.top = ((now.min - 540) / 660 * 100) + '%';
    });
  }
  function nextOpening(now) {
    const later = rangesFor(now).find(([start]) => now.min < start);
    if (later) return { offset: 0, start: later[0], day: now.day };
    for (let offset = 1; offset <= 7; offset++) {
      const date = shiftDate(now, offset);
      const ranges = rangesFor(date);
      if (ranges.length) return { offset, start: ranges[0][0], day: date.day };
    }
    return null;
  }
  function reopenLabel(next) {
    if (next.offset === 0) return 'oggi';
    if (next.offset === 1) return 'domani';
    return DAYS[next.day];
  }
  function paintShopState(now) {
    const info = q('.bz-shop-info');
    const state = q('[data-shop-state]');
    if (!info || !state) return;
    const s = status(now);
    let text = 'chiuso';
    if (s.open) {
      const range = s.ranges.find(([start, end]) => start <= s.min && s.min < end);
      text = 'aperto fino alle ' + fmt(range[1]);
    } else {
      const next = nextOpening(now);
      if (next) text = 'chiuso, riapre ' + reopenLabel(next) + ' alle ' + fmt(next.start);
    }
    if (state.textContent !== text) state.textContent = text;
    info.classList.toggle('is-open', s.open);
  }
  function paintHours() {
    const now = romeNow();
    paintBadges(now);
    paintCharts(now);
    paintShopState(now);
    qa('[data-shop-day]').forEach(row => {
      row.classList.toggle('is-today', Number(row.dataset.shopDay) === now.day);
    });
  }
  paintHours();
  setInterval(paintHours, 60000);

  qa('.bz-pills, .category-row').forEach(row => {
    const update = () => {
      const overflow = row.scrollWidth > row.clientWidth + 2;
      row.classList.toggle('is-overflowing', overflow);
      row.classList.toggle('is-end', overflow && row.scrollLeft + row.clientWidth >= row.scrollWidth - 4);
    };
    update();
    row.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
  });

  const desktopMenu = q('.bz-header-section .main-nav');
  const mobile = q('#bz-mobile');
  const toggle = q('[data-bz-burger]');
  const menuSection = toggle?.closest('.bz-header-section');
  const menuHeader = toggle?.closest('header');
  const desktop = matchMedia('(min-width:1024px)');
  const isMenuOpen = () => Boolean(menuSection?.classList.contains('is-menu-open'));

  const stickyChrome = q('.bz-chrome');
  let menuOpenScrollY = 0;

  function closeThirds(root) {
    if (!root) return;
    qa('.bz-menu-sub-toggle', root).forEach(button => {
      button.setAttribute('aria-expanded', 'false');
      const fold = document.getElementById(button.getAttribute('aria-controls'));
      fold?.classList.remove('is-open');
      fold?.setAttribute('inert', '');
    });
  }
  qa('#bz-mobile .bz-menu-fold').forEach(fold => fold.setAttribute('inert', ''));
  qa('#bz-mobile .bz-menu-sub-toggle').forEach(button => {
    const fold = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      const submenu = button.closest('.bz-menu-sub');
      const open = button.getAttribute('aria-expanded') === 'true';
      qa('.bz-menu-sub-toggle', submenu).forEach(other => {
        if (other === button) return;
        other.setAttribute('aria-expanded', 'false');
        const otherFold = document.getElementById(other.getAttribute('aria-controls'));
        otherFold?.classList.remove('is-open');
        otherFold?.setAttribute('inert', '');
      });
      button.setAttribute('aria-expanded', open ? 'false' : 'true');
      fold?.classList.toggle('is-open', !open);
      if (open) fold?.setAttribute('inert', '');
      else fold?.removeAttribute('inert');
    });
  });

  function closeGroups(menu, except) {
    if (!menu) return;
    qa('.bz-menu-group[open]', menu).forEach(group => {
      if (group !== except) group.open = false;
    });
  }
  [desktopMenu, mobile].filter(Boolean).forEach(menu => {
    qa('.bz-menu-group', menu).forEach(group => {
      group.addEventListener('toggle', () => {
        if (group.open) {
          closeGroups(menu, group);
          if (menu === desktopMenu) menuOpenScrollY = scrollY;
        } else {
          closeThirds(group);
        }
      });
    });
  });
  document.addEventListener('click', event => {
    if (!desktopMenu?.contains(event.target)) closeGroups(desktopMenu);
  });

  if (stickyChrome) {
    const syncChrome = () => {
      document.documentElement.style.setProperty('--bz-chrome-h', stickyChrome.getBoundingClientRect().height + 'px');
      stickyChrome.classList.toggle('is-scrolled', scrollY > 12);
      if (desktopMenu && q('.bz-menu-group[open]', desktopMenu) && Math.abs(scrollY - menuOpenScrollY) > 80) {
        closeGroups(desktopMenu);
      }
    };
    syncChrome();
    addEventListener('scroll', syncChrome, { passive: true });
  }

  function positionMobileMenu() {
    if (!isMenuOpen()) return;
    mobile.style.setProperty('--bz-menu-top', Math.max(0, menuHeader.getBoundingClientRect().bottom) + 'px');
  }

  function setMobileMenu(open, restoreFocus = true) {
    if (!mobile || !menuSection || isMenuOpen() === open) return;
    menuSection.classList.toggle('is-menu-open', open);
    document.body.classList.toggle('menu-locked', open);
    mobile.toggleAttribute('inert', !open);
    q('.brand', menuHeader)?.toggleAttribute('inert', open);
    mobile.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    if (open) {
      menuSection.setAttribute('role', 'dialog');
      menuSection.setAttribute('aria-modal', 'true');
      menuSection.setAttribute('aria-label', 'Menu mobile');
      positionMobileMenu();
    } else {
      menuSection.removeAttribute('role');
      menuSection.removeAttribute('aria-modal');
      menuSection.removeAttribute('aria-label');
      closeGroups(mobile);
      closeThirds(mobile);
      if (restoreFocus) toggle.focus({ preventScroll: true });
    }
  }
  toggle?.addEventListener('click', () => setMobileMenu(!isMenuOpen()));
  window.bzSetMobileMenu = setMobileMenu;
  mobile?.addEventListener('click', event => {
    if (event.target.closest('[data-bz-open-search]')) return;
    if (event.target.closest('a[href]')) setMobileMenu(false);
  });
  document.addEventListener('click', event => {
    if (!isMenuOpen()) return;
    if (toggle?.contains(event.target)) return;
    if (event.target.closest('#bz-mobile .menu-dialog, #bz-mobile .mobile-content')) return;
    setMobileMenu(false);
  });
  addEventListener('resize', positionMobileMenu);
  if (menuHeader && 'ResizeObserver' in window) new ResizeObserver(positionMobileMenu).observe(menuHeader);
  desktop.addEventListener('change', () => {
    closeGroups(desktopMenu);
    const wasOpen = isMenuOpen();
    setMobileMenu(false, !desktop.matches);
    if (wasOpen && desktop.matches) q('.brand', menuHeader)?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (isMenuOpen()) {
        event.preventDefault();
        setMobileMenu(false);
      }
      const openGroup = desktopMenu && q('.bz-menu-group[open]', desktopMenu);
      if (openGroup) {
        closeGroups(desktopMenu);
        q('summary', openGroup)?.focus();
      }
    }
    if (event.key === 'Tab' && isMenuOpen()) trapTab(event, menuSection);
  });

  function trapTab(event, root) {
    const items = qa('a[href], button:not(:disabled), summary, input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]', root)
      .filter(item => !item.closest('[inert]') && item.getClientRects().length &&
        getComputedStyle(item).visibility === 'visible');
    const first = items[0], last = items[items.length - 1];
    const active = document.activeElement;
    if (!items.includes(active) || (event.shiftKey ? active === first : active === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  }

  const overlay = q('.cart-overlay');
  const drawer = q('.drawer');
  let returnFocus;
  const routes = window.BZ || {};
  function findCartLine(surface, key) {
    return q('[data-cart-line][data-key="' + CSS.escape(key) + '"]', surface);
  }

  async function cartFetch(url, options) {
    for (let attempt = 0; ; attempt++) {
      const response = await fetch(url, options);
      if (response.status !== 429 || attempt === 2) return response;
      const retryAfter = response.headers.get('Retry-After');
      const wait = retryAfter && (/^\d+$/.test(retryAfter) ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - Date.now());
      const delay = Math.max(350 * 2 ** attempt, wait || 0);
      if (delay > 3000) return response;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  function postCart(url, payload, request = cartFetch) {
    return request(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  async function readCart() {
    const response = await cartFetch(routes.cart, { cache: 'no-store', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Cart unavailable', { cause: response.status });
    return response.json();
  }

  async function cartAfterChange(response) {
    if (response?.ok) {
      const cart = await response.json().catch(() => null);
      if (Array.isArray(cart?.items)) return cart;
    }
    return readCart();
  }

  function invalidRitualIds(items) {
    const groups = new Map();
    for (const item of items) {
      const id = item.properties?._bz_rituale;
      if (!id) continue;
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(item);
    }
    const invalid = new Set();
    for (const [id, lines] of groups) {
      const valid = lines.length === 3 && new Set(lines.map(line => line.variant_id)).size === 3 &&
        lines.every(line => line.quantity >= 1);
      if (!valid) invalid.add(id);
    }
    return invalid;
  }

  function withoutRitual(line) {
    const { _bz_rituale, _bz_rituale_n, ...properties } = line.properties || {};
    return properties;
  }

  async function clearRitualLine(cart, line) {
    const { key, quantity, variant_id: variantId } = line;
    const ritual = line.properties._bz_rituale;
    const sellingPlan = line.selling_plan_allocation?.selling_plan?.id;
    const properties = withoutRitual(line);
    const entries = Object.entries(properties);
    const matches = item => {
      if (item.variant_id !== variantId || item.selling_plan_allocation?.selling_plan?.id !== sellingPlan) return false;
      const other = withoutRitual(item);
      return Object.keys(other).length === entries.length && entries.every(([name, value]) => other[name] === value);
    };
    const cleanLines = state => state.items.filter(item => matches(item) &&
      (item.properties?._bz_rituale ?? '') === '' && (item.properties?._bz_rituale_n ?? '') === '');
    const originalLines = state => state.items.filter(item => matches(item) && (
      item.properties?._bz_rituale === ritual ||
      (!item.properties?._bz_rituale && item.properties?._bz_rituale_n &&
        (item.key === key || !cart.items.some(previous => previous.key === item.key)))
    ));
    const sum = lines => lines.reduce((total, item) => total + item.quantity, 0);
    const before = cleanLines(cart);
    const cleanQuantity = sum(before);
    const originalQuantity = sum(originalLines(cart));
    const replaced = state => sum(cleanLines(state)) === cleanQuantity + quantity &&
      sum(originalLines(state)) === originalQuantity - quantity;
    const findOriginal = state => {
      const candidates = originalLines(state).filter(item => item.quantity === quantity);
      return candidates.find(item => item.key === key) || (candidates.length === 1 ? candidates[0] : null);
    };

    // Shopify can't replace an existing properties object with an empty object.
    const response = await postCart(routes.change, {
      id: key, quantity, properties: entries.length ? properties : { _bz_rituale: '', _bz_rituale_n: '' }
    }).catch(() => null);
    if (response?.status === 429) throw new Error('Cart rate limited', { cause: 429 });
    let updated = await cartAfterChange(response);
    if (replaced(updated)) return updated;
    if (!findOriginal(updated)) throw new Error('Ritual line unavailable');

    // Verify the replacement was added in full before removing the tagged line.
    const replacement = { id: variantId, quantity, properties };
    if (sellingPlan) replacement.selling_plan = sellingPlan;
    const added = await postCart(routes.add, { items: [replacement] }).catch(() => null);
    if (added?.status === 429) throw new Error('Cart rate limited', { cause: 429 });
    updated = await readCart();
    const original = findOriginal(updated);
    let removed;
    if (original && sum(cleanLines(updated)) === cleanQuantity + quantity) {
      removed = await postCart(routes.change, { id: original.key, quantity: 0 }).catch(() => null);
      updated = await cartAfterChange(removed);
      if (replaced(updated)) return updated;
    }

    // An add can be partial. Undo the extra units if the tagged line is still present.
    const after = cleanLines(updated);
    const extra = sum(after) - cleanQuantity;
    if (extra > 0 && extra <= quantity && sum(originalLines(updated)) === originalQuantity) {
      const changed = after.filter(item => item.quantity - (before.find(previous => previous.key === item.key)?.quantity || 0) === extra);
      const rollback = after.length === 1 ? after[0] : changed.length === 1 ? changed[0] : null;
      if (rollback) await postCart(routes.change, { id: rollback.key, quantity: rollback.quantity - extra }).catch(() => {});
    }
    throw new Error('Ritual line cleanup failed', { cause: removed?.status });
  }

  async function clearInvalidRituals(cart) {
    const invalid = invalidRitualIds(cart.items);
    const isInvalid = item => invalid.has(item.properties?._bz_rituale);
    const failed = new Set();
    const attempts = cart.items.filter(isInvalid).length;
    for (let attempt = 0; attempt < attempts; attempt++) {
      const line = cart.items.find(item => isInvalid(item) && !failed.has(item.key));
      if (!line) break;
      try {
        cart = await clearRitualLine(cart, line);
      } catch (error) {
        if (error.cause === 429) throw error;
        failed.add(line.key);
        cart = await readCart();
      }
    }
    if (failed.size || cart.items.some(isInvalid)) throw new Error('Ritual cart cleanup failed');
  }

  // Carrello laterale: barra della spedizione gratuita e «Abbinalo con»
  const shipGet = key => { try { return sessionStorage.getItem(key); } catch { return null; } };
  const shipSet = (key, value) => { try { sessionStorage.setItem(key, value); } catch {} };

  // Il riempimento riparte dall'ultimo valore mostrato (bzShipP) e arriva al nuovo, solo con scaleX.
  function animateShipping() {
    if (!overlay || overlay.hidden) return;
    const bar = q('[data-cart-content] [data-shipping]');
    const track = bar && q('.track', bar);
    if (!track) return;
    const next = track.style.getPropertyValue('--p').trim() || '0';
    const prev = shipGet('bzShipP');
    const prevDone = shipGet('bzShipDone');
    const done = bar.dataset.reached === '1' ? '1' : '0';
    shipSet('bzShipP', next);
    shipSet('bzShipDone', done);
    if (reduced.matches) return;
    if (prev != null && prev !== next) {
      track.style.setProperty('--p', prev);
      void track.offsetWidth;
      track.style.setProperty('--p', next);
    }
    if (prevDone != null && prevDone !== done) q('.shipping__ic', bar)?.classList.add('is-swap');
  }

  let abbSeq = 0;
  let abbPending = Promise.resolve();

  async function fetchAbbSlot(sectionId, seed, intent) {
    const url = new URL(routes.recs, location.origin);
    url.searchParams.set('section_id', sectionId);
    url.searchParams.set('product_id', seed);
    url.searchParams.set('limit', '8');
    url.searchParams.set('intent', intent);
    if (params.get('preview_theme_id')) url.searchParams.set('preview_theme_id', params.get('preview_theme_id'));
    const response = await cartFetch(url, { cache: 'no-store' });
    if (!response.ok) return null;
    const html = new DOMParser().parseFromString(await response.text(), 'text/html');
    return q('[data-bz-abb-slot]', html);
  }

  // Le raccomandazioni Shopify si leggono solo rendendo la sezione dall'endpoint dedicato: qui le prendo
  // (complementary, poi related se ne restano meno di 2) e rimpiazzo il punto di innesto della lista.
  function loadAbbinalo(force = false) {
    const content = q('[data-cart-content]');
    const seed = content?.dataset.abbSeed;
    if (!content || !seed || !routes.recs) return abbPending;
    const key = [seed, content.dataset.itemCount, content.dataset.totalPrice].join('|');
    if (!force && content.dataset.abbLoaded === key) return abbPending;
    content.dataset.abbLoaded = key;
    const seq = ++abbSeq;
    abbPending = (async () => {
      try {
        const slot = q('[data-bz-abb-slot]', content);
        if (!slot || slot.dataset.abbSkip === '1' || Number(slot.dataset.abbN) >= 1 || content.dataset.abbDone === '1') return;
        let best = await fetchAbbSlot(content.dataset.cartSectionId, seed, 'complementary');
        if (!best || Number(best.dataset.abbN) < 1) {
          const related = await fetchAbbSlot(content.dataset.cartSectionId, seed, 'related');
          if (related && (!best || Number(related.dataset.abbN) > Number(best.dataset.abbN))) best = related;
        }
        const current = q('[data-cart-content] [data-bz-abb-slot]');
        if (seq !== abbSeq || !best || !current || q('[data-cart-content]').dataset.abbSeed !== seed) return;
        if (current.innerHTML.trim() === best.innerHTML.trim()) return;
        current.dataset.abbN = best.dataset.abbN;
        current.replaceChildren(...best.childNodes);
      } catch {}
    })();
    return abbPending;
  }

  function abbAnnounce(text) {
    let live = q('[data-bz-abb-live]');
    if (!live) {
      live = document.createElement('span');
      live.className = 'abb__live';
      live.setAttribute('aria-live', 'polite');
      live.setAttribute('data-bz-abb-live', '');
      drawer?.append(live);
    }
    live.textContent = '';
    setTimeout(() => { live.textContent = text; }, 50);
  }

  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-bz-abb-add]');
    if (!button || button.disabled || button.getAttribute('aria-busy') === 'true') return;
    event.preventDefault();
    const row = button.closest('.abb__item');
    const index = row ? [...row.parentElement.children].indexOf(row) : 0;
    const name = button.dataset.bzAbbName || '';
    qa('.abb__err', row?.parentElement).forEach(node => node.remove());
    button.setAttribute('aria-busy', 'true');
    button.disabled = true;
    let ok = false;
    try {
      const payload = await window.bzAddProductItems([{ id: Number(button.dataset.bzAbbAdd), quantity: 1 }]);
      ok = Boolean(payload) && !payload.status && !payload.description;
    } catch {}
    if (!ok) {
      button.disabled = false;
      button.removeAttribute('aria-busy');
      if (row?.isConnected) {
        const error = document.createElement('p');
        error.className = 'abb__err';
        error.setAttribute('role', 'alert');
        error.textContent = 'Impossibile aggiungere al carrello. Verifica la disponibilità e riprova.';
        row.append(error);
      }
      return;
    }
    await abbPending;
    const content = q('[data-cart-content]');
    if (content) content.dataset.abbDone = '1';
    abbAnnounce('Aggiunto al carrello: ' + name);
    if (!overlay || overlay.hidden) return;
    const buttons = qa('[data-cart-content] .abb__add');
    const target = buttons[Math.min(index, buttons.length - 1)] || q('[data-cart-content] .abb h3');
    target?.focus({ preventScroll: true });
  });

  function motionMs(name, fallback) {
    const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  }
  function motionEase(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }
  const cartVisual = new Map();
  const cartNorm = value => String(value ?? '').replace(/\s+/g, ' ').trim();
  function cartMotionKey(surface, part) {
    return (surface.dataset.cartSectionId || 'cart') + '|' + part;
  }
  function cartShown(key, fallback) {
    const entry = cartVisual.get(key);
    if (!entry?.running) return fallback;
    const progress = Math.min(1, (performance.now() - entry.t0) / entry.dur);
    return progress < 0.5 ? entry.from : entry.to;
  }
  function lineQtyField(row) {
    return q('input[data-cart-qty]', row);
  }
  function linePriceField(row) {
    return q('.cart-line-price__now, .item-total', row);
  }
  function cartTotalField(surface) {
    return q('[data-cart-total], #cart-total', surface);
  }
  function snapshotCartMotion(surface) {
    const lines = new Map();
    qa('[data-cart-line][data-key]', surface).forEach(row => {
      const key = row.dataset.key;
      const price = linePriceField(row);
      lines.set(key, {
        qty: String(cartShown(cartMotionKey(surface, 'qty:' + key), row.dataset.quantity || '')),
        price: cartShown(cartMotionKey(surface, 'price:' + key), price ? price.textContent : ''),
        top: row.getBoundingClientRect().top
      });
    });
    const total = cartTotalField(surface);
    const extras = [];
    qa('[data-shipping], .shipping, .abb, .cart-foot', surface).forEach(el => {
      const id = el.matches('[data-shipping], .shipping') ? 'ship' : el.matches('.abb') ? 'abb' : 'foot';
      if (!extras.some(item => item.id === id)) extras.push({ id, top: el.getBoundingClientRect().top });
    });
    return {
      lines,
      total: cartShown(cartMotionKey(surface, 'total'), total ? total.textContent : ''),
      extras
    };
  }
  function finishCartVisual(key, value) {
    cartVisual.set(key, { from: value, to: value, t0: 0, dur: 1, running: false });
  }
  function rollCartValue(el, from, to, dir, key) {
    if (!el || !dir || cartNorm(from) === cartNorm(to)) return;
    const rect = el.getBoundingClientRect();
    if (rect.height < 1) return;
    const dur = motionMs('--bz-dur-ui', 260);
    const ease = motionEase('--bz-ease-standard', 'cubic-bezier(.2,0,0,1)');
    const cs = getComputedStyle(el);
    const isInput = el instanceof HTMLInputElement;
    const view = document.createElement('span');
    view.dataset.bzRoll = '';
    view.setAttribute('aria-hidden', 'true');
    view.style.display = 'block';
    view.style.overflow = 'hidden';
    view.style.pointerEvents = 'none';
    view.style.height = rect.height + 'px';
    const track = document.createElement('span');
    track.style.display = 'block';
    const makeLine = text => {
      const line = document.createElement('span');
      line.textContent = text;
      line.style.display = 'flex';
      line.style.alignItems = 'center';
      line.style.justifyContent = cs.textAlign === 'center' || isInput ? 'center' : 'flex-start';
      line.style.height = rect.height + 'px';
      line.style.font = cs.font;
      line.style.letterSpacing = cs.letterSpacing;
      line.style.color = cs.color;
      line.style.whiteSpace = 'nowrap';
      return line;
    };
    const rising = dir > 0;
    const oldLine = makeLine(from);
    const newLine = makeLine(to);
    track.append(rising ? oldLine : newLine, rising ? newLine : oldLine);
    view.append(track);
    const fromY = rising ? 0 : -rect.height;
    const toY = rising ? -rect.height : 0;
    if (isInput) {
      const host = el.parentElement;
      if (!host) return;
      const hostRect = host.getBoundingClientRect();
      const borderLeft = el.offsetParent === host ? el.offsetLeft : rect.left - hostRect.left;
      const borderTop = el.offsetParent === host ? el.offsetTop : rect.top - hostRect.top;
      view.style.position = 'absolute';
      view.style.left = borderLeft + 'px';
      view.style.top = borderTop + 'px';
      view.style.width = (el.offsetParent === host ? el.offsetWidth : rect.width) + 'px';
      view.style.height = (el.offsetParent === host ? el.offsetHeight : rect.height) + 'px';
      el.style.color = 'transparent';
      el.style.webkitTextFillColor = 'transparent';
      host.append(view);
    } else {
      const previousLabel = el.getAttribute('aria-label');
      el.dataset.bzRollLabel = previousLabel == null ? '' : previousLabel;
      el.setAttribute('aria-label', cartNorm(to));
      el.style.overflow = 'hidden';
      el.style.height = rect.height + 'px';
      el.style.width = rect.width + 'px';
      el.replaceChildren(view);
    }
    cartVisual.set(key, { from, to, t0: performance.now(), dur, running: true });
    const anim = track.animate(
      [{ transform: `translateY(${fromY}px)` }, { transform: `translateY(${toY}px)` }],
      { duration: dur, easing: ease, fill: 'forwards' }
    );
    oldLine.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing: ease, fill: 'forwards' });
    newLine.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing: ease, fill: 'forwards' });
    anim.onfinish = () => {
      finishCartVisual(key, to);
      if (!el.isConnected) return;
      if (isInput) {
        view.remove();
        el.style.color = '';
        el.style.webkitTextFillColor = '';
      } else {
        el.style.overflow = '';
        el.style.height = '';
        el.style.width = '';
        el.textContent = to;
        if (el.dataset.bzRollLabel) el.setAttribute('aria-label', el.dataset.bzRollLabel);
        else el.removeAttribute('aria-label');
        delete el.dataset.bzRollLabel;
      }
    };
  }
  function flipCartNode(el, dy) {
    if (!el || Math.abs(dy) < 0.5) return;
    el.getAnimations().forEach(animation => animation.cancel());
    el.animate(
      [{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }],
      { duration: motionMs('--bz-dur-ui', 260), easing: motionEase('--bz-ease-standard', 'cubic-bezier(.2,0,0,1)') }
    );
  }
  function playCartMotion(surface, snap) {
    if (reduced.matches || !snap) return;
    const nextLines = new Map();
    qa('[data-cart-line][data-key]', surface).forEach(row => {
      const price = linePriceField(row);
      nextLines.set(row.dataset.key, {
        row,
        qty: String(row.dataset.quantity || ''),
        price: price ? price.textContent : ''
      });
    });
    let delta = 0;
    snap.lines.forEach((prev, key) => {
      const next = nextLines.get(key);
      delta += next ? Number(next.qty) - Number(prev.qty) : -Number(prev.qty);
    });
    nextLines.forEach((next, key) => {
      if (!snap.lines.has(key)) delta += Number(next.qty);
    });
    const dir = delta > 0 ? 1 : delta < 0 ? -1 : 0;
    nextLines.forEach((next, key) => {
      const prev = snap.lines.get(key);
      if (!prev) return;
      const rowDir = Number(next.qty) > Number(prev.qty) ? 1 : Number(next.qty) < Number(prev.qty) ? -1 : dir;
      const qtyEl = lineQtyField(next.row);
      if (qtyEl && cartNorm(prev.qty) !== cartNorm(next.qty)) {
        rollCartValue(qtyEl, prev.qty, next.qty, rowDir || (Number(next.qty) > Number(prev.qty) ? 1 : -1), cartMotionKey(surface, 'qty:' + key));
      }
      const priceEl = linePriceField(next.row);
      if (priceEl && cartNorm(prev.price) !== cartNorm(next.price)) {
        rollCartValue(priceEl, prev.price, next.price, rowDir || dir || 1, cartMotionKey(surface, 'price:' + key));
      }
      flipCartNode(next.row, prev.top - next.row.getBoundingClientRect().top);
    });
    const total = cartTotalField(surface);
    const nextTotal = total ? total.textContent : '';
    if (total && snap.total && cartNorm(snap.total) !== cartNorm(nextTotal) && dir) {
      rollCartValue(total, snap.total, nextTotal, dir, cartMotionKey(surface, 'total'));
    }
    snap.extras.forEach(item => {
      const el = item.id === 'ship' ? q('[data-shipping], .shipping', surface)
        : item.id === 'abb' ? q('.abb', surface)
        : q('.cart-foot', surface);
      if (el) flipCartNode(el, item.top - el.getBoundingClientRect().top);
    });
  }

  async function refreshCart() {
    const surfaces = qa('[data-cart-section-id]');
    if (!surfaces.length) return;
    const url = new URL(location.href);
    url.searchParams.delete('section_id');
    url.searchParams.set('sections', surfaces.map(surface => surface.dataset.cartSectionId).join(','));
    const response = await cartFetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Cart sections unavailable');
    const sections = await response.json();
    const updates = surfaces.map(surface => {
      const id = surface.dataset.cartSectionId;
      const html = new DOMParser().parseFromString(sections[id] || '', 'text/html');
      return q('[data-cart-section-id="' + CSS.escape(id) + '"]', html);
    });
    if (updates.some(update => !update)) throw new Error('Cart section missing');

    surfaces.forEach((surface, i) => {
      const update = updates[i];
      const active = document.activeElement;
      const row = active?.closest('[data-cart-line]');
      const restoreFocus = row && surface.contains(row);
      const oldRows = restoreFocus ? qa('[data-cart-line]', surface) : [];
      const scroll = q('.cart-scroll', surface) || surface.closest('.drawer') || q('.bz-drawer__scroll', surface);
      const top = scroll?.scrollTop;
      const motion = snapshotCartMotion(surface);
      surface.replaceChildren(...update.childNodes);
      const nextScroll = surface.matches('#CartDrawer')
        ? q('.bz-drawer__scroll', surface)
        : q('.cart-scroll', surface) || q('.bz-drawer__scroll', surface);
      if (nextScroll && top != null) nextScroll.scrollTop = top;
      if (restoreFocus) {
        const rows = qa('[data-cart-line]', surface);
        const nextRow = findCartLine(surface, row.dataset.key) || rows[Math.min(oldRows.indexOf(row), rows.length - 1)];
        const selector = active.hasAttribute('data-cart-remove') ? '[data-cart-remove]' :
          '[data-cart-delta="' + CSS.escape(active.dataset.cartDelta || '') + '"]:not(:disabled)';
        const next = nextRow ? q(selector, nextRow) || q('[data-cart-delta="1"]', nextRow) : q('a', surface);
        next?.focus({ preventScroll: true });
      }
      playCartMotion(surface, motion);
    });

    const updated = updates.find(update => update.matches('[data-cart-content]'));
    if (!updated) return;
    paintBadges(romeNow());
    const live = q('[data-cart-content]');
    live.dataset.itemCount = updated.dataset.itemCount;
    live.dataset.totalPrice = updated.dataset.totalPrice;
    live.dataset.abbSeed = updated.dataset.abbSeed || '';
    animateShipping();
    loadAbbinalo(true);
    const itemCount = Number(updated.dataset.itemCount);
    const count = q('[data-cart-count]');
    if (count) {
      count.textContent = String(itemCount);
      count.hidden = itemCount < 1;
    }
    const label = q('[data-bz-header-cart]');
    if (label) label.setAttribute('aria-label', label.dataset.bzHeaderCart + (itemCount ? ', ' + itemCount + (itemCount === 1 ? ' pezzo' : ' pezzi') : ''));
    document.dispatchEvent(new CustomEvent('bz:cart-updated', { detail: { totalPrice: Number(updated.dataset.totalPrice) } }));
  }
  let cartCloseTimer;
  let toastNode;
  let toastText;
  let toastTimer;
  let toastHideTimer;

  function hideCartToast(immediate = false) {
    if (!toastNode || toastNode.hidden) return;
    clearTimeout(toastTimer);
    clearTimeout(toastHideTimer);
    toastNode.classList.remove('is-open');
    if (immediate || reduced.matches) {
      toastNode.hidden = true;
      return;
    }
    toastHideTimer = setTimeout(() => {
      if (!toastNode.classList.contains('is-open')) toastNode.hidden = true;
    }, 240);
  }

  function scheduleToastDismiss() {
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => hideCartToast(), 3600);
  }

  function announceCartAdd(message) {
    let live = q('[data-bz-add-live]');
    if (!live) {
      live = document.createElement('span');
      live.className = 'bz-vh';
      live.setAttribute('data-bz-add-live', '');
      live.setAttribute('role', 'status');
      live.setAttribute('aria-live', 'polite');
      document.body.append(live);
    }
    live.textContent = '';
    setTimeout(() => { live.textContent = message; }, 50);
  }

  function showCartToast(message = 'Aggiunto al carrello') {
    if (!toastNode) {
      toastNode = document.createElement('div');
      toastNode.className = 'bz-cart-toast';
      toastNode.setAttribute('role', 'status');
      toastNode.setAttribute('aria-live', 'polite');
      toastNode.hidden = true;
      toastNode.innerHTML =
        '<span class="bz-cart-toast__dot" aria-hidden="true"></span>' +
        '<span class="bz-cart-toast__msg"></span>' +
        '<button type="button" class="bz-cart-toast__action">Vedi carrello</button>' +
        '<button type="button" class="bz-cart-toast__close" aria-label="Chiudi notifica">\u00d7</button>';
      toastText = q('.bz-cart-toast__msg', toastNode);
      q('.bz-cart-toast__action', toastNode).addEventListener('click', () => {
        hideCartToast(true);
        openCart();
      });
      q('.bz-cart-toast__close', toastNode).addEventListener('click', () => hideCartToast());
      toastNode.addEventListener('pointerenter', () => clearTimeout(toastTimer));
      toastNode.addEventListener('pointerleave', scheduleToastDismiss);
      toastNode.addEventListener('focusin', () => clearTimeout(toastTimer));
      toastNode.addEventListener('focusout', scheduleToastDismiss);
      document.body.append(toastNode);
    }
    clearTimeout(toastHideTimer);
    toastText.textContent = message;
    toastNode.hidden = false;
    if (!reduced.matches) void toastNode.offsetWidth;
    toastNode.classList.add('is-open');
    scheduleToastDismiss();
  }

  function openCart() {
    if (!overlay) return;
    hideCartToast(true);
    clearTimeout(cartCloseTimer);
    if (!overlay.hidden && overlay.classList.contains('is-open')) return;
    if (isMenuOpen()) setMobileMenu(false);
    returnFocus = document.activeElement;
    overlay.hidden = false;
    if (!reduced.matches) void overlay.offsetWidth;
    overlay.classList.add('is-open');
    document.body.classList.add('locked');
    drawer?.focus();
    animateShipping();
    loadAbbinalo();
  }
  function closeCart() {
    if (!overlay || overlay.hidden) return;
    clearTimeout(cartCloseTimer);
    overlay.classList.remove('is-open');
    document.body.classList.remove('locked');
    const content = q('[data-cart-content]');
    if (content) delete content.dataset.abbDone;
    returnFocus?.focus();
    if (reduced.matches) {
      overlay.hidden = true;
      return;
    }
    const finish = () => {
      if (overlay.classList.contains('is-open')) return;
      overlay.hidden = true;
    };
    drawer?.addEventListener('transitionend', finish, { once: true });
    cartCloseTimer = setTimeout(finish, 300);
  }
  function cartKeyboard() {
    const viewport = window.visualViewport;
    const field = document.activeElement?.matches?.('[data-cart-qty]');
    const cramped = viewport && viewport.height < window.innerHeight * 0.75;
    drawer?.classList.toggle('is-kb', Boolean(field && cramped));
  }
  window.visualViewport?.addEventListener('resize', cartKeyboard);
  document.addEventListener('focusin', event => { if (event.target.matches?.('[data-cart-qty]')) cartKeyboard(); });
  document.addEventListener('focusout', event => { if (event.target.matches?.('[data-cart-qty]')) setTimeout(cartKeyboard, 50); });
  document.addEventListener('change', event => {
    const field = event.target.closest?.('[data-cart-qty]');
    if (!field || cartLinePending) return;
    const row = field.closest('[data-cart-line]');
    const surface = row?.closest('[data-cart-section-id]');
    if (!row || !surface) return;
    const quantity = Math.max(0, Math.floor(Number(String(field.value).replace(/\D/g, '')) || 0));
    const key = row.dataset.key;
    queueCartLine(async () => {
      const response = await postCart(routes.change, { id: key, quantity }).catch(() => null);
      if (response?.status === 422) window.bzLastCartError = 'Prodotto non disponibile';
      try { await clearInvalidRituals(await cartAfterChange(response)); } catch {}
      await refreshCart().catch(() => {});
      const error = q('[data-cart-line-error]', findCartLine(q('[data-cart-content]'), key) || undefined);
      if (response && !response.ok && error) {
        error.textContent = window.bzLastCartError || 'Prodotto non disponibile';
        error.hidden = false;
      }
      window.bzLastCartError = '';
    });
  });
  qa('[data-cart-open]').forEach(button => button.addEventListener('click', openCart));
  qa('[data-cart-close]').forEach(button => button.addEventListener('click', closeCart));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toastNode && !toastNode.hidden) hideCartToast();
    if (!drawer || overlay.hidden) return;
    if (event.key === 'Escape') closeCart();
    if (event.key === 'Tab') trapTab(event, drawer);
  });

  let cartQueue = Promise.resolve();
  function queueCart(task) {
    const operation = cartQueue.then(task);
    cartQueue = operation.catch(() => {});
    return operation;
  }

  let cartLinePending = 0;
  function queueCartLine(task) {
    cartLinePending++;
    qa('[data-cart-section-id]').forEach(node => node.setAttribute('data-cart-mutating', ''));
    return queueCart(task).finally(() => {
      cartLinePending--;
      if (!cartLinePending) qa('[data-cart-mutating]').forEach(node => node.removeAttribute('data-cart-mutating'));
    });
  }

  async function addQueuedItems(items, returnPayload, openDrawer = true) {
    if (!items.length) {
      if (openDrawer) openCart();
      return true;
    }
    const ritual = items.some(item => item.properties?._bz_rituale);
    let response;
    try {
      response = await postCart(routes.add, { items }, returnPayload ? fetch : cartFetch);
    } finally {
      if (ritual) {
        // A rejected multi-item add can still leave some pieces in the cart.
        try { await clearInvalidRituals(await readCart()); }
        catch (error) { if (!returnPayload) throw error; }
        finally {
          await refreshCart().catch(error => { if (!returnPayload) throw error; });
        }
      }
    }
    const payload = returnPayload ? await response.json() : null;
    if (returnPayload && !response.ok && !payload.status) payload.status = response.status;
    if (!ritual && (response.ok || returnPayload)) await refreshCart().catch(() => {});
    if (response?.status === 422 || payload?.status === 422) window.bzLastCartError = 'Prodotto non disponibile';
    if (!response.ok || payload?.status || payload?.description) return returnPayload ? payload : false;
    if (openDrawer) openCart();
    return returnPayload ? payload : true;
  }

  function addItems(items, returnPayload = false, openDrawer = true) {
    const ritual = items.some(item => item.properties?._bz_rituale);
    const enqueue = ritual ? queueCartLine : queueCart;
    return enqueue(() => addQueuedItems(items, returnPayload, openDrawer));
  }

  window.bzAddRitualItems = addItems;
  window.bzAddProductItems = items => addItems(items, true);

  const adding = new WeakSet();
  async function submitItems(owner, anchor, items, { openDrawer = true } = {}) {
    if (adding.has(owner)) return;
    adding.add(owner);
    owner.setAttribute('aria-busy', 'true');
    qa('.bz-ajax-error', owner.parentElement).forEach(message => { message.hidden = true; });
    const sibling = anchor.nextElementSibling;
    const status = sibling?.matches('.bz-ajax-error') ? sibling : document.createElement('p');
    status.className = 'bz-cart-error bz-ajax-error';
    status.setAttribute('role', 'alert');
    status.hidden = true;
    if (!status.isConnected) anchor.after(status);
    try {
      const ok = await addItems(items, false, openDrawer);
      if (!ok) {
        status.textContent = 'Impossibile aggiungere al carrello. Verifica la disponibilità e riprova.';
        status.hidden = false;
      } else if (!openDrawer) {
        announceCartAdd('Aggiunto al carrello');
      }
    } catch {
      status.textContent = 'Impossibile confermare l’aggiunta. Controlla il carrello prima di riprovare.';
      status.hidden = false;
    } finally {
      adding.delete(owner);
      owner.removeAttribute('aria-busy');
    }
  }

  document.addEventListener('submit', event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.classList.contains('bz-ajax-cart')) return;
    event.preventDefault();
    const data = new FormData(form);
    const id = Number(data.get('id'));
    const quantity = Math.max(1, Math.floor(Number(data.get('quantity')) || 1));
    const variant = q('[name="id"][data-bz-variant]:checked, [type="hidden"][name="id"][data-bz-variant]', form);
    if (id && variant?.dataset.available !== 'false') {
      submitItems(form, form, [{ id, quantity }]);
    }
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-bz-add]');
    if (!button || button.disabled) return;
    event.preventDefault();
    submitItems(button, button.closest('.product-bottom') || button, [{ id: Number(button.dataset.bzAdd), quantity: 1 }], { openDrawer: false });
  });

  const hero = q('[data-bz-hero]');
  if (hero) {
    const heroSection = hero.closest('.home-hero');
    const slides = qa('.hero-slide', hero);
    const navigation = q('.hero-navigation', hero);
    const buttons = qa('[data-hero-target]', navigation);
    const heroDesktop = matchMedia('(min-width: 1024px)');
    const AUTOPLAY_MS = 6000;
    let index = 0;
    let timer;
    let startedAt = 0;
    let remaining = AUTOPLAY_MS;
    let manualStop = false;
    let hovered = matchMedia('(any-hover: hover)').matches && heroSection.matches(':hover');
    let focused = heroSection.contains(document.activeElement);
    let inView = true;
    let swipeStart;

    const canAutoplay = () => !manualStop && heroDesktop.matches && !reduced.matches;
    const isPaused = () => hovered || focused || document.hidden || !inView;

    function syncNavState() {
      const active = canAutoplay();
      navigation.classList.toggle('is-autoplay', active);
      navigation.classList.toggle('is-paused', active && isPaused());
    }

    function pauseTimer() {
      if (!timer) return;
      clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(400, remaining - (performance.now() - startedAt));
    }

    function stopAutoplay() {
      manualStop = true;
      clearTimeout(timer);
      timer = undefined;
      syncNavState();
    }

    function schedule(reset = false) {
      if (reset) remaining = AUTOPLAY_MS;
      clearTimeout(timer);
      timer = undefined;
      syncNavState();
      if (!canAutoplay() || isPaused()) return;
      startedAt = performance.now();
      timer = setTimeout(() => {
        timer = undefined;
        showSlide((index + 1) % slides.length);
        schedule(true);
      }, remaining);
    }

    function warmHeroSlides() {
      qa('img[loading="lazy"]', hero).forEach(image => {
        image.loading = 'eager';
        image.decode?.().catch(() => {});
      });
    }

    function showSlide(next) {
      if (next === index) return;
      index = next;
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle('active', active);
        slide.toggleAttribute('inert', !active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      buttons.forEach((control, i) => {
        if (i === index) control.setAttribute('aria-current', 'true');
        else control.removeAttribute('aria-current');
      });
    }

    navigation.hidden = false;
    navigation.addEventListener('click', event => {
      const button = event.target.closest('[data-hero-target]');
      if (!button) return;
      stopAutoplay();
      showSlide(Number(button.dataset.heroTarget));
    });
    heroSection.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      warmHeroSlides();
      hovered = true;
      pauseTimer();
      syncNavState();
    });
    heroSection.addEventListener('pointerleave', event => {
      if (event.pointerType === 'touch') return;
      hovered = false;
      schedule(false);
    });
    heroSection.addEventListener('focusin', () => {
      focused = true;
      pauseTimer();
      syncNavState();
    });
    heroSection.addEventListener('focusout', event => {
      if (heroSection.contains(event.relatedTarget)) return;
      focused = false;
      schedule(false);
    });
    hero.addEventListener('touchstart', event => {
      warmHeroSlides();
      swipeStart = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    hero.addEventListener('touchcancel', () => { swipeStart = null; });
    hero.addEventListener('touchend', event => {
      const start = swipeStart;
      swipeStart = null;
      if (!start || event.touches.length) return;
      const end = [...event.changedTouches].find(touch => touch.identifier === start.identifier);
      if (!end) return;
      const dx = end.clientX - start.clientX;
      const dy = end.clientY - start.clientY;
      if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
      if (event.cancelable) event.preventDefault();
      stopAutoplay();
      showSlide((index + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (!inView) { pauseTimer(); syncNavState(); }
        else schedule(false);
      }, { threshold: 0.15 }).observe(heroSection);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { pauseTimer(); syncNavState(); }
      else schedule(false);
    });
    reduced.addEventListener('change', () => schedule(true));
    heroDesktop.addEventListener('change', () => schedule(true));
    if (heroDesktop.matches) {
      (window.requestIdleCallback || (fn => setTimeout(fn, 1500)))(warmHeroSlides);
    }
    schedule(true);
  }

  function warmHiddenImages(section) {
    qa('[hidden] img[loading="lazy"]', section).forEach(image => {
      // Hidden lazy images have no layout box to trigger the request.
      image.loading = 'eager';
      image.decode?.().catch(() => {});
    });
  }

  qa('[data-bz-warm-images]').forEach(section => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      warmHiddenImages(section);
      observer.disconnect();
    }, { rootMargin: '600px' });
    observer.observe(section);
  });

  const homeSetVariants = new WeakMap();

  function ritualSelection(panel) {
    const inputs = qa('.bz-pick__input:not(:disabled)', panel);
    const checked = inputs.filter(input => input.checked);
    const full = checked.reduce((total, input) => total + Number(input.closest('.bz-pick__row').dataset.price), 0);
    if (homeSetVariants.has(panel)) {
      const allow = panel.closest('[data-bz-ritual]')?.dataset.bundleDiscount !== 'off';
      const tagged = input => input.closest('.bz-pick__row')?.dataset.tagged === '1';
      const poolTagged = inputs.length === 3 && inputs.every(tagged);
      const discount = allow && poolTagged && checked.length === 3;
      return { checked, bundleVariant: null, sum: discount ? Math.round(full * 0.9) : full, full, discount, canDiscount: allow && poolTagged };
    }
    const allFull = inputs.reduce((total, input) => total + Number(input.closest('.bz-pick__row').dataset.price), 0);
    const hasBundleDiscount = Boolean(panel.dataset.bundleVariant) && inputs.length === 3 && Number(panel.dataset.bundlePrice) < allFull;
    const bundleVariant = checked.length > 0 && checked.length === inputs.length ? Number(panel.dataset.bundleVariant) : null;
    const sum = bundleVariant ? Number(panel.dataset.bundlePrice) : full;
    return { checked, bundleVariant, sum, full, discount: checked.length === 3 && sum < full, canDiscount: hasBundleDiscount };
  }

  function initRituals(root) {
    if (!window.bzPick) return;
    qa('[data-bz-ritual]', root).forEach(ritual => {
      const config = ritual.previousElementSibling;
      const variants = config?.matches('[data-bz-home-sets]') ? JSON.parse(config.textContent) : null;
      qa('[data-ritual-set]', ritual).forEach(panel => {
        if (variants) homeSetVariants.set(panel, variants[panel.id]);
        window.bzPick.init(q('[data-bz-pick]', panel), {
          selection: () => ritualSelection(panel),
          format: euro,
          interact: () => ritual.setAttribute('data-ritual-interacted', ''),
          requestError: 'Non è stato possibile aggiornare il carrello.'
        });
      });
    });
  }

  if (window.bzPick) initRituals(document);
  else document.addEventListener('bz:pick-ready', () => initRituals(document), { once: true });
  document.addEventListener('shopify:section:load', event => initRituals(event.target));

  async function loadUpsell(marker) {
    const product = marker.closest('[data-bz-product]');
    const url = new URL(marker.dataset.bzUpsellUrl, location.origin);
    const preview = new URL(location.href).searchParams.get('preview_theme_id');
    if (preview) url.searchParams.set('preview_theme_id', preview);
    try {
      const response = await fetch(url);
      if (!response.ok) return;
      const html = new DOMParser().parseFromString(await response.text(), 'text/html');
      const upsell = q('.bz-insieme, .bb-rit', html);
      if (upsell) {
        marker.replaceWith(upsell);
        product?.dispatchEvent(new Event('bz:ritual-loaded'));
      }
    } catch {
      // Complementary products are optional.
    }
  }

  function initUpsells(root) {
    qa('[data-bz-upsell-url]', root).forEach(loadUpsell);
  }

  initUpsells(document);
  document.addEventListener('shopify:section:load', event => initUpsells(event.target));
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-set]');
    const ritual = target?.closest('[data-bz-ritual]');
    if (!ritual) return;
    const nextPanel = q('[data-ritual-set="' + CSS.escape(target.dataset.set) + '"]', ritual);
    const changed = nextPanel && nextPanel.hidden;
    if (changed) nextPanel.dataset.ritualSwapped = 'true';
    qa('[data-ritual-set]', ritual).forEach(panel => { panel.hidden = panel.id !== target.dataset.set; });
    qa('[data-set]', ritual).forEach(pill => pill.setAttribute('aria-pressed', String(pill === target)));
    qa('[data-ritual-background]', ritual).forEach(layer => {
      layer.classList.toggle('on', layer.dataset.ritualBackground === target.dataset.set);
    });
    if (changed && !reduced.matches && nextPanel.animate) {
      const visual = q('.ritual-visual', nextPanel);
      const caption = q('.ritual-caption', nextPanel);
      const rows = qa('.bz-pick__row', nextPanel);
      if (visual) {
        visual.getAnimations().forEach(a => a.cancel());
        visual.animate([
          { opacity: 0, transform: 'scale(1.018)' },
          { opacity: 1, transform: 'scale(1)' }
        ], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      }
      if (caption) {
        caption.getAnimations().forEach(a => a.cancel());
        caption.animate([
          { opacity: 0, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'none' }
        ], { duration: 240, delay: 50, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      }
      rows.forEach((row, i) => {
        row.getAnimations().forEach(a => a.cancel());
        row.animate([
          { opacity: 0, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'none' }
        ], { duration: 230, delay: i * 38, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      });
    }
  });

  const stoneGrid = q('#gem-grid');
  if (stoneGrid) {
    let intent = 'all';
    qa('[data-stone-filter]').forEach(button => button.addEventListener('click', () => {
      qa('[data-stone-filter]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      intent = button.dataset.stoneFilter;
      qa('.gem', stoneGrid).forEach(card => { card.hidden = intent !== 'all' && card.dataset.intent !== intent; });
      syncStones();
    }));
    let openCard = null;
    const setOpen = (card, open) => {
      const button = q('.stone__toggle', card);
      const front = q('.gem-front', card);
      const back = q('.gem-back', card);
      card.classList.toggle('flipped', open);
      button?.setAttribute('aria-expanded', String(open));
      const label = q('.stone__label', button);
      if (label) label.textContent = open ? 'Foto' : 'Significato';
      front?.toggleAttribute('inert', open);
      back?.toggleAttribute('inert', !open);
      if (back) back.setAttribute('aria-hidden', String(!open));
    };
    qa('.gem', stoneGrid).forEach(card => {
      const button = q('.stone__toggle', card);
      button?.addEventListener('click', () => {
        const open = button.getAttribute('aria-expanded') !== 'true';
        if (openCard && openCard !== card) setOpen(openCard, false);
        setOpen(card, open);
        openCard = open ? card : null;
      });
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && openCard) { setOpen(openCard, false); openCard = null; } });
    const more = q('#stones-toggle');
    const mobileStones = matchMedia('(max-width: 767px)');
    const syncStones = () => {
      if (!more) return;
      const showToggle = mobileStones.matches && intent === 'all';
      const collapsed = showToggle && more.dataset.expanded !== 'true';
      stoneGrid.classList.toggle('is-collapsed', collapsed);
      more.hidden = !showToggle;
      more.setAttribute('aria-expanded', String(!collapsed));
    };
    more?.addEventListener('click', () => { more.dataset.expanded = more.dataset.expanded === 'true' ? 'false' : 'true'; more.textContent = more.dataset.expanded === 'true' ? 'Mostra meno' : 'Vedile tutte'; syncStones(); });
    syncStones();
    mobileStones.addEventListener?.('change', syncStones);
  }

  function fadeSwap(el) {
    if (!el || reduced.matches || !el.animate) return;
    el.getAnimations().forEach(a => a.cancel());
    el.animate([
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'none' }
    ], { duration: 260, easing: 'cubic-bezier(.16,1,.3,1)' });
  }

  new Set([...qa('[data-faq]'), ...qa('.bz-faq')]).forEach(faq => {
    const panels = qa('[data-faq-panel]', faq);
    const faqAnims = new WeakMap();

    function finishDetails(details, keepOpen) {
      faqAnims.delete(details);
      details.open = keepOpen;
      details.classList.remove('is-closing');
      details.style.height = '';
      details.style.overflow = '';
      details.style.boxSizing = '';
    }

    function animateDetails(details, shouldOpen) {
      const summary = q('summary', details);
      if (!summary || !details.animate || reduced.matches) {
        details.open = shouldOpen;
        return;
      }
      faqAnims.get(details)?.cancel();
      const styles = getComputedStyle(details);
      const startHeight = details.offsetHeight + 'px';
      details.style.boxSizing = 'border-box';
      details.style.overflow = 'hidden';
      let endHeight;
      if (shouldOpen) {
        details.classList.remove('is-closing');
        details.open = true;
        endHeight = details.offsetHeight + 'px';
      } else {
        details.classList.add('is-closing');
        endHeight = (summary.offsetHeight + parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom) +
          parseFloat(styles.borderTopWidth) + parseFloat(styles.borderBottomWidth)) + 'px';
      }
      const anim = details.animate({ height: [startHeight, endHeight] }, {
        duration: 280,
        easing: 'cubic-bezier(.16,1,.3,1)'
      });
      faqAnims.set(details, anim);
      anim.onfinish = () => finishDetails(details, shouldOpen);
      anim.oncancel = () => {
        if (faqAnims.get(details) === anim) faqAnims.delete(details);
      };
    }

    qa('details', faq).forEach(details => {
      const summary = q('summary', details);
      if (!summary) return;
      summary.addEventListener('click', event => {
        if (reduced.matches || !details.animate) return;
        event.preventDefault();
        const isClosing = details.classList.contains('is-closing');
        const opening = !details.open || isClosing;
        if (opening && details.name) {
          qa('details[name="' + CSS.escape(details.name) + '"][open]', faq).forEach(other => {
            if (other !== details) animateDetails(other, false);
          });
        }
        animateDetails(details, opening);
      });
    });

    qa('[data-faq-tab]', faq).forEach(tab => tab.addEventListener('click', () => {
      const nextPanel = panels.find(panel => panel.dataset.faqPanel === tab.dataset.faqTab);
      const changed = nextPanel && nextPanel.hidden;
      if (changed) nextPanel.dataset.faqSwapped = 'true';
      qa('[data-faq-tab]', faq).forEach(other => other.setAttribute('aria-pressed', String(other === tab)));
      panels.forEach(panel => { panel.hidden = panel !== nextPanel; });
      if (changed) fadeSwap(nextPanel);
    }));
  });

  qa('[data-compare]').forEach(root => {
    const groups = qa('[data-compare-group]', root);
    qa('[data-compare-stone]', root).forEach(button => button.addEventListener('click', () => {
      const nextGroup = groups.find(group => group.dataset.compareGroup === button.dataset.compareStone);
      const changed = nextGroup && nextGroup.hidden;
      if (changed) nextGroup.dataset.bzSwapped = 'true';
      qa('[data-compare-stone]', root).forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      groups.forEach(group => { group.hidden = group !== nextGroup; });
      if (changed) fadeSwap(nextGroup);
      const status = q('#compare-status', root);
      if (status) status.textContent = button.textContent.trim();
    }));
  });

  qa('[data-add-month]').forEach(button => button.addEventListener('click', () => {
    const panel = button.closest('[data-month-panel]');
    const items = qa('[data-bz-add]', panel).filter(node => !node.disabled).map(node => ({ id: Number(node.dataset.bzAdd), quantity: 1 }));
    if (items.length) submitItems(panel, button, items);
  }));
  qa('[data-birthstones]').forEach(root => {
    const row = q('.bz-pills', root);
    const buttons = qa('[data-month]', row);
    const panels = qa('[data-month-panel]', root);
    const desktopMonths = matchMedia('(min-width: 1024px)');
    function centerMonth(button, animate = false) {
      if (!button || desktopMonths.matches) return;
      const delta = button.getBoundingClientRect().left - row.getBoundingClientRect().left;
      const left = row.scrollLeft + delta - (row.clientWidth - button.offsetWidth) / 2;
      row.scrollTo({ left, behavior: animate && !reduced.matches ? 'smooth' : 'instant' });
    }
    const selected = () => buttons.find(button => button.getAttribute('aria-pressed') === 'true');
    buttons.forEach(button => button.addEventListener('click', () => {
      const nextPanel = panels.find(panel => panel.dataset.monthPanel === button.dataset.month);
      const changed = nextPanel && nextPanel.hidden;
      if (changed) nextPanel.dataset.bzSwapped = 'true';
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      panels.forEach(panel => { panel.hidden = panel !== nextPanel; });
      if (changed) fadeSwap(nextPanel);
      centerMonth(button, true);
    }));
    const resizeMonths = new ResizeObserver(() => centerMonth(selected()));
    resizeMonths.observe(row);
    document.fonts?.ready.then(() => centerMonth(selected()));
    centerMonth(selected());
  });

  const routine = q('#routine');
  if (routine) {
    const products = qa('[data-routine-product]', routine);
    let mode = 0, step = 0;
    const paint = (animate = false) => {
      routine.classList.toggle('is-night', mode === 1);
      qa('[data-mode]', routine).forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.mode) === mode)));
      qa('[data-step]', routine).forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.step) === step)));
      qa('[data-only-mode]', routine).forEach(item => { item.hidden = Number(item.dataset.onlyMode) !== mode; });
      const activeKey = mode + '-' + step;
      products.forEach(product => {
        const show = product.dataset.routineProduct === activeKey;
        const wasHidden = product.hidden;
        if (show && animate) product.dataset.bzSwapped = 'true';
        product.hidden = !show;
        if (show && animate && wasHidden) fadeSwap(product);
      });
    };
    qa('[data-mode]', routine).forEach(button => button.addEventListener('click', () => { mode = Number(button.dataset.mode); step = 0; paint(true); }));
    qa('[data-step]', routine).forEach(button => button.addEventListener('click', () => { step = Number(button.dataset.step); paint(true); }));
    paint(false);
  }

  const stage = q('.venn-stage');
  if (stage) {
    const circles = qa('[data-dosha]', stage);
    const products = q('#circle-products');
    const names = ['Vata', 'Pitta', 'Kapha'];
    const centers = [[.5, .33], [.33, .62], [.67, .62]];
    let doshaInitialized = false;
    const selectCircle = index => {
      circles.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      const panel = q('#circle-panel');
      const source = q('#dosha-content-' + index);
      if (panel && source) {
        const content = source.content.cloneNode(true);
        const selection = q('.dosha-selection', content);
        if (products && selection) {
          products.dataset.bzSwapped = 'true';
          products.replaceChildren(selection);
          if (doshaInitialized) fadeSwap(selection);
        }
        panel.replaceChildren(content);
        if (doshaInitialized) fadeSwap(panel);
      }
      doshaInitialized = true;
    };
    stage.addEventListener('click', event => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const distances = centers.map(c => (c[0] - x) ** 2 + (c[1] - y) ** 2);
      const index = distances.indexOf(Math.min(...distances));
      if (event.detail === 0) { const button = event.target.closest('[data-dosha]'); if (button) selectCircle(Number(button.dataset.dosha)); return; }
      if (distances[index] <= .29 ** 2) selectCircle(index);
    });
    if (params.get('static') !== '1' && !reduced.matches && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        circles.forEach((button, i) => button.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.015)' }, { transform: 'scale(1)' }], { duration: 2400, delay: i * 800, easing: 'ease-in-out' }));
      }, { threshold: 0.25 });
      observer.observe(stage);
    }
    selectCircle(params.get('state') === 'dosha' ? 1 : 0);
    const svg = q('.venn-orbit', stage);
    if (svg) {
      const NS = 'http://www.w3.org/2000/svg';
      const C = centers, DIR = [270, 125, 55], SLIDE = [-8, 8, -8];
      const LABEL = [['Vata', 'ARIA · SPAZIO'], ['Pitta', 'FUOCO'], ['Kapha', 'TERRA']];
      const G = [(C[0][0] + C[1][0] + C[2][0]) / 3, (C[0][1] + C[1][1] + C[2][1]) / 3];
      let orbs = [], water = null, selected = -1;
      const el = (t, a = {}, p) => { const node = document.createElementNS(NS, t); Object.entries(a).forEach(([k, v]) => node.setAttribute(k, v)); if (p) p.appendChild(node); return node; };
      const pt = (cx, cy, r, deg) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
      const arc = (cx, cy, r, deg, span) => {
        const low = Math.sin(deg * Math.PI / 180) > 0;
        const a0 = low ? deg + span / 2 : deg - span / 2, a1 = low ? deg - span / 2 : deg + span / 2;
        const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
        return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r.toFixed(2)} ${r.toFixed(2)} 0 ${span > 180 ? 1 : 0} ${low ? 0 : 1} ${x1.toFixed(2)} ${y1.toFixed(2)}`;
      };
      const build = () => {
        const W = stage.clientWidth; if (!W) return;
        svg.setAttribute('viewBox', `0 0 ${W} ${W}`); svg.replaceChildren(); orbs = [];
        const fsN = Math.max(17, Math.min(22, 6.9 + .029 * W)), fsE = 12;
        const rIn = .29 * W * 1.04 + Math.max(6, .016 * W);
        const defs = el('defs', {}, svg);
        C.forEach((c, i) => {
          const cx = c[0] * W, cy = c[1] * W, deg = DIR[i], rb = rIn + fsN * .32;
          const g = el('g', { class: 'orb o' + i }, svg); g.style.transformOrigin = cx + 'px ' + cy + 'px';
          el('path', { id: 'orb-p' + i, d: arc(cx, cy, rb, deg, 300) }, defs);
          const text = el('text', {}, g);
          const path = el('textPath', { href: '#orb-p' + i, startOffset: '50%', 'text-anchor': 'middle' }, text);
          el('tspan', { class: 'o-name', 'font-size': fsN, dy: (.27 * fsN).toFixed(2) }, path).textContent = LABEL[i][0];
          el('tspan', { class: 'o-sep', 'font-size': fsE, dy: (-(.27 * fsN - .35 * fsE)).toFixed(2) }, path).textContent = ' · ';
          el('tspan', { class: 'o-el', 'font-size': fsE }, path).textContent = LABEL[i][1];
          orbs.push(g);
        });
        const gx = G[0] * W, gy = G[1] * W;
        el('path', { id: 'orb-pw', d: arc(gx, gy, gy * .2 + 40, 90, 120) }, defs);
        water = el('text', { class: 'o-water' }, svg);
        const wp = el('textPath', { href: '#orb-pw', startOffset: '50%', 'text-anchor': 'middle' }, water);
        el('tspan', { class: 'o-el', 'font-size': fsE }, wp).textContent = 'ACQUA';
        paintOrbit(false);
      };
      const paintOrbit = anim => {
        const i = circles.findIndex(button => button.getAttribute('aria-pressed') === 'true');
        orbs.forEach((g, k) => g.classList.toggle('on', k === i));
        if (water) water.classList.toggle('on', i === 1 || i === 2);
        if (anim && i >= 0 && i !== selected && !reduced.matches && orbs[i]) orbs[i].animate([{ transform: `rotate(${SLIDE[i]}deg)` }, { transform: 'rotate(0deg)' }], { duration: 400, easing: 'cubic-bezier(.2,.7,.1,1)' });
        selected = i;
      };
      new MutationObserver(() => paintOrbit(true)).observe(stage, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
      build();
      document.fonts?.ready?.then(build);
      new ResizeObserver(build).observe(stage);
    }
    void names;
  }

  qa('[data-load]').forEach(link => link.addEventListener('click', async event => {
    event.preventDefault();
    if (!link.href || link.getAttribute('aria-busy') === 'true') return;
      link.setAttribute('aria-busy', 'true');
      const label = link.textContent;
      link.textContent = 'Carico…';
    try {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error('Caricamento');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      if (!q('[data-grid]', doc)) throw new Error('Griglia mancante');
      const grid = q('[data-grid]');
      const firstNew = doc.querySelector('[data-grid] .product');
      const firstSoldOut = grid?.hasAttribute('data-stock-first') ? q('[data-sold-out]', grid) : null;
      doc.querySelectorAll('[data-grid] .product').forEach(card => {
        card.style.opacity = '0';
        grid?.insertBefore(card, card.hasAttribute('data-sold-out') ? null : firstSoldOut);
        requestAnimationFrame(() => { card.style.transition = 'opacity .25s'; card.style.opacity = '1'; });
      });
      history.replaceState(null, '', link.href);
      const title = firstNew?.querySelector('h3, .bz-product-tile__title');
      if (title) {
        title.tabIndex = -1;
        title.focus();
      }
      const next = doc.querySelector('[data-load]');
      const shown = q('[data-shown]');
      const of = q('[data-of]');
      const nextShown = doc.querySelector('[data-shown]');
      const nextOf = doc.querySelector('[data-of]');
      if (shown && nextShown) shown.textContent = nextShown.textContent;
      if (of && nextOf) of.textContent = nextOf.textContent;
      const bar = q('[data-bar]');
      if (bar && shown && of) bar.style.transform = 'scaleX(' + (Number(shown.textContent) / Number(of.textContent) || 0) + ')';
      if (next) {
        link.href = next.href;
        link.textContent = next.textContent;
      } else {
        link.hidden = true;
      }
    } catch {
      link.textContent = label || 'Mostra altri 24 pezzi';
    } finally {
      link.removeAttribute('aria-busy');
    }
  }));

  qa('[data-sort]').forEach(select => select.addEventListener('change', () => select.form?.requestSubmit()));

  document.addEventListener('submit', event => {
    if (cartLinePending && event.target.closest('[data-cart-section-id]')) event.preventDefault();
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-cart-delta], [data-cart-remove]');
    if (!button || button.disabled || cartLinePending) return;
    const row = button.closest('[data-cart-line]');
    const surface = row.closest('[data-cart-section-id]');
    const key = row.dataset.key;
    const removing = button.hasAttribute('data-cart-remove');
    const delta = Number(button.dataset.cartDelta);
    const stockError = 'Quantità non disponibile per questo prodotto.';
    const updateError = 'Impossibile aggiornare il carrello. Riprova.';
    if (removing && row && !reduced.matches) {
      row.getAnimations().forEach(animation => animation.cancel());
      row.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.98)' }],
        { duration: motionMs('--bz-dur-hover', 150), easing: motionEase('--bz-ease-exit', 'cubic-bezier(.3,0,.8,.15)'), fill: 'forwards' }
      );
    }
    queueCartLine(async () => {
      const current = findCartLine(surface, key);
      if (!current) return;
      const quantity = removing ? 0 : Number(current.dataset.quantity) + delta;
      if (!removing && quantity < 1) return;
      const rowIndex = qa('[data-cart-line]', surface).indexOf(current);
      const response = await postCart(routes.change, { id: key, quantity }).catch(() => null);
      let message = response?.ok ? '' : (response?.status === 422 && !removing ? stockError : updateError);
      try {
        // Shopify can adjust the line even when it rejects the requested quantity.
        const cart = await cartAfterChange(response);
        const line = cart.items.find(entry => entry.key === key);
        if (response?.ok && !removing && line && line.quantity !== quantity) message = stockError;
        await clearInvalidRituals(cart);
      } catch {
        message = updateError;
      }
      await refreshCart().catch(() => { message ||= updateError; });
      if (removing && message && row?.isConnected) row.getAnimations().forEach(animation => animation.cancel());
      if (message) {
        qa('[data-cart-section-id]').forEach(node => {
          const rows = qa('[data-cart-line]', node);
          const item = findCartLine(node, key) || rows[Math.min(rowIndex, rows.length - 1)];
          const status = item ? q('[data-cart-line-error]', item) : q('.cart-empty, .bz-drawer__empty, [data-cart-content] > p', node);
          if (status) status.textContent = message;
        });
      }
    });
  });

  const footerMedia = matchMedia('(max-width:600px)');
  const adjustFooter = () => qa('footer details').forEach(details => { if (footerMedia.matches) details.open = false; else details.open = true; });
  adjustFooter();
  footerMedia.addEventListener?.('change', adjustFooter);
  function selectPickedTab(tab) {
    const root = tab.closest('.picked');
    const targetId = tab.getAttribute('aria-controls');
    const nextPanel = qa('[data-picked-panel]', root).find(panel => panel.id === targetId);
    const changed = nextPanel && nextPanel.hidden;
    if (changed) nextPanel.dataset.bzSwapped = 'true';
    qa('[data-picked]', root).forEach(other => {
      other.setAttribute('aria-selected', String(other === tab));
      other.tabIndex = other === tab ? 0 : -1;
    });
    qa('[data-picked-panel]', root).forEach(panel => { panel.hidden = panel !== nextPanel; });
    if (changed) fadeSwap(nextPanel);
  }

  document.addEventListener('click', event => {
    const tab = event.target.closest('button[data-picked]');
    if (tab) selectPickedTab(tab);
  });

  document.addEventListener('keydown', event => {
    const tab = event.target.closest('button[data-picked]');
    if (!tab) return;
    const tabs = qa('[data-picked]', tab.closest('[role="tablist"]'));
    const index = tabs.indexOf(tab);
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    selectPickedTab(tabs[next]);
    tabs[next].focus();
  });
  qa('.shopify-policy__body table').forEach(table => {
    table.classList.add('bz-policy-table');
    table.setAttribute('role', 'table');
    qa('thead, tbody, tfoot', table).forEach(group => group.setAttribute('role', 'rowgroup'));
    [...table.rows].forEach(row => {
      row.setAttribute('role', 'row');
      [...row.cells].forEach(cell => {
        const role = cell.tagName === 'TD' ? 'cell' : cell.scope === 'row' || cell.scope === 'rowgroup' ? 'rowheader' : 'columnheader';
        cell.setAttribute('role', role);
      });
    });
  });

  const tour = q('#shop-lightbox');
  const tourCards = qa('.tour-card');
  const tourOpener = q('[data-tour-open]');
  if (tour && tourCards.length) {
    const shot = q('.tour-large', tour);
    const count = q('.tour-caption p', tour);
    let tourIndex = 0;
    const showTour = index => {
      tourIndex = (index + tourCards.length) % tourCards.length;
      const img = q('img', tourCards[tourIndex]);
      if (shot && img) {
        shot.src = img.currentSrc || img.src;
        shot.alt = img.alt;
      }
      if (count) count.textContent = (tourIndex + 1) + ' / ' + tourCards.length;
      if (!tour.open) tour.showModal();
      tourOpener?.setAttribute('aria-expanded', 'true');
      document.body.classList.add('tour-locked');
    };
    tourCards.forEach((card, index) => card.addEventListener('click', () => showTour(index)));
    tourOpener?.addEventListener('click', () => showTour(0));
    q('.tour-prev', tour)?.addEventListener('click', () => showTour(tourIndex - 1));
    q('.tour-next', tour)?.addEventListener('click', () => showTour(tourIndex + 1));
    q('.tour-close', tour)?.addEventListener('click', () => tour.close());
    tour.addEventListener('close', () => {
      document.body.classList.remove('tour-locked');
      tourOpener?.setAttribute('aria-expanded', 'false');
    });
    tour.addEventListener('click', event => { if (event.target === tour) tour.close(); });
  }

  const triStage = q('.triangle-stage');
  const triPoint = q('.tri-point');
  if (triStage && triPoint) {
    const vertices = [{ x: 50, y: 6 }, { x: 6, y: 88 }, { x: 94, y: 88 }];
    const center = { x: 50, y: 182 / 3 };
    const names = ['Vata', 'Pitta', 'Kapha'];
    const vertexButtons = qa('[data-vertex]', triStage);
    const status = q('#tri-status');
    const panel = q('#tri-panel');
    let position = { ...center };
    let weights = [1 / 3, 1 / 3, 1 / 3];
    let dragging = null;
    let current = 0;
    const barycentric = p => {
      const v = (88 - p.y) / 82;
      const k = ((p.x - 50) + 44 * (1 - v)) / 88;
      return [v, 1 - v - k, k];
    };
    const project = p => {
      if (barycentric(p).every(w => w >= 0)) return p;
      let best = p;
      let dist = Infinity;
      vertices.forEach((a, i) => {
        const b = vertices[(i + 1) % 3];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
        const qpos = { x: a.x + t * dx, y: a.y + t * dy };
        const d = (qpos.x - p.x) ** 2 + (qpos.y - p.y) ** 2;
        if (d < dist) { best = qpos; dist = d; }
      });
      return best;
    };
    const positionPoint = () => {
      const r = triStage.getBoundingClientRect();
      triPoint.style.transform = 'translate(' + ((position.x / 100 * r.width) - 22) + 'px,' + ((position.y / 100 * r.height) - 22) + 'px)';
    };
    const paintTri = index => {
      const source = q('#dosha-content-' + index);
      if (!panel || !source) return;
      panel.replaceChildren(source.content.cloneNode(true));
      const title = q('h3', panel);
      if (title) title.innerHTML = 'Oggi prevale <em>' + names[index] + '</em>';
    };
    const move = p => {
      position = project(p);
      weights = barycentric(position).map(v => Math.max(0, Math.min(1, v)));
      const sum = weights.reduce((a, b) => a + b, 0) || 1;
      weights = weights.map(v => v / sum);
      let dominant = weights.indexOf(Math.max(...weights));
      if (weights[current] >= weights[dominant] - 1e-9) dominant = current;
      current = dominant;
      const percentages = weights.map(v => Math.floor(v * 100));
      const order = [0, 1, 2].sort((a, b) => (weights[b] * 100 - percentages[b]) - (weights[a] * 100 - percentages[a]));
      let remainder = 100 - percentages.reduce((a, b) => a + b, 0);
      for (let i = 0; i < remainder; i += 1) percentages[order[i]] += 1;
      positionPoint();
      triPoint.setAttribute('aria-valuenow', String(percentages[0]));
      triPoint.setAttribute('aria-valuetext', names.map((n, i) => n + ' ' + percentages[i] + '%').join(', '));
      qa('[data-weight]').forEach((bar, i) => {
        const output = q('output', bar);
        const fill = q('i', bar);
        if (output) output.textContent = percentages[i] + '%';
        if (fill) fill.style.transform = 'scaleX(' + weights[i] + ')';
      });
      vertexButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === dominant)));
      paintTri(dominant);
      if (status) status.textContent = triPoint.getAttribute('aria-valuetext');
    };
    const pointerPosition = event => {
      const r = triStage.getBoundingClientRect();
      return { x: (event.clientX - r.left) / r.width * 100, y: (event.clientY - r.top) / r.height * 100 };
    };
    if ('ResizeObserver' in window) new ResizeObserver(positionPoint).observe(triStage);
    triStage.addEventListener('pointerdown', event => {
      if (event.target.closest('[data-vertex]') || (event.pointerType === 'mouse' && event.button !== 0) || dragging !== null) return;
      const p = pointerPosition(event);
      if (!event.target.closest('.tri-point') && !barycentric(p).every(w => w >= 0)) return;
      dragging = event.pointerId;
      triStage.setPointerCapture(event.pointerId);
      triStage.classList.add('dragging');
      move(p);
      event.preventDefault();
    });
    triStage.addEventListener('pointermove', event => { if (event.pointerId === dragging) move(pointerPosition(event)); });
    const stop = event => {
      if (event.pointerId !== dragging) return;
      dragging = null;
      triStage.classList.remove('dragging');
      const i = weights.indexOf(Math.max(...weights));
      if (weights[i] > 0.9) move(vertices[i]);
      else if (weights.every(w => Math.abs(w - 1 / 3) <= 0.05)) move(center);
      if (triStage.hasPointerCapture(event.pointerId)) triStage.releasePointerCapture(event.pointerId);
    };
    triStage.addEventListener('pointerup', stop);
    triStage.addEventListener('pointercancel', stop);
    vertexButtons.forEach((button, i) => button.addEventListener('click', () => move(vertices[i])));
    move(center);
  }

  const chrome = q('.bz-chrome');
  const setSticky = () => {
    if (!chrome) return;
    document.documentElement.style.setProperty('--bz-sticky-h', Math.ceil(chrome.getBoundingClientRect().height) + 'px');
  };
  setSticky();
  addEventListener('resize', setSticky);
  if (chrome && 'ResizeObserver' in window) new ResizeObserver(setSticky).observe(chrome);

  if (!reduced.matches && 'IntersectionObserver' in window) {
    const reveal = [];
    qa('main h2').forEach(title => {
      if (title.closest('.home-hero, .hero, .cura-hero, .bz-phero')) return;
      if (title.getBoundingClientRect().top < innerHeight * 0.85) return;
      const block = [title];
      const parent = title.parentElement;
      if (parent) {
        const lead = q(':scope > .bz-sh-sub, :scope > .dosha-intro, :scope > .ay-prod-intro', parent) || q(':scope > .world-aside > .world-intro', parent);
        if (lead) block.push(lead);
      }
      block.forEach(el => el.classList.add('bz-ds-reveal'));
      reveal.push(...block);
    });
    if (reveal.length) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      }, { threshold: 0.15 });
      reveal.forEach(el => io.observe(el));
    }
  }

  qa('.card-name').forEach(name => {
    let tracking = 0.08;
    name.style.letterSpacing = tracking + 'em';
    while (name.scrollWidth > name.clientWidth + 0.5 && tracking > 0) {
      tracking = Math.max(0, +(tracking - 0.01).toFixed(2));
      name.style.letterSpacing = tracking + 'em';
    }
  });
})();
