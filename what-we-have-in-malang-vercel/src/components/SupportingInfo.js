/**
 * Supporting Information Area (3-column summary on tablet/wide mobile, stacked on compact mobile).
 */
(function (app) {
function initSupportingInfo({ container }) {
  container.innerHTML = `
    <section class="supporting-info" aria-label="Prototype overview and usage guide">
      <article class="info-card">
        <h3>Kota Malang Explorer</h3>
        <p>
          Interactive mobile-first map prototype using real Kota Malang administrative bounds
          and street geometry in a warm heritage palette.
        </p>
      </article>
      <article class="info-card">
        <h3>Marker &amp; Sheet Gestures</h3>
        <p>
          Tap a marker once to enlarge its preview, pan freely without losing selection,
          and tap the enlarged marker again to open the expandable detail sheet.
        </p>
      </article>
      <article class="info-card">
        <h3>Provisional Prototype Data</h3>
        <p>
          Current destinations, sample photos, descriptions, and external transport URLs
          are placeholders for interaction testing until verified data is integrated.
        </p>
      </article>
    </section>
  `;
}

  app.initSupportingInfo = initSupportingInfo;
})((window.MalangApp = window.MalangApp || {}));
