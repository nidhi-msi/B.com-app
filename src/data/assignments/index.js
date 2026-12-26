import { bcoc131Assignment } from "./bcoc131.js";
import { bcoc132Assignment } from "./bcoc132.js";
import { bcoc133Assignment } from "./bcoc133.js";
import { bcoc134Assignment } from "./bcoc134.js";
import { bcoc135Assignment } from "./bcoc135.js";
import { bcoc136Assignment } from "./bcoc136.js";
import { bevae181Assignment } from "./bevae181.js";

export const ASSIGNMENTS_DATA = [
  bcoc131Assignment,
  bcoc132Assignment,
  bcoc133Assignment,
  bcoc134Assignment,
  bcoc135Assignment,
  bcoc136Assignment,
  bevae181Assignment,
];

export const ASSIGNMENT_BY_CODE = ASSIGNMENTS_DATA.reduce((acc, item) => {
  acc[item.code] = item;
  return acc;
}, {});

export function getAssignmentStats() {
  let questions = 0;
  let marks = 0;
  ASSIGNMENTS_DATA.forEach((a) => {
    questions += a.questions.length;
    marks += a.questions.reduce((sum, q) => sum + (q.marks || 0), 0);
  });
  return { courses: ASSIGNMENTS_DATA.length, questions, marks };
}
