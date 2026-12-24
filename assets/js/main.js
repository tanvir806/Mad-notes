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

  // Build topbar wrapper with Back to Home + Right-side actions (In-page Search & Theme Toggle)
  const topbar = document.createElement('div');
  topbar.className = 'note-topbar';
  homeLink.parentNode.insertBefore(topbar, homeLink);
  topbar.appendChild(homeLink);

  const actions = document.createElement('div');
  actions.className = 'topbar-actions';
  topbar.appendChild(actions);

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
  actions.appendChild(searchBox);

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

/**
 * Escape HTML special characters before injecting highlighted markup.
 *
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Detect a readable language label from raw code text.
 *
 * @param {string} code
 * @returns {string}
 */
function detectCodeLanguage(code) {
  const trimmed = code.trim();
  if (/[↓↑├└─┌┐]/.test(trimmed)) return 'Diagram';
  if (/^(git|npm|npx|nest|cd|mkdir|curl)\s/m.test(trimmed)) return 'Terminal';
  if (/@(Controller|Injectable|Module|Get|Post|Put|Patch|Delete|Param|Body|Query|UseGuards|UsePipes)\b|\b(interface|enum|readonly)\b|:\s*(string|number|boolean|void)\b/.test(trimmed)) {
    return 'TypeScript';
  }
  if (/<(View|Text|FlatList|TouchableOpacity|TextInput|Image|ScrollView|React\.Fragment|UserCard|NewsCard)\b|\b(useState|useEffect|useLayoutEffect|React\.createElement)\b/.test(trimmed)) {
    return 'JSX / React';
  }
  if (/<(button|div|html|head|body|script|input|form|h1|p|a|table)\b/i.test(trimmed)) return 'HTML';
  if (/\b(SELECT|INSERT INTO|CREATE TABLE|UPDATE|DELETE FROM)\b/i.test(trimmed)) return 'SQL';
  if (/\b(const|let|var|function|return|async|await|fetch|console\.log)\b|=>/.test(trimmed)) return 'JavaScript';
  return 'Code';
}

/**
 * Lightweight single-pass syntax highlighter for JS/TS/JSX/Terminal snippets.
 * Safely escapes HTML so JSX/markup tags are never corrupted.
 *
 * @param {string} code
 * @param {string} lang
 * @returns {string}
 */
function highlightCode(code, lang) {
  if (lang === 'Diagram' || lang === 'HTML' || lang === 'Code') {
    return escapeHtml(code);
  }

  if (lang === 'Terminal') {
    return code
      .split('\n')
      .map((line) => {
        const hashIdx = line.indexOf('#');
        if (hashIdx !== -1 && (hashIdx === 0 || /\s/.test(line[hashIdx - 1]))) {
          const cmd = escapeHtml(line.slice(0, hashIdx));
          const comment = escapeHtml(line.slice(hashIdx));
          return `${cmd}<span class="tok-comment">${comment}</span>`;
        }
        return escapeHtml(line);
      })
      .join('\n');
  }

  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(@[A-Za-z_]\w*)|\b(import|export|from|default|const|let|var|function|return|async|await|class|extends|implements|interface|enum|type|new|if|else|for|while|try|catch|throw|public|private|protected|readonly|this|true|false|null|undefined)\b|\b(\d+(?:\.\d+)?)\b/g;

  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, match.index));
    }

    const [full, comment, str, decorator, keyword, num] = match;
    const escaped = escapeHtml(full);

    if (comment) {
      result += `<span class="tok-comment">${escaped}</span>`;
    } else if (str) {
      result += `<span class="tok-string">${escaped}</span>`;
    } else if (decorator) {
      result += `<span class="tok-decorator">${escaped}</span>`;
    } else if (keyword) {
      result += `<span class="tok-keyword">${escaped}</span>`;
    } else if (num) {
      result += `<span class="tok-number">${escaped}</span>`;
    } else {
      result += escaped;
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }

  return result;
}

/**
 * Copy text to clipboard with fallback for local file:// URLs.
 *
 * @param {string} text
 * @returns {Promise<boolean>}
 */
async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Fall back to execCommand below
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (_) {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

/**
 * Enhance all <pre><code> blocks with a language header bar,
 * one-click Copy button, and lightweight syntax highlighting.
 */
function initCodeBlocks() {
  const preBlocks = Array.from(document.querySelectorAll('pre'));
  if (preBlocks.length === 0) return;

  const copyIconSvg =
    '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"></path><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>';
  const checkIconSvg =
    '<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"></path></svg>';

  preBlocks.forEach((pre) => {
    const codeEl = pre.querySelector('code');
    if (!codeEl || pre.closest('.code-block')) return;

    const rawCode = codeEl.textContent || '';
    const lang = detectCodeLanguage(rawCode);

    // Apply lightweight syntax highlighting
    codeEl.innerHTML = highlightCode(rawCode, lang);

    // Build wrapper & toolbar
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';

    const toolbar = document.createElement('div');
    toolbar.className = 'code-toolbar';

    const langLabel = document.createElement('span');
    langLabel.className = 'code-lang';
    langLabel.textContent = lang;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-btn';
    copyBtn.setAttribute('aria-label', 'Copy code to clipboard');
    copyBtn.innerHTML = `${copyIconSvg}<span>Copy</span>`;

    let resetTimer = null;
    copyBtn.addEventListener('click', async () => {
      const success = await copyToClipboard(rawCode);
      if (!success) return;

      copyBtn.classList.add('copied');
      copyBtn.innerHTML = `${checkIconSvg}<span>Copied!</span>`;

      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyBtn.innerHTML = `${copyIconSvg}<span>Copy</span>`;
      }, 1800);
    });

    toolbar.appendChild(langLabel);
    toolbar.appendChild(copyBtn);

    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(toolbar);
    wrapper.appendChild(pre);
  });
}

const THEME_STORAGE_KEY = 'mad-notes-theme';

/**
 * Resolve the user's preferred theme from localStorage or system preference.
 *
 * @returns {'dark' | 'light'}
 */
function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (_) {
    // Ignore storage errors in restricted contexts
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark';
}

/**
 * Apply theme to the document root and persist selection.
 *
 * @param {'dark' | 'light'} theme
 * @param {boolean} [persist=false]
 */
function applyTheme(theme, persist = false) {
  document.documentElement.setAttribute('data-theme', theme);
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage errors
    }
  }
}

// Apply saved theme immediately on script load
applyTheme(getSavedTheme());

/**
 * Inject a persistent Light / Dark theme toggle button on both Home and Note pages.
 */
function initThemeToggle() {
  const sunSvg =
    '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-1.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm5.657-8.157a.75.75 0 0 1 0 1.061l-1.061 1.06a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734l1.06-1.06a.75.75 0 0 1 1.06 0Zm-9.193 9.193a.75.75 0 0 1 0 1.06l-1.06 1.061a.75.75 0 1 1-1.061-1.06l1.06-1.061a.75.75 0 0 1 1.061 0ZM8 0a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V.75A.75.75 0 0 1 8 0ZM3 8a.75.75 0 0 1-.75.75H.75a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 3 8Zm13 0a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 16 8Zm-8 5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 13Zm3.536-1.464a.75.75 0 0 1 1.06 0l1.061 1.06a.75.75 0 0 1-1.06 1.061l-1.061-1.06a.75.75 0 0 1 0-1.061ZM2.343 2.343a.75.75 0 0 1 1.061 0l1.06 1.061a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018l-1.06-1.06a.75.75 0 0 1 0-1.06Z"></path></svg>';
  const moonSvg =
    '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M9.598 1.591a.749.749 0 0 1 .785-.175 7.001 7.001 0 1 1-8.967 8.967.75.75 0 0 1 .961-.96 5.5 5.5 0 0 0 7.046-7.046.75.75 0 0 1 .175-.786Zm1.616 1.945a7 7 0 0 1-7.678 7.678 5.499 5.499 0 1 0 7.678-7.678Z"></path></svg>';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'theme-toggle';

  function renderButtonState(theme) {
    const isLight = theme === 'light';
    btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    btn.setAttribute('aria-pressed', String(isLight));
    btn.innerHTML = isLight
      ? `${moonSvg}<span class="theme-label">Dark</span>`
      : `${sunSvg}<span class="theme-label">Light</span>`;
  }

  renderButtonState(document.documentElement.getAttribute('data-theme') || 'dark');

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next, true);
    renderButtonState(next);
  });

  // Mount in note page topbar or home page header
  const topbarActions = document.querySelector('.topbar-actions');
  if (topbarActions) {
    topbarActions.appendChild(btn);
    return;
  }

  const header = document.querySelector('.home-page .header');
  if (header) {
    const row = document.createElement('div');
    row.className = 'header-row';
    const textWrap = document.createElement('div');
    while (header.firstChild) {
      textWrap.appendChild(header.firstChild);
    }
    row.appendChild(textWrap);
    row.appendChild(btn);
    header.appendChild(row);
  }
}

/**
 * Wrap tables in horizontally scrollable containers for mobile screens.
 */
function initResponsiveTables() {
  document.querySelectorAll('table').forEach((table) => {
    if (table.closest('.table-wrap')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'table-wrap';
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });
}

const PROGRESS_STORAGE_KEY = 'mad-notes-progress';

// Number of revisable tabs per note page
const PAGE_TOTALS = {
  'git_js_ts_notes.html': 4,
  'cse4181_exam_notes.html': 4,
  'react_native_qna_notes.html': 8,
  'nestjs_notes.html': 9,
  'full_exam_solutions.html': 3,
};

function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || '{}');
    return data && typeof data === 'object' ? data : {};
  } catch (_) {
    return {};
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(data));
  } catch (_) {
    // Ignore storage errors
  }
}

function getPageKey() {
  const name = decodeURIComponent(location.pathname.split('/').pop() || '');
  return name || 'index.html';
}

function updateFill(fill, done, total) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  fill.style.width = `${pct}%`;
  fill.classList.toggle('complete', total > 0 && done >= total);
}

/**
 * Home page: overall progress panel + per-card progress bars.
 */
function initHomeProgress() {
  const header = document.querySelector('.home-page .header');
  const cards = Array.from(document.querySelectorAll('.home-page .card'));
  if (!header || cards.length === 0) return;

  const overall = document.createElement('div');
  overall.className = 'overall-progress';
  overall.innerHTML = `
    <div class="overall-progress-top">
      <span><strong id="overallPct">0%</strong> revised · <span id="overallCount">0 of 0 topics</span></span>
      <button type="button" class="progress-reset" id="progressReset">Reset progress</button>
    </div>
    <div class="progress-track"><div class="progress-fill" id="overallFill"></div></div>
  `;
  header.insertAdjacentElement('afterend', overall);

  const cardBars = cards.map((card) => {
    const page = (card.getAttribute('href') || '').split('/').pop();
    const total = PAGE_TOTALS[page] || 0;
    const isQuiz = page === 'quiz.html';
    const box = document.createElement('div');
    box.className = 'card-progress';
    box.innerHTML = '<div class="progress-track"><div class="progress-fill"></div></div><span class="card-progress-label"></span>';
    card.appendChild(box);
    return { page, total, isQuiz, fill: box.querySelector('.progress-fill'), label: box.querySelector('.card-progress-label') };
  });

  function render() {
    const data = loadProgress();
    let done = 0;
    let total = 0;
    cardBars.forEach((c) => {
      if (c.isQuiz) {
        let best = null;
        try {
          const raw = localStorage.getItem('mad-notes-quiz-best');
          if (raw !== null && Number.isFinite(Number(raw))) best = Number(raw);
        } catch (_) {
          // Ignore storage errors
        }
        updateFill(c.fill, best !== null ? best : 0, 100);
        c.label.setAttribute('data-label', best !== null ? `Best quiz score: ${best}%` : 'Not attempted yet');
        return;
      }
      const d = Math.min((data[c.page] || []).length, c.total);
      done += d;
      total += c.total;
      updateFill(c.fill, d, c.total);
      c.label.setAttribute('data-label', `${d}/${c.total} tabs revised`);
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById('overallPct').textContent = `${pct}%`;
    document.getElementById('overallCount').textContent = `${done} of ${total} topics`;
    updateFill(document.getElementById('overallFill'), done, total);
  }

  document.getElementById('progressReset').addEventListener('click', () => {
    if (window.confirm('Reset all study progress?')) {
      saveProgress({});
      render();
    }
  });

  window.addEventListener('pageshow', render);
  window.addEventListener('storage', render);
  render();
}

/**
 * Note pages: "Mark as revised" button per tab, tab checkmarks, progress strip.
 */
function initNoteProgress() {
  const tabsContainer = document.querySelector('.tabs');
  const panels = Array.from(document.querySelectorAll('.panel'));
  if (!tabsContainer || panels.length === 0) return;

  const page = getPageKey();
  const tabFor = (id) =>
    Array.from(document.querySelectorAll('.tab')).find((t) =>
      (t.getAttribute('onclick') || '').includes(`'${id}'`)
    );

  const strip = document.createElement('div');
  strip.className = 'page-progress';
  strip.innerHTML = '<span class="page-progress-text"></span><div class="progress-track"><div class="progress-fill"></div></div>';
  tabsContainer.parentNode.insertBefore(strip, tabsContainer);
  const stripText = strip.querySelector('.page-progress-text');
  const stripFill = strip.querySelector('.progress-fill');

  const buttons = new Map();

  function isDone(id) {
    return (loadProgress()[page] || []).includes(id);
  }

  function render() {
    const done = panels.filter((p) => isDone(p.id)).length;
    stripText.textContent = `Revised ${done}/${panels.length} tabs`;
    updateFill(stripFill, done, panels.length);
    panels.forEach((p) => {
      const btn = buttons.get(p.id);
      const d = isDone(p.id);
      btn.classList.toggle('done', d);
      btn.textContent = d ? '✓ Revised — click to undo' : 'Mark as revised';
      const tab = tabFor(p.id);
      if (tab) tab.classList.toggle('revised', d);
    });
  }

  panels.forEach((panel) => {
    const bar = document.createElement('div');
    bar.className = 'revise-bar';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'revise-btn';
    btn.addEventListener('click', () => {
      const data = loadProgress();
      const set = new Set(data[page] || []);
      if (set.has(panel.id)) set.delete(panel.id);
      else set.add(panel.id);
      data[page] = Array.from(set);
      saveProgress(data);
      render();
    });
    bar.appendChild(btn);
    panel.appendChild(bar);
    buttons.set(panel.id, btn);
  });

  render();
}

/**
 * Add Print / Save as PDF button and print-only document/tab headings on note pages.
 */
function initPrintSupport() {
  const tabsContainer = document.querySelector('.tabs');
  const panels = Array.from(document.querySelectorAll('.panel'));
  if (!tabsContainer || panels.length === 0) return;

  const printSvg =
    '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M4 1.75C4 .784 4.784 0 5.75 0h4.5C11.216 0 12 .784 12 1.75V4h1.25C14.216 4 15 4.784 15 5.75v4.5A1.75 1.75 0 0 1 13.25 12H12v2.25A1.75 1.75 0 0 1 10.25 16h-4.5A1.75 1.75 0 0 1 4 14.25V12H2.75A1.75 1.75 0 0 1 1 10.25v-4.5C1 4.784 1.784 4 2.75 4H4Zm1.5 0V4h5V1.75a.25.25 0 0 0-.25-.25h-4.5a.25.25 0 0 0-.25.25ZM4 10.5v-1.75C4 7.784 4.784 7 5.75 7h4.5c.966 0 1.75.784 1.75 1.75v1.75h1.25a.25.25 0 0 0 .25-.25v-4.5a.25.25 0 0 0-.25-.25H2.75a.25.25 0 0 0-.25.25v4.5c0 .138.112.25.25.25Zm1.5-1.75v5.5c0 .138.112.25.25.25h4.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25h-4.5a.25.25 0 0 0-.25.25Z"></path></svg>';

  // Mount Print / PDF button inside .topbar-actions (right before Theme Toggle)
  const topbarActions = document.querySelector('.topbar-actions');
  if (topbarActions) {
    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'print-btn';
    printBtn.setAttribute('aria-label', 'Print or save page as PDF');
    printBtn.innerHTML = `${printSvg}<span class="print-label">Print / PDF</span>`;
    printBtn.addEventListener('click', () => window.print());

    const themeBtn = topbarActions.querySelector('.theme-toggle');
    if (themeBtn) {
      topbarActions.insertBefore(printBtn, themeBtn);
    } else {
      topbarActions.appendChild(printBtn);
    }
  }

  // Inject print-only header at top of content wrapper
  const wrap = document.querySelector('.wrap') || document.body;
  const printHeader = document.createElement('div');
  printHeader.className = 'print-header';
  printHeader.innerHTML = `
    <div class="print-header-title"></div>
    <div class="print-header-meta">UIU · CSE 4181 (Mobile Application Development) · Tanvir Ahmad (ID: 0112230702)</div>
  `;
  printHeader.querySelector('.print-header-title').textContent = document.title;
  wrap.prepend(printHeader);

  // Inject print-only section heading for tabs that do not already start with <h2>
  const tabs = Array.from(document.querySelectorAll('.tab'));
  panels.forEach((panel) => {
    if (panel.querySelector(':scope > h2')) return;
    const tab = tabs.find((t) => (t.getAttribute('onclick') || '').includes(`'${panel.id}'`));
    if (!tab) return;
    const titleEl = document.createElement('div');
    titleEl.className = 'print-panel-title';
    titleEl.textContent = tab.textContent.replace(/\s*\d+$/, '').trim();
    panel.prepend(titleEl);
  });
}

/**
 * Inject a consistent author footer on every note & practice page.
 */
function initGlobalFooter() {
  if (document.querySelector('.footer')) return;

  const footer = document.createElement('footer');
  footer.className = 'footer site-footer';
  footer.innerHTML = `
    <div>Built &amp; maintained by <strong>Tanvir Ahmad</strong> · ID: 0112230702 · UIU CSE</div>
    <div>
      <a href="mailto:tahmad223702@bscse.uiu.ac.bd">tahmad223702@bscse.uiu.ac.bd</a>
      &nbsp;·&nbsp;
      <a href="https://github.com/tanvir806" target="_blank" rel="noopener noreferrer">github.com/tanvir806</a>
      &nbsp;·&nbsp;
      <a href="https://github.com/tanvir806/Mad-notes" target="_blank" rel="noopener noreferrer">Source Repo</a>
    </div>
  `;
  document.body.appendChild(footer);
}

document.addEventListener('DOMContentLoaded', () => {
  initHomeSearch();
  initNotePageSearch();
  initThemeToggle();
  initPrintSupport();
  initCodeBlocks();
  initResponsiveTables();
  initHomeProgress();
  initNoteProgress();
  initGlobalFooter();
});
