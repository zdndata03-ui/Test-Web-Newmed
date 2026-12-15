(function (app) {
  const {
    getConfirmedCategories,
    getReservedSlots,
    TOURISM_SUBTYPE_CONFIG,
    PRICE_TIER_CONFIG,
    getCategoryById
  } = app;

/**
 * Data-driven Map Key / Legend Drawer.
 * Renders confirmed categories, Tourism subtypes, Hotel & Culinary price tiers, plus reserved slots.
 */
function initMapKeyDrawer({ container, store }) {
  const confirmed = getConfirmedCategories();
  const reserved = getReservedSlots();
  const tourismSubtypes = Object.values(TOURISM_SUBTYPE_CONFIG || {});
  const priceTiers = Object.values(PRICE_TIER_CONFIG || {});
  const stayIconSvg = getCategoryById('stay').iconSvg;
  const culinaryIconSvg = getCategoryById('culinary').iconSvg;

  container.innerHTML = `
    <div class="drawer-backdrop" id="map-key-backdrop" aria-hidden="true"></div>
    <aside
      class="map-key-drawer"
      id="map-key-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-key-title"
      aria-hidden="true"
    >
      <div class="map-key-header">
        <h2 class="map-key-title" id="map-key-title">Map Key</h2>
        <button type="button" class="icon-close-btn" id="map-key-close-btn" aria-label="Close Map Key">&times;</button>
      </div>
      <div class="map-key-body">
        <ul class="legend-list">
          ${confirmed
            .map(
              (cat) => `
            <li class="legend-item">
              <span class="legend-icon-badge" style="${cat.id === 'user_location' ? 'background:#A85F45; border-color:#302F2B; color:#F7F3E9;' : `border-color:${cat.accentColor}; color:${cat.accentColor};`}">
                ${cat.iconSvg}
              </span>
              <span class="legend-text">
                <span class="legend-name">${cat.name}</span>
                ${cat.description ? `<span class="legend-desc">${cat.description}</span>` : ''}
              </span>
            </li>
          `
            )
            .join('')}
        </ul>

        <div class="legend-subsection">
          <h3 class="legend-subtitle">Jenis Wisata (Tourism)</h3>
          <ul class="legend-list">
            ${tourismSubtypes
              .map(
                (sub) => `
              <li class="legend-item">
                <span class="legend-icon-badge" style="background:${sub.bgColor}; border-color:${sub.color}; color:${sub.color};">
                  ${sub.iconSvg}
                </span>
                <span class="legend-text">
                  <span class="legend-name">${sub.shortLabel}</span>
                  <span class="legend-desc">${sub.description}</span>
                </span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div class="legend-subsection">
          <h3 class="legend-subtitle">Kategori Harga (Hotel &amp; Kuliner)</h3>
          <ul class="legend-list">
            ${priceTiers
              .map(
                (tier) => `
              <li class="legend-item">
                <span class="legend-icon-badge${tier.isGold ? ' is-gold-tier' : ''}" style="background:${tier.stayBg}; border-color:${tier.stayBorder}; color:${tier.stayIcon};">
                  ${stayIconSvg}
                </span>
                <span class="legend-text">
                  <span class="legend-name">${tier.label}</span>
                  <span class="legend-desc">${tier.isGold ? 'Ikon warna emas untuk Hotel & Kuliner kelas mahal/premium.' : 'Hotel & Kuliner kelas ' + tier.shortLabel + '.'}</span>
                </span>
                <span class="legend-icon-badge${tier.isGold ? ' is-gold-tier' : ''}" style="background:${tier.culinaryBg}; border-color:${tier.culinaryBorder}; color:${tier.culinaryIcon};">
                  ${culinaryIconSvg}
                </span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div class="legend-reserved-section">
          <button
            type="button"
            class="legend-reserved-toggle"
            id="reserved-slots-toggle"
            aria-expanded="false"
          >
            <span>Reserved Icon Slots (${reserved.length})</span>
            <span id="reserved-toggle-icon">+</span>
          </button>
          <div class="legend-reserved-grid" id="reserved-slots-grid" hidden>
            ${reserved
              .map(
                (slot, index) => `
              <div class="legend-slot-placeholder" aria-label="${slot.name}">
                <span class="legend-slot-circle">?</span>
                <span>Slot 0${index + 1}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </aside>
  `;

  const backdrop = container.querySelector('#map-key-backdrop');
  const drawer = container.querySelector('#map-key-drawer');
  const closeBtn = container.querySelector('#map-key-close-btn');
  const reservedToggle = container.querySelector('#reserved-slots-toggle');
  const reservedGrid = container.querySelector('#reserved-slots-grid');
  const reservedIcon = container.querySelector('#reserved-toggle-icon');

  closeBtn.addEventListener('click', () => store.toggleMapKey(false));
  backdrop.addEventListener('click', () => store.toggleMapKey(false));

  reservedToggle.addEventListener('click', () => {
    const isHidden = reservedGrid.hidden;
    reservedGrid.hidden = !isHidden;
    reservedToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    reservedIcon.textContent = isHidden ? '−' : '+';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && store.getState().mapKeyOpen) {
      store.toggleMapKey(false);
    }
  });

  function syncOpen(isOpen) {
    backdrop.classList.toggle('is-open', isOpen);
    drawer.classList.toggle('is-open', isOpen);
    backdrop.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (isOpen) {
      closeBtn.focus({ preventScroll: true });
    }
  }

  store.subscribe((state, reason) => {
    if (reason === 'map-key' || reason === 'selection' || reason === 'search-select') {
      syncOpen(state.mapKeyOpen);
    }
  });
}

  app.initMapKeyDrawer = initMapKeyDrawer;
})((window.MalangApp = window.MalangApp || {}));
