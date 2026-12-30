import {
  detail,
  solve,
  type Part,
  type Question,
  type Scenario,
  type Way,
} from "../shared/exercises";
import type { Story } from "../shared/frames";
import { spread } from "../shared/spread";
import { PROB, type Pair } from "./table";

export { PROB };
export type { Pair };
/** Heading, text, and the slider value of the picture. */
export type Step = [title: string, text: string, at?: number];
type Use = keyof typeof PROB | Pair;
const pairs = (list: Use[]): Pair[] =>
  list.map((one) => (typeof one === "string" ? PROB[one] : one));

/** Letters that are needed again and again. */
export const L = {
  cap: ["E\\cap F", "both events happen"],
  cup: ["E\\cup F", "at least one of the two events happens"],
  given: [
    "P(E\\mid F)",
    "probability of E, if F has happened. Say: P of E given F",
  ],
  not: ["E'", "E does not happen"],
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
  scenario,
}: {
  n: number;
  ask: string;
  topic: string;
  options?: string[];
  story: Story;
  ways: Way | Way[];
  answer: string;
  scenario?: Scenario;
}): Question => ({
  n,
  ask,
  topic,
  options,
  scenario,
  ...part(story, ways, answer),
});
