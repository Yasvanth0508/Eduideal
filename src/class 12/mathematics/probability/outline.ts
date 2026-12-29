import type { ExerciseInfo } from "../shared/exercises";
import { sheet131, sheet132, sheet133, sheetMisc13 } from "./formula-sheet";
import {
  patterns131,
  patterns132,
  patterns133,
  patternsMisc13,
} from "./patterns";

/** Exercises of chapter 13 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "13.1",
    title: "Exercise 13.1",
    about: "Conditional probability",
    count: 17,
    sheet: sheet131,
    patterns: patterns131,
  },
  {
    id: "13.2",
    title: "Exercise 13.2",
    about: "Multiplication and independent events",
    count: 18,
    sheet: sheet132,
    patterns: patterns132,
  },
  {
    id: "13.3",
    title: "Exercise 13.3",
    about: "Total probability and Bayes",
    count: 14,
    sheet: sheet133,
    patterns: patterns133,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 13",
    count: 13,
    sheet: sheetMisc13,
    patterns: patternsMisc13,
  },
];
