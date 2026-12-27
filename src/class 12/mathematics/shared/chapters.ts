import { derivativesExercises } from "../application-of-derivatives/exercises";
import { integralsExercises } from "../application-of-integrals/exercises";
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
  {
    slug: "application-of-integrals",
    name: "Application of Integrals",
    exercises: integralsExercises,
  },
];
export const findChapter = (slug: string) =>
  mathsChapters.find((chapter) => chapter.slug === slug);
