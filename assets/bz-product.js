(function () {
  const variantSelector = '[data-bz-variant]:checked, input[type="hidden"][data-bz-variant]';

  function init(root) {
    const form = root.querySelector('form.bb-buy');
    if (!form) return;
    stripInBreve();
    if (root.dataset.soldOut === '1') {
      form.querySelector('[data-sold-product]')?.addEventListener('click', event => event.preventDefault());
      return;
    }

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
    const bottomTotal = bottom?.querySelector('[data-bottom-total]');
    const buttons = [...root.querySelectorAll('[data-atc]')];
    const mainButton = form.querySelector('[data-atc]');
    const mainLabel = mainButton?.querySelector('[data-atc-label]');
    const errors = root.querySelectorAll('[data-bz-buy-status]');
    const thumbs = [...root.querySelectorAll('[data-bz-thumb]')];
    const stage = root.querySelector('#BzStage');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const frame = root.querySelector('[data-bz-frame]');
    const galleryVariant = root.querySelector('[data-bz-gallery-variant]');
    const lastPiece = root.querySelector('[data-bz-last-piece]');
    const scarcity = form.querySelector('[data-bz-scarcity]');
    const scarcityText = scarcity?.querySelector('[data-bz-scarcity-text]');
    const inventoryNode = form.querySelector('[data-bz-variant-inventory]');
    const variantInventory = inventoryNode ? JSON.parse(inventoryNode.textContent) : [];
    const offerApi = window.BzPdpOffer;
    const offerNode = form.querySelector('[data-bz-pdp-offer]') || root.querySelector('[data-bz-pdp-offer]');
    const offerConfig = offerNode ? JSON.parse(offerNode.textContent) : {};
    const bundle = form.querySelector('[data-bz-bundle]');
    const eta = form.querySelector('[data-bz-eta]');
    const etaRange = eta?.querySelector('[data-bz-eta-range]');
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

    function inventoryFor(control) {
      const fromList = variantInventory.find(item => String(item.id) === String(control?.value));
      if (fromList) return fromList;
      return {
        available: control?.dataset.available === 'true',
        inventory_management: control?.dataset.inventoryManagement || '',
        inventory_policy: control?.dataset.inventoryPolicy || 'deny',
        inventory_quantity: Number(control?.dataset.inventoryQuantity || 0)
      };
    }

    function moneyPlain(cents) {
      return money(cents).replace(/\u00a0/g, ' ');
    }

    function bundleActive() {
      return Boolean(bundle && !bundle.hidden);
    }

    function selectedBundleQty() {
      const checked = bundle?.querySelector('[data-bz-bundle-qty]:checked');
      return Math.max(1, Math.min(3, Number(checked?.value) || 1));
    }

    function setBundleQty(quantity) {
      if (!bundle) return;
      const next = String(Math.max(1, Math.min(3, quantity)));
      bundle.querySelectorAll('[data-bz-bundle-qty]').forEach(radio => {
        radio.checked = radio.value === next;
      });
      if (input) input.value = next;
    }

    function renderBundle(control) {
      if (!bundle || !offerApi) return 1;
      const available = control?.dataset.available === 'true';
      const info = inventoryFor(control);
      const stock = offerApi.bundleCapacity(info, available);
      const enabled = offerConfig.bundleEnabled !== false && stock >= 2;
      bundle.hidden = !enabled;
      form.classList.toggle('bb-buy--bundle', enabled);
      if (!enabled) {
        if (input && Number(input.value) > 1 && stock > 0 && stock < Number(input.value)) input.value = 1;
        return Math.max(1, Math.min(99, Math.floor(input.valueAsNumber || 1)));
      }
      bundle.dataset.cols = stock === 2 ? '2' : '3';
      const tile3 = bundle.querySelector('[data-bz-bundle-tile="3"]');
      if (tile3) tile3.hidden = stock < 3;
      let quantity = selectedBundleQty();
      if (stock < quantity) quantity = 1;
      setBundleQty(quantity);
      const unit = Number(control?.dataset.bzVariant ?? form.dataset.unit);
      [1, 2, 3].forEach(qty => {
        const unitNode = bundle.querySelector('[data-bz-bundle-unit="' + qty + '"]');
        if (!unitNode) return;
        const unitPrice = offerApi.discountedUnit(unit, qty, offerConfig);
        unitNode.textContent = moneyPlain(unitPrice) + '/pz';
        const compareNode = bundle.querySelector('[data-bz-bundle-compare="' + qty + '"]');
        if (compareNode) compareNode.textContent = moneyPlain(unit);
      });
      return quantity;
    }

    function renderDelivery(control) {
      if (!eta || !etaRange || !offerApi || offerConfig.deliveryEnabled === false) {
        if (eta) eta.hidden = true;
        return;
      }
      const available = control?.dataset.available === 'true';
      if (!available) {
        eta.hidden = true;
        return;
      }
      const estimate = offerApi.deliveryEstimate(offerConfig);
      eta.classList.toggle('is-notice', estimate.kind === 'notice');
      const label = eta.querySelector('.bz-eta__label');
      if (label) label.hidden = estimate.kind === 'notice';
      etaRange.textContent = estimate.text;
      eta.hidden = !estimate.text;
    }

    function renderScarcity(control) {
      if (!scarcity || !scarcityText) return;
      const info = inventoryFor(control);
      const managed = info.inventory_management != null && String(info.inventory_management).trim() !== '';
      const qty = Number(info.inventory_quantity);
      const show = managed && qty >= 1 && qty <= 10;
      scarcity.hidden = !show;
      if (!show) {
        scarcityText.textContent = '';
        return;
      }
      if (qty === 1) {
        scarcityText.textContent = 'Ultimo pezzo disponibile';
        return;
      }
      scarcityText.replaceChildren(
        document.createTextNode('Ultimi '),
        Object.assign(document.createElement('span'), { className: 'bz-scarcity__n', textContent: String(qty) }),
        document.createTextNode(' pezzi disponibili')
      );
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

    function bindInsiemeAdds() {
      root.querySelectorAll('[data-bz-insieme-add]').forEach(button => {
        if (button.dataset.bound === '1') return;
        button.dataset.bound = '1';
        button.addEventListener('click', async () => {
          const id = Number(button.dataset.bzInsiemeAdd);
          if (!id || button.getAttribute('aria-busy') === 'true' || !window.bzAddItems) return;
          button.setAttribute('aria-busy', 'true');
          try {
            const result = await window.bzAddItems([{ id, quantity: 1 }]);
            if (result && (result.status || result.description || result.message)) throw result;
          } catch (error) {
            showError(text('error.add'));
          } finally {
            button.removeAttribute('aria-busy');
          }
        });
      });
    }

    function syncAccordionChevrons() {
      root.querySelectorAll('.bzs-item').forEach(item => {
        const summary = item.querySelector('.bzs-head');
        if (!summary) return;
        summary.setAttribute('aria-expanded', item.open ? 'true' : 'false');
      });
    }

    function stripInBreve() {
      root.querySelectorAll('.bz-description h2, .bz-description h3, .bz-description h4, .bz-brief, [data-bz-brief]').forEach(node => {
        const briefHeading = /^[\s✨✔✅]*in breve\s*:?\s*$/i.test(node.textContent || '');
        if (!node.matches('.bz-brief, [data-bz-brief]') && !briefHeading) return;
        let next = node.nextElementSibling;
        node.remove();
        if (!briefHeading) return;
        while (next && !/^H[2-4]$/.test(next.tagName)) {
          const current = next;
          next = next.nextElementSibling;
          current.remove();
        }
      });
    }

    function renderRitual() {
      bindInsiemeAdds();
    }

    function render() {
      const variant = root.querySelector(variantSelector);
      const available = variant?.dataset.available === 'true';
      renderBundle(variant);
      renderDelivery(variant);
      const quantity = bundleActive() ? selectedBundleQty() : mainQuantity();
      const unit = Number(variant?.dataset.bzVariant ?? form.dataset.unit);
      const total = bundleActive() && offerApi
        ? offerApi.discountedLine(unit, quantity, offerConfig)
        : unit * quantity;
      root.querySelectorAll('[data-step]').forEach(step => {
        const limitReached = step.dataset.step === '-1' ? quantity === 1 : quantity === 99;
        step.setAttribute('aria-disabled', String(limitReached));
      });
      if (price) price.textContent = money(unit);

      const totalLabel = money(total);
      const productValues = { prodotto: productName, n: quantity, totale: totalLabel };
      const label = text(bundleActive() ? 'atc.bundle' : 'atc.default', productValues);
      let ariaId = 'atc.aria.default';
      if (!available) ariaId = 'atc.aria.sold_out';
      else if (quantity >= 2) ariaId = 'atc.aria.with_total_many';
      else ariaId = 'atc.aria.with_total_one';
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
        const summaryValues = { prodotto: productName, n: quantity };
        if (bottomSummaryMobile) bottomSummaryMobile.textContent = text('bar.summary.product', summaryValues);
        if (bottomSummaryDesktop) bottomSummaryDesktop.textContent = text('bar.summary.desktop_qty', summaryValues);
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
      return { available, variant, quantity, ariaLabel };
    }

    function crossfadeStage(nextSrc, nextAlt) {
      const frame = stage.closest('.bz-stage');
      let nextUrl = nextSrc;
      try { nextUrl = new URL(nextSrc, location.href).href; } catch {}
      const same = !stage.getAttribute('srcset') && stage.src === nextUrl;
      if (reducedMotion.matches || !frame || same) {
        stage.removeAttribute('srcset');
        stage.removeAttribute('sizes');
        stage.src = nextSrc;
        stage.alt = nextAlt;
        return;
      }
      const previous = frame.querySelector('.bz-stage__fade');
      const visibleSrc = previous && !stage.complete
        ? (previous.currentSrc || previous.src)
        : (stage.currentSrc || stage.src);
      previous?.remove();
      const ghost = document.createElement('img');
      ghost.className = 'bz-stage__fade';
      ghost.alt = '';
      ghost.setAttribute('aria-hidden', 'true');
      ghost.src = visibleSrc;
      stage.after(ghost);
      const drop = () => {
        if (!ghost.isConnected) return;
        const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bz-dur-ui')) || 260;
        const ease = getComputedStyle(document.documentElement).getPropertyValue('--bz-ease-standard').trim() || 'cubic-bezier(.2,0,0,1)';
        const anim = ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing: ease, fill: 'forwards' });
        const done = () => ghost.remove();
        anim.onfinish = done;
        anim.oncancel = done;
      };
      stage.removeAttribute('srcset');
      stage.removeAttribute('sizes');
      stage.src = nextSrc;
      stage.alt = nextAlt;
      if (stage.decode) stage.decode().then(drop, drop);
      else if (stage.complete && stage.naturalWidth) drop();
      else {
        stage.addEventListener('load', drop, { once: true });
        stage.addEventListener('error', drop, { once: true });
      }
    }

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(button => {
          button.classList.toggle('is-on', button === thumb);
          button.setAttribute('aria-pressed', String(button === thumb));
        });
        if (stage && thumb.dataset.full) crossfadeStage(thumb.dataset.full, thumb.getAttribute('aria-label') || '');
        if (frame) frame.textContent = thumb.dataset.bzThumb + ' / ' + thumbs.length;
      });
    });

    root.addEventListener('click', event => {
      const control = event.target.closest('[data-step]');
      if (!control || control.getAttribute('aria-disabled') === 'true') return;
      input.value = mainQuantity() + Number(control.dataset.step);
      render();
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
      renderScarcity(radio);
      showError('');
      renderBundle(radio);
      render();
      renderRitual();
    });
    document.addEventListener('bz:cart-updated', event => {
      cartTotal = Number(event.detail.totalPrice);
      render();
    });
    root.addEventListener('bz:ritual-loaded', renderRitual);
    if (!window.bzPick) document.addEventListener('bz:pick-ready', renderRitual, { once: true });

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (state) return;
      const { available, variant, quantity, ariaLabel } = render();
      if (!available) return;

      showError('');
      cartOpener = buttons.includes(event.submitter) ? event.submitter : mainButton;
      submittedAriaLabel = ariaLabel;
      state = 'loading';
      render();
      announce(text('status.loading'));
      try {
        const result = await window.bzAddItems([{ id: Number(variant.value), quantity }]);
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
    bundle?.addEventListener('change', event => {
      if (!event.target.matches('[data-bz-bundle-qty]')) return;
      setBundleQty(Number(event.target.value) || 1);
      render();
    });
    renderScarcity(root.querySelector(variantSelector));
    render();
    renderRitual();
    syncAccordionChevrons();
    stripInBreve();
    root.querySelectorAll('.bzs-item').forEach(item => {
      item.addEventListener('toggle', syncAccordionChevrons);
    });
  }

  document.querySelectorAll('[data-bz-product]').forEach(init);
})();
