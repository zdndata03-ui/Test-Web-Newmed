(function (app) {
  const { getCategoryById, getMarkerAppearance } = app;

function escapeHtml(text) {
  return String(text || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Header + Destination Search Bar with live dropdown results.
 */
function initHeaderSearch({ container, store }) {
  container.innerHTML = `
    <div class="header-title-row">
      <h1 class="site-title">What We Have in Malang</h1>
      <span class="prototype-pill" title="Initial Functional Prototype with Provisional Data">Prototype</span>
    </div>
    <div class="search-wrapper">
      <div class="search-box">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
        </svg>
        <input
          id="destination-search-input"
          class="search-input"
          type="search"
          placeholder="Search Destination"
          aria-label="Search Destination"
          autocomplete="off"
        />
        <button
          type="button"
          class="search-clear-btn"
          id="search-clear-btn"
          aria-label="Clear search"
          hidden
        >&times;</button>
      </div>
      <ul
        class="search-results"
        id="search-results-list"
        role="listbox"
        aria-label="Matching destinations"
        hidden
      ></ul>
    </div>
  `;

  const input = container.querySelector('#destination-search-input');
  const clearBtn = container.querySelector('#search-clear-btn');
  const resultsList = container.querySelector('#search-results-list');

  function renderResults() {
    const query = store.getState().searchQuery.trim();
    clearBtn.hidden = !query;

    if (!query) {
      resultsList.hidden = true;
      resultsList.innerHTML = '';
      return;
    }

    const matches = store.getSearchResults();
    resultsList.hidden = false;

    if (matches.length === 0) {
      resultsList.innerHTML = `
        <li class="search-empty">No matching destinations found in provisional list.</li>
      `;
      return;
    }

    resultsList.innerHTML = matches
      .slice(0, 8)
      .map((item) => {
        const cat = getCategoryById(item.category);
        const appInfo = getMarkerAppearance ? getMarkerAppearance(item) : {
          iconSvg: cat.iconSvg,
          accentColor: cat.accentColor,
          subLabel: cat.filterLabel,
          isGold: false
        };
        const iconStyle = appInfo.isGold
          ? `color:${appInfo.accentColor};background:${appInfo.bgColor};border-radius:50%;padding:3px;border:1.5px solid ${appInfo.borderColor};`
          : `color:${appInfo.accentColor}`;
        return `
          <li role="option">
            <button type="button" class="search-result-btn" data-result-id="${escapeHtml(item.id)}">
              <span class="search-result-main">
                <span class="search-result-icon" style="${iconStyle}">${appInfo.iconSvg}</span>
                <span class="search-result-name">${escapeHtml(item.name)}</span>
              </span>
              <span class="search-result-cat">${escapeHtml(appInfo.subLabel || cat.filterLabel)}</span>
            </button>
          </li>
        `;
      })
      .join('');
  }

  input.addEventListener('input', (e) => {
    store.setSearchQuery(e.target.value);
  });

  input.addEventListener('focus', () => {
    if (store.getState().searchQuery.trim()) {
      renderResults();
    }
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    store.setSearchQuery('');
    input.focus();
  });

  resultsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-result-id]');
    if (!btn) return;
    const id = btn.dataset.resultId;
    input.value = '';
    store.selectFromSearch(id);
    resultsList.hidden = true;
  });

  // Close search dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      resultsList.hidden = true;
    }
  });

  store.subscribe((state, reason) => {
    if (reason === 'search' || reason === 'search-select') {
      if (reason === 'search-select') {
        input.value = '';
      }
      renderResults();
    }
  });
}

  app.initHeaderSearch = initHeaderSearch;
})((window.MalangApp = window.MalangApp || {}));
