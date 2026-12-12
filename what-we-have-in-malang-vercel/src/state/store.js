/**
 * Decoupled Application State Store.
 * Keeps map viewport/zoom state completely separate from marker selection
 * so panning the map NEVER accidentally deselects the active marker.
 */

(function (app) {
  const MALANG_DEFAULT_CENTER = [-7.977, 112.631];
  const MALANG_DEFAULT_ZOOM = 13;

  function createStore(allMarkers) {
  const state = {
    allMarkers,
    viewport: {
      center: [...MALANG_DEFAULT_CENTER],
      zoom: MALANG_DEFAULT_ZOOM,
      bounds: null // { north, south, east, west }
    },
    visibleMarkerIds: [],
    selectedMarkerId: null,
    activeCategory: 'all', // 'all' | 'culinary' | 'tourism' | 'stay'
    searchQuery: '',
    mapKeyOpen: false,
    sheetState: 'closed' // 'closed' | 'partial' | 'full'
  };

  const listeners = new Set();

  function getFilteredMarkers(category = state.activeCategory) {
    if (category === 'all') {
      return state.allMarkers;
    }
    return state.allMarkers.filter((item) => item.category === category);
  }

  function computeVisibleIds(bounds, category = state.activeCategory) {
    const filtered = getFilteredMarkers(category);
    if (!bounds) {
      return filtered.map((m) => m.id);
    }
    // Slight viewport buffer so pins near edge stay crisp during pan
    const latPad = (bounds.north - bounds.south) * 0.12;
    const lngPad = (bounds.east - bounds.west) * 0.12;
    return filtered
      .filter((m) => {
        const [lat, lng] = m.coordinates;
        return (
          lat <= bounds.north + latPad &&
          lat >= bounds.south - latPad &&
          lng <= bounds.east + lngPad &&
          lng >= bounds.west - lngPad
        );
      })
      .map((m) => m.id);
  }

  function notify(reason) {
    for (const fn of listeners) {
      fn(state, reason);
    }
  }

  return {
    getState: () => state,
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    getFilteredMarkers,
    getSelectedMarker: () =>
      state.allMarkers.find((m) => m.id === state.selectedMarkerId) || null,

    getSearchResults: () => {
      const q = state.searchQuery.trim().toLowerCase();
      if (!q) return [];
      return state.allMarkers.filter((m) => {
        const nameMatch = m.name.toLowerCase().includes(q);
        const districtMatch = (m.district || '').toLowerCase().includes(q);
        const aliasMatch = Array.isArray(m.searchAliases)
          ? m.searchAliases.some((alias) => alias.toLowerCase().includes(q))
          : false;
        return nameMatch || districtMatch || aliasMatch;
      });
    },

    /**
     * Viewport updates NEVER alter selectedMarkerId!
     */
    setViewport(center, zoom, bounds) {
      state.viewport = { center, zoom, bounds };
      state.visibleMarkerIds = computeVisibleIds(bounds, state.activeCategory);
      notify('viewport');
    },

    /**
     * Two-tap marker interaction:
     * - First tap on marker: selects and enlarges it (preview mode).
     * - Second tap on already selected marker: opens partial detail sheet.
     */
    handleMarkerTap(markerId) {
      if (state.mapKeyOpen) {
        state.mapKeyOpen = false;
      }
      if (state.selectedMarkerId === markerId) {
        state.sheetState = 'partial';
        notify('sheet');
        return;
      }
      state.selectedMarkerId = markerId;
      // If a detail sheet was open for another marker, keep or update cleanly
      if (state.sheetState !== 'closed') {
        state.sheetState = 'partial';
      }
      notify('selection');
    },

    clearSelection() {
      if (!state.selectedMarkerId && state.sheetState === 'closed') return;
      state.selectedMarkerId = null;
      state.sheetState = 'closed';
      notify('selection');
    },

    setCategoryFilter(category) {
      state.activeCategory = category;
      state.visibleMarkerIds = computeVisibleIds(state.viewport.bounds, category);

      // Consistent rule: if active selection is excluded by new filter, clear it
      if (state.selectedMarkerId) {
        const current = state.allMarkers.find((m) => m.id === state.selectedMarkerId);
        if (current && category !== 'all' && current.category !== category) {
          state.selectedMarkerId = null;
          state.sheetState = 'closed';
        }
      }
      notify('filter');
    },

    setSearchQuery(query) {
      state.searchQuery = query;
      notify('search');
    },

    selectFromSearch(markerId) {
      const target = state.allMarkers.find((m) => m.id === markerId);
      if (!target) return;

      // Keep filter and selection consistent: if target isn't in current filter, switch to 'all'
      if (state.activeCategory !== 'all' && target.category !== state.activeCategory) {
        state.activeCategory = 'all';
      }
      state.selectedMarkerId = markerId;
      state.searchQuery = '';
      state.sheetState = 'closed';
      state.mapKeyOpen = false;
      state.visibleMarkerIds = computeVisibleIds(state.viewport.bounds, state.activeCategory);
      notify('search-select');
    },

    toggleMapKey(forceState) {
      const next = typeof forceState === 'boolean' ? forceState : !state.mapKeyOpen;
      if (state.mapKeyOpen === next) return;
      state.mapKeyOpen = next;
      notify('map-key');
    },

    setSheetState(nextState) {
      if (state.sheetState === nextState) return;
      state.sheetState = nextState;
      notify('sheet');
    }
  };
}

  app.MALANG_DEFAULT_CENTER = MALANG_DEFAULT_CENTER;
  app.MALANG_DEFAULT_ZOOM = MALANG_DEFAULT_ZOOM;
  app.createStore = createStore;
})((window.MalangApp = window.MalangApp || {}));
