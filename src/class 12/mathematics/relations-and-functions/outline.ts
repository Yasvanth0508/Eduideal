import type { ExerciseInfo } from "../shared/exercises";
import { sheet11, sheet12, sheetMisc1 } from "./formula-sheet";
import { patterns11, patterns12, patternsMisc1 } from "./patterns";

/** Exercises of chapter 1 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "1.1",
    title: "Exercise 1.1",
    about: "Types of relations",
    count: 16,
    sheet: sheet11,
    patterns: patterns11,
  },
  {
    id: "1.2",
    title: "Exercise 1.2",
    about: "Types of functions",
    count: 12,
    sheet: sheet12,
    patterns: patterns12,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 1",
    count: 7,
    sheet: sheetMisc1,
    patterns: patternsMisc1,
  },
];
