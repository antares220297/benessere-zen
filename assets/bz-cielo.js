(() => {
  function init(root) {
    if (root.dataset.cieloReady) return;
    const $ = selector => root.querySelector(selector);
    const catalog = JSON.parse($('[data-cielo-catalog]').textContent);
    let signs;
    try {
      signs = JSON.parse(catalog.signs);
      if (!Array.isArray(signs) || signs.length !== 12 ||
          !signs.every(sign => sign && catalog.figures[sign.n] && elements[sign.el] &&
            Number.isInteger(sign.m) && Number.isInteger(sign.d) &&
            typeof sign.pietre === 'string' && typeof sign.g === 'string')) return;
    } catch {
      return;
    }
    root.dataset.cieloReady = 'true';

    const vv = $('.vv');
    const sweep = $('.vv-sweep');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = matchMedia('(max-width: 1023px)');
    const rot = { m: $('.vv-m'), a: $('.vv-a'), b: $('.vv-b') };
    const keys = Object.keys(rot);
    const angles = { m: 0, a: 0, b: 0 };
    const buttons = Object.fromEntries(keys.map(key => [key, [...rot[key].querySelectorAll('button')]]));
    const labelAngles = new Map(Object.values(buttons).flat().map(button =>
      [button, parseFloat(button.style.getPropertyValue('--a'))]));
    const running = new Map();
    const figures = [...root.querySelectorAll('.c5-fig')];
    const lines = $('.c6-ln');
    const alm = $('.c2-alm');
    const cart = $('.c3-cart');
    const pickRoot = $('.bz-pick');
    const pickRows = $('.bz-pick__rows');
    const rows = [...pickRows.querySelectorAll('.bz-pick__row')].map(node => ({
      node,
      input: node.querySelector('.bz-pick__input'),
      image: node.querySelector('.bz-pick__thumb img'),
      role: node.querySelector('.bz-pick__role'),
      name: node.querySelector('.bz-pick__name'),
      price: node.querySelector('.bz-pick__price')
    }));
    const dedication = $('.c2-check input');
    const message = $('.c2-msg');
    const money = new Intl.NumberFormat('it-IT', { style: 'currency', currency: catalog.currency || 'EUR' });
    const price = cents => money.format(cents / 100);
    const field = name => $("[data-k='" + name + "']");
    const capitalize = value => value.charAt(0).toUpperCase() + value.slice(1);
    const today = new Date();
    let calendarDate = today.toDateString();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    let gift = false;
    let shown = signForDate().n;
    let wanted = shown;
    let lineTimer;
    let glyphTimer;
    let liveTimer;
    let frame;
    let observer;
    let contentObserver;
    let entered = false;
    let interacted = false;
    let breathTimer;
    let pending;
    let drag;
    let dateFades = [];
    const canAnimate = typeof vv.getAnimations === 'function';

    const DRAG = {
      slop: 8,
      sample: 80,
      tau: 160,
      maxCoast: 180,
      coastMin: 8,
      coastMs: 220,
      snapMs: 320,
      snapEase: 'cubic-bezier(.16,1,.3,1)',
      coastEase: 'cubic-bezier(.2,0,0,1)'
    };
    const rings = {
      m: { step: 30, first: 1, count: 12 },
      a: { step: 22.5, first: 1, count: 16 },
      b: { step: 24, first: 17, count: 15 }
    };
    const dayKey = value => value <= 16 ? 'a' : 'b';
    const targetOf = (key, value) => -(value - rings[key].first) * rings[key].step;
    const wrap = (number, period) => ((number % period) + period) % period;
    const unwrap = (from, to) => 180 - wrap(from - to + 180, 360);
    const pointerAngle = (x, y, cx, cy) => Math.atan2(x - cx, cy - y) * 180 / Math.PI;

    function signForDate() {
      if (month === 12 && day >= signs[0].d) return signs[0];
      let result = signs[0];
      for (const sign of signs.slice(1)) {
        if (month > sign.m || (month === sign.m && day >= sign.d)) result = sign;
      }
      return result;
    }

    function flipLabels(key, angle) {
      buttons[key].forEach(button => {
        const position = wrap(labelAngles.get(button) + angle, 360);
        button.classList.toggle('vv-flip', position > 95 && position < 265);
      });
    }

    function setAngle(key, angle) {
      angles[key] = angle;
      rot[key].style.rotate = angle + 'deg';
      flipLabels(key, angle);
    }

    function liveAngle(key) {
      return unwrap(0, parseFloat(getComputedStyle(rot[key]).rotate) || 0);
    }

    function tick() {
      frame = undefined;
      running.forEach(({ preview }, key) => {
        const angle = liveAngle(key);
        flipLabels(key, angle);
        if (preview) previewDate(key, angle);
      });
      if (running.size) frame = requestAnimationFrame(tick);
    }

    function animateRing(key, path, duration, easing, preview = false) {
      const last = path[path.length - 1].angle;
      if (!duration || motion.matches || !canAnimate) {
        setAngle(key, last);
        return Promise.resolve(true);
      }
      const node = rot[key];
      const breath = path.length === 4;
      const name = breath ? 'vv-breathe' : 'vv-turn';
      node.style.setProperty('--vv-from', path[0].angle + 'deg');
      node.style.setProperty('--vv-to', last + 'deg');
      if (breath) {
        node.style.setProperty('--vv-rise', path[1].angle + 'deg');
        node.style.setProperty('--vv-fall', path[2].angle + 'deg');
      }
      node.style.animation = `${name} ${duration}ms ${easing} forwards`;
      const animation = node.getAnimations().find(item => item.animationName === name);
      if (!animation) {
        node.style.removeProperty('animation');
        setAngle(key, last);
        return Promise.resolve(true);
      }
      running.set(key, { animation, preview });
      frame ??= requestAnimationFrame(tick);
      return animation.finished.then(() => {
        if (running.get(key)?.animation !== animation) return false;
        running.delete(key);
        setAngle(key, last);
        node.style.removeProperty('animation');
        animation.cancel();
        return true;
      }, () => false);
    }

    function freezeRings() {
      running.forEach(({ animation }, key) => {
        const angle = liveAngle(key);
        rot[key].style.removeProperty('animation');
        animation.cancel();
        setAngle(key, angle);
      });
      running.clear();
      cancelAnimationFrame(frame);
      frame = undefined;
      pending = undefined;
    }

    function drawLines(name) {
      lines.classList.remove('is-on');
      clearTimeout(lineTimer);
      lineTimer = setTimeout(() => {
        const constellation = catalog.lines[name];
        const nodes = [];
        const svg = (tag, attributes) => {
          const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
          Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
          nodes.push(node);
        };
        if (constellation) {
          const paths = constellation.l || constellation;
          paths.forEach(path => svg('polyline', { points: path.map(point => point.join(',')).join(' ') }));
          const stars = constellation.s || [...new Map(paths.flat().map(point => [point.join(','), point])).values()];
          stars.forEach(([x, y, magnitude]) => svg('circle', {
            class: magnitude ? 'm' + magnitude : '', cx: x, cy: y,
            r: [0, 5.3, 7.7, 10.6][magnitude] || 5.5
          }));
        }
        lines.replaceChildren(...nodes);
        requestAnimationFrame(() => lines.classList.add('is-on'));
      }, motion.matches ? 0 : 420);
    }

    function preloadNeighbors(name) {
      const index = signs.findIndex(sign => sign.n === name);
      for (const offset of [-1, 1]) {
        const image = new Image();
        image.src = catalog.figures[signs[(index + offset + 12) % 12].n];
      }
    }

    function triggerSweep() {
      if (!sweep || motion.matches) return;
      sweep.classList.remove('go');
      void sweep.offsetWidth;
      sweep.classList.add('go');
    }

    function showFigure(name) {
      wanted = name;
      if (name === shown) return;
      const current = figures.find(image => image.classList.contains('is-on'));
      const next = figures.find(image => image !== current);
      next.src = catalog.figures[name];
      next.decode().then(() => {
        if (wanted !== name || shown === name) return;
        next.classList.add('is-on');
        current.classList.remove('is-on');
        shown = name;
        drawLines(name);
        triggerSweep();
      }).catch(() => {});
      preloadNeighbors(name);
    }

    function fillRow(row, product, role, fallback) {
      const available = Boolean(product?.available);
      row.input.disabled = !available;
      row.input.checked = available && row.selected !== false;
      row.node.classList.toggle('is-out', !available);
      row.node.dataset.variant = available ? product.id : '';
      row.node.dataset.price = available ? product.price : 0;
      const name = product?.name || fallback;
      row.role.textContent = role;
      row.input.setAttribute('aria-label', 'Includi nel corredo: ' + name);
      row.image.hidden = !product?.img;
      if (product?.img) row.image.src = product.img;
      else row.image.removeAttribute('src');
      row.name.textContent = name;
      row.price.textContent = available ? price(product.price) : 'Esaurito';
    }

    function setSelected(button, checked) {
      if ((button.getAttribute('aria-checked') === 'true') === checked) return;
      button.setAttribute('aria-checked', String(checked));
      button.tabIndex = checked ? 0 : -1;
      if (!checked) button.classList.remove('is-revealed');
    }

    function selectDay(nextDay) {
      for (const key of ['a', 'b']) {
        for (const button of buttons[key]) setSelected(button, Number(button.dataset.d) === nextDay);
        rot[key].classList.toggle('is-idle', dayKey(nextDay) !== key);
      }
    }

    function selectLabels() {
      buttons.m.forEach(button => setSelected(button, Number(button.dataset.m) === month));
      selectDay(day);
      for (const button of [...buttons.a, ...buttons.b]) {
        if (Number(button.dataset.d) > maxDays[month - 1]) button.setAttribute('aria-disabled', 'true');
        else button.removeAttribute('aria-disabled');
      }
    }

    function valueAt(key, angle) {
      const { step, first, count } = rings[key];
      return first + wrap(Math.round(-angle / step), count);
    }

    function previewDate(key, angle) {
      const value = valueAt(key, angle);
      if (key === 'm') buttons.m.forEach(button => setSelected(button, Number(button.dataset.m) === value));
      else if (value <= maxDays[month - 1]) selectDay(value);
    }

    function paintDate(animate) {
      selectLabels();
      const sign = signForDate();
      const current = catalog.months[month] || {};
      const element = elements[sign.el];
      const date = day + ' ' + months[month - 1];
      const glyph = $('.vv-glyph');
      const updateGlyph = () => {
        glyph.textContent = sign.g + '\ufe0e';
        glyph.dataset.s = sign.n;
        glyph.classList.remove('is-out');
      };
      clearTimeout(glyphTimer);
      if (animate && !motion.matches && glyph.dataset.s !== sign.n) {
        glyph.classList.add('is-out');
        glyphTimer = setTimeout(updateGlyph, 300);
      } else {
        updateGlyph();
      }
      showFigure(sign.n);
      field('data').textContent = date;
      field('segno').textContent = sign.n;
      field('pietra').textContent = current.s || '—';
      field('pietre').textContent = capitalize(sign.pietre);
      field('elg').textContent = element.g + '\ufe0e';
      field('el').textContent = capitalize(sign.el);
      field('note').textContent = (sign.m === month ? current.late : current.early) ||
        [current.note, sign.fr].filter(Boolean).join(' ');
      field('per').textContent = 'per il ' + date;
      fillRow(rows[0], current.st, 'Pietra del mese', current.s || 'Pietra');
      fillRow(rows[1], catalog.elements[sign.el], element.per, capitalize(sign.el));
      fillRow(rows[2], current.j, 'Il gioiello', 'Gioiello');
      window.bzPick.paint(pickRoot, false, animate);
      clearDateFades();
      if (animate && !motion.matches && canAnimate) root.classList.add('is-date-in');
      const live = $('.bz-live');
      live.textContent = date + ', ' + sign.n + '.';
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => {
        live.textContent = 'Corredo: ' + rows.map(row => row.name.textContent).join(', ') + '.';
      }, 600);
    }

    function reveal() {
      const pre = vv.classList.contains('is-pre');
      observer?.disconnect();
      vv.classList.remove('is-pre');
      cart.inert = false;
      if (pre) {
        vv.classList.add('is-land');
        vv.querySelectorAll('[aria-checked="true"]').forEach(button => button.classList.add('is-revealed'));
        triggerSweep();
      }
    }

    function clearDateFades() {
      root.classList.remove('is-date-out', 'is-date-in');
      dateFades.forEach(animation => animation.cancel());
      dateFades = [];
    }

    function takeControl() {
      interacted = entered = true;
      root.classList.add('is-interacted');
      clearTimeout(breathTimer);
      freezeRings();
      clearDateFades();
      root.classList.remove('is-content-pre', 'is-content-entering');
      contentObserver?.disconnect();
      reveal();
    }

    function showDate() {
      setAngle('m', targetOf('m', month));
      const key = dayKey(day);
      setAngle(key, targetOf(key, day));
      paintDate(false);
    }

    function breathe() {
      if (interacted || motion.matches || !root.isConnected) return;
      const key = dayKey(day);
      for (const [ring, direction] of [['m', 1], [key, -1]]) {
        const angle = angles[ring];
        animateRing(ring, [
          { angle }, { angle: angle + direction * 5.5 },
          { angle: angle - direction * 5.5 }, { angle }
        ], 1250, 'ease-in-out');
      }
    }

    async function enter() {
      if (entered || !root.isConnected) return;
      entered = true;
      if (motion.matches || !vv.classList.contains('is-pre')) {
        root.classList.remove('is-content-pre');
        contentObserver?.disconnect();
        showDate();
        reveal();
        return;
      }
      const key = dayKey(day);
      if (!narrow.matches) {
        root.classList.replace('is-content-pre', 'is-content-entering');
        setTimeout(() => { cart.inert = false; }, 300);
      }
      const finished = await Promise.all([['m', month], [key, day]].map(([ring, value]) =>
        animateRing(ring, [{ angle: angles[ring] }, { angle: targetOf(ring, value) }], 1800, DRAG.snapEase)));
      if (finished.every(Boolean) && !interacted) {
        reveal();
        breathTimer = setTimeout(breathe, 500);
      }
    }

    function prepareEntrance() {
      if (motion.matches || !canAnimate || typeof IntersectionObserver !== 'function') return;
      cart.inert = true;
      root.classList.add('is-content-pre');
      vv.classList.add('is-pre');
      // Both active rings start one full turn plus their date offset from the target.
      for (const key of ['m', dayKey(day)]) setAngle(key, 360);
      observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.intersectionRatio >= 0.4)) return;
        observer.disconnect();
        enter();
      }, { threshold: 0.4 });
      observer.observe(vv);
      if (!narrow.matches) return;
      contentObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-content-in');
          if (entry.target === cart) cart.inert = false;
          contentObserver.unobserve(entry.target);
        }
      }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
      contentObserver.observe(alm);
      contentObserver.observe(cart);
    }

    async function commitDate(nextMonth, nextDay, key) {
      nextDay = Math.min(nextDay, maxDays[nextMonth - 1]);
      const selection = { month: nextMonth, day: nextDay };
      pending = selection;
      const dayRing = dayKey(nextDay);
      const moves = [['m', nextMonth], [dayRing, nextDay]];
      const snaps = moves.map(([ring, value]) => {
        const angle = angles[ring];
        const delta = unwrap(angle, targetOf(ring, value));
        return { ring, angle, delta, duration: Math.abs(delta) < .01 ? 0 : DRAG.snapMs };
      });
      const changesDate = nextMonth !== month || nextDay !== day;
      let fades = [];
      if (changesDate && canAnimate && !motion.matches) {
        const duration = Math.max(...snaps.map(snap => snap.duration));
        root.style.setProperty('--vv-date-delay', Math.max(0, duration - 160) + 'ms');
        root.classList.add('is-date-out');
        dateFades = [alm, pickRows].flatMap(node => node.getAnimations())
          .filter(animation => animation.animationName === 'vv-date-out');
        fades = dateFades.map(animation => animation.finished.then(() => true, () => false));
      }
      const turns = snaps.map(({ ring, angle, delta, duration }) => animateRing(ring,
        [{ angle }, { angle: angle + delta }], duration, DRAG.snapEase, ring === key));
      const finished = await Promise.all([...turns, ...fades]);
      if (pending !== selection || !finished.every(Boolean)) return false;
      pending = undefined;
      month = nextMonth;
      day = nextDay;
      // Use the canonical angles after the shortest-path snap, including after several turns.
      moves.forEach(([ring, value]) => setAngle(ring, targetOf(ring, value)));
      if (changesDate) paintDate(true);
      else selectLabels();
      return true;
    }

    function snapValue(key, value, current) {
      if (key === 'm') return commitDate(value, current.day, key);
      return commitDate(current.month, value, key);
    }

    function handleControls(group, selector, isMonth) {
      const read = button => Number(button.dataset.m || button.dataset.d);
      const select = (value, focus = false) => {
        const current = pending || { month, day };
        takeControl();
        const key = isMonth ? 'm' : dayKey(value);
        snapValue(key, value, current);
        if (focus) {
          const target = group.querySelector(selector + '[data-' + (isMonth ? 'm' : 'd') + '="' + value + '"]');
          target.focus({ preventScroll: true });
        }
      };
      group.addEventListener('click', event => {
        const button = event.target.closest(selector);
        if (drag || event.detail > 0 || !button || button.getAttribute('aria-disabled') === 'true') return;
        select(read(button), true);
      });
      group.addEventListener('keydown', event => {
        if (drag) return;
        const current = pending || { month, day };
        const target = event.target.closest(selector);
        if (!target) return;
        const limit = isMonth ? 12 : maxDays[current.month - 1];
        let value = read(target);
        switch (event.key) {
          case 'ArrowRight': case 'ArrowDown': value++; break;
          case 'ArrowLeft': case 'ArrowUp': value--; break;
          case 'Home': value = 1; break;
          case 'End': value = limit; break;
          case 'Enter': case ' ': break;
          default: return;
        }
        event.preventDefault();
        select(wrap(value - 1, limit) + 1, true);
      });
    }

    function onDown(event) {
      if (drag || event.button !== 0) return;
      const hit = event.currentTarget;
      const key = hit.dataset.ring;
      takeControl();
      const bounds = vv.getBoundingClientRect();
      const cx = bounds.left + bounds.width / 2;
      const cy = bounds.top + bounds.height / 2;
      drag = {
        key, cx, cy,
        pointer: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        last: pointerAngle(event.clientX, event.clientY, cx, cy),
        moved: false,
        samples: [{ time: event.timeStamp, angle: angles[key] }]
      };
      hit.setPointerCapture(event.pointerId);
      hit.classList.add('is-hold');
      event.preventDefault();
    }

    function onMove(event) {
      if (!drag || drag.pointer !== event.pointerId) return;
      if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) <= DRAG.slop) return;
      const { key, cx, cy } = drag;
      const angle = pointerAngle(event.clientX, event.clientY, cx, cy);
      setAngle(key, angles[key] + unwrap(drag.last, angle));
      previewDate(key, angles[key]);
      drag.moved = true;
      drag.last = angle;
      drag.samples.push({ time: event.timeStamp, angle: angles[key] });
      drag.samples = drag.samples.filter(sample => event.timeStamp - sample.time <= DRAG.sample);
      if (event.cancelable) event.preventDefault();
    }

    async function onUp(event) {
      if (!drag || drag.pointer !== event.pointerId) return;
      const cancelled = event.type !== 'pointerup';
      if (!cancelled) onMove(event);
      const { key, moved, samples } = drag;
      const hit = event.currentTarget;
      drag = null;
      hit.classList.remove('is-hold');
      if (hit.hasPointerCapture(event.pointerId)) hit.releasePointerCapture(event.pointerId);

      if (!moved && !cancelled) {
        const button = document.elementsFromPoint(event.clientX, event.clientY)
          .find(node => buttons[key].includes(node));
        if (button) {
          if (button.getAttribute('aria-disabled') !== 'true') {
            button.focus({ preventScroll: true });
            snapValue(key, Number(button.dataset.m || button.dataset.d), { month, day });
          }
          return;
        }
      }

      if (cancelled && !moved) {
        commitDate(month, day, key);
        return;
      }
      const first = samples[0];
      const last = samples[samples.length - 1];
      const elapsed = last && first ? last.time - first.time : 0;
      if (moved && !cancelled && canAnimate && !motion.matches && elapsed > 0) {
        const offset = (last.angle - first.angle) * DRAG.tau / elapsed;
        const coast = Math.max(-DRAG.maxCoast, Math.min(offset, DRAG.maxCoast));
        if (Math.abs(coast) >= DRAG.coastMin) {
          const angle = angles[key];
          const finished = await animateRing(key, [{ angle }, { angle: angle + coast }],
            DRAG.coastMs, DRAG.coastEase, true);
          if (!finished) return;
        }
      }
      snapValue(key, valueAt(key, angles[key]), { month, day });
    }

    rows.forEach(row => row.input.addEventListener('change', () => { row.selected = row.input.checked; }));
    pickRoot._extra = checked => {
      const properties = {};
      if (checked.length === rows.length) properties._corredo = months[month - 1] + ' · ' + signForDate().n;
      if (gift && dedication.checked && message.value.trim()) properties.Dedica = message.value.trim();
      return properties;
    };
    window.bzPick.init(pickRoot, { format: price });
    handleControls(rot.m, '.vv-mo', true);
    handleControls($('.vv-gd'), '.vv-dy', false);
    root.querySelectorAll('.vv-hit').forEach(hit => {
      hit.addEventListener('pointerdown', onDown);
      hit.addEventListener('pointermove', onMove);
      hit.addEventListener('pointerup', onUp);
      hit.addEventListener('pointercancel', onUp);
      hit.addEventListener('lostpointercapture', onUp);
    });

    const giftPanel = $('.c3-gift');
    const messagePanel = $('.c3-msgw');
    const modes = [...root.querySelectorAll('.c2-pills button')];
    modes.forEach(button => button.addEventListener('click', () => {
      gift = button.dataset.per === 'regalo';
      modes.forEach(mode => mode.setAttribute('aria-pressed', String(mode === button)));
      giftPanel.classList.toggle('is-open', gift);
      giftPanel.inert = !gift;
      giftPanel.setAttribute('aria-hidden', String(!gift));
      root.classList.toggle('is-gift', gift);
      field('tit').innerHTML = gift ? 'Il corredo <em>da regalare</em>' : 'Il tuo <em>corredo</em>';
    }));
    dedication.addEventListener('change', () => {
      messagePanel.classList.toggle('is-open', dedication.checked);
      messagePanel.inert = !dedication.checked;
    });
    if (figures[0].dataset.n !== shown) figures[0].src = catalog.figures[shown];
    drawLines(shown);
    preloadNeighbors(shown);
    // Liquid sets the fallback positions with transform before the script runs.
    keys.forEach(key => rot[key].style.removeProperty('transform'));
    // Keep the inactive day ring in its original position.
    setAngle('a', -292.5);
    setAngle('b', 0);
    showDate();
    prepareEntrance();

    motion.addEventListener('change', () => {
      if (!motion.matches) return;
      takeControl();
      showDate();
    });

    window.addEventListener('pageshow', event => {
      if (!event.persisted || !root.isConnected) return;
      const now = new Date();
      const dateChanged = now.toDateString() !== calendarDate;
      const staged = vv.classList.contains('is-pre');
      clearTimeout(breathTimer);
      if (!dateChanged && !staged) return;
      takeControl();
      if (dateChanged) {
        calendarDate = now.toDateString();
        month = now.getMonth() + 1;
        day = now.getDate();
      }
      showDate();
    });
  }

  const months = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const maxDays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const elements = {
    fuoco: { g: '🜂', per: 'Per il fuoco' },
    terra: { g: '🜃', per: 'Per la terra' },
    aria: { g: '🜁', per: 'Per l’aria' },
    acqua: { g: '🜄', per: 'Per l’acqua' }
  };
  function boot(scope = document) {
    if (!window.bzPick) {
      document.addEventListener('bz:pick-ready', () => boot(scope), { once: true });
      return;
    }
    scope.querySelectorAll('[data-bz-cielo]').forEach(init);
  }
  boot(document);
  document.addEventListener('shopify:section:load', event => {
    boot(event.target);
  });
})();
