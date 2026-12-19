(() => {
  function init(section) {
    if (section.hasAttribute('data-officina-ready')) return;
    section.setAttribute('data-officina-ready', '');

    const tablist = section.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panel = section.querySelector('[role="tabpanel"]');
    const stage = section.querySelector('.bz-officina-stage');
    const scene = section.querySelector('.bz-officina-scene');
    const capWrap = section.querySelector('.bz-officina-cap');
    const heading = section.querySelector('.bz-officina-cap h3 a');
    const caption = section.querySelector('.bz-officina-cap p');
    const cta = section.querySelector('[data-officina-cta]');
    const ctaLabel = cta?.querySelector('span');
    const products = section.querySelector('.bz-officina-prods');
    const templates = section.querySelectorAll('template[data-officina-products]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preloadedScenes = new Map();
    let active = 0;
    let fade;
    let swipe;

    function preloadScene(src) {
      if (!src || preloadedScenes.has(src)) return preloadedScenes.get(src);
      const img = new Image();
      img.src = src;
      const ready = img.decode ? img.decode().then(() => img, () => img) : Promise.resolve(img);
      const entry = { img, ready };
      preloadedScenes.set(src, entry);
      return entry;
    }

    function warmScenes() {
      tabs.forEach((tab) => preloadScene(tab.dataset.scene));
    }

    if ('IntersectionObserver' in window) {
      const warmObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        warmScenes();
        warmObserver.disconnect();
      }, { rootMargin: '600px' });
      warmObserver.observe(section);
    }

    function changeScene(tab) {
      const { scene: src, alt } = tab.dataset;
      const entry = preloadScene(src);

      function showScene(loaded) {
        if (tabs[active] !== tab) return;

        fade?.cancel();
        if (!reducedMotion.matches && scene.naturalWidth && (loaded?.naturalWidth || entry?.img.naturalWidth) &&
            scene.getAttribute('src') !== src) {
          const outgoing = scene.cloneNode();
          outgoing.classList.add('bz-officina-scene--outgoing');
          outgoing.alt = '';
          outgoing.setAttribute('aria-hidden', 'true');
          scene.after(outgoing);
          fade = outgoing.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 260,
            easing: 'cubic-bezier(.22,1,.36,1)'
          });
          fade.onfinish = fade.oncancel = () => outgoing.remove();
        }
        scene.src = src;
        scene.alt = alt;
      }

      if (reducedMotion.matches || entry?.img.complete) {
        showScene(entry?.img);
      } else {
        entry.ready.then(showScene, () => showScene(entry?.img));
      }
    }

    function selectChapter(index, focusTab = false) {
      const selected = (index + tabs.length) % tabs.length;
      const tab = tabs[selected];
      const direction = selected === active ? 0 : index >= active ? 1 : -1;
      if (selected !== active) {
        active = selected;
        tabs.forEach((item, i) => {
          item.setAttribute('aria-selected', String(i === active));
          item.tabIndex = i === active ? 0 : -1;
        });
        panel.setAttribute('aria-labelledby', tab.id);
        section.style.setProperty('--officina-veil', tab.dataset.veil);
        heading.textContent = tab.textContent;
        if (tab.dataset.collectionUrl) {
          heading.href = tab.dataset.collectionUrl;
        } else {
          heading.removeAttribute('href');
        }
        caption.textContent = tab.dataset.caption;
        if (cta && tab.dataset.collectionUrl) {
          cta.href = tab.dataset.collectionUrl;
          if (ctaLabel) ctaLabel.textContent = tab.dataset.cta;
        }
        products.dataset.officinaSwapped = 'true';
        capWrap?.getAnimations().forEach((a) => a.cancel());
        [...products.children].forEach((tile) => tile.getAnimations().forEach((a) => a.cancel()));
        products.replaceChildren(templates[active].content.cloneNode(true));
        products.scrollLeft = 0;
        if (!reducedMotion.matches) {
          const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bz-dur-ui')) || 260;
          const ease = getComputedStyle(document.documentElement).getPropertyValue('--bz-ease-enter').trim() || 'cubic-bezier(.2,.75,.2,1)';
          const shift = 16 * direction;
          if (capWrap?.animate) {
            capWrap.animate([
              { opacity: 0, transform: `translateX(${shift}px)` },
              { opacity: 1, transform: 'translateX(0)' }
            ], { duration: dur, easing: ease });
          }
          [...products.children].forEach((tile, i) => {
            if (!tile.animate) return;
            tile.animate([
              { opacity: 0, transform: `translateX(${shift}px)` },
              { opacity: 1, transform: 'translateX(0)' }
            ], {
              duration: dur,
              delay: Math.min(i, 5) * 32,
              easing: ease,
              fill: 'backwards'
            });
          });
        }
        changeScene(tab);
      }
      if (focusTab) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectChapter(index));
      tab.addEventListener('shopify:block:select', () => selectChapter(index));
    });

    tablist.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      selectChapter(active + (event.key === 'ArrowLeft' ? -1 : 1), true);
    });

    stage.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0 || event.target.closest('a')) return;
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      stage.setPointerCapture(event.pointerId);
    });

    stage.addEventListener('pointerup', (event) => {
      if (swipe?.id !== event.pointerId) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        selectChapter(active + (dx < 0 ? 1 : -1));
      }
    });

    stage.addEventListener('lostpointercapture', (event) => {
      if (swipe?.id === event.pointerId) swipe = null;
    });
  }

  const selector = '[data-bz-officina]';
  document.querySelectorAll(selector).forEach(init);
  document.addEventListener('shopify:section:load', (event) => {
    event.target.querySelectorAll(selector).forEach(init);
  });
})();
