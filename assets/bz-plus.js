(() => {
  const seen = new WeakSet();

  function hasPlus(card) {
    return !!card.querySelector('button.add, .bz-card__add');
  }

  function widthOf(card) {
    const box = card.getBoundingClientRect();
    return box.width > 0 ? box.width : card.offsetWidth;
  }

  function sync(card) {
    if (!hasPlus(card)) {
      if (card.style.getPropertyValue('--bz-plus-card-w')) card.style.removeProperty('--bz-plus-card-w');
      return;
    }
    const width = widthOf(card);
    if (!(width > 0)) return;
    const next = width + 'px';
    if (card.style.getPropertyValue('--bz-plus-card-w') !== next) {
      card.style.setProperty('--bz-plus-card-w', next);
    }
  }

  const observer = new ResizeObserver(entries => {
    for (const entry of entries) sync(entry.target);
  });

  function cardOf(node) {
    if (!node || node.nodeType !== 1 || !node.closest) return null;
    if (node.matches && node.matches('article.bz-product-tile')) return node;
    return node.closest('article.bz-product-tile');
  }

  function watch(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const cards = scope.matches && scope.matches('article.bz-product-tile')
      ? [scope]
      : scope.querySelectorAll('article.bz-product-tile');
    cards.forEach(card => {
      sync(card);
      if (seen.has(card)) return;
      seen.add(card);
      observer.observe(card);
    });
  }

  function start() {
    watch(document);
    new MutationObserver(mutations => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) watch(node);
        });
        const card = cardOf(mutation.target);
        if (card) sync(card);
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('shopify:section:load', event => watch(event.target));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
