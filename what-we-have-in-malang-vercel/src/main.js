(function (app) {
  function bootstrap() {
    const allMarkers = [
      ...(app.PROVISIONAL_DESTINATIONS || []),
      ...(app.PROVISIONAL_TRANSIT_MARKERS || [])
    ];
    const store = app.createStore(allMarkers);

    app.initHeaderSearch({
      container: document.getElementById('header-search-slot'),
      store
    });

    app.initCategoryFilter({
      container: document.getElementById('category-filter-slot'),
      store
    });

    const mapController = app.initMapView({
      container: document.getElementById('map-view-slot'),
      store
    });

    app.initTransportBar({
      container: document.getElementById('transport-bar-slot')
    });

    app.initSupportingInfo({
      container: document.getElementById('supporting-info-slot')
    });

    app.initMapKeyDrawer({
      container: document.getElementById('map-key-slot'),
      store
    });

    app.initDetailBottomSheet({
      container: document.getElementById('detail-sheet-slot'),
      store
    });

    window.addEventListener('resize', () => {
      mapController.invalidateSize();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})((window.MalangApp = window.MalangApp || {}));
