import type { ExerciseInfo } from "../shared/exercises";
import {
  sheet91,
  sheet92,
  sheet93,
  sheet94,
  sheet95,
  sheetMisc9,
} from "./formula-sheet";
import {
  patterns91,
  patterns92,
  patterns93,
  patterns94,
  patterns95,
  patternsMisc9,
} from "./patterns";

/** Exercises of chapter 9 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "9.1",
    title: "Exercise 9.1",
    about: "Order and degree",
    count: 12,
    sheet: sheet91,
    patterns: patterns91,
  },
  {
    id: "9.2",
    title: "Exercise 9.2",
    about: "Test a solution",
    count: 12,
    sheet: sheet92,
    patterns: patterns92,
  },
  {
    id: "9.3",
    title: "Exercise 9.3",
    about: "Separate the variables",
    count: 23,
    sheet: sheet93,
    patterns: patterns93,
  },
  {
    id: "9.4",
    title: "Exercise 9.4",
    about: "Homogeneous equations",
    count: 17,
    sheet: sheet94,
    patterns: patterns94,
  },
  {
    id: "9.5",
    title: "Exercise 9.5",
    about: "Linear equations",
    count: 19,
    sheet: sheet95,
    patterns: patterns95,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 9",
    count: 15,
    sheet: sheetMisc9,
    patterns: patternsMisc9,
  },
];
