(function (app) {
  const { MALANG_DEFAULT_CENTER, MALANG_DEFAULT_ZOOM, createLeafletMarkerIcon } = app;

const KECAMATAN_LABELS = [
  { name: 'Klojen', coords: [-7.977, 112.626] },
  { name: 'Blimbing', coords: [-7.944, 112.648] },
  { name: 'Lowokwaru', coords: [-7.943, 112.612] },
  { name: 'Sukun', coords: [-8.001, 112.616] },
  { name: 'Kedungkandang', coords: [-7.992, 112.656] }
];

/**
 * Interactive Kota Malang Map Component (Leaflet + real OSM/Carto base + real Kota Malang boundary).
 * Panning/zooming never alters marker selection state.
 */
function initMapView({ container, store }) {
  const L = window.L;

  container.innerHTML = `
    <div class="leaflet-map-root" id="malang-leaflet-map" aria-label="Interactive map of Kota Malang"></div>
    <div class="map-hud-top">
      <div class="map-status-chip" id="map-viewport-status">
        <span class="map-status-dot" aria-hidden="true"></span>
        <span id="map-visible-count">Loading Kota Malang…</span>
      </div>
      <div class="map-compass" aria-label="Compass pointing North" title="Utara (North)">
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="rgba(247,243,233,0.94)" stroke="#302F2B" stroke-width="1.8"/>
          <circle cx="24" cy="24" r="17.5" fill="none" stroke="#B99A62" stroke-width="1" stroke-dasharray="2 2"/>
          <polygon points="24,6 28,24 24,21 20,24" fill="#A85F45"/>
          <polygon points="24,42 28,24 24,27 20,24" fill="#302F2B" opacity="0.55"/>
          <circle cx="24" cy="24" r="2.2" fill="#F7F3E9" stroke="#302F2B" stroke-width="1.4"/>
          <text x="24" y="13.5" text-anchor="middle" font-size="7" font-weight="800" fill="#F7F3E9" paint-order="stroke" stroke="#A85F45" stroke-width="1.8">U</text>
          <text x="40" y="26.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#302F2B" opacity="0.7">T</text>
          <text x="24" y="40.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#302F2B" opacity="0.7">S</text>
          <text x="8" y="26.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="#302F2B" opacity="0.7">B</text>
        </svg>
      </div>
    </div>
    <div class="map-hud-controls" role="group" aria-label="Map zoom and recenter controls">
      <button type="button" class="map-ctrl-btn" data-map-action="zoom-in" aria-label="Zoom in">+</button>
      <button type="button" class="map-ctrl-btn" data-map-action="zoom-out" aria-label="Zoom out">&minus;</button>
      <button type="button" class="map-ctrl-btn map-ctrl-user-btn" data-map-action="your-location" aria-label="Your Location" title="Your Location">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="8.2" r="4.3"/>
          <path d="M5.2 20.2a6.8 6.8 0 0 1 13.6 0"/>
        </svg>
      </button>
      <button type="button" class="map-ctrl-btn" data-map-action="recenter" aria-label="Recenter on Kota Malang">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
        </svg>
      </button>
    </div>
  `;

  const mapEl = container.querySelector('#malang-leaflet-map');
  const visibleCountEl = container.querySelector('#map-visible-count');
  const hudControls = container.querySelector('.map-hud-controls');
  const hudTop = container.querySelector('.map-hud-top');

  // Prevent HUD taps from propagating into Leaflet map click handler
  L.DomEvent.disableClickPropagation(hudControls);
  L.DomEvent.disableClickPropagation(hudTop);

  const map = L.map(mapEl, {
    center: MALANG_DEFAULT_CENTER,
    zoom: MALANG_DEFAULT_ZOOM,
    minZoom: 11,
    maxZoom: 18,
    zoomControl: false,
    attributionControl: true,
    maxBounds: [
      [-8.12, 112.50],
      [-7.86, 112.76]
    ],
    maxBoundsViscosity: 0.75,
    tapTolerance: 16
  });

  map.attributionControl.setPrefix('');

  // Dedicated low-z pane for local GTA V-style Kota Malang vector roads, river, & parks
  const baseVectorPane = map.createPane('baseVectorPane');
  baseVectorPane.style.zIndex = '180';

  if (app.MALANG_BASE_VECTORS) {
    const vec = app.MALANG_BASE_VECTORS;
    // Parks in Muted Olive
    (vec.parks || []).forEach((park) => {
      L.polygon(park.coords, {
        pane: 'baseVectorPane',
        stroke: true,
        color: '#68765A',
        weight: 1,
        fillColor: '#68765A',
        fillOpacity: 0.34,
        interactive: false
      }).addTo(map);
    });
    // Brantas River
    (vec.river || []).forEach((line) => {
      L.polyline(line, {
        pane: 'baseVectorPane',
        color: '#9BA59B',
        weight: 6,
        opacity: 0.72,
        lineCap: 'round',
        interactive: false
      }).addTo(map);
    });
    // Secondary roads casing + fill
    (vec.secondaryRoads || []).forEach((line) => {
      L.polyline(line, {
        pane: 'baseVectorPane',
        color: '#302F2B',
        weight: 4,
        opacity: 0.22,
        interactive: false
      }).addTo(map);
      L.polyline(line, {
        pane: 'baseVectorPane',
        color: '#EAE4D6',
        weight: 2.2,
        opacity: 0.95,
        interactive: false
      }).addTo(map);
    });
    // Primary arterial roads casing + fill
    (vec.primaryRoads || []).forEach((line) => {
      L.polyline(line, {
        pane: 'baseVectorPane',
        color: '#302F2B',
        weight: 6.5,
        opacity: 0.32,
        interactive: false
      }).addTo(map);
      L.polyline(line, {
        pane: 'baseVectorPane',
        color: '#F7F3E9',
        weight: 4,
        opacity: 1,
        interactive: false
      }).addTo(map);
    });
  }

  // Real street geometry of Kota Malang styled via CSS filter into Malang Heritage Soft Stone.
  // Uses Esri World Light Gray Base (no OSM file:// "Access blocked" tile) over local Kota Malang vectors.
  const transparentTile = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const tileLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    {
      maxZoom: 16,
      className: 'malang-heritage-tiles',
      errorTileUrl: transparentTile,
      attribution: '&copy; Esri &copy; OpenStreetMap | Kota Malang Prototype'
    }
  ).addTo(map);

  tileLayer.on('tileload', () => {
    if (tileLayer.getContainer()) {
      tileLayer.getContainer().style.opacity = '1';
    }
  });

  tileLayer.on('tileerror', () => {
    // Keep clean local vector base visible if offline
    if (tileLayer.getContainer()) {
      tileLayer.getContainer().style.opacity = '0';
    }
  });

  // Subtle heritage district, area, road, and out-of-city direction labels
  const mapLabelPane = map.createPane('mapLabelPane');
  mapLabelPane.style.zIndex = '340';
  mapLabelPane.style.pointerEvents = 'none';

  KECAMATAN_LABELS.forEach((kec) => {
    L.marker(kec.coords, {
      pane: 'mapLabelPane',
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: 'kecamatan-label',
        html: `<span>${kec.name}</span>`,
        iconSize: [0, 0]
      })
    }).addTo(map);
  });

  if (app.MALANG_BASE_VECTORS) {
    const vec = app.MALANG_BASE_VECTORS;
    (vec.areaLabels || []).forEach((area) => {
      L.marker(area.coords, {
        pane: 'mapLabelPane',
        interactive: false,
        keyboard: false,
        icon: L.divIcon({
          className: 'area-label',
          html: `<span>${area.name}</span>`,
          iconSize: [0, 0]
        })
      }).addTo(map);
    });

    (vec.roadLabels || []).forEach((road) => {
      L.marker(road.coords, {
        pane: 'mapLabelPane',
        interactive: false,
        keyboard: false,
        icon: L.divIcon({
          className: `road-label is-${road.kind || 'arterial'}`,
          html: `<span>${road.name}</span>`,
          iconSize: [0, 0]
        })
      }).addTo(map);
    });

    (vec.outOfCityDirections || []).forEach((dirItem) => {
      L.marker(dirItem.coords, {
        pane: 'mapLabelPane',
        interactive: false,
        keyboard: false,
        icon: L.divIcon({
          className: 'outer-dir-label',
          html: `<span>${dirItem.label}</span>`,
          iconSize: [0, 0]
        })
      }).addTo(map);
    });
  }

  // Render real Kota Malang administrative boundary polygon (works on file:// and HTTP)
  function renderMalangBoundary(geojson) {
    if (!geojson || !geojson.features?.length) return;
    const feature = geojson.features[0];

    const outerWorld = [
      [-90, -180],
      [-90, 180],
      [90, 180],
      [90, -180]
    ];
    const ringLatLngs =
      feature.geometry.type === 'Polygon'
        ? feature.geometry.coordinates[0].map(([lng, lat]) => [lat, lng])
        : [];

    if (ringLatLngs.length) {
      L.polygon([outerWorld, ringLatLngs], {
        stroke: false,
        fillColor: '#302F2B',
        fillOpacity: 0.12,
        interactive: false
      }).addTo(map);
    }

    L.geoJSON(geojson, {
      style: {
        color: '#A85F45',
        weight: 2.5,
        opacity: 0.78,
        dashArray: '6 5',
        fill: false
      },
      interactive: false
    }).addTo(map);
  }

  if (app.MALANG_BOUNDARY) {
    renderMalangBoundary(app.MALANG_BOUNDARY);
  } else {
    fetch('./src/data/geo/malang_boundary.geojson')
      .then((res) => (res.ok ? res.json() : null))
      .then(renderMalangBoundary)
      .catch(() => {});
  }

  // Map of markerId -> { marker: L.Marker, isSelected: boolean, item: object }
  const renderedMarkers = new Map();
  let lastSelectedId = null;

  function syncViewportToStore() {
    const b = map.getBounds();
    const c = map.getCenter();
    store.setViewport(
      [c.lat, c.lng],
      map.getZoom(),
      {
        north: b.getNorth(),
        south: b.getSouth(),
        east: b.getEast(),
        west: b.getWest()
      }
    );
  }

  function renderVisibleMarkers(forceFullSync = false) {
    const state = store.getState();
    const visibleSet = new Set(state.visibleMarkerIds);
    const filteredMap = new Map(
      store.getFilteredMarkers().map((item) => [item.id, item])
    );

    // Ensure selected marker stays mounted if it matches the active filter
    if (state.selectedMarkerId && filteredMap.has(state.selectedMarkerId)) {
      visibleSet.add(state.selectedMarkerId);
    }

    // Remove markers no longer visible or filtered out
    for (const [id, entry] of renderedMarkers.entries()) {
      if (!visibleSet.has(id) || forceFullSync) {
        map.removeLayer(entry.marker);
        renderedMarkers.delete(id);
      }
    }

    // Mount missing visible markers and update only changed selection icons
    for (const id of visibleSet) {
      const item = filteredMap.get(id);
      if (!item) continue;
      const shouldBeSelected = state.selectedMarkerId === id;
      const existing = renderedMarkers.get(id);

      if (!existing) {
        const marker = L.marker(item.coordinates, {
          icon: createLeafletMarkerIcon(item, shouldBeSelected),
          zIndexOffset: shouldBeSelected ? 1000 : 0,
          keyboard: false
        });

        marker.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          store.handleMarkerTap(item.id);
        });

        marker.addTo(map);
        renderedMarkers.set(id, { marker, isSelected: shouldBeSelected, item });
      } else if (existing.isSelected !== shouldBeSelected) {
        existing.marker.setIcon(createLeafletMarkerIcon(item, shouldBeSelected));
        existing.marker.setZIndexOffset(shouldBeSelected ? 1000 : 0);
        existing.isSelected = shouldBeSelected;
      }
    }

    lastSelectedId = state.selectedMarkerId;

    // Update status chip
    const countInBounds = state.visibleMarkerIds.length;
    const totalFiltered = filteredMap.size;
    visibleCountEl.textContent = `${countInBounds} of ${totalFiltered} spots in view`;
  }

  // Panning/zooming updates viewport & visible markers, NEVER deselects marker
  map.on('moveend zoomend', () => {
    syncViewportToStore();
  });

  // Explicit empty-map tap (Leaflet ignores drags!) deselects active marker
  map.on('click', () => {
    const state = store.getState();
    if (state.mapKeyOpen) {
      store.toggleMapKey(false);
    }
    if (state.selectedMarkerId || state.sheetState !== 'closed') {
      store.clearSelection();
    }
  });

  // HUD button handlers
  hudControls.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-map-action]');
    if (!btn) return;
    const action = btn.dataset.mapAction;
    if (action === 'zoom-in') map.zoomIn();
    if (action === 'zoom-out') map.zoomOut();
    if (action === 'your-location') {
      const userMarker = store.getState().allMarkers.find((m) => m.category === 'user_location');
      if (userMarker) {
        store.selectFromSearch(userMarker.id);
      }
    }
    if (action === 'recenter') {
      map.setView(MALANG_DEFAULT_CENTER, MALANG_DEFAULT_ZOOM, { animate: true });
    }
  });

  // Subscribe to store changes cleanly
  store.subscribe((state, reason) => {
    if (reason === 'filter') {
      renderVisibleMarkers(true);
      return;
    }
    if (reason === 'search-select') {
      const target = store.getSelectedMarker();
      if (target) {
        map.setView(target.coordinates, Math.max(map.getZoom(), 15), { animate: true });
      }
      renderVisibleMarkers(false);
      return;
    }
    if (reason === 'viewport' || reason === 'selection' || reason === 'sheet') {
      if (reason === 'selection' || reason === 'viewport' || lastSelectedId !== state.selectedMarkerId) {
        renderVisibleMarkers(false);
      }
    }
  });

  // Initial viewport sync
  syncViewportToStore();
  renderVisibleMarkers(true);

  return {
    map,
    invalidateSize: () => map.invalidateSize()
  };
}

  app.initMapView = initMapView;
})((window.MalangApp = window.MalangApp || {}));
