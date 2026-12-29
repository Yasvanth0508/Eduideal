import type { Part, Question } from "../shared/exercises";
import { bayes } from "./bayes";
import { hands } from "./2d-frames/bars";
import { crowd } from "./2d-frames/crowd";
import { outcomes, type Face } from "./2d-frames/outcomes";
import { given, pairs, PAIRS } from "./2d-frames/spaces";
import { tree, type Branch, type Leaf } from "./2d-frames/tree";
import { make, part, question, type Step } from "./ways";

const x = String.raw;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const LEAP: Face[] = DAYS.map((day, i) => ({
  kind: "text",
  show: `${day}, ${DAYS[(i + 1) % 7]}`,
  tone: day === "Mon" || day === "Tue" ? "#15803D" : "#334155",
}));
const BITS: Face[] = Array.from({ length: 16 }, (_, i) => ({
  kind: "matrix",
  show: [(i >> 3) & 1, (i >> 2) & 1, (i >> 1) & 1, i & 1],
}));
const det = (i: number) =>
  ((i >> 3) & 1) * (i & 1) - ((i >> 2) & 1) * ((i >> 1) & 1);
const two = (
  yes: [string, string, number, string],
  no: [string, string, number, string],
): Leaf[] => [
  { name: yes[0], p: [yes[1], yes[2]], hit: true, product: yes[3] },
  { name: no[0], p: [no[1], no[2]], hit: false, product: no[3] },
];
const family = (
  label: string,
  ask: string,
  F: (s: string) => boolean,
  E: string,
  names: [string, string],
  shown: [string, number],
  captions: [string, string],
  short: Step[],
  long: Step[],
  answer: string,
): Part => ({
  label,
  ask,
  ...part(
    given({
      title: names[0],
      faces: pairs,
      cols: 2,
      shape: 1.5,
      F: (i) => F(PAIRS[i]),
      E: (i) => PAIRS[i] === E,
      names,
      result: shown[0],
      value: shown[1],
      captions: [
        "Left is the older child, right the younger one. There are 4 kinds of families.",
        ...captions,
      ],
    }),
    make(
      "Count inside of the given families",
      "Write all families with two children. Then keep only the given ones.",
      ["count"],
      [["B,\\ G", "boy, girl. The older child stands first"]],
      short,
      long,
    ),
    answer,
  ),
});
/** Four boxes: number of red marbles out of 10. */
const BOXES: [string, number, string][] = [
  ["box A", 1, "1/40"],
  ["box B", 6, "6/40"],
  ["box C", 8, "8/40"],
  ["box D", 0, "0"],
];
const boxes: Branch[] = BOXES.map(([name, red, product]) => ({
  name,
  icon: { kind: "bag", red, black: 10 - red },
  p: ["1/4", 1 / 4],
  leaves: two(
    ["red", `${red}/10`, red / 10, product],
    ["not red", `${10 - red}/10`, 1 - red / 10, `${10 - red}/40`],
  ),
}));
export const questionsMisc13: Question[] = [
  {
    n: 1,
    ask: x`$A$ and $B$ are two events such that $P(A)\ne 0$. Find $P(B\mid A)$, if`,
    topic: "Two special cases",
    parts: [
      {
        label: "(i)",
        ask: "$A$ is a subset of $B$",
        ...part(
          crowd({
            title: "A lies inside of B",
            a: 4,
            b: 7,
            both: 4,
            total: 12,
            names: ["A", "B"],
            given: "a",
            ask: "b",
            words: ["children with A", "of them with B"],
            result: "1",
            note: "Every child with a red shirt (A) also has a balloon (B).",
            end: "All 4 children with a red shirt have a balloon: 4/4 = 1. It is certain.",
          }),
          make(
            "The common part is A",
            "If A lies inside of B, A and B together is just A.",
            ["given"],
            [[x`A\subset B`, "whenever A happens, B happens, too"]],
            [
              ["Common part", x`$$A\cap B = A$$`],
              ["Formula", x`$$P(B\mid A) = \frac{P(A)}{P(A)} = 1$$`],
            ],
            [
              [
                "What does subset mean?",
                "Whenever $A$ happens, $B$ happens, too.",
              ],
              ["Common part", x`$$A\cap B = A$$`],
              [
                "Formula",
                x`$$P(B\mid A) = \frac{P(A\cap B)}{P(A)} = \frac{P(A)}{P(A)}$$`,
              ],
              [
                "Result",
                x`$$P(B\mid A) = 1$$
If $A$ has happened, $B$ is certain.`,
              ],
            ],
          ),
          "$1$",
        ),
      },
      {
        label: "(ii)",
        ask: x`$A\cap B = \phi$`,
        ...part(
          crowd({
            title: "Nothing in common",
            a: 4,
            b: 5,
            both: 0,
            total: 12,
            names: ["A", "B"],
            given: "a",
            ask: "b",
            words: ["children with A", "of them with B"],
            result: "0",
            note: "No child has a red shirt and a balloon together.",
            end: "Of the 4 children with a red shirt nobody has a balloon: 0/4 = 0.",
          }),
          make(
            "The common part is empty",
            "If A happens, B can not happen.",
            ["given"],
            [[x`\phi`, "empty set: nothing in common (say: phi)"]],
            [
              ["Common part", x`$$P(A\cap B) = 0$$`],
              ["Formula", x`$$P(B\mid A) = \frac{0}{P(A)} = 0$$`],
            ],
            [
              ["What does it mean?", "$A$ and $B$ never happen together."],
              ["Common part", x`$$P(A\cap B) = 0$$`],
              [
                "Formula",
                x`$$P(B\mid A) = \frac{P(A\cap B)}{P(A)} = \frac{0}{P(A)} = 0$$
If $A$ has happened, $B$ is impossible.`,
              ],
            ],
          ),
          "$0$",
        ),
      },
    ],
  },
  {
    n: 2,
    ask: "A couple has two children,",
    topic: "Four kinds of families",
    parts: [
      family(
        "(i)",
        "Find the probability that both children are males, if it is known that at least one of the children is male.",
        (s) => s.includes("b"),
        "bb",
        ["at least one boy", "two boys"],
        ["1/3", 1 / 3],
        [
          "At least one boy: 3 kinds of families are left.",
          "In only one of them both children are boys.",
        ],
        [
          ["Given families", x`$$BB,\ BG,\ GB$$`],
          [
            "Two boys",
            x`Only $BB$:
$$\frac13$$`,
          ],
        ],
        [
          [
            "All families",
            x`The older child stands first:
$$BB,\ BG,\ GB,\ GG$$
All $4$ are equally likely.`,
          ],
          [
            "At least one boy",
            x`$GG$ is gone. $3$ families are left:
$$BB,\ BG,\ GB$$`,
          ],
          ["Two boys", "Only $BB$."],
          ["Divide", x`$$P = \frac13$$`],
        ],
        x`$\frac13$`,
      ),
      family(
        "(ii)",
        "Find the probability that both children are females, if it is known that the elder child is a female.",
        (s) => s[0] === "g",
        "gg",
        ["elder is a girl", "two girls"],
        ["1/2", 1 / 2],
        [
          "The elder child is a girl: 2 kinds of families are left.",
          "In one of them both children are girls.",
        ],
        [
          ["Given families", x`$$GB,\ GG$$`],
          [
            "Two girls",
            x`Only $GG$:
$$\frac12$$`,
          ],
        ],
        [
          [
            "All families",
            x`The older child stands first:
$$BB,\ BG,\ GB,\ GG$$`,
          ],
          [
            "The elder child is a girl",
            x`The first letter is $G$:
$$GB,\ GG$$`,
          ],
          ["Two girls", "Only $GG$."],
          [
            "Divide",
            x`$$P = \frac12$$
Compare with part (i): here we know **which** child is a girl.`,
          ],
        ],
        x`$\frac12$`,
      ),
    ],
  },
  question({
    n: 3,
    ask: x`Suppose that $5\%$ of men and $0.25\%$ of women have grey hair. A grey haired person is selected at random. What is the probability of this person being male? Assume that there are equal number of males and females.`,
    topic: "A person with grey hair",
    story: tree({
      title: "A person with grey hair",
      branches: [
        {
          name: "man",
          icon: { kind: "kid", i: 0 },
          p: ["0.5", 0.5],
          leaves: two(
            ["grey hair", "0.05", 0.05, "0.025"],
            ["other hair", "0.95", 0.95, "0.475"],
          ),
        },
        {
          name: "woman",
          icon: { kind: "kid", i: 1 },
          p: ["0.5", 0.5],
          leaves: two(
            ["grey hair", "0.0025", 0.0025, "0.00125"],
            ["other hair", "0.9975", 0.9975, "0.49875"],
          ),
        },
      ],
      hit: "grey hair",
      asked: 0,
      sum: ["0.02625", 0.02625],
      result: ["20/21", 20 / 21],
      note: "Half of the people are men, half are women.",
      end: "The bar shows all people with grey hair. 20 of 21 are men.",
    }),
    ways: bayes({
      event: "the person has grey hair",
      routes: [
        {
          letter: "E_1",
          meaning: "the person is a man",
          p: "0.5",
          q: "0.05",
          product: "0.025",
        },
        {
          letter: "E_2",
          meaning: "the person is a woman",
          p: "0.5",
          q: "0.0025",
          product: "0.00125",
        },
      ],
      notes: [x`$5\%$ is $0.05$.`, x`$0.25\%$ is $0.0025$.`],
      asked: 0,
      sum: "0.025+0.00125 = 0.02625",
      result: x`\frac{0.025}{0.02625} = \frac{2500}{2625} = \frac{20}{21}`,
    }),
    answer: x`$\frac{20}{21}$`,
  }),
  question({
    n: 4,
    ask: x`Suppose that $90\%$ of people are right-handed. What is the probability that at most $6$ of a random sample of $10$ people are right-handed?`,
    topic: "Ten people hold up one hand",
    story: hands({
      title: "How many of 10 people are right-handed?",
      n: 10,
      p: 0.9,
      most: 6,
      note: "Each bar shows how often this number comes. 9 of 10 is the most common result.",
      end: "“At most 6” are the red bars from 0 to 6. Together they are only about 0.0128.",
    }),
    ways: make(
      "Go over the opposite event",
      "“At most 6” is the opposite of “7, 8, 9 or 10”.",
      [
        [
          x`P(r) = {}^{10}C_r\,(0.9)^r(0.1)^{10-r}`,
          "Exactly r of 10 people: number of choices, times r right hands, times the rest left hands.",
        ],
        "not",
      ],
      [
        ["r", "number of right-handed people"],
        [x`{}^{10}C_r`, "number of ways to choose r of 10 people"],
      ],
      [
        ["Exactly r people", x`$$P(r) = {}^{10}C_r\,(0.9)^r(0.1)^{10-r}$$`],
        [
          "Opposite: 7 or more",
          x`$$\sum_{r=7}^{10}{}^{10}C_r\,(0.9)^r(0.1)^{10-r}$$`,
        ],
        ["At most 6", x`$$1-\sum_{r=7}^{10}{}^{10}C_r\,(0.9)^r(0.1)^{10-r}$$`],
      ],
      [
        [
          "One person",
          "Right-handed with $0.9$, left-handed with $0.1$. The $10$ people are independent.",
        ],
        [
          "One fixed order",
          x`$r$ right hands and $10-r$ left hands:
$$(0.9)^r(0.1)^{10-r}$$`,
        ],
        [
          "How many orders?",
          x`We choose $r$ of $10$ people. This gives $\,{}^{10}C_r$ orders:
$$P(r) = {}^{10}C_r\,(0.9)^r(0.1)^{10-r}$$`,
        ],
        [
          "Opposite event",
          "“At most $6$” has $7$ cases ($0$ to $6$). The opposite has only $4$: $7, 8, 9, 10$.",
        ],
        [
          "Result",
          x`$$1-\sum_{r=7}^{10}{}^{10}C_r\,(0.9)^r(0.1)^{10-r}$$
This is about $0.0128$.`,
        ],
      ],
    ),
    answer: x`$1-\displaystyle\sum_{r=7}^{10}{}^{10}C_r\,(0.9)^r(0.1)^{10-r}$ (about $0.0128$)`,
  }),
  question({
    n: 5,
    ask: "If a leap year is selected at random, what is the chance that it will contain $53$ tuesdays?",
    topic: "Two days more than 52 weeks",
    story: outcomes({
      title: "The two extra days of a leap year",
      faces: LEAP,
      cols: 2,
      shape: 2.6,
      levels: [
        {
          name: "all pairs",
          caption:
            "366 days are 52 weeks and 2 more days. These 2 days follow each other: 7 pairs are possible.",
        },
        {
          name: "with a Tuesday",
          keep: (i) => i < 2,
          mark: (i) => i < 2,
          caption:
            "Only two pairs contain a Tuesday: Monday and Tuesday, or Tuesday and Wednesday.",
        },
      ],
      cards: [
        { name: "extra days", value: "2", from: 0, color: "#334155" },
        { name: "possible pairs", value: "7", from: 0, color: "#334155" },
        { name: "with a Tuesday", value: "2", from: 1, color: "#15803D" },
        { name: "probability", value: "2/7", from: 1, ok: true },
      ],
      tests: [["days", () => 52 * 7 + 2, () => 366]],
    }),
    ways: make(
      "Look at the two extra days",
      "52 full weeks have 52 Tuesdays. The extra days decide.",
      [["366 = 52\\cdot 7+2", "A leap year has 52 weeks and 2 more days."]],
      [["366", "days in a leap year"]],
      [
        ["Extra days", x`$$366-52\cdot 7 = 2$$`],
        [
          "Pairs with a Tuesday",
          x`$2$ of $7$ pairs: (Mon, Tue) and (Tue, Wed).
$$\frac27$$`,
        ],
      ],
      [
        [
          "Full weeks",
          x`A leap year has $366$ days.
$$366-52\cdot 7 = 2$$
So there are $52$ weeks and $2$ days.`,
        ],
        [
          "52 Tuesdays are certain",
          "Every full week has one Tuesday. For the $53$rd Tuesday, one of the $2$ extra days must be a Tuesday.",
        ],
        [
          "Which pairs are possible?",
          "(Mon, Tue), (Tue, Wed), (Wed, Thu), (Thu, Fri), (Fri, Sat), (Sat, Sun), (Sun, Mon): these are $7$ pairs.",
        ],
        [
          "Pairs with a Tuesday",
          "(Mon, Tue) and (Tue, Wed): these are $2$ pairs.",
        ],
        ["Divide", x`$$\frac27$$`],
      ],
    ),
    answer: x`$\frac27$`,
  }),
  question({
    n: 6,
    ask: "Suppose we have four boxes $A, B, C$ and $D$ containing coloured marbles as given below:\n\n| Box | Red | White | Black |\n|---|---|---|---|\n| A | 1 | 6 | 3 |\n| B | 6 | 2 | 2 |\n| C | 8 | 1 | 1 |\n| D | 0 | 6 | 4 |\n\nOne of the boxes has been selected at random and a single marble is drawn from it. If the marble is red, what is the probability that it was drawn from box $A$?, box $B$?, box $C$?",
    topic: "Four boxes, one red marble",
    story: tree({
      title: "The marble is red",
      branches: boxes,
      hit: "red marble",
      asked: 0,
      sum: ["15/40", 15 / 40],
      result: ["1/15", 1 / 15],
      note: "Each box has 10 marbles. Red marbles: A has 1, B has 6, C has 8, D has none.",
      end: "15 red marbles in all boxes: 1 is from A, 6 are from B, 8 are from C.",
    }),
    ways: make(
      "Compare the red marbles",
      "All boxes have 10 marbles. So we may simply count the red ones.",
      ["bayes"],
      [
        ["R", "the marble is red"],
        ["A,\\ B,\\ C,\\ D", "the box that was chosen"],
      ],
      [
        [
          "Multiply along each way",
          x`$$\frac14\cdot\frac{1}{10} = \frac{1}{40}$$
$$\frac14\cdot\frac{6}{10} = \frac{6}{40}$$
$$\frac14\cdot\frac{8}{10} = \frac{8}{40}$$`,
        ],
        [
          "Add",
          x`$$\frac{1}{40}+\frac{6}{40}+\frac{8}{40}+0 = \frac{15}{40}$$`,
        ],
        [
          "Divide each way by the sum",
          x`$$P(A\mid R) = \frac{1}{15}$$
$$P(B\mid R) = \frac{6}{15} = \frac25$$
$$P(C\mid R) = \frac{8}{15}$$`,
        ],
      ],
      [
        [
          "Choose a box",
          x`There are $4$ boxes. Each has the probability $\frac14$.`,
        ],
        [
          "Red marble from box A",
          x`$1$ of $10$ marbles is red:
$$\frac14\cdot\frac{1}{10} = \frac{1}{40}$$`,
        ],
        [
          "Red marble from box B",
          x`$6$ of $10$ marbles are red:
$$\frac14\cdot\frac{6}{10} = \frac{6}{40}$$`,
        ],
        [
          "Red marble from box C",
          x`$8$ of $10$ marbles are red:
$$\frac14\cdot\frac{8}{10} = \frac{8}{40}$$`,
        ],
        ["Box D", "It has no red marble. This way gives $0$."],
        [
          "Add all ways",
          x`$$P(R) = \frac{1}{40}+\frac{6}{40}+\frac{8}{40} = \frac{15}{40}$$`,
        ],
        [
          "Divide each way by the sum",
          x`$$P(A\mid R) = \frac{1}{40}\div\frac{15}{40} = \frac{1}{15}$$
$$P(B\mid R) = \frac{6}{40}\div\frac{15}{40} = \frac25$$
$$P(C\mid R) = \frac{8}{40}\div\frac{15}{40} = \frac{8}{15}$$`,
        ],
      ],
    ),
    answer: x`Box $A$: $\frac{1}{15}$, box $B$: $\frac25$, box $C$: $\frac{8}{15}$`,
  }),
  question({
    n: 7,
    ask: x`Assume that the chances of a patient having a heart attack is $40\%$. It is also assumed that a meditation and yoga course reduce the risk of heart attack by $30\%$ and prescription of certain drug reduces its chances by $25\%$. At a time a patient can choose any one of the two options with equal probabilities. It is given that after going through one of the two options the patient selected at random suffers a heart attack. Find the probability that the patient followed a course of meditation and yoga?`,
    topic: "Yoga or a drug?",
    story: tree({
      title: "The patient has a heart attack",
      branches: [
        {
          name: "yoga",
          icon: { kind: "kid", i: 4 },
          p: ["0.5", 0.5],
          leaves: two(
            ["heart attack", "0.28", 0.28, "0.14"],
            ["no attack", "0.72", 0.72, "0.36"],
          ),
        },
        {
          name: "drug",
          icon: { kind: "kid", i: 2 },
          p: ["0.5", 0.5],
          leaves: two(
            ["heart attack", "0.30", 0.3, "0.15"],
            ["no attack", "0.70", 0.7, "0.35"],
          ),
        },
      ],
      hit: "heart attack",
      asked: 0,
      sum: ["0.29", 0.29],
      result: ["14/29", 14 / 29],
      note: "Yoga makes the risk 30 % smaller: 0.40 · 0.70 = 0.28. The drug makes it 25 % smaller: 0.40 · 0.75 = 0.30.",
      end: "The bar shows all heart attacks. 14 of 29 patients had chosen yoga.",
    }),
    ways: bayes({
      event: "the patient has a heart attack",
      before: [
        [
          "Risk after yoga",
          x`$30\%$ less means: $70\%$ of the risk is left.
$$0.40\times 0.70 = 0.28$$`,
        ],
        [
          "Risk after the drug",
          x`$25\%$ less means: $75\%$ of the risk is left.
$$0.40\times 0.75 = 0.30$$`,
        ],
      ],
      routes: [
        {
          letter: "E_1",
          meaning: "meditation and yoga",
          p: "0.5",
          q: "0.28",
          product: "0.14",
        },
        {
          letter: "E_2",
          meaning: "the drug",
          p: "0.5",
          q: "0.30",
          product: "0.15",
        },
      ],
      asked: 0,
      sum: "0.14+0.15 = 0.29",
      result: x`\frac{0.14}{0.29} = \frac{14}{29}`,
    }),
    answer: x`$\frac{14}{29}$`,
  }),
  question({
    n: 8,
    ask: x`If each element of a second order determinant is either zero or one, what is the probability that the value of the determinant is positive? (Assume that the individual entries of the determinant are chosen independently, each value being assumed with probability $\frac12$).`,
    topic: "Sixteen small determinants",
    story: outcomes({
      title: "All determinants with 0 and 1",
      faces: BITS,
      cols: 4,
      shape: 1.25,
      levels: [
        {
          name: "all determinants",
          caption:
            "4 places, and 2 numbers for each place: 2 · 2 · 2 · 2 = 16 determinants.",
        },
        {
          name: "positive value",
          keep: (i) => det(i) > 0,
          mark: (i) => det(i) > 0,
          caption:
            "The value ad − bc is positive only if a = d = 1 and bc = 0. There are 3 such determinants.",
        },
      ],
      cards: [
        { name: "all determinants", value: "16", from: 0, color: "#334155" },
        { name: "positive", value: "3", from: 1, color: "#15803D" },
        { name: "probability", value: "3/16", from: 1, ok: true },
      ],
      tests: [
        [
          "positive ones",
          () => BITS.filter((_, i) => det(i) > 0).length,
          () => 3,
        ],
      ],
    }),
    ways: make(
      "When is ad − bc positive?",
      "With 0 and 1 the value can only be 1, 0 or −1.",
      [
        [
          x`\begin{vmatrix}a&b\\c&d\end{vmatrix} = ad-bc`,
          "Value of a determinant of second order.",
        ],
      ],
      [["a,\\ b,\\ c,\\ d", "the four numbers, each 0 or 1"]],
      [
        ["All determinants", x`$$2\cdot 2\cdot 2\cdot 2 = 16$$`],
        [
          "Positive ones",
          x`$ad = 1$ and $bc = 0$. So $a = d = 1$, and $(b,c)$ is $(0,0)$, $(0,1)$ or $(1,0)$: $3$ determinants.`,
        ],
        ["Divide", x`$$\frac{3}{16}$$`],
      ],
      [
        [
          "How many determinants?",
          x`$4$ places, and each has $2$ possible numbers:
$$2\cdot 2\cdot 2\cdot 2 = 16$$
All are equally likely.`,
        ],
        [
          "When is the value positive?",
          "$ad$ and $bc$ can only be $0$ or $1$. So $ad-bc$ is positive only for $ad = 1$ and $bc = 0$.",
        ],
        ["ad = 1", "Both numbers must be $1$: $a = 1$ and $d = 1$. One way."],
        [
          "bc = 0",
          "At least one of both is $0$: $(0,0)$, $(0,1)$, $(1,0)$. Three ways.",
        ],
        ["Divide", x`$$\frac{1\cdot 3}{16} = \frac{3}{16}$$`],
      ],
    ),
    answer: x`$\frac{3}{16}$`,
  }),
  {
    n: 9,
    ask: "An electronic assembly consists of two subsystems, say, $A$ and $B$. From previous testing procedures, the following probabilities are assumed to be known:\n$$P(A\\text{ fails}) = 0.2$$\n$$P(B\\text{ fails alone}) = 0.15$$\n$$P(A\\text{ and }B\\text{ fail}) = 0.15$$\nEvaluate the following probabilities",
    topic: "100 devices with two parts",
    parts: [
      {
        label: "(i)",
        ask: x`$P(A\text{ fails}\mid B\text{ has failed})$`,
        ...part(
          crowd({
            title: "100 devices: B has failed",
            a: 20,
            b: 30,
            both: 15,
            total: 100,
            names: ["A fails", "B fails"],
            given: "b",
            ask: "a",
            words: ["B has failed", "and A, too"],
            result: "0.5",
            note: "100 devices. Red shirt: A fails (20). Balloon: B fails (15 alone and 15 together with A).",
            end: "In 30 devices B has failed. In 15 of them A has failed, too: 15/30 = 0.5.",
            tests: [["ratio", () => 0.15 / 0.3, () => 0.5]],
          }),
          make(
            "First find P(B fails)",
            "B fails alone or together with A. Add both.",
            ["given"],
            [["A,\\ B", "part A fails, part B fails"]],
            [
              ["B fails", x`$$0.15+0.15 = 0.30$$`],
              ["Divide", x`$$P(A\mid B) = \frac{0.15}{0.30} = 0.5$$`],
            ],
            [
              [
                "What does “alone” mean?",
                "“$B$ fails alone”: $B$ fails, but $A$ works.",
              ],
              [
                "When does B fail?",
                x`Alone, or together with $A$:
$$P(B) = 0.15+0.15 = 0.30$$`,
              ],
              [
                "B is given",
                x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)} = \frac{0.15}{0.30}$$`,
              ],
              ["Result", x`$$\frac{0.15}{0.30} = 0.5$$`],
            ],
          ),
          "$0.5$",
        ),
      },
      {
        label: "(ii)",
        ask: x`$P(A\text{ fails alone})$`,
        ...part(
          crowd({
            title: "100 devices: only A fails",
            a: 20,
            b: 30,
            both: 15,
            total: 100,
            names: ["A fails", "B fails"],
            given: "all",
            ask: "onlyA",
            words: ["all devices", "only A fails"],
            result: "0.05",
            note: "100 devices. Red shirt: A fails (20). Balloon: B fails (30). Both: 15.",
            end: "A fails in 20 devices, but in 15 of them B fails, too. So A fails alone in 5 devices.",
            tests: [["difference", () => 0.2 - 0.15, () => 0.05]],
          }),
          make(
            "Take the common part away",
            "A fails alone: A fails, but not together with B.",
            [
              [
                "P(\\text{only }A) = P(A)-P(A\\cap B)",
                "A without the common part.",
              ],
            ],
            [["A,\\ B", "part A fails, part B fails"]],
            [
              ["Subtract", x`$$P(A)-P(A\cap B) = 0.2-0.15$$`],
              ["Result", "$$0.2-0.15 = 0.05$$"],
            ],
            [
              [
                "When does A fail?",
                "Alone, or together with $B$. Both together give $0.2$.",
              ],
              ["Common part", x`$$P(A\cap B) = 0.15$$`],
              ["Subtract", "$$0.2-0.15 = 0.05$$"],
            ],
          ),
          "$0.05$",
        ),
      },
    ],
  },
  question({
    n: 10,
    ask: "Bag I contains $3$ red and $4$ black balls and Bag II contains $4$ red and $5$ black balls. One ball is transferred from Bag I to Bag II and then a ball is drawn from Bag II. The ball so drawn is found to be red in colour. Find the probability that the transferred ball is black.",
    topic: "One ball changes the bag",
    story: tree({
      title: "Bag II after the transfer",
      branches: [
        {
          name: "red goes over",
          icon: { kind: "bag", red: 5, black: 5 },
          p: ["3/7", 3 / 7],
          leaves: two(
            ["red ball", "5/10", 1 / 2, "15/70"],
            ["black ball", "5/10", 1 / 2, "15/70"],
          ),
        },
        {
          name: "black goes over",
          icon: { kind: "bag", red: 4, black: 6 },
          p: ["4/7", 4 / 7],
          leaves: two(
            ["red ball", "4/10", 2 / 5, "16/70"],
            ["black ball", "6/10", 3 / 5, "24/70"],
          ),
        },
      ],
      hit: "red ball",
      asked: 1,
      sum: ["31/70", 31 / 70],
      result: ["16/31", 16 / 31],
      note: "Bag I has 3 red and 4 black balls. One of them goes into bag II. Then bag II has 10 balls.",
      end: "The bar shows all ways to a red ball. In 16 of 31 cases the transferred ball was black.",
    }),
    ways: bayes({
      event: "the ball from bag II is red",
      routes: [
        {
          letter: "E_1",
          meaning: "a red ball goes over",
          p: x`\frac37`,
          q: x`\frac{5}{10}`,
          product: x`\frac{15}{70}`,
        },
        {
          letter: "E_2",
          meaning: "a black ball goes over",
          p: x`\frac47`,
          q: x`\frac{4}{10}`,
          product: x`\frac{16}{70}`,
        },
      ],
      notes: [
        "Then bag II has $5$ red and $5$ black balls.",
        "Then bag II has $4$ red and $6$ black balls.",
      ],
      asked: 1,
      sum: x`\frac{15}{70}+\frac{16}{70} = \frac{31}{70}`,
      result: x`\frac{16}{70}\div\frac{31}{70} = \frac{16}{31}`,
    }),
    answer: x`$\frac{16}{31}$`,
  }),
  question({
    n: 11,
    ask: x`If $A$ and $B$ are two events such that $P(A)\ne 0$ and $P(B\mid A) = 1$, then`,
    options: [
      x`(A) $A\subset B$`,
      x`(B) $B\subset A$`,
      x`(C) $B = \phi$`,
      x`(D) $A = \phi$`,
    ],
    topic: "All red shirts have a balloon",
    story: crowd({
      title: "P(B | A) = 1",
      a: 4,
      b: 7,
      both: 4,
      total: 12,
      names: ["A", "B"],
      given: "a",
      ask: "b",
      words: ["children with A", "of them with B"],
      result: "4/4 = 1",
      note: "4 children have a red shirt (A), 7 have a balloon (B).",
      end: "Every child with a red shirt has a balloon. So A lies inside of B.",
    }),
    ways: make(
      "Read the 1 as “always”",
      "If A has happened, B is certain.",
      ["given"],
      [[x`A\subset B`, "A lies inside of B"]],
      [
        [
          "Formula",
          x`$$\frac{P(A\cap B)}{P(A)} = 1$$
$$P(A\cap B) = P(A)$$`,
        ],
        [
          "Decide",
          x`The common part is all of $A$. So $A\subset B$. Answer **(A)**.`,
        ],
      ],
      [
        ["Formula", x`$$P(B\mid A) = \frac{P(A\cap B)}{P(A)} = 1$$`],
        ["Top and bottom are equal", x`$$P(A\cap B) = P(A)$$`],
        [
          "What does this mean?",
          "The common part is as large as $A$. So nothing of $A$ lies outside of $B$.",
        ],
        [
          "Decide",
          x`$$A\subset B$$
Answer **(A)**.`,
        ],
      ],
    ),
    answer: x`(A) $A\subset B$`,
  }),
  question({
    n: 12,
    ask: x`If $P(A\mid B)>P(A)$, then which of the following is correct:`,
    options: [
      x`(A) $P(B\mid A)<P(B)$`,
      x`(B) $P(A\cap B)<P(A)\cdot P(B)$`,
      x`(C) $P(B\mid A)>P(B)$`,
      x`(D) $P(B\mid A) = P(B)$`,
    ],
    topic: "Both help each other",
    story: crowd({
      title: "An example with 12 children",
      a: 6,
      b: 4,
      both: 3,
      total: 12,
      names: ["A", "B"],
      given: "a",
      ask: "b",
      words: ["children with A", "of them with B"],
      result: "3/6",
      cards: [{ name: "P(B): 4 of 12", value: "4/12", color: "#1D4ED8" }],
      note: "P(A) = 6/12, and P(A | B) = 3/4. This is more. So B helps A.",
      end: "P(B | A) = 3/6, but P(B) = 4/12. So A helps B, too.",
      tests: [
        ["first fact", () => Number(3 / 4 > 6 / 12), () => 1],
        ["result", () => Number(3 / 6 > 4 / 12), () => 1],
      ],
    }),
    ways: make(
      "Go over the common part",
      "Write the first fact with the formula. Then divide by P(A).",
      ["given"],
      [[x`A\cap B`, "both events happen"]],
      [
        [
          "First fact",
          x`$$\frac{P(A\cap B)}{P(B)}>P(A)$$
$$P(A\cap B)>P(A)\cdot P(B)$$`,
        ],
        [
          "Divide by P(A)",
          x`$$P(B\mid A)>P(B)$$
Answer **(C)**.`,
        ],
      ],
      [
        ["Write the first fact", x`$$\frac{P(A\cap B)}{P(B)}>P(A)$$`],
        [
          "Multiply with P(B)",
          x`$$P(A\cap B)>P(A)\cdot P(B)$$
So option (B) is wrong.`,
        ],
        ["Divide by P(A)", x`$$\frac{P(A\cap B)}{P(A)}>P(B)$$`],
        [
          "Read the left side",
          x`This is $P(B\mid A)$:
$$P(B\mid A)>P(B)$$
Answer **(C)**.`,
        ],
      ],
    ),
    answer: x`(C) $P(B\mid A)>P(B)$`,
  }),
  question({
    n: 13,
    ask: x`If $A$ and $B$ are any two events such that $P(A)+P(B)-P(A\text{ and }B) = P(A)$, then`,
    options: [
      x`(A) $P(B\mid A) = 1$`,
      x`(B) $P(A\mid B) = 1$`,
      x`(C) $P(B\mid A) = 0$`,
      x`(D) $P(A\mid B) = 0$`,
    ],
    topic: "All balloons belong to red shirts",
    story: crowd({
      title: "B lies inside of A",
      a: 7,
      b: 4,
      both: 4,
      total: 12,
      names: ["A", "B"],
      given: "b",
      ask: "a",
      words: ["children with B", "of them with A"],
      result: "4/4 = 1",
      note: "7 + 4 − 4 = 7: “A or B” is not larger than A alone. So every balloon belongs to a red shirt.",
      end: "All 4 children with a balloon have a red shirt: P(A | B) = 1.",
      tests: [["sum", () => 7 + 4 - 4, () => 7]],
    }),
    ways: make(
      "P(A) cancels",
      "P(A) stands on both sides. Take it away.",
      ["given"],
      [[x`P(A\cap B)`, "probability of A and B"]],
      [
        [
          "Take P(A) away",
          x`$$P(B)-P(A\cap B) = 0$$
$$P(A\cap B) = P(B)$$`,
        ],
        [
          "Divide by P(B)",
          x`$$P(A\mid B) = \frac{P(B)}{P(B)} = 1$$
Answer **(B)**.`,
        ],
      ],
      [
        [
          "Look at both sides",
          x`$P(A)$ stands on the left and on the right side. Take it away:
$$P(B)-P(A\cap B) = 0$$`,
        ],
        [
          "Common part",
          x`$$P(A\cap B) = P(B)$$
All of $B$ lies inside of $A$.`,
        ],
        [
          "Formula",
          x`$$P(A\mid B) = \frac{P(A\cap B)}{P(B)} = \frac{P(B)}{P(B)}$$`,
        ],
        [
          "Result",
          x`$$P(A\mid B) = 1$$
Answer **(B)**.`,
        ],
      ],
    ),
    answer: x`(B) $P(A\mid B) = 1$`,
  }),
];
