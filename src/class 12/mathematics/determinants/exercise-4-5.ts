import {
  detail,
  solve,
  withModels,
  type Question,
  type Way,
} from "../shared/exercises";
import { adjoint, determinant, product, tex } from "../shared/matrix";
import { productRow } from "../matrices/ways";
import { crossModel, gapModel } from "./3d-models/stories";
import * as board from "./2d-frames/boards";
import * as town from "./2d-frames/town";
import * as data from "./data";
import {
  adj,
  CROSS,
  crossTex,
  DET,
  EXPAND,
  expandLines,
  mat,
  type Pair,
  systemAnswer,
  systemAsk,
  systemWay,
} from "./ways";

const x = String.raw;
const ONE: Pair = [
  x`|A|\ne 0\ \Rightarrow\ \text{exactly one solution}`,
  "The system is consistent.",
];
const NONE: Pair = [
  x`|A| = 0,\ (\text{adj}\,A)B\ne O\ \Rightarrow\ \text{no solution}`,
  "The system is inconsistent.",
];
const LETTERS: Pair[] = [
  ["A", "numbers in front of the letters"],
  ["B", "numbers on the right side"],
  DET,
];
const CONSISTENT = "**Consistent** means: there is at least one solution.";

/** Two roads: consistent or not. */
const roadWay = (
  system: data.System,
  meet: string | null,
  last: number,
): Way => {
  const [a, b] = system;
  const d = determinant(a);
  const det = `$$|A| = ${crossTex(a)} = ${tex(d)}$$`;
  const write = `$$A = ${mat(a)},\\quad B = ${mat(b)}$$`;
  const top = product(adjoint(a), b);
  return solve(
    "Look at |A|",
    "If |A| is not 0, there is exactly one solution.",
    meet
      ? [
          ["Write A and B", write, 0],
          [
            "Determinant",
            `${det}\n$|A|\\ne 0$, so the system is **consistent**.`,
            1,
          ],
        ]
      : [
          ["Write A and B", write, 0],
          ["Determinant", det, 0.5],
          [
            "Look at (adj A)B",
            `$$(${adj})B = ${mat(adjoint(a))}${mat(b)} = ${mat(top)}$$\nThis is not $O$. So the system is **inconsistent**.`,
            last,
          ],
        ],
    detail(
      meet ? [ONE, CROSS] : [NONE, CROSS],
      LETTERS,
      ["The question", `${CONSISTENT} In the picture: do both roads meet?`, 0],
      ["Write A and B", write, 0],
      ["Determinant", det, meet ? 0.6 : 0.4],
      ...(meet
        ? [
            [
              "Decide",
              x`$|A| = ${tex(d)}$ is not 0. So there is exactly one solution, and the system is **consistent**.`,
              1,
            ] as [string, string, number],
            [
              "Look at the picture",
              `The roads meet at $${meet}$. This point fits both equations.`,
              last,
            ] as [string, string, number],
          ]
        : [
            [
              "|A| = 0: look at adj A",
              `Swap and change signs.\n$$${adj} = ${mat(adjoint(a))}$$`,
              0.6,
            ] as [string, string, number],
            [
              "Multiply with B",
              `${adjoint(a)
                .map((_, i) => productRow(adjoint(a), b, i))
                .join("\n")}\n$$(${adj})B = ${mat(top)}$$`,
              0.8,
            ] as [string, string, number],
            [
              "Decide",
              x`$(\text{adj}\,A)B\ne O$. So there is no solution. The system is **inconsistent**: the roads are parallel.`,
              last,
            ] as [string, string, number],
          ]),
    ),
  );
};
const solving = "Solve the system of linear equations, using matrix method.\n";
const examine = "Examine the consistency of the system of equations.\n";
const S1: data.System = [
  [
    [1, 2],
    [2, 3],
  ],
  [[2], [3]],
];
const S2: data.System = [
  [
    [2, -1],
    [1, 1],
  ],
  [[5], [4]],
];
const S3: data.System = [
  [
    [1, 3],
    [2, 6],
  ],
  [[5], [8]],
];
const [a5, b5] = data.S5;
const det5 = expandLines(a5, ["col", 0]);
const det6 = expandLines(data.S6[0], ["row", 0]);

export const questions45: Question[] = withModels(
  [
    {
      n: 1,
      ask: examine + systemAsk(S1),
      topic: "Two roads: do they meet?",
      story: town.road1,
      ways: [roadWay(S1, "(0, 1)", 2)],
      answer: "Consistent",
    },
    {
      n: 2,
      ask: examine + systemAsk(S2),
      topic: "Two roads that cross",
      story: town.road2,
      ways: [roadWay(S2, "(3, 1)", 2)],
      answer: "Consistent",
    },
    {
      n: 3,
      ask: examine + systemAsk(S3),
      topic: "Two parallel roads",
      story: town.road3,
      ways: [roadWay(S3, null, 1)],
      answer: "Inconsistent",
    },
    {
      n: 4,
      ask: `${examine}$$x+y+z = 1$$\n$$2x+3y+2z = 2$$\n$$ax+ay+2az = 4$$`,
      topic: "A determinant with the letter a",
      story: board.letters4,
      ways: [
        solve(
          "Look at |A|",
          "Expand along row 1. The result depends on a.",
          [
            [
              "Determinant",
              x`$$|A| = \begin{vmatrix}1 & 1 & 1\\ 2 & 3 & 2\\ a & a & 2a\end{vmatrix}$$
$$= 1(6a-2a)-1(4a-2a)+1(2a-3a)$$
$$= 4a-2a-a = a$$`,
              4,
            ],
            [
              "Decide",
              x`For $a\ne 0$ is $|A|\ne 0$. So the system is **consistent**.`,
              4,
            ],
          ],
          detail(
            [ONE, EXPAND, CROSS],
            [...LETTERS, ["a", "a number in the third equation"]],
            [
              "Write A",
              x`$$A = \begin{bmatrix}1 & 1 & 1\\ 2 & 3 & 2\\ a & a & 2a\end{bmatrix}$$`,
              0,
            ],
            ["First part", x`$$1\cdot(3\cdot 2a-2\cdot a) = 6a-2a = 4a$$`, 1],
            [
              "Second part, with minus",
              x`$$-1\cdot(2\cdot 2a-2\cdot a) = -(4a-2a) = -2a$$`,
              2,
            ],
            ["Third part", x`$$1\cdot(2\cdot a-3\cdot a) = -a$$`, 3],
            ["Add", x`$$|A| = 4a-2a-a = a$$`, 4],
            [
              "Decide",
              x`If $a\ne 0$, then $|A|\ne 0$, and there is exactly one solution: **consistent**. For $a = 0$ the third equation says that 0 is equal to 4. This is impossible. So the book means $a\ne 0$.`,
              4,
            ],
          ),
        ),
      ],
      answer: x`Consistent (for $a\ne 0$)`,
    },
    {
      n: 5,
      ask: examine + systemAsk(data.S5),
      topic: "Three planes without a common point",
      story: board.none5,
      ways: [
        solve(
          "Look at |A|, then at (adj A)B",
          "|A| is 0. Then (adj A)B decides.",
          [
            ...det5.short,
            [
              "Look at (adj A)B",
              `$$(${adj})B = ${mat(adjoint(a5))}${mat(b5)}$$\n$$= ${mat(product(adjoint(a5), b5))}\\ne O$$\nSo the system is **inconsistent**.`,
              7,
            ],
          ],
          detail(
            [NONE, EXPAND, CROSS],
            LETTERS,
            [
              "Write A and B",
              `If a letter is missing, write 0.\n$$A = ${mat(a5)},\\quad B = ${mat(b5)}$$`,
              0,
            ],
            ...det5.long,
            [
              "|A| = 0: find adj A",
              `Find the cofactors and turn them.\n$$${adj} = ${mat(adjoint(a5))}$$`,
              4,
            ],
            [
              "Multiply with B",
              `${adjoint(a5)
                .map((_, i) => productRow(adjoint(a5), b5, i))
                .join("\n")}`,
              7,
            ],
            [
              "Decide",
              x`The result is not the zero matrix. So there is no solution: **inconsistent**. In the 3D model you see three planes. No point lies on all three.`,
              7,
            ],
          ),
        ),
      ],
      answer: "Inconsistent",
    },
    {
      n: 6,
      ask: examine + systemAsk(data.S6),
      topic: "Three planes with one common point",
      story: board.one6,
      ways: [
        solve(
          "Look at |A|",
          "If |A| is not 0, there is exactly one solution.",
          [
            ...det6.short,
            ["Decide", x`$|A| = 51\ne 0$. So the system is **consistent**.`, 4],
          ],
          detail(
            [ONE, EXPAND, CROSS],
            LETTERS,
            ["Write A", `$$A = ${mat(data.S6[0])}$$`, 0],
            ...det6.long,
            [
              "Decide",
              x`$51$ is not 0. So there is exactly one solution, and the system is **consistent**. We do not need the solution itself.`,
              4,
            ],
          ),
        ),
      ],
      answer: "Consistent",
    },
    {
      n: 7,
      ask: solving + systemAsk(data.S7),
      topic: "Matrix method in small steps",
      story: board.solve7,
      ways: [systemWay(data.S7, null)],
      answer: systemAnswer(data.S7),
    },
    {
      n: 8,
      ask: solving + systemAsk(data.S8),
      topic: "Where do two roads cross?",
      story: town.road8,
      ways: [systemWay(data.S8, null, { map: true })],
      answer: systemAnswer(data.S8),
    },
    {
      n: 9,
      ask: solving + systemAsk(data.S9),
      topic: "Where do two roads cross?",
      story: town.road9,
      ways: [systemWay(data.S9, null, { map: true })],
      answer: systemAnswer(data.S9),
    },
    {
      n: 10,
      ask: solving + systemAsk(data.S10),
      topic: "Matrix method in small steps",
      story: board.solve10,
      ways: [systemWay(data.S10, null)],
      answer: systemAnswer(data.S10),
    },
    {
      n: 11,
      ask: solving + systemAsk(data.S11),
      topic: "Three unknowns, one of them a fraction",
      story: board.solve11,
      ways: [systemWay(data.S11, ["col", 0])],
      answer: systemAnswer(data.S11),
    },
    {
      n: 12,
      ask: solving + systemAsk(data.S12),
      topic: "Three planes meet in one point",
      story: board.solve12,
      ways: [systemWay(data.S12, ["row", 0])],
      answer: systemAnswer(data.S12),
    },
    {
      n: 13,
      ask: solving + systemAsk(data.S13),
      topic: "Three unknowns",
      story: board.solve13,
      ways: [systemWay(data.S13, ["row", 0])],
      answer: systemAnswer(data.S13),
    },
    {
      n: 14,
      ask: solving + systemAsk(data.S14),
      topic: "Three unknowns",
      story: board.solve14,
      ways: [systemWay(data.S14, ["row", 0])],
      answer: systemAnswer(data.S14),
    },
    {
      n: 15,
      ask: `If $A = ${mat(data.S15[0])}$, find $A^{-1}$. Using $A^{-1}$ solve the system of equations\n${systemAsk(data.S15)}`,
      topic: "First the inverse, then the solution",
      story: board.solve15,
      ways: [systemWay(data.S15, ["row", 0], { cofactors: true })],
      answer: `$A^{-1} = ${mat([
        [0, 1, -2],
        [-2, 9, -23],
        [-1, 5, -13],
      ])}$ and ${systemAnswer(data.S15)}`,
    },
    {
      n: 16,
      ask: "The cost of 4 kg onion, 3 kg wheat and 2 kg rice is ₹ 60. The cost of 2 kg onion, 4 kg wheat and 6 kg rice is ₹ 90. The cost of 6 kg onion, 2 kg wheat and 3 kg rice is ₹ 70. Find the cost of each item per kg by matrix method.",
      topic: "Three bills in a shop",
      story: town.shop16,
      ways: [shopWay()],
      answer: "Onion ₹ 5, wheat ₹ 8 and rice ₹ 8 per kg",
    },
  ],
  { "5": gapModel, "12": crossModel },
);

function shopWay(): Way {
  const base = systemWay(data.S16, ["row", 0], {
    first: [
      "Name the prices",
      x`Let 1 kg of onions cost $x$ rupees, 1 kg of wheat $y$ rupees and 1 kg of rice $z$ rupees. Each bill is one equation.
${systemAsk(data.S16)}`,
      3,
    ],
    last: [
      "Answer",
      "Onions cost ₹ 5, wheat costs ₹ 8 and rice costs ₹ 8 per kg.",
      7,
    ],
  });
  // The shop has its own slider: bills until 3, prices at 4, tests until 7.
  const move = <T extends { title: string; at?: number }>(steps: T[]) =>
    steps.map((step, i) => ({
      ...step,
      at:
        i === 0
          ? 3
          : /Solve|Divide by \|A\|/.test(step.title)
            ? 4
            : /Test|Answer/.test(step.title)
              ? 7
              : 3,
    }));
  return {
    ...base,
    steps: move(base.steps),
    detail: { ...base.detail!, steps: move(base.detail!.steps) },
  };
}
