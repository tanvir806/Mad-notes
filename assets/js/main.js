/**
 * Switch active study note tab panel.
 * Supports explicit button argument or fallback to matching onclick attribute.
 *
 * @param {string} id - Target panel element ID
 * @param {HTMLElement} [btn] - Clicked tab button element
 */
function show(id, btn) {
  document.querySelectorAll('.panel').forEach((panel) => {
    panel.classList.remove('active');
  });

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.remove('active');
  });

  const targetPanel = document.getElementById(id);
  if (targetPanel) {
    targetPanel.classList.add('active');
  }

  const activeBtn =
    btn ||
    (typeof event !== 'undefined' && event && event.currentTarget) ||
    document.querySelector(`.tab[onclick*="show('${id}')"]`);

  if (activeBtn) {
    activeBtn.classList.add('active');
  }
}

/**
 * Initialize real-time search and category pill filtering on the Home page.
 */
function initHomeSearch() {
  const searchInput = document.getElementById('noteSearch');
  if (!searchInput) return;

  const searchClear = document.getElementById('searchClear');
  const searchKbd = document.getElementById('searchKbd');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const sections = Array.from(document.querySelectorAll('.note-section'));
  const cards = Array.from(document.querySelectorAll('.home-page .card'));
  const resultsCount = document.getElementById('resultsCount');
  const resetFiltersBtn = document.getElementById('resetFilters');
  const emptyState = document.getElementById('emptyState');
  const emptyResetBtn = document.getElementById('emptyResetBtn');

  const totalCards = cards.length;
  let activeFilter = 'all';

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const isFiltered = query.length > 0 || activeFilter !== 'all';

    if (searchClear) searchClear.hidden = query.length === 0;
    if (searchKbd) searchKbd.hidden = query.length > 0;
    if (resetFiltersBtn) resetFiltersBtn.hidden = !isFiltered;

    let visibleCount = 0;

    sections.forEach((section) => {
      const sectionCards = Array.from(section.querySelectorAll('.card'));
      let sectionVisible = 0;

      sectionCards.forEach((card) => {
        const categories = (card.dataset.categories || '').toLowerCase().split(/\s+/);
        const matchesCategory = activeFilter === 'all' || categories.includes(activeFilter);
        const searchableText = (card.textContent + ' ' + (card.dataset.categories || '')).toLowerCase();
        const matchesQuery = query === '' || searchableText.includes(query);

        const shouldShow = matchesCategory && matchesQuery;
        card.classList.toggle('hidden', !shouldShow);

        if (shouldShow) {
          sectionVisible += 1;
          visibleCount += 1;
        }
      });

      section.classList.toggle('hidden', sectionVisible === 0);
    });

    if (resultsCount) {
      resultsCount.textContent = `Showing ${visibleCount} of ${totalCards} study notes`;
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  function resetAll() {
    searchInput.value = '';
    activeFilter = 'all';
    filterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === 'all');
    });
    applyFilters();
    searchInput.focus();
  }

  searchInput.addEventListener('input', applyFilters);

  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter || 'all';
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      applyFilters();
    });
  });

  if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAll);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

  // Keyboard shortcuts: "/" focuses search, "Escape" clears & blurs
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      if (searchInput.value) {
        searchInput.value = '';
        applyFilters();
      } else {
        searchInput.blur();
      }
    }
  });

  applyFilters();
}

/**
 * Inject and initialize a compact in-page keyword search on every note page.
 * Filters sections within tabs and shows match counts on tabs with hits.
 */
function initNotePageSearch() {
  const homeLink = document.querySelector('.home-link');
  const tabsContainer = document.querySelector('.tabs');
  if (!homeLink || !tabsContainer) return;

  // Build topbar wrapper with Back to Home + In-page Search
  const topbar = document.createElement('div');
  topbar.className = 'note-topbar';
  homeLink.parentNode.insertBefore(topbar, homeLink);
  topbar.appendChild(homeLink);

  const searchBox = document.createElement('div');
  searchBox.className = 'page-search-box';
  searchBox.innerHTML = `
    <svg class="search-icon" viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
      <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path>
    </svg>
    <input
      type="text"
      class="page-search-input"
      placeholder="Filter this page... (press /)"
      aria-label="Filter topics on this page"
      autocomplete="off"
    >
    <button type="button" class="search-clear" aria-label="Clear filter" hidden>×</button>
  `;
  topbar.appendChild(searchBox);

  const input = searchBox.querySelector('.page-search-input');
  const clearBtn = searchBox.querySelector('.search-clear');
  const panels = Array.from(document.querySelectorAll('.panel'));
  const tabs = Array.from(document.querySelectorAll('.tab'));

  function getTabForPanel(panelId) {
    return tabs.find((tab) => {
      const handler = tab.getAttribute('onclick') || '';
      return handler.includes(`'${panelId}'`);
    });
  }

  function applyPageFilter() {
    const query = input.value.trim().toLowerCase();
    clearBtn.hidden = query.length === 0;

    // Remove previous empty notices & tab badges
    document.querySelectorAll('.page-search-empty').forEach((el) => el.remove());
    document.querySelectorAll('.tab-match-badge').forEach((el) => el.remove());

    let totalMatchesAcrossTabs = 0;
    const panelMatchMap = new Map();

    panels.forEach((panel) => {
      const sections = Array.from(panel.querySelectorAll('.sec'));
      if (sections.length === 0) return;

      let panelMatches = 0;
      sections.forEach((sec) => {
        if (query === '') {
          sec.classList.remove('search-hidden');
          panelMatches += 1;
        } else {
          const matched = sec.textContent.toLowerCase().includes(query);
          sec.classList.toggle('search-hidden', !matched);
          if (matched) panelMatches += 1;
        }
      });

      panelMatchMap.set(panel, panelMatches);
      if (query !== '') {
        totalMatchesAcrossTabs += panelMatches;
        const tabBtn = getTabForPanel(panel.id);
        if (tabBtn && panelMatches > 0) {
          const badge = document.createElement('span');
          badge.className = 'tab-match-badge';
          badge.textContent = String(panelMatches);
          tabBtn.appendChild(badge);
        }
      }
    });

    if (query !== '') {
      panels.forEach((panel) => {
        if (panelMatchMap.get(panel) === 0) {
          const notice = document.createElement('div');
          notice.className = 'page-search-empty';
          notice.textContent =
            totalMatchesAcrossTabs > 0
              ? 'No matches in this tab — check the tabs with green match badges above.'
              : `No matching topics found for "${input.value.trim()}".`;
          panel.prepend(notice);
        }
      });
    }
  }

  input.addEventListener('input', applyPageFilter);

  clearBtn.addEventListener('click', () => {
    input.value = '';
    applyPageFilter();
    input.focus();
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      input.focus();
    } else if (e.key === 'Escape' && document.activeElement === input) {
      if (input.value) {
        input.value = '';
        applyPageFilter();
      } else {
        input.blur();
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHomeSearch();
  initNotePageSearch();
});
