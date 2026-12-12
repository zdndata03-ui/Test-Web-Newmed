(function (app) {
  const { getFilterCategories } = app;

/**
 * Category Filter Pills (All, Culinary, Tourism, Stay) + Map Key Hamburger Button.
 */
function initCategoryFilter({ container, store }) {
  const filterCategories = getFilterCategories();

  const pills = [
    { id: 'all', label: 'All', iconSvg: '' },
    ...filterCategories.map((c) => ({
      id: c.id,
      label: c.filterLabel,
      iconSvg: c.iconSvg
    }))
  ];

  container.innerHTML = `
    <div class="controls-bar">
      <div class="filter-pills" role="tablist" aria-label="Filter destinations by category">
        ${pills
          .map(
            (pill) => `
          <button
            type="button"
            role="tab"
            class="filter-pill ${pill.id === 'all' ? 'is-active' : ''}"
            data-filter-id="${pill.id}"
            aria-selected="${pill.id === 'all' ? 'true' : 'false'}"
          >
            ${pill.iconSvg ? pill.iconSvg : ''}
            <span>${pill.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <button
        type="button"
        class="map-key-trigger"
        id="map-key-toggle-btn"
        aria-label="Open Map Key"
        aria-expanded="false"
        aria-controls="map-key-drawer"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16"/>
        </svg>
      </button>
    </div>
  `;

  const pillsContainer = container.querySelector('.filter-pills');
  const mapKeyBtn = container.querySelector('#map-key-toggle-btn');

  pillsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter-id]');
    if (!btn) return;
    if (store.getState().mapKeyOpen) {
      store.toggleMapKey(false);
    }
    store.setCategoryFilter(btn.dataset.filterId);
  });

  mapKeyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    store.toggleMapKey();
  });

  function syncUI(state) {
    pillsContainer.querySelectorAll('.filter-pill').forEach((btn) => {
      const active = btn.dataset.filterId === state.activeCategory;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    mapKeyBtn.setAttribute('aria-expanded', state.mapKeyOpen ? 'true' : 'false');
    mapKeyBtn.setAttribute(
      'aria-label',
      state.mapKeyOpen ? 'Close Map Key' : 'Open Map Key'
    );
  }

  store.subscribe((state, reason) => {
    if (reason === 'filter' || reason === 'search-select' || reason === 'map-key') {
      syncUI(state);
    }
  });
}

  app.initCategoryFilter = initCategoryFilter;
})((window.MalangApp = window.MalangApp || {}));
