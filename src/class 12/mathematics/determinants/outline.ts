import type { ExerciseInfo } from "../shared/exercises";
import {
  sheet41,
  sheet42,
  sheet43,
  sheet44,
  sheet45,
  sheetMisc4,
} from "./formula-sheet";
import {
  patterns41,
  patterns42,
  patterns43,
  patterns44,
  patterns45,
  patternsMisc4,
} from "./patterns";

/** Exercises of chapter 4 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "4.1",
    title: "Exercise 4.1",
    about: "Value of a determinant",
    count: 8,
    sheet: sheet41,
    patterns: patterns41,
  },
  {
    id: "4.2",
    title: "Exercise 4.2",
    about: "Area of a triangle",
    count: 5,
    sheet: sheet42,
    patterns: patterns42,
  },
  {
    id: "4.3",
    title: "Exercise 4.3",
    about: "Minors and cofactors",
    count: 5,
    sheet: sheet43,
    patterns: patterns43,
  },
  {
    id: "4.4",
    title: "Exercise 4.4",
    about: "Adjoint and inverse",
    count: 18,
    sheet: sheet44,
    patterns: patterns44,
  },
  {
    id: "4.5",
    title: "Exercise 4.5",
    about: "Systems of equations",
    count: 16,
    sheet: sheet45,
    patterns: patterns45,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 4",
    count: 9,
    sheet: sheetMisc4,
    patterns: patternsMisc4,
  },
];
