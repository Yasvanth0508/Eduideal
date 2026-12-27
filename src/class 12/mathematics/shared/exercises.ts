import type { Story } from "./frames";

export interface Step {
  title: string;
  /** Lesson text: $maths$, **bold**, and $$maths$$ on its own line. */
  text: string;
  /** Slider value that the picture shows in this step. */
  at?: number;
}
export interface Question {
  n: number;
  ask: string;
  options?: string[];
  /** Short name of the picture for the list. */
  topic: string;
  story: Story;
  steps: Step[];
  answer: string;
}
export interface Exercise {
  id: string;
  title: string;
  about: string;
  questions: Question[];
}
export interface SheetGroup {
  title: string;
  formulas: {
    name: string;
    tex: string;
    use: string;
    /** Calculator in Formula Studio. */
    studio?: string;
  }[];
}
