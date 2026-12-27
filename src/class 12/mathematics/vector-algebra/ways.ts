import {
  detail,
  solve,
  type Part,
  type Question,
  type Way,
} from "../shared/exercises";
import type { Story } from "../shared/frames";
import { spread } from "../shared/spread";
import { VEC, type Pair } from "./table";

export { VEC };
export type { Pair };
export type Step = [title: string, text: string];
export const lines = (...tex: string[]) =>
  tex.map((one) => `$$${one}$$`).join("\n");
type Use = keyof typeof VEC | Pair;
const pairs = (list: Use[]): Pair[] =>
  list.map((one) => (typeof one === "string" ? VEC[one] : one));

/** Letters that are needed again and again. */
export const L = {
  ijk: [
    "\\hat i,\\ \\hat j,\\ \\hat k",
    "steps of length 1 along the x-axis, y-axis and z-axis",
  ],
  a: ["|\\vec a|", "length (magnitude) of the vector a"],
  ab: ["\\vec a,\\ \\vec b", "the two given vectors"],
  th: ["\\theta", "angle between both vectors (say: theta)"],
  la: ["\\lambda", "a number that we look for (say: lambda)"],
  lmn: [
    "l,\\ m,\\ n",
    "direction cosines: cosines of the angles with the three axes",
  ],
  dot: ["\\vec a\\cdot\\vec b", "dot product: a number"],
  cross: [
    "\\vec a\\times\\vec b",
    "cross product: a vector, at a right angle to both",
  ],
} satisfies Record<string, Pair>;
type Letter = keyof typeof L | Pair;
const letters = (list: Letter[]): Pair[] =>
  list.map((one) => (typeof one === "string" ? L[one] : one));

/** A way: name, idea, formulas, letters, short steps and detailed steps. */
export const make = (
  name: string,
  idea: string,
  used: Use[],
  meaning: Letter[],
  short: Step[],
  long: Step[],
): Way =>
  solve(name, idea, short, detail(pairs(used), letters(meaning), ...long));

export const part = (
  story: Story,
  ways: Way | Way[],
  answer: string,
): Pick<Part, "story" | "ways" | "answer"> => ({
  story,
  ways: spread(story, Array.isArray(ways) ? ways : [ways]),
  answer,
});
export const question = ({
  n,
  ask,
  topic,
  options,
  story,
  ways,
  answer,
}: {
  n: number;
  ask: string;
  topic: string;
  options?: string[];
  story: Story;
  ways: Way | Way[];
  answer: string;
}): Question => ({
  n,
  ask,
  topic,
  options,
  ...part(story, ways, answer),
});
