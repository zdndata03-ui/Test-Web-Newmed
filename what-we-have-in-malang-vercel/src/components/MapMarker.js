(function (app) {
  const { getCategoryById } = app;

const FALLBACK_IMAGE_BY_CAT = {
  user_location: './assets/images/tourism.svg',
  tourism: './assets/images/tourism.svg',
  culinary: './assets/images/culinary.svg',
  stay: './assets/images/stay.svg',
  train_station: './assets/images/transit.svg',
  bus_station: './assets/images/transit.svg',
  trans_jatim: './assets/images/transit.svg'
};

function escapeHtml(text) {
  return String(text || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Builds the HTML string for a reusable map marker button.
 * - Default state: compact circular category icon + stem
 * - Selected state: enlarged circle with destination photo, name, and tap prompt
 */
function buildMarkerHtml(item, isSelected) {
  const category = getCategoryById(item.category);
  const safeName = escapeHtml(item.name);
  const imgSrc = item.image || FALLBACK_IMAGE_BY_CAT[item.category] || './assets/images/tourism.svg';

  if (isSelected) {
    return `
      <button
        type="button"
        class="marker-pin is-selected"
        data-marker-id="${escapeHtml(item.id)}"
        data-category="${escapeHtml(item.category)}"
        aria-label="${safeName} selected. Tap again for full details."
        aria-pressed="true"
      >
        <div class="marker-circle">
          <img
            class="marker-preview-photo"
            src="${escapeHtml(imgSrc)}"
            alt="${safeName}"
            loading="lazy"
          />
          <div class="marker-preview-overlay">
            <span class="marker-preview-title">${safeName}</span>
            <span class="marker-preview-cta">Click To See More</span>
          </div>
        </div>
        <span class="marker-stem" aria-hidden="true"></span>
      </button>
    `;
  }

  return `
    <button
      type="button"
      class="marker-pin"
      data-marker-id="${escapeHtml(item.id)}"
      data-category="${escapeHtml(item.category)}"
      aria-label="${safeName} (${escapeHtml(category.name)}). Tap to preview."
      aria-pressed="false"
    >
      <div class="marker-circle">
        <span class="marker-icon-svg">${category.iconSvg}</span>
      </div>
      <span class="marker-stem" aria-hidden="true"></span>
    </button>
  `;
}

function createLeafletMarkerIcon(item, isSelected) {
  return window.L.divIcon({
    className: 'malang-marker-wrapper',
    html: buildMarkerHtml(item, isSelected),
    iconSize: [0, 0],
    iconAnchor: [0, 0]
  });
}

  app.buildMarkerHtml = buildMarkerHtml;
  app.createLeafletMarkerIcon = createLeafletMarkerIcon;
})((window.MalangApp = window.MalangApp || {}));
