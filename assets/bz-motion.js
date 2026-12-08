(() => {
  const main = document.querySelector('#MainContent');
  const footerArea = document.querySelector('.bz-footer-area');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const defaultMargin = '0px 0px -48px 0px';
  const footerMargin = '0px 0px -24px 0px';
  const decks = '.bz-tarocchi .deck';
  const categories = '.category-row';
  const blockHeaders = '.bz-sh,.store-bleed-copy';
  const visualBlocks = '#ritual [data-ritual-set]:not([hidden]) .ritual-visual,.bz-officina .bz-officina-stage,.store-bleed-inner>img';
  const waveContainers = '#ritual [data-ritual-set]:not([hidden]) .ritual-list,.bz-officina .bz-officina-prods,.faq-card [data-faq-panel]:not([hidden])';
  const heads = '.bz-related__head,.categories>h2,.split-copy>:is(h1,h2),.cura-hero-copy,.cura-quote-text,' +
    '.ay-copy>:is(h1,h2),.ayt-head-row,#tre-energie>h2,#ay-prod-title,#ay-faq-title,' +
    '.shop-hero-copy,.shop-visit-col>h2,.shop-gallery-head>h2,' +
    '.bz-page-chi-siamo section>h2,.visit-copy>h2,.contact-hero,#form-title,.hours-top,' +
    '.plp-head-row,.plp-head>h1,.bz-buy h1';
  const cards = '.bz-product-tile,.compare-grid>*,.ritual-row,.spheres>a,' +
    '.intention,.cura-quote,.cura-hours,.cura-routine-product,.ay-cat,' +
    '.shop-visit-col,.tour-card,.cards>.info-card,.contact-tile,.hours-card,.bz-dbento>article';
  const images = '.split-photo img,.cura-hero>img,.cura-quote-photo img,.ay-photo img,' +
    '.ayt-fig img,.shop-hero>img,.bz-stage img';
  const candidates = [decks, categories, blockHeaders, visualBlocks, waveContainers, heads, cards, images].join(',');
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

  function scrollRow(element) {
    for (let parent = element.parentElement; parent && parent !== main; parent = parent.parentElement) {
      if (/^(auto|scroll)$/.test(getComputedStyle(parent).overflowX)) return parent;
    }
  }

  function stage(element, type, trigger, delay = 0, rootMargin = defaultMargin, threshold = 0.08) {
    if (prepared.has(element)) return;
    prepared.add(element);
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

  function prepare(element) {
    if (prepared.has(element) ||
        element.closest('#cielo,#libro,section.lb,.home-hero,.bz-officina-prods[data-officina-swapped],[data-ritual-set][data-ritual-swapped],[data-faq-panel][data-faq-swapped]') ||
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

    // Category spheres: ONE container observer, smooth wave without bounce
    if (element.matches(categories)) {
      prepared.add(element);
      const links = [...element.querySelectorAll(':scope > a')];
      stageWave(element, links, 'pop', 65, 6);
      return;
    }

    // Cohesive section headers & Store copy column (1 single glide, zero micro-splitting)
    if (element.matches(blockHeaders)) {
      const delay = element.matches('.store-bleed-copy') && innerWidth >= 1024 ? 120 : 0;
      const trigger = element.matches('.store-bleed-copy') && innerWidth >= 1024
        ? (element.closest('.store-bleed-inner') || element)
        : element;
      stage(element, 'head', trigger, delay, margin, 0.1);
      return;
    }

    // Cohesive visual frames (photo + caption together as 1 calm glide)
    if (element.matches(visualBlocks)) {
      stage(element, 'image', element, 0, margin, 0.08);
      return;
    }

    // Container-driven waves (DMTG useStaggerAnimation style)
    if (element.matches(waveContainers)) {
      prepared.add(element);
      if (element.matches('.ritual-list')) {
        const rows = [...element.querySelectorAll('.bz-pick__row')];
        stageWave(element, rows, 'card', 85, 3);
      } else if (element.matches('.bz-officina-prods')) {
        const tiles = [...element.children].filter(el => el.matches('.bz-product-tile'));
        stageWave(element, tiles, 'card', 80, 4);
      } else if (element.matches('[data-faq-panel]')) {
        const items = [...element.children].filter(el => el.matches('details'));
        stageWave(element, items, 'soft', 70, 4);
      }
      return;
    }

    // Cards on secondary pages (skip home waves already handled by their container)
    if (element.matches(cards)) {
      if (element.closest('.bz-officina-prods,.ritual-list')) return;
      const row = scrollRow(element);
      const container = row || element.parentElement || element;
      const siblings = [...container.children].filter(el => el.matches(cards));
      const idx = Math.max(0, siblings.indexOf(element));
      stage(element, 'card', container, Math.min(4, idx) * 80, margin, 0.05);
      return;
    }

    // Standalone editorial images on secondary pages
    if (element.matches(images)) {
      if (element.closest(cards)) return;
      stage(element, 'image', element, 0, margin, 0.08);
      return;
    }

    // Secondary page headings
    if (element.matches(heads)) {
      if (element.closest(blockHeaders)) return;
      stage(element, 'head', element, 0, margin, 0.1);
    }
  }

  function scan(root) {
    if (root.matches(candidates)) prepare(root);
    root.querySelectorAll(candidates).forEach(prepare);
  }

  document.documentElement.classList.add('bz-motion');
  if (observer && !reduced.matches) {
    scan(main);
    if (footerArea) {
      footerArea.querySelectorAll('.bz-news__card').forEach(card => stage(card, 'section', card, 0, footerMargin, 0.08));
    }
    new MutationObserver(records => {
      for (const { target, addedNodes, type } of records) {
        if (type === 'attributes') scan(target);
        for (const node of addedNodes) if (node.nodeType === 1) scan(node);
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
    const cart = document.querySelector('[data-bz-header-cart], #cart-icon');
    if (cart && !reduced.matches) {
      cart.classList.remove('bz-cart-pulse');
      void cart.offsetWidth;
      cart.classList.add('bz-cart-pulse');
    }
    const button = detail?.button;
    if (!button?.isConnected) return;
    clearTimeout(timers.get(button));
    button.classList.add('bz-add-confirmed');
    timers.set(button, setTimeout(() => button.classList.remove('bz-add-confirmed'), 1600));
  });
})();
