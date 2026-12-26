import { bcoc131Pyqs } from "./bcoc131.js";
import { bcoc132Pyqs } from "./bcoc132.js";
import { bcoc133Pyqs } from "./bcoc133.js";
import { bcoc134Pyqs } from "./bcoc134.js";
import { bcoc135Pyqs } from "./bcoc135.js";
import { bcoc136Pyqs } from "./bcoc136.js";
import { bevae181Pyqs } from "./bevae181.js";

export const SOLVED_PYQS = [
  ...bcoc131Pyqs,
  ...bcoc132Pyqs,
  ...bcoc133Pyqs,
  ...bcoc134Pyqs,
  ...bcoc135Pyqs,
  ...bcoc136Pyqs,
  ...bevae181Pyqs,
];

export const PYQ_SESSIONS = [
  { key: "qpjune2026", label: "June 2026", short: "Jun 2026" },
  { key: "qpdec2025", label: "December 2025", short: "Dec 2025" },
  { key: "qpjune2025", label: "June 2025", short: "Jun 2025" },
  { key: "qpdec2024", label: "December 2024", short: "Dec 2024" },
];

export const PYQ_COURSES = [
  { code: "BCOC-131", title: "Financial Accounting", semId: 3 },
  { code: "BCOC-132", title: "Business Organisation and Management", semId: 3 },
  { code: "BCOC-133", title: "Business Law", semId: 3 },
  { code: "BEVAE-181", title: "Environmental Studies", semId: 3 },
  { code: "BCOC-134", title: "Business Mathematics and Statistics", semId: 4 },
  { code: "BCOC-135", title: "Company Law", semId: 4 },
  { code: "BCOC-136", title: "Income Tax Law and Practice", semId: 4 },
];

function sessionUrl(sessionKey, code) {
  if (sessionKey === "qpdec2024") {
    return `https://www.ignou.ac.in/viewFile/ldd/downloads/${code}.pdf`;
  }
  return `https://www.ignou.ac.in/viewFile/ldd/${sessionKey}/${code}.pdf`;
}

export const PYQ_PAPERS = PYQ_COURSES.flatMap((course) =>
  PYQ_SESSIONS.map((session) => ({
    id: `${course.code}-${session.key}`,
    courseCode: course.code,
    courseTitle: course.title,
    semId: course.semId,
    session: session.label,
    sessionKey: session.key,
    year: session.short,
    paperLabel: `${course.code} — ${course.title} (${session.label})`,
    pdfPath: `/downloads/bcomaps/pyq/${course.code}-${session.key}.pdf`,
    officialUrl: sessionUrl(session.key, course.code),
    marks: course.code === "BEVAE-181" ? 50 : 100,
    duration: course.code === "BEVAE-181" ? "2 hours" : "3 hours",
  }))
);

export function getPyqById(id) {
  return SOLVED_PYQS.find((item) => item.id === id) || null;
}

export function getPyqsByCourse(courseCode) {
  return SOLVED_PYQS.filter((item) => item.courseCode === courseCode);
}

export function getPyqsByTopic(topicId) {
  return SOLVED_PYQS.filter((item) => item.topicId === topicId);
}

export function getPapersByCourse(courseCode) {
  return PYQ_PAPERS.filter((paper) => paper.courseCode === courseCode);
}

export function getPyqStats() {
  const descriptive = SOLVED_PYQS.filter((q) => !q.options).length;
  const mcqs = SOLVED_PYQS.filter((q) => Array.isArray(q.options)).length;
  return {
    solved: SOLVED_PYQS.length,
    descriptive,
    mcqs,
    papers: PYQ_PAPERS.length,
    sessions: PYQ_SESSIONS.length,
    courses: PYQ_COURSES.length,
  };
}
