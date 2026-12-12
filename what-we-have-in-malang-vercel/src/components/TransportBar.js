(function (app) {
  const { TRANSPORT_LINKS } = app;

/**
 * Three independent Transport Information buttons:
 * Train Hours, Bus Hours, and Trans Jatim.
 * Opens external sources in a new tab to preserve current map state.
 */
function initTransportBar({ container }) {
  container.innerHTML = `
    <div class="transport-section">
      <p class="section-micro-label">Transport Schedules (Provisional External Links)</p>
      <div class="transport-grid">
        ${TRANSPORT_LINKS.map(
          (item) => `
          <a
            class="transport-btn"
            href="${item.url}"
            target="_blank"
            rel="noopener noreferrer"
            title="${item.description}"
            aria-label="${item.label} — opens external information in a new tab"
          >
            ${item.iconSvg}
            <span>${item.label}</span>
          </a>
        `
        ).join('')}
      </div>
    </div>
  `;
}

  app.initTransportBar = initTransportBar;
})((window.MalangApp = window.MalangApp || {}));
