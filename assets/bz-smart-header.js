(() => {
  if (window.__bzSmartHeader) return;
  window.__bzSmartHeader = true;

  const chrome = document.querySelector('.bz-chrome');
  if (!chrome) return;

  const DELTA = 10;
  const TOP = 80;
  const SHIFT_MS = 280;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let lastY = Math.max(window.scrollY, 0);
  let hidden = false;
  let ticking = false;
  let shiftTimer = 0;

  const mobile = () => document.getElementById('bz-mobile');
  const headerSection = () => document.querySelector('.bz-header-section');
  const searchRoot = () => document.getElementById('ps');
  const cartOverlay = () => document.querySelector('.cart-overlay');

  function menuOpen() {
    const panel = mobile();
    const section = headerSection();
    if (section?.classList.contains('is-menu-open')) return true;
    if (!panel) return false;
    return panel.getAttribute('aria-hidden') === 'false' || !panel.hasAttribute('inert');
  }

  function searchOpen() {
    const root = searchRoot();
    if (root && (!root.hidden || root.classList.contains('is-open'))) return true;
    const active = document.activeElement;
    if (!active || active === document.body) return false;
    if (active.id === 'ps-input' || active.closest('#ps')) return true;
    if (chrome.contains(active) && active.matches('input, textarea, select, [contenteditable="true"]')) return true;
    return false;
  }

  function cartOpen() {
    const overlay = cartOverlay();
    return Boolean(overlay && !overlay.hidden);
  }

  function megaOpen() {
    return Boolean(document.querySelector('.bz-header-section .main-nav .bz-menu-group[open]'));
  }

  function filtersOpen() {
    return Boolean(document.querySelector('dialog.filters[open]'));
  }

  function locked() {
    return menuOpen() || searchOpen() || cartOpen() || megaOpen() || filtersOpen();
  }

  function afterShift(done) {
    clearTimeout(shiftTimer);
    const finish = event => {
      if (event && event.target !== chrome) return;
      if (event && event.propertyName && event.propertyName !== 'transform') return;
      chrome.removeEventListener('transitionend', finish);
      clearTimeout(shiftTimer);
      done();
    };
    chrome.addEventListener('transitionend', finish);
    shiftTimer = setTimeout(() => finish(), reduced.matches ? 0 : SHIFT_MS + 40);
  }

  function show({ instant = false } = {}) {
    const wasHidden = hidden || chrome.classList.contains('is-header-hidden');
    hidden = false;
    if (!wasHidden && !chrome.classList.contains('is-header-shifting')) return;
    if (instant || reduced.matches) {
      chrome.classList.remove('is-header-hidden', 'is-header-shifting');
      return;
    }
    chrome.classList.add('is-header-shifting');
    chrome.classList.remove('is-header-hidden');
    afterShift(() => {
      if (!hidden) chrome.classList.remove('is-header-shifting');
    });
  }

  function hide() {
    if (hidden || locked()) return;
    hidden = true;
    chrome.classList.add('is-header-shifting');
    requestAnimationFrame(() => {
      if (!hidden || locked()) {
        if (locked()) show({ instant: true });
        return;
      }
      chrome.classList.add('is-header-hidden');
      afterShift(() => {
        if (hidden) chrome.classList.remove('is-header-shifting');
      });
    });
  }

  function update() {
    ticking = false;
    const y = Math.max(window.scrollY, 0);
    const delta = y - lastY;

    if (locked() || y <= TOP) {
      show({ instant: locked() });
      lastY = y;
      return;
    }

    if (delta >= DELTA) {
      hide();
      lastY = y;
    } else if (delta <= -DELTA) {
      show();
      lastY = y;
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  function syncLock() {
    if (!locked()) return;
    show({ instant: true });
    lastY = Math.max(window.scrollY, 0);
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => {
    lastY = Math.max(window.scrollY, 0);
    if (locked() || lastY <= TOP) show({ instant: locked() });
  });

  chrome.addEventListener('focusin', () => {
    show({ instant: true });
  });

  document.addEventListener('toggle', event => {
    if (event.target.matches?.('.bz-menu-group')) syncLock();
  }, true);

  const observer = new MutationObserver(syncLock);
  const watch = (node, attrs) => {
    if (node) observer.observe(node, { attributes: true, attributeFilter: attrs });
  };
  watch(headerSection(), ['class']);
  watch(mobile(), ['aria-hidden', 'inert']);
  watch(searchRoot(), ['hidden', 'class']);
  watch(cartOverlay(), ['hidden', 'class']);
  watch(document.querySelector('dialog.filters'), ['open']);

  document.addEventListener('focusin', event => {
    if (event.target?.id === 'ps-input' || event.target?.closest?.('#ps')) syncLock();
    if (chrome.contains(event.target) && event.target.matches?.('input, textarea, select')) syncLock();
  });
})();
