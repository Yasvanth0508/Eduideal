import type { ExerciseInfo } from "../shared/exercises";
import {
  sheet51,
  sheet52,
  sheet53,
  sheet54,
  sheet55,
  sheet56,
  sheet57,
  sheetMisc5,
} from "./formula-sheet";
import {
  patterns51,
  patterns52,
  patterns53,
  patterns54,
  patterns55,
  patterns56,
  patterns57,
  patternsMisc5,
} from "./patterns";

/** Exercises of chapter 5 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "5.1",
    title: "Exercise 5.1",
    about: "Continuity",
    count: 34,
    sheet: sheet51,
    patterns: patterns51,
  },
  {
    id: "5.2",
    title: "Exercise 5.2",
    about: "Chain rule",
    count: 10,
    sheet: sheet52,
    patterns: patterns52,
  },
  {
    id: "5.3",
    title: "Exercise 5.3",
    about: "Implicit and inverse functions",
    count: 15,
    sheet: sheet53,
    patterns: patterns53,
  },
  {
    id: "5.4",
    title: "Exercise 5.4",
    about: "Exponential and logarithm",
    count: 10,
    sheet: sheet54,
    patterns: patterns54,
  },
  {
    id: "5.5",
    title: "Exercise 5.5",
    about: "Logarithmic differentiation",
    count: 18,
    sheet: sheet55,
    patterns: patterns55,
  },
  {
    id: "5.6",
    title: "Exercise 5.6",
    about: "Parametric form",
    count: 11,
    sheet: sheet56,
    patterns: patterns56,
  },
  {
    id: "5.7",
    title: "Exercise 5.7",
    about: "Second derivative",
    count: 17,
    sheet: sheet57,
    patterns: patterns57,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 5",
    count: 22,
    sheet: sheetMisc5,
    patterns: patternsMisc5,
  },
];
