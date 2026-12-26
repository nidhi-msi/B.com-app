# Agent Developer Guidelines — IGNOU BCOMAPS Study Hub

This codebase is a study platform for **IGNOU BCOMAPS (Bachelor of Commerce — Applied Skills for Agniveers)**, covering the First IGNOU Year (Semesters 3 & 4) of the July 2026 batch.

## Architecture Guidelines
1. **Framework**: React 18 + Vite + Tailwind CSS + Lucide Icons.
2. **State Management**: React `useState`, `useMemo`, and `localStorage` for user progress persistence (`ignou_bcom_progress`). Current schema: `{ quizCompletedCount, completedSubjects, completedTopics, readTopics, studiedAssignmentQuestions }`. Keep migration logic for older saved schemas.
3. **Data Schemas**:
   - `src/data/programme.js`: `PROGRAMME_META`, `FIRST_YEAR_NOTE`, `PROGRAMME_STRUCTURE` (6 semesters: Sem 1 = 25 defence credits and Sem 2 = 20 defence credits with no IGNOU courses; Sem 3–4 in app; Sem 5 later; Sem 6 = BCOC-138 + 15-credit defence Experiential Learning Project), `SESSION_INFO`. Do not state that "Year 1 is the 60-credit defence component" — the 60 defence credits are 25 (Sem 1) + 20 (Sem 2) + 15 (Sem 6 project).
   - `src/data/books/`: one file per course (`bcoc131.js` … `bevae181.js`) exporting a subject object; `index.js` exports `SYLLABUS_DATA` (semesters -> subjects -> chapters -> topics), `ALL_BOOKS`, `getSubjectByCode`, `getAllTopics`, `getTopicById`. Topic IDs follow `<code>-t<n>`.
   - `src/data/assignments/`: one file per course exporting `{ code, title, ..., sections, questions }`; `index.js` exports `ASSIGNMENTS_DATA` and `getAssignmentStats`. Question IDs follow `<code>-a<n>`, `-b<n>`, `-c<n>` by section.
   - `src/data/pyqs/`: one file per course exporting `SOLVED_PYQS` and `PYQ_PAPERS` entries; `index.js` aggregates `SOLVED_PYQS`, `PYQ_PAPERS` (28 official papers), `PYQ_SESSIONS`, `PYQ_COURSES` and helpers. Every `topicId` must exist in the books data; every `pdfPath` must exist under `public/downloads/bcomaps/pyq/` (as must every assignment `pdfPath` under `public/downloads/bcomaps/assignments/`).
   - `src/data/answerGuideData.js`: marking rules, 4-block formula, model answers.
   - `src/data/ignouSyllabus.js`: legacy CBCS dataset, no longer imported — do not re-introduce it into components.
   - Import data with explicit `.js` extensions inside data index files (raw Node ESM needs them).
4. **Official PDFs**: stored in `public/downloads/bcomaps/assignments/` (7 files) and `public/downloads/bcomaps/pyq/` (28 files). Data files store `/downloads/bcomaps/...` paths, but every rendered link must pass through `assetUrl()` from `src/utils/assetUrl.js` (`assetUrl(pdfPath)`) so it works under the relative production base used for GitHub Pages. Never link only to external IGNOU URLs.
   - **Deployment**: `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on pushes to `main` (site: `https://nidhi-msi.github.io/B.com-app/`). `vite.config.js` uses `base: './'` for builds and `/` for dev. Do not hard-code root-absolute `/assets`, `/downloads` or `/favicon.svg` URLs in HTML/JSX.
5. **Answer formatting**: `FormattedAnswer.jsx` renders the lightweight markdown-like syntax used in assignment/PYQ answers (`##` headings, `-`/`1.` lists, `**bold**`, pipe tables, fenced `<pre>` blocks). Do not introduce raw HTML rendering (no `dangerouslySetInnerHTML`).
6. **Design Aesthetic**: Theme variables (`--bg-app`, `--bg-card`, `--bg-nav`, `--text-main`, `--text-muted`, `--text-accent`, `--primary-light`, `--border-color`, `--primary-500`) with `glass-panel`, `glass-card`, `gradient-text`. Supports Falcon, Toast, Asparagus and Indigo palettes in light/dark mode. Avoid hard-coded dark-only colours in new UI. Prefer the shared UI kit (`src/components/ui.jsx`: `PageHeader`, `ProgressRing`, `ProgressBar`, `IconTile`, `shortCourseTitle`) and the CSS component classes in `src/index.css` (`ui-card`, `ui-card-hover`, `ui-lift`, `ui-soft`, `ui-eyebrow`, `ui-chip`, `ui-chip-accent`, `ui-btn`, `ui-btn-primary`, `ui-btn-soft`, `ui-btn-tint`, `ui-btn-ghost`, `ui-btn-sm`, `ui-icon-tile`, `ui-progress`, `ui-input`, `ui-divider`) instead of one-off card/button styles. Keep pages compact: short header + one short subtitle, and put long reference text behind collapsible toggles.
7. **Responsive layout**: header shows tab labels from `lg`, inline search only from `2xl` (search toggle below that), bottom tab bar below `md`. Avoid horizontal overflow at 360, 768, 1024, 1280, 1440 and 1600 px. Long labels in 2-column mobile grids should wrap, not truncate.

## Code Style Rules
- Keep components modular and single-purpose (`Navbar`, `MobileTabBar`, `Dashboard`, `SyllabusExplorer`, `ChapterViewer`, `QuizRunner`, `Assignments`, `PYQBank`, `FormattedAnswer`, `AnswerGuide`, `ProgressTracker`).
- Ensure all interactive buttons have clear visual states (`hover`, `focus`, `active`) and accessibility attributes.
- Use Lucide React icons for visual context across all cards and navigation triggers.
- Preserve backward compatibility of the `localStorage` schema when adding new progress tracking features.
- Use `npm.cmd` on Windows PowerShell when `npm.ps1` is blocked.
