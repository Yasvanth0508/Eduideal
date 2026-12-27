import type { Part, Question } from "../shared/exercises";
import { compare, garden } from "./2d-frames/bars";
import { crowd, type CrowdSpec } from "./2d-frames/crowd";
import { outcomes, type Face } from "./2d-frames/outcomes";
import { picks } from "./2d-frames/picks";
import { DICE, together } from "./2d-frames/spaces";
import { tree, type Branch, type TreeSpec } from "./2d-frames/tree";
import { make, part, question } from "./ways";

const x = String.raw;
/** Is P(A ∩ B) the same as P(A) · P(B)? */
const test = (
  names: [a: string, b: string],
  a: [text: string, value: string],
  b: [text: string, value: string],
  both: [text: string, value: string],
  product: string,
  free: boolean,
) =>
  make(
    "Compare with the product",
    "Independent means: the common probability is exactly the product.",
    ["free"],
    [[`${names[0]}\\cap ${names[1]}`, "both events happen"]],
    [
      [
        "Three probabilities",
        `$$P(${names[0]}) = ${a[1]},\\quad P(${names[1]}) = ${b[1]}$$\n$$P(${names[0]}\\cap ${names[1]}) = ${both[1]}$$`,
      ],
      [
        "Compare",
        `$$P(${names[0]})\\cdot P(${names[1]}) = ${product}$$\n${free ? "It is equal. So they are **independent**." : "It is not equal. So they are **not independent**."}`,
      ],
    ],
    [
      [
        "What must we test?",
        x`Two events are independent, if $P(${names[0]}\cap ${names[1]}) = P(${names[0]})\cdot P(${names[1]})$.`,
      ],
      [`Probability of ${names[0]}`, `${a[0]}\n$$P(${names[0]}) = ${a[1]}$$`],
      [`Probability of ${names[1]}`, `${b[0]}\n$$P(${names[1]}) = ${b[1]}$$`],
      [
        "Probability of both together",
        `${both[0]}\n$$P(${names[0]}\\cap ${names[1]}) = ${both[1]}$$`,
      ],
      ["Product", `$$P(${names[0]})\\cdot P(${names[1]}) = ${product}$$`],
      [
        "Compare",
        free
          ? "Both numbers are the same. So the events are **independent**."
          : "The numbers are different. So the events are **not independent**.",
      ],
    ],
  );
const COIN_DIE: Face[] = ["H", "T"].flatMap((side) =>
  [1, 2, 3, 4, 5, 6].map((die): Face => ({
    kind: "mixed",
    die,
    next: side as "H" | "T",
  })),
);
const COLOURED: Face[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  kind: "dice",
  show: [n],
  tones: [n < 4 ? "#C0222E" : "#15803D"],
}));
const RANKS = [
  "A",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
];
const SUITS = ["♠", "♣", "♥", "♦"];
const CARDS: Face[] = SUITS.flatMap((suit) =>
  RANKS.map((rank): Face => ({ kind: "card", rank, suit })),
);
const rank = (i: number) => RANKS[i % 13];
const suit = (i: number) => SUITS[Math.floor(i / 13)];
const deck = (
  label: string,
  ask: string,
  A: (i: number) => boolean,
  B: (i: number) => boolean,
  names: [string, string],
  shown: [string, string, string, string],
  way: ReturnType<typeof test>,
  free: boolean,
  caption: string,
): Part => ({
  label,
  ask,
  ...part(
    together({
      title: "52 cards",
      faces: CARDS,
      cols: 13,
      phoneCols: 13,
      shape: 0.66,
      A,
      B,
      names,
      shown,
      free,
      caption,
    }),
    way,
    free ? "$E$ and $F$ are independent" : "$E$ and $F$ are not independent",
  ),
});
const people = (
  label: string,
  ask: string,
  spec: Pick<CrowdSpec, "given" | "ask" | "words" | "result" | "end" | "note">,
  base: Pick<CrowdSpec, "a" | "b" | "both" | "total" | "names">,
  way: ReturnType<typeof make>,
  answer: string,
  tests: CrowdSpec["tests"] = [],
): Part => ({
  label,
  ask,
  ...part(
    crowd({ title: `${base.total} children`, ...base, ...spec, tests }),
    way,
    answer,
  ),
});
const Q8 = {
  a: 30,
  b: 40,
  both: 12,
  total: 100,
  names: ["A", "B"] as [string, string],
};
const Q11 = {
  a: 30,
  b: 60,
  both: 18,
  total: 100,
  names: ["A", "B"] as [string, string],
};
const NOTE8 =
  "30 of 100 children have a red shirt (A), 40 have a balloon (B). Independent: 12 have both.";
const NOTE11 =
  "30 of 100 children have a red shirt (A), 60 have a balloon (B). Independent: 18 have both.";
const OR = x`P(A\cup B) = P(A)+P(B)-P(A\cap B)`;

/** Two balls with replacement: 10 black and 8 red balls. */
const balls = (hits: [boolean, boolean, boolean, boolean]): Branch[] => [
  {
    name: "first red",
    icon: { kind: "ball", color: "#DC2626" },
    p: ["4/9", 4 / 9],
    leaves: [
      { name: "red, red", p: ["4/9", 4 / 9], hit: hits[0], product: "16/81" },
      { name: "red, black", p: ["5/9", 5 / 9], hit: hits[1], product: "20/81" },
    ],
  },
  {
    name: "first black",
    icon: { kind: "ball", color: "#1E293B" },
    p: ["5/9", 5 / 9],
    leaves: [
      { name: "black, red", p: ["4/9", 4 / 9], hit: hits[2], product: "20/81" },
      {
        name: "black, black",
        p: ["5/9", 5 / 9],
        hit: hits[3],
        product: "25/81",
      },
    ],
  },
];
const twoBalls = (
  label: string,
  ask: string,
  hits: [boolean, boolean, boolean, boolean],
  hit: string,
  sum: [string, number],
  way: ReturnType<typeof make>,
  answer: string,
): Part => ({
  label,
  ask,
  ...part(
    tree({
      title: "10 black and 8 red balls, with replacement",
      branches: balls(hits),
      hit,
      sum,
      result: sum,
      note: "18 balls: 8 red and 10 black. The ball goes back, so the second draw is like the first one.",
      end: `All ways with “${hit}” are green. Add them.`,
    }),
    way,
    answer,
  ),
});
const solved = (
  hits: [boolean, boolean, boolean, boolean],
): TreeSpec["branches"] => [
  {
    name: "A solves it",
    icon: { kind: "kid", i: 0 },
    p: ["1/2", 0.5],
    leaves: [
      {
        name: "B solves it, too",
        p: ["1/3", 1 / 3],
        hit: hits[0],
        product: "1/6",
      },
      { name: "B does not", p: ["2/3", 2 / 3], hit: hits[1], product: "1/3" },
    ],
  },
  {
    name: "A does not",
    icon: { kind: "kid", i: 1 },
    p: ["1/2", 0.5],
    leaves: [
      { name: "B solves it", p: ["1/3", 1 / 3], hit: hits[2], product: "1/6" },
      {
        name: "nobody solves it",
        p: ["2/3", 2 / 3],
        hit: hits[3],
        product: "1/3",
      },
    ],
  },
];

export const questions132: Question[] = [
  question({
    n: 1,
    ask: x`If $P(A) = \frac35$ and $P(B) = \frac15$, find $P(A\cap B)$ if $A$ and $B$ are independent events.`,
    topic: "A group of 25 children",
    story: crowd({
      title: "25 children: both A and B",
      a: 15,
      b: 5,
      both: 3,
      total: 25,
      names: ["A", "B"],
      given: "all",
      ask: "both",
      words: ["everybody", "with A and B"],
      result: "3/25",
      note: "15 of 25 children have a red shirt (A). 5 have a balloon (B). Independent: also 3/5 of the balloons go to red shirts.",
      end: "3 of 25 children have both: 3/5 · 1/5 = 3/25.",
      tests: [["product", () => (3 / 5) * (1 / 5), () => 3 / 25]],
    }),
    ways: make(
      "Multiply",
      "For independent events simply multiply.",
      ["free"],
      [[x`A\cap B`, "both events happen"]],
      [
        ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B)$$`],
        ["Put in", x`$$\frac35\cdot\frac15 = \frac{3}{25}$$`],
      ],
      [
        [
          "Read the sentence",
          "“Independent” means: one event has no influence on the other one.",
        ],
        ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B)$$`],
        ["Put in", x`$$\frac35\cdot\frac15 = \frac{3}{25}$$`],
      ],
    ),
    answer: x`$\frac{3}{25}$`,
  }),
  question({
    n: 2,
    ask: "Two cards are drawn at random and without replacement from a pack of $52$ playing cards. Find the probability that both the cards are black.",
    topic: "The second card has one card less",
    story: picks({
      title: "Two cards from 52",
      kind: "card",
      good: 26,
      total: 52,
      draws: 2,
      words: ["black", "red"],
      fractions: ["26/52", "25/51"],
      result: ["25/102", 25 / 102],
      note: "Without replacement: the first card does not go back. Then there are only 51 cards, and 25 of them are black.",
      end: "Multiply both fractions: 26/52 · 25/51 = 25/102.",
      kid: 1,
    }),
    ways: make(
      "Multiply step by step",
      "First card, then second card. The second fraction is different.",
      ["both"],
      [
        ["E", "the first card is black"],
        ["F", "the second card is black"],
      ],
      [
        ["First card", x`$$P(E) = \frac{26}{52} = \frac12$$`],
        ["Second card", x`$$P(F\mid E) = \frac{25}{51}$$`],
        ["Multiply", x`$$\frac12\cdot\frac{25}{51} = \frac{25}{102}$$`],
      ],
      [
        [
          "First card",
          x`$26$ of $52$ cards are black:
$$P(E) = \frac{26}{52} = \frac12$$`,
        ],
        [
          "What is left?",
          "Without replacement: one black card is gone. Now there are $51$ cards, and $25$ of them are black.",
        ],
        ["Second card", x`$$P(F\mid E) = \frac{25}{51}$$`],
        [
          "Multiply",
          x`$$P(E\cap F) = \frac12\cdot\frac{25}{51} = \frac{25}{102}$$`,
        ],
      ],
    ),
    answer: x`$\frac{25}{102}$`,
  }),
  question({
    n: 3,
    ask: "A box of oranges is inspected by examining three randomly selected oranges drawn without replacement. If all the three oranges are good, the box is approved for sale, otherwise, it is rejected. Find the probability that a box containing $15$ oranges out of which $12$ are good and $3$ are bad ones will be approved for sale.",
    topic: "Three good oranges, one after the other",
    story: picks({
      title: "15 oranges: 12 good, 3 bad",
      kind: "orange",
      good: 12,
      total: 15,
      draws: 3,
      words: ["good", "bad"],
      fractions: ["12/15", "11/14", "10/13"],
      result: ["44/91", 44 / 91],
      note: "Each good orange that is taken out is missing in the next step. So both numbers get smaller.",
      end: "Multiply the three fractions: 12/15 · 11/14 · 10/13 = 44/91.",
      kid: 2,
    }),
    ways: make(
      "Multiply three fractions",
      "Good and good and good: multiply. Each time one orange is missing.",
      [
        [
          x`P(E\cap F\cap G) = P(E)\cdot P(F\mid E)\cdot P(G\mid E\cap F)`,
          "Multiplication rule for three steps.",
        ],
      ],
      [["E,\\ F,\\ G", "first, second and third orange is good"]],
      [
        [
          "Three fractions",
          x`$$\frac{12}{15},\quad\frac{11}{14},\quad\frac{10}{13}$$`,
        ],
        [
          "Multiply",
          x`$$\frac{12}{15}\cdot\frac{11}{14}\cdot\frac{10}{13} = \frac{44}{91}$$`,
        ],
      ],
      [
        ["When is the box approved?", "Only if all three oranges are good."],
        ["First orange", x`$$\frac{12}{15} = \frac45$$`],
        [
          "Second orange",
          x`Now $14$ oranges are left, and $11$ are good:
$$\frac{11}{14}$$`,
        ],
        [
          "Third orange",
          x`Now $13$ oranges are left, and $10$ are good:
$$\frac{10}{13}$$`,
        ],
        [
          "Multiply",
          x`$$\frac45\cdot\frac{11}{14}\cdot\frac{10}{13} = \frac{440}{910} = \frac{44}{91}$$`,
        ],
      ],
    ),
    answer: x`$\frac{44}{91}$`,
  }),
  question({
    n: 4,
    ask: "A fair coin and an unbiased die are tossed. Let $A$ be the event ‘head appears on the coin’ and $B$ be the event ‘$3$ on the die’. Check whether $A$ and $B$ are independent events or not.",
    topic: "Does the coin know the die?",
    story: together({
      title: "One coin and one die",
      faces: COIN_DIE,
      cols: 3,
      phoneCols: 3,
      shape: 1.6,
      A: (i) => i < 6,
      B: (i) => i % 6 === 2,
      names: ["head", "3 on the die"],
      shown: ["6/12", "2/12", "1/12", "1/12"],
      free: true,
      caption:
        "Only (3, H) belongs to both: 1/12. This is exactly 1/2 · 1/6. So they are independent.",
    }),
    ways: test(
      ["A", "B"],
      ["$6$ of $12$ results have a head.", x`\frac{6}{12} = \frac12`],
      ["$2$ of $12$ results have a $3$.", x`\frac{2}{12} = \frac16`],
      ["Only $(H, 3)$ belongs to both.", x`\frac{1}{12}`],
      x`\frac12\cdot\frac16 = \frac{1}{12}`,
      true,
    ),
    answer: "$A$ and $B$ are independent",
  }),
  question({
    n: 5,
    ask: "A die marked $1, 2, 3$ in red and $4, 5, 6$ in green is tossed. Let $A$ be the event, ‘the number is even,’ and $B$ be the event, ‘the number is red’. Are $A$ and $B$ independent?",
    topic: "Even and red",
    story: together({
      title: "1, 2, 3 are red. 4, 5, 6 are green",
      faces: COLOURED,
      cols: 3,
      A: (i) => i % 2 === 1,
      B: (i) => i < 3,
      names: ["even", "red"],
      shown: ["1/2", "1/2", "1/4", "1/6"],
      free: false,
      caption:
        "Only the 2 is even and red: 1/6. But the product is 1/4. So they are not independent.",
    }),
    ways: test(
      ["A", "B"],
      ["Even numbers: $2, 4, 6$.", x`\frac36 = \frac12`],
      ["Red numbers: $1, 2, 3$.", x`\frac36 = \frac12`],
      ["Even and red: only $2$.", x`\frac16`],
      x`\frac12\cdot\frac12 = \frac14`,
      false,
    ),
    answer: "$A$ and $B$ are not independent",
  }),
  question({
    n: 6,
    ask: x`Let $E$ and $F$ be events with $P(E) = \frac35$, $P(F) = \frac{3}{10}$ and $P(E\cap F) = \frac15$. Are $E$ and $F$ independent?`,
    topic: "Two bars, two lengths",
    story: compare({
      title: "Product and real value",
      rows: [
        { name: "P(E)", show: "3/5", value: 3 / 5, color: "#B45309" },
        { name: "P(F)", show: "3/10", value: 3 / 10, color: "#1D4ED8" },
        { name: "P(E) · P(F)", show: "9/50", value: 9 / 50, color: "#334155" },
        { name: "P(E ∩ F)", show: "10/50", value: 1 / 5, color: "#C0222E" },
      ],
      cards: [
        { name: "product", value: "9/50", color: "#334155" },
        { name: "really both", value: "10/50", color: "#C0222E" },
        { name: "independent?", value: "no", color: "#C0222E" },
      ],
      note: "First the two single events, then their product, then the real common probability.",
      end: "The last two bars are not equally long: 9/50 and 10/50. So they are not independent.",
      tests: [["product", () => (3 / 5) * (3 / 10), () => 9 / 50]],
    }),
    ways: test(
      ["E", "F"],
      ["It is given.", x`\frac35`],
      ["It is given.", x`\frac{3}{10}`],
      ["It is given.", x`\frac15 = \frac{10}{50}`],
      x`\frac35\cdot\frac{3}{10} = \frac{9}{50}`,
      false,
    ),
    answer: "$E$ and $F$ are not independent",
  }),
  {
    n: 7,
    ask: x`Given that the events $A$ and $B$ are such that $P(A) = \frac12$, $P(A\cup B) = \frac35$ and $P(B) = p$. Find $p$ if they are`,
    topic: "Ten children, two cases",
    parts: [
      people(
        "(i)",
        "mutually exclusive",
        {
          given: "all",
          ask: "b",
          words: ["everybody", "with B"],
          result: "1/10",
          note: "5 of 10 children have a red shirt (A). 6 children have something. Nobody has both.",
          end: "6 children have something, 5 of them a red shirt. So only 1 child has a balloon: p = 1/10.",
        },
        { a: 5, b: 1, both: 0, total: 10, names: ["A", "B"] },
        make(
          "No common part",
          "Mutually exclusive: both never happen together.",
          ["either"],
          [[x`A\cap B = \phi`, "nothing in common: mutually exclusive"]],
          [
            ["Common part is 0", x`$$\frac35 = \frac12+p-0$$`],
            ["Solve", x`$$p = \frac35-\frac12 = \frac{1}{10}$$`],
          ],
          [
            [
              "What does mutually exclusive mean?",
              x`Both events can not happen together:
$$P(A\cap B) = 0$$`,
            ],
            ["Rule for “or”", `$$${OR}$$`],
            ["Put in", x`$$\frac35 = \frac12+p-0$$`],
            [
              "Solve",
              x`$$p = \frac35-\frac12 = \frac{6}{10}-\frac{5}{10} = \frac{1}{10}$$`,
            ],
          ],
        ),
        x`$p = \frac{1}{10}$`,
        [["sum", () => 1 / 2 + 1 / 10, () => 3 / 5]],
      ),
      people(
        "(ii)",
        "independent",
        {
          given: "all",
          ask: "b",
          words: ["everybody", "with B"],
          result: "1/5",
          note: "5 of 10 children have a red shirt (A). 6 children have something. A and B are independent.",
          end: "2 children have a balloon, and exactly half of them have a red shirt: p = 2/10 = 1/5.",
        },
        { a: 5, b: 2, both: 1, total: 10, names: ["A", "B"] },
        make(
          "The common part is the product",
          "Independent: write the product for the common part.",
          ["either", "free"],
          [["p", "the probability of B that we look for"]],
          [
            ["Common part", x`$$P(A\cap B) = \frac12\cdot p$$`],
            ["Equation", x`$$\frac35 = \frac12+p-\frac12p$$`],
            ["Solve", x`$$\frac12p = \frac{1}{10},\quad p = \frac15$$`],
          ],
          [
            [
              "What does independent mean?",
              x`$$P(A\cap B) = P(A)\cdot P(B) = \frac12p$$`,
            ],
            ["Rule for “or”", x`$$\frac35 = \frac12+p-\frac12p$$`],
            [
              "Put the parts with p together",
              x`$$p-\frac12p = \frac12p$$
$$\frac35-\frac12 = \frac12p$$`,
            ],
            [
              "Solve",
              x`$$\frac{1}{10} = \frac12p$$
$$p = \frac{2}{10} = \frac15$$`,
            ],
          ],
        ),
        x`$p = \frac15$`,
        [["sum", () => 1 / 2 + 1 / 5 - 1 / 10, () => 3 / 5]],
      ),
    ],
  },
  {
    n: 8,
    ask: "Let $A$ and $B$ be independent events with $P(A) = 0.3$ and $P(B) = 0.4$. Find",
    topic: "100 children, independent events",
    parts: [
      people(
        "(i)",
        x`$P(A\cap B)$`,
        {
          given: "all",
          ask: "both",
          words: ["everybody", "with A and B"],
          result: "0.12",
          note: NOTE8,
          end: "12 of 100 children have both: 0.3 · 0.4 = 0.12.",
        },
        Q8,
        make(
          "Multiply",
          "For independent events simply multiply.",
          ["free"],
          [[x`A\cap B`, "both events happen"]],
          [
            ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B)$$`],
            ["Put in", x`$$0.3\times 0.4 = 0.12$$`],
          ],
          [
            [
              "Independent",
              "One event has no influence on the other one. So we may multiply.",
            ],
            ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B)$$`],
            ["Put in", x`$$0.3\times 0.4 = 0.12$$`],
          ],
        ),
        "$0.12$",
        [["product", () => 0.3 * 0.4, () => 0.12]],
      ),
      people(
        "(ii)",
        x`$P(A\cup B)$`,
        {
          given: "all",
          ask: "union",
          words: ["everybody", "with A or B"],
          result: "0.58",
          note: NOTE8,
          end: "30 + 40 − 12 = 58 children have at least one of both.",
        },
        Q8,
        make(
          "Rule for “or”",
          "Add both, and take the common part away once.",
          ["either"],
          [[x`A\cup B`, "at least one of both events happens"]],
          [
            ["Rule", `$$${OR}$$`],
            ["Put in", x`$$0.3+0.4-0.12 = 0.58$$`],
          ],
          [
            ["Common part from (i)", x`$$P(A\cap B) = 0.12$$`],
            ["Rule", `$$${OR}$$`],
            ["Put in", x`$$0.3+0.4-0.12 = 0.58$$`],
          ],
        ),
        "$0.58$",
        [["sum", () => 0.3 + 0.4 - 0.12, () => 0.58]],
      ),
      people(
        "(iii)",
        x`$P(A\mid B)$`,
        {
          given: "b",
          ask: "a",
          words: ["children with B", "of them with A"],
          result: "0.3",
          note: NOTE8,
          end: "12 of 40 children with a balloon have a red shirt: 0.3. This is the same as P(A).",
        },
        Q8,
        make(
          "Independent: nothing changes",
          "If B has no influence, P(A | B) is just P(A).",
          ["given"],
          [[x`P(A\mid B)`, "probability of A, if B has happened"]],
          [
            ["Divide", x`$$\frac{P(A\cap B)}{P(B)} = \frac{0.12}{0.4} = 0.3$$`],
            ["Compare", "This is $P(A)$ again."],
          ],
          [
            ["Formula", x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)}$$`],
            ["Put in", x`$$\frac{0.12}{0.4} = 0.3$$`],
            [
              "Compare",
              "It is the same as $P(A) = 0.3$. That is what independent means: $B$ has no influence on $A$.",
            ],
          ],
        ),
        "$0.3$",
        [["ratio", () => 0.12 / 0.4, () => 0.3]],
      ),
      people(
        "(iv)",
        x`$P(B\mid A)$`,
        {
          given: "a",
          ask: "b",
          words: ["children with A", "of them with B"],
          result: "0.4",
          note: NOTE8,
          end: "12 of 30 children with a red shirt have a balloon: 0.4. This is the same as P(B).",
        },
        Q8,
        make(
          "Independent: nothing changes",
          "If A has no influence, P(B | A) is just P(B).",
          ["given"],
          [[x`P(B\mid A)`, "probability of B, if A has happened"]],
          [
            ["Divide", x`$$\frac{P(A\cap B)}{P(A)} = \frac{0.12}{0.3} = 0.4$$`],
            ["Compare", "This is $P(B)$ again."],
          ],
          [
            ["Formula", x`$$P(B\mid A) = \frac{P(A\cap B)}{P(A)}$$`],
            ["Put in", x`$$\frac{0.12}{0.3} = 0.4$$`],
            [
              "Compare",
              "It is the same as $P(B) = 0.4$. $A$ has no influence on $B$.",
            ],
          ],
        ),
        "$0.4$",
        [["ratio", () => 0.12 / 0.3, () => 0.4]],
      ),
    ],
  },
  question({
    n: 9,
    ask: x`If $A$ and $B$ are two events such that $P(A) = \frac14$, $P(B) = \frac12$ and $P(A\cap B) = \frac18$, find $P(\text{not }A\text{ and not }B)$.`,
    topic: "Children without anything",
    story: crowd({
      title: "8 children: neither A nor B",
      a: 2,
      b: 4,
      both: 1,
      total: 8,
      names: ["A", "B"],
      given: "all",
      ask: "neither",
      words: ["everybody", "without A and B"],
      result: "3/8",
      note: "2 of 8 children have a red shirt (A), 4 have a balloon (B), 1 has both.",
      end: "5 children have something. 3 of 8 have nothing: 3/8.",
      tests: [["rest", () => 1 - (1 / 4 + 1 / 2 - 1 / 8), () => 3 / 8]],
    }),
    ways: make(
      "1 minus “A or B”",
      "“Not A and not B” is the rest outside of both.",
      ["either", "noneOf"],
      [["A'\\cap B'", "neither A nor B happens"]],
      [
        ["A or B", x`$$\frac14+\frac12-\frac18 = \frac58$$`],
        ["The rest", x`$$1-\frac58 = \frac38$$`],
      ],
      [
        [
          "What do we look for?",
          "Children with no red shirt **and** no balloon. This is the opposite of “$A$ or $B$”.",
        ],
        [
          "A or B",
          x`$$P(A\cup B) = \frac14+\frac12-\frac18$$
$$= \frac28+\frac48-\frac18 = \frac58$$`,
        ],
        ["1 minus this", x`$$P(A'\cap B') = 1-\frac58 = \frac38$$`],
      ],
    ),
    answer: x`$\frac38$`,
  }),
  question({
    n: 10,
    ask: x`Events $A$ and $B$ are such that $P(A) = \frac12$, $P(B) = \frac{7}{12}$ and $P(\text{not }A\text{ or not }B) = \frac14$. State whether $A$ and $B$ are independent?`,
    topic: "Compare two bars",
    story: compare({
      title: "Product and common probability",
      rows: [
        { name: "P(A)", show: "1/2", value: 1 / 2, color: "#B45309" },
        { name: "P(B)", show: "7/12", value: 7 / 12, color: "#1D4ED8" },
        { name: "P(A) · P(B)", show: "7/24", value: 7 / 24, color: "#334155" },
        {
          name: "P(A ∩ B) = 1 − 1/4",
          show: "3/4",
          value: 3 / 4,
          color: "#C0222E",
        },
      ],
      cards: [
        { name: "product", value: "7/24", color: "#334155" },
        { name: "1 − 1/4", value: "3/4", color: "#C0222E" },
        { name: "independent?", value: "no", color: "#C0222E" },
      ],
      note: "“Not A or not B” is the opposite of “A and B”. So P(A ∩ B) = 1 − 1/4.",
      end: "The last two bars are not equally long: 7/24 and 3/4. So they are not independent.",
      tests: [["product", () => (1 / 2) * (7 / 12), () => 7 / 24]],
    }),
    ways: make(
      "First find P(A and B), then compare",
      "“Not A or not B” is the opposite of “A and B”.",
      [
        "free",
        [
          "P(A'\\cup B') = 1-P(A\\cap B)",
          "Not A or not B: everything except the common part.",
        ],
      ],
      [[x`A\cap B`, "both events happen"]],
      [
        ["Common part", x`$$P(A\cap B) = 1-\frac14 = \frac34$$`],
        ["Product", x`$$\frac12\cdot\frac{7}{12} = \frac{7}{24}$$`],
        [
          "Compare",
          x`$$\frac34\ne\frac{7}{24}$$
They are **not independent**.`,
        ],
      ],
      [
        [
          "Read the third fact",
          x`“Not $A$ or not $B$” means: not both together.
$$P(A'\cup B') = 1-P(A\cap B)$$`,
        ],
        ["Common part", x`$$P(A\cap B) = 1-\frac14 = \frac34$$`],
        [
          "Product",
          x`$$P(A)\cdot P(B) = \frac12\cdot\frac{7}{12} = \frac{7}{24}$$`,
        ],
        [
          "Compare",
          x`$$\frac34 = \frac{18}{24}\ne\frac{7}{24}$$
So $A$ and $B$ are **not independent**.`,
        ],
        [
          "Note",
          x`The numbers of the book can not really happen together, because $P(A\cap B)$ can never be larger than $P(A) = \frac12$. But the answer to the question stays the same.`,
        ],
      ],
    ),
    answer: "$A$ and $B$ are not independent",
  }),
  {
    n: 11,
    ask: "Given two independent events $A$ and $B$ such that $P(A) = 0.3$, $P(B) = 0.6$. Find",
    topic: "Four parts of a group",
    parts: [
      people(
        "(i)",
        x`$P(A\text{ and }B)$`,
        {
          given: "all",
          ask: "both",
          words: ["everybody", "with A and B"],
          result: "0.18",
          note: NOTE11,
          end: "18 of 100 children have both: 0.3 · 0.6 = 0.18.",
        },
        Q11,
        make(
          "Multiply",
          "For independent events simply multiply.",
          ["free"],
          [[x`A\cap B`, "both events happen"]],
          [
            ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B)$$`],
            ["Put in", x`$$0.3\times 0.6 = 0.18$$`],
          ],
          [
            [
              "Independent",
              "One event has no influence on the other one. So we may multiply.",
            ],
            ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B)$$`],
            ["Put in", x`$$0.3\times 0.6 = 0.18$$`],
          ],
        ),
        "$0.18$",
        [["product", () => 0.3 * 0.6, () => 0.18]],
      ),
      people(
        "(ii)",
        x`$P(A\text{ and not }B)$`,
        {
          given: "all",
          ask: "onlyA",
          words: ["everybody", "with A, without B"],
          result: "0.12",
          note: NOTE11,
          end: "30 children have a red shirt, 18 of them also a balloon. So 12 have only a red shirt.",
        },
        Q11,
        make(
          "Multiply with the opposite",
          "If A and B are independent, A and “not B” are independent, too.",
          ["not", "free"],
          [["B'", "B does not happen"]],
          [
            ["Not B", x`$$P(B') = 1-0.6 = 0.4$$`],
            ["Multiply", x`$$0.3\times 0.4 = 0.12$$`],
          ],
          [
            ["Opposite of B", x`$$P(B') = 1-0.6 = 0.4$$`],
            [
              "Also independent",
              "$A$ and $B'$ are independent, too. So we may multiply.",
            ],
            ["Multiply", x`$$P(A\cap B') = 0.3\times 0.4 = 0.12$$`],
          ],
        ),
        "$0.12$",
        [["product", () => 0.3 * 0.4, () => 0.12]],
      ),
      people(
        "(iii)",
        x`$P(A\text{ or }B)$`,
        {
          given: "all",
          ask: "union",
          words: ["everybody", "with A or B"],
          result: "0.72",
          note: NOTE11,
          end: "30 + 60 − 18 = 72 children have at least one of both.",
        },
        Q11,
        make(
          "Rule for “or”",
          "Add both, and take the common part away once.",
          ["either"],
          [[x`A\cup B`, "at least one of both events happens"]],
          [
            ["Rule", `$$${OR}$$`],
            ["Put in", x`$$0.3+0.6-0.18 = 0.72$$`],
          ],
          [
            ["Common part from (i)", x`$$P(A\cap B) = 0.18$$`],
            ["Rule", `$$${OR}$$`],
            ["Put in", x`$$0.3+0.6-0.18 = 0.72$$`],
          ],
        ),
        "$0.72$",
        [["sum", () => 0.3 + 0.6 - 0.18, () => 0.72]],
      ),
      people(
        "(iv)",
        x`$P(\text{neither }A\text{ nor }B)$`,
        {
          given: "all",
          ask: "neither",
          words: ["everybody", "without A and B"],
          result: "0.28",
          note: NOTE11,
          end: "72 children have something. The other 28 have nothing.",
        },
        Q11,
        make(
          "1 minus “A or B”",
          "Neither – nor is the rest.",
          ["noneOf"],
          [["A'\\cap B'", "neither A nor B happens"]],
          [
            ["Use part (iii)", x`$$1-P(A\cup B) = 1-0.72$$`],
            ["Result", "$$1-0.72 = 0.28$$"],
          ],
          [
            ["What do we look for?", "The rest: no red shirt and no balloon."],
            ["Use part (iii)", x`$$1-P(A\cup B) = 1-0.72 = 0.28$$`],
            [
              "Check with the product",
              x`$$P(A')\cdot P(B') = 0.7\times 0.4 = 0.28$$`,
            ],
          ],
        ),
        "$0.28$",
        [["product", () => 0.7 * 0.4, () => 0.28]],
      ),
    ],
  },
  question({
    n: 12,
    ask: "A die is tossed thrice. Find the probability of getting an odd number at least once.",
    topic: "Only one way without an odd number",
    story: outcomes({
      title: "Odd (O) or even (E), three times",
      faces: ["OOO", "OOE", "OEO", "OEE", "EOO", "EOE", "EEO", "EEE"].map(
        (show): Face => ({
          kind: "text",
          show: [...show].join(" "),
          tone: show === "EEE" ? "#C0222E" : "#15803D",
        }),
      ),
      cols: 2,
      shape: 1.9,
      levels: [
        {
          name: "all results",
          caption:
            "O is an odd number (1, 3, 5), E is an even number (2, 4, 6). Both have the probability 1/2.",
        },
        {
          name: "no odd number",
          keep: (i) => i === 7,
          caption:
            "Only one way has no odd number: even, even, even. Its probability is 1/8.",
        },
        {
          name: "at least one",
          keep: (i) => i !== 7,
          mark: (i) => i !== 7,
          caption:
            "All other 7 ways have at least one odd number: 1 − 1/8 = 7/8.",
        },
      ],
      cards: [
        { name: "all ways", value: "8", from: 0, color: "#334155" },
        { name: "no odd number", value: "1/8", from: 1, color: "#C0222E" },
        { name: "at least one odd", value: "7/8", from: 2, ok: true },
      ],
      tests: [["opposite", () => 1 - 0.5 ** 3, () => 7 / 8]],
    }),
    ways: make(
      "Go over the opposite event",
      "“At least once” is the opposite of “never”.",
      ["not", "free"],
      [
        ["E", "at least one odd number"],
        ["E'", "never an odd number: three times even"],
      ],
      [
        ["Three times even", x`$$\frac12\cdot\frac12\cdot\frac12 = \frac18$$`],
        ["Opposite", x`$$1-\frac18 = \frac78$$`],
      ],
      [
        [
          "Opposite event",
          "“At least once” has many ways. The opposite has only one: **never**. So take this one.",
        ],
        [
          "Even in one throw",
          x`Even numbers are $2$, $4$ and $6$:
$$\frac36 = \frac12$$`,
        ],
        [
          "Three times even",
          x`The throws are independent. So multiply:
$$\frac12\cdot\frac12\cdot\frac12 = \frac18$$`,
        ],
        ["Back to the question", x`$$1-\frac18 = \frac78$$`],
      ],
    ),
    answer: x`$\frac78$`,
  }),
  {
    n: 13,
    ask: "Two balls are drawn at random with replacement from a box containing $10$ black and $8$ red balls. Find the probability that",
    topic: "The ball goes back into the box",
    parts: [
      twoBalls(
        "(i)",
        "both balls are red.",
        [true, false, false, false],
        "both red",
        ["16/81", 16 / 81],
        make(
          "Multiply along the way",
          "With replacement nothing changes for the second ball.",
          ["free"],
          [["R", "red ball"]],
          [
            ["Red in one draw", x`$$\frac{8}{18} = \frac49$$`],
            ["Two times", x`$$\frac49\cdot\frac49 = \frac{16}{81}$$`],
          ],
          [
            ["All balls", "$10+8 = 18$ balls."],
            ["First ball red", x`$$\frac{8}{18} = \frac49$$`],
            [
              "Second ball red",
              x`The first ball goes back. So it is again $\frac49$.`,
            ],
            ["Multiply", x`$$\frac49\cdot\frac49 = \frac{16}{81}$$`],
          ],
        ),
        x`$\frac{16}{81}$`,
      ),
      twoBalls(
        "(ii)",
        "first ball is black and second is red.",
        [false, false, true, false],
        "black, then red",
        ["20/81", 20 / 81],
        make(
          "Multiply along the way",
          "First black, then red.",
          ["free"],
          [["B,\\ R", "black ball, red ball"]],
          [
            [
              "Both fractions",
              x`$$\frac{10}{18} = \frac59,\quad\frac{8}{18} = \frac49$$`,
            ],
            ["Multiply", x`$$\frac59\cdot\frac49 = \frac{20}{81}$$`],
          ],
          [
            ["First ball black", x`$$\frac{10}{18} = \frac59$$`],
            [
              "Second ball red",
              x`The first ball goes back. So there are $18$ balls again:
$$\frac{8}{18} = \frac49$$`,
            ],
            ["Multiply", x`$$\frac59\cdot\frac49 = \frac{20}{81}$$`],
          ],
        ),
        x`$\frac{20}{81}$`,
      ),
      twoBalls(
        "(iii)",
        "one of them is black and other is red.",
        [false, true, true, false],
        "one of each",
        ["40/81", 40 / 81],
        make(
          "Two ways: add them",
          "Black first or red first. Both ways are right.",
          ["free"],
          [["B,\\ R", "black ball, red ball"]],
          [
            [
              "Two ways",
              x`$$BR:\ \frac59\cdot\frac49 = \frac{20}{81}$$
$$RB:\ \frac49\cdot\frac59 = \frac{20}{81}$$`,
            ],
            ["Add", x`$$\frac{20}{81}+\frac{20}{81} = \frac{40}{81}$$`],
          ],
          [
            [
              "Which ways are right?",
              "The order is not given. So there are two ways: first black, then red **or** first red, then black.",
            ],
            ["Black, then red", x`$$\frac59\cdot\frac49 = \frac{20}{81}$$`],
            ["Red, then black", x`$$\frac49\cdot\frac59 = \frac{20}{81}$$`],
            [
              "Add both ways",
              x`$$\frac{20}{81}+\frac{20}{81} = \frac{40}{81}$$`,
            ],
          ],
        ),
        x`$\frac{40}{81}$`,
      ),
    ],
  },
  {
    n: 14,
    ask: x`Probability of solving specific problem independently by $A$ and $B$ are $\frac12$ and $\frac13$ respectively. If both try to solve the problem independently, find the probability that`,
    topic: "Two students, one problem",
    parts: [
      {
        label: "(i)",
        ask: "the problem is solved",
        ...part(
          tree({
            title: "Is the problem solved?",
            branches: solved([true, true, true, false]),
            hit: "solved",
            sum: ["2/3", 2 / 3],
            result: ["2/3", 2 / 3],
            note: "A solves it with 1/2, B with 1/3. Each works alone.",
            end: "In three of four ways the problem is solved: 1/6 + 1/3 + 1/6 = 2/3.",
          }),
          make(
            "Go over the opposite event",
            "The problem is not solved only if both fail.",
            ["not", "free"],
            [["A',\\ B'", "A does not solve it, B does not solve it"]],
            [
              ["Nobody solves it", x`$$\frac12\cdot\frac23 = \frac13$$`],
              ["Opposite", x`$$1-\frac13 = \frac23$$`],
            ],
            [
              [
                "When is it solved?",
                "If at least one of them solves it. The opposite: nobody solves it.",
              ],
              [
                "A fails, B fails",
                x`$$1-\frac12 = \frac12,\quad 1-\frac13 = \frac23$$`,
              ],
              [
                "Nobody solves it",
                x`Both work independently. So multiply:
$$\frac12\cdot\frac23 = \frac13$$`,
              ],
              ["Solved", x`$$1-\frac13 = \frac23$$`],
            ],
          ),
          x`$\frac23$`,
        ),
      },
      {
        label: "(ii)",
        ask: "exactly one of them solves the problem.",
        ...part(
          tree({
            title: "Exactly one student solves it",
            branches: solved([false, true, true, false]),
            hit: "exactly one",
            sum: ["1/2", 1 / 2],
            result: ["1/2", 1 / 2],
            note: "A solves it with 1/2, B with 1/3. Each works alone.",
            end: "Two ways are right: only A, or only B. 1/3 + 1/6 = 1/2.",
          }),
          make(
            "Two ways: add them",
            "Only A solves it, or only B solves it.",
            ["free"],
            [["A',\\ B'", "A does not solve it, B does not solve it"]],
            [
              [
                "Two ways",
                x`$$P(A)\cdot P(B') = \frac12\cdot\frac23 = \frac13$$
$$P(A')\cdot P(B) = \frac12\cdot\frac13 = \frac16$$`,
              ],
              ["Add", x`$$\frac13+\frac16 = \frac12$$`],
            ],
            [
              [
                "Which ways are right?",
                "$A$ solves it and $B$ fails, **or** $A$ fails and $B$ solves it.",
              ],
              ["Only A", x`$$\frac12\cdot\frac23 = \frac13$$`],
              ["Only B", x`$$\frac12\cdot\frac13 = \frac16$$`],
              [
                "Add both ways",
                x`$$\frac13+\frac16 = \frac26+\frac16 = \frac12$$`,
              ],
            ],
          ),
          x`$\frac12$`,
        ),
      },
    ],
  },
  {
    n: 15,
    ask: "One card is drawn at random from a well shuffled deck of $52$ cards. In which of the following cases are the events $E$ and $F$ independent?",
    topic: "A table with 52 cards",
    parts: [
      deck(
        "(i)",
        "$E$: ‘the card drawn is a spade’, $F$: ‘the card drawn is an ace’",
        (i) => suit(i) === "♠",
        (i) => rank(i) === "A",
        ["spade ♠", "ace"],
        ["1/4", "1/13", "1/52", "1/52"],
        test(
          ["E", "F"],
          ["$13$ of $52$ cards are spades.", x`\frac{13}{52} = \frac14`],
          ["$4$ of $52$ cards are aces.", x`\frac{4}{52} = \frac{1}{13}`],
          ["Only one card is the ace of spades.", x`\frac{1}{52}`],
          x`\frac14\cdot\frac{1}{13} = \frac{1}{52}`,
          true,
        ),
        true,
        "Only the ace of spades belongs to both: 1/52. This is exactly the product. So they are independent.",
      ),
      deck(
        "(ii)",
        "$E$: ‘the card drawn is black’, $F$: ‘the card drawn is a king’",
        (i) => i < 26,
        (i) => rank(i) === "K",
        ["black", "king"],
        ["1/2", "1/13", "1/26", "2/52"],
        test(
          ["E", "F"],
          ["$26$ of $52$ cards are black.", x`\frac{26}{52} = \frac12`],
          ["$4$ of $52$ cards are kings.", x`\frac{4}{52} = \frac{1}{13}`],
          ["Two kings are black.", x`\frac{2}{52} = \frac{1}{26}`],
          x`\frac12\cdot\frac{1}{13} = \frac{1}{26}`,
          true,
        ),
        true,
        "Two black kings belong to both: 2/52 = 1/26. This is exactly the product. So they are independent.",
      ),
      deck(
        "(iii)",
        "$E$: ‘the card drawn is a king or queen’, $F$: ‘the card drawn is a queen or jack’",
        (i) => "KQ".includes(rank(i)),
        (i) => "QJ".includes(rank(i)),
        ["king or queen", "queen or jack"],
        ["2/13", "2/13", "4/169", "1/13"],
        test(
          ["E", "F"],
          ["$4$ kings and $4$ queens.", x`\frac{8}{52} = \frac{2}{13}`],
          ["$4$ queens and $4$ jacks.", x`\frac{8}{52} = \frac{2}{13}`],
          ["The $4$ queens belong to both.", x`\frac{4}{52} = \frac{1}{13}`],
          x`\frac{2}{13}\cdot\frac{2}{13} = \frac{4}{169}`,
          false,
        ),
        false,
        "The 4 queens belong to both: 1/13. But the product is only 4/169. So they are not independent.",
      ),
    ],
  },
  {
    n: 16,
    ask: x`In a hostel, $60\%$ of the students read Hindi newspaper, $40\%$ read English newspaper and $20\%$ read both Hindi and English newspapers. A student is selected at random.`,
    topic: "Newspapers in a hostel",
    parts: [
      people(
        "(a)",
        "Find the probability that she reads neither Hindi nor English newspapers.",
        {
          given: "all",
          ask: "neither",
          words: ["all students", "no newspaper"],
          result: "1/5",
          note: "10 students: 6 read Hindi (red shirt), 4 read English (balloon), 2 read both.",
          end: "8 students read something. 2 of 10 read nothing: 1/5.",
        },
        {
          a: 6,
          b: 4,
          both: 2,
          total: 10,
          names: ["reads Hindi", "reads English"],
        },
        make(
          "1 minus “Hindi or English”",
          "Neither – nor is the rest.",
          ["either", "noneOf"],
          [["H,\\ E", "reads Hindi, reads English"]],
          [
            ["Hindi or English", x`$$0.6+0.4-0.2 = 0.8$$`],
            ["The rest", x`$$1-0.8 = 0.2 = \frac15$$`],
          ],
          [
            [
              "Write the numbers",
              x`$$P(H) = 0.6,\quad P(E) = 0.4$$
$$P(H\cap E) = 0.2$$`,
            ],
            ["Hindi or English", x`$$P(H\cup E) = 0.6+0.4-0.2 = 0.8$$`],
            ["Neither of both", x`$$1-0.8 = 0.2 = \frac15$$`],
          ],
        ),
        x`$\frac15$`,
        [["rest", () => 1 - 0.8, () => 1 / 5]],
      ),
      people(
        "(b)",
        "If she reads Hindi newspaper, find the probability that she reads English newspaper.",
        {
          given: "a",
          ask: "b",
          words: ["read Hindi", "of them English"],
          result: "1/3",
          note: "10 students: 6 read Hindi (red shirt), 4 read English (balloon), 2 read both.",
          end: "6 students read Hindi. 2 of them also read English: 2/6 = 1/3.",
        },
        {
          a: 6,
          b: 4,
          both: 2,
          total: 10,
          names: ["reads Hindi", "reads English"],
        },
        make(
          "Hindi is given",
          "“If she reads Hindi” means: only the Hindi readers count.",
          ["given"],
          [["H,\\ E", "reads Hindi, reads English"]],
          [
            ["Formula", x`$$P(E\mid H) = \frac{P(E\cap H)}{P(H)}$$`],
            ["Put in", x`$$\frac{0.2}{0.6} = \frac13$$`],
          ],
          [
            [
              "What is given?",
              "She reads Hindi. So $P(H) = 0.6$ stands below.",
            ],
            ["Formula", x`$$P(E\mid H) = \frac{P(E\cap H)}{P(H)}$$`],
            ["Put in", x`$$\frac{0.2}{0.6} = \frac26 = \frac13$$`],
          ],
        ),
        x`$\frac13$`,
        [["ratio", () => 0.2 / 0.6, () => 1 / 3]],
      ),
      people(
        "(c)",
        "If she reads English newspaper, find the probability that she reads Hindi newspaper.",
        {
          given: "b",
          ask: "a",
          words: ["read English", "of them Hindi"],
          result: "1/2",
          note: "10 students: 6 read Hindi (red shirt), 4 read English (balloon), 2 read both.",
          end: "4 students read English. 2 of them also read Hindi: 2/4 = 1/2.",
        },
        {
          a: 6,
          b: 4,
          both: 2,
          total: 10,
          names: ["reads Hindi", "reads English"],
        },
        make(
          "English is given",
          "“If she reads English” means: only the English readers count.",
          ["given"],
          [["H,\\ E", "reads Hindi, reads English"]],
          [
            ["Formula", x`$$P(H\mid E) = \frac{P(E\cap H)}{P(E)}$$`],
            ["Put in", x`$$\frac{0.2}{0.4} = \frac12$$`],
          ],
          [
            [
              "What is given?",
              "She reads English. So $P(E) = 0.4$ stands below.",
            ],
            ["Formula", x`$$P(H\mid E) = \frac{P(E\cap H)}{P(E)}$$`],
            ["Put in", x`$$\frac{0.2}{0.4} = \frac24 = \frac12$$`],
          ],
        ),
        x`$\frac12$`,
        [["ratio", () => 0.2 / 0.4, () => 1 / 2]],
      ),
    ],
  },
  question({
    n: 17,
    ask: "The probability of obtaining an even prime number on each die, when a pair of dice is rolled is",
    options: [
      "(A) $0$",
      x`(B) $\frac13$`,
      x`(C) $\frac{1}{12}$`,
      x`(D) $\frac{1}{36}$`,
    ],
    topic: "Only one number is even and prime",
    story: outcomes({
      title: "2 on both dice",
      faces: DICE,
      cols: 6,
      shape: 1.35,
      levels: [
        { name: "all results", caption: "Two dice have 36 results." },
        {
          name: "even and prime",
          keep: (i) => i === 7,
          mark: (i) => i === 7,
          caption: "The only even prime number is 2. So both dice must show 2.",
        },
      ],
      cards: [
        { name: "all results", value: "36", from: 0, color: "#334155" },
        { name: "2 and 2", value: "1", from: 1, color: "#15803D" },
        { name: "probability", value: "1/36", from: 1, ok: true },
      ],
      tests: [["product", () => (1 / 6) * (1 / 6), () => 1 / 36]],
    }),
    ways: make(
      "Find the even prime number",
      "Then multiply for both dice.",
      ["free"],
      [[x`\text{prime}`, "a number with exactly two divisors: 2, 3, 5, …"]],
      [
        ["Even prime number", "Only $2$. So both dice must show $2$."],
        [
          "Multiply",
          x`$$\frac16\cdot\frac16 = \frac{1}{36}$$
Answer **(D)**.`,
        ],
      ],
      [
        ["Prime numbers on a die", "$2$, $3$ and $5$."],
        ["Which one is even?", "Only $2$."],
        ["One die", x`$$P(2) = \frac16$$`],
        [
          "Both dice",
          x`The dice are independent:
$$\frac16\cdot\frac16 = \frac{1}{36}$$
Answer **(D)**.`,
        ],
      ],
    ),
    answer: x`(D) $\frac{1}{36}$`,
  }),
  question({
    n: 18,
    ask: "Two events $A$ and $B$ will be independent, if",
    options: [
      "(A) $A$ and $B$ are mutually exclusive",
      "(B) $P(A'B') = [1-P(A)][1-P(B)]$",
      "(C) $P(A) = P(B)$",
      "(D) $P(A)+P(B) = 1$",
    ],
    topic: "A square garden with four fields",
    story: garden({
      title: "The green field",
      b: 0.4,
      goal: 0.6,
      note: "Independent events divide the square with two straight lines. The green field “neither” is width times height: (1 − P(A)) · (1 − P(B)).",
    }),
    ways: make(
      "Test each option",
      "If A and B are independent, not A and not B are independent, too.",
      ["free", "not"],
      [["A',\\ B'", "A does not happen, B does not happen"]],
      [
        [
          "Look at (B)",
          x`$$P(A'B') = P(A')\cdot P(B')$$
So $A'$ and $B'$ are independent. Then $A$ and $B$ are independent, too.`,
        ],
        ["Result", "Answer **(B)**."],
      ],
      [
        [
          "(A)",
          x`Mutually exclusive: $P(A\cap B) = 0$. But the product $P(A)\cdot P(B)$ is not $0$, if both can happen. Wrong.`,
        ],
        [
          "(C) and (D)",
          "Equal probabilities, or the sum $1$, tell nothing about the common part. Wrong.",
        ],
        [
          "(B)",
          x`$1-P(A) = P(A')$ and $1-P(B) = P(B')$. So
$$P(A'B') = P(A')\cdot P(B')$$`,
        ],
        [
          "What does this mean?",
          "$A'$ and $B'$ are independent. Then the opposite events $A$ and $B$ are independent, too.",
        ],
        ["Result", "Answer **(B)**."],
      ],
    ),
    answer: "(B) $P(A'B') = [1-P(A)][1-P(B)]$",
  }),
];
