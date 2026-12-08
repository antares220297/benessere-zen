(() => {
  const main = document.querySelector('#MainContent');
  const footerArea = document.querySelector('.bz-footer-area');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktopMotion = matchMedia('(min-width: 1024px)');
  const defaultMargin = () => desktopMotion.matches ? '0px 0px -16% 0px' : '0px 0px -15% 0px';
  const sectionMargin = '0px 0px -12% 0px';
  const footerMargin = '0px 0px -6% 0px';
  const decks = '.bz-tarocchi .deck';
  const categories = '.category-row';
  const ritualRows = '#ritual .bz-pick__row';
  const sections = '.ritual-section--home,.faq-card';
  const softs = '#ritual .bz-pills,#ritual .ritual-caption,#ritual .bz-pick__foot,' +
    '.bz-officina .bz-pills,.bz-officina-cap,.bz-officina > .bz-officina-layout > .bz-row-link,' +
    '.faq-card .bz-pills,.faq-card [data-faq-panel]:not([hidden]) > details,' +
    '.store-bleed-copy > :not(h2)';
  const heads = '.bz-sh>h2,.bz-related__head,.store-bleed-copy>h2,.bz-news__heading,' +
    '.categories>h2,.split-copy>:is(h1,h2),.cura-hero-copy,.cura-quote-text,' +
    '.ay-copy>:is(h1,h2),.ayt-head-row,#tre-energie>h2,#ay-prod-title,#ay-faq-title,' +
    '.shop-hero-copy,.shop-visit-col>h2,.shop-gallery-head>h2,' +
    '.bz-page-chi-siamo section>h2,.visit-copy>h2,.contact-hero,#form-title,.hours-top,' +
    '.plp-head-row,.plp-head>h1,.bz-buy h1';
  const cards = '.bz-product-tile,.compare-grid>*,.ritual-row,.bz-pick__row,.spheres>a,' +
    '.intention,.photo-card,.cura-quote,.cura-hours,.cura-routine-product,.ay-cat,' +
    '.shop-visit-col,.tour-card,.cards>.info-card,.contact-tile,.hours-card,.bz-dbento>article';
  const images = '.hero-photo,.split-photo img,.store-bleed-inner>img,.ritual-shot,' +
    '.bz-officina-scene,.cura-hero>img,.cura-quote-photo img,.ay-photo img,' +
    '.ayt-fig img,.shop-hero>img,.bz-stage img,:is(' + cards + ') img';
  const candidates = [decks, sections, categories, heads, softs, cards, images].join(',');
  const prepared = new WeakSet();
  const groups = new WeakMap();
  const cardTriggers = new WeakMap();

  const observers = new Map();
  function watch(rootMargin = defaultMargin()) {
    let obs = observers.get(rootMargin);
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
    }, { threshold: 0, rootMargin });
    observers.set(rootMargin, obs);
    return obs;
  }
  const observer = main && 'IntersectionObserver' in window && watch();

  function onScreen(element, rootMargin) {
    let limit = innerHeight;
    if (rootMargin) {
      const bottom = rootMargin.split(/\s+/)[2];
      if (bottom?.endsWith('%')) limit = innerHeight * (1 + parseFloat(bottom) / 100);
    }
    return element.getBoundingClientRect().top < limit || element.matches(':target');
  }

  function scrollRow(element) {
    for (let parent = element.parentElement; parent && parent !== main; parent = parent.parentElement) {
      if (/^(auto|scroll)$/.test(getComputedStyle(parent).overflowX)) return parent;
    }
  }

  function stage(element, type, trigger, delay = 0, rootMargin) {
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
      watch(rootMargin).observe(trigger);
    }
    if (group.revealed) {
      element.classList.add('bz-motion-in');
      return;
    }
    element.dataset.bzMotion = type;
    if (delay) element.style.setProperty('--bz-motion-offset', delay + 'ms');
    group.items.push(element);
  }

  function officinaBand(tile) {
    const box = tile.closest('.bz-officina-prods');
    if (!box) return null;
    const tiles = [...box.children].filter(el => el.matches('.bz-product-tile'));
    if (!tiles.length) return null;
    const lower = tiles.filter(el => el.offsetTop > tiles[0].offsetTop + 8);
    const band = lower.length ? lower : tiles;
    return band.includes(tile) ? band : null;
  }

  function prepare(element) {
    if (prepared.has(element) ||
        element.closest('#cielo,#libro,section.lb,.bz-officina-prods[data-officina-swapped],[data-ritual-set][data-ritual-swapped],[data-faq-panel][data-faq-swapped]') ||
        !element.getClientRects().length) return;
    const inFooter = Boolean(footerArea && footerArea.contains(element));
    const marginFor = (fallback) => inFooter ? footerMargin : fallback;
    const deck = element.closest(decks);
    if (deck) {
      if (element === deck) {
        stage(deck, 'section', deck, 0, sectionMargin);
        const head = deck.querySelector('.deck__head');
        if (head) {
          const items = [...head.children];
          items.forEach((child, i) => {
            stage(child, child.matches('h2') ? 'head' : 'soft', head, i * 95);
          });
        }
      }
      return;
    }
    if (element.matches(sections)) {
      stage(element, 'section', element, 0, sectionMargin);
      return;
    }
    if (element.matches(categories)) {
      prepared.add(element);
      [...element.querySelectorAll(':scope > a')].forEach((link, index) => {
        stage(link, 'pop', element, index * 55, '0px 0px -12% 0px');
      });
      return;
    }
    if (element.matches(softs)) {
      if (element.matches('.faq-card details')) {
        const siblings = [...element.parentElement.children].filter(el => el.matches('details'));
        stage(element, 'soft', element.parentElement, 100 + Math.min(5, siblings.indexOf(element)) * 65);
        return;
      }
      if (element.matches('.store-bleed-copy > :not(h2)')) {
        const copy = element.parentElement;
        const siblings = [...copy.children].filter(el => !el.matches('h2'));
        stage(element, 'soft', copy, 140 + Math.min(5, siblings.indexOf(element)) * 70);
        return;
      }
      if (element.matches('.bz-officina-cap')) {
        const stageEl = element.closest('.bz-officina-stage') || element;
        stage(element, 'soft', stageEl, 180);
        return;
      }
      if (element.matches('#ritual .ritual-caption')) {
        const vis = element.closest('.ritual-visual') || element;
        stage(element, 'soft', vis, 150);
        return;
      }
      if (element.matches('#ritual .bz-pick__foot')) {
        const firstRow = element.closest('.bz-pick')?.querySelector('.bz-pick__row') || element;
        stage(element, 'soft', firstRow, 240);
        return;
      }
      if (element.matches('.bz-pills')) {
        const sec = element.closest('section,.faq-card');
        const heading = sec?.querySelector('h2') || element;
        stage(element, 'soft', heading, 140);
        return;
      }
      stage(element, 'soft', element, 100);
      return;
    }
    if (element.matches(cards)) {
      if (element.matches(ritualRows)) {
        const siblings = [...element.parentElement.children].filter(el => el.matches(ritualRows));
        const trigger = siblings[0] || element;
        cardTriggers.set(element, trigger);
        stage(element, 'card', trigger);
        if (element.dataset.bzMotion === 'card') {
          element.style.setProperty('--bz-motion-step', Math.min(5, siblings.indexOf(element)));
        }
        return;
      }
      const band = officinaBand(element);
      if (band) {
        cardTriggers.set(element, band[0]);
        stage(element, 'card', band[0], 0, '0px 0px -14% 0px');
        if (element.dataset.bzMotion === 'card') {
          element.style.setProperty('--bz-motion-step', Math.min(5, band.indexOf(element)));
        }
        return;
      }
      const row = scrollRow(element);
      const section = element.closest('section,.shopify-section');
      const heading = section?.querySelector(heads);
      const trigger = row || (heading?.dataset.bzMotion === 'head' ? heading : element);
      const siblings = [...element.parentElement.children].filter(el => el.matches(cards));
      const step = Math.min(5, siblings.indexOf(element));
      cardTriggers.set(element, trigger);
      stage(element, 'card', trigger, heading ? 240 : 0, marginFor(undefined));
      if (element.dataset.bzMotion === 'card') element.style.setProperty('--bz-motion-step', step);
      return;
    }
    if (element.matches(images)) {
      const card = element.closest(cards);
      if (card && !prepared.has(card)) prepare(card);
      const trigger = card ? cardTriggers.get(card) || card : element;
      const type = /^(hidden|clip)$/.test(getComputedStyle(element.parentElement).overflowX) ? 'zoom' : 'image';
      stage(element, type, trigger, 0, marginFor(undefined));
      return;
    }
    if (element.matches('h1,h2')) {
      const kicker = element.previousElementSibling;
      const lead = element.parentElement.querySelector(':scope > .bz-sh-sub') ||
        (element.nextElementSibling?.matches('p:not([role]),.cura-quote-copy') ? element.nextElementSibling :
          element.parentElement.querySelector(':scope > p:not([role])'));
      const margin = marginFor(element.matches('.bz-officina > .bz-sh > h2') ? '0px 0px -15% 0px' : undefined);
      stage(element, 'head', element, 60, margin);
      if (kicker?.matches('.bz-kick,[class*=kicker],[class*=eyebrow]')) stage(kicker, 'head', element, 0, margin);
      if (lead && !lead.closest('.store-bleed-copy')) stage(lead, 'head', element, 150, margin);
    } else {
      stage(element, 'head', element, 0, marginFor(undefined));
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
      footerArea.querySelectorAll('.bz-news__card').forEach(card => stage(card, 'section', card, 0, footerMargin));
      scan(footerArea);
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
