import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { Story } from "./frames";

export interface Step {
  title: string;
  /** Lesson text: $maths$, **bold**, and $$maths$$ on its own line. */
  text: string;
  /** Slider value that the picture shows in this step. */
  at?: number;
}
/** One way to solve a sum. A sum has one way, or two at most. */
export interface Way {
  name: string;
  /** What this way does, in one easy sentence. */
  idea: string;
  steps: Step[];
}
/** A sum, or one part of it, such as (a) or (ii). */
export interface Part {
  label?: string;
  /** The line of the question that belongs to this part. */
  ask?: string;
  /** The 2D frame. All ways share it. */
  story: Story;
  /** The same thing as a 3D model, moved by the same slider. */
  solid?: Story;
  ways: Way[];
  answer: string;
}
interface Ask {
  n: number;
  ask: string;
  options?: string[];
  /** Short name of the picture for the list. */
  topic: string;
}
export type Question = Ask & (Part | { parts: Part[] });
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
export interface Exercise {
  /** Used in the address: "6.1" or "miscellaneous". */
  id: string;
  title: string;
  about: string;
  questions: Question[];
  /** Formulas that this exercise needs. */
  sheet: SheetGroup[];
}

/** A 2D frame turned into a 3D picture with the same slider and numbers. */
export const solid = (
  story: Story,
  load: () => Promise<ComponentType<{ value: number }>>,
  /** Other words or numbers, if the model shows more than the frame. */
  change: Partial<Pick<Story, "control" | "readouts">> = {},
): Story => ({
  title: `3D: ${story.title}`,
  control: story.control,
  readouts: story.readouts,
  model: dynamic(load),
  ...change,
});

type Entry = readonly [name: string, tex: string, use: string, studio?: string];
/** Formula sheet written as a table: group, then its formulas. */
export const sheet = (groups: Record<string, readonly Entry[]>): SheetGroup[] =>
  Object.entries(groups).map(([title, formulas]) => ({
    title,
    formulas: formulas.map(([name, tex, use, studio]) => ({
      name,
      tex,
      use,
      studio,
    })),
  }));

export const partsOf = (question: Question): Part[] =>
  "parts" in question ? question.parts : [question];

export type Line = [title: string, text: string, at?: number];
/** Short way to write a way. */
export const way = (name: string, idea: string, ...lines: Line[]): Way => ({
  name,
  idea,
  steps: lines.map(([title, text, at]) => ({ title, text, at })),
});
