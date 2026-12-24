# CSE 4181 — Mobile Application Development Study Notes

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![UIU CSE](https://img.shields.io/badge/UIU-CSE%204181-388bfd?style=flat-square)

A lightweight, offline-first, dark-themed study notes portal built for **CSE 4181 (Mobile Application Development)** at **United International University (UIU)**. Organized with interactive tabs, side-by-side comparisons, code snippets, exam solutions, and quick cheatsheets.

---

## Features

- **Real-time Search & Category Filtering:** Instantly filter study cards on the home page by keyword or category pills (`Git & JS/TS`, `React Native`, `NestJS`, `Exam Solutions`) with `/` keyboard shortcut support.
- **In-Page Quick Filter:** Search inside any note page to filter matching sections and view live match-count badges across tabs.
- **Enhanced Code Blocks:** Auto-detected language headers (`TypeScript`, `JSX / React`, `JavaScript`, `Terminal`, `HTML`), lightweight syntax highlighting, custom scrollbars, and one-click **Copy Code** button with `Copied!` feedback.
- **Persistent Light / Dark Theme:** Switch seamlessly between Dark and Light modes across all pages (saved automatically in `localStorage` with system preference fallback).
- **Mobile & Tablet Friendly:** Responsive grids, horizontally scrollable tab bars and comparison tables, and touch-friendly controls.
- **Study Progress Tracker:** "Mark as revised" button on every tab, ✓ marks on revised tabs, per-page progress strip, and per-card + overall progress bars on the home page (saved in `localStorage`, with a reset option).
- **Interactive Quiz & Flashcards:** 20 topic-filtered MCQ exam questions (instant explanations, score summary, missed-question review, retry-wrong mode, persistent best score) and 16 3D flip flashcards with keyboard navigation (`Space`, `←`/`→`).
- **Print / Save as PDF Mode:** Dedicated `@media print` stylesheet and topbar **Print / PDF** button that exports all tabs of a note page into a clean, light-mode, page-break-safe handout.
- **Interactive Tabbed Layout:** Sticky tab navigation with zero page reloads.
- **Offline-First & Zero Dependencies:** Pure HTML, CSS, and vanilla JavaScript — opens directly in any browser.

---

## Covered Topics & Pages

| Page | Description | Key Topics |
| :--- | :--- | :--- |
| [`index.html`](index.html) | Home dashboard with categorized note cards | Overview & quick navigation |
| [`git_js_ts_notes.html`](git_js_ts_notes.html) | Language Fundamentals (Chapters 1–3) | Git workflow, Git vs GitHub, JS DOM & Events, TypeScript types, interfaces, classes, enums, generics |
| [`cse4181_exam_notes.html`](cse4181_exam_notes.html) | Past Exam Notes (Summer 2025 Final) | Ionic/JS Calculator, NestJS Marketplace API, Custom Hooks, Props vs State, `NewsCard` |
| [`react_native_qna_notes.html`](react_native_qna_notes.html) | React Native Deep-Dive Q&A (12 Questions) | Virtual DOM, JSX & Babel, Functional vs Class components, Props, State, Fragments, Hooks |
| [`nestjs_notes.html`](nestjs_notes.html) | NestJS Backend Study Guide | CLI setup, Modules, Controllers, Services, Decorators, 9 Built-in Pipes, Guards, DI & Async |
| [`full_exam_solutions.html`](full_exam_solutions.html) | Complete Solved Exam Paper (3 × 10 Marks) | Reminder App (`FlatList`), E-Commerce Loyalty Backend (`POST /orders`), Register Screen & HTTP methods |
| [`quiz.html`](quiz.html) | Interactive Quiz & Flashcards | 20 MCQ questions & 16 flip flashcards across Git, JS/TS, React Native, and NestJS |

---

## Project Structure

```text
Mad-notes/
├── index.html                    # Landing page / study hub
├── git_js_ts_notes.html          # Ch. 1–3: Git, JavaScript, TypeScript
├── cse4181_exam_notes.html       # CSE 4181 Summer 2025 exam notes
├── react_native_qna_notes.html   # React Native 12 Q&A notes
├── nestjs_notes.html             # Full NestJS study guide
├── full_exam_solutions.html      # Full solved exam paper
├── quiz.html                     # Interactive MCQ quiz & flashcards
├── assets/
│   ├── css/
│   │   └── styles.css            # Shared design tokens & dark/light theme styles
│   └── js/
│       ├── main.js               # Tabs, search, theme toggle, code UX & progress tracker
│       └── quiz.js               # MCQ quiz & flashcards engine
├── .gitignore
└── README.md
```

---

## How to Run Locally

No build tools or dependencies required:

```bash
git clone https://github.com/tanvir806/Mad-notes.git
cd Mad-notes
```

Then simply open `index.html` in any modern web browser.

---

## Author

- **Name:** Tanvir Ahmad
- **Student ID:** `0112230702`
- **Department:** BSc in CSE, United International University (UIU)
- **Email:** [tahmad223702@bscse.uiu.ac.bd](mailto:tahmad223702@bscse.uiu.ac.bd)
- **GitHub:** [github.com/tanvir806](https://github.com/tanvir806)
