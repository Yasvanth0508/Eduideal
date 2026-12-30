import { withModels, type Part, type Question } from "../shared/exercises";
import { canteen, COUNTED, JUICE, SAMOSA } from "./2d-frames/canteen";
import { crowd } from "./2d-frames/crowd";
import { outcomes, type Face } from "./2d-frames/outcomes";
import {
  black,
  coins,
  COINS2,
  COINS3,
  DICE,
  given,
  pairs,
  PAIRS,
  red,
  SIX,
} from "./2d-frames/spaces";
import { eightModel, nineModel } from "./3d-models/stories";
import { make, part, question, type Step } from "./ways";

const x = String.raw;
const heads = (text: string) => [...text].filter((c) => c === "H").length;
const tails = (text: string) => [...text].filter((c) => c === "T").length;
/** Solution by counting. */
const counting = (
  F: string,
  E: string,
  n: string,
  k: string,
  result: string,
  first: Step,
) =>
  make(
    "Count inside of F",
    "Write all results of F. Then count those that also belong to E.",
    ["count"],
    ["given", "cap", ["n(F)", "number of results in F"]],
    [
      ["Results of F", F],
      ["Those that also belong to E", E],
      ["Divide", `$$P(E\\mid F) = ${result}$$`],
    ],
    [
      first,
      ["Results of F", `${F}\nSo $n(F) = ${n}$.`],
      ["Which of them also belong to E?", `${E}\nSo $n(E\\cap F) = ${k}$.`],
      [
        "Divide",
        `F has happened. So only the $${n}$ results of F are possible.\n$$P(E\\mid F) = ${result}$$`,
      ],
    ],
  );
const three = (
  label: string,
  ask: string,
  F: (s: string) => boolean,
  E: (s: string) => boolean,
  names: [string, string],
  way: [string, string, string, string, string],
  shown: [string, number],
): Part => ({
  label,
  ask,
  ...part(
    given({
      title: "Three tosses of a coin",
      faces: coins(COINS3),
      cols: 2,
      F: (i) => F(COINS3[i]),
      E: (i) => E(COINS3[i]),
      names,
      result: shown[0],
      value: shown[1],
      captions: [
        "Three tosses have 8 results. H is head, T is tail.",
        "F has happened. So only the yellow results are left.",
        "Green: these results also belong to E.",
      ],
    }),
    counting(...way, [
      "All results",
      x`$$HHH,\ HHT,\ HTH,\ HTT$$
$$THH,\ THT,\ TTH,\ TTT$$
There are $8$ results, all equally likely.`,
    ]),
    `$${way[4].split("=").pop()!.trim()}$`,
  ),
});
const TESTS: Face[] = [
  ...Array.from({ length: 3 }, (): Face => ({
    kind: "text",
    show: "easy T/F",
    tone: "#15803D",
  })),
  ...Array.from({ length: 2 }, (): Face => ({
    kind: "text",
    show: "hard T/F",
    tone: "#C0222E",
  })),
  ...Array.from({ length: 5 }, (): Face => ({
    kind: "text",
    show: "easy MCQ",
    tone: "#15803D",
  })),
  ...Array.from({ length: 4 }, (): Face => ({
    kind: "text",
    show: "hard MCQ",
    tone: "#C0222E",
  })),
];
const TWICE: Face[] = [
  ...[1, 2, 4, 5].flatMap((die): Face[] => [
    { kind: "mixed", die, next: "H" },
    { kind: "mixed", die, next: "T" },
  ]),
  ...[3, 6].flatMap((die) =>
    [1, 2, 3, 4, 5, 6].map((next): Face => ({ kind: "mixed", die, next })),
  ),
];
const setOf = (list: number[]) => (i: number) => list.includes(i + 1);
const sets = (
  label: string,
  ask: string,
  F: number[],
  E: number[],
  names: [string, string],
  shown: [string, number],
  short: Step[],
  long: Step[],
  answer: string,
): Part => ({
  label,
  ask,
  ...part(
    given({
      title: "One roll of a die",
      faces: SIX,
      cols: 3,
      F: setOf(F),
      E: setOf(E),
      names,
      result: shown[0],
      value: shown[1],
      captions: [
        "E = {1, 3, 5}, F = {2, 3} and G = {2, 3, 4, 5}.",
        `Only ${names[0]} = {${F.join(", ")}} is left.`,
        `Green: these numbers also belong to ${names[1]}.`,
      ],
    }),
    make(
      "Count inside of the given set",
      "The event behind the line is given. Count only inside of it.",
      ["count"],
      [
        ["E,\\ F,\\ G", "the three sets of numbers"],
        ["E\\cap F", "numbers that are in both sets"],
      ],
      short,
      long,
    ),
    answer,
  ),
});

export const questions131: Question[] = withModels(
  [
    question({
      n: 1,
      ask: x`Given that $E$ and $F$ are events such that $P(E) = 0.6$, $P(F) = 0.3$ and $P(E\cap F) = 0.2$, find $P(E\mid F)$ and $P(F\mid E)$.`,
      topic: "Samosa and juice at the canteen",
      story: canteen,
      scenario: {
        title: "Real-life story: the school canteen",
        story:
          "**10 students** come out of the school canteen. **6** have a samosa, **3** have a juice, and **2** of them have both. You meet one of these students.",
        events: [
          { tex: "E", meaning: "The student has a samosa", color: SAMOSA },
          { tex: "F", meaning: "The student has a juice", color: JUICE },
        ],
        terms: [
          {
            tex: "P(E)",
            meaning: "The chance that the student has a **samosa**.",
            count: "6 of 10 students",
            value: x`\frac{6}{10} = 0.6`,
            color: SAMOSA,
            at: 1,
          },
          {
            tex: "P(F)",
            meaning: "The chance that the student has a **juice**.",
            count: "3 of 10 students",
            value: x`\frac{3}{10} = 0.3`,
            color: JUICE,
            at: 2,
          },
          {
            tex: x`P(E\cap F)`,
            meaning: "The chance that the student has **both**.",
            count: "2 of 10 students",
            value: x`\frac{2}{10} = 0.2`,
            color: COUNTED,
            at: 3,
          },
        ],
        finds: [
          {
            tex: x`P(E\mid F)`,
            ask: "You see that the student has a **juice**. What is the chance that this student also has a **samosa**?",
            steps: [
              "We know about the juice. So look only at the **3** students with a juice.",
              "**2** of these 3 also have a samosa.",
              x`So the chance is $\frac{2}{3}$.`,
            ],
            formula: x`P(E\mid F) = \frac{P(E\cap F)}{P(F)} = \frac{0.2}{0.3} = \frac{2}{3}`,
            answer: x`$P(E\mid F) = \frac{2}{3}$: 2 of 3 students with a juice also have a samosa.`,
            at: 5,
          },
          {
            tex: x`P(F\mid E)`,
            ask: "Now you see that the student has a **samosa**. What is the chance that this student also has a **juice**?",
            steps: [
              "We know about the samosa. So look only at the **6** students with a samosa.",
              "**2** of these 6 also have a juice.",
              x`So the chance is $\frac{2}{6} = \frac{1}{3}$.`,
            ],
            formula: x`P(F\mid E) = \frac{P(E\cap F)}{P(E)} = \frac{0.2}{0.6} = \frac{1}{3}`,
            answer: x`$P(F\mid E) = \frac{1}{3}$: 1 of every 3 students with a samosa also has a juice.`,
            at: 7,
          },
        ],
      },
      ways: make(
        "Formula for “given”",
        "Divide the common part by the event that is given.",
        ["given"],
        ["given", "cap"],
        [
          ["F is given", x`$$P(E\mid F) = \frac{0.2}{0.3} = \frac23$$`, 5],
          ["E is given", x`$$P(F\mid E) = \frac{0.2}{0.6} = \frac13$$`, 7],
        ],
        [
          [
            "What is given?",
            x`$$P(E) = 0.6,\quad P(F) = 0.3$$
$$P(E\cap F) = 0.2$$`,
            3,
          ],
          [
            "P(E | F)",
            x`The event **behind** the line is given. It stands below:
$$\frac{P(E\cap F)}{P(F)} = \frac{0.2}{0.3}$$`,
            4,
          ],
          ["Make it simple", x`$$\frac{0.2}{0.3} = \frac23$$`, 5],
          [
            "P(F | E)",
            x`Now $E$ is given. So $P(E)$ stands below:
$$\frac{P(E\cap F)}{P(E)} = \frac{0.2}{0.6} = \frac13$$`,
            7,
          ],
        ],
      ),
      answer: x`$P(E\mid F) = \frac23$, $P(F\mid E) = \frac13$`,
    }),
    question({
      n: 2,
      ask: x`Compute $P(A\mid B)$, if $P(B) = 0.5$ and $P(A\cap B) = 0.32$.`,
      topic: "32 of 50",
      story: crowd({
        title: "100 children: P(A | B)",
        a: 50,
        b: 50,
        both: 32,
        total: 100,
        names: ["A", "B"],
        given: "b",
        ask: "a",
        words: ["children with B", "of them with A"],
        result: "16/25",
        note: "50 of 100 children have a balloon (B). 32 of them also have a red shirt (A).",
        end: "50 children have a balloon. 32 of them have a red shirt: 32/50 = 16/25.",
        tests: [["ratio", () => 0.32 / 0.5, () => 16 / 25]],
      }),
      ways: make(
        "Formula for “given”",
        "Divide the common part by P(B).",
        ["given"],
        [[x`P(A\mid B)`, "probability of A, if B has happened"]],
        [
          ["Put in", x`$$P(A\mid B) = \frac{0.32}{0.5}$$`],
          ["Result", x`$$\frac{32}{50} = \frac{16}{25}$$`],
        ],
        [
          [
            "Which event is given?",
            "$B$ stands behind the line. So $B$ is given, and $P(B)$ stands below.",
          ],
          [
            "Put in",
            x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)} = \frac{0.32}{0.5}$$`,
          ],
          [
            "Remove the points",
            x`Multiply top and bottom with $100$:
$$\frac{32}{50} = \frac{16}{25}$$`,
          ],
        ],
      ),
      answer: x`$\frac{16}{25} = 0.64$`,
    }),
    {
      n: 3,
      ask: x`If $P(A) = 0.8$, $P(B) = 0.5$ and $P(B\mid A) = 0.4$, find`,
      topic: "One fact, three questions",
      parts: [
        {
          label: "(i)",
          ask: x`$P(A\cap B)$`,
          ...part(
            crowd({
              title: "100 children: both A and B",
              a: 80,
              b: 50,
              both: 32,
              total: 100,
              names: ["A", "B"],
              given: "all",
              ask: "both",
              words: ["everybody", "with A and B"],
              result: "0.32",
              note: "80 children have a red shirt (A). 0.4 of them, so 32, also have a balloon (B).",
              end: "32 of 100 children have both: P(A ∩ B) = 0.32.",
              tests: [["product", () => 0.8 * 0.4, () => 0.32]],
            }),
            make(
              "Multiplication rule",
              "First A, then B given A. Multiply.",
              [
                [
                  x`P(A\cap B) = P(A)\cdot P(B\mid A)`,
                  "First A, then B, if A has happened.",
                ],
              ],
              [[x`A\cap B`, "both events happen"]],
              [
                ["Rule", x`$$P(A\cap B) = P(A)\cdot P(B\mid A)$$`],
                ["Put in", x`$$0.8\times 0.4 = 0.32$$`],
              ],
              [
                [
                  "What is given?",
                  x`$P(B\mid A) = 0.4$: of all children with $A$, the share $0.4$ also has $B$.`,
                ],
                [
                  "Multiplication rule",
                  x`$$P(A\cap B) = P(A)\cdot P(B\mid A)$$`,
                ],
                ["Put in", x`$$0.8\times 0.4 = 0.32$$`],
              ],
            ),
            "$0.32$",
          ),
        },
        {
          label: "(ii)",
          ask: x`$P(A\mid B)$`,
          ...part(
            crowd({
              title: "100 children: A given B",
              a: 80,
              b: 50,
              both: 32,
              total: 100,
              names: ["A", "B"],
              given: "b",
              ask: "a",
              words: ["children with B", "of them with A"],
              result: "0.64",
              note: "80 children have a red shirt (A), 50 have a balloon (B), 32 have both.",
              end: "Only the 50 children with a balloon count. 32 of them have a red shirt: 32/50 = 0.64.",
              tests: [["ratio", () => 0.32 / 0.5, () => 0.64]],
            }),
            make(
              "Formula for “given”",
              "Use the result of part (i).",
              ["given"],
              [[x`P(A\mid B)`, "probability of A, if B has happened"]],
              [
                ["Common part from (i)", x`$$P(A\cap B) = 0.32$$`],
                ["Divide by P(B)", x`$$\frac{0.32}{0.5} = 0.64$$`],
              ],
              [
                [
                  "Which event is given?",
                  "Now $B$ is given. So $P(B)$ stands below.",
                ],
                ["Common part from (i)", x`$$P(A\cap B) = 0.32$$`],
                ["Divide", x`$$P(A\mid B) = \frac{0.32}{0.5} = 0.64$$`],
              ],
            ),
            "$0.64$",
          ),
        },
        {
          label: "(iii)",
          ask: x`$P(A\cup B)$`,
          ...part(
            crowd({
              title: "100 children: A or B",
              a: 80,
              b: 50,
              both: 32,
              total: 100,
              names: ["A", "B"],
              given: "all",
              ask: "union",
              words: ["everybody", "with A or B"],
              result: "0.98",
              note: "80 children have a red shirt (A), 50 have a balloon (B), 32 have both.",
              end: "98 children have at least one of both. Only 2 have nothing.",
              tests: [["sum", () => 0.8 + 0.5 - 0.32, () => 0.98]],
            }),
            make(
              "Add, but count the common part once",
              "P(A) and P(B) both contain the common part.",
              ["either"],
              [[x`A\cup B`, "at least one of both events happens"]],
              [
                ["Rule", x`$$P(A\cup B) = P(A)+P(B)-P(A\cap B)$$`],
                ["Put in", x`$$0.8+0.5-0.32 = 0.98$$`],
              ],
              [
                [
                  "Add both",
                  x`$$0.8+0.5 = 1.3$$
This is more than $1$, because the common part is counted two times.`,
                ],
                ["Take the common part away once", x`$$1.3-0.32 = 0.98$$`],
                ["Result", x`$$P(A\cup B) = 0.98$$`],
              ],
            ),
            "$0.98$",
          ),
        },
      ],
    },
    question({
      n: 4,
      ask: x`Evaluate $P(A\cup B)$, if $2P(A) = P(B) = \frac{5}{13}$ and $P(A\mid B) = \frac25$.`,
      topic: "A group of 26 children",
      story: crowd({
        title: "26 children: A or B",
        a: 5,
        b: 10,
        both: 4,
        total: 26,
        names: ["A", "B"],
        given: "all",
        ask: "union",
        words: ["everybody", "with A or B"],
        result: "11/26",
        note: "10 of 26 children have a balloon (B). 2/5 of them, so 4, have a red shirt (A). 5 have a red shirt.",
        end: "5 + 10 − 4 = 11 children have at least one of both.",
        tests: [
          ["union", () => 5 / 26 + 5 / 13 - 2 / 13, () => 11 / 26],
          ["common part", () => (2 / 5) * (5 / 13), () => 4 / 26],
        ],
      }),
      ways: make(
        "Common part first, then the sum",
        "P(A | B) gives the common part. Then use the rule for “or”.",
        [
          [
            x`P(A\cap B) = P(B)\cdot P(A\mid B)`,
            "First B, then A, if B has happened.",
          ],
          "either",
        ],
        [[x`A\cup B`, "at least one of both events happens"]],
        [
          [
            "Both probabilities",
            x`$$P(A) = \frac{5}{26},\quad P(B) = \frac{5}{13}$$`,
          ],
          ["Common part", x`$$\frac{5}{13}\cdot\frac25 = \frac{2}{13}$$`],
          [
            "Add",
            x`$$\frac{5}{26}+\frac{10}{26}-\frac{4}{26} = \frac{11}{26}$$`,
          ],
        ],
        [
          [
            "Read the double equation",
            x`$$P(B) = \frac{5}{13}$$
$$2P(A) = \frac{5}{13},\quad P(A) = \frac{5}{26}$$`,
          ],
          [
            "Common part",
            x`$$P(A\cap B) = P(B)\cdot P(A\mid B)$$
$$\frac{5}{13}\cdot\frac25 = \frac{10}{65} = \frac{2}{13}$$`,
          ],
          [
            "Rule for “or”",
            x`$$P(A\cup B) = \frac{5}{26}+\frac{5}{13}-\frac{2}{13}$$`,
          ],
          [
            "Same number below",
            x`$$\frac{5}{26}+\frac{10}{26}-\frac{4}{26} = \frac{11}{26}$$`,
          ],
        ],
      ),
      answer: x`$\frac{11}{26}$`,
    }),
    {
      n: 5,
      ask: x`If $P(A) = \frac{6}{11}$, $P(B) = \frac{5}{11}$ and $P(A\cup B) = \frac{7}{11}$, find`,
      topic: "A group of 11 children",
      parts: [
        {
          label: "(i)",
          ask: x`$P(A\cap B)$`,
          ...part(
            crowd({
              title: "11 children: both A and B",
              a: 6,
              b: 5,
              both: 4,
              total: 11,
              names: ["A", "B"],
              given: "all",
              ask: "both",
              words: ["everybody", "with A and B"],
              result: "4/11",
              note: "6 red shirts and 5 balloons, but only 7 children have something. So some have both.",
              end: "6 + 5 − 7 = 4 children have both.",
              tests: [["common part", () => (6 + 5 - 7) / 11, () => 4 / 11]],
            }),
            make(
              "Turn the rule for “or” around",
              "The common part is what is counted two times.",
              ["either"],
              [[x`A\cap B`, "both events happen"]],
              [
                ["Rule", x`$$P(A\cap B) = P(A)+P(B)-P(A\cup B)$$`],
                [
                  "Put in",
                  x`$$\frac{6}{11}+\frac{5}{11}-\frac{7}{11} = \frac{4}{11}$$`,
                ],
              ],
              [
                ["Rule for “or”", x`$$P(A\cup B) = P(A)+P(B)-P(A\cap B)$$`],
                [
                  "Make the common part free",
                  x`$$P(A\cap B) = P(A)+P(B)-P(A\cup B)$$`,
                ],
                [
                  "Put in",
                  x`$$\frac{6}{11}+\frac{5}{11}-\frac{7}{11} = \frac{4}{11}$$`,
                ],
              ],
            ),
            x`$\frac{4}{11}$`,
          ),
        },
        {
          label: "(ii)",
          ask: x`$P(A\mid B)$`,
          ...part(
            crowd({
              title: "11 children: A given B",
              a: 6,
              b: 5,
              both: 4,
              total: 11,
              names: ["A", "B"],
              given: "b",
              ask: "a",
              words: ["children with B", "of them with A"],
              result: "4/5",
              note: "6 children have a red shirt, 5 have a balloon, 4 have both.",
              end: "5 children have a balloon. 4 of them have a red shirt: 4/5.",
              tests: [["ratio", () => 4 / 11 / (5 / 11), () => 4 / 5]],
            }),
            make(
              "Formula for “given”",
              "Use the result of part (i).",
              ["given"],
              [[x`P(A\mid B)`, "probability of A, if B has happened"]],
              [
                ["Divide by P(B)", x`$$\frac{4}{11}\div\frac{5}{11}$$`],
                ["Result", x`$$\frac{4}{11}\cdot\frac{11}{5} = \frac45$$`],
              ],
              [
                ["Common part from (i)", x`$$P(A\cap B) = \frac{4}{11}$$`],
                [
                  "B is given",
                  x`So $P(B) = \frac{5}{11}$ stands below:
$$\frac{4}{11}\div\frac{5}{11}$$`,
                ],
                [
                  "Turn the second fraction and multiply",
                  x`$$\frac{4}{11}\cdot\frac{11}{5} = \frac45$$`,
                ],
              ],
            ),
            x`$\frac45$`,
          ),
        },
        {
          label: "(iii)",
          ask: x`$P(B\mid A)$`,
          ...part(
            crowd({
              title: "11 children: B given A",
              a: 6,
              b: 5,
              both: 4,
              total: 11,
              names: ["A", "B"],
              given: "a",
              ask: "b",
              words: ["children with A", "of them with B"],
              result: "2/3",
              note: "6 children have a red shirt, 5 have a balloon, 4 have both.",
              end: "6 children have a red shirt. 4 of them have a balloon: 4/6 = 2/3.",
              tests: [["ratio", () => 4 / 6, () => 2 / 3]],
            }),
            make(
              "Formula for “given”",
              "Now A is given. So P(A) stands below.",
              ["given"],
              [[x`P(B\mid A)`, "probability of B, if A has happened"]],
              [
                ["Divide by P(A)", x`$$\frac{4}{11}\div\frac{6}{11}$$`],
                [
                  "Result",
                  x`$$\frac{4}{11}\cdot\frac{11}{6} = \frac46 = \frac23$$`,
                ],
              ],
              [
                ["Common part from (i)", x`$$P(A\cap B) = \frac{4}{11}$$`],
                [
                  "A is given",
                  x`So $P(A) = \frac{6}{11}$ stands below:
$$\frac{4}{11}\div\frac{6}{11}$$`,
                ],
                [
                  "Turn the second fraction and multiply",
                  x`$$\frac{4}{11}\cdot\frac{11}{6} = \frac46 = \frac23$$`,
                ],
              ],
            ),
            x`$\frac23$`,
          ),
        },
      ],
    },
    {
      n: 6,
      ask: x`Determine $P(E\mid F)$. A coin is tossed three times, where`,
      topic: "Eight results of three tosses",
      parts: [
        three(
          "(i)",
          "$E$: head on third toss, $F$: heads on first two tosses",
          (s) => s.startsWith("HH"),
          (s) => s[2] === "H",
          ["HH first", "H at the end"],
          [
            "$F = \\{HHH,\\ HHT\\}$",
            "$E\\cap F = \\{HHH\\}$",
            "2",
            "1",
            x`\frac12`,
          ],
          ["1/2", 0.5],
        ),
        three(
          "(ii)",
          "$E$: at least two heads, $F$: at most two heads",
          (s) => heads(s) <= 2,
          (s) => heads(s) >= 2,
          ["at most 2 H", "at least 2 H"],
          [
            "$F$: all results except $HHH$",
            "$E\\cap F = \\{HHT,\\ HTH,\\ THH\\}$",
            "7",
            "3",
            x`\frac37`,
          ],
          ["3/7", 3 / 7],
        ),
        three(
          "(iii)",
          "$E$: at most two tails, $F$: at least one tail",
          (s) => tails(s) >= 1,
          (s) => tails(s) <= 2,
          ["at least 1 T", "at most 2 T"],
          [
            "$F$: all results except $HHH$",
            "$E\\cap F$: all results of $F$ except $TTT$",
            "7",
            "6",
            x`\frac67`,
          ],
          ["6/7", 6 / 7],
        ),
      ],
    },
    {
      n: 7,
      ask: x`Determine $P(E\mid F)$. Two coins are tossed once, where`,
      topic: "Four results of two coins",
      parts: (
        [
          {
            label: "(i)",
            ask: "$E$: tail appears on one coin, $F$: one coin shows head",
            F: (s) => heads(s) === 1,
            E: (s) => tails(s) === 1,
            names: ["one head", "one tail"],
            way: [
              "$F = \\{HT,\\ TH\\}$",
              "$E\\cap F = \\{HT,\\ TH\\}$",
              "2",
              "2",
              x`\frac22 = 1`,
            ],
            shown: ["1", 1],
          },
          {
            label: "(ii)",
            ask: "$E$: no tail appears, $F$: no head appears",
            F: (s) => heads(s) === 0,
            E: (s) => tails(s) === 0,
            names: ["no head", "no tail"],
            way: [
              "$F = \\{TT\\}$",
              "$E = \\{HH\\}$. No result belongs to both.",
              "1",
              "0",
              x`\frac01 = 0`,
            ],
            shown: ["0", 0],
          },
        ] as {
          label: string;
          ask: string;
          F: (s: string) => boolean;
          E: (s: string) => boolean;
          names: [string, string];
          way: [string, string, string, string, string];
          shown: [string, number];
        }[]
      ).map(({ label, ask, F, E, names, way, shown }): Part => ({
        label,
        ask,
        ...part(
          given({
            title: "Two coins",
            faces: coins(COINS2),
            cols: 2,
            F: (i) => F(COINS2[i]),
            E: (i) => E(COINS2[i]),
            names,
            result: shown[0],
            value: shown[1],
            captions: [
              "Two coins have 4 results. H is head, T is tail.",
              "F has happened. So only the yellow results are left.",
              shown[1]
                ? "Both results of F also belong to E. So E is certain."
                : "The only result of F is TT. It does not belong to E.",
            ],
          }),
          counting(...way, [
            "All results",
            x`$$HH,\ HT,\ TH,\ TT$$
There are $4$ results, all equally likely.`,
          ]),
          `$${shown[0]}$`,
        ),
      })),
    },
    question({
      n: 8,
      ask: x`Determine $P(E\mid F)$. A die is thrown three times,
$E$: $4$ appears on the third toss, $F$: $6$ and $5$ appears respectively on first two tosses`,
      topic: "Only the third throw is open",
      story: given({
        title: "The first two throws are 6 and 5",
        faces: [1, 2, 3, 4, 5, 6].map((n): Face => ({
          kind: "dice",
          show: [6, 5, n],
        })),
        cols: 2,
        shape: 2.2,
        F: () => true,
        E: (i) => i === 3,
        names: ["6, then 5", "4 at the end"],
        result: "1/6",
        value: 1 / 6,
        captions: [
          "Three throws have 216 results. Here you see only those that begin with 6 and 5.",
          "F has happened. So exactly these 6 results are possible.",
          "Green: only one of them ends with 4.",
        ],
      }),
      ways: make(
        "Count inside of F",
        "The first two throws are fixed. Only the third one is open.",
        ["count"],
        ["given", ["(6, 5, 4)", "first 6, then 5, then 4"]],
        [
          [
            "Results of F",
            x`$$(6,5,1),\ (6,5,2),\ (6,5,3)$$
$$(6,5,4),\ (6,5,5),\ (6,5,6)$$`,
          ],
          [
            "Divide",
            x`Only $(6,5,4)$ belongs to $E$:
$$P(E\mid F) = \frac16$$`,
          ],
        ],
        [
          [
            "All results",
            x`Three throws have $6\times 6\times 6 = 216$ results.`,
          ],
          [
            "Results of F",
            x`The first number is $6$, the second one is $5$. The third number is free:
$$(6,5,1),\ (6,5,2),\ (6,5,3)$$
$$(6,5,4),\ (6,5,5),\ (6,5,6)$$
So $n(F) = 6$.`,
          ],
          [
            "Which of them belong to E?",
            x`Only $(6,5,4)$. So $n(E\cap F) = 1$.`,
          ],
          [
            "Divide",
            x`$$P(E\mid F) = \frac16$$
The first two throws have no influence on the third one.`,
          ],
        ],
      ),
      answer: x`$\frac16$`,
    }),
    question({
      n: 9,
      ask: x`Determine $P(E\mid F)$. Mother, father and son line up at random for a family picture,
$E$: son on one end, $F$: father in middle`,
      topic: "A family photo",
      story: given({
        title: "Six ways for a family photo",
        faces: ["mfs", "msf", "fms", "fsm", "smf", "sfm"].map((show): Face => ({
          kind: "family",
          show,
        })),
        cols: 2,
        shape: 1.6,
        F: (i) => i === 0 || i === 5,
        E: (i) => [0, 2, 4, 5].includes(i),
        names: ["father in the middle", "son at one end"],
        result: "1",
        value: 1,
        captions: [
          "M is the mother, F the father, S the son. There are 6 ways to stand.",
          "The father stands in the middle. Only 2 photos are left.",
          "In both photos the son stands at one end. So it is certain.",
        ],
      }),
      ways: counting(
        "$F = \\{MFS,\\ SFM\\}$",
        "In both photos the son stands at one end: $E\\cap F = \\{MFS,\\ SFM\\}$",
        "2",
        "2",
        x`\frac22 = 1`,
        [
          "All results",
          x`$$MFS,\ MSF,\ FMS$$
$$FSM,\ SMF,\ SFM$$
There are $6$ ways, all equally likely.`,
        ],
      ),
      answer: "$1$",
    }),
    {
      n: 10,
      ask: "A black and a red dice are rolled.",
      topic: "A table with 36 results",
      parts: [
        {
          label: "(a)",
          ask: "Find the conditional probability of obtaining a sum greater than $9$, given that the black die resulted in a $5$.",
          ...part(
            given({
              title: "Black die: 5",
              faces: DICE,
              cols: 6,
              shape: 1.35,
              F: (i) => black(i) === 5,
              E: (i) => black(i) + red(i) > 9,
              names: ["black 5", "sum above 9"],
              result: "1/3",
              value: 1 / 3,
              captions: [
                "36 results. The first die is black, the second one is red.",
                "The black die shows 5. Only one row is left.",
                "5 + 5 = 10 and 5 + 6 = 11 are greater than 9.",
              ],
            }),
            counting(
              "Black shows $5$: $(5,1),\\ (5,2),\\ (5,3),\\ (5,4),\\ (5,5),\\ (5,6)$",
              "Sum greater than $9$: $(5,5)$ and $(5,6)$",
              "6",
              "2",
              x`\frac26 = \frac13`,
              [
                "All results",
                "Write (black, red). There are $6\\times 6 = 36$ results.",
              ],
            ),
            x`$\frac13$`,
          ),
        },
        {
          label: "(b)",
          ask: "Find the conditional probability of obtaining the sum $8$, given that the red die resulted in a number less than $4$.",
          ...part(
            given({
              title: "Red die: 1, 2 or 3",
              faces: DICE,
              cols: 6,
              shape: 1.35,
              F: (i) => red(i) < 4,
              E: (i) => black(i) + red(i) === 8,
              names: ["red below 4", "sum 8"],
              result: "1/9",
              value: 1 / 9,
              captions: [
                "36 results. The first die is black, the second one is red.",
                "The red die shows 1, 2 or 3. Three columns are left: 18 results.",
                "Only 5 + 3 and 6 + 2 give the sum 8.",
              ],
            }),
            counting(
              "Red shows $1$, $2$ or $3$, black shows any number: $6\\times 3 = 18$ results",
              "Sum $8$: $(5,3)$ and $(6,2)$",
              "18",
              "2",
              x`\frac{2}{18} = \frac19`,
              [
                "All results",
                "Write (black, red). There are $6\\times 6 = 36$ results.",
              ],
            ),
            x`$\frac19$`,
          ),
        },
      ],
    },
    {
      n: 11,
      ask: x`A fair die is rolled. Consider events $E = \{1, 3, 5\}$, $F = \{2, 3\}$ and $G = \{2, 3, 4, 5\}$. Find`,
      topic: "Three sets of numbers",
      parts: [
        sets(
          "(i)",
          x`$P(E\mid F)$ and $P(F\mid E)$`,
          [2, 3],
          [1, 3, 5],
          ["F", "E"],
          ["1/2", 0.5],
          [
            ["Common numbers", x`$$E\cap F = \{3\}$$`],
            [
              "Divide",
              x`$$P(E\mid F) = \frac12$$
$$P(F\mid E) = \frac13$$`,
            ],
          ],
          [
            [
              "Common numbers of E and F",
              x`$$E\cap F = \{3\}$$
One number.`,
            ],
            [
              "F is given",
              x`$F$ has $2$ numbers:
$$P(E\mid F) = \frac12$$`,
            ],
            [
              "E is given",
              x`$E$ has $3$ numbers:
$$P(F\mid E) = \frac13$$`,
            ],
          ],
          x`$P(E\mid F) = \frac12$, $P(F\mid E) = \frac13$`,
        ),
        sets(
          "(ii)",
          x`$P(E\mid G)$ and $P(G\mid E)$`,
          [2, 3, 4, 5],
          [1, 3, 5],
          ["G", "E"],
          ["1/2", 0.5],
          [
            ["Common numbers", x`$$E\cap G = \{3, 5\}$$`],
            [
              "Divide",
              x`$$P(E\mid G) = \frac24 = \frac12$$
$$P(G\mid E) = \frac23$$`,
            ],
          ],
          [
            [
              "Common numbers of E and G",
              x`$$E\cap G = \{3, 5\}$$
Two numbers.`,
            ],
            [
              "G is given",
              x`$G$ has $4$ numbers:
$$P(E\mid G) = \frac24 = \frac12$$`,
            ],
            [
              "E is given",
              x`$E$ has $3$ numbers:
$$P(G\mid E) = \frac23$$`,
            ],
          ],
          x`$P(E\mid G) = \frac12$, $P(G\mid E) = \frac23$`,
        ),
        sets(
          "(iii)",
          x`$P((E\cup F)\mid G)$ and $P((E\cap F)\mid G)$`,
          [2, 3, 4, 5],
          [1, 2, 3, 5],
          ["G", "E ∪ F"],
          ["3/4", 0.75],
          [
            [
              "E or F, and E and F",
              x`$$E\cup F = \{1, 2, 3, 5\}$$
$$E\cap F = \{3\}$$`,
            ],
            [
              "Count inside of G",
              x`$$P((E\cup F)\mid G) = \frac34$$
$$P((E\cap F)\mid G) = \frac14$$`,
            ],
          ],
          [
            [
              "E or F",
              x`All numbers that are in $E$ or in $F$:
$$E\cup F = \{1, 2, 3, 5\}$$`,
            ],
            [
              "Which of them are in G?",
              x`$2$, $3$ and $5$. $G$ has $4$ numbers:
$$P((E\cup F)\mid G) = \frac34$$`,
            ],
            [
              "E and F",
              x`$$E\cap F = \{3\}$$
$3$ is in $G$.`,
            ],
            ["Divide", x`$$P((E\cap F)\mid G) = \frac14$$`],
          ],
          x`$P((E\cup F)\mid G) = \frac34$, $P((E\cap F)\mid G) = \frac14$`,
        ),
      ],
    },
    {
      n: 12,
      ask: "Assume that each born child is equally likely to be a boy or a girl. If a family has two children, what is the conditional probability that both are girls given that",
      topic: "Two children in a family",
      parts: [
        {
          label: "(i)",
          ask: "the youngest is a girl",
          ...part(
            given({
              title: "The younger child is a girl",
              faces: pairs,
              cols: 2,
              shape: 1.5,
              F: (i) => PAIRS[i][1] === "g",
              E: (i) => PAIRS[i] === "gg",
              names: ["younger is a girl", "two girls"],
              result: "1/2",
              value: 0.5,
              captions: [
                "Left is the older child, right the younger one. There are 4 kinds of families.",
                "The younger child is a girl: 2 kinds are left.",
                "In one of these 2 families both children are girls.",
              ],
            }),
            counting(
              "The second child is a girl: $BG,\\ GG$",
              "Both are girls: $GG$",
              "2",
              "1",
              x`\frac12`,
              [
                "All results",
                x`Write the older child first:
$$BB,\ BG,\ GB,\ GG$$
$B$ is a boy, $G$ is a girl. All $4$ are equally likely.`,
              ],
            ),
            x`$\frac12$`,
          ),
        },
        {
          label: "(ii)",
          ask: "at least one is a girl",
          ...part(
            given({
              title: "At least one girl",
              faces: pairs,
              cols: 2,
              shape: 1.5,
              F: (i) => PAIRS[i].includes("g"),
              E: (i) => PAIRS[i] === "gg",
              names: ["at least one girl", "two girls"],
              result: "1/3",
              value: 1 / 3,
              captions: [
                "Left is the older child, right the younger one. There are 4 kinds of families.",
                "At least one girl: 3 kinds are left.",
                "In only one of these 3 families both children are girls.",
              ],
            }),
            counting(
              "At least one girl: $BG,\\ GB,\\ GG$",
              "Both are girls: $GG$",
              "3",
              "1",
              x`\frac13`,
              [
                "All results",
                x`Write the older child first:
$$BB,\ BG,\ GB,\ GG$$
$B$ is a boy, $G$ is a girl. All $4$ are equally likely.`,
              ],
            ),
            x`$\frac13$`,
          ),
        },
      ],
    },
    question({
      n: 13,
      ask: "An instructor has a question bank consisting of $300$ easy True / False questions, $200$ difficult True / False questions, $500$ easy multiple choice questions and $400$ difficult multiple choice questions. If a question is selected at random from the question bank, what is the probability that it will be an easy question given that it is a multiple choice question?",
      topic: "Piles of question papers",
      story: given({
        title: "Each paper stands for 100 questions",
        faces: TESTS,
        cols: 4,
        phoneCols: 3,
        shape: 1.5,
        F: (i) => i >= 5,
        E: (i) => i < 3 || (i >= 5 && i < 10),
        names: ["multiple choice", "easy"],
        result: "5/9",
        value: 5 / 9,
        captions: [
          "14 papers: 1400 questions. T/F is True / False, MCQ is multiple choice.",
          "Only multiple choice questions: 9 papers, so 900 questions.",
          "5 of these 9 papers are easy: 500 questions.",
        ],
      }),
      ways: make(
        "Count inside of the multiple choice questions",
        "“Given that it is a multiple choice question” means: the others do not count.",
        ["count"],
        [
          ["E", "the question is easy"],
          ["F", "it is a multiple choice question"],
        ],
        [
          ["Multiple choice questions", "$$500+400 = 900$$"],
          [
            "Easy ones among them",
            x`$$P(E\mid F) = \frac{500}{900} = \frac59$$`,
          ],
        ],
        [
          [
            "Name the events",
            "$E$: easy question. $F$: multiple choice question. We look for $P(E\\mid F)$.",
          ],
          [
            "How many belong to F?",
            "Easy and difficult multiple choice questions:\n$$500+400 = 900$$",
          ],
          ["How many of them are easy?", "$500$"],
          [
            "Divide",
            x`$$P(E\mid F) = \frac{500}{900} = \frac59$$
The True / False questions are not needed.`,
          ],
        ],
      ),
      answer: x`$\frac59$`,
    }),
    question({
      n: 14,
      ask: "Given that the two numbers appearing on throwing two dice are different. Find the probability of the event ‘the sum of numbers on the dice is $4$’.",
      topic: "The diagonal does not count",
      story: given({
        title: "Two different numbers",
        faces: DICE,
        cols: 6,
        shape: 1.35,
        F: (i) => black(i) !== red(i),
        E: (i) => black(i) + red(i) === 4,
        names: ["different numbers", "sum 4"],
        result: "1/15",
        value: 1 / 15,
        captions: [
          "Two dice have 36 results.",
          "The numbers are different. So the 6 doubles on the diagonal are gone: 30 are left.",
          "Only 1 + 3 and 3 + 1 give the sum 4. 2 + 2 is not allowed.",
        ],
      }),
      ways: counting(
        "All pairs with different numbers: $36-6 = 30$",
        "Sum $4$: $(1,3)$ and $(3,1)$. The pair $(2,2)$ is not in $F$.",
        "30",
        "2",
        x`\frac{2}{30} = \frac{1}{15}`,
        [
          "All results",
          "Two dice have $6\\times 6 = 36$ results. $6$ of them are doubles: $(1,1)$ to $(6,6)$.",
        ],
      ),
      answer: x`$\frac{1}{15}$`,
    }),
    question({
      n: 15,
      ask: "Consider the experiment of throwing a die, if a multiple of $3$ comes up, throw the die again and if any other number comes, toss a coin. Find the conditional probability of the event ‘the coin shows a tail’, given that ‘at least one die shows a $3$’.",
      topic: "Die or coin, never both",
      story: outcomes({
        title: "First the die, then a coin or the die again",
        faces: TWICE,
        cols: 4,
        phoneCols: 4,
        shape: 1.5,
        levels: [
          {
            name: "all results",
            caption:
              "After 1, 2, 4 or 5 comes a coin. After 3 or 6 the die is thrown again (red).",
          },
          {
            name: "at least one 3",
            keep: (i) => (i >= 8 && i < 14) || i === 16,
            caption: "At least one die shows 3: seven results are left.",
          },
          {
            name: "coin shows tail",
            keep: (i) => (i >= 8 && i < 14) || i === 16,
            mark: () => false,
            caption: "In none of them a coin is tossed. So there is no tail.",
          },
        ],
        cards: [
          { name: "all results", value: "20", from: 0, color: "#334155" },
          { name: "at least one 3", value: "7", from: 1, color: "#B45309" },
          { name: "with a tail", value: "0", from: 2, color: "#15803D" },
          { name: "probability", value: "0", from: 2, ok: true },
        ],
        tests: [["all probabilities give 1", () => 8 / 12 + 12 / 36, () => 1]],
      }),
      ways: make(
        "Look for common results",
        "If a die shows 3, no coin is tossed.",
        ["given"],
        [
          ["E", "the coin shows a tail"],
          ["F", "at least one die shows 3"],
        ],
        [
          [
            "Results of F",
            x`$$(3,1),\ (3,2),\ (3,3),\ (3,4),\ (3,5),\ (3,6),\ (6,3)$$`,
          ],
          [
            "Common part",
            x`None of them has a coin:
$$P(E\mid F) = \frac{0}{P(F)} = 0$$`,
          ],
        ],
        [
          [
            "What happens?",
            "After $3$ or $6$ the die is thrown again. After $1$, $2$, $4$ or $5$ a coin is tossed.",
          ],
          [
            "Results of F: at least one 3",
            x`$$(3,1),\ (3,2),\ (3,3),\ (3,4)$$
$$(3,5),\ (3,6),\ (6,3)$$`,
          ],
          [
            "Probability of F",
            x`Each of them has the probability $\frac16\cdot\frac16 = \frac{1}{36}$:
$$P(F) = \frac{7}{36}$$`,
          ],
          [
            "Results of E",
            x`$$(1,T),\ (2,T),\ (4,T),\ (5,T)$$
None of them contains a $3$.`,
          ],
          [
            "Result",
            x`$$P(E\cap F) = 0$$
$$P(E\mid F) = 0\div\frac{7}{36} = 0$$`,
          ],
        ],
      ),
      answer: "$0$",
    }),
    question({
      n: 16,
      ask: x`If $P(A) = \frac12$, $P(B) = 0$, then $P(A\mid B)$ is`,
      options: ["(A) $0$", x`(B) $\frac12$`, "(C) not defined", "(D) $1$"],
      topic: "A group without children",
      story: crowd({
        title: "Nobody has a balloon",
        a: 5,
        b: 0,
        both: 0,
        total: 10,
        names: ["A", "B"],
        given: "b",
        ask: "a",
        words: ["children with B", "of them with A"],
        result: "not defined",
        note: "5 of 10 children have a red shirt (A). Nobody has a balloon (B).",
        end: "There is nobody to look at. We can not divide by 0.",
      }),
      ways: make(
        "Look at the lower part",
        "P(B) stands below. It must not be 0.",
        ["given"],
        [[x`P(A\mid B)`, "probability of A, if B has happened"]],
        [
          ["Formula", x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)}$$`],
          [
            "P(B) is 0",
            "We can not divide by $0$. Answer **(C)**: not defined.",
          ],
        ],
        [
          ["Formula", x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)}$$`],
          [
            "What stands below?",
            "$P(B) = 0$. Division by $0$ is not possible.",
          ],
          [
            "In easy words",
            "“If $B$ has happened”: but $B$ never happens. So the question makes no sense.",
          ],
          ["Result", "Answer **(C)**: not defined."],
        ],
      ),
      answer: "(C) not defined",
    }),
    question({
      n: 17,
      ask: x`If $A$ and $B$ are events such that $P(A\mid B) = P(B\mid A)$, then`,
      options: [
        x`(A) $A\subset B$ but $A\ne B$`,
        "(B) $A = B$",
        x`(C) $A\cap B = \phi$`,
        "(D) $P(A) = P(B)$",
      ],
      topic: "Two groups of the same size",
      story: crowd({
        title: "As many red shirts as balloons",
        a: 6,
        b: 6,
        both: 2,
        total: 12,
        names: ["A", "B"],
        given: "b",
        ask: "a",
        words: ["children with B", "of them with A"],
        result: "2/6",
        cards: [{ name: "P(B | A): 2 of 6", value: "2/6", color: "#C0222E" }],
        note: "6 red shirts and 6 balloons. 2 children have both.",
        end: "P(A | B) = 2/6 and P(B | A) = 2/6. They are equal, because both groups have 6 children.",
      }),
      ways: make(
        "Write both formulas",
        "The top is the same. So the bottoms must be the same.",
        ["given"],
        [[x`A\cap B`, "both events happen"]],
        [
          [
            "Both formulas",
            x`$$\frac{P(A\cap B)}{P(B)} = \frac{P(A\cap B)}{P(A)}$$`,
          ],
          ["Compare", "The tops are equal. So $P(A) = P(B)$. Answer **(D)**."],
        ],
        [
          [
            "Write both sides",
            x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)}$$
$$P(B\mid A) = \frac{P(A\cap B)}{P(A)}$$`,
          ],
          [
            "Make them equal",
            x`$$\frac{P(A\cap B)}{P(B)} = \frac{P(A\cap B)}{P(A)}$$`,
          ],
          [
            "Compare",
            "The upper parts are the same. So the lower parts must be the same, too:\n$$P(A) = P(B)$$",
          ],
          [
            "Why not (B)?",
            "In the picture both groups have $6$ children, but they are not the same children. Answer **(D)**.",
          ],
        ],
      ),
      answer: "(D) $P(A) = P(B)$",
    }),
  ],
  { "10 (a)": nineModel, "10 (b)": eightModel },
);
