(() => {
  const main = document.querySelector('#MainContent');
  const footerArea = document.querySelector('.bz-footer-area');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const defaultMargin = '0px 0px -48px 0px';
  const rowMargin = '0px 0px -36px 0px';
  const footerMargin = '0px 0px -24px 0px';
  const skipScope =
    '#cielo,#libro,section.lb,.home-hero,.cura-hero,.ay-hero,.shop-hero,.split.hero,' +
    '.contact-hero,.bz-pdp,.plp-head,.bz-search__form,.bz-faq-page__heading,.ayt-track,' +
    '.bz-officina-prods[data-officina-swapped],[data-ritual-set][data-ritual-swapped],' +
    '[data-faq-panel][data-faq-swapped],[data-bz-swapped]';
  const decks = '.bz-tarocchi .deck';
  const categories = '.category-row,.spheres';
  const blockHeaders =
    '.bz-sh,.store-bleed-copy,.bz-related__head,.split.story .split-copy,.ay-cose .ay-copy,' +
    '.ayt-head-row,.dosha-section>h2,.dosha-intro,#prodotti>h2,.ay-prod-intro,.ay-faq>h2,' +
    '.shop-gallery-head,.bz-page-chi-siamo section>h2,.categories>h2,.visit.info-card,' +
    '.contact-form,.hours-card,.plp-group-head,.plp-guide,.bz-page__body,' +
    '.month-panel:not([hidden]) .month-identity,.cura-quote-text';
  const visualBlocks =
    '#ritual [data-ritual-set]:not([hidden]) .ritual-visual,' +
    '.ritual-section [data-ritual-set]:not([hidden]) .ritual-visual,' +
    '.bz-officina .bz-officina-stage,.store-bleed-inner>img,' +
    '.split.story .split-photo,.ay-cose .ay-photo,.dosha-idea,' +
    '.cura-routine-layout,.cura-quote-photo';
  const waveContainers =
    '#ritual [data-ritual-set]:not([hidden]) .ritual-list,' +
    '.ritual-section [data-ritual-set]:not([hidden]) .ritual-list,' +
    '.bz-officina .bz-officina-prods,' +
    '.faq-card [data-faq-panel]:not([hidden]),.bz-faq-page .bz-faq,.ay-faq.bz-faq,' +
    '.shop-visit,.shop-gallery-grid,.cards,.contact-tiles,.intentions,.bz-dbento,' +
    '.compare-group:not([hidden]) .compare-grid,' +
    '.bz-catalog-grid,.bz-main-collections,.bz-related .pgrid,.bz-search__suggestions,' +
    '.ay-cat-grid,.ay-cats,.picked [data-picked-panel]:not([hidden]) .products,' +
    '#ayurveda .products,.month-panel:not([hidden]) .products';
  const candidates = [decks, categories, blockHeaders, visualBlocks, waveContainers].join(',');
  const prepared = new WeakSet();
  const groups = new WeakMap();

  const observers = new Map();
  function watch(rootMargin = defaultMargin, threshold = 0.08) {
    const key = rootMargin + '|' + threshold;
    let obs = observers.get(key);
    if (obs) return obs;
    obs = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const group = groups.get(entry.target);
        if (!group || group.revealed) continue;
        group.revealed = true;
        group.items.forEach(item => item.classList.add('bz-motion-in'));
        group.items.length = 0;
        obs.unobserve(entry.target);
      }
    }, { threshold, rootMargin });
    observers.set(key, obs);
    return obs;
  }
  const observer = main && 'IntersectionObserver' in window && watch();

  function onScreen(element, rootMargin) {
    let limit = innerHeight;
    if (rootMargin) {
      const bottom = rootMargin.split(/\s+/)[2];
      if (bottom?.endsWith('px')) limit = innerHeight + parseFloat(bottom);
      else if (bottom?.endsWith('%')) limit = innerHeight * (1 + parseFloat(bottom) / 100);
    }
    return element.getBoundingClientRect().top < limit || element.matches(':target');
  }

  function clearNestedMotion(element) {
    element.querySelectorAll('[data-bz-motion]').forEach(child => {
      child.removeAttribute('data-bz-motion');
      child.classList.remove('bz-motion-in');
    });
  }

  function stage(element, type, trigger, delay = 0, rootMargin = defaultMargin, threshold = 0.08) {
    if (prepared.has(element)) return;
    prepared.add(element);
    clearNestedMotion(element);
    if ((!groups.has(trigger) && onScreen(trigger, rootMargin)) ||
        (type === 'head' && onScreen(element, rootMargin))) {
      element.classList.add('bz-motion-in');
      return;
    }
    let group = groups.get(trigger);
    if (!group) {
      group = { revealed: false, items: [] };
      groups.set(trigger, group);
      watch(rootMargin, threshold).observe(trigger);
    }
    if (group.revealed) {
      element.classList.add('bz-motion-in');
      return;
    }
    element.dataset.bzMotion = type;
    if (delay) element.style.setProperty('--bz-motion-offset', delay + 'ms');
    group.items.push(element);
  }

  function stageWave(container, items, type, stepDelay, maxSteps = 4) {
    items.forEach((item, i) => {
      stage(item, type, container, Math.min(maxSteps, i) * stepDelay, defaultMargin, 0.05);
    });
  }

  function isHorizontalStrip(container) {
    if (/^(auto|scroll)$/.test(getComputedStyle(container).overflowX)) return true;
    const first = container.firstElementChild;
    const last = container.lastElementChild;
    if (first && last && first !== last) {
      const fr = first.getBoundingClientRect();
      const lr = last.getBoundingClientRect();
      if (Math.abs(fr.top - lr.top) < 20 && lr.right > innerWidth + 8) return true;
    }
    return false;
  }

  function stageRows(container, items, type, stepDelay, desktopCols = 4) {
    if (!items.length) return;
    if (isHorizontalStrip(container)) {
      stageWave(container, items, type, stepDelay, 4);
      return;
    }
    const cols = innerWidth >= 1024 ? desktopCols : (innerWidth >= 640 ? Math.min(3, desktopCols) : 2);
    if (items.length <= cols + 2) {
      stageWave(container, items, type, stepDelay, cols);
      return;
    }
    for (let i = 0; i < items.length; i += cols) {
      const row = items.slice(i, i + cols);
      const trigger = row[0];
      row.forEach((item, colIdx) => {
        stage(item, type, trigger, colIdx * stepDelay, rowMargin, 0.05);
      });
    }
  }

  function directChildren(container, selector) {
    return [...container.children].filter(el => !el.hidden && el.matches(selector));
  }

  function prepare(element) {
    if (prepared.has(element) ||
        element.closest(skipScope) ||
        !element.getClientRects().length) return;
    const inFooter = Boolean(footerArea && footerArea.contains(element));
    const margin = inFooter ? footerMargin : defaultMargin;

    // Tarocchi: animate each .deck__head as ONE cohesive editorial block
    const deck = element.closest(decks);
    if (deck) {
      if (element === deck) {
        prepared.add(deck);
        const head = deck.querySelector('.deck__head');
        if (head) stage(head, 'head', head, 0, defaultMargin, 0.1);
      }
      return;
    }

    // Category spheres (home + secondary pages): ONE container observer, smooth wave without bounce
    if (element.matches(categories)) {
      prepared.add(element);
      const links = directChildren(element, 'a');
      stageWave(element, links, 'pop', 65, 6);
      return;
    }

    // Cohesive editorial blocks & section headers (1 single glide, zero micro-splitting)
    if (element.matches(blockHeaders)) {
      if (element.parentElement?.closest(blockHeaders)) return;
      let delay = 0;
      let trigger = element;
      if (element.matches('.store-bleed-copy') && innerWidth >= 1024) {
        delay = 120;
        trigger = element.closest('.store-bleed-inner') || element;
      } else if (element.matches('.dosha-intro') && element.previousElementSibling?.matches('h2')) {
        delay = 70;
        trigger = element.previousElementSibling;
      } else if (element.matches('.ay-prod-intro') && element.previousElementSibling?.matches('h2')) {
        delay = 70;
        trigger = element.previousElementSibling;
      }
      stage(element, 'head', trigger, delay, margin, 0.1);
      return;
    }

    // Cohesive visual frames (photo + caption together as 1 calm glide)
    if (element.matches(visualBlocks)) {
      if (element.parentElement?.closest(visualBlocks)) return;
      stage(element, 'image', element, 0, margin, 0.08);
      return;
    }

    // Container-driven & row-chunked waves across home and all secondary pages
    if (element.matches(waveContainers)) {
      prepared.add(element);
      if (element.matches('.ritual-list')) {
        const rows = [...element.querySelectorAll('.bz-pick__row')];
        stageWave(element, rows, 'card', 85, 3);
      } else if (element.matches('.bz-officina-prods')) {
        stageWave(element, directChildren(element, '.bz-product-tile'), 'card', 80, 4);
      } else if (element.matches('[data-faq-panel],.bz-faq')) {
        stageWave(element, directChildren(element, 'details'), 'soft', 70, 4);
      } else if (element.matches('.shop-visit')) {
        stageWave(element, directChildren(element, '.shop-visit-col'), 'card', 90, 2);
      } else if (element.matches('.shop-gallery-grid')) {
        stageRows(element, directChildren(element, '.tour-card'), 'card', 75, 3);
      } else if (element.matches('.cards')) {
        stageWave(element, directChildren(element, '.info-card'), 'card', 90, 4);
      } else if (element.matches('.contact-tiles')) {
        stageWave(element, directChildren(element, '.contact-tile'), 'card', 80, 4);
      } else if (element.matches('.intentions')) {
        stageRows(element, directChildren(element, '.intention'), 'card', 80, 3);
      } else if (element.matches('.bz-dbento')) {
        stageWave(element, directChildren(element, 'article'), 'card', 80, 4);
      } else if (element.matches('.compare-grid')) {
        stageWave(element, directChildren(element, '*'), 'card', 85, 3);
      } else if (element.matches('.ay-cats')) {
        stageRows(element, directChildren(element, '.ay-cat'), 'card', 80, 3);
      } else {
        // Product & collection grids: smooth row-by-row wave (2 cols mobile, 4 cols desktop)
        const tiles = directChildren(element, '.bz-product-tile,article,a');
        stageRows(element, tiles, 'card', 75, 4);
      }
    }
  }

  function scan(root) {
    if (root.matches(candidates)) prepare(root);
    root.querySelectorAll(candidates).forEach(prepare);
  }

  function armAdd(button) {
    if (!button || button.querySelector('.bz-add-mark')) return;
    const mark = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    mark.setAttribute('viewBox', '0 0 256 256');
    mark.setAttribute('class', 'bz-add-mark');
    mark.setAttribute('aria-hidden', 'true');
    mark.setAttribute('focusable', 'false');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('pathLength', '1');
    path.setAttribute('d', 'M43 128 L96 181 L213 64');
    mark.append(path);
    button.append(mark);
  }

  function armAdds(root) {
    if (!root?.querySelectorAll) return;
    if (root.nodeType === 1 && root.matches?.('[data-bz-add]')) armAdd(root);
    root.querySelectorAll('[data-bz-add]').forEach(armAdd);
  }

  document.documentElement.classList.add('bz-motion');
  armAdds(document);
  if (reduced.matches) {
    document.querySelectorAll('[data-bz-motion]').forEach(el => el.removeAttribute('data-bz-motion'));
  } else if (observer) {
    scan(main);
    if (footerArea) {
      footerArea.querySelectorAll('.bz-news__card').forEach(card => stage(card, 'section', card, 0, footerMargin, 0.08));
    }
    new MutationObserver(records => {
      for (const { target, addedNodes, type } of records) {
        if (type === 'attributes') scan(target);
        for (const node of addedNodes) if (node.nodeType === 1) {
          scan(node);
          armAdds(node);
        }
      }
    }).observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
  }

  let pending = [];
  const timers = new WeakMap();
  function cartAdd(url, method) {
    try {
      const address = new URL(url, location.href);
      return method?.toUpperCase() === 'POST' && address.origin === location.origin &&
        /\/cart\/add(?:\.js)?\/?$/.test(address.pathname);
    } catch {
      return false;
    }
  }

  function remember(id, button) {
    if (!id || !button) return;
    const now = Date.now();
    pending = pending.filter(e => e.expires > now).slice(-15);
    pending.push({ id: String(id), button, expires: now + 10000 });
  }

  document.addEventListener('submit', event => {
    const form = event.target;
    const button = event.submitter;
    if (!cartAdd(button?.getAttribute('formaction') || form.action, button?.getAttribute('formmethod') || form.method)) return;
    remember(new FormData(form).get('id'), button);
  }, true);
  document.addEventListener('click', ({ target }) => {
    const button = target.closest('button[data-bz-add]:enabled');
    if (button) remember(button.dataset.bzAdd, button);
  }, true);

  function requestButton(data) {
    if (typeof data === 'string') {
      try { data = JSON.parse(data); }
      catch { data = new URLSearchParams(data); }
    }
    const id = String(data?.items?.[0]?.id || data?.id || data?.get?.('id'));
    const index = pending.findIndex(entry => entry.id === id && entry.expires > Date.now());
    if (index >= 0) return pending.splice(index, 1)[0].button;
  }

  const fetch = window.fetch;
  window.fetch = function (input, init) {
    const result = fetch.apply(this, arguments);
    if (!cartAdd(input?.url || input, init?.method ?? input?.method)) return result;
    const button = requestButton(init?.body);
    result.then(response => {
      if (response.ok) document.dispatchEvent(new CustomEvent('bz:cart:added', { detail: { button } }));
    }).catch(() => {});
    return result;
  };

  document.addEventListener('bz:cart:added', ({ detail }) => {
    const button = detail?.button;
    if (!button?.isConnected || !button.matches('[data-bz-add]')) return;
    const fresh = !button.querySelector('.bz-add-mark');
    armAdd(button);
    clearTimeout(timers.get(button));
    if (fresh) void button.offsetWidth;
    button.classList.add('bz-add-confirmed');
    timers.set(button, setTimeout(() => button.classList.remove('bz-add-confirmed'), 1600));
  });

  const shaken = new WeakSet();
  function shakeField(field) {
    if (!field) return;
    field.classList.remove('bz-shake');
    void field.offsetWidth;
    field.classList.add('bz-shake');
    field.addEventListener('animationend', () => field.classList.remove('bz-shake'), { once: true });
  }

  document.addEventListener('invalid', event => {
    const field = event.target;
    if (!(field instanceof HTMLElement)) return;
    const form = field.closest('#newsletter-form, #contact_form, .contatti form.contact-form');
    if (!form || shaken.has(form)) return;
    shaken.add(form);
    shakeField(field);
    setTimeout(() => shaken.delete(form), 0);
  }, true);

  function contactField(form, name) {
    const map = {
      email: 'input[type="email"]',
      name: 'input[name="contact[name]"]',
      author: 'input[name="contact[name]"]',
      body: 'textarea[name="contact[body]"]',
      phone: 'input[type="tel"]'
    };
    return form.querySelector(map[name] || `[name="contact[${name}]"]`);
  }

  const newsletter = document.getElementById('newsletter-form');
  if (newsletter?.querySelector('[role="alert"]')) shakeField(newsletter.querySelector('input[type="email"]'));
  const contact = document.querySelector('#contact_form, .contatti form.contact-form');
  const contactAlert = contact?.querySelector('[role="alert"]');
  if (contact && contactAlert) {
    const names = (contactAlert.dataset.bzErrorFields || '').split(',').map(name => name.trim()).filter(Boolean);
    const fields = names.length
      ? names.map(name => contactField(contact, name)).filter(Boolean)
      : [...contact.querySelectorAll('input[required], textarea[required]')];
    fields.forEach(shakeField);
  }
})();
