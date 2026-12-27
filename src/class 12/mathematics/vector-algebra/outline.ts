import type { ExerciseInfo } from "../shared/exercises";
import {
  sheet101,
  sheet102,
  sheet103,
  sheet104,
  sheetMisc10,
} from "./formula-sheet";
import {
  patterns101,
  patterns102,
  patterns103,
  patterns104,
  patternsMisc10,
} from "./patterns";

/** Exercises of chapter 10 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "10.1",
    title: "Exercise 10.1",
    about: "Scalars and vectors",
    count: 5,
    sheet: sheet101,
    patterns: patterns101,
  },
  {
    id: "10.2",
    title: "Exercise 10.2",
    about: "Length, sum and direction",
    count: 19,
    sheet: sheet102,
    patterns: patterns102,
  },
  {
    id: "10.3",
    title: "Exercise 10.3",
    about: "Dot product",
    count: 18,
    sheet: sheet103,
    patterns: patterns103,
  },
  {
    id: "10.4",
    title: "Exercise 10.4",
    about: "Cross product",
    count: 12,
    sheet: sheet104,
    patterns: patterns104,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 10",
    count: 19,
    sheet: sheetMisc10,
    patterns: patternsMisc10,
  },
];
