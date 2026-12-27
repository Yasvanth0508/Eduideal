import { detail, solve, type Line, type Question } from "../shared/exercises";
import { blend, product, unit, type Matrix } from "../shared/matrix";
import * as board from "./2d-frames/boards";
import * as school from "./2d-frames/school";
import * as data from "./data";
import {
  blendRow,
  equalWay,
  mat,
  PLACES,
  productLines,
  productWay,
  sumLines,
  sumWay,
  type Pair,
} from "./ways";

const x = String.raw;
const { A, B, C } = data.Q1;
const letters = (
  names: string,
  what = "letters: they stand for numbers",
): Pair[] => [[names, what]];

/** Sum of matrices with letters: one small line for each place. */
const lettersWay = (
  idea: string,
  lines: string[],
  result: string,
  more: Line[] = [],
  names = "a, b, c",
) =>
  solve(
    "Same places",
    "Add the entries that stand at the same place.",
    [
      [
        "Place by place",
        lines.map((line) => `$$${line}$$`).join("\n"),
        lines.length - 0.1,
      ],
      ["Write the matrix", `$$${result}$$`, lines.length],
    ],
    detail(
      [[x`(A+B)_{ij} = a_{ij}+b_{ij}`, "Add the entries of the same place."]],
      letters(names),
      ["The idea", idea, 0],
      [
        "First row",
        lines
          .slice(0, 2)
          .map((line) => `$$${line}$$`)
          .join("\n"),
        2,
      ],
      [
        "Second row",
        lines
          .slice(2)
          .map((line) => `$$${line}$$`)
          .join("\n"),
        4,
      ],
      ...more,
      ["Write the matrix", `$$${result}$$`, 4],
    ),
  );

const f4 = data.Q4;
const [P, Q] = data.Q7.i;
const [R, S] = data.Q7.ii;
const M15 = data.Q15;
const M16 = data.Q16;
const S15 = product(M15, M15);
const S16 = product(M16, M16);
const C16 = product(S16, M16);
const S17 = product(data.Q17, data.Q17);

/** Two products in different order. */
const orderWay = (a: Matrix, b: Matrix, say: string) => {
  const [one, two] = [
    productLines(a, b, ["A", "B", "AB"]),
    productLines(b, a, ["B", "A", "BA"], a.length * b[0].length),
  ];
  const n = a.length * b[0].length;
  return solve(
    "Calculate both products",
    "Call the matrices $A$ and $B$. Calculate $AB$ and $BA$, and compare.",
    [
      [
        "First product",
        `${one.short[1][1]}\n$$AB = ${mat(product(a, b))}$$`,
        n,
      ],
      [
        "Second product",
        `${two.short[1][1]}\n$$BA = ${mat(product(b, a))}$$`,
        2 * n,
      ],
      ["Compare", say, 2 * n],
    ],
    detail(
      [
        [
          x`AB\ne BA`,
          "The order of a product matters. This is different from numbers.",
        ],
      ],
      [PLACES],
      [
        "The idea",
        x`With numbers $2\times 3$ and $3\times 2$ are the same. With matrices the order is important. One different entry is enough to show it.`,
        0,
      ],
      ...one.long.slice(1),
      ...two.long.slice(1),
      ["Compare", say, 2 * n],
    ),
  );
};

/** Interest of two bonds. */
const bondWay = (goal: number, first: number) => {
  const second = 30000 - first;
  return solve(
    "One row times one column",
    x`Put the unknown amounts into a row matrix and the rates into a column matrix.`,
    [
      [
        "Write the product",
        x`Let ₹ $x$ go to the first bond. Then ₹ $(30000-x)$ go to the second one.
$$\begin{bmatrix}x & 30000-x\end{bmatrix}\begin{bmatrix}\frac{5}{100}\\[5pt] \frac{7}{100}\end{bmatrix} = \begin{bmatrix}${goal}\end{bmatrix}$$`,
        0,
      ],
      [
        "Multiply",
        x`$$\frac{5x}{100}+\frac{7(30000-x)}{100} = ${goal}$$
$$5x+210000-7x = ${goal * 100}$$`,
        10000,
      ],
      [
        "Solve",
        x`$$2x = ${210000 - goal * 100}\ \Rightarrow\ x = ${first}$$
The second bond gets $30000-${first} = ${second}$.`,
        first,
      ],
    ],
    detail(
      [
        [
          x`\text{interest} = \text{money}\times\frac{\text{rate}}{100}`,
          "Interest for one year.",
        ],
      ],
      [
        ["x", "money in the first bond, in ₹"],
        ["30000-x", "money in the second bond, in ₹"],
      ],
      [
        "Understand the question",
        x`The fund has ₹ 30000 and divides it. The first part brings 5 % in a year, the second part 7 %. Together they must bring ₹ ${goal}. Move the slider and try.`,
        20000,
      ],
      [
        "Give a name",
        x`Let $x$ be the first part. The rest is $30000-x$.`,
        20000,
      ],
      [
        "Write it with matrices",
        x`Money in a row, rates in a column.
$$\begin{bmatrix}x & 30000-x\end{bmatrix}\begin{bmatrix}\frac{5}{100}\\[5pt] \frac{7}{100}\end{bmatrix} = \begin{bmatrix}${goal}\end{bmatrix}$$`,
        20000,
      ],
      [
        "Row times column",
        x`$$\frac{5x}{100}+\frac{7(30000-x)}{100} = ${goal}$$
Multiply everything by 100. Then the fractions go away.
$$5x+7(30000-x) = ${goal * 100}$$`,
        20000,
      ],
      [
        "Open the bracket",
        x`$$7\times 30000 = 210000$$
$$5x+210000-7x = ${goal * 100}$$
$$210000-2x = ${goal * 100}$$`,
        20000,
      ],
      [
        "Find x",
        x`$$210000-${goal * 100} = ${210000 - goal * 100}$$
$$${210000 - goal * 100}\div 2 = ${first}$$
So ₹ ${first} go to the first bond.`,
        first,
      ],
      [
        "Check",
        x`$$${first}\times\frac{5}{100} = ${first / 20}$$
$$${second}\times\frac{7}{100} = ${(second * 7) / 100}$$
$$${first / 20}+${(second * 7) / 100} = ${goal}$$`,
        first,
      ],
    ),
  );
};

export const questions32: Question[] = [
  {
    n: 1,
    ask: x`Let $A = ${mat(A)}$, $B = ${mat(B)}$, $C = ${mat(C)}$. Find each of the following:`,
    topic: "Sum and product",
    parts: [
      {
        label: "(i)",
        ask: "$A+B$",
        story: board.sum1i,
        ways: [
          sumWay(
            [
              [1, A],
              [1, B],
            ],
            "A+B",
          ),
        ],
        answer: `$A+B = ${mat(blend([1, A], [1, B]))}$`,
      },
      {
        label: "(ii)",
        ask: "$A-B$",
        story: board.sum1ii,
        ways: [
          sumWay(
            [
              [1, A],
              [-1, B],
            ],
            "A-B",
            {
              close:
                "Look at row 2, column 1: 3 minus $-2$. Minus a negative number is **plus**: 5.",
            },
          ),
        ],
        answer: `$A-B = ${mat(blend([1, A], [-1, B]))}$`,
      },
      {
        label: "(iii)",
        ask: "$3A-C$",
        story: board.sum1iii,
        ways: [
          sumWay(
            [
              [3, A],
              [-1, C],
            ],
            "3A-C",
          ),
        ],
        answer: `$3A-C = ${mat(blend([3, A], [-1, C]))}$`,
      },
      {
        label: "(iv)",
        ask: "$AB$",
        story: board.product1iv,
        ways: [productWay(A, B, ["A", "B", "AB"])],
        answer: `$AB = ${mat(product(A, B))}$`,
      },
      {
        label: "(v)",
        ask: "$BA$",
        story: board.product1v,
        ways: [
          productWay(B, A, ["B", "A", "BA"], {
            close:
              "Compare with part (iv): $AB$ and $BA$ are different. The order matters.",
          }),
        ],
        answer: `$BA = ${mat(product(B, A))}$`,
      },
    ],
  },
  {
    n: 2,
    ask: "Compute the following:",
    topic: "Add matrices",
    parts: [
      {
        label: "(i)",
        ask: x`$\begin{bmatrix}a & b\\ -b & a\end{bmatrix}+\begin{bmatrix}a & b\\ b & a\end{bmatrix}$`,
        story: board.letters2i,
        ways: [
          lettersWay(
            "Letters are like boxes with a number inside. One box $a$ and another box $a$ make two boxes $a$.",
            ["a+a = 2a", "b+b = 2b", "-b+b = 0", "a+a = 2a"],
            x`\begin{bmatrix}2a & 2b\\ 0 & 2a\end{bmatrix}`,
            [],
            "a, b",
          ),
        ],
        answer: x`$\begin{bmatrix}2a & 2b\\ 0 & 2a\end{bmatrix}$`,
      },
      {
        label: "(ii)",
        ask: x`$\begin{bmatrix}a^2+b^2 & b^2+c^2\\ a^2+c^2 & a^2+b^2\end{bmatrix}+\begin{bmatrix}2ab & 2bc\\ -2ac & -2ab\end{bmatrix}$`,
        story: board.letters2ii,
        ways: [
          lettersWay(
            "Add first. Then look: every sum is a **complete square**.",
            [
              "a^2+b^2+2ab = (a+b)^2",
              "b^2+c^2+2bc = (b+c)^2",
              "a^2+c^2-2ac = (a-c)^2",
              "a^2+b^2-2ab = (a-b)^2",
            ],
            x`\begin{bmatrix}(a+b)^2 & (b+c)^2\\ (a-c)^2 & (a-b)^2\end{bmatrix}`,
            [
              [
                "Why a square?",
                x`$(a+b)^2$ means $(a+b)(a+b)$. Multiply out: $a^2+ab+ab+b^2 = a^2+2ab+b^2$. With a minus sign the middle part is $-2ab$.`,
                4,
              ],
            ],
          ),
        ],
        answer: x`$\begin{bmatrix}(a+b)^2 & (b+c)^2\\ (a-c)^2 & (a-b)^2\end{bmatrix}$`,
      },
      {
        label: "(iii)",
        ask: `$${mat(data.Q2iii[0])}+${mat(data.Q2iii[1])}$`,
        story: board.letters2iii,
        ways: [
          sumWay(
            [
              [1, data.Q2iii[0]],
              [1, data.Q2iii[1]],
            ],
            x`\text{Sum}`,
          ),
        ],
        answer: `$${mat(blend([1, data.Q2iii[0]], [1, data.Q2iii[1]]))}$`,
      },
      {
        label: "(iv)",
        ask: x`$\begin{bmatrix}\cos^2x & \sin^2x\\ \sin^2x & \cos^2x\end{bmatrix}+\begin{bmatrix}\sin^2x & \cos^2x\\ \cos^2x & \sin^2x\end{bmatrix}$`,
        story: board.letters2iv,
        ways: [
          lettersWay(
            "At every place stands one sine square and one cosine square. Together they always make 1.",
            [
              x`\cos^2x+\sin^2x = 1`,
              x`\sin^2x+\cos^2x = 1`,
              x`\sin^2x+\cos^2x = 1`,
              x`\cos^2x+\sin^2x = 1`,
            ],
            x`\begin{bmatrix}1 & 1\\ 1 & 1\end{bmatrix}`,
            [
              [
                "Why 1?",
                "On a giant wheel with the radius 1 the height is $\\sin x$ and the side way is $\\cos x$. Pythagoras gives $\\sin^2x+\\cos^2x = 1$.",
                4,
              ],
            ],
            "x",
          ),
        ],
        answer: x`$\begin{bmatrix}1 & 1\\ 1 & 1\end{bmatrix}$`,
      },
    ],
  },
  {
    n: 3,
    ask: "Compute the indicated products.",
    topic: "Row times column",
    parts: [
      {
        label: "(i)",
        ask: x`$\begin{bmatrix}a & b\\ -b & a\end{bmatrix}\begin{bmatrix}a & -b\\ b & a\end{bmatrix}$`,
        story: board.product3i,
        ways: [
          solve(
            "Row times column",
            "The same rule as with numbers. Now the entries are letters.",
            [
              [
                "Row 1",
                x`$$a\cdot a+b\cdot b = a^2+b^2$$
$$a\cdot(-b)+b\cdot a = 0$$`,
                2,
              ],
              [
                "Row 2",
                x`$$-b\cdot a+a\cdot b = 0$$
$$-b\cdot(-b)+a\cdot a = a^2+b^2$$`,
                4,
              ],
              [
                "Write the matrix",
                x`$$\begin{bmatrix}a^2+b^2 & 0\\ 0 & a^2+b^2\end{bmatrix}$$`,
                4,
              ],
            ],
            detail(
              [
                [
                  x`c_{ij} = a_{i1}b_{1j}+a_{i2}b_{2j}`,
                  "Row i times column j.",
                ],
              ],
              letters("a, b"),
              [
                "The idea",
                "Take a row of the first matrix and a column of the second one. Multiply first with first and second with second. Then add.",
                0,
              ],
              ["Row 1, column 1", x`$$a\cdot a+b\cdot b = a^2+b^2$$`, 1],
              [
                "Row 1, column 2",
                x`$$a\cdot(-b)+b\cdot a = -ab+ab = 0$$
Both parts are equal, but with different signs. They cancel.`,
                2,
              ],
              ["Row 2, column 1", x`$$-b\cdot a+a\cdot b = 0$$`, 3],
              [
                "Row 2, column 2",
                x`Minus times minus is plus.
$$-b\cdot(-b)+a\cdot a = b^2+a^2$$`,
                4,
              ],
              [
                "Write the matrix",
                x`$$\begin{bmatrix}a^2+b^2 & 0\\ 0 & a^2+b^2\end{bmatrix}$$`,
                4,
              ],
            ),
          ),
        ],
        answer: x`$\begin{bmatrix}a^2+b^2 & 0\\ 0 & a^2+b^2\end{bmatrix}$`,
      },
      ...(["ii", "iii", "iv", "v", "vi"] as const).map((key) => {
        const [a, b] = data.Q3[key];
        return {
          label: `(${key})`,
          ask: `$${mat(a)}${mat(b)}$`,
          story: board.products3[key],
          ways: [productWay(a, b, ["A", "B", "AB"])],
          answer: `$${mat(product(a, b))}$`,
        };
      }),
    ],
  },
  {
    n: 4,
    ask: x`If $A = ${mat(f4.A)}$, $B = ${mat(f4.B)}$ and $C = ${mat(f4.C)}$, then compute $(A+B)$ and $(B-C)$. Also, verify that $A+(B-C) = (A+B)-C$.`,
    topic: "Brackets",
    parts: [
      {
        label: "A + B",
        ask: "Compute $A+B$.",
        story: board.sum4a,
        ways: [
          sumWay(
            [
              [1, f4.A],
              [1, f4.B],
            ],
            "A+B",
          ),
        ],
        answer: `$A+B = ${mat(blend([1, f4.A], [1, f4.B]))}$`,
      },
      {
        label: "B − C",
        ask: "Compute $B-C$.",
        story: board.sum4b,
        ways: [
          sumWay(
            [
              [1, f4.B],
              [-1, f4.C],
            ],
            "B-C",
          ),
        ],
        answer: `$B-C = ${mat(blend([1, f4.B], [-1, f4.C]))}$`,
      },
      {
        label: "Verify",
        ask: "Verify that $A+(B-C) = (A+B)-C$.",
        story: board.sum4c,
        ways: [
          (() => {
            const [ab, bc] = [
              blend([1, f4.A], [1, f4.B]),
              blend([1, f4.B], [-1, f4.C]),
            ];
            const left = sumLines(
              [
                [1, f4.A],
                [1, bc],
              ],
              "A+(B-C)",
            );
            const right = sumLines(
              [
                [1, ab],
                [-1, f4.C],
              ],
              "(A+B)-C",
              9,
            );
            return solve(
              "Calculate both sides",
              "Use the results of the first two parts.",
              [
                [
                  "Left side",
                  `$$A+(B-C) = ${mat(blend([1, f4.A], [1, bc]))}$$`,
                  9,
                ],
                [
                  "Right side",
                  `$$(A+B)-C = ${mat(blend([1, ab], [-1, f4.C]))}$$`,
                  18,
                ],
                [
                  "Compare",
                  "Both matrices are equal at every place. (Verified)",
                  18,
                ],
              ],
              detail(
                [
                  [
                    x`A+(B-C) = (A+B)-C`,
                    "The brackets may be moved. This is the same as with numbers.",
                  ],
                ],
                [["A, B, C", "the three given matrices"]],
                [
                  "The idea",
                  "“Verify” means: calculate the left side, calculate the right side, and see that both are equal.",
                  0,
                ],
                ...left.long.slice(1),
                ...right.long.slice(1),
                [
                  "Compare",
                  "Look at all nine places. The numbers are the same. So the rule is right for these matrices.",
                  18,
                ],
              ),
            );
          })(),
        ],
        answer: `Both sides are $${mat(blend([1, f4.A], [1, f4.B], [-1, f4.C]))}$. (Verified)`,
      },
    ],
  },
  {
    n: 5,
    ask: x`If $A = ${mat(data.Q5.A)}$ and $B = ${mat(data.Q5.B)}$, then compute $3A-5B$.`,
    topic: "Zero matrix",
    story: board.sum5,
    ways: [
      sumWay(
        [
          [3, data.Q5.A],
          [-5, data.Q5.B],
        ],
        "3A-5B",
        {
          close:
            "3 cancels the 3 below the line, and 5 cancels the 5 below the line. At every place we get the same number twice, so the difference is 0. This is the **zero matrix** $O$.",
        },
      ),
    ],
    answer: x`$3A-5B = \begin{bmatrix}0 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 0\end{bmatrix} = O$`,
  },
  {
    n: 6,
    ask: x`Simplify $\cos\theta\begin{bmatrix}\cos\theta & \sin\theta\\ -\sin\theta & \cos\theta\end{bmatrix}+\sin\theta\begin{bmatrix}\sin\theta & -\cos\theta\\ \cos\theta & \sin\theta\end{bmatrix}$`,
    topic: "Identity matrix",
    story: board.sum6,
    ways: [
      solve(
        "Multiply in, then add",
        "The number in front of a matrix multiplies every entry.",
        [
          ["Diagonal", x`$$\cos^2\theta+\sin^2\theta = 1$$`, 4],
          [
            "Other places",
            x`$$\cos\theta\sin\theta-\sin\theta\cos\theta = 0$$
$$-\cos\theta\sin\theta+\sin\theta\cos\theta = 0$$`,
            3,
          ],
          [
            "Write the matrix",
            x`$$\begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix} = I$$`,
            4,
          ],
        ],
        detail(
          [
            [
              x`\sin^2\theta+\cos^2\theta = 1`,
              "Sine square plus cosine square is always 1.",
            ],
            [
              x`k\begin{bmatrix}a & b\\ c & d\end{bmatrix} = \begin{bmatrix}ka & kb\\ kc & kd\end{bmatrix}`,
              "A number in front multiplies every entry.",
            ],
          ],
          [
            [x`\theta`, "an angle"],
            ["I", "identity matrix: 1 on the diagonal, 0 elsewhere"],
          ],
          [
            "Multiply the first matrix",
            x`Every entry gets the factor $\cos\theta$.
$$\begin{bmatrix}\cos^2\theta & \cos\theta\sin\theta\\ -\cos\theta\sin\theta & \cos^2\theta\end{bmatrix}$$`,
            0,
          ],
          [
            "Multiply the second matrix",
            x`Every entry gets the factor $\sin\theta$.
$$\begin{bmatrix}\sin^2\theta & -\sin\theta\cos\theta\\ \sin\theta\cos\theta & \sin^2\theta\end{bmatrix}$$`,
            0,
          ],
          ["Add the diagonal places", x`$$\cos^2\theta+\sin^2\theta = 1$$`, 4],
          [
            "Add the other places",
            x`The parts are equal with different signs. They cancel: 0.`,
            3,
          ],
          [
            "Write the matrix",
            x`$$\begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix} = I$$`,
            4,
          ],
        ),
      ),
    ],
    answer: x`$\begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix} = I$`,
  },
  {
    n: 7,
    ask: "Find $X$ and $Y$, if",
    topic: "Matrix equations",
    parts: [
      {
        label: "(i)",
        ask: x`$X+Y = ${mat(P)}$ and $X-Y = ${mat(Q)}$`,
        story: board.solve7i,
        ways: [
          solve(
            "Add and subtract",
            "If you add both equations, $Y$ goes away. If you subtract them, $X$ goes away.",
            [
              [
                "Add",
                x`$$2X = ${mat(blend([1, P], [1, Q]))}$$
$$X = ${mat(blend(["1/2", P], ["1/2", Q]))}$$`,
                4,
              ],
              [
                "Subtract",
                x`$$2Y = ${mat(blend([1, P], [-1, Q]))}$$
$$Y = ${mat(blend(["1/2", P], ["-1/2", Q]))}$$`,
                8,
              ],
            ],
            detail(
              [
                [x`(X+Y)+(X-Y) = 2X`, "Add: Y goes away."],
                [x`(X+Y)-(X-Y) = 2Y`, "Subtract: X goes away."],
              ],
              [["X, Y", "the matrices that we look for"]],
              [
                "The idea",
                "Work with matrices like with numbers. Two numbers have the sum 7 and the difference 3. Then two times the first number is $7+3$.",
                0,
              ],
              [
                "Add both equations",
                x`${blendRow(
                  [
                    [1, P],
                    [1, Q],
                  ],
                  0,
                )}
${blendRow(
  [
    [1, P],
    [1, Q],
  ],
  1,
)}
$$2X = ${mat(blend([1, P], [1, Q]))}$$`,
                2,
              ],
              [
                "Halve",
                x`Divide every entry by 2.
$$X = ${mat(blend(["1/2", P], ["1/2", Q]))}$$`,
                4,
              ],
              [
                "Subtract both equations",
                x`${blendRow(
                  [
                    [1, P],
                    [-1, Q],
                  ],
                  0,
                )}
${blendRow(
  [
    [1, P],
    [-1, Q],
  ],
  1,
)}
$$2Y = ${mat(blend([1, P], [-1, Q]))}$$`,
                6,
              ],
              [
                "Halve",
                x`$$Y = ${mat(blend(["1/2", P], ["-1/2", Q]))}$$
Check: $X+Y$ gives the first matrix again.`,
                8,
              ],
            ),
          ),
        ],
        answer: `$X = ${mat(blend(["1/2", P], ["1/2", Q]))},\\ Y = ${mat(blend(["1/2", P], ["-1/2", Q]))}$`,
      },
      {
        label: "(ii)",
        ask: x`$2X+3Y = ${mat(R)}$ and $3X+2Y = ${mat(S)}$`,
        story: board.solve7ii,
        ways: [
          solve(
            "Make equal numbers of Y",
            "Multiply the equations so that both have $6Y$. Then subtract.",
            [
              [
                "Find X",
                x`First equation times 2, second one times 3, then subtract:
$$(9X+6Y)-(4X+6Y) = 5X$$
$$5X = ${mat(blend([3, S], [-2, R]))}$$
$$X = ${mat(blend(["3/5", S], ["-2/5", R]))}$$`,
                4,
              ],
              [
                "Find Y",
                x`First equation times 3, second one times 2, then subtract:
$$5Y = ${mat(blend([3, R], [-2, S]))}$$
$$Y = ${mat(blend(["3/5", R], ["-2/5", S]))}$$`,
                8,
              ],
            ],
            detail(
              [
                [x`3(3X+2Y)-2(2X+3Y) = 5X`, "Now Y is gone."],
                [x`3(2X+3Y)-2(3X+2Y) = 5Y`, "Now X is gone."],
              ],
              [["X, Y", "the matrices that we look for"]],
              [
                "The idea",
                "It is like two equations with two unknown numbers. Make the same number of $Y$ in both equations. Then subtract.",
                0,
              ],
              [
                "Make 6Y twice",
                x`First equation times 2: $4X+6Y = ${mat(blend([2, R]))}$.
Second equation times 3: $9X+6Y = ${mat(blend([3, S]))}$.`,
                0,
              ],
              [
                "Subtract",
                x`${blendRow(
                  [
                    [3, S],
                    [-2, R],
                  ],
                  0,
                )}
${blendRow(
  [
    [3, S],
    [-2, R],
  ],
  1,
)}
$$5X = ${mat(blend([3, S], [-2, R]))}$$`,
                2,
              ],
              [
                "Divide by 5",
                x`$$X = ${mat(blend(["3/5", S], ["-2/5", R]))}$$`,
                4,
              ],
              [
                "The same for Y",
                x`Now make $6X$ twice: first equation times 3, second one times 2.
${blendRow(
  [
    [3, R],
    [-2, S],
  ],
  0,
)}
${blendRow(
  [
    [3, R],
    [-2, S],
  ],
  1,
)}
$$5Y = ${mat(blend([3, R], [-2, S]))}$$`,
                6,
              ],
              [
                "Divide by 5",
                x`$$Y = ${mat(blend(["3/5", R], ["-2/5", S]))}$$`,
                8,
              ],
            ),
          ),
        ],
        answer: `$X = ${mat(blend(["3/5", S], ["-2/5", R]))},\\ Y = ${mat(blend(["3/5", R], ["-2/5", S]))}$`,
      },
    ],
  },
  {
    n: 8,
    ask: x`Find $X$, if $Y = ${mat(data.Q8.Y)}$ and $2X+Y = ${mat(data.Q8.P)}$`,
    topic: "Matrix equation",
    story: board.solve8,
    ways: [
      solve(
        "Solve for X",
        "Take $Y$ to the other side. Then halve.",
        [
          [
            "Subtract Y",
            x`$$2X = ${mat(data.Q8.P)}-${mat(data.Q8.Y)}$$
$$= ${mat(blend([1, data.Q8.P], [-1, data.Q8.Y]))}$$`,
            2,
          ],
          [
            "Halve",
            x`$$X = ${mat(blend(["1/2", data.Q8.P], ["-1/2", data.Q8.Y]))}$$`,
            4,
          ],
        ],
        detail(
          [
            [
              x`2X+Y = P\ \Rightarrow\ X = \frac12(P-Y)`,
              "Solve it like an equation with numbers.",
            ],
          ],
          [
            ["X", "the matrix that we look for"],
            ["P", "short for the matrix on the right side"],
          ],
          [
            "The idea",
            "With numbers: from $2x+3 = 1$ we get $2x = 1-3$. Do the same with matrices.",
            0,
          ],
          [
            "Subtract Y at every place",
            `${blendRow(
              [
                [1, data.Q8.P],
                [-1, data.Q8.Y],
              ],
              0,
            )}\n${blendRow(
              [
                [1, data.Q8.P],
                [-1, data.Q8.Y],
              ],
              1,
            )}`,
            2,
          ],
          [
            "Write 2X",
            `$$2X = ${mat(blend([1, data.Q8.P], [-1, data.Q8.Y]))}$$`,
            3,
          ],
          [
            "Halve every entry",
            `$$X = ${mat(blend(["1/2", data.Q8.P], ["-1/2", data.Q8.Y]))}$$`,
            4,
          ],
        ),
      ),
    ],
    answer: `$X = ${mat(blend(["1/2", data.Q8.P], ["-1/2", data.Q8.Y]))}$`,
  },
  {
    n: 9,
    ask: x`Find $x$ and $y$, if $2\begin{bmatrix}1 & 3\\ 0 & x\end{bmatrix}+\begin{bmatrix}y & 0\\ 1 & 2\end{bmatrix} = \begin{bmatrix}5 & 6\\ 1 & 8\end{bmatrix}$`,
    topic: "Find letters",
    story: board.equal10,
    ways: [
      equalWay(
        [
          [
            "Make one matrix",
            x`$$\begin{bmatrix}2+y & 6\\ 1 & 2x+2\end{bmatrix} = \begin{bmatrix}5 & 6\\ 1 & 8\end{bmatrix}$$`,
            x`First multiply the first matrix by 2. Then add the second one.
$$\begin{bmatrix}2 & 6\\ 0 & 2x\end{bmatrix}+\begin{bmatrix}y & 0\\ 1 & 2\end{bmatrix} = \begin{bmatrix}2+y & 6\\ 1 & 2x+2\end{bmatrix}$$`,
            0,
          ],
          [
            "Find y",
            x`$2+y = 5$, so $y = 3$.`,
            x`Row 1, column 1:
$$2+y = 5$$
$$y = 3$$`,
            1,
          ],
          [
            "Find x",
            x`$2x+2 = 8$, so $x = 3$.`,
            x`Row 2, column 2:
$$2x+2 = 8$$
$$2x = 6$$
$$x = 3$$`,
            2,
          ],
        ],
        [["x, y", "the numbers that we look for"]],
        "The places without letters are right too: $6 = 6$ and $1 = 1$.",
        "First make **one** matrix on the left side. Then compare place by place.",
      ),
    ],
    answer: "$x = 3,\\ y = 3$",
  },
  {
    n: 10,
    ask: x`Solve the equation for $x$, $y$, $z$ and $t$, if $2\begin{bmatrix}x & z\\ y & t\end{bmatrix}+3\begin{bmatrix}1 & -1\\ 0 & 2\end{bmatrix} = 3\begin{bmatrix}3 & 5\\ 4 & 6\end{bmatrix}$`,
    topic: "Find letters",
    story: board.equal10b,
    ways: [
      equalWay(
        [
          [
            "Make one matrix on each side",
            x`$$\begin{bmatrix}2x+3 & 2z-3\\ 2y & 2t+6\end{bmatrix} = \begin{bmatrix}9 & 15\\ 12 & 18\end{bmatrix}$$`,
            x`Left side: multiply by 2 and by 3, then add.
$$\begin{bmatrix}2x+3 & 2z-3\\ 2y+0 & 2t+6\end{bmatrix}$$
Right side: multiply every entry by 3.
$$\begin{bmatrix}9 & 15\\ 12 & 18\end{bmatrix}$$`,
            0,
          ],
          [
            "First row",
            x`$2x+3 = 9$, so $x = 3$. $2z-3 = 15$, so $z = 9$.`,
            x`$$2x+3 = 9$$
$$x = \frac{9-3}{2} = 3$$
$$2z-3 = 15$$
$$z = \frac{15+3}{2} = 9$$`,
            2,
          ],
          [
            "Second row",
            x`$2y = 12$, so $y = 6$. $2t+6 = 18$, so $t = 6$.`,
            x`$$2y = 12$$
$$y = \frac{12}{2} = 6$$
$$2t+6 = 18$$
$$t = \frac{18-6}{2} = 6$$`,
            4,
          ],
        ],
        [["x, y, z, t", "the numbers that we look for"]],
        "$2\\times 3+3 = 9$, $2\\times 9-3 = 15$, $2\\times 6 = 12$ and $2\\times 6+6 = 18$. All are right.",
        "First make **one** matrix on each side. Then compare place by place.",
      ),
    ],
    answer: "$x = 3,\\ y = 6,\\ z = 9,\\ t = 6$",
  },
  {
    n: 11,
    ask: x`If $x\begin{bmatrix}2\\ 3\end{bmatrix}+y\begin{bmatrix}-1\\ 1\end{bmatrix} = \begin{bmatrix}10\\ 5\end{bmatrix}$, find the values of $x$ and $y$.`,
    topic: "Find letters",
    story: board.equal11,
    ways: [
      equalWay(
        [
          [
            "Two equations",
            x`$$2x-y = 10$$
$$3x+y = 5$$`,
            x`Multiply in and add.
$$\begin{bmatrix}2x-y\\ 3x+y\end{bmatrix} = \begin{bmatrix}10\\ 5\end{bmatrix}$$
So we have two equations:
$$2x-y = 10$$
$$3x+y = 5$$`,
            1,
          ],
          [
            "Add them",
            x`$$5x = 15\ \Rightarrow\ x = 3$$`,
            x`In one equation stands $-y$, in the other one $+y$. Add both: $y$ goes away.
$$5x = 15$$
$$x = 3$$`,
            2,
          ],
          [
            "Find y",
            x`$$2\times 3-y = 10\ \Rightarrow\ y = -4$$`,
            x`Put $x = 3$ into the first equation.
$$6-y = 10$$
$$y = 6-10$$
$$y = -4$$`,
            3,
          ],
        ],
        [["x, y", "the numbers that we look for"]],
        "$3\\times 3+(-4) = 5$. The second equation is right too.",
        "The letters stand **in front** of the matrices. Multiply them in first. Then compare the places.",
      ),
    ],
    answer: "$x = 3,\\ y = -4$",
  },
  {
    n: 12,
    ask: x`Given $3\begin{bmatrix}x & y\\ z & w\end{bmatrix} = \begin{bmatrix}x & 6\\ -1 & 2w\end{bmatrix}+\begin{bmatrix}4 & x+y\\ z+w & 3\end{bmatrix}$, find the values of $x$, $y$, $z$ and $w$.`,
    topic: "Find letters",
    story: board.equal12,
    ways: [
      equalWay(
        [
          [
            "Find x",
            x`$3x = x+4$, so $x = 2$.`,
            x`Row 1, column 1 has only $x$.
$$3x = x+4$$
$$2x = 4$$
$$x = 2$$`,
            1,
          ],
          [
            "Find y",
            x`$3y = 6+x+y$, so $2y = 8$ and $y = 4$.`,
            x`Row 1, column 2. We know $x = 2$.
$$3y = 6+2+y$$
$$2y = 8$$
$$y = 4$$`,
            2,
          ],
          [
            "Find w",
            x`$3w = 2w+3$, so $w = 3$.`,
            x`Row 2, column 2 has only $w$.
$$3w = 2w+3$$
$$w = 3$$`,
            3,
          ],
          [
            "Find z",
            x`$3z = -1+z+w$, so $2z = 2$ and $z = 1$.`,
            x`Row 2, column 1. We know $w = 3$.
$$3z = -1+z+3$$
$$2z = 2$$
$$z = 1$$`,
            4,
          ],
        ],
        [["x, y, z, w", "the numbers that we look for"]],
        "Put all numbers in: both sides are $\\begin{bmatrix}6 & 12\\\\ 3 & 9\\end{bmatrix}$.",
        "Add the two matrices on the right side. Then begin with a place that has only **one** letter.",
      ),
    ],
    answer: "$x = 2,\\ y = 4,\\ z = 1,\\ w = 3$",
  },
  {
    n: 13,
    ask: x`If $F(x) = \begin{bmatrix}\cos x & -\sin x & 0\\ \sin x & \cos x & 0\\ 0 & 0 & 1\end{bmatrix}$, show that $F(x)\,F(y) = F(x+y)$.`,
    topic: "Two turns",
    story: school.twoTurns,
    ways: [
      solve(
        "Multiply and use the sum formulas",
        "Multiply both matrices. Then sine and cosine of a sum appear.",
        [
          [
            "First two places",
            x`$$\cos x\cos y-\sin x\sin y = \cos(x+y)$$
$$-\cos x\sin y-\sin x\cos y = -\sin(x+y)$$`,
            1,
          ],
          [
            "Second row",
            x`$$\sin x\cos y+\cos x\sin y = \sin(x+y)$$
$$-\sin x\sin y+\cos x\cos y = \cos(x+y)$$`,
            1.5,
          ],
          [
            "Third row and column",
            x`They stay $0, 0, 1$. So the product is
$$\begin{bmatrix}\cos(x+y) & -\sin(x+y) & 0\\ \sin(x+y) & \cos(x+y) & 0\\ 0 & 0 & 1\end{bmatrix}$$
This is $F(x+y)$.`,
            2,
          ],
        ],
        detail(
          [
            [x`\cos(x+y) = \cos x\cos y-\sin x\sin y`, "Cosine of a sum."],
            [x`\sin(x+y) = \sin x\cos y+\cos x\sin y`, "Sine of a sum."],
          ],
          [
            ["F(x)", "a matrix that turns everything by the angle $x$"],
            ["x, y", "two angles"],
          ],
          [
            "What does F(x) do?",
            "$F(x)$ is a **turning machine**. It turns every arrow by the angle $x$. If you turn by $y$ and then by $x$, you have turned by $x+y$. This is what we show now.",
            0,
          ],
          [
            "Row 1 times column 1",
            x`$$\cos x\cos y+(-\sin x)\sin y+0$$
This is the formula for $\cos(x+y)$.`,
            1,
          ],
          [
            "Row 1 times column 2",
            x`$$\cos x(-\sin y)+(-\sin x)\cos y+0$$
Take the minus sign out: $-(\sin x\cos y+\cos x\sin y) = -\sin(x+y)$.`,
            1.2,
          ],
          [
            "Row 2 times column 1",
            x`$$\sin x\cos y+\cos x\sin y+0 = \sin(x+y)$$`,
            1.5,
          ],
          [
            "Row 2 times column 2",
            x`$$\sin x(-\sin y)+\cos x\cos y+0$$
$$= \cos(x+y)$$`,
            1.7,
          ],
          [
            "The other places",
            x`Row 3 is $0, 0, 1$. It gives again $0, 0, 1$. The third column is $0, 0, 1$ too. So the product is exactly $F(x+y)$.`,
            2,
          ],
        ),
      ),
    ],
    answer: x`$F(x)\,F(y) = F(x+y)$ (Proved)`,
  },
  {
    n: 14,
    ask: "Show that",
    topic: "Order matters",
    parts: [
      {
        label: "(i)",
        ask: `$${mat(data.Q14.i[0])}${mat(data.Q14.i[1])}\\ne ${mat(data.Q14.i[1])}${mat(data.Q14.i[0])}$`,
        story: board.order14i,
        ways: [
          orderWay(
            ...data.Q14.i,
            "At row 1, column 1 stands 7 in $AB$ and 16 in $BA$. So $AB\\ne BA$.",
          ),
        ],
        answer: "The products are different, so $AB\\ne BA$. (Proved)",
      },
      {
        label: "(ii)",
        ask: `$${mat(data.Q14.ii[0])}${mat(data.Q14.ii[1])}\\ne ${mat(data.Q14.ii[1])}${mat(data.Q14.ii[0])}$`,
        story: board.order14ii,
        ways: [
          orderWay(
            ...data.Q14.ii,
            "At row 1, column 1 stands 5 in $AB$ and $-1$ in $BA$. So $AB\\ne BA$.",
          ),
        ],
        answer: "The products are different, so $AB\\ne BA$. (Proved)",
      },
    ],
  },
  {
    n: 15,
    ask: x`Find $A^2-5A+6I$, if $A = ${mat(M15)}$`,
    topic: "Matrix polynomial",
    story: board.power15,
    ways: [
      (() => {
        const square = productLines(M15, M15, ["A", "A", "A^2"]);
        const end = sumLines(
          [
            [1, S15],
            [-5, M15],
            [6, unit(3)],
          ],
          "A^2-5A+6I",
          9,
        );
        return solve(
          "Square first, then add",
          "$A^2$ means $A$ times $A$. Do not square the single entries.",
          [
            ["Calculate A²", `${square.short[1][1]}\n$$A^2 = ${mat(S15)}$$`, 9],
            ["Put everything together", `$$${mat(S15)}-5${mat(M15)}+6I$$`, 9.5],
            [
              "Result",
              `$$= ${mat(blend([1, S15], [-5, M15], [6, unit(3)]))}$$`,
              18,
            ],
          ],
          detail(
            [
              ["A^2 = A\\cdot A", "Row times column, not each entry squared."],
              ["I", "Identity matrix: 1 on the diagonal, 0 elsewhere."],
            ],
            [
              ["6I", "a matrix with 6 on the diagonal and 0 elsewhere"],
              ["5A", "every entry of $A$ times 5"],
            ],
            [
              "The plan",
              "Three parts: first $A^2$, then $5A$ and $6I$, and at the end put them together.",
              0,
            ],
            ...square.long.slice(1),
            ...end.long.slice(1),
          ),
        );
      })(),
    ],
    answer: `$A^2-5A+6I = ${mat(blend([1, S15], [-5, M15], [6, unit(3)]))}$`,
  },
  {
    n: 16,
    ask: x`If $A = ${mat(M16)}$, prove that $A^3-6A^2+7A+2I = 0$`,
    topic: "Matrix polynomial",
    story: board.power16,
    ways: [
      (() => {
        const square = productLines(M16, M16, ["A", "A", "A^2"]);
        const cube = productLines(S16, M16, ["A^2", "A", "A^3"], 9);
        const end = sumLines(
          [
            [1, C16],
            [-6, S16],
            [7, M16],
            [2, unit(3)],
          ],
          "A^3-6A^2+7A+2I",
          18,
        );
        return solve(
          "Powers first, then add",
          "$A^3$ is $A^2$ times $A$.",
          [
            ["A²", `$$A^2 = ${mat(S16)}$$`, 9],
            ["A³", `$$A^3 = A^2\\cdot A = ${mat(C16)}$$`, 18],
            ["Put everything together", `${end.short[0][1]}`, 26.9],
            [
              "Result",
              "All nine places are 0. So the sum is the zero matrix. (Proved)",
              27,
            ],
          ],
          detail(
            [
              [
                "A^3 = A^2\\cdot A",
                "First the square, then once more times A.",
              ],
            ],
            [
              ["I", "identity matrix"],
              ["0", "here: the zero matrix, with 0 at every place"],
            ],
            [
              "The plan",
              "Calculate $A^2$, then $A^3$. Then add the four matrices place by place. We want 0 everywhere.",
              0,
            ],
            ...square.long.slice(1),
            ...cube.long.slice(1),
            ...end.long.slice(1),
          ),
        );
      })(),
    ],
    answer: "$A^3-6A^2+7A+2I = 0$ (Proved)",
  },
  {
    n: 17,
    ask: x`If $A = ${mat(data.Q17)}$ and $I = ${mat(unit(2))}$, find $k$ so that $A^2 = kA-2I$`,
    topic: "Find k",
    story: board.power17,
    ways: [
      (() => {
        const square = productLines(data.Q17, data.Q17, ["A", "A", "A^2"]);
        return solve(
          "Compare the places",
          "Calculate both sides. Then equal places give $k$.",
          [
            ["Left side", `$$A^2 = ${mat(S17)}$$`, 4],
            [
              "Right side",
              x`$$kA-2I = \begin{bmatrix}3k-2 & -2k\\ 4k & -2k-2\end{bmatrix}$$`,
              4.5,
            ],
            [
              "Compare",
              x`$3k-2 = 1$ gives $k = 1$. The other places give the same: $-2k = -2$, $4k = 4$, $-2k-2 = -4$.`,
              8,
            ],
          ],
          detail(
            [
              ["A^2 = A\\cdot A", "Row times column."],
              [
                x`A = B\ \Leftrightarrow\ a_{ij} = b_{ij}`,
                "Equal at every place.",
              ],
            ],
            [
              ["k", "the number that we look for"],
              ["I", "identity matrix"],
            ],
            [
              "The plan",
              "First calculate $A^2$. Then write $kA-2I$ as one matrix. Then compare.",
              0,
            ],
            ...square.long.slice(1),
            [
              "Right side",
              x`$k$ multiplies every entry of $A$. $2I$ has 2 on the diagonal.
$$\begin{bmatrix}3k-2 & -2k-0\\ 4k-0 & -2k-2\end{bmatrix}$$`,
              4.5,
            ],
            [
              "First place",
              x`$$3k-2 = 1$$
$$3k = 3$$
$$k = 1$$`,
              5,
            ],
            [
              "Test the other places",
              x`With $k = 1$: $-2k = -2$, $4k = 4$ and $-2k-2 = -4$. All are equal to the entries of $A^2$. So $k = 1$ is right.`,
              8,
            ],
          ),
        );
      })(),
    ],
    answer: "$k = 1$",
  },
  {
    n: 18,
    ask: x`If $A = \begin{bmatrix}0 & -\tan\frac{\alpha}{2}\\[5pt] \tan\frac{\alpha}{2} & 0\end{bmatrix}$ and $I$ is the identity matrix of order 2, show that $I+A = (I-A)\begin{bmatrix}\cos\alpha & -\sin\alpha\\ \sin\alpha & \cos\alpha\end{bmatrix}$`,
    topic: "Half angle",
    story: school.halfTurn,
    ways: [
      solve(
        "Write t for the tangent",
        x`Let $t = \tan\dfrac{\alpha}{2}$. Then $\cos\alpha = \dfrac{1-t^2}{1+t^2}$ and $\sin\alpha = \dfrac{2t}{1+t^2}$.`,
        [
          [
            "Both small matrices",
            x`$$I+A = \begin{bmatrix}1 & -t\\ t & 1\end{bmatrix},\quad I-A = \begin{bmatrix}1 & t\\ -t & 1\end{bmatrix}$$`,
            30,
          ],
          [
            "First column of the product",
            x`$$\cos\alpha+t\sin\alpha = \frac{1-t^2+2t^2}{1+t^2} = 1$$
$$-t\cos\alpha+\sin\alpha = \frac{-t+t^3+2t}{1+t^2} = t$$`,
            60,
          ],
          [
            "Second column",
            x`$$-\sin\alpha+t\cos\alpha = -t$$
$$t\sin\alpha+\cos\alpha = 1$$
So the product is $\begin{bmatrix}1 & -t\\ t & 1\end{bmatrix} = I+A$.`,
            80,
          ],
        ],
        detail(
          [
            [
              x`\cos\alpha = \frac{1-t^2}{1+t^2},\quad \sin\alpha = \frac{2t}{1+t^2}`,
              "Cosine and sine, written with the tangent of the half angle.",
            ],
          ],
          [
            ["t", x`short for $\tan\dfrac{\alpha}{2}$`],
            [x`\alpha`, "any angle"],
            ["I", "identity matrix"],
          ],
          [
            "Write it shorter",
            x`$\tan\dfrac{\alpha}{2}$ appears again and again. Call it $t$.
$$A = \begin{bmatrix}0 & -t\\ t & 0\end{bmatrix}$$`,
            30,
          ],
          [
            "Add and subtract I",
            x`$$I+A = \begin{bmatrix}1 & -t\\ t & 1\end{bmatrix}$$
$$I-A = \begin{bmatrix}1 & t\\ -t & 1\end{bmatrix}$$`,
            30,
          ],
          [
            "Row 1 times column 1",
            x`$$\cos\alpha+t\sin\alpha$$
Put the formulas in.
$$\frac{1-t^2}{1+t^2}+\frac{2t^2}{1+t^2} = \frac{1+t^2}{1+t^2} = 1$$`,
            50,
          ],
          [
            "Row 2 times column 1",
            x`$$-t\cos\alpha+\sin\alpha$$
$$\frac{-t+t^3}{1+t^2}+\frac{2t}{1+t^2} = \frac{t(1+t^2)}{1+t^2} = t$$`,
            60,
          ],
          [
            "Row 1 times column 2",
            x`$-\sin\alpha+t\cos\alpha$ is the result before with the other sign: $-t$.`,
            70,
          ],
          [
            "Row 2 times column 2",
            x`$t\sin\alpha+\cos\alpha$ is the same as the first result: 1.`,
            80,
          ],
          [
            "Compare",
            x`The right side is $\begin{bmatrix}1 & -t\\ t & 1\end{bmatrix}$. This is $I+A$. In the picture: the turn by $\alpha$ brings the blue arrow to the violet one.`,
            60,
          ],
        ),
      ),
    ],
    answer: x`Both sides are $\begin{bmatrix}1 & -t\\ t & 1\end{bmatrix}$ with $t = \tan\dfrac{\alpha}{2}$. (Proved)`,
  },
  {
    n: 19,
    ask: "A trust fund has ₹ 30,000 that must be invested in two different types of bonds. The first bond pays 5% interest per year, and the second bond pays 7% interest per year. Using matrix multiplication, determine how to divide ₹ 30,000 among the two types of bonds. If the trust fund must obtain an annual total interest of:",
    topic: "Two bonds",
    parts: [
      {
        label: "(a)",
        ask: "₹ 1800",
        story: school.bonds1800,
        ways: [bondWay(1800, 15000)],
        answer: "₹ 15,000 in the first bond and ₹ 15,000 in the second bond",
      },
      {
        label: "(b)",
        ask: "₹ 2000",
        story: school.bonds2000,
        ways: [bondWay(2000, 5000)],
        answer: "₹ 5,000 in the first bond and ₹ 25,000 in the second bond",
      },
    ],
  },
  {
    n: 20,
    ask: "The bookshop of a particular school has 10 dozen chemistry books, 8 dozen physics books, 10 dozen economics books. Their selling prices are ₹ 80, ₹ 60 and ₹ 40 each respectively. Find the total amount the bookshop will receive from selling all the books using matrix algebra.",
    topic: "Bookshop",
    story: board.shop20,
    ways: [
      solve(
        "Numbers times prices",
        "Numbers of books in a row, prices in a column.",
        [
          [
            "Write the matrices",
            x`One dozen is 12.
$$\begin{bmatrix}10\times 12 & 8\times 12 & 10\times 12\end{bmatrix}$$
$$= \begin{bmatrix}120 & 96 & 120\end{bmatrix}$$`,
            0,
          ],
          [
            "Multiply",
            x`$$\begin{bmatrix}120 & 96 & 120\end{bmatrix}\begin{bmatrix}80\\ 60\\ 40\end{bmatrix}$$
$$= 9600+5760+4800 = 20160$$`,
            1,
          ],
        ],
        detail(
          [
            [
              x`\text{money} = \text{number}\times\text{price}`,
              "For each kind of book. Then add.",
            ],
          ],
          [["12", "one dozen"]],
          [
            "The idea",
            "This is how a shop calculates: number times price for each kind, and then the sum. A row times a column does exactly this.",
            0,
          ],
          [
            "Count the books",
            x`$$10\times 12 = 120$$
$$8\times 12 = 96$$
$$10\times 12 = 120$$`,
            0,
          ],
          ["Chemistry", x`$$120\times 80 = 9600$$`, 0.5],
          ["Physics", x`$$96\times 60 = 5760$$`, 0.7],
          ["Economics", x`$$120\times 40 = 4800$$`, 0.9],
          [
            "Add",
            x`$$9600+5760+4800 = 20160$$
The shop receives ₹ 20,160.`,
            1,
          ],
        ),
      ),
    ],
    answer: "₹ 20,160",
  },
  {
    n: 21,
    ask: x`Assume $X$, $Y$, $Z$, $W$ and $P$ are matrices of order $2\times n$, $3\times k$, $2\times p$, $n\times 3$ and $p\times k$, respectively. The restriction on $n$, $k$ and $p$ so that $PY+WY$ will be defined are:`,
    options: [
      "$k = 3,\\ p = n$",
      "$k$ is arbitrary, $p = 2$",
      "$p$ is arbitrary, $k = 3$",
      "$k = 2,\\ p = 3$",
    ],
    topic: "Orders fit?",
    story: school.trains21,
    ways: [
      solve(
        "Couple the wagons",
        "A product exists if the inner numbers are equal. A sum exists if the orders are equal.",
        [
          [
            "PY",
            x`$P$ is $p\times k$ and $Y$ is $3\times k$. The inner numbers are $k$ and 3. So $k = 3$, and $PY$ has the order $p\times k$.`,
            1,
          ],
          [
            "WY",
            x`$W$ is $n\times 3$ and $Y$ is $3\times k$. The inner numbers are 3 and 3. $WY$ has the order $n\times k$.`,
            1,
          ],
          [
            "The sum",
            x`$p\times k$ and $n\times k$ must be the same order. So $p = n$. This is option (A).`,
            1,
          ],
        ],
        detail(
          [
            [
              x`(m\times n)(n\times p)\to m\times p`,
              "The inner numbers must be equal. The outer numbers give the order of the product.",
            ],
          ],
          [
            ["n, k, p", "numbers of rows or columns"],
            ["P, W, Y", "the matrices"],
          ],
          [
            "Think of wagons",
            "Each matrix is a wagon. On the left end stands the number of rows, on the right end the number of columns. Two wagons can be coupled only if the two numbers in the middle are **equal**.",
            1,
          ],
          [
            "Couple P and Y",
            x`$p\times k$ and $3\times k$: in the middle stand $k$ and 3. So we need $k = 3$.`,
            2,
          ],
          ["Order of PY", x`The outer numbers: $p\times k$.`, 1],
          [
            "Couple W and Y",
            x`$n\times 3$ and $3\times k$: in the middle stand 3 and 3. This always fits. The outer numbers are $n\times k$.`,
            1,
          ],
          [
            "Add both",
            x`We can add only matrices with the same order. $p\times k$ and $n\times k$ are the same if $p = n$. So $k = 3$ and $p = n$: option (A).`,
            1,
          ],
        ),
      ),
    ],
    answer: "(A) $k = 3,\\ p = n$",
  },
  {
    n: 22,
    ask: x`Assume $X$, $Y$, $Z$, $W$ and $P$ are matrices of order $2\times n$, $3\times k$, $2\times p$, $n\times 3$ and $p\times k$, respectively. If $n = p$, then the order of the matrix $7X-5Z$ is:`,
    options: [x`$p\times 2$`, x`$2\times n$`, x`$n\times 3$`, x`$p\times n$`],
    topic: "Orders fit?",
    story: school.trains22,
    ways: [
      solve(
        "Compare the orders",
        "A number in front does not change the order.",
        [
          [
            "Orders",
            x`$X$ is $2\times n$, and $Z$ is $2\times p$. With $n = p$ both are $2\times n$.`,
            2,
          ],
          [
            "Subtract",
            x`$7X$ and $5Z$ keep the order $2\times n$. So $7X-5Z$ has the order $2\times n$: option (B).`,
            2,
          ],
        ],
        detail(
          [
            [
              x`A\pm B\ \text{ needs equal orders}`,
              "The result has the same order.",
            ],
          ],
          [
            ["7, 5", "numbers in front: they multiply every entry"],
            ["n, p", "numbers of columns"],
          ],
          ["Order of X", x`$2\times n$: 2 rows and $n$ columns.`, 1],
          [
            "Order of Z",
            x`$2\times p$: 2 rows and $p$ columns. The question says $n = p$. So this is $2\times n$ too.`,
            2,
          ],
          [
            "Do 7 and 5 change it?",
            "No. $7X$ only makes every entry 7 times larger. The number of rows and columns stays.",
            2,
          ],
          [
            "Subtract",
            x`Two matrices $2\times n$ give a matrix $2\times n$. This is option (B).`,
            2,
          ],
        ),
      ),
    ],
    answer: x`(B) $2\times n$`,
  },
];
