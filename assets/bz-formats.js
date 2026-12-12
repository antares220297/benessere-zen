/* Pillole formato: link veri, con JS sostituiscono griglia e conteggio. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function sectionOf(node) {
    return node.closest('[id^="shopify-section-"]');
  }

  function reveal(nav) {
    const current = nav.querySelector('[aria-current="true"]');
    if (!current) return;
    const reduce = reduced.matches;
    current.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'auto' });
  }

  async function openFormat(link) {
    const section = sectionOf(link);
    const nav = link.closest('[data-bz-formats]');
    if (!section || !nav) return;
    const id = section.id.replace('shopify-section-', '');
    const url = new URL(link.href, location.origin);
    url.searchParams.set('section_id', id);
    nav.setAttribute('aria-busy', 'true');
    const grid = section.querySelector('[data-grid]');
    if (grid && !reduced.matches) {
      grid.style.transition = 'opacity .15s';
      grid.style.opacity = '0';
    }
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('formato');
      const html = new DOMParser().parseFromString(await response.text(), 'text/html');
      const next = html.querySelector('[id="' + section.id + '"]') || html.body;
      const nextGrid = next.querySelector('[data-grid]');
      const nextCount = next.querySelector('.plp-count');
      const nextNav = next.querySelector('[data-bz-formats]');
      const count = section.querySelector('.plp-count');
      if (nextGrid && grid) {
        const height = grid.offsetHeight;
        nextGrid.style.minHeight = height + 'px';
        nextGrid.style.opacity = '0';
        if (!reduced.matches) nextGrid.style.transform = 'translateY(6px)';
        grid.replaceWith(nextGrid);
        requestAnimationFrame(() => {
          nextGrid.style.transition = reduced.matches ? 'none' : 'opacity .25s var(--bz-ease-enter, ease), transform .25s var(--bz-ease-enter, ease)';
          nextGrid.style.opacity = '1';
          nextGrid.style.transform = 'none';
        });
      }
      if (nextCount && count) count.replaceWith(nextCount);
      if (nextNav) nav.replaceWith(nextNav);
      history.pushState(null, '', link.href);
      const fresh = section.querySelector('[data-bz-formats]');
      if (fresh) bind(fresh);
      const live = section.querySelector('.plp-count');
      if (live) live.setAttribute('aria-live', 'polite');
    } catch {
      location.href = link.href;
    } finally {
      nav.removeAttribute('aria-busy');
    }
  }

  function bind(nav) {
    if (nav.dataset.bound) return;
    nav.dataset.bound = '1';
    reveal(nav);
    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      event.preventDefault();
      openFormat(link);
    });
  }

  document.querySelectorAll('[data-bz-formats]').forEach(bind);
  window.addEventListener('popstate', () => location.reload());
})();
