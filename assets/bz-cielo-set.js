/* Corredo: sostituti, tag rituale-sconto e proprietà _bz_set. Non modifica bz-cielo.js. */
(() => {
  const catalogNode = () => document.querySelector('[data-cielo-catalog]');

  function poolOf(catalog) {
    const pool = [];
    Object.values(catalog.months || {}).forEach(month => {
      if (month.st?.id) pool.push({ ...month.st, role: 'st' });
      if (month.j?.id) pool.push({ ...month.j, role: 'j' });
    });
    Object.entries(catalog.elements || {}).forEach(([element, product]) => {
      if (product?.id) pool.push({ ...product, role: 'el', element });
    });
    return pool;
  }

  function resolve(product, pool, role) {
    if (!product) return null;
    if (product.available) return product;
    const alt = pool.find(item => item.available && item.role === role && item.stone && item.stone === product.stone && item.id !== product.id);
    return alt ? { ...alt, role } : null;
  }

  function rewriteCatalog() {
    const node = catalogNode();
    if (!node || node.dataset.bzResolved) return;
    let catalog;
    try { catalog = JSON.parse(node.textContent); } catch { return; }
    const pool = poolOf(catalog);
    Object.values(catalog.months || {}).forEach(month => {
      month.st = resolve(month.st, pool, 'st');
      month.j = resolve(month.j, pool, 'j');
    });
    Object.entries(catalog.elements || {}).forEach(([element, product]) => {
      catalog.elements[element] = resolve(product, pool, 'el');
    });
    node.textContent = JSON.stringify(catalog);
    node.dataset.bzResolved = '1';
  }

  function discountAllowed(root) {
    const home = document.querySelector('[data-bz-ritual][data-home]');
    if (home) return home.dataset.bundleDiscount === 'on';
    return root.dataset.bundleDiscount !== 'off';
  }

  function setId(root) {
    const month = root.querySelector('.vv-mo[aria-checked="true"]');
    const day = root.querySelector('.vv-dy[aria-checked="true"]');
    const year = new Date().getFullYear();
    const m = String(month?.dataset.m || 1).padStart(2, '0');
    const d = String(day?.dataset.d || 1).padStart(2, '0');
    return `cielo-${year}-${m}-${d}`;
  }

  function catalogIndex() {
    const node = catalogNode();
    if (!node) return new Map();
    let catalog;
    try { catalog = JSON.parse(node.textContent); } catch { return new Map(); }
    const index = new Map();
    poolOf(catalog).forEach(item => { if (item.id) index.set(Number(item.id), item); });
    return index;
  }

  function prepare(root) {
    const section = root.closest('[data-bz-cielo]');
    if (!section) return;
    const index = catalogIndex();
    root.querySelectorAll('.bz-pick__row').forEach(row => {
      const product = index.get(Number(row.dataset.variant));
      const available = Boolean(row.dataset.variant) && row.querySelector('.bz-pick__input') && !row.querySelector('.bz-pick__input').disabled;
      row.dataset.tagged = product?.tagged ? '1' : '0';
      row.hidden = !available;
    });
    const visible = [...root.querySelectorAll('.bz-pick__row')].filter(row => !row.hidden);
    const cart = section.querySelector('.c3-cart');
    if (cart) cart.hidden = visible.length < 2;
    const allow = discountAllowed(section) && visible.length >= 3 && visible.every(row => row.dataset.tagged === '1');
    root.dataset.bundleDiscount = allow ? 'on' : 'off';
    root.dataset.discountMin = allow ? '3' : '0';
    root.dataset.bzSet = setId(section);
  }

  function hookPick() {
    if (!window.bzPick || window.bzPick.__cieloSet) return;
    const paint = window.bzPick.paint;
    const init = window.bzPick.init;
    window.bzPick.paint = function (root, announce, animate) {
      if (root?.closest?.('[data-bz-cielo]')) prepare(root);
      return paint.call(this, root, announce, animate);
    };
    window.bzPick.init = function (root, options) {
      if (root?.closest?.('[data-bz-cielo]')) {
        const extra = root._extra;
        root._extra = checked => {
          const properties = extra ? extra(checked) : {};
          properties._bz_set = setId(root.closest('[data-bz-cielo]'));
          return properties;
        };
      }
      return init.call(this, root, options);
    };
    window.bzPick.__cieloSet = true;
  }

  rewriteCatalog();
  if (window.bzPick) hookPick();
  else document.addEventListener('bz:pick-ready', hookPick, { once: true });
})();
