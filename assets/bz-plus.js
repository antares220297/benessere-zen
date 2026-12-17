(() => {
  const seen = new WeakSet();

  function widthOf(card) {
    const box = card.getBoundingClientRect();
    return box.width > 0 ? box.width : card.offsetWidth;
  }

  function apply(card, width) {
    if (!(width > 0)) return;
    const next = width + 'px';
    if (card.style.getPropertyValue('--bz-plus-card-w') !== next) {
      card.style.setProperty('--bz-plus-card-w', next);
    }
  }

  function measure(card) {
    apply(card, widthOf(card));
  }

  const observer = new ResizeObserver(entries => {
    for (const entry of entries) {
      const box = entry.borderBoxSize;
      const size = box && (box[0] || box);
      const width = size && size.inlineSize ? size.inlineSize : widthOf(entry.target);
      apply(entry.target, width);
    }
  });

  function watch(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const cards = scope.matches && scope.matches('article.bz-product-tile')
      ? [scope]
      : scope.querySelectorAll('article.bz-product-tile');
    cards.forEach(card => {
      measure(card);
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
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('shopify:section:load', event => watch(event.target));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
