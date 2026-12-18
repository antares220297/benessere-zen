(() => {
  const root = document.querySelector('#ps');
  if (!root) return;
  const panel = root.querySelector('.ps-panel');
  const input = root.querySelector('#ps-input');
  const list = root.querySelector('#ps-list');
  const groups = root.querySelector('#ps-groups');
  const foot = root.querySelector('#ps-foot');
  const idle = root.querySelector('#ps-idle');
  const skel = root.querySelector('#ps-skel');
  const none = root.querySelector('#ps-none');
  const noneQ = root.querySelector('#ps-none-q');
  const error = root.querySelector('#ps-error');
  const live = root.querySelector('#ps-live');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cache = new Map();
  let opener = null;
  let searchGen = 0;
  let searchCloseTimer = 0;
  let searchCloseFinish = null;
  let timer = 0;
  let request = null;
  let active = -1;
  let hadResults = false;
  const inerted = [];

  const options = () => [...list.querySelectorAll('[role="option"]')];

  function setInert(on) {
    const nodes = document.querySelectorAll('main, .bz-chrome, .bz-footer-area, .cart-overlay');
    if (on) {
      inerted.length = 0;
      nodes.forEach(node => {
        if (node.contains(root)) return;
        inerted.push([node, node.hasAttribute('inert')]);
        node.setAttribute('inert', '');
      });
      return;
    }
    inerted.forEach(([node, was]) => node.toggleAttribute('inert', was));
    inerted.length = 0;
  }

  function show(state) {
    idle.hidden = state !== 'idle';
    error.hidden = state !== 'error';
    skel.hidden = state !== 'loading';
    none.hidden = state !== 'none';
    list.hidden = state !== 'results';
    panel.dataset.state = state;
    input.setAttribute('aria-expanded', state === 'results' ? 'true' : 'false');
    if (state !== 'results') {
      active = -1;
      input.removeAttribute('aria-activedescendant');
    }
  }

  function paintActive() {
    const rows = options();
    rows.forEach((row, index) => row.setAttribute('aria-selected', index === active ? 'true' : 'false'));
    const current = rows[active];
    if (current) {
      input.setAttribute('aria-activedescendant', current.id);
      current.scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function applyPayload(node, query) {
    const parts = (node.querySelector('[data-counts]')?.dataset.counts || '0|0|0').split('|').map(Number);
    const total = parts.reduce((sum, count) => sum + count, 0);
    const state = total > 0 ? 'results' : 'none';
    if (state !== 'results') {
      noneQ.textContent = query;
      live.textContent = 'Nessun risultato';
      hadResults = false;
      show('none');
      return;
    }
    const block = node.querySelector('.ps-groups');
    const all = node.querySelector('.ps-all');
    if (!block) throw new Error('groups');
    if (block.dataset.n) {
      groups.dataset.n = block.dataset.n;
      groups.style.setProperty('--n', block.dataset.n);
    }
    groups.replaceChildren(...block.childNodes);
    foot.replaceChildren();
    if (all) foot.append(all);
    live.textContent = total + (total === 1 ? ' risultato. ' : ' risultati. ') + 'Usa le frecce per scorrere.';
    hadResults = true;
    active = -1;
    show('results');
    paintActive();
  }

  async function fetchQuery(query) {
    const key = query.trim();
    if (cache.has(key)) {
      applyPayload(new DOMParser().parseFromString(cache.get(key), 'text/html').querySelector('[data-ps-payload]'), key);
      return;
    }
    request?.abort();
    const controller = new AbortController();
    request = controller;
    const timeout = setTimeout(() => controller.abort(), 4000);
    if (hadResults) list.classList.add('is-dim');
    else show('loading');
    try {
      const url = '/search?q=' + encodeURIComponent(key) + '&type=product&options[prefix]=last&section_id=bz-psearch';
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'text/html' } });
      if (!response.ok) throw new Error('search');
      const html = await response.text();
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const payload = parsed.querySelector('[data-ps-payload]');
      if (!payload) throw new Error('payload');
      cache.set(key, payload.outerHTML);
      if (input.value.trim() === key) applyPayload(payload, key);
    } catch (err) {
      if (err.name === 'AbortError' && request !== controller) return;
      if (input.value.trim() !== key) return;
      live.textContent = '';
      show('error');
    } finally {
      clearTimeout(timeout);
      list.classList.remove('is-dim');
    }
  }

  function schedule() {
    const query = input.value.trim();
    clearTimeout(timer);
    if (query.length < 2) {
      request?.abort();
      hadResults = false;
      show('idle');
      live.textContent = '';
      return;
    }
    timer = setTimeout(() => fetchQuery(query), 200);
  }

  function cancelSearchClose() {
    clearTimeout(searchCloseTimer);
    if (searchCloseFinish) panel.removeEventListener('transitionend', searchCloseFinish);
    searchCloseFinish = null;
  }

  function openSearch(source) {
    opener = source || document.querySelector('[data-bz-header-search]');
    if (window.bzSetMobileMenu && document.querySelector('.bz-header-section.is-menu-open')) {
      window.bzSetMobileMenu(false, false);
    }
    const onSearch = location.pathname === '/search' || location.pathname.endsWith('/search');
    const current = onSearch ? (new URLSearchParams(location.search).get('q') || '') : '';
    input.value = current;
    const gen = ++searchGen;
    cancelSearchClose();
    root.hidden = false;
    document.documentElement.classList.add('ps-lock');
    setInert(true);
    if (reduced.matches) root.classList.add('is-open');
    else requestAnimationFrame(() => requestAnimationFrame(() => {
      if (gen === searchGen) root.classList.add('is-open');
    }));
    input.focus();
    if (current.trim().length >= 2) schedule();
    else show('idle');
  }

  function closeSearch() {
    if (root.hidden) return;
    searchGen++;
    cancelSearchClose();
    root.classList.remove('is-open');
    document.documentElement.classList.remove('ps-lock');
    setInert(false);
    input.setAttribute('aria-expanded', 'false');
    request?.abort();
    const back = opener;
    opener = null;
    back?.focus();
    if (reduced.matches) {
      root.hidden = true;
      return;
    }
    const finish = event => {
      if (event && event.target !== panel) return;
      if (root.classList.contains('is-open')) return;
      root.hidden = true;
      clearTimeout(searchCloseTimer);
      panel.removeEventListener('transitionend', finish);
      if (searchCloseFinish === finish) searchCloseFinish = null;
    };
    searchCloseFinish = finish;
    panel.addEventListener('transitionend', finish);
    searchCloseTimer = setTimeout(() => finish(), 220);
  }

  document.addEventListener('click', event => {
    const source = event.target.closest('[data-bz-open-search]');
    if (!source) return;
    event.preventDefault();
    openSearch(source);
  }, true);

  root.addEventListener('click', event => {
    if (event.target.closest('[data-ps-close]')) closeSearch();
  });

  input.addEventListener('input', schedule);
  root.querySelector('#ps-form').addEventListener('submit', event => {
    const row = options()[active];
    if (row) {
      event.preventDefault();
      location.href = row.href;
    }
  });

  document.addEventListener('keydown', event => {
    if (root.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeSearch();
      return;
    }
    if (event.key === 'Tab') {
      const items = [input, ...options().filter(row => row.tabIndex >= 0), root.querySelector('.ps-close'), ...root.querySelectorAll('.ps-cats a')].filter(item => item && !item.closest('[hidden]'));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (list.hidden) return;
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const rows = options();
    if (!rows.length) return;
    event.preventDefault();
    if (event.key === 'ArrowDown') active = active >= rows.length - 1 ? 0 : active + 1;
    else active = active <= 0 ? rows.length - 1 : active - 1;
    paintActive();
  });

  const searchSection = document.querySelector('section.bz-search');
  const searchParams = new URLSearchParams(location.search);
  const searchTerms = (searchParams.get('q') || '').trim();
  if (searchSection && searchTerms.length >= 2 && [...searchParams.keys()].some(key => key.indexOf('filter.p.product_type') === 0)) {
    fetch('/search?q=' + encodeURIComponent(searchTerms) + '&type=product&options[prefix]=last&section_id=bz-psearch', { headers: { Accept: 'text/html' } })
      .then(response => response.text())
      .then(html => {
        const marker = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-counts]');
        if (!marker) return;
        const [pietre, gioielli, oggetti] = marker.dataset.counts.split('|').map(Number);
        const totals = { Tutti: pietre + gioielli + oggetti, Pietre: pietre, Gioielli: gioielli, Oggetti: oggetti };
        document.querySelectorAll('.bz-formats a').forEach(link => {
          const name = link.childNodes[0].textContent.trim();
          const count = totals[name];
          if (count == null) return;
          const figure = link.querySelector('span');
          if (figure) figure.textContent = String(count);
          link.parentElement.hidden = name !== 'Tutti' && count === 0;
        });
      })
      .catch(() => {});
  }
  const currentPill = document.querySelector('.bz-search .bz-formats [aria-current="true"]');
  if (currentPill) currentPill.scrollIntoView({ inline: 'center', block: 'nearest' });
  if (reduced.matches) skel.querySelectorAll('i, span, em').forEach(node => { node.style.animation = 'none'; });
})();
