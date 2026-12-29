import { detail, solve, withModels, type Question } from "../shared/exercises";
import { growModel } from "./3d-models/stories";
import * as board from "./2d-frames/boards";
import * as town from "./2d-frames/town";
import * as data from "./data";
import {
  bars,
  CROSS,
  detWay,
  EXPAND,
  expandLines,
  mat,
  type Pair,
} from "./ways";

const x = String.raw;
const ONE: Pair = [
  x`\cos^2\theta+\sin^2\theta = 1`,
  "Cosine square plus sine square is always 1.",
];
const FOUR: Pair[] = [
  ["a,\\ b,\\ c,\\ d", "the four entries: a and b on top, c and d below"],
];
const EQUAL: Pair = [
  x`\Delta_{\text{left}} = \Delta_{\text{right}}`,
  "Two determinants are two numbers. They must be equal.",
];

export const questions41: Question[] = withModels(
  [
    {
      n: 1,
      ask: x`Evaluate the determinant $\begin{vmatrix}2 & 4\\ -5 & -1\end{vmatrix}$.`,
      topic: "Two ropes over the numbers",
      story: board.cross1,
      ways: [
        detWay(
          [
            [2, 4],
            [-5, -1],
          ],
          null,
        ),
      ],
      answer: "$18$",
    },
    {
      n: 2,
      ask: "Evaluate the determinants.",
      topic: "A carpet that turns, and letters",
      parts: [
        {
          label: "(i)",
          ask: x`$\begin{vmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{vmatrix}$`,
          story: town.carpet,
          ways: [
            solve(
              "Cross rule",
              "Multiply along both diagonals and subtract.",
              [
                [
                  "Both diagonals",
                  x`$$\Delta = \cos\theta\cdot\cos\theta-(-\sin\theta)\cdot\sin\theta$$`,
                  30,
                ],
                ["Simplify", x`$$= \cos^2\theta+\sin^2\theta = 1$$`, 70],
              ],
              detail(
                [CROSS, ONE],
                [[x`\theta`, "any angle (say: theta)"]],
                [
                  "Main diagonal",
                  x`$$\cos\theta\cdot\cos\theta = \cos^2\theta$$`,
                  30,
                ],
                [
                  "Other diagonal",
                  x`One number is negative. So the product is negative.
$$(-\sin\theta)\cdot\sin\theta = -\sin^2\theta$$`,
                  45,
                ],
                [
                  "Subtract",
                  x`Minus a negative number becomes plus.
$$\Delta = \cos^2\theta-(-\sin^2\theta) = \cos^2\theta+\sin^2\theta$$`,
                  60,
                ],
                [
                  "Use the rule",
                  x`$\cos^2\theta+\sin^2\theta$ is 1 for **every** angle. So $\Delta = 1$.`,
                  80,
                ],
                [
                  "What does it mean?",
                  "The rows of the matrix are the sides of the carpet. The determinant is its area. When the carpet turns, the area does not change.",
                  90,
                ],
              ),
            ),
          ],
          answer: "$1$",
        },
        {
          label: "(ii)",
          ask: x`$\begin{vmatrix}x^2-x+1 & x-1\\ x+1 & x+1\end{vmatrix}$`,
          story: board.cross2ii,
          ways: [
            solve(
              "Cross rule",
              "Multiply along both diagonals and subtract.",
              [
                [
                  "Both diagonals",
                  x`$$(x^2-x+1)(x+1) = x^3+1$$
$$(x-1)(x+1) = x^2-1$$`,
                  2,
                ],
                ["Subtract", x`$$\Delta = x^3+1-(x^2-1) = x^3-x^2+2$$`, 3],
              ],
              detail(
                [
                  CROSS,
                  ["x^3+1 = (x+1)(x^2-x+1)", "Sum of two cubes."],
                  ["(x-1)(x+1) = x^2-1", "Difference of two squares."],
                ],
                [["x", "any number"]],
                [
                  "Main diagonal",
                  x`Multiply every part of the first bracket with $x$ and with $1$.
$$(x^2-x+1)(x+1) = x^3+x^2-x^2-x+x+1$$
$x^2$ and $x$ cancel.
$$= x^3+1$$`,
                  1,
                ],
                ["Other diagonal", x`$$(x-1)(x+1) = x^2+x-x-1 = x^2-1$$`, 2],
                [
                  "Subtract, with a bracket",
                  x`$$\Delta = x^3+1-(x^2-1)$$
The minus sign changes **both** signs in the bracket.
$$= x^3+1-x^2+1$$`,
                  3,
                ],
                ["Put it in order", x`$$\Delta = x^3-x^2+2$$`, 3],
              ),
            ),
          ],
          answer: x`$x^3-x^2+2$`,
        },
      ],
    },
    {
      n: 3,
      ask: x`If $A = \begin{bmatrix}1 & 2\\ 4 & 2\end{bmatrix}$, then show that $|2A| = 4|A|$.`,
      topic: "A field with sides two times as long",
      story: town.bigField,
      ways: [
        solve(
          "Calculate both sides",
          "Find |A| and |2A|. Then compare.",
          [
            [
              "Left side: |2A|",
              x`$$2A = \begin{bmatrix}2 & 4\\ 8 & 4\end{bmatrix}$$
$$|2A| = 2\times 4-4\times 8 = 8-32 = -24$$`,
              2,
            ],
            [
              "Right side: 4|A|",
              x`$$|A| = 1\times 2-2\times 4 = 2-8 = -6$$
$$4|A| = 4\times(-6) = -24$$`,
              1,
            ],
            ["Compare", "Both sides are $-24$. (Shown)", 2],
          ],
          detail(
            [
              CROSS,
              [
                x`|kA| = k^2|A|`,
                "For a 2 × 2 matrix: the number k comes out of each of the two rows.",
              ],
            ],
            FOUR,
            [
              "Find |A|",
              x`$$|A| = 1\times 2-2\times 4 = 2-8 = -6$$
In the picture the yellow field has the area 6. The minus sign only tells the order of the two sides.`,
              1,
            ],
            [
              "Write 2A",
              x`2 multiplies **every** entry.
$$2A = \begin{bmatrix}2\times 1 & 2\times 2\\ 2\times 4 & 2\times 2\end{bmatrix} = \begin{bmatrix}2 & 4\\ 8 & 4\end{bmatrix}$$`,
              1.5,
            ],
            ["Find |2A|", x`$$|2A| = 2\times 4-4\times 8 = 8-32 = -24$$`, 2],
            ["Find 4|A|", x`$$4|A| = 4\times(-6) = -24$$`, 2],
            [
              "Compare",
              x`Both numbers are equal: $|2A| = 4|A|$.
Look at the picture: the sides are 2 times as long, so $2\times 2 = 4$ small fields fit in.`,
              2,
            ],
          ),
        ),
      ],
      answer: "$|2A| = -24 = 4|A|$",
    },
    {
      n: 4,
      ask: x`If $A = \begin{bmatrix}1 & 0 & 1\\ 0 & 1 & 2\\ 0 & 0 & 4\end{bmatrix}$, then show that $|3A| = 27|A|$.`,
      topic: "A box with edges three times as long",
      story: board.triple4,
      ways: [
        (() => {
          const one = expandLines(data.D4, ["col", 0], "|A|", 0);
          const two = expandLines(data.D4x3, ["col", 0], "|3A|", 4);
          return solve(
            "Calculate both sides",
            "Expand along column 1, because it has two zeros.",
            [
              [
                "Find |A|",
                x`$$|A| = 1\left(1\times 4-2\times 0\right) = 4$$`,
                4,
              ],
              [
                "Find |3A|",
                x`$$3A = ${mat(data.D4x3)}$$
$$|3A| = 3\left(3\times 12-6\times 0\right) = 108$$`,
                8,
              ],
              [
                "Compare",
                x`$$27|A| = 27\times 4 = 108$$
Both sides are equal. (Shown)`,
                8,
              ],
            ],
            detail(
              [
                EXPAND,
                CROSS,
                [
                  "|kA| = k^3|A|",
                  "For a 3 × 3 matrix: the number k comes out of each of the three rows.",
                ],
              ],
              [
                ["|A|", "determinant of $A$"],
                ["3A", "every entry of $A$ times 3"],
              ],
              ...one.long,
              [
                "Write 3A",
                x`3 multiplies **every** entry.
$$3A = ${mat(data.D4x3)}$$`,
                4,
              ],
              ...two.long.slice(1),
              [
                "Compare",
                x`$$27|A| = 27\times 4 = 108$$
So $|3A| = 27|A|$. The picture as a 3D model: three edges, each 3 times as long, give $3\times 3\times 3 = 27$ small boxes.`,
                8,
              ],
            ),
          );
        })(),
      ],
      answer: "$|3A| = 108 = 27|A|$",
    },
    {
      n: 5,
      ask: "Evaluate the determinants.",
      topic: "Cover a row and a column",
      parts: [
        {
          label: "(i)",
          ask: `$${bars(data.D5.i)}$`,
          story: board.expand5i,
          ways: [detWay(data.D5.i, ["row", 1])],
          answer: "$-12$",
        },
        {
          label: "(ii)",
          ask: `$${bars(data.D5.ii)}$`,
          story: board.expand5ii,
          ways: [detWay(data.D5.ii, ["row", 0])],
          answer: "$46$",
        },
        {
          label: "(iii)",
          ask: `$${bars(data.D5.iii)}$`,
          story: board.expand5iii,
          ways: [
            detWay(data.D5.iii, ["row", 0]),
            solve(
              "Skew symmetric matrix",
              "Look for a pattern before you calculate.",
              [
                [
                  "Look into the mirror",
                  x`Numbers at mirror places are opposite: $1$ and $-1$, $2$ and $-2$, $-3$ and $3$. The diagonal is 0. So $A' = -A$.`,
                  0,
                ],
                [
                  "Use the rules",
                  x`$$|A| = |A'| = |-A| = (-1)^3|A| = -|A|$$
Only 0 is equal to its opposite number. So $|A| = 0$.`,
                  4,
                ],
              ],
              detail(
                [
                  [
                    "|A'| = |A|",
                    "Turning a matrix does not change its determinant.",
                  ],
                  ["|kA| = k^3|A|", "Valid for a 3 × 3 matrix. Here k = −1."],
                ],
                [["A'", "transpose of $A$: rows become columns"]],
                [
                  "Look into the mirror",
                  x`Compare the places beside the diagonal: $1$ and $-1$, $2$ and $-2$, $-3$ and $3$. They are opposite numbers.`,
                  0,
                ],
                [
                  "Name the pattern",
                  "The diagonal is 0 as well. So $A' = -A$. The matrix is skew symmetric.",
                  0,
                ],
                [
                  "Use the rules",
                  x`$$|A| = |A'| = |-A|$$
$$|-A| = (-1)^3|A| = -|A|$$`,
                  2,
                ],
                [
                  "Finish",
                  "So $|A| = -|A|$. This gives $2|A| = 0$, and $|A| = 0$. This works for every skew symmetric 3 × 3 matrix.",
                  4,
                ],
              ),
            ),
          ],
          answer: "$0$",
        },
        {
          label: "(iv)",
          ask: `$${bars(data.D5.iv)}$`,
          story: board.expand5iv,
          ways: [detWay(data.D5.iv, ["col", 0])],
          answer: "$5$",
        },
      ],
    },
    {
      n: 6,
      ask: `If $A = ${mat(data.D6)}$, find $|A|$.`,
      topic: "Three parts that cancel",
      story: board.expand6,
      ways: [
        detWay(data.D6, ["row", 0], {
          name: "|A|",
          close: [
            "Look at the result",
            "$|A| = 0$. Such a matrix is called **singular**. It has no inverse.",
            4,
          ],
        }),
      ],
      answer: "$|A| = 0$",
    },
    {
      n: 7,
      ask: "Find the values of $x$.",
      topic: "Balance two determinants",
      parts: [
        {
          label: "(i)",
          ask: x`$\begin{vmatrix}2 & 4\\ 5 & 1\end{vmatrix} = \begin{vmatrix}2x & 4\\ 6 & x\end{vmatrix}$`,
          story: town.scale7i,
          ways: [
            solve(
              "Expand both sides",
              "Both determinants are numbers. Make them equal.",
              [
                [
                  "Left and right",
                  x`$$2\times 1-4\times 5 = -18$$
$$2x\cdot x-4\cdot 6 = 2x^2-24$$`,
                  0.5,
                ],
                [
                  "Solve",
                  x`$$2x^2-24 = -18$$
$$2x^2 = 6\ \Rightarrow\ x^2 = 3$$
$$x = \pm\sqrt3$$`,
                  1.73,
                ],
              ],
              detail(
                [CROSS, EQUAL],
                [["x", "the number that we look for"]],
                ["Left side", x`$$2\times 1-4\times 5 = 2-20 = -18$$`, 0],
                ["Right side", x`$$2x\cdot x-4\cdot 6 = 2x^2-24$$`, 0.5],
                [
                  "Make them equal",
                  x`$$2x^2-24 = -18$$
Add 24 on both sides:
$$2x^2 = 6$$
Divide by 2:
$$x^2 = 3$$`,
                  1.2,
                ],
                [
                  "Take the root",
                  x`Two numbers have the square 3: one is positive, one is negative.
$$x = \sqrt3\quad\text{or}\quad x = -\sqrt3$$`,
                  1.73,
                ],
                [
                  "Test",
                  x`$x^2 = 3$ gives $2\cdot 3-24 = -18$ for both numbers. This fits.`,
                  -1.73,
                ],
              ),
            ),
          ],
          answer: x`$x = \pm\sqrt3$`,
        },
        {
          label: "(ii)",
          ask: x`$\begin{vmatrix}2 & 3\\ 4 & 5\end{vmatrix} = \begin{vmatrix}x & 3\\ 2x & 5\end{vmatrix}$`,
          story: town.scale7ii,
          ways: [
            solve(
              "Expand both sides",
              "Both determinants are numbers. Make them equal.",
              [
                [
                  "Left and right",
                  x`$$2\times 5-3\times 4 = -2$$
$$x\cdot 5-3\cdot 2x = 5x-6x = -x$$`,
                  0,
                ],
                ["Solve", x`$$-x = -2\ \Rightarrow\ x = 2$$`, 2],
              ],
              detail(
                [CROSS, EQUAL],
                [["x", "the number that we look for"]],
                ["Left side", x`$$2\times 5-3\times 4 = 10-12 = -2$$`, 0],
                ["Right side", x`$$x\cdot 5-3\cdot 2x = 5x-6x = -x$$`, 1],
                [
                  "Make them equal",
                  x`$$-x = -2$$
Change the sign on both sides:
$$x = 2$$`,
                  2,
                ],
                [
                  "Test",
                  x`For $x = 2$ the right side is $\begin{vmatrix}2 & 3\\ 4 & 5\end{vmatrix}$. This is exactly the left side.`,
                  2,
                ],
              ),
            ),
          ],
          answer: "$x = 2$",
        },
      ],
    },
    {
      n: 8,
      ask: x`If $\begin{vmatrix}x & 2\\ 18 & x\end{vmatrix} = \begin{vmatrix}6 & 2\\ 18 & 6\end{vmatrix}$, then $x$ is equal to`,
      options: ["(A) $6$", x`(B) $\pm 6$`, "(C) $-6$", "(D) $0$"],
      topic: "Two answers on the scale",
      story: town.scale8,
      ways: [
        solve(
          "Expand both sides",
          "Both determinants are numbers. Make them equal.",
          [
            [
              "Left and right",
              x`$$x\cdot x-2\cdot 18 = x^2-36$$
$$6\times 6-2\times 18 = 0$$`,
              3,
            ],
            [
              "Solve",
              x`$$x^2-36 = 0\ \Rightarrow\ x^2 = 36$$
$$x = \pm 6$$
Answer **(B)**.`,
              6,
            ],
          ],
          detail(
            [CROSS, EQUAL],
            [["x", "the number that we look for"]],
            ["Left side", x`$$x\cdot x-2\cdot 18 = x^2-36$$`, 0],
            ["Right side", x`$$6\times 6-2\times 18 = 36-36 = 0$$`, 3],
            [
              "Make them equal",
              x`$$x^2-36 = 0$$
$$x^2 = 36$$`,
              5,
            ],
            [
              "Take the root",
              x`$6\cdot 6 = 36$, and also $(-6)\cdot(-6) = 36$. So $x = 6$ or $x = -6$.
Move the slider: the scale is balanced two times.`,
              -6,
            ],
            [
              "Choose",
              x`Answer (A) forgets $-6$, and answer (C) forgets $6$. Right is **(B)** $\pm 6$.`,
              6,
            ],
          ),
        ),
      ],
      answer: x`(B) $\pm 6$`,
    },
  ],
  { "4": growModel },
);
