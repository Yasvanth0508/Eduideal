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
/** The same way once more, in very small steps and very easy words. */
export interface Detail {
  /** Formulas of this sum: the formula, and how to say it in words. */
  formulas: [tex: string, say: string][];
  /** Letters of this sum and what they mean. */
  letters: [tex: string, meaning: string][];
  steps: Step[];
}
/** One way to solve a sum. A sum has one way, or two at most. */
export interface Way {
  name: string;
  /** What this way does, in one easy sentence. */
  idea: string;
  steps: Step[];
  detail?: Detail;
}
/** A real-life story for a sum that has only letters and numbers. */
export interface Scenario {
  title: string;
  story: string;
  events: { tex: string; meaning: string; color: string }[];
  /** The values of the question and what they mean in the story. */
  terms: {
    tex: string;
    meaning: string;
    count: string;
    value: string;
    color: string;
    /** Slider value that shows it. */
    at: number;
  }[];
  finds: {
    tex: string;
    ask: string;
    steps: string[];
    formula: string;
    answer: string;
    at: number;
  }[];
}
/** A sum, or one part of it, such as (a) or (ii). */
export interface Part {
  label?: string;
  /** The line of the question that belongs to this part. */
  ask?: string;
  /** Explains the letters with a real-life story. */
  scenario?: Scenario;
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
/** A type of question: how to recognise it and what to do then. */
export interface Pattern {
  name: string;
  /** Signs in the question that show this pattern. */
  spot: string[];
  /** Key formula. */
  rule: string;
  /** What to do, and the same step with the numbers of the example. */
  steps: [todo: string, example: string][];
  /** The question of the example in short. */
  example: string;
  answer: string;
  /** Mistake that students make here. */
  trap: string;
  /** Questions of the exercise that follow this pattern. */
  questions: number[];
}
export interface Exercise {
  /** Used in the address: "6.1" or "miscellaneous". */
  id: string;
  title: string;
  about: string;
  questions: Question[];
  /** Formulas that this exercise needs. */
  sheet: SheetGroup[];
  /** Core patterns: every question belongs to at least one. */
  patterns?: Pattern[];
}

/** Everything about an exercise without its questions. */
export type ExerciseInfo = Omit<Exercise, "questions"> & { count: number };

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
/** Short way to write a detailed solution. */
export const detail = (
  formulas: Detail["formulas"],
  letters: Detail["letters"],
  ...lines: Line[]
): Detail => ({
  // Some ways add the same formula two times.
  formulas: formulas.filter(
    ([tex], i) => formulas.findIndex(([other]) => other === tex) === i,
  ),
  letters,
  steps: lines.map(([title, text, at]) => ({ title, text, at })),
});
/** Detailed solutions of an exercise: "8 (ii)" → one for each way. */
export type Details = Record<string, Detail[]>;
export const partKey = (n: number, { label }: Part) =>
  label ? `${n} ${label}` : String(n);
/** Adds the detailed solutions to the ways of an exercise. */
export function withDetails(exercise: Exercise, book: Details): Exercise {
  const fill = (n: number, part: Part): Part => ({
    ...part,
    ways: part.ways.map((one, i) => ({
      ...one,
      detail: book[partKey(n, part)]?.[i],
    })),
  });
  return {
    ...exercise,
    questions: exercise.questions.map((question) =>
      "parts" in question
        ? {
            ...question,
            parts: question.parts.map((part) => fill(question.n, part)),
          }
        : { ...question, ...fill(question.n, question) },
    ),
  };
}
/** A way together with its detailed solution. */
export const solve = (
  name: string,
  idea: string,
  short: Line[],
  long: Detail,
): Way => ({ ...way(name, idea, ...short), detail: long });
/** Adds 3D models: "9 (i)" → model. */
export const withModels = (
  questions: Question[],
  models: Record<string, Story>,
): Question[] =>
  questions.map((question) => {
    const add = (part: Part): Part => {
      const model = models[partKey(question.n, part)];
      return model ? { ...part, solid: model } : part;
    };
    return "parts" in question
      ? { ...question, parts: question.parts.map(add) }
      : { ...question, ...add(question) };
  });
/** Short way to write a way. */
export const way = (name: string, idea: string, ...lines: Line[]): Way => ({
  name,
  idea,
  steps: lines.map(([title, text, at]) => ({ title, text, at })),
});
