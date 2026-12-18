/**
 * CSE 4181 — Interactive MCQ Quiz & Flashcards
 */
(function () {
  const QUIZ_BEST_KEY = 'mad-notes-quiz-best';

  const MCQ_BANK = [
    // Git (5)
    {
      id: 'git-1',
      topic: 'git',
      topicLabel: 'Git',
      q: 'What is the correct 4-stage order of the standard Git workflow?',
      options: [
        'Working Directory → Staging Area → Local Repository → Remote Repository',
        'Staging Area → Working Directory → Remote Repository → Local Repository',
        'Working Directory → Local Repository → Staging Area → Remote Repository',
        'Remote Repository → Local Repository → Staging Area → Working Directory',
      ],
      answer: 0,
      explain: 'Changes flow from Working Directory (git add) → Staging Area (git commit) → Local Repo (git push) → Remote Repo.',
    },
    {
      id: 'git-2',
      topic: 'git',
      topicLabel: 'Git',
      q: 'Which statement accurately describes the difference between Git and GitHub?',
      options: [
        'Git is a cloud website; GitHub is a local command-line tool',
        'Git is a distributed VCS installed locally; GitHub is a cloud platform that hosts Git repositories',
        'Git requires an active internet connection; GitHub works completely offline',
        'Git and GitHub are identical tools built by the same company',
      ],
      answer: 1,
      explain: 'Git is the local version control engine that works offline; GitHub is the online hosting platform for sharing repos.',
    },
    {
      id: 'git-3',
      topic: 'git',
      topicLabel: 'Git',
      q: 'Which command moves modified files from the Working Directory into the Staging Area?',
      options: ['git commit -m "msg"', 'git push origin main', 'git add .', 'git init'],
      answer: 2,
      explain: 'git add stages changes for the next commit; git commit records them into the local repository.',
    },
    {
      id: 'git-4',
      topic: 'git',
      topicLabel: 'Git',
      q: 'What does a Git commit represent?',
      options: [
        'A temporary backup deleted after pushing',
        'A permanent snapshot of the project with a unique ID, author, date, and message',
        'A remote server URL where code is deployed',
        'A merge conflict between two branches',
      ],
      answer: 1,
      explain: 'Each commit is an immutable snapshot of staged changes along with metadata (hash ID, author, timestamp, message).',
    },
    {
      id: 'git-5',
      topic: 'git',
      topicLabel: 'Git',
      q: 'Which command initializes a new local Git repository in the current folder?',
      options: ['git start', 'git create', 'git init', 'git new'],
      answer: 2,
      explain: 'git init creates the hidden .git directory and begins version tracking in the folder.',
    },

    // JavaScript & TypeScript (5)
    {
      id: 'js-1',
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      q: 'Why is TypeScript (app.ts) often preferred over plain JavaScript (app.js) for structured data like Reminder objects?',
      options: [
        'TypeScript runs directly in browsers without compilation',
        'TypeScript catches type errors at compile time and provides IDE autocomplete via interfaces',
        'TypeScript removes the need for React state',
        'JavaScript cannot store objects in arrays',
      ],
      answer: 1,
      explain: 'TypeScript enforces object shapes (e.g., interface Reminder { title: string; date: string }) at compile time before runtime bugs occur.',
    },
    {
      id: 'js-2',
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      q: 'In an Ionic/JS calculator, why do we use JavaScript instead of pure HTML?',
      options: [
        'HTML cannot display buttons on screen',
        'JavaScript enables dynamic DOM updates, calculations, and event handling without page reloads',
        'JavaScript replaces CSS for styling buttons',
        'HTML files cannot be opened in a browser without JavaScript',
      ],
      answer: 1,
      explain: 'HTML is static markup; JavaScript provides event handlers (onclick), client-side calculations, and live DOM updates.',
    },
    {
      id: 'js-3',
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      q: 'Which TypeScript access modifier restricts a class property so it can only be accessed inside that same class?',
      options: ['public', 'readonly', 'private', 'static'],
      answer: 2,
      explain: 'private members are accessible only within the declaring class; protected also allows subclasses, and public allows access anywhere.',
    },
    {
      id: 'js-4',
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      q: 'What is the purpose of Generics (e.g., function identity<T>(val: T): T) in TypeScript?',
      options: [
        'To disable type checking completely like any',
        'To write reusable functions/classes that preserve type safety across different data types',
        'To convert TypeScript directly into Python',
        'To automatically generate HTML elements',
      ],
      answer: 1,
      explain: 'Generics let you parameterize types (<T>) so components and functions stay reusable without losing compile-time type safety.',
    },
    {
      id: 'js-5',
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      q: 'Why should user registration (email + password) use HTTP POST instead of GET?',
      options: [
        'GET cannot send any data to a server',
        'GET exposes credentials in the URL, browser history, and server logs, while POST sends them in the request body',
        'POST is automatically encrypted without HTTPS',
        'GET only works with NestJS and not React Native',
      ],
      answer: 1,
      explain: 'POST sends payloads in the request body, is not cached/logged in URLs, and semantically represents creating a new resource.',
    },

    // React Native (5)
    {
      id: 'rn-1',
      topic: 'react-native',
      topicLabel: 'React Native',
      q: 'What tool converts JSX syntax into plain React.createElement() JavaScript calls?',
      options: ['TypeScript CLI', 'Babel', 'MySQL', 'Express'],
      answer: 1,
      explain: 'Browsers and JS engines cannot execute JSX directly; Babel transpiles JSX tags into React.createElement(...) calls.',
    },
    {
      id: 'rn-2',
      topic: 'react-native',
      topicLabel: 'React Native',
      q: 'How do Props differ from State in React / React Native?',
      options: [
        'Props are mutable inside the child; State is read-only',
        'Props are passed from parent to child (read-only); State is managed and updated inside the component',
        'State can only hold strings; Props can hold any type',
        'Props never trigger re-renders when changed',
      ],
      answer: 1,
      explain: 'Props flow one-way from parent to child and are read-only; State belongs to the component and updates via useState setter.',
    },
    {
      id: 'rn-3',
      topic: 'react-native',
      topicLabel: 'React Native',
      q: 'What is the naming rule for a Custom Hook in React / React Native?',
      options: [
        'It must end with the word Hook',
        'It must be written as an ES6 class',
        'Its name must start with "use" (e.g., useMarketplace) and it can call other hooks inside',
        'It must be placed inside index.html',
      ],
      answer: 2,
      explain: 'React identifies custom hooks by the "use" prefix so it can enforce the Rules of Hooks.',
    },
    {
      id: 'rn-4',
      topic: 'react-native',
      topicLabel: 'React Native',
      q: 'When deleting an item from a reminderList state array in React Native, why do we use reminderList.filter(...)?',
      options: [
        'Because filter() mutates the existing array in place',
        'Because filter() returns a NEW array reference, which lets setReminderList() trigger a UI re-render',
        'Because splice() does not exist in JavaScript',
        'Because FlatList only accepts arrays created by filter()',
      ],
      answer: 1,
      explain: 'React detects state updates by reference equality; filter() returns a fresh array without the deleted item.',
    },
    {
      id: 'rn-5',
      topic: 'react-native',
      topicLabel: 'React Native',
      q: 'What happens when useEffect is given an empty dependency array []?',
      options: [
        'It runs after every single render',
        'It never runs at all',
        'It runs once when the component mounts (like componentDidMount)',
        'It throws a runtime syntax error',
      ],
      answer: 2,
      explain: 'An empty dependency array [] tells React to run the effect only once on initial mount (and cleanup on unmount).',
    },

    // NestJS (5)
    {
      id: 'nest-1',
      topic: 'nestjs',
      topicLabel: 'NestJS',
      q: 'Which NestJS CLI command generates a controller, service, module, and DTOs for an entity in one step?',
      options: [
        'nest new users',
        'nest g resource users',
        'nest init users',
        'npm start users',
      ],
      answer: 1,
      explain: 'nest g resource <name> scaffolds the full CRUD boilerplate (controller, service, module, create/update DTOs).',
    },
    {
      id: 'nest-2',
      topic: 'nestjs',
      topicLabel: 'NestJS',
      q: 'Which decorator extracts a route parameter like :location from @Get(\':location\') in a NestJS controller?',
      options: ['@Body()', '@Query()', '@Param(\'location\')', '@Injectable()'],
      answer: 2,
      explain: '@Param() reads URL route parameters, @Query() reads ?key=val query strings, and @Body() reads JSON request bodies.',
    },
    {
      id: 'nest-3',
      topic: 'nestjs',
      topicLabel: 'NestJS',
      q: 'What is the primary responsibility of a Guard in NestJS?',
      options: [
        'Transforming and validating request payloads',
        'Determining whether a request is authorized/allowed to reach a route handler (returns boolean)',
        'Querying the MySQL database directly',
        'Formatting JSON responses into HTML',
      ],
      answer: 1,
      explain: 'Guards implement CanActivate and handle authentication/authorization; Pipes handle transformation and validation.',
    },
    {
      id: 'nest-4',
      topic: 'nestjs',
      topicLabel: 'NestJS',
      q: 'What does the @Injectable() decorator do on a NestJS Service class?',
      options: [
        'Exposes the service directly as an HTTP endpoint',
        'Marks the class as a provider that NestJS Dependency Injection can instantiate and inject into controllers',
        'Encrypts all methods inside the class',
        'Converts synchronous methods into cron jobs',
      ],
      answer: 1,
      explain: '@Injectable() registers a class with the NestJS IoC container so it can be injected via constructor DI.',
    },
    {
      id: 'nest-5',
      topic: 'nestjs',
      topicLabel: 'NestJS',
      q: 'In an e-commerce app with a loyalty program, where should the external paymentgateway.com API be called?',
      options: [
        'Directly from the React Native frontend',
        'From the NestJS backend only, to protect API keys and keep loyalty business logic secure',
        'Inside calculator.html',
        'Inside a React Fragment',
      ],
      answer: 1,
      explain: 'Calling payment APIs from the backend keeps secret API keys safe and prevents clients from tampering with loyalty calculations.',
    },
  ];

  const FLASHCARDS = [
    {
      topic: 'git',
      topicLabel: 'Git',
      front: 'Define Git (exam-ready one-liner).',
      back: 'Git is a distributed Version Control System (VCS) that tracks changes in source code over time and helps developers collaborate without overwriting each other\'s work.',
    },
    {
      topic: 'git',
      topicLabel: 'Git',
      front: 'What are the 4 stages of the Git workflow?',
      back: 'Working Directory → (git add) → Staging Area → (git commit) → Local Repository → (git push) → Remote Repository (GitHub).',
    },
    {
      topic: 'git',
      topicLabel: 'Git',
      front: 'Git vs GitHub — quick memory rule?',
      back: 'Git = Engine (local CLI tool, works offline, tracks versions). GitHub = Garage (cloud web platform that hosts and shares Git repositories online).',
    },
    {
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      front: 'app.js vs app.ts — key difference & exam preference?',
      back: 'app.js has no static types (errors caught at runtime). app.ts (TypeScript) adds type annotations & interfaces, catches bugs at compile time, and gives IDE autocomplete — preferred for structured apps.',
    },
    {
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      front: 'Compare HTTP POST, GET, PUT, and PATCH for user registration.',
      back: 'POST = correct (creates new user, body hidden). GET = insecure (password exposed in URL/logs). PUT = replaces existing resource (wrong semantic). PATCH = partial update (wrong for creation).',
    },
    {
      topic: 'js-ts',
      topicLabel: 'JS & TS',
      front: 'What are TypeScript access modifiers?',
      back: 'public (accessible everywhere, default), private (accessible only inside the declaring class), protected (class + subclasses), and readonly (cannot be reassigned after initialization).',
    },
    {
      topic: 'react-native',
      topicLabel: 'React Native',
      front: 'How does the Virtual DOM improve performance?',
      back: 'React keeps a lightweight JS copy of the DOM in memory. On state change, it diffs old vs new Virtual DOM (Reconciliation) and updates only the changed nodes in the real DOM.',
    },
    {
      topic: 'react-native',
      topicLabel: 'React Native',
      front: 'What is JSX and how does it run in JavaScript?',
      back: 'JSX is a syntax extension that lets you write HTML-like UI inside JS. Babel transpiles every JSX tag into React.createElement(tag, props, children) calls.',
    },
    {
      topic: 'react-native',
      topicLabel: 'React Native',
      front: 'Props vs State in React / React Native?',
      back: 'Props: passed from parent to child, read-only inside child. State: owned and managed inside the component, mutable via useState setter, triggers re-render on update.',
    },
    {
      topic: 'react-native',
      topicLabel: 'React Native',
      front: 'What are React Fragments (<>...</>) used for?',
      back: 'Grouping multiple sibling elements returned from a component without adding an extra wrapper DOM/View node — especially useful in lists and tables.',
    },
    {
      topic: 'react-native',
      topicLabel: 'React Native',
      front: 'useEffect vs useLayoutEffect?',
      back: 'useEffect runs asynchronously after the screen paints (use for API calls, subscriptions). useLayoutEffect runs synchronously before paint (use only for measuring/adjusting layout to prevent flicker).',
    },
    {
      topic: 'react-native',
      topicLabel: 'React Native',
      front: 'What are the two Rules of Hooks?',
      back: '1) Only call hooks at the top level (never inside if, loops, or nested functions). 2) Only call hooks inside React function components or custom hooks (whose name starts with "use").',
    },
    {
      topic: 'nestjs',
      topicLabel: 'NestJS',
      front: 'What are the 3 core building blocks of a NestJS app?',
      back: 'Module (@Module groups features), Controller (@Controller handles HTTP routes & requests), and Service (@Injectable holds business logic & database calls).',
    },
    {
      topic: 'nestjs',
      topicLabel: 'NestJS',
      front: 'What is the difference between Pipes and Guards in NestJS?',
      back: 'Guards decide IF a request is allowed (authentication/authorization, returns boolean). Pipes validate or transform incoming request data (e.g., ParseIntPipe, ValidationPipe).',
    },
    {
      topic: 'nestjs',
      topicLabel: 'NestJS',
      front: '@Injectable() vs @Inject() in NestJS DI?',
      back: '@Injectable() marks a class so NestJS can manage and inject it. @Inject(TOKEN) is used in a constructor parameter to inject a custom/non-class provider by token.',
    },
    {
      topic: 'nestjs',
      topicLabel: 'NestJS',
      front: 'Why use async/await in NestJS route handlers?',
      back: 'Database queries and external HTTP calls are asynchronous. Marking handlers async and awaiting promises keeps Node.js non-blocking while letting NestJS automatically resolve and send the response.',
    },
  ];

  // State
  let currentMode = 'mcq';
  let currentTopic = 'all';

  // MCQ state
  let mcqList = [];
  let mcqIndex = 0;
  let mcqScore = 0;
  let mcqAnswered = false;
  let mcqMissed = [];

  // Flashcard state
  let fcList = [];
  let fcIndex = 0;
  let fcMastered = new Set();

  // DOM elements
  const bestScoreChip = document.getElementById('bestScoreChip');
  const modeBtns = Array.from(document.querySelectorAll('.quiz-mode-btn'));
  const topicPills = Array.from(document.querySelectorAll('#quizTopicPills .filter-pill'));

  const mcqSection = document.getElementById('mcqMode');
  const mcqCounter = document.getElementById('mcqCounter');
  const mcqScoreLive = document.getElementById('mcqScoreLive');
  const mcqProgressFill = document.getElementById('mcqProgressFill');
  const mcqCard = document.getElementById('mcqCard');
  const mcqTopicTag = document.getElementById('mcqTopicTag');
  const mcqQuestion = document.getElementById('mcqQuestion');
  const mcqOptions = document.getElementById('mcqOptions');
  const mcqExplanation = document.getElementById('mcqExplanation');
  const mcqRestartBtn = document.getElementById('mcqRestartBtn');
  const mcqNextBtn = document.getElementById('mcqNextBtn');

  const mcqSummary = document.getElementById('mcqSummary');
  const summaryPct = document.getElementById('summaryPct');
  const summaryFraction = document.getElementById('summaryFraction');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDesc = document.getElementById('summaryDesc');
  const retryAllBtn = document.getElementById('retryAllBtn');
  const retryWrongBtn = document.getElementById('retryWrongBtn');
  const summaryReview = document.getElementById('summaryReview');
  const summaryReviewList = document.getElementById('summaryReviewList');

  const fcSection = document.getElementById('flashcardsMode');
  const fcCounter = document.getElementById('fcCounter');
  const fcKnownCount = document.getElementById('fcKnownCount');
  const fcProgressFill = document.getElementById('fcProgressFill');
  const flashcardBtn = document.getElementById('flashcardBtn');
  const fcTopicTag = document.getElementById('fcTopicTag');
  const fcTopicTagBack = document.getElementById('fcTopicTagBack');
  const fcFrontText = document.getElementById('fcFrontText');
  const fcBackText = document.getElementById('fcBackText');
  const fcPrevBtn = document.getElementById('fcPrevBtn');
  const fcNextBtn = document.getElementById('fcNextBtn');
  const fcKnowBtn = document.getElementById('fcKnowBtn');
  const fcShuffleBtn = document.getElementById('fcShuffleBtn');

  if (!mcqSection || !fcSection) return;

  function loadBestScore() {
    try {
      const val = Number(localStorage.getItem(QUIZ_BEST_KEY));
      return Number.isFinite(val) && val >= 0 ? val : null;
    } catch (_) {
      return null;
    }
  }

  function saveBestScore(pct) {
    const prev = loadBestScore();
    if (prev === null || pct > prev) {
      try {
        localStorage.setItem(QUIZ_BEST_KEY, String(pct));
      } catch (_) {
        // Ignore storage errors
      }
    }
    renderBestScore();
  }

  function renderBestScore() {
    const best = loadBestScore();
    bestScoreChip.textContent = best !== null ? `Best score: ${best}%` : 'Best score: —';
  }

  function filterByTopic(items) {
    if (currentTopic === 'all') return items.slice();
    return items.filter((item) => item.topic === currentTopic);
  }

  /* ── MCQ Logic ──────────────────────────────────────────────── */
  function startMcq(customList) {
    mcqList = customList && customList.length > 0 ? customList.slice() : filterByTopic(MCQ_BANK);
    mcqIndex = 0;
    mcqScore = 0;
    mcqAnswered = false;
    mcqMissed = [];
    mcqSummary.hidden = true;
    mcqCard.hidden = false;
    renderMcq();
  }

  function renderMcq() {
    const item = mcqList[mcqIndex];
    if (!item) return;

    mcqAnswered = false;
    mcqCounter.textContent = `Question ${mcqIndex + 1} of ${mcqList.length}`;
    mcqScoreLive.textContent = `Score: ${mcqScore}`;
    const pct = Math.round((mcqIndex / mcqList.length) * 100);
    mcqProgressFill.style.width = `${pct}%`;
    mcqProgressFill.classList.remove('complete');

    mcqTopicTag.textContent = item.topicLabel;
    mcqQuestion.textContent = item.q;
    mcqExplanation.hidden = true;
    mcqExplanation.textContent = '';
    mcqNextBtn.disabled = true;
    mcqNextBtn.textContent = mcqIndex === mcqList.length - 1 ? 'Finish Quiz ✓' : 'Next Question →';

    mcqOptions.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    item.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.innerHTML = `<span class="option-key">${letters[idx]}</span><span></span>`;
      btn.querySelector('span:last-child').textContent = optText;
      btn.addEventListener('click', () => handleMcqAnswer(idx, btn));
      mcqOptions.appendChild(btn);
    });
  }

  function handleMcqAnswer(selectedIdx, clickedBtn) {
    if (mcqAnswered) return;
    mcqAnswered = true;

    const item = mcqList[mcqIndex];
    const allBtns = Array.from(mcqOptions.querySelectorAll('.quiz-option'));
    allBtns.forEach((b) => {
      b.disabled = true;
    });

    if (selectedIdx === item.answer) {
      mcqScore += 1;
      clickedBtn.classList.add('correct');
    } else {
      clickedBtn.classList.add('wrong');
      if (allBtns[item.answer]) {
        allBtns[item.answer].classList.add('correct');
      }
      mcqMissed.push({ item, selectedText: item.options[selectedIdx] });
    }

    mcqScoreLive.textContent = `Score: ${mcqScore}`;
    mcqExplanation.textContent = `💡 ${item.explain}`;
    mcqExplanation.hidden = false;
    mcqNextBtn.disabled = false;
  }

  function showMcqSummary() {
    mcqCard.hidden = true;
    mcqSummary.hidden = false;
    mcqProgressFill.style.width = '100%';
    mcqProgressFill.classList.add('complete');

    const pct = mcqList.length > 0 ? Math.round((mcqScore / mcqList.length) * 100) : 0;
    summaryPct.textContent = `${pct}%`;
    summaryFraction.textContent = `${mcqScore} / ${mcqList.length} correct`;

    if (pct >= 85) {
      summaryTitle.textContent = 'Exam Ready!';
      summaryDesc.textContent = 'Strong grasp across the covered topics. Keep revising the cheatsheets.';
    } else if (pct >= 60) {
      summaryTitle.textContent = 'Good Progress!';
      summaryDesc.textContent = 'Review the missed questions below and try another round.';
    } else {
      summaryTitle.textContent = 'Needs More Revision';
      summaryDesc.textContent = 'Check the study notes and flashcards, then retake the quiz.';
    }

    // Save best score when taking full/topic quiz
    saveBestScore(pct);

    retryWrongBtn.hidden = mcqMissed.length === 0;
    summaryReview.hidden = mcqMissed.length === 0;
    summaryReviewList.innerHTML = '';

    mcqMissed.forEach(({ item, selectedText }) => {
      const div = document.createElement('div');
      div.className = 'review-item';

      const qEl = document.createElement('div');
      qEl.className = 'review-q';
      qEl.textContent = item.q;

      const wrongEl = document.createElement('div');
      wrongEl.className = 'review-ans-wrong';
      wrongEl.textContent = `Your answer: ${selectedText}`;

      const rightEl = document.createElement('div');
      rightEl.className = 'review-ans-correct';
      rightEl.textContent = `Correct: ${item.options[item.answer]}`;

      div.appendChild(qEl);
      div.appendChild(wrongEl);
      div.appendChild(rightEl);
      summaryReviewList.appendChild(div);
    });
  }

  mcqNextBtn.addEventListener('click', () => {
    if (mcqIndex < mcqList.length - 1) {
      mcqIndex += 1;
      renderMcq();
    } else {
      showMcqSummary();
    }
  });

  mcqRestartBtn.addEventListener('click', () => startMcq());
  retryAllBtn.addEventListener('click', () => startMcq());
  retryWrongBtn.addEventListener('click', () => {
    const missedItems = mcqMissed.map((m) => m.item);
    startMcq(missedItems);
  });

  /* ── Flashcards Logic ───────────────────────────────────────── */
  function startFlashcards() {
    fcList = filterByTopic(FLASHCARDS);
    fcIndex = 0;
    fcMastered = new Set();
    renderFlashcard();
  }

  function renderFlashcard() {
    const card = fcList[fcIndex];
    if (!card) return;

    flashcardBtn.classList.remove('flipped');
    fcCounter.textContent = `Card ${fcIndex + 1} of ${fcList.length}`;
    fcKnownCount.textContent = `Mastered: ${fcMastered.size}/${fcList.length}`;

    const pct = fcList.length > 0 ? Math.round((fcMastered.size / fcList.length) * 100) : 0;
    fcProgressFill.style.width = `${pct}%`;
    fcProgressFill.classList.toggle('complete', fcMastered.size === fcList.length && fcList.length > 0);

    fcTopicTag.textContent = card.topicLabel;
    fcTopicTagBack.textContent = card.topicLabel;
    fcFrontText.textContent = card.front;
    fcBackText.textContent = card.back;

    const isKnown = fcMastered.has(card.front);
    fcKnowBtn.classList.toggle('active', isKnown);
    fcKnowBtn.textContent = isKnown ? '✓ Mastered' : '✓ Got it';
  }

  flashcardBtn.addEventListener('click', () => {
    flashcardBtn.classList.toggle('flipped');
  });

  fcPrevBtn.addEventListener('click', () => {
    fcIndex = (fcIndex - 1 + fcList.length) % fcList.length;
    renderFlashcard();
  });

  fcNextBtn.addEventListener('click', () => {
    fcIndex = (fcIndex + 1) % fcList.length;
    renderFlashcard();
  });

  fcKnowBtn.addEventListener('click', () => {
    const card = fcList[fcIndex];
    if (!card) return;
    if (fcMastered.has(card.front)) {
      fcMastered.delete(card.front);
    } else {
      fcMastered.add(card.front);
    }
    renderFlashcard();
  });

  fcShuffleBtn.addEventListener('click', () => {
    for (let i = fcList.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [fcList[i], fcList[j]] = [fcList[j], fcList[i]];
    }
    fcIndex = 0;
    renderFlashcard();
  });

  // Keyboard shortcuts for Flashcards (Space to flip, Left/Right to navigate)
  document.addEventListener('keydown', (e) => {
    if (currentMode !== 'flashcards') return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.code === 'Space') {
      e.preventDefault();
      flashcardBtn.classList.toggle('flipped');
    } else if (e.key === 'ArrowRight') {
      fcNextBtn.click();
    } else if (e.key === 'ArrowLeft') {
      fcPrevBtn.click();
    }
  });

  /* ── Mode & Topic Switchers ─────────────────────────────────── */
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMode = btn.dataset.mode || 'mcq';
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      mcqSection.hidden = currentMode !== 'mcq';
      fcSection.hidden = currentMode !== 'flashcards';
    });
  });

  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      currentTopic = pill.dataset.topic || 'all';
      topicPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      startMcq();
      startFlashcards();
    });
  });

  // Init
  renderBestScore();
  startMcq();
  startFlashcards();
})();
