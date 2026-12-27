import { derivativesExercises } from "../application-of-derivatives/exercises";
import type { Exercise } from "./exercises";

export interface MathsChapter {
  slug: string;
  name: string;
  exercises: Exercise[];
}
/** Exercises and formula sheets of the finished chapters, in book order. */
export const mathsChapters: MathsChapter[] = [
  {
    slug: "application-of-derivatives",
    name: "Application of Derivatives",
    exercises: derivativesExercises,
  },
];
export const findChapter = (slug: string) =>
  mathsChapters.find((chapter) => chapter.slug === slug);
