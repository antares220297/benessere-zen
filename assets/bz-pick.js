/* Selezione e aggiunta al carrello, condivise da Rituale e Cielo. */
(() => {
  if (window.bzPick) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const money = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
  const selections = new WeakMap();
  const fades = new WeakMap();
  const euro = cents => money.format(cents / 100).replace(/\s/g, '\u00a0');
  const label = count => count + (count === 1 ? ' pezzo' : ' pezzi');
  const addError = 'Non è stato possibile aggiungere i pezzi al carrello.';

  function swap(node, text, animate) {
    const previous = fades.get(node);
    if ((previous?.text ?? node.textContent) === text && animate) return;
    previous?.animation.cancel();
    fades.delete(node);
    if (!animate || motion.matches || !node.animate || node.textContent === text) {
      node.textContent = text;
      return;
    }

    const out = node.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 90, easing: 'ease-out', fill: 'forwards'
    });
    const fade = { text, animation: out };
    fades.set(node, fade);
    out.onfinish = () => {
      if (fades.get(node) !== fade) return;
      node.textContent = text;
      out.cancel();
      fade.animation = node.animate([
        { opacity: 0, transform: 'translateY(3px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 180, easing: 'cubic-bezier(.2,.75,.2,1)' });
      fade.animation.onfinish = () => {
        if (fades.get(node) === fade) fades.delete(node);
      };
    };
  }

  function rowTagged(input) {
    return input.closest('.bz-pick__row')?.dataset.tagged === '1';
  }

  function state(root) {
    const inputs = [...root.querySelectorAll('.bz-pick__row:not([hidden]) .bz-pick__input:not(:disabled)')];
    const checked = inputs.filter(input => input.checked);
    const full = checked.reduce((sum, input) => sum + Number(input.closest('.bz-pick__row').dataset.price), 0);
    const min = Number(root.dataset.discountMin || 0);
    const allow = root.dataset.bundleDiscount === 'on';
    const poolTagged = min > 0 && inputs.length >= min && inputs.every(rowTagged);
    const discount = allow && poolTagged && checked.length >= min && checked.every(rowTagged);
    return { checked, full, discount, canDiscount: allow && poolTagged, sum: discount ? Math.round(full * 0.9) : full };
  }

  function paint(root, announce = false, animate = true) {
    const pick = selections.get(root);
    const { checked, full, discount, canDiscount, sum } = pick.selection();
    const count = checked.length;
    const nudge = Boolean(canDiscount && !discount && count === 2);
    swap(pick.count, label(count), animate);
    pick.deal.dataset.on = discount ? '1' : (nudge ? 'nudge' : '0');
    pick.deal.setAttribute('aria-hidden', String(!discount && !nudge));
    if (discount) {
      pick.was.hidden = false;
      pick.was.textContent = pick.format(full);
      pick.off.textContent = '−10%';
    } else if (nudge) {
      pick.was.hidden = true;
      pick.off.textContent = '+1 pezzo per il −10%';
    } else {
      pick.was.hidden = false;
      if (!pick.was.textContent) pick.was.textContent = pick.format(full);
      pick.off.textContent = '−10%';
    }
    pick.cta.disabled = !count || pick.busy;
    if (!pick.cta.classList.contains('is-done')) {
      swap(pick.ctaText, count ? 'Aggiungi ' + label(count) + ' · ' + pick.format(sum) : 'Aggiungi al carrello', animate);
    }
    if (announce) pick.status.textContent = label(count) + ', totale ' + pick.format(sum) + '.';
  }

  function init(root, options = {}) {
    if (selections.has(root)) return;
    const cta = root.querySelector('.bz-pick__cta');
    const pick = {
      cta,
      ctaText: cta.querySelector('.bz-pick__cta-t'),
      count: root.querySelector('.bz-pick__count'),
      deal: root.querySelector('.bz-pick__deal'),
      was: root.querySelector('.bz-pick__was'),
      off: root.querySelector('.bz-pick__off'),
      status: root.querySelector('.bz-pick__status'),
      error: root.querySelector('.bz-pick__error'),
      selection: options.selection || (() => state(root)),
      format: options.format || euro,
      requestError: options.requestError || addError,
      busy: false
    };
    selections.set(root, pick);
    root.addEventListener('change', event => {
      if (!event.target.matches('.bz-pick__input')) return;
      options.interact?.();
      paint(root, true);
    });
    let feedbackTimer;
    cta.addEventListener('click', async () => {
      const selection = pick.selection();
      const { checked, bundleVariant } = selection;
      const count = checked.length;
      if (!count || pick.busy) return;
      options.interact?.();
      const properties = root._extra?.(checked);
      const items = bundleVariant ? [{ id: bundleVariant, quantity: 1 }] : checked.map(input => ({
        id: Number(input.closest('.bz-pick__row').dataset.variant),
        quantity: 1,
        ...(properties && Object.keys(properties).length ? { properties } : {})
      }));
      const setId = root.dataset.bzSet || root.closest('[data-bz-set]')?.dataset.bzSet;
      if (!bundleVariant && count === 3) {
        const ids = items.map(item => item.id).sort((a, b) => a - b);
        const ritualProperties = { ...properties, _bz_rituale: 'r-' + ids.join('-'), _bz_rituale_n: '3' };
        items.forEach(item => { item.properties = ritualProperties; });
      }
      if (setId) {
        items.forEach(item => { item.properties = { ...(item.properties || {}), _bz_set: setId }; });
      }

      clearTimeout(feedbackTimer);
      cta.classList.remove('is-done');
      pick.busy = true;
      pick.error.hidden = true;
      pick.status.textContent = '';
      root.setAttribute('aria-busy', 'true');
      paint(root);
      let ok = false;
      let error = addError;
      try {
        ok = await window.bzAddRitualItems(items);
        if (!ok && window.bzLastCartError) error = window.bzLastCartError;
        if (ok && selection.discount && window.BZ?.cart) {
          const cart = await fetch(window.BZ.cart, { headers: { Accept: 'application/json' } }).then(response => response.json());
          const ids = new Set(items.map(item => item.id));
          const lines = (cart.items || []).filter(line => ids.has(line.variant_id));
          const original = lines.reduce((sum, line) => sum + line.original_line_price, 0);
          const finalPrice = lines.reduce((sum, line) => sum + line.final_line_price, 0);
          if (lines.length && finalPrice !== Math.round(original * 0.9)) console.warn('bz:set-discount-mismatch');
        }
      } catch {
        error = window.bzLastCartError || pick.requestError;
      } finally {
        window.bzLastCartError = '';
        pick.busy = false;
        root.removeAttribute('aria-busy');
      }
      if (ok) {
        cta.classList.add('is-done');
        swap(pick.ctaText, 'Aggiunto', true);
        pick.status.textContent = label(count) + (count === 1 ? ' aggiunto' : ' aggiunti') + ' al carrello.';
        feedbackTimer = setTimeout(() => {
          cta.classList.remove('is-done');
          paint(root);
        }, motion.matches ? 900 : 1800);
      } else {
        pick.error.textContent = error;
        pick.error.hidden = false;
      }
      paint(root);
    });
    paint(root, false, false);
  }

  window.bzPick = { init, paint };
  document.dispatchEvent(new Event('bz:pick-ready'));
})();
