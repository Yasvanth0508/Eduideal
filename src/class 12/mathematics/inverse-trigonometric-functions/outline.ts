import type { ExerciseInfo } from "../shared/exercises";
import { sheet21, sheet22, sheetMisc2 } from "./formula-sheet";
import { patterns21, patterns22, patternsMisc2 } from "./patterns";

/** Exercises of chapter 2 of the textbook, without the questions. */
export const outline: ExerciseInfo[] = [
  {
    id: "2.1",
    title: "Exercise 2.1",
    about: "Principal values",
    count: 14,
    sheet: sheet21,
    patterns: patterns21,
  },
  {
    id: "2.2",
    title: "Exercise 2.2",
    about: "Properties of inverse functions",
    count: 15,
    sheet: sheet22,
    patterns: patterns22,
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous Exercise",
    about: "Mixed questions of chapter 2",
    count: 14,
    sheet: sheetMisc2,
    patterns: patternsMisc2,
  },
];
