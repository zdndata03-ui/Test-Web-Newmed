(function (app) {
  const { getCategoryById, getMarkerAppearance } = app;

const FALLBACK_HERO = {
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
 * Expandable Destination Detail Panel / Bottom Sheet.
 * Supports two distinct expansion interactions:
 * A) Swipe upward on the handle -> immediate full-screen expansion.
 * B) Scroll/drag upward on the content -> progressive expansion until full-screen, then inner scroll.
 */
function initDetailBottomSheet({ container, store }) {
  container.innerHTML = `
    <div class="sheet-backdrop" id="sheet-backdrop" aria-hidden="true"></div>
    <section
      class="detail-sheet"
      id="detail-sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-hero-title"
      aria-hidden="true"
    >
      <div class="sheet-handle-zone" id="sheet-handle-zone" aria-label="Drag handle to resize detail panel">
        <button type="button" class="sheet-expand-hint" id="sheet-expand-btn">Expand</button>
        <span class="sheet-handle-pill" aria-hidden="true"></span>
        <button type="button" class="sheet-close-btn" id="sheet-close-btn" aria-label="Close destination details">&times;</button>
      </div>
      <div class="sheet-content" id="sheet-content"></div>
    </section>
  `;

  const backdrop = container.querySelector('#sheet-backdrop');
  const sheet = container.querySelector('#detail-sheet');
  const handleZone = container.querySelector('#sheet-handle-zone');
  const expandBtn = container.querySelector('#sheet-expand-btn');
  const closeBtn = container.querySelector('#sheet-close-btn');
  const contentEl = container.querySelector('#sheet-content');

  const getPartialPx = () => Math.round(window.innerHeight * 0.64);
  const getFullPx = () => window.innerHeight;

  function renderContent(item) {
    if (!item) {
      contentEl.innerHTML = '';
      return;
    }

    const cat = getCategoryById(item.category);
    const appearance = getMarkerAppearance ? getMarkerAppearance(item) : { subLabel: cat.name, isGold: false };
    const heroImg = item.image || FALLBACK_HERO[item.category] || './assets/images/tourism.svg';
    const description =
      item.description ||
      'Provisional placeholder entry. Verified description and visitor guidance will be added in the next data pass.';

    const hasStructuredTourism =
      Boolean(item.historicalValue || item.address || item.tariff || (item.pointsOfInterest && item.pointsOfInterest.length));

    const supportingText = Array.isArray(item.supportingText) && item.supportingText.length
      ? item.supportingText
      : hasStructuredTourism
        ? []
        : [
            'Supporting details placeholder: opening hours, access notes, and highlights will appear here once verified.'
          ];
    const supportingImages = Array.isArray(item.supportingImages)
      ? item.supportingImages
      : [];

    const coordsLabel =
      item.coordinateStatus === 'osm-poi'
        ? 'Terverifikasi OSM'
        : item.coordinateStatus === 'osm-street' || item.coordinateStatus === 'osm-area'
          ? 'Referensi Jalan/Kelurahan'
          : 'Test';

    const coordsRaw = Array.isArray(item.coordinates)
      ? `${item.coordinates[0].toFixed(4)}, ${item.coordinates[1].toFixed(4)}`
      : null;

    const coordsText = coordsRaw ? `${coordsRaw} (${coordsLabel})` : 'Pending';
    const googleMapsHref =
      item.googleMapsUrl ||
      (Array.isArray(item.coordinates)
        ? `https://www.google.com/maps/search/?api=1&query=${item.coordinates[0]},${item.coordinates[1]}`
        : null);

    // Dedicated view for User Reference Location (Address, Category, Coordinates only)
    if (item.category === 'user_location') {
      contentEl.innerHTML = `
        <div class="sheet-hero">
          <img class="sheet-hero-img" src="${escapeHtml(heroImg)}" alt="${escapeHtml(item.name)}" />
          <div class="sheet-hero-overlay">
            <span class="sheet-hero-cat">${escapeHtml(item.theme || cat.name)}</span>
            <h2 class="sheet-hero-title" id="sheet-hero-title">${escapeHtml(item.name)}</h2>
          </div>
        </div>

        <div class="sheet-body">
          <div class="sheet-section-card">
            <h3 class="sheet-section-title">Alamat</h3>
            <p class="sheet-section-body">${escapeHtml(item.address || item.district || 'Kota Malang')}</p>
          </div>

          <div class="sheet-meta-list">
            <div class="sheet-meta-item">
              <span class="sheet-meta-label">Kategori</span>
              <span class="sheet-meta-val">${escapeHtml(cat.name)}</span>
            </div>
            ${
              appearance.subtype
                ? `<div class="sheet-meta-item">
                     <span class="sheet-meta-label">Jenis Wisata</span>
                     <span class="sheet-meta-val">${escapeHtml(appearance.subtype.shortLabel)}</span>
                   </div>`
                : ''
            }
            <div class="sheet-meta-item">
              <span class="sheet-meta-label">Koordinat</span>
              <span class="sheet-meta-val">${escapeHtml(coordsRaw || 'Pending')}</span>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // Dedicated view for Stay & Culinary entries with real photo gallery, structured details & booking/maps links
    if ((item.category === 'stay' || item.category === 'culinary') && !item.isProvisional) {
      const valueBlock = item.value
        ? `<div class="sheet-section-card is-highlight">
             <h3 class="sheet-section-title">Value</h3>
             <p class="sheet-lead-desc">${escapeHtml(item.value)}</p>
           </div>`
        : '';
      const sectionLabel = item.value
        ? 'Keunikan'
        : item.category === 'stay'
          ? 'Informasi Penginapan'
          : 'Informasi Kuliner';
      const attractionsBlock = item.attractions
        ? `<div class="sheet-section-card">
             <h3 class="sheet-section-title">Daya Tarik</h3>
             <p class="sheet-section-body">${escapeHtml(item.attractions)}</p>
           </div>`
        : '';
      const budgetBlock = item.budget
        ? `<div class="sheet-section-card">
             <h3 class="sheet-section-title">Estimasi Budget</h3>
             <p class="sheet-section-body">${escapeHtml(item.budget).replaceAll('\n', '<br />')}</p>
           </div>`
        : '';
      const hoursBlock = item.hours
        ? `<div class="sheet-section-card">
             <h3 class="sheet-section-title">Jam Operasional</h3>
             <p class="sheet-section-body">${escapeHtml(item.hours).replaceAll('\n', '<br />')}</p>
           </div>`
        : '';
      const galleryHtml =
        Array.isArray(item.supportingImages) && item.supportingImages.length
          ? `<div class="sheet-section-card">
               <h3 class="sheet-section-title">Galeri Foto</h3>
               <div class="sheet-gallery">
                 ${item.supportingImages
                   .map(
                     (img, idx) =>
                       `<img class="sheet-gallery-img" src="${escapeHtml(img)}" alt="${escapeHtml(item.name)} foto ${idx + 1}" loading="lazy" />`
                   )
                   .join('')}
               </div>
             </div>`
          : '';
      const bookingBtnHtml = item.bookingUrl
        ? `<a
             class="sheet-external-btn is-secondary"
             href="${escapeHtml(item.bookingUrl)}"
             target="_blank"
             rel="noopener noreferrer"
           >
             <span>Website / Booking</span>
             <span aria-hidden="true">&#8599;</span>
           </a>`
        : '';

      contentEl.innerHTML = `
        <div class="sheet-hero">
          <img class="sheet-hero-img" src="${escapeHtml(heroImg)}" alt="${escapeHtml(item.name)}" />
          <div class="sheet-hero-overlay">
            <span class="sheet-hero-cat">${escapeHtml(item.theme || cat.name)}</span>
            <h2 class="sheet-hero-title" id="sheet-hero-title">${escapeHtml(item.name)}</h2>
          </div>
        </div>

        <div class="sheet-body">
          ${valueBlock}

          <div class="sheet-section-card${item.value ? '' : ' is-highlight'}">
            <h3 class="sheet-section-title">${sectionLabel}</h3>
            <p class="${item.value ? 'sheet-section-body' : 'sheet-lead-desc'}">${escapeHtml(description)}</p>
          </div>

          ${attractionsBlock}
          ${galleryHtml}

          <div class="sheet-section-card">
            <h3 class="sheet-section-title">${item.value || item.budget ? 'Lokasi' : 'Alamat'}</h3>
            <p class="sheet-section-body">${escapeHtml(item.address || item.district || 'Kota Malang')}</p>
          </div>

          ${budgetBlock}
          ${hoursBlock}

          <div class="sheet-meta-list">
            <div class="sheet-meta-item">
              <span class="sheet-meta-label">Kategori</span>
              <span class="sheet-meta-val">${escapeHtml(cat.name)}</span>
            </div>
            ${
              item.priceTier && appearance.subLabel
                ? `<div class="sheet-meta-item">
                     <span class="sheet-meta-label">Kelas Harga</span>
                     <span class="sheet-meta-val">${escapeHtml(appearance.subLabel)}</span>
                   </div>`
                : ''
            }
            <div class="sheet-meta-item">
              <span class="sheet-meta-label">Koordinat</span>
              <span class="sheet-meta-val">${escapeHtml(coordsRaw || 'Pending')}</span>
            </div>
          </div>

          ${bookingBtnHtml}

          ${
            googleMapsHref
              ? `<a
                   class="sheet-external-btn"
                   href="${escapeHtml(googleMapsHref)}"
                   target="_blank"
                   rel="noopener noreferrer"
                 >
                   <span>Buka Lokasi di Google Maps</span>
                   <span aria-hidden="true">&#8599;</span>
                 </a>`
              : ''
          }
        </div>
      `;
      return;
    }

    // Dedicated standardized view for Tourism destinations
    if (item.category === 'tourism') {
      const historyBlock = item.historicalValue
        ? `<div class="sheet-section-card">
             <h3 class="sheet-section-title">Nilai Sejarah</h3>
             <p class="sheet-section-body">${escapeHtml(item.historicalValue)}</p>
           </div>`
        : '';

      const poiBlock =
        Array.isArray(item.pointsOfInterest) && item.pointsOfInterest.length
          ? `<div class="sheet-section-card">
               <h3 class="sheet-section-title">Titik Interest (Points of Interest)</h3>
               <ul class="sheet-poi-list">
                 ${item.pointsOfInterest.map((poi) => `<li>${escapeHtml(poi)}</li>`).join('')}
               </ul>
             </div>`
          : '';

      const hoursFormatted = escapeHtml(item.hours || 'To be verified').replaceAll('\n', '<br /><br />');
      const tariffFormatted = escapeHtml(item.tariff || 'To be verified').replaceAll('\n', '<br />');

      contentEl.innerHTML = `
        <div class="sheet-hero">
          <img class="sheet-hero-img" src="${escapeHtml(heroImg)}" alt="${escapeHtml(item.name)}" />
          <div class="sheet-hero-overlay">
            <span class="sheet-hero-cat">${escapeHtml(item.theme || cat.name)}</span>
            <h2 class="sheet-hero-title" id="sheet-hero-title">${escapeHtml(item.name)}</h2>
          </div>
        </div>

        <div class="sheet-body">
          <div class="sheet-section-card is-highlight">
            <h3 class="sheet-section-title">Keunikan</h3>
            <p class="sheet-lead-desc">${escapeHtml(description)}</p>
          </div>

          ${historyBlock}
          ${poiBlock}

          <div class="sheet-section-card">
            <h3 class="sheet-section-title">Alamat</h3>
            <p class="sheet-section-body">${escapeHtml(item.address || item.district || 'Kota Malang')}</p>
          </div>

          <div class="sheet-section-card">
            <h3 class="sheet-section-title">Jam Operasional</h3>
            <p class="sheet-section-body">${hoursFormatted}</p>
          </div>

          <div class="sheet-section-card">
            <h3 class="sheet-section-title">Tarif</h3>
            <p class="sheet-section-body">${tariffFormatted}</p>
          </div>

          <div class="sheet-meta-list">
            <div class="sheet-meta-item">
              <span class="sheet-meta-label">Kategori</span>
              <span class="sheet-meta-val">${escapeHtml(cat.name)}</span>
            </div>
            ${
              appearance.subtype
                ? `<div class="sheet-meta-item">
                     <span class="sheet-meta-label">Jenis Wisata</span>
                     <span class="sheet-meta-val">${escapeHtml(appearance.subtype.shortLabel)}</span>
                   </div>`
                : ''
            }
            <div class="sheet-meta-item">
              <span class="sheet-meta-label">Koordinat</span>
              <span class="sheet-meta-val">${escapeHtml(coordsRaw || 'Pending')}</span>
            </div>
          </div>

          ${
            googleMapsHref
              ? `<a
                   class="sheet-external-btn"
                   href="${escapeHtml(googleMapsHref)}"
                   target="_blank"
                   rel="noopener noreferrer"
                 >
                   <span>Buka Lokasi di Google Maps</span>
                   <span aria-hidden="true">&#8599;</span>
                 </a>`
              : ''
          }
        </div>
      `;
      return;
    }

    const editorialRowsHtml = supportingText
      .map((text, idx) => {
        const img = supportingImages[idx] || './assets/images/detail-placeholder.svg';
        const reversed = idx % 2 === 1 ? 'is-reversed' : '';
        if (reversed) {
          return `
            <div class="editorial-row is-reversed">
              <p class="editorial-text">${escapeHtml(text)}</p>
              <img class="editorial-img" src="${escapeHtml(img)}" alt="${escapeHtml(item.name)} supporting view ${idx + 1}" loading="lazy" />
            </div>
          `;
        }
        return `
          <div class="editorial-row">
            <img class="editorial-img" src="${escapeHtml(img)}" alt="${escapeHtml(item.name)} supporting view ${idx + 1}" loading="lazy" />
            <p class="editorial-text">${escapeHtml(text)}</p>
          </div>
        `;
      })
      .join('');

    const poiHtml =
      Array.isArray(item.pointsOfInterest) && item.pointsOfInterest.length
        ? `<div class="sheet-section-card">
             <h3 class="sheet-section-title">Titik Interest (Points of Interest)</h3>
             <ul class="sheet-poi-list">
               ${item.pointsOfInterest.map((poi) => `<li>${escapeHtml(poi)}</li>`).join('')}
             </ul>
           </div>`
        : '';

    const historyHtml = item.historicalValue
      ? `<div class="sheet-section-card">
           <h3 class="sheet-section-title">Nilai Sejarah</h3>
           <p class="sheet-section-body">${escapeHtml(item.historicalValue)}</p>
         </div>`
      : '';

    // Dedicated structured view for Trans Jatim halts
    if (item.category === 'trans_jatim') {
      const directionsHtml =
        Array.isArray(item.connectedDirections) && item.connectedDirections.length
          ? `<div class="sheet-section-card">
               <h3 class="sheet-section-title">Arah dan Titik Terhubung</h3>
               <ul class="sheet-poi-list">
                 ${item.connectedDirections.map((dir) => `<li>${escapeHtml(dir)}</li>`).join('')}
               </ul>
             </div>`
          : '';

      const operationalHtml =
        Array.isArray(item.operationalInfo) && item.operationalInfo.length
          ? `<div class="sheet-section-card">
               <h3 class="sheet-section-title">Informasi Operasional</h3>
               <ul class="sheet-poi-list">
                 ${item.operationalInfo.map((info) => `<li>${escapeHtml(info)}</li>`).join('')}
               </ul>
             </div>`
          : '';

      contentEl.innerHTML = `
        <div class="sheet-hero">
          <img class="sheet-hero-img" src="${escapeHtml(heroImg)}" alt="${escapeHtml(item.name)}" />
          <div class="sheet-hero-overlay">
            <span class="sheet-hero-cat">${escapeHtml(item.theme || cat.name)}</span>
            <h2 class="sheet-hero-title" id="sheet-hero-title">${escapeHtml(item.name)}</h2>
          </div>
        </div>

        <div class="sheet-body">
          <div class="sheet-section-card is-highlight">
            <h3 class="sheet-section-title">Informasi Halte</h3>
            <p class="sheet-lead-desc">${escapeHtml(description)}</p>
          </div>

          ${directionsHtml}
          ${operationalHtml}

          <div class="sheet-section-card">
            <h3 class="sheet-section-title">Lokasi</h3>
            <p class="sheet-section-body">${escapeHtml(item.address || item.district || 'Kota Malang')}</p>
            ${
              coordsRaw
                ? `<p class="sheet-section-body" style="margin-top:6px;font-weight:700;">Koordinat: ${escapeHtml(coordsRaw)}</p>`
                : ''
            }
          </div>

          ${
            googleMapsHref
              ? `<a
                   class="sheet-external-btn"
                   href="${escapeHtml(googleMapsHref)}"
                   target="_blank"
                   rel="noopener noreferrer"
                 >
                   <span>Buka Lokasi di Google Maps</span>
                   <span aria-hidden="true">&#8599;</span>
                 </a>`
              : ''
          }
        </div>
      `;
      return;
    }

    const hoursHtml = escapeHtml(item.hours || 'To be verified').replaceAll('\n', '<br />');

    contentEl.innerHTML = `
      <div class="sheet-hero">
        <img class="sheet-hero-img" src="${escapeHtml(heroImg)}" alt="${escapeHtml(item.name)}" />
        <div class="sheet-hero-overlay">
          <span class="sheet-hero-cat">${escapeHtml(item.theme || cat.name)}</span>
          <h2 class="sheet-hero-title" id="sheet-hero-title">${escapeHtml(item.name)}</h2>
        </div>
      </div>

      <div class="sheet-body">
        ${
          item.isProvisional
            ? `<div class="provisional-banner">
                 <span>Provisional Prototype Entry (${escapeHtml(item.id)})</span>
                 <span>Placeholder Content</span>
               </div>`
            : ''
        }

        <div class="sheet-section-card is-highlight">
          ${hasStructuredTourism ? '<h3 class="sheet-section-title">Keunikan</h3>' : ''}
          <p class="sheet-lead-desc">${escapeHtml(description)}</p>
        </div>

        ${historyHtml}
        ${poiHtml}
        ${editorialRowsHtml}

        <div class="sheet-meta-list">
          ${
            item.address
              ? `<div class="sheet-meta-item is-full-span">
                   <span class="sheet-meta-label">Alamat</span>
                   <span class="sheet-meta-val">${escapeHtml(item.address)}</span>
                 </div>`
              : `<div class="sheet-meta-item">
                   <span class="sheet-meta-label">Area / District</span>
                   <span class="sheet-meta-val">${escapeHtml(item.district || 'Kota Malang (TBD)')}</span>
                 </div>`
          }
          <div class="sheet-meta-item is-full-span">
            <span class="sheet-meta-label">Jam Operasional</span>
            <span class="sheet-meta-val">${hoursHtml}</span>
          </div>
          ${
            item.tariff
              ? `<div class="sheet-meta-item is-full-span">
                   <span class="sheet-meta-label">Tarif</span>
                   <span class="sheet-meta-val">${escapeHtml(item.tariff).replaceAll('\n', '<br />')}</span>
                 </div>`
              : ''
          }
          <div class="sheet-meta-item">
            <span class="sheet-meta-label">Kategori</span>
            <span class="sheet-meta-val">${escapeHtml(cat.name)}</span>
          </div>
          <div class="sheet-meta-item">
            <span class="sheet-meta-label">Koordinat</span>
            <span class="sheet-meta-val">${escapeHtml(coordsText)}</span>
          </div>
        </div>

        ${
          item.website
            ? `<a
                 class="sheet-external-btn"
                 href="${escapeHtml(item.website)}"
                 target="_blank"
                 rel="noopener noreferrer"
               >
                 <span>Visit External Information Link</span>
                 <span aria-hidden="true">&#8599;</span>
               </a>`
            : ''
        }
      </div>
    `;
  }

  function applySheetState(sheetState) {
    const isOpen = sheetState !== 'closed';
    const isFull = sheetState === 'full';

    backdrop.classList.toggle('is-open', isOpen);
    sheet.classList.toggle('is-open', isOpen);
    sheet.classList.toggle('is-full', isFull);
    sheet.classList.remove('is-dragging');

    backdrop.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    sheet.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

    if (isFull) {
      sheet.style.height = '100dvh';
      expandBtn.textContent = 'Collapse';
    } else if (isOpen) {
      sheet.style.height = `${getPartialPx()}px`;
      expandBtn.textContent = 'Expand';
      contentEl.scrollTop = 0;
    } else {
      sheet.style.height = `${getPartialPx()}px`;
      contentEl.scrollTop = 0;
    }
  }

  // Close & Expand buttons
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    store.setSheetState('closed');
  });

  backdrop.addEventListener('click', () => {
    store.setSheetState('closed');
  });

  expandBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const current = store.getState().sheetState;
    store.setSheetState(current === 'full' ? 'partial' : 'full');
  });

  // =========================================================================
  // Interaction A: Swipe on the Handle -> Immediate Full-Screen Expansion
  // =========================================================================
  let handleDragStartY = null;
  let handleCurrentY = null;

  handleZone.addEventListener(
    'touchstart',
    (e) => {
      if (e.target.closest('button')) return;
      e.stopPropagation();
      handleDragStartY = e.touches[0].clientY;
      handleCurrentY = handleDragStartY;
    },
    { passive: true }
  );

  handleZone.addEventListener(
    'touchmove',
    (e) => {
      if (handleDragStartY === null) return;
      e.stopPropagation();
      e.preventDefault();
      handleCurrentY = e.touches[0].clientY;
    },
    { passive: false }
  );

  handleZone.addEventListener('touchend', (e) => {
    if (handleDragStartY === null) return;
    e.stopPropagation();
    const dy = (handleCurrentY ?? handleDragStartY) - handleDragStartY;
    const current = store.getState().sheetState;
    handleDragStartY = null;
    handleCurrentY = null;

    if (dy < -28) {
      // Immediate full-screen expansion on upward handle swipe
      store.setSheetState('full');
    } else if (dy > 32) {
      if (current === 'full') {
        store.setSheetState('partial');
      } else {
        store.setSheetState('closed');
      }
    }
  });

  // Also support mouse/pointer swipe on handle for desktop testing
  let pointerHandleStartY = null;
  handleZone.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.target.closest('button')) return;
    pointerHandleStartY = e.clientY;
    handleZone.setPointerCapture(e.pointerId);
  });

  handleZone.addEventListener('pointerup', (e) => {
    if (pointerHandleStartY === null || e.pointerType === 'touch') return;
    const dy = e.clientY - pointerHandleStartY;
    pointerHandleStartY = null;
    const current = store.getState().sheetState;
    if (dy < -24) {
      store.setSheetState('full');
    } else if (dy > 28) {
      store.setSheetState(current === 'full' ? 'partial' : 'closed');
    }
  });

  // =========================================================================
  // Interaction B: Scroll / Drag on Content -> Progressive Expansion
  // =========================================================================
  let contentTouchStartY = null;
  let contentStartHeight = null;
  let progressiveMode = false;

  contentEl.addEventListener(
    'touchstart',
    (e) => {
      e.stopPropagation();
      contentTouchStartY = e.touches[0].clientY;
      contentStartHeight = sheet.getBoundingClientRect().height;
      progressiveMode = false;
    },
    { passive: true }
  );

  contentEl.addEventListener(
    'touchmove',
    (e) => {
      if (contentTouchStartY === null) return;
      e.stopPropagation();

      const dy = e.touches[0].clientY - contentTouchStartY; // negative = finger moving up (scroll up)
      const currentState = store.getState().sheetState;
      const partialPx = getPartialPx();
      const fullPx = getFullPx();

      // Case 1: In partial state, upward drag progressively expands panel to full height
      if (currentState === 'partial' && (dy < 0 || progressiveMode)) {
        progressiveMode = true;
        e.preventDefault();
        sheet.classList.add('is-dragging');
        const nextHeight = Math.max(partialPx * 0.55, Math.min(fullPx, contentStartHeight - dy));
        sheet.style.height = `${nextHeight}px`;

        if (nextHeight >= fullPx - 4) {
          sheet.classList.remove('is-dragging');
          store.setSheetState('full');
          contentTouchStartY = e.touches[0].clientY;
          contentStartHeight = fullPx;
          progressiveMode = false;
        }
        return;
      }

      // Case 2: At top of scroll (scrollTop <= 0) and pulling down -> shrink progressively
      if (contentEl.scrollTop <= 0 && dy > 0) {
        progressiveMode = true;
        e.preventDefault();
        sheet.classList.add('is-dragging');
        const minH = currentState === 'full' ? partialPx * 0.85 : partialPx * 0.45;
        const nextHeight = Math.max(minH, Math.min(fullPx, contentStartHeight - dy));
        sheet.style.height = `${nextHeight}px`;
      }
    },
    { passive: false }
  );

  contentEl.addEventListener('touchend', (e) => {
    if (contentTouchStartY === null) return;
    e.stopPropagation();

    if (progressiveMode) {
      const currentHeight = sheet.getBoundingClientRect().height;
      const partialPx = getPartialPx();
      const fullPx = getFullPx();
      sheet.classList.remove('is-dragging');

      if (currentHeight >= partialPx + (fullPx - partialPx) * 0.28) {
        store.setSheetState('full');
      } else if (currentHeight < partialPx * 0.75) {
        store.setSheetState('closed');
      } else {
        store.setSheetState('partial');
        applySheetState('partial');
      }
    }

    contentTouchStartY = null;
    contentStartHeight = null;
    progressiveMode = false;
  });

  // Desktop/Trackpad progressive wheel expansion on content
  contentEl.addEventListener(
    'wheel',
    (e) => {
      e.stopPropagation();
      const currentState = store.getState().sheetState;
      const partialPx = getPartialPx();
      const fullPx = getFullPx();

      if (currentState === 'partial' && e.deltaY > 0) {
        e.preventDefault();
        const curH = sheet.getBoundingClientRect().height;
        const nextH = Math.min(fullPx, curH + Math.min(90, e.deltaY));
        sheet.style.height = `${nextH}px`;
        if (nextH >= fullPx - 12) {
          store.setSheetState('full');
        }
      } else if (currentState === 'full' && contentEl.scrollTop <= 0 && e.deltaY < -30) {
        e.preventDefault();
        store.setSheetState('partial');
      }
    },
    { passive: false }
  );

  // Prevent touches on backdrop from bubbling to map
  backdrop.addEventListener(
    'touchmove',
    (e) => {
      e.preventDefault();
      e.stopPropagation();
    },
    { passive: false }
  );

  // Sync with store updates
  let lastRenderedId = null;
  store.subscribe((state, reason) => {
    if (reason === 'sheet' || reason === 'selection' || reason === 'filter' || reason === 'search-select') {
      const item = store.getSelectedMarker();
      if (item && item.id !== lastRenderedId) {
        renderContent(item);
        lastRenderedId = item.id;
      } else if (!item) {
        lastRenderedId = null;
      }
      applySheetState(state.sheetState);
    }
  });
}

  app.initDetailBottomSheet = initDetailBottomSheet;
})((window.MalangApp = window.MalangApp || {}));
