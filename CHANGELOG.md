# Changelog

All notable changes to the **IGNOU BCOMAPS Study Hub** (formerly IGNOU B.Com Learning App) will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.2.0] - 2026-12-26

### Added
- **GitHub Pages deployment**: `.github/workflows/deploy.yml` builds the app with Node 20 and publishes `dist/` to GitHub Pages on every push to `main` (also runnable manually from the Actions tab). The workflow enables Pages automatically if it is not already on.
- **`public/favicon.svg`**: branded graduation-cap favicon (the old `/favicon.svg` link was pointing to a missing file).
- **`src/utils/assetUrl.js`**: resolves public-folder PDF paths against Vite's base URL.

### Changed
- **`vite.config.js`**: production builds now use a relative base (`./`) so assets and the 35 official PDFs work when hosted at `https://<user>.github.io/<repo>/` (or any sub-folder), while `npm run dev` still serves from `/`.
- **PDF links**: `Assignments.jsx`, `PYQBank.jsx` and `App.jsx` global search now open local PDFs through `assetUrl(...)` instead of hard-coded `/downloads/...` paths.
- **`index.html`**: favicon uses a relative `./favicon.svg` path.

---

## [2.1.1] - 2026-12-26

### Changed
- **Clarified the BCOMAPS semester structure** so students can see why IGNOU books start at Semester 3:
  - `src/data/programme.js`: `PROGRAMME_STRUCTURE` now shows all six semesters — Sem 1 (25 defence credits, no IGNOU courses), Sem 2 (20 defence credits, no IGNOU courses), Sem 3 (22 IGNOU credits, in app), Sem 4 (18 IGNOU credits, in app), Sem 5 (14 IGNOU credits, later), Sem 6 (BCOC-138 + 15-credit defence Experiential Learning Project, later). `FIRST_YEAR_NOTE` updated to match IGNOU's current Agniveer brochure and BCOMAPS programme page.
  - Dashboard "How BCOMAPS works" now renders the full S1–S6 roadmap with the summary "Sem 1–2 = defence training · Sem 3–4 = first IGNOU courses".
  - Books note button renamed to "Why do books start at Sem 3?".

---

## [2.1.0] - 2026-12-26

### Changed
- **Cleaner, friendlier UI across the app** — less text, clearer hierarchy, more scannable cards.
  - **Dashboard**: focused hero ("Learn BCOMAPS, one step at a time.") with a readiness ring and a **Continue learning** button that jumps to the next unread topic; compact study-mode and course cards; All / Sem 3 / Sem 4 course filter; collapsible "How BCOMAPS works" and deadline notes; slim Exam Guide strip.
  - **Books**: compact page header, segmented semester switch, horizontally scrolling course pills (active pill auto-centers on mobile), subject strip with progress ring, collapsible "How does 'first year' work?" note, restyled course outline and a sticky Notes / Quiz / PYQs tab bar.
  - **Chapter reader**: breadcrumb meta, reading-time/quiz/PYQ chips, memory trick and example side by side, cleaner formula and flashcard sections, prev/next buttons that show the real neighbouring topic titles; removed duplicate footer action buttons.
  - **Assignments**: compact header, one-line deadline strip with expandable details, scrollable course pills with progress counts, condensed assignment summary with "Assignment details" and "How to use these answers" toggles, lighter section headers and accordion questions with a circular studied toggle.
  - **PYQ Bank**: compact header, wrapping marks pills, single-row search + filters, progressive 6-at-a-time list with "Show more", and a collapsible official paper library with a compact 2×2 paper grid per course.
  - **Exam Guide & Progress**: compact headers, restyled tabs and cards; Progress now has a readiness overview, three metric cards, course rows with inline assignment links, plus PYQ practice and study routine cards.
  - **Global**: new shared UI kit (`src/components/ui.jsx`) and CSS component classes in `src/index.css` (`ui-card`, `ui-btn`, `ui-chip`, `ui-soft`, `ui-eyebrow`, `ui-progress`, `ui-input`), soft ambient background, consistent `max-w-6xl` container aligned with the header, and a working `animate-fadeIn` animation.

### Fixed
- Active course pill on mobile now scrolls into view in Books and Assignments.
- Sticky topic tab bar uses an opaque background so text no longer ghosts behind it.
- Progress header pluralises "1 quiz attempt" correctly.

---

## [2.0.0] - 2026-12-26

### Added
- **BCOMAPS programme data (`src/data/programme.js`)**: programme metadata, `FIRST_YEAR_NOTE` (Year 1 = 60-credit defence skill component; first IGNOU assignment year = Semesters 3 & 4), full programme structure map (Sem 3–4 active, Sem 5–6 reference) and session/deadline info with warnings for the PDF-vs-online deadline discrepancy.
- **Interactive books (`src/data/books/`, `SyllabusExplorer.jsx`, `ChapterViewer.jsx`)**: complete study content for 7 first-year courses (`BCOC-131`, `BCOC-132`, `BCOC-133`, `BEVAE-181`, `BCOC-134`, `BCOC-135`, `BCOC-136`) — 28 units, 57 topics with notes, mnemonics, examples, formula blocks, flip flashcards and 114 quiz questions; font-size controls, mark-as-read, previous/next topic, topic-linked PYQs.
- **July 2026 assignments (`src/data/assignments/`, `Assignments.jsx`)**: all 82 questions (100 marks per course, 30% weightage) from the official IGNOU assignment PDFs with original student-style model answers and writing tips; per-question "Mark studied" tracking and official PDF links.
- **Solved PYQ bank (`src/data/pyqs/`, `PYQBank.jsx`)**: 43 solved questions (31 descriptive + 12 actual `BEVAE-181` MCQs) for Dec 2024, June 2025, Dec 2025 and June 2026, filters by marks/semester/course/session/keywords, MCQ correct-option highlighting and explanations, inline topic PYQs, and an official library of all 28 question paper PDFs.
- **Official PDFs inside the project**: 7 assignment PDFs in `public/downloads/bcomaps/assignments/` and 28 PYQ PDFs in `public/downloads/bcomaps/pyq/`.
- **`FormattedAnswer.jsx`**: safe renderer for the markdown-like answer syntax (`##` headings, lists, bold, pipe tables, fenced pre blocks).
- **Global search** across courses, topics, assignment questions, solved PYQs and official papers, with direct navigation to the matching topic or assignment question.
- **BCOMAPS Dashboard**: programme hero, live stats, quick actions, course cards and programme structure map.
- **Progress tracking v2**: `readTopics` and `studiedAssignmentQuestions` added to `ignou_bcom_progress` (with migration of older saved data); readiness score (reading 45%, assignments 35%, quizzes 20%), quiz accuracy and semester/course breakdowns.

### Changed
- **Navigation (`Navbar.jsx`, `MobileTabBar.jsx`)**: rebranded to IGNOU BCOMAPS with 6 tabs — Dashboard, Books, Assignments, PYQs, Exam Guide, Progress. Tab labels show from `lg`, inline search only from `2xl`, expandable search below that, and temporary header panels close on tab change.
- **Tab switching** now resets scroll position to the top.
- **`SyllabusExplorer`** handles semester resets separately from focus-topic jumps (from search / PYQ Bank) and shows session info inline in the page header.
- **`Exam Guide` (`AnswerGuide.jsx`)** and **`ProgressTracker.jsx`** rebranded for BCOMAPS; mobile stat labels wrap instead of truncating.
- **`index.html`** title, description and branding updated.
- **`README.md`** and **`.agent/rules.md`** updated for BCOMAPS data layout, PDF locations and progress schema.

### Fixed
- **Quiz result score**: `QuizRunner` passed the last question's mark twice to `onQuizComplete`; final score now matches the displayed score and is stored correctly in `completedTopics`.
- **Topic jump from PYQ Bank/search** could be overwritten by the semester-reset effect; reset and focus effects are now separate.
- **Header horizontal overflow at 1024–1280 px** and **collapsed inline search at 1440 px** fixed by adjusting breakpoints and giving the search field a fixed width.

### Removed
- Old B.Com (CBCS) dashboard, syllabus explorer and PYQ content from the mounted app (legacy `src/data/ignouSyllabus.js` is kept on disk but is no longer imported).

---

## [1.3.1] - 2026-08-20

### Fixed
- **Quiz Option Distribution Balance (`ignouSyllabus.js`)**: Eliminated Option B bias across all 56 quiz questions. The correct answers are now evenly distributed across all four choices:
  - Option A: 14 questions (25%)
  - Option B: 14 questions (25%)
  - Option C: 14 questions (25%)
  - Option D: 14 questions (25%)
- **Dynamic Fisher-Yates Option Shuffling (`QuizRunner.jsx`)**: Implemented runtime option randomization on quiz initialization and retake (`handleRestart`), dynamically mapping `correctIndex` so questions never have predictable option placements while maintaining 100% score evaluation accuracy.

---

## [1.3.0] - 2026-08-20

### Added
- **Full 6-Semester CBCS Syllabus Coverage**: Complete dataset expansion in `src/data/ignouSyllabus.js` covering 14 core and elective courses:
  - **Semester 1**: `BCOC-131` (Financial Accounting), `BCOC-132` (Business Organisation & Management)
  - **Semester 2**: `BCOC-133` (Business Law), `BCOC-134` (Business Mathematics & Statistics)
  - **Semester 3**: `BCOC-135` (Company Law), `BCOC-136` (Income Tax Law & Practice), `BCOS-183` (Computer Applications in Business)
  - **Semester 4**: `BCOC-137` (Corporate Accounting), `BCOC-138` (Cost Accounting), `BCOS-184` (E-Commerce)
  - **Semester 5**: `BCOE-141` (Principles of Marketing), `BCOE-143` (Fundamentals of Financial Management), `BCOS-185` (Entrepreneurship)
  - **Semester 6**: `BCOE-142` (Management Accounting), `BCOE-144` (Office Management & Secretarial Practice), `BCOS-186` (Personal Selling & Salesmanship)
- **Comprehensive Exam-Focused Study Content**:
  - Detailed concepts and structured summaries across all units.
  - Memory mnemonics (`B-M-G-D`, `D-I-P`, `O-I-C-C-F-L`, `N-R-O-L-C-A`, `C-D-E-T`, `P-W-P-S`, `A-I-D-A`, `L-S-A-P`, `O-I-F`, etc.).
  - Practical corporate scenarios and real-world accounting examples.
  - Core accounting standards (AS-1, AS-2, AS-3, AS-10), Income Tax sections (Sec 6, Sec 10(13A), Sec 80C-80U), and mathematical formulas.
- **Interactive Multi-Choice Quizzes (MCQs)**: High-quality topic quizzes with 4 options, instant evaluation, and pedagogical explanations.
- **4-Block Solved Previous Year Exam Questions (PYQs)**: Authentic term-end past paper questions categorized by 5, 10, and 20 marks with step-by-step model solutions.

---

## [1.2.0] - 2026-08-20

### Added
- **Multi-Tab Layout Architecture**: Separated monolithic view into 5 dedicated primary tabs (`Dashboard`, `Syllabus`, `PYQs`, `Exam Master`, `Progress`).
- **Mobile Sticky Bottom Tab Bar (`MobileTabBar.jsx`)**: Added fixed bottom navigation bar with icons and active indicators for mobile/tablet screens with safe area inset support.
- **Dedicated Progress & Analytics Tracker (`ProgressTracker.jsx`)**: Added real-time degree completion percentage, average quiz accuracy calculation, and semester-wise mastery checklists.
- **Semester Tabs in Syllabus Explorer**: Integrated horizontal Semester (1 to 6) tabs and subject selection chips in `SyllabusExplorer.jsx`.
- **Mobile Unit Quick Drawer**: Added collapsible unit/topic selector for smartphones in `SyllabusExplorer.jsx` so users can instantly read chapter notes without long scrolling.
- **Expandable Mobile Search Bar**: Added compact search toggle in `Navbar.jsx` for mobile viewports preventing header icon compression.
- **Marks Filter Tabs in PYQ Bank**: Added 2x2 responsive weightage tabs (`All Questions`, `5 Marks (Short)`, `10 Marks (Medium)`, `20 Marks (Essay)`) in `PYQBank.jsx`.
- **Structured Sub-Tabs in Exam Master**: Divided long single-page answer guide into 4 dedicated sub-tabs (`Word & Time Matrix`, `4-Block Blueprint`, `Solved Model Answers`, `Exam Day Checklist`) with responsive 2x2 layout on mobile.

### Changed
- **Multi-Device Responsive Overhaul**: Optimized typography, touch padding (min 44px), card layouts, safe-area padding (`.pb-safe`), and overflow handling across all screen sizes (320px phones to 4K monitors).
- **Removed Cramped Global Sidebar**: Allowed Dashboard, PYQ Bank, Exam Master, and Progress Tracker to render in full-width, clean layouts.
- **Enhanced Navbar Tab Navigation**: Added responsive tab links with active pill states and quiz badges on tablet/desktop screens.

---

## [1.1.0] - 2026-08-17

### Added
- **Multi-Palette Theme Engine**: Integrated 4 curated color palettes with 50-950 Tailwind color scales:
  - 🌸 **Falcon**: Dusty Mauve & Burgundy Tint
  - 🍞 **Toast**: Warm Terracotta & Taupe
  - 🌿 **Asparagus**: Earthy Sage Green
  - 🌌 **Indigo**: Classic Deep Indigo
- **Interactive Theme Switcher & Light/Dark Mode Toggle**: Added visual theme picker dropdown with real color swatches and Sun/Moon mode toggle directly in `Navbar.jsx`.
- **Theme Preference Persistence**: Saved active theme and color mode in `localStorage` (`ignou_bcom_theme`, `ignou_bcom_mode`).

### Changed
- **High-Contrast Typography & Dynamic Styling**: Overhauled [`src/index.css`](file:///c:/Users/nidhi/Desktop/B.com%20app/src/index.css) and component templates (`Dashboard`, `AnswerGuide`, `ChapterViewer`, `SyllabusExplorer`, `PYQBank`, `QuizRunner`, `Sidebar`) to use CSS custom properties (`var(--bg-card)`, `var(--bg-input)`, `var(--text-main)`, `var(--text-muted)`).
- **Eliminated Low-Contrast Yellow Text & Hardcoded Slate Panels**: Replaced pale golden text and dark slate containers with theme-adaptive styling for 100% text readability in both Light and Dark modes.

---

## [1.0.0] - 2026-08-14

### Initial Release - Full IGNOU B.Com Hub Launch

#### Added
- **Semester-Wise Navigation (Sem 1 to Sem 6)**: Full course explorer with authentic IGNOU course codes (`BCOC-131`, `BCOC-132`, `BCOC-133`, `BCOC-134`, `BCOC-136`, `BCOC-137`, `BCOC-138`, `BCOE-141`, `BCOE-142`).
- **Simplified Topic Reader**: Bite-sized topic summaries, memory mnemonics, real-world industry examples, and core formulas.
- **Interactive Quiz Module**: MCQ quiz engine with instant evaluation, detailed explanations, and score tracking with celebratory confetti.
- **Solved PYQ Bank**: Searchable repository of past IGNOU term-end questions filtered by semester, marks (5, 10, 20 marks), and exam year (Dec 2023, June 2023, Dec 2022).
- **Exam Master - Answer Writing Guide**:
  - Word limit and time management matrix per mark category.
  - The IGNOU 4-Block Answer Blueprint.
  - Side-by-side Model Answer Evaluator (Average 4/10 vs Topper 9.5/10).
- **Global Search**: Search bar indexing all subjects, chapters, topics, tax sections, and accounting standards.
- **User Progress Persistence**: LocalStorage system tracking solved quizzes and subject completion.
