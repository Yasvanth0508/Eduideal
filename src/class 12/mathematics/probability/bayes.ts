import type { Way } from "../shared/exercises";
import { make, type Pair, type Step } from "./ways";

export interface Route {
  /** Letter of the first step in TeX: "E_1". */
  letter: string;
  meaning: string;
  /** First and second fraction in TeX. */
  p: string;
  q: string;
  /** Their product in TeX. */
  product: string;
}
/** Bayes in easy steps: multiply along each way, add, divide. */
export function bayes({
  event,
  routes,
  asked,
  sum,
  result,
  notes = [],
  before = [],
  after,
}: {
  /** What has happened: the event A. */
  event: string;
  routes: Route[];
  asked: number;
  /** Sum of all products: "a + b = c". */
  sum: string;
  /** Division and result. */
  result: string;
  /** Why the numbers are so, for each way. */
  notes?: string[];
  before?: Step[];
  /** Added to the result, for example the option. */
  after?: string;
}): Way {
  const mine = routes[asked];
  const letters: Pair[] = [
    ["A", event],
    ...routes.map(({ letter, meaning }): Pair => [letter, meaning]),
  ];
  const line = ({ letter, p, q, product }: Route) =>
    `$$P(${letter})\\cdot P(A\\mid ${letter}) = ${p}\\cdot ${q} = ${product}$$`;
  const short = ({ p, q, product }: Route) =>
    `$$${p}\\cdot ${q} = ${product}$$`;
  const end = after ? `\n${after}` : "";
  return make(
    "Bayes: one way divided by all ways",
    "Multiply along each way. Add all ways that end with A. Then divide.",
    ["bayes"],
    letters,
    [
      ["Multiply along each way", routes.map(short).join("\n")],
      ["Add all ways with A", `$$P(A) = ${sum}$$`],
      ["Divide", `$$P(${mine.letter}\\mid A) = ${result}$$${end}`],
    ],
    [
      [
        "What do we know, what do we look for?",
        `We know that $A$ has happened: ${event}. We look for $P(${mine.letter}\\mid A)$.`,
      ],
      ...before,
      ...routes.map((route, i): Step => [
        `Way ${i + 1}: ${route.meaning}`,
        `${notes[i] ? `${notes[i]}\n` : ""}${line(route)}`,
      ]),
      [
        "Add all ways that end with A",
        `This is the total probability of $A$:\n$$P(A) = ${sum}$$`,
      ],
      [
        "Divide the asked way by the sum",
        `$$P(${mine.letter}\\mid A) = ${result}$$${end}`,
      ],
    ],
  );
}
