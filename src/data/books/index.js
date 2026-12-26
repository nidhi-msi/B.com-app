import { bcoc131 } from "./bcoc131.js";
import { bcoc132 } from "./bcoc132.js";
import { bcoc133 } from "./bcoc133.js";
import { bcoc134 } from "./bcoc134.js";
import { bcoc135 } from "./bcoc135.js";
import { bcoc136 } from "./bcoc136.js";
import { bevae181 } from "./bevae181.js";

export const BCOMAPS_FIRST_YEAR_CODES = [
  "BCOC-131",
  "BCOC-132",
  "BCOC-133",
  "BEVAE-181",
  "BCOC-134",
  "BCOC-135",
  "BCOC-136",
];

export const ALL_BOOKS = {
  "BCOC-131": bcoc131,
  "BCOC-132": bcoc132,
  "BCOC-133": bcoc133,
  "BCOC-134": bcoc134,
  "BCOC-135": bcoc135,
  "BCOC-136": bcoc136,
  "BEVAE-181": bevae181,
};

export const SYLLABUS_DATA = [
  {
    semId: 3,
    semTitle: "Semester 3",
    stage: "First IGNOU Year",
    description:
      "Commerce foundation courses — Financial Accounting, Business Organisation & Management, Business Law — plus Environmental Studies (AECC).",
    subjects: [bcoc131, bcoc132, bcoc133, bevae181],
  },
  {
    semId: 4,
    semTitle: "Semester 4",
    stage: "First IGNOU Year",
    description:
      "Quantitative methods, company law and taxation — Business Mathematics & Statistics, Company Law and Income Tax Law & Practice.",
    subjects: [bcoc134, bcoc135, bcoc136],
  },
];

export function getSubjectByCode(code) {
  return Object.values(ALL_BOOKS).find((s) => s.code === code) || null;
}

export function getAllTopics() {
  const topics = [];
  SYLLABUS_DATA.forEach((sem) => {
    sem.subjects.forEach((subject) => {
      subject.chapters.forEach((chapter) => {
        chapter.topics.forEach((topic) => {
          topics.push({ semId: sem.semId, subject, chapter, topic });
        });
      });
    });
  });
  return topics;
}

export function getTopicById(topicId) {
  return getAllTopics().find((item) => item.topic.id === topicId) || null;
}
