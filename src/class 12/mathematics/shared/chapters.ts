import { exercise61 } from "../application-of-derivatives/exercise-6-1";
import { formulaSheet } from "../application-of-derivatives/formula-sheet";
import type { Exercise, SheetGroup } from "./exercises";

/** Exercises and formula sheet of each finished chapter. */
export const mathsChapters: Record<
  string,
  { exercises: Exercise[]; sheet: SheetGroup[] }
> = {
  "application-of-derivatives": {
    exercises: [exercise61],
    sheet: formulaSheet,
  },
};
