(function () {
  const variantSelector = '[data-bz-variant]:checked, input[type="hidden"][data-bz-variant]';
  const discountRate = 0.10;

  function discountedTotal(full) {
    return Math.round(full * (1 - discountRate));
  }

  function init(root) {
    const form = root.querySelector('form.bb-buy');
    if (!form) return;

    const purchaseTexts = root.querySelector('[data-bz-purchase-texts]');
    if (!purchaseTexts) return;
    const texts = JSON.parse(purchaseTexts.textContent);
    function text(id, values = {}) {
      return texts[id].replace(/\{(\w+)\}/g, (placeholder, key) => values[key] ?? placeholder);
    }

    const input = form.querySelector('[data-main-qty]');
    const row = form.querySelector('#bbRow');
    const ship = form.querySelector('[data-ship]');
    const shipText = ship?.querySelector('[data-ship-text]');
    const status = form.querySelector('#bbStatus');
    const bottom = root.querySelector('#bbBottom');
    const bottomAction = bottom?.querySelector('.bb-bottom__action');
    const bottomState = bottom?.querySelector('[data-bottom-state]');
    const bottomActionLabel = bottom?.querySelector('[data-bottom-action-label]');
    const bottomSummaryMobile = bottom?.querySelector('[data-bottom-summary-mobile]');
    const bottomSummaryDesktop = bottom?.querySelector('[data-bottom-summary-desktop]');
    const bottomFull = bottom?.querySelector('[data-bottom-full]');
    const bottomTotal = bottom?.querySelector('[data-bottom-total]');
    const bottomDiscount = bottom?.querySelector('[data-bottom-discount]');
    const buttons = [...root.querySelectorAll('[data-atc]')];
    const mainButton = form.querySelector('[data-atc]');
    const mainLabel = mainButton?.querySelector('[data-atc-label]');
    const demoOffer = root.dataset.demoOffer === '1' &&
      new URLSearchParams(window.location.search).get('bz_demo_sconto') === '1';
    const errors = root.querySelectorAll('[data-bz-buy-status]');
    const thumbs = [...root.querySelectorAll('[data-bz-thumb]')];
    const stage = root.querySelector('#BzStage');
    const frame = root.querySelector('[data-bz-frame]');
    const galleryVariant = root.querySelector('[data-bz-gallery-variant]');
    const lastPiece = root.querySelector('[data-bz-last-piece]');
    const price = root.querySelector('[data-bz-price]');
    const productName = form.dataset.name;
    const threshold = Number(ship?.dataset.threshold);
    const header = document.querySelector('.bz-chrome');
    let cartTotal = Number(root.dataset.bzCartTotal);
    let state = '';
    let submittedAriaLabel;
    let cartOpener;

    function money(cents) {
      return window.bzMoney(cents);
    }

    function mainQuantity() {
      return Math.max(1, Math.min(99, Math.floor(input.valueAsNumber || 1)));
    }

    function announce(message) {
      if (status) status.textContent = message;
    }

    function showError(message) {
      errors.forEach(error => {
        error.textContent = message;
        error.hidden = !message;
      });
      announce(message);
    }

    function observeBottom() {
      if (!bottom || !row) return;

      const footer = document.querySelector('.bz-foot');
      const cart = document.querySelector('.cart-overlay');
      const menu = document.querySelector('.bz-header-section');
      const desktopMenu = menu?.querySelector('.main-nav');
      const viewport = window.visualViewport;
      let shown = false;
      let cartWasOpen = cart && !cart.hidden;

      function updateVisibility() {
        const height = document.documentElement.clientHeight;
        const active = document.activeElement;
        const fieldFocused = active?.matches('input, textarea, select') && !bottom.contains(active);
        const viewportReduced = viewport && height - viewport.height * viewport.scale > 100;
        const menuOpen = menu?.classList.contains('is-menu-open') ||
          desktopMenu?.querySelector('.bz-menu-group[open]');
        const cartOpen = cart && !cart.hidden;
        const rowAbove = row.getBoundingClientRect().bottom <= 0;
        const footerReached = footer && footer.getBoundingClientRect().top <= height;
        const show = rowAbove && !footerReached && !cartOpen && !menuOpen && !fieldFocused && !viewportReduced;
        if (show === shown) return;
        shown = show;
        bottom.classList.toggle('is-on', show);
        bottom.setAttribute('aria-hidden', String(!show));
        bottom.toggleAttribute('inert', !show);
      }

      const intersections = new IntersectionObserver(updateVisibility);
      intersections.observe(row);
      if (footer) intersections.observe(footer);

      const overlays = new MutationObserver(updateVisibility);
      if (cart) {
        const cartVisibility = new MutationObserver(() => {
          updateVisibility();
          if (cartWasOpen && cart.hidden && cartOpener) {
            const target = bottom.contains(cartOpener) && !shown ? mainButton : cartOpener;
            cartOpener = null;
            target?.focus({ preventScroll: true });
          }
          cartWasOpen = !cart.hidden;
        });
        cartVisibility.observe(cart, { attributeFilter: ['hidden'] });
      }
      if (menu) overlays.observe(menu, { attributeFilter: ['class'] });
      if (desktopMenu) overlays.observe(desktopMenu, { subtree: true, attributeFilter: ['open'] });

      document.addEventListener('focusin', updateVisibility);
      document.addEventListener('focusout', () => requestAnimationFrame(updateVisibility));
      viewport?.addEventListener('resize', updateVisibility);
      window.addEventListener('resize', updateVisibility);
      updateVisibility();
    }

    function resolveCareLinks() {
      const references = root.querySelectorAll('span[data-bz-care-handle][data-bz-care-url]');
      if (!references.length) return;

      function linkReferences() {
        clearTimeout(timeout);
        root.removeEventListener('bz:ritual-loaded', linkReferences);
        const handles = new Set([...root.querySelectorAll('[data-bz-pair-handle]')]
          .map(pair => pair.dataset.bzPairHandle));
        references.forEach(reference => {
          if (handles.has(reference.dataset.bzCareHandle)) return;
          const link = document.createElement('a');
          link.setAttribute('href', reference.dataset.bzCareUrl);
          link.textContent = reference.textContent;
          reference.replaceWith(link);
        });
      }

      const timeout = setTimeout(linkReferences, 5000);
      root.addEventListener('bz:ritual-loaded', linkReferences);
      if (!root.querySelector('[data-bz-upsell-url]')) linkReferences();
    }

    function selectAllPairs(ritual) {
      ritual.querySelectorAll('[data-pair][data-available="true"]').forEach(pair => {
        pair.dataset.q = Math.max(1, Number(pair.dataset.q));
      });
    }

    function renderRitual() {
      const ritual = root.querySelector('.bb-rit');
      if (demoOffer && ritual) selectAllPairs(ritual);
      render();
    }

    function render() {
      const variant = root.querySelector(variantSelector);
      const available = variant?.dataset.available === 'true';
      const quantity = mainQuantity();
      const unit = Number(variant?.dataset.bzVariant ?? form.dataset.unit);
      const ritual = root.querySelector('.bb-rit');
      const offerEnabled = ritual?.dataset.offer === 'on' || demoOffer;

      const pairs = [...(ritual?.querySelectorAll('[data-pair]') ?? [])];
      const availablePairs = pairs.filter(pair => pair.dataset.available === 'true');
      const setSize = availablePairs.length + 1;
      if (ritual) {
        ritual.hidden = !available || setSize < 2;
        if (setSize >= 2) ritual.dataset.setSize = String(setSize);
      }
      const items = [{ id: Number(variant?.value), quantity }];
      const missing = [];
      let pieces = quantity;
      let full = unit * quantity;
      let setFull = full;
      pairs.forEach(pair => {
        const pairAvailable = pair.dataset.available === 'true';
        pair.hidden = !pairAvailable;
        if (!pairAvailable) return;

        const count = Number(pair.dataset.q);
        const cents = Number(pair.dataset.cents);
        const pairQuantity = pair.querySelector('[data-pair-qty]');
        const pairPieces = pair.querySelector('[data-pair-pieces]');
        if (pairQuantity && pairQuantity.textContent !== String(count)) pairQuantity.textContent = count;
        const pieceLabel = text(count === 1 ? 'qty.piece_one' : 'qty.piece_many', { n: count });
        if (pairPieces && pairPieces.textContent !== pieceLabel) pairPieces.textContent = pieceLabel;
        pair.querySelector('[data-pstep="-1"]')?.setAttribute('aria-disabled', String(count === 0));
        pair.querySelector('[data-pstep="1"]')?.setAttribute('aria-disabled', String(count === 99));
        if (!available) return;

        setFull += Math.max(1, count) * cents;
        if (!count) {
          missing.push(pair.dataset.name);
          return;
        }
        items.push({ id: Number(pair.dataset.variant), quantity: count });
        full += count * cents;
        pieces += count;
      });

      const complete = setSize >= 2 && items.length === setSize &&
        new Set(items.map(item => item.id)).size === setSize;
      const discounted = complete && offerEnabled;
      const total = discounted ? discountedTotal(full) : full;
      root.querySelectorAll('[data-step]').forEach(step => {
        const limitReached = step.dataset.step === '-1' ? quantity === 1 : quantity === 99;
        step.setAttribute('aria-disabled', String(limitReached));
      });
      if (price) price.textContent = money(unit);

      const paired = pieces - quantity;
      const showTotal = paired > 0 || quantity >= 2;
      const totalLabel = money(total);
      const productValues = { prodotto: productName, n: pieces, totale: totalLabel };
      const label = text(showTotal ? 'atc.with_total' : 'atc.default', productValues);
      let ariaId = 'atc.aria.default';
      if (!available) ariaId = 'atc.aria.sold_out';
      else if (discounted) ariaId = 'atc.aria.with_total_discount';
      else if (showTotal) ariaId = pieces === 1 ? 'atc.aria.with_total_one' : 'atc.aria.with_total_many';
      const ariaLabel = text(ariaId, productValues);
      const stateLabel = !available ? text('atc.sold_out') : state === 'done' ? text('atc.added') : '';
      if (mainLabel && state !== 'loading') mainLabel.textContent = stateLabel || label;
      if (bottom) {
        if (state !== 'loading') {
          if (bottomAction) bottomAction.hidden = Boolean(stateLabel);
          if (bottomActionLabel) bottomActionLabel.textContent = label;
          if (bottomState) {
            bottomState.hidden = !stateLabel;
            bottomState.textContent = stateLabel;
          }
        }
        const summaryValues = { prodotto: productName, n: quantity, extra: paired };
        const mobileSummary = paired > 0 ? 'bar.summary.ritual' : 'bar.summary.product';
        if (bottomSummaryMobile) bottomSummaryMobile.textContent = text(mobileSummary, summaryValues);
        if (bottomSummaryDesktop) bottomSummaryDesktop.textContent = text('bar.summary.desktop_qty', summaryValues);
        if (bottomFull) {
          bottomFull.hidden = !discounted;
          bottomFull.textContent = discounted ? money(full) : '';
        }
        if (bottomDiscount) bottomDiscount.hidden = !discounted;
        if (bottomTotal && bottomTotal.textContent !== totalLabel) bottomTotal.textContent = totalLabel;
      }
      buttons.forEach(button => {
        // The confirmation state stays focusable for the drawer's return focus.
        button.disabled = !available || state === 'loading';
        button.classList.toggle('bb-btn--primary', available);
        button.classList.toggle('bb-btn--secondary', !available);
        button.classList.toggle('is-loading', available && state === 'loading');
        button.classList.toggle('is-done', available && state === 'done');
        if (state === 'loading') button.setAttribute('aria-busy', 'true');
        else button.removeAttribute('aria-busy');
        if (available) button.removeAttribute('aria-disabled');
        else button.setAttribute('aria-disabled', 'true');
        button.setAttribute('aria-label', state && available ? submittedAriaLabel : ariaLabel);
      });

      const offer = ritual?.querySelector('.bb-set');
      if (offer) offer.hidden = !offerEnabled || ritual.hidden;
      if (offer && !offer.hidden) {
        const setDiscounted = discountedTotal(setFull);
        const setTitle = offer.querySelector('[data-set-title]');
        const setFullPrice = offer.querySelector('[data-set-full]');
        const setDiscountedPrice = offer.querySelector('[data-set-disc]');
        if (setTitle) setTitle.textContent = text('set.title.' + setSize);
        if (setFullPrice) setFullPrice.textContent = money(setFull);
        if (setDiscountedPrice) setDiscountedPrice.textContent = money(setDiscounted);
        const saved = offer.querySelector('[data-set-save]');
        if (saved) {
          saved.hidden = !discounted;
          saved.textContent = discounted ? text('set.save', { importo: money(setFull - setDiscounted) }) : '';
        }
        const hintId = discounted ? 'set.hint.all.' + setSize :
          paired > 0 && missing.length === 1 ? 'set.hint.missing' : 'set.hint.none.' + setSize;
        const hint = offer.querySelector('[data-set-hint]');
        if (hint) hint.textContent = text(hintId, { ...productValues, nome: missing[0] });
        const chooseAll = offer.querySelector('[data-set-all]');
        if (chooseAll) {
          const chooseLabel = chooseAll.querySelector('[data-set-choose]');
          if (chooseLabel) chooseLabel.textContent = text('set.choose.' + setSize);
          chooseAll.hidden = discounted;
        }
        const confirmation = offer.querySelector('[data-set-ok]');
        if (confirmation) confirmation.hidden = !discounted;
      }

      const projected = cartTotal + total;
      const left = threshold - projected;
      ship?.classList.toggle('is-free', left <= 0);
      if (shipText) {
        if (left > 0) {
          const [before, after] = texts['ship.missing'].split('{importo}');
          const amount = document.createElement('b');
          amount.textContent = money(left);
          shipText.replaceChildren(before, amount, after);
        } else {
          shipText.textContent = text('ship.free');
        }
      }
      const shipBar = ship?.querySelector('[data-ship-bar]');
      if (shipBar) {
        shipBar.style.transform =
          'scaleX(' + Math.min(1, Math.max(0.02, projected / threshold)).toFixed(3) + ')';
      }
      return { available, items, complete, discounted, setSize, ariaLabel };
    }

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(button => {
          button.classList.toggle('is-on', button === thumb);
          button.setAttribute('aria-pressed', String(button === thumb));
        });
        if (stage && thumb.dataset.full) {
          stage.removeAttribute('srcset');
          stage.removeAttribute('sizes');
          stage.src = thumb.dataset.full;
          stage.alt = thumb.getAttribute('aria-label') || '';
        }
        if (frame) frame.textContent = thumb.dataset.bzThumb + ' / ' + thumbs.length;
      });
    });

    root.addEventListener('click', event => {
      const control = event.target.closest('[data-step], [data-pstep], [data-set-all]');
      if (!control || control.getAttribute('aria-disabled') === 'true') return;
      if (control.hasAttribute('data-step')) {
        input.value = mainQuantity() + Number(control.dataset.step);
        render();
      } else if (control.hasAttribute('data-pstep')) {
        const pair = control.closest('[data-pair]');
        const previous = Number(pair.dataset.q);
        pair.dataset.q = previous + Number(control.dataset.pstep);
        const { discounted, setSize } = render();
        if (previous === 0 && discounted) announce(text('status.discount.' + setSize));
      } else {
        const ritual = control.closest('.bb-rit');
        selectAllPairs(ritual);
        const { discounted, setSize } = render();
        if (!discounted) return;
        const confirmation = ritual.querySelector('[data-set-ok]');
        if (confirmation) {
          confirmation.classList.remove('bb-in');
          void confirmation.offsetWidth;
          confirmation.classList.add('bb-in');
        }
        announce(text('status.set_all.' + setSize));
      }
    });

    input.addEventListener('input', render);
    input.addEventListener('change', () => {
      input.value = mainQuantity();
      render();
    });
    root.addEventListener('change', event => {
      const radio = event.target;
      if (!radio.matches('input[type="radio"][data-bz-variant]')) return;
      const imageId = radio.dataset.imageId || root.dataset.featuredImageId;
      thumbs.find(thumb => thumb.dataset.imageId === imageId)?.click();
      if (galleryVariant) {
        galleryVariant.textContent = radio.dataset.variantTitle;
        const variantTitle = (radio.dataset.variantTitle || '').trim().toLowerCase();
        const productName = (form.dataset.name || '').trim().toLowerCase();
        galleryVariant.hidden = !variantTitle || variantTitle === 'default title' || productName.includes(variantTitle);
      }
      if (lastPiece) lastPiece.hidden = radio.dataset.lastPiece !== 'true';
      showError('');
      render();
    });
    document.addEventListener('bz:cart-updated', event => {
      cartTotal = Number(event.detail.totalPrice);
      render();
    });
    root.addEventListener('bz:ritual-loaded', renderRitual);

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (state) return;
      const { available, items, complete, setSize, ariaLabel } = render();
      if (!available) return;
      // The existing cart integration recognises the three-product ritual.
      if (complete && setSize === 3) {
        const ids = items.map(item => item.id).sort((a, b) => a - b);
        const properties = { _bz_rituale: 'r-' + ids.join('-'), _bz_rituale_n: '3' };
        items.forEach(item => { item.properties = properties; });
      }

      showError('');
      cartOpener = buttons.includes(event.submitter) ? event.submitter : mainButton;
      submittedAriaLabel = ariaLabel;
      state = 'loading';
      render();
      announce(text('status.loading'));
      try {
        const result = await window.bzAddItems(items);
        if (!result || result.status || result.description || result.message) throw result;
        state = 'done';
        render();
        announce(text('status.added'));
        setTimeout(() => {
          state = '';
          render();
        }, 2000);
      } catch (error) {
        cartOpener = null;
        const availabilityError = /quantity|available|stock|sold out/i;
        const isUnavailable = Number(error?.status) === 422 ||
          availabilityError.test(error?.description) || availabilityError.test(error?.message);
        state = '';
        showError(text(isUnavailable ? 'error.stock' : 'error.add'));
        render();
      }
    }, true);

    if (header) {
      const updateHeaderHeight = () => {
        root.style.setProperty('--bb-top', Math.round(header.getBoundingClientRect().height) + 'px');
      };
      updateHeaderHeight();
      if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(header);
      else window.addEventListener('resize', updateHeaderHeight);
    }
    observeBottom();
    resolveCareLinks();
    renderRitual();
  }

  document.querySelectorAll('[data-bz-product]').forEach(init);
})();
