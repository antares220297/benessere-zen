(() => {
  const main = document.querySelector('#MainContent');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const decks = '.bz-tarocchi .deck';
  const categories = '.category-row';
  const fans = '.deck__fan';
  const deckCards = fans + ' > .tc';
  const ritualRows = '#ritual .bz-pick__row';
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
  const candidates = [decks, categories, deckCards, heads, cards, images].join(',');
  const prepared = new WeakSet();
  const groups = new WeakMap();
  const cardTriggers = new WeakMap();

  const observer = main && 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const group = groups.get(entry.target);
      group.revealed = true;
      if (entry.target.matches(fans)) {
        group.items
          .map(item => ({ item, left: item.getBoundingClientRect().left }))
          .sort((a, b) => a.left - b.left)
          .forEach(({ item }, index) => item.style.setProperty('--bz-motion-offset', index * 70 + 'ms'));
      }
      group.items.forEach(item => item.classList.add('bz-motion-in'));
      group.items.length = 0;
      observer.unobserve(entry.target);
    }
  }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });

  function onScreen(element) {
    return element.getBoundingClientRect().top < innerHeight || element.matches(':target');
  }

  function scrollRow(element) {
    for (let parent = element.parentElement; parent && parent !== main; parent = parent.parentElement) {
      if (/^(auto|scroll)$/.test(getComputedStyle(parent).overflowX)) return parent;
    }
  }

  function stage(element, type, trigger, delay = 0) {
    if (prepared.has(element)) return;
    prepared.add(element);
    if ((!groups.has(trigger) && onScreen(trigger)) ||
        (type === 'head' && onScreen(element))) {
      element.classList.add('bz-motion-in');
      return;
    }
    let group = groups.get(trigger);
    if (!group) {
      group = { revealed: false, items: [] };
      groups.set(trigger, group);
      observer.observe(trigger);
    }
    if (group.revealed) {
      element.classList.add('bz-motion-in');
      return;
    }
    element.dataset.bzMotion = type;
    if (delay) element.style.setProperty('--bz-motion-offset', delay + 'ms');
    group.items.push(element);
  }

  function prepare(element) {
    if (prepared.has(element) || element.closest('#cielo,#libro,section.lb') || !element.getClientRects().length) return;
    const deck = element.closest(decks);
    if (deck) {
      if (element === deck) stage(deck, 'section', deck);
      else if (element.matches(deckCards)) {
        stage(element, 'deal', element.parentElement);
      }
      return;
    }
    if (element.matches(categories)) {
      prepared.add(element);
      [...element.querySelectorAll(':scope > a')].forEach((link, index) => {
        stage(link, 'pop', element, index * 60);
      });
      return;
    }
    if (element.matches(cards)) {
      const ritual = element.matches(ritualRows);
      const row = ritual ? null : scrollRow(element);
      const section = element.closest('section,.shopify-section');
      const heading = ritual ? null : section?.querySelector(heads);
      const trigger = row || (heading?.dataset.bzMotion === 'head' ? heading : element);
      const siblings = [...element.parentElement.children].filter(el => el.matches(ritual ? ritualRows : cards));
      const step = Math.min(5, siblings.indexOf(element));
      cardTriggers.set(element, trigger);
      stage(element, 'card', trigger, heading ? 280 : 0);
      if (element.dataset.bzMotion === 'card') element.style.setProperty('--bz-motion-step', step);
      return;
    }
    if (element.matches(images)) {
      const card = element.closest(cards);
      if (card && !prepared.has(card)) prepare(card);
      const trigger = card ? cardTriggers.get(card) || card : element;
      const type = /^(hidden|clip)$/.test(getComputedStyle(element.parentElement).overflowX) ? 'zoom' : 'image';
      stage(element, type, trigger);
      return;
    }
    if (element.matches('h1,h2')) {
      const kicker = element.previousElementSibling;
      const lead = element.parentElement.querySelector(':scope > .bz-sh-sub') ||
        (element.nextElementSibling?.matches('p:not([role]),.cura-quote-copy') ? element.nextElementSibling :
          element.parentElement.querySelector(':scope > p:not([role])'));
      stage(element, 'head', element, 80);
      if (kicker?.matches('.bz-kick,[class*=kicker],[class*=eyebrow]')) stage(kicker, 'head', element);
      if (lead) stage(lead, 'head', element, 160);
    } else {
      stage(element, 'head', element);
    }
  }

  function scan(root) {
    if (root.matches(candidates)) prepare(root);
    root.querySelectorAll(candidates).forEach(prepare);
  }

  document.documentElement.classList.add('bz-motion');
  if (observer && !reduced.matches) {
    scan(main);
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
