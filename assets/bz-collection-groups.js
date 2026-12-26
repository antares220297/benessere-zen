(() => {
  function init(scope) {
    scope.querySelectorAll('[data-bz-grouped-plp]').forEach(root => {
      if (root.dataset.initialized) return;
      const dialog = root.querySelector('dialog.filters');
      const dialogOptions = dialog?.querySelector('[data-group-chips]');
      const railOptions = root.querySelector('[data-group-rail]');
      if (!dialogOptions && !railOptions) return;
      const badge = root.querySelector('[data-filters-badge]');
      const allButtons = [...root.querySelectorAll('[data-bz-chip]')];
      const allButton = allButtons.find(button => button.dataset.bzChip === 'all');
      const groups = root.querySelectorAll('[data-bz-group]');
      const total = root.querySelector('[data-total]');
      const typeInput = dialog?.closest('form')?.querySelector('input[name="tipo"]');
      const storageKey = `bz-collection-tipo:${window.location.pathname}`;

      function applySelection(button) {
        const selected = button.dataset.bzChip;
        allButtons.forEach(other => {
          const on = other.dataset.bzChip === selected;
          other.setAttribute('aria-pressed', String(on));
          other.classList.toggle('is-active', on);
        });
        groups.forEach(group => {
          group.hidden = selected !== 'all' && group.dataset.bzGroup !== selected;
        });
        if (total) total.textContent = button.dataset.count;
        if (badge) {
          const next = Number(badge.dataset.baseFilterCount || 0) + (selected === 'all' ? 0 : 1);
          badge.textContent = String(next);
          badge.hidden = next === 0;
        }
        if (typeInput) {
          typeInput.disabled = selected === 'all';
          typeInput.value = selected === 'all' ? '' : selected;
        }
      }

      let initialType = new URL(window.location.href).searchParams.get('tipo');
      if (initialType === null) {
        try {
          initialType = window.sessionStorage.getItem(storageKey);
        } catch {
          // Storage may be unavailable in restricted browsing contexts.
        }
      }
      const anchor = root.querySelector('#gruppo-incensi');
      const targetsIncense = () => anchor && window.location.hash === '#gruppo-incensi';
      const initialButton = allButtons.find(button => button.dataset.bzChip === initialType) || allButton;
      const hidesIncense = button => button && button.dataset.bzChip !== 'all' && button.dataset.bzChip !== anchor.dataset.bzGroup;
      if (allButton) {
        applySelection(targetsIncense() && hidesIncense(initialButton) ? allButton : initialButton);
      }

      if (anchor) {
        window.addEventListener('hashchange', () => {
          if (!targetsIncense() || !anchor.hidden || !anchor.isConnected) return;
          applySelection(allButton);
          anchor.scrollIntoView();
        });
      }

      function onChipClick(event) {
        const button = event.target.closest('[data-bz-chip]');
        if (!button) return;
        applySelection(button);
        const selected = button.dataset.bzChip;
        try {
          window.sessionStorage.setItem(storageKey, selected);
        } catch {
          // The URL and form still preserve the selection.
        }
        const url = new URL(window.location.href);
        if (targetsIncense() && hidesIncense(button)) url.hash = '';
        if (selected === 'all') url.searchParams.delete('tipo');
        else url.searchParams.set('tipo', selected);
        window.history.replaceState(window.history.state, '', url);
        if (dialog?.open) dialog.close();
      }

      if (dialogOptions) dialogOptions.addEventListener('click', onChipClick);
      if (railOptions) railOptions.addEventListener('click', onChipClick);

      root.dataset.initialized = 'true';
    });
  }

  if (window.bzCollectionGroups) return;
  window.bzCollectionGroups = true;
  document.addEventListener('shopify:section:load', event => init(event.target));
  init(document);
})();
