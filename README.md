# IGNOU BCOMAPS Study Hub

> A study app for **IGNOU BCOMAPS — Bachelor of Commerce (Applied Skills) for Agniveers**. It covers the **First IGNOU Year (Semesters 3 & 4)** of the **July 2026 batch** with interactive books, official assignment papers with student-style model answers, solved Previous Year Questions (PYQs), and every official PDF stored inside the project.

BCOMAPS is a 120-credit programme: 60 credits from IGNOU commerce courses and 60 credits from defence in-service skill training.

| Semester | IGNOU courses | Defence skill credits |
| --- | --- | --- |
| 1 | None | 25 credits of defence skill courses |
| 2 | None | 20 credits of defence skill courses |
| 3 | BCOC-131, BCOC-132, BCOC-133, BEVAE-181 (22 credits) | — |
| 4 | BCOC-134, BCOC-135, BCOC-136 (18 credits) | — |
| 5 | BCOC-137, one of BEGAE-182 / BHDAE-182, BSSS-183 (14 credits) | — |
| 6 | BCOC-138 (6 credits) | 15-credit Experiential Learning Project |

Semesters 1 & 2 are defence training only, so there are no IGNOU books, assignments or TEE papers for them. IGNOU's programme page and assignment portal list the first assignment-bearing IGNOU courses under Semester 3 and Semester 4, so the app presents those seven courses together as the "First IGNOU Year". (Older 2023 launch notifications showed a different table; see `src/data/programme.js` for the current structure and session details.)

---

## Courses Covered

| Semester | Code | Course | Credits | Topic quiz Qs | Assignment Qs |
| --- | --- | --- | --- | --- | --- |
| 3 | `BCOC-131` | Financial Accounting | 6 | 20 | 12 (100 marks) |
| 3 | `BCOC-132` | Business Organisation and Management | 6 | 16 | 14 (100 marks) |
| 3 | `BCOC-133` | Business Law | 6 | 16 | 14 (100 marks) |
| 3 | `BEVAE-181` | Environmental Studies | 4 | 16 | 10 (100 marks) |
| 4 | `BCOC-134` | Business Mathematics and Statistics | 6 | 14 | 12 (100 marks) |
| 4 | `BCOC-135` | Company Law | 6 | 16 | 14 (100 marks) |
| 4 | `BCOC-136` | Income Tax Law and Practice | 6 | 16 | 6 (100 marks) |

Totals: **7 courses, 28 units, 57 topics, 114 quiz questions, 82 assignment questions (700 marks), 43 solved PYQs** (31 descriptive with `modelAnswer` + 12 `BEVAE-181` MCQs with `options`) and **28 official PYQ papers** (English, 2024–2026).

---

## Key Features

- **Clean, calm interface**: compact page headers, card-based sections, collapsible details and clear primary actions so pages stay short and scannable. All palettes (Falcon, Toast, Asparagus, Indigo) work in light and dark mode.
- **Six app tabs (plus mobile bottom bar)**: Dashboard, Books, Assignments, PYQs, Exam Guide, Progress.
- **Dashboard**: focused hero with a readiness ring and a **Continue learning** button that opens your next unread topic, study-mode and course cards with an All / Sem 3 / Sem 4 filter, and collapsible programme/deadline notes.
- **Interactive Books (`Books`)**
  - Segmented Semester 3 / Semester 4 switch and course pills with reading progress (auto-scrolling to the selected course on mobile).
  - Unit-wise course outline; each topic has short notes, memory tricks, examples, formula blocks, flip flashcards, a topic quiz and topic-linked solved PYQs, with a sticky Notes / Quiz / PYQs bar.
  - Font-size control, mark-as-read, reading-time estimate and previous/next topic buttons that show the neighbouring topic title.
- **July 2026 Assignments (`Assignments`)**
  - Every question from the official IGNOU assignment PDFs, grouped by section, with marks and a full **student-style model answer** (headings, definitions, points, tables, conclusions and a writing tip) rendered by `FormattedAnswer`.
  - Official assignment PDF link for every course, a one-line deadline strip with expandable notes, collapsible assignment details, and per-question "studied" tracking.
- **Previous Year Questions (`PYQs`)**
  - 31 curated descriptive questions (10/12/14/20 marks) with full model answers and 12 actual `BEVAE-181` MCQs with correct option highlighted and explanation.
  - Filters by marks, semester, course, session and keyword, with a progressive "Show more" list.
  - **Official paper library** (collapsible): all 28 IGNOU PYQ PDFs (Dec 2024, June 2025, Dec 2025, June 2026 for each of the 7 courses).
  - "Study this topic" and "question paper (PDF)" actions on every solved question.
- **Exam Guide**: word/time matrix for 5, 10 and 20-mark answers, 4-block writing blueprint, model answer comparison and exam-day checklist.
- **Progress Tracker**: overall readiness (reading 45% + assignments 35% + quizzes 20%), quiz accuracy, assignment coverage and semester/course breakdowns.
- **Global Search**: searches courses, topics, assignment questions, solved PYQs and official papers, and jumps straight to the result.
- **Themes**: Falcon, Toast, Asparagus and Indigo palettes with Light/Dark mode; all progress and preferences persist in `localStorage`.

---

## Official PDFs Stored in the Project

| What | Folder | Count |
| --- | --- | --- |
| July 2026 (2026–27 session) assignment papers | `public/downloads/bcomaps/assignments/` | 7 |
| Term-End Examination question papers (Dec 2024 – June 2026) | `public/downloads/bcomaps/pyq/` | 28 |

Files are linked from the app as `/downloads/bcomaps/...` and are copied into `dist/` by Vite on build.

> **Deadline note:** For `BCOC-131`, `BCOC-132`, `BCOC-135` and `BCOC-136`, the official assignment PDFs are valid 1 July 2026 – 30 June 2027 and print 15 October 2026 (Dec 2026 TEE) / **15 March 2027** (June 2027 TEE). IGNOU's online assignment listing shows 31 March 2027 / 30 September 2027. For `BCOC-133`, `BCOC-134` and `BEVAE-181`, the PDFs are the 2026 assignment set (valid 1 January – 31 December 2026) with 15 March 2026 / 15 October 2026 dates, while the online listing tags the July 2026 batch with 30 September 2027. The app shows these discrepancies and advises confirming the final date with your Study Centre.

---

## Tech Stack

- **Frontend**: React 18, Vite 5
- **Styling**: Tailwind CSS 3, custom theme variables and glassmorphism classes
- **Icons**: Lucide React
- **Effects**: canvas-confetti
- **Fonts**: Google Fonts (Outfit, Plus Jakarta Sans)
- **State & storage**: React hooks and `localStorage` (`ignou_bcom_progress`, plus theme keys)

---

## Project Structure

```
B.com app/
├── .agent/
│   └── rules.md                     # Agent developer guidelines
├── public/
│   ├── favicon.svg
│   └── downloads/bcomaps/
│       ├── assignments/             # 7 official assignment PDFs
│       └── pyq/                     # 28 official PYQ PDFs
├── src/
│   ├── App.jsx                      # Tabs, progress state, global search, navigation
│   ├── components/
│   │   ├── Navbar.jsx               # Header, search, theme menu, desktop tabs
│   │   ├── MobileTabBar.jsx         # Sticky bottom navigation (mobile)
│   │   ├── Dashboard.jsx            # BCOMAPS landing dashboard
│   │   ├── SyllabusExplorer.jsx     # Interactive books shell (semester/course/topic)
│   │   ├── ChapterViewer.jsx        # Notes, flashcards, formulas, prev/next topic
│   │   ├── QuizRunner.jsx           # Shuffled MCQ quiz with explanations
│   │   ├── Assignments.jsx          # July 2026 TMA questions + model answers
│   │   ├── PYQBank.jsx              # Solved PYQs, MCQ view, official paper library
│   │   ├── ui.jsx                   # Shared UI primitives: PageHeader, ProgressRing, ProgressBar, IconTile
│   │   ├── FormattedAnswer.jsx      # Safe renderer for headings/lists/tables/pre blocks
│   │   ├── AnswerGuide.jsx          # Answer-writing blueprint and marking guide
│   │   ├── ProgressTracker.jsx      # Readiness, accuracy and course breakdowns
│   │   └── Sidebar.jsx              # Legacy component (not mounted)
│   ├── data/
│   │   ├── programme.js             # BCOMAPS metadata, structure map, session deadlines
│   │   ├── books/                   # bcoc131.js ... bevae181.js + index.js
│   │   ├── assignments/             # bcoc131.js ... bevae181.js + index.js
│   │   ├── pyqs/                    # bcoc131.js ... bevae181.js + index.js
│   │   ├── answerGuideData.js       # Marking schemes, word limits, 4-block formula
│   │   └── ignouSyllabus.js         # Legacy CBCS dataset (no longer imported)
│   └── index.css                    # Tailwind directives, theme palettes, utilities
├── index.html
├── CHANGELOG.md
├── package.json
├── vite.config.js
└── README.md
```

### Data schemas (quick reference)

- **Books** (`src/data/books/index.js`): exports `SYLLABUS_DATA` (semesters -> subjects -> chapters -> topics), `ALL_BOOKS`, `getSubjectByCode`, `getAllTopics`, `getTopicById`. Each topic has `id`, `title`, `content`, `mnemonic`, `example`, `keyFormulas`, `flashcards` and `quiz`.
- **Assignments** (`src/data/assignments/index.js`): exports `ASSIGNMENTS_DATA` and `getAssignmentStats`. Each course has `sections` and `questions` with `id` (e.g. `bcoc131-a1`), `number`, `section`, `marks`, `question`, `answer` (lightweight markdown-like text) and `tip`.
- **PYQs** (`src/data/pyqs/index.js`): exports `SOLVED_PYQS` (with `topicId`, `session`, `marks`, `answer` or `options`/`correctIndex`/`explanation`), `PYQ_PAPERS` (28 papers with `pdfPath` and `officialUrl`), `PYQ_SESSIONS`, `PYQ_COURSES`, `getPyqStats` and lookup helpers.
- **Progress** (`localStorage` key `ignou_bcom_progress`): `{ quizCompletedCount, completedSubjects, completedTopics, readTopics, studiedAssignmentQuestions }`. Older saved schemas are migrated on load.

### Answer formatting

Model answers use a small markdown-like syntax rendered by `FormattedAnswer.jsx`:

- `## Heading` for section headings
- `- item` / `1. item` for lists (indent for nested items)
- `**bold**` for emphasis
- `| a | b |` pipe tables with a `| --- | --- |` separator row
- Three backticks for `<pre>` blocks (diagrams, workings)

---

## Quick Start

```bash
npm install
npm run dev      # Vite dev server at http://localhost:3000
npm run build    # Production build in dist/
npm run preview  # Preview the production build
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd run dev` / `npm.cmd run build`.

---

## Deployment (GitHub Pages)

The app deploys automatically to GitHub Pages via **GitHub Actions** (`.github/workflows/deploy.yml`):

1. Push to the `main` branch (or run **Actions → Deploy to GitHub Pages → Run workflow** manually).
2. The workflow installs dependencies (`npm ci`), builds with `npm run build`, and deploys `dist/` using `actions/deploy-pages`.
3. Live site: **<https://nidhi-msi.github.io/B.com-app/>**

Notes:
- One-time setup: in the repository, open **Settings → Pages** and make sure **Build and deployment → Source** is **GitHub Actions** (the workflow also tries to enable Pages automatically).
- Production builds use a relative Vite base (`./`), so JS/CSS, the favicon and all 35 PDFs under `public/downloads/bcomaps/` are bundled in the artifact and work from the `/B.com-app/` sub-path. Local PDF links go through `src/utils/assetUrl.js` so they resolve correctly in dev and on Pages.
- Local development is unchanged: `npm run dev` serves at `http://localhost:3000/`.

---

## Sources & Attribution

- BCOMAPS programme page: <https://www.ignou.ac.in/schools/programme/BCOMAPS>
- IGNOU assignment portal: <https://www.ignou.ac.in/studentService/download/assignments>
- Assignment PDFs: `https://www.ignou.ac.in/viewFile/SOVET/assignments/...`
- Previous year question papers: `https://www.ignou.ac.in/viewFile/ldd/<session>/<COURSE>.pdf` (Dec 2024: `https://www.ignou.ac.in/viewFile/ldd/downloads/<COURSE>.pdf`)

Built for educational purposes. IGNOU course codes, syllabus and question papers belong to Indira Gandhi National Open University; model answers are original study material and should be checked against your official study material before submission.
