import type { ExerciseInfo } from "../shared/exercises";
import {
  sheet31,
  sheet32,
  sheet33,
  sheet34,
  sheetMisc3,
} from "./formula-sheet";
import {
  patterns31,
  patterns32,
  patterns33,
  patterns34,
  patternsMisc3,
} from "./patterns";

/** Exercises of chapter 3 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "3.1",
    title: "Exercise 3.1",
    about: "Order and equality",
    count: 10,
    sheet: sheet31,
    patterns: patterns31,
  },
  {
    id: "3.2",
    title: "Exercise 3.2",
    about: "Add and multiply matrices",
    count: 22,
    sheet: sheet32,
    patterns: patterns32,
  },
  {
    id: "3.3",
    title: "Exercise 3.3",
    about: "Transpose and symmetric matrices",
    count: 12,
    sheet: sheet33,
    patterns: patterns33,
  },
  {
    id: "3.4",
    title: "Exercise 3.4",
    about: "Inverse of a matrix",
    count: 1,
    sheet: sheet34,
    patterns: patterns34,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 3",
    count: 11,
    sheet: sheetMisc3,
    patterns: patternsMisc3,
  },
];
