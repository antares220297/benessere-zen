(() => {
  const nav = document.querySelector('.main-nav');
  if (!nav) return;
  const MAX_ROWS = 8, mq = matchMedia('(min-width:1024px)');
  const rowsOf = li => li.querySelectorAll(':scope > .bz-menu-fold li:has(a), :scope > a').length + (li.classList.contains('bz-menu-branch') ? 1 : 0);

  function pack(sub) {
    if (sub.dataset.packed) return;
    const blocks = [];
    [...sub.children].filter(li => !li.matches('.bz-menu-vedi, .bz-menu-search')).forEach(li => {
      const group = li.classList.contains('bz-menu-branch'), last = blocks[blocks.length - 1];
      if (!group && last && !last.group) { last.els.push(li); last.rows += 1; }
      else blocks.push({ group, els: [li], rows: rowsOf(li) });
    });
    const cols = [];
    blocks.forEach(b => {
      let c = cols[cols.length - 1];
      if (!c || c.rows + b.rows > MAX_ROWS) cols.push(c = { rows: 0, els: [] });
      c.rows += b.rows; c.els.push(...b.els);
    });
    cols.forEach(c => {
      const li = document.createElement('li'), ul = document.createElement('ul');
      li.className = 'bz-menu-col'; li.append(ul); ul.append(...c.els); sub.append(li);
    });
    sub.style.setProperty('--bz-cols', cols.length);
    sub.dataset.packed = '1';
  }

  /* Panel centered in the viewport, kept inside the side margins. */
  function place(group) {
    const sub = group.querySelector('.bz-menu-sub'), head = group.closest('header');
    if (!sub || !head || !mq.matches) return;
    pack(sub);
    const h = head.getBoundingClientRect();
    const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side')) || 28;
    const panel = sub.offsetWidth;
    const ideal = (innerWidth - panel) / 2;
    const viewLeft = Math.max(side, Math.min(ideal, innerWidth - side - panel));
    sub.style.left = (viewLeft - h.left) + 'px';
  }
  nav.addEventListener('toggle', e => { if (e.target.open && e.target.matches('.bz-menu-group')) place(e.target); }, true);
  addEventListener('resize', () => nav.querySelectorAll('.bz-menu-group[open]').forEach(place));

  nav.addEventListener('submit', e => { if (e.target.matches('.bz-menu-search form') && !e.target.q.value.trim()) e.preventDefault(); });
  function toSheet(field) {
    const sheetInput = document.getElementById('ps-input'), opener = document.querySelector('[data-bz-header-search]');
    if (!sheetInput || !opener) return;
    const text = field.value;
    field.closest('details').open = false;
    opener.click();
    sheetInput.value = text;
    sheetInput.dispatchEvent(new Event('input', { bubbles: true }));
    sheetInput.setSelectionRange(text.length, text.length);
    field.value = '';
  }
  nav.addEventListener('pointerdown', e => { const f = e.target.closest('.bz-menu-search input'); if (f) { e.preventDefault(); toSheet(f); } });
  nav.addEventListener('input', e => { if (e.target.matches('.bz-menu-search input')) toSheet(e.target); });
})();
