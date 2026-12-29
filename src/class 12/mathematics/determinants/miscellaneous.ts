import { detail, solve, type Question } from "../shared/exercises";
import {
  adjoint,
  determinant,
  inverse,
  product,
  tex,
  type Matrix,
} from "../shared/matrix";
import { productRow } from "../matrices/ways";
import * as board from "./2d-frames/boards";
import * as land from "./2d-frames/land";
import * as town from "./2d-frames/town";
import * as data from "./data";
import {
  ADJOINT,
  COF,
  CROSS,
  DET,
  EXPAND,
  expandLines,
  INVERSE,
  mat,
  type Pair,
  SOLVE,
  cofactorLines,
  systemWay,
} from "./ways";

const x = String.raw;
const ONE: Pair = [
  x`\sin^2\theta+\cos^2\theta = 1`,
  "Sine square plus cosine square is always 1.",
];
const INV: Pair = ["A^{-1}", "inverse matrix of $A$"];
const detB = expandLines(data.N3b, ["row", 1], "|B|");
const cofB = cofactorLines(data.N3b, 4);
const invB = inverse(data.N3b);
const result3 = product(invB, data.N3inv);
const adjA = adjoint(data.N4);
const minusFifth = (m: Matrix) => `-\\frac{1}{5}${mat(m)}`;
const base7 = systemWay(data.N7, ["row", 0], {
  names: ["p", "q", "r"],
  first: [
    "Use new letters",
    x`Write $p = \dfrac1x$, $q = \dfrac1y$ and $r = \dfrac1z$. Now the equations are linear.
$$2p+3q+10r = 4$$
$$4p-6q+5r = 1$$
$$6p+9q-20r = 2$$`,
    0,
  ],
  last: [
    "Go back to x, y, z",
    x`$$x = \frac1p = 2,\ y = \frac1q = 3,\ z = \frac1r = 5$$`,
    13,
  ],
});

export const questionsMisc4: Question[] = [
  {
    n: 1,
    ask: x`Prove that the determinant $\begin{vmatrix}x & \sin\theta & \cos\theta\\ -\sin\theta & -x & 1\\ \cos\theta & 1 & x\end{vmatrix}$ is independent of $\theta$.`,
    topic: "A glass that is always full",
    story: town.glass1,
    ways: [
      solve(
        "Expand along row 1",
        "After adding, every part with θ must disappear.",
        [
          [
            "Expand",
            x`$$\Delta = x(-x^2-1)-\sin\theta(-x\sin\theta-\cos\theta)$$
$$+\cos\theta(-\sin\theta+x\cos\theta)$$`,
            20,
          ],
          [
            "Open the brackets",
            x`$$= -x^3-x+x\sin^2\theta+\sin\theta\cos\theta$$
$$-\sin\theta\cos\theta+x\cos^2\theta$$`,
            45,
          ],
          [
            "Simplify",
            x`$$= -x^3-x+x(\sin^2\theta+\cos^2\theta)$$
$$= -x^3-x+x = -x^3$$
There is no $\theta$ in the result. (Proved)`,
            70,
          ],
        ],
        detail(
          [EXPAND, CROSS, ONE],
          [
            ["x", "any number"],
            [x`\theta`, "any angle"],
            [
              x`\text{independent of }\theta`,
              "the result does not change when you change the angle",
            ],
          ],
          [
            "First part: x",
            x`Cover row 1 and column 1. The sign is plus.
$$x\begin{vmatrix}-x & 1\\ 1 & x\end{vmatrix} = x(-x^2-1) = -x^3-x$$`,
            10,
          ],
          [
            "Second part: sin θ",
            x`Cover row 1 and column 2. The sign is **minus**.
$$-\sin\theta\begin{vmatrix}-\sin\theta & 1\\ \cos\theta & x\end{vmatrix}$$
$$= -\sin\theta(-x\sin\theta-\cos\theta)$$
$$= x\sin^2\theta+\sin\theta\cos\theta$$`,
            25,
          ],
          [
            "Third part: cos θ",
            x`Cover row 1 and column 3. The sign is plus.
$$\cos\theta\begin{vmatrix}-\sin\theta & -x\\ \cos\theta & 1\end{vmatrix}$$
$$= \cos\theta(-\sin\theta+x\cos\theta)$$
$$= -\sin\theta\cos\theta+x\cos^2\theta$$`,
            45,
          ],
          [
            "Add the three parts",
            x`$+\sin\theta\cos\theta$ and $-\sin\theta\cos\theta$ cancel.
$$\Delta = -x^3-x+x\sin^2\theta+x\cos^2\theta$$`,
            60,
          ],
          ["Use sin² + cos² = 1", x`$$\Delta = -x^3-x+x\cdot 1 = -x^3$$`, 75],
          [
            "Result",
            x`The result is $-x^3$. There is no $\theta$ in it. So the determinant is independent of $\theta$. (Proved)`,
            90,
          ],
        ),
      ),
    ],
    answer: x`$\Delta = -x^3$, which has no $\theta$ in it`,
  },
  {
    n: 2,
    ask: x`Evaluate the determinant.
$$\begin{vmatrix}\cos\alpha\cos\beta & \cos\alpha\sin\beta & -\sin\alpha\\ -\sin\beta & \cos\beta & 0\\ \sin\alpha\cos\beta & \sin\alpha\sin\beta & \cos\alpha\end{vmatrix}$$`,
    topic: "Again a glass that is always full",
    story: town.glass2,
    ways: [
      solve(
        "Expand along column 3",
        "Column 3 has a zero. So there are only two parts.",
        [
          [
            "Number −sin α",
            x`$$-\sin\alpha(-\sin\alpha\sin^2\beta-\sin\alpha\cos^2\beta)$$
$$= \sin^2\alpha(\sin^2\beta+\cos^2\beta) = \sin^2\alpha$$`,
            30,
          ],
          [
            "Number cos α",
            x`$$\cos\alpha(\cos\alpha\cos^2\beta+\cos\alpha\sin^2\beta)$$
$$= \cos^2\alpha(\cos^2\beta+\sin^2\beta) = \cos^2\alpha$$`,
            55,
          ],
          ["Add", x`$$\Delta = \sin^2\alpha+\cos^2\alpha = 1$$`, 80],
        ],
        detail(
          [EXPAND, CROSS, ONE],
          [[x`\alpha,\ \beta`, "any two angles (say: alpha, beta)"]],
          [
            "Choose column 3",
            "Its numbers are $-\\sin\\alpha$, $0$ and $\\cos\\alpha$. The zero needs no work.",
            0,
          ],
          [
            "Minor of −sin α",
            x`Cover row 1 and column 3. The sign is plus.
$$\begin{vmatrix}-\sin\beta & \cos\beta\\ \sin\alpha\cos\beta & \sin\alpha\sin\beta\end{vmatrix}$$
$$= -\sin\alpha\sin^2\beta-\sin\alpha\cos^2\beta$$
$$= -\sin\alpha(\sin^2\beta+\cos^2\beta) = -\sin\alpha$$`,
            20,
          ],
          [
            "First part",
            x`$$-\sin\alpha\cdot(-\sin\alpha) = \sin^2\alpha$$`,
            35,
          ],
          [
            "Minor of cos α",
            x`Cover row 3 and column 3. The sign is plus.
$$\begin{vmatrix}\cos\alpha\cos\beta & \cos\alpha\sin\beta\\ -\sin\beta & \cos\beta\end{vmatrix}$$
$$= \cos\alpha\cos^2\beta+\cos\alpha\sin^2\beta = \cos\alpha$$`,
            50,
          ],
          ["Second part", x`$$\cos\alpha\cdot\cos\alpha = \cos^2\alpha$$`, 65],
          [
            "Add",
            x`$$\Delta = \sin^2\alpha+\cos^2\alpha = 1$$
This is true for all angles. The glass in the picture is always full.`,
            80,
          ],
        ),
      ),
    ],
    answer: "$1$",
  },
  {
    n: 3,
    ask: `If $A^{-1} = ${mat(data.N3inv)}$ and $B = ${mat(data.N3b)}$, find $(AB)^{-1}$.`,
    topic: "The order changes",
    story: board.reverse3,
    ways: [
      solve(
        "Use the rule for a product",
        "$(AB)^{-1} = B^{-1}A^{-1}$. So we only need $B^{-1}$.",
        [
          ...detB.short,
          [
            "Inverse of B",
            `$|B| = 1$, so $B^{-1}$ is the adjoint matrix.\n$$B^{-1} = ${mat(invB)}$$`,
            22,
          ],
          ["Multiply", `$$(AB)^{-1} = B^{-1}A^{-1} = ${mat(result3)}$$`, 31],
        ],
        detail(
          [
            [
              "(AB)^{-1} = B^{-1}A^{-1}",
              "The order changes, as with shoes and socks.",
            ],
            INVERSE,
            ADJOINT,
            CROSS,
          ],
          [
            INV,
            ["B^{-1}", "inverse matrix of $B$"],
            ["|B|", "determinant of $B$"],
            ["B_{ij}", "cofactor of the entry $b_{ij}$"],
          ],
          [
            "Plan",
            "$A^{-1}$ is given. We need $B^{-1}$, and then we multiply. $A$ itself is not needed.",
            0,
          ],
          ...detB.long,
          ...cofB.long
            .slice(0, 3)
            .map(([t, text, at]): [string, string, number | undefined] => [
              t,
              text.replaceAll("A_{", "B_{"),
              at,
            ]),
          ["Turn the cofactors, divide by 1", `$$B^{-1} = ${mat(invB)}$$`, 22],
          [
            "Multiply B⁻¹ and A⁻¹",
            `${invB.map((_, i) => productRow(invB, data.N3inv, i)).join("\n")}`,
            31,
          ],
          ["Result", `$$(AB)^{-1} = ${mat(result3)}$$`, 31],
        ),
      ),
    ],
    answer: `$${mat(result3)}$`,
  },
  {
    n: 4,
    ask: `Let $A = ${mat(data.N4)}$. Verify that`,
    topic: "Two times inverse",
    parts: [
      {
        label: "(i)",
        ask: x`$[\text{adj}\,A]^{-1} = \text{adj}(A^{-1})$`,
        story: board.both4i,
        ways: [
          solve(
            "Calculate both sides",
            "Find adj A and its inverse. Then find the adjoint of the inverse.",
            [
              [
                "Basics",
                x`$$|A| = ${tex(determinant(data.N4))},\quad \text{adj}\,A = ${mat(adjA)}$$`,
                9,
              ],
              [
                "Left side",
                x`$$|\text{adj}\,A| = ${tex(determinant(adjA))}$$
$$[\text{adj}\,A]^{-1} = \frac{1}{25}${mat(adjoint(adjA))} = ${minusFifth(data.N4)}$$`,
                27,
              ],
              [
                "Right side",
                x`$$A^{-1} = ${minusFifth(adjA)}$$
$$\text{adj}(A^{-1}) = ${minusFifth(data.N4)}$$
Both sides are equal. (Verified)`,
                36,
              ],
            ],
            detail(
              [INVERSE, ADJOINT, CROSS],
              [DET, COF, [x`\text{adj}\,A`, "adjoint matrix of $A$"], INV],
              [
                "Determinant of A",
                x`$$|A| = 1\left(3\times 5-1\times 1\right)-2\left(2\times 5-1\times 1\right)$$
$$+1\left(2\times 1-3\times 1\right)$$
$$= 14-18-1 = -5$$`,
                0,
              ],
              [
                "Adjoint of A",
                x`Find the nine cofactors. $A$ is symmetric, so turning changes nothing.
$$\text{adj}\,A = ${mat(adjA)}$$`,
                9,
              ],
              [
                "Determinant of adj A",
                x`$|\text{adj}\,A| = |A|^2$
$$(-5)^2 = 25$$`,
                9,
              ],
              [
                "Adjoint of adj A",
                x`Find the nine cofactors of adj A.
$$${mat(adjoint(adjA))}$$`,
                18,
              ],
              [
                "Left side",
                x`Divide by 25.
$$[\text{adj}\,A]^{-1} = \frac{1}{25}${mat(adjoint(adjA))}$$
$$= ${minusFifth(data.N4)}$$`,
                27,
              ],
              [
                "Inverse of A",
                x`$$A^{-1} = \frac{1}{-5}\,\text{adj}\,A = ${minusFifth(adjA)}$$`,
                27,
              ],
              [
                "Right side",
                x`Find the nine cofactors of $A^{-1}$. For the first place:
$$\left(-\frac{4}{5}\right)\times\frac{1}{5}-\left(-\frac{1}{5}\right)\times\left(-\frac{1}{5}\right) = -\frac{1}{5}$$
All places together:
$$\text{adj}(A^{-1}) = ${minusFifth(data.N4)}$$`,
                36,
              ],
              ["Compare", "Both sides are the same matrix. (Verified)", 36],
            ),
          ),
        ],
        answer: x`Both sides are $${minusFifth(data.N4)}$.`,
      },
      {
        label: "(ii)",
        ask: "$(A^{-1})^{-1} = A$",
        story: board.twice4ii,
        ways: [
          solve(
            "Multiply and see I",
            "The inverse of $A^{-1}$ is the matrix that gives $I$ together with $A^{-1}$.",
            [
              [
                "Inverse of A",
                x`$$A^{-1} = \frac{1}{-5}\,\text{adj}\,A = ${minusFifth(adjA)}$$`,
                9,
              ],
              [
                "Multiply with A",
                x`$$A^{-1}A = ${mat(product(inverse(data.N4), data.N4))} = I$$
So $A$ is the inverse of $A^{-1}$. (Verified)`,
                18,
              ],
            ],
            detail(
              [
                [
                  x`PQ = I\ \Rightarrow\ P^{-1} = Q`,
                  "If a product is I, one matrix is the inverse of the other.",
                ],
                INVERSE,
              ],
              [
                INV,
                ["(A^{-1})^{-1}", "inverse of the inverse"],
                ["I", "identity matrix"],
              ],
              [
                "Take the inverse from part (i)",
                x`$$A^{-1} = ${minusFifth(adjA)}$$`,
                9,
              ],
              [
                "Multiply adj A and A",
                x`${adjA.map((_, i) => productRow(adjA, data.N4, i)).join("\n")}`,
                14,
              ],
              [
                "Divide by −5",
                x`$$A^{-1}A = -\frac{1}{5}${mat(product(adjA, data.N4))} = I$$`,
                18,
              ],
              [
                "Result",
                x`$A^{-1}$ times $A$ is $I$. So $A$ undoes $A^{-1}$, and $(A^{-1})^{-1} = A$. (Verified)`,
                18,
              ],
            ),
          ),
        ],
        answer: "$(A^{-1})^{-1} = A$",
      },
    ],
  },
  {
    n: 5,
    ask: x`Evaluate $\begin{vmatrix}x & y & x+y\\ y & x+y & x\\ x+y & x & y\end{vmatrix}$.`,
    topic: "Expand with letters",
    story: board.letters5,
    ways: [
      solve(
        "Expand along row 1",
        "Three parts. Then put equal terms together.",
        [
          [
            "Expand",
            x`$$x\left[(x+y)y-x^2\right] = x^2y+xy^2-x^3$$
$$-y\left[y^2-x(x+y)\right] = -y^3+x^2y+xy^2$$
$$(x+y)\left[xy-(x+y)^2\right] = -(x+y)(x^2+xy+y^2)$$`,
            3,
          ],
          [
            "Add",
            x`$$\Delta = 2x^2y+2xy^2-x^3-y^3$$
$$-(x^3+2x^2y+2xy^2+y^3)$$`,
            3.6,
          ],
          ["Result", x`$$\Delta = -2x^3-2y^3 = -2(x^3+y^3)$$`, 4],
        ],
        detail(
          [EXPAND, CROSS, ["(x+y)^2 = x^2+2xy+y^2", "Square of a sum."]],
          [[x`x,\ y`, "any two numbers"]],
          [
            "First part: x",
            x`$$x\begin{vmatrix}x+y & x\\ x & y\end{vmatrix} = x\left[(x+y)y-x^2\right]$$
$$= x^2y+xy^2-x^3$$`,
            1,
          ],
          [
            "Second part: y, with minus",
            x`$$-y\begin{vmatrix}y & x\\ x+y & y\end{vmatrix} = -y\left[y^2-x(x+y)\right]$$
$$= -y^3+x^2y+xy^2$$`,
            2,
          ],
          [
            "Third part: x + y",
            x`$$(x+y)\begin{vmatrix}y & x+y\\ x+y & x\end{vmatrix} = (x+y)\left[xy-(x+y)^2\right]$$
In the bracket: $xy-x^2-2xy-y^2 = -x^2-xy-y^2$.
$$= -(x^3+2x^2y+2xy^2+y^3)$$`,
            3,
          ],
          ["Add the first two parts", x`$$2x^2y+2xy^2-x^3-y^3$$`, 3.5],
          [
            "Add the third part",
            x`$2x^2y$ and $2xy^2$ cancel.
$$\Delta = -2x^3-2y^3$$`,
            4,
          ],
          ["Take out −2", x`$$\Delta = -2(x^3+y^3)$$`, 4],
        ),
      ),
    ],
    answer: "$-2(x^3+y^3)$",
  },
  {
    n: 6,
    ask: x`Evaluate $\begin{vmatrix}1 & x & y\\ 1 & x+y & y\\ 1 & x & x+y\end{vmatrix}$.`,
    topic: "A field with a right angle",
    story: land.right6,
    ways: [
      solve(
        "Expand along row 1",
        "Three parts. Then put equal terms together.",
        [
          [
            "Expand",
            x`$$1\left[(x+y)^2-xy\right]-x\left[(x+y)-y\right]+y\left[x-(x+y)\right]$$`,
            4,
          ],
          ["Simplify", x`$$= x^2+xy+y^2-x^2-y^2 = xy$$`, 2],
        ],
        detail(
          [EXPAND, CROSS, ["(x+y)^2 = x^2+2xy+y^2", "Square of a sum."]],
          [[x`x,\ y`, "any two numbers"]],
          [
            "First part: 1",
            x`$$1\begin{vmatrix}x+y & y\\ x & x+y\end{vmatrix} = (x+y)^2-xy$$
$$= x^2+2xy+y^2-xy = x^2+xy+y^2$$`,
            4,
          ],
          [
            "Second part: x, with minus",
            x`$$-x\begin{vmatrix}1 & y\\ 1 & x+y\end{vmatrix} = -x\left[(x+y)-y\right] = -x^2$$`,
            3,
          ],
          [
            "Third part: y",
            x`$$y\begin{vmatrix}1 & x+y\\ 1 & x\end{vmatrix} = y\left[x-(x+y)\right] = -y^2$$`,
            2,
          ],
          ["Add", x`$$x^2+xy+y^2-x^2-y^2 = xy$$`, 2],
        ),
      ),
      solve(
        "Read it as an area",
        "A column of 1 reminds us of the area of a triangle.",
        [
          [
            "Three points",
            x`The rows give the points $(x, y)$, $(x+y, y)$ and $(x, x+y)$.`,
            4,
          ],
          [
            "Right triangle",
            x`The legs are $y$ (flat) and $x$ (upright).
$$\text{area} = \frac12xy$$
The determinant is 2 times the area: $xy$.`,
            5,
          ],
        ],
        detail(
          [
            [
              x`\text{area} = \frac12\begin{vmatrix}x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix}`,
              "Area of a triangle. The column of 1 may also stand first: two exchanges do not change the value.",
            ],
          ],
          [[x`(x, y),\ (x+y, y),\ (x, x+y)`, "the corners of the field"]],
          [
            "Read the points",
            x`Every row has a 1 and one point: $(x, y)$, $(x+y, y)$, $(x, x+y)$.`,
            4,
          ],
          [
            "Find the legs",
            x`From $(x, y)$ to $(x+y, y)$ we go $y$ to the right. From $(x, y)$ to $(x, x+y)$ we go $x$ up. There is a right angle.`,
            4,
          ],
          ["Area", x`$$\text{area} = \frac12\cdot y\cdot x$$`, 5],
          [
            "Determinant",
            x`The determinant is 2 times the area.
$$\Delta = xy$$`,
            5,
          ],
        ),
      ),
    ],
    answer: "$xy$",
  },
  {
    n: 7,
    ask: x`Solve the system of equations
$$\frac2x+\frac3y+\frac{10}{z} = 4$$
$$\frac4x-\frac6y+\frac5z = 1$$
$$\frac6x+\frac9y-\frac{20}{z} = 2$$`,
    topic: "New letters make it easy",
    story: board.solve7m,
    ways: [
      {
        ...base7,
        name: "New letters, then the matrix method",
        idea: x`With $p = \frac1x$, $q = \frac1y$, $r = \frac1z$ the equations become linear.`,

        detail: {
          ...base7.detail!,
          formulas: [
            [
              x`p = \frac1x,\ q = \frac1y,\ r = \frac1z`,
              "New letters for the fractions.",
            ],
            SOLVE,
            INVERSE,
            CROSS,
          ],
        },
      },
    ],
    answer: "$x = 2$, $y = 3$, $z = 5$",
  },
  {
    n: 8,
    ask: x`If $x, y, z$ are nonzero real numbers, then the inverse of matrix $A = \begin{bmatrix}x & 0 & 0\\ 0 & y & 0\\ 0 & 0 & z\end{bmatrix}$ is`,
    options: [
      x`(A) $\begin{bmatrix}x^{-1} & 0 & 0\\ 0 & y^{-1} & 0\\ 0 & 0 & z^{-1}\end{bmatrix}$`,
      x`(B) $xyz\begin{bmatrix}x^{-1} & 0 & 0\\ 0 & y^{-1} & 0\\ 0 & 0 & z^{-1}\end{bmatrix}$`,
      x`(C) $\dfrac{1}{xyz}\begin{bmatrix}x & 0 & 0\\ 0 & y & 0\\ 0 & 0 & z\end{bmatrix}$`,
      x`(D) $\dfrac{1}{xyz}\begin{bmatrix}1 & 0 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{bmatrix}$`,
    ],
    topic: "Inverse of a diagonal matrix",
    story: board.diagonal8,
    ways: [
      solve(
        "Determinant, adjoint, divide",
        "Most entries are 0. So the work is short.",
        [
          ["Determinant", x`$$|A| = x(yz-0) = xyz$$`, 1],
          [
            "Adjoint",
            x`$$\text{adj}\,A = \begin{bmatrix}yz & 0 & 0\\ 0 & xz & 0\\ 0 & 0 & xy\end{bmatrix}$$`,
            5,
          ],
          [
            "Divide",
            x`$$\frac{yz}{xyz} = \frac1x,\quad \frac{xz}{xyz} = \frac1y,\quad \frac{xy}{xyz} = \frac1z$$
Answer **(A)**.`,
            9,
          ],
        ],
        detail(
          [
            INVERSE,
            ADJOINT,
            [x`x^{-1} = \frac1x`, "Another way to write 1 divided by x."],
          ],
          [DET, COF, INV],
          [
            "Determinant",
            x`Expand along row 1.
$$|A| = x(y\cdot z-0) = xyz$$
It is not 0, because $x$, $y$ and $z$ are not 0.`,
            1,
          ],
          [
            "Cofactors on the diagonal",
            x`$$A_{11} = yz,\quad A_{22} = xz,\quad A_{33} = xy$$
All other cofactors are 0.`,
            3,
          ],
          [
            "Adjoint",
            x`$$\text{adj}\,A = \begin{bmatrix}yz & 0 & 0\\ 0 & xz & 0\\ 0 & 0 & xy\end{bmatrix}$$`,
            5,
          ],
          [
            "Divide by xyz",
            x`$$\frac{yz}{xyz} = \frac1x,\quad \frac{xz}{xyz} = \frac1y,\quad \frac{xy}{xyz} = \frac1z$$`,
            7,
          ],
          [
            "Test",
            x`$x\cdot\frac1x = 1$ on the diagonal, and 0 beside it. So $AA^{-1} = I$. Answer **(A)**.`,
            9,
          ],
        ),
      ),
    ],
    answer: "(A)",
  },
  {
    n: 9,
    ask: x`Let $A = \begin{bmatrix}1 & \sin\theta & 1\\ -\sin\theta & 1 & \sin\theta\\ -1 & -\sin\theta & 1\end{bmatrix}$, where $0\le\theta\le 2\pi$. Then`,
    options: [
      x`(A) $\det(A) = 0$`,
      x`(B) $\det(A)\in(2, \infty)$`,
      x`(C) $\det(A)\in(2, 4)$`,
      x`(D) $\det(A)\in[2, 4]$`,
    ],
    topic: "A lift between floor 2 and floor 4",
    story: town.lift9,
    ways: [
      solve(
        "Find the determinant, then its range",
        "The determinant depends only on sin²θ.",
        [
          [
            "Expand along row 1",
            x`$$|A| = 1(1+\sin^2\theta)-\sin\theta(-\sin\theta+\sin\theta)$$
$$+1(\sin^2\theta+1)$$
$$= 2+2\sin^2\theta$$`,
            45,
          ],
          [
            "Range",
            x`$0\le\sin^2\theta\le 1$, so
$$2\le |A|\le 4$$
Answer **(D)**.`,
            90,
          ],
        ],
        detail(
          [
            EXPAND,
            CROSS,
            [
              x`0\le\sin^2\theta\le 1`,
              "A square is never negative, and sine is never larger than 1.",
            ],
          ],
          [
            DET,
            [x`\in[2, 4]`, "between 2 and 4, and both ends belong to it"],
            [x`\in(2, 4)`, "between 2 and 4 without the ends"],
          ],
          [
            "First part: 1",
            x`$$1\begin{vmatrix}1 & \sin\theta\\ -\sin\theta & 1\end{vmatrix} = 1+\sin^2\theta$$`,
            20,
          ],
          [
            "Second part: sin θ, with minus",
            x`$$-\sin\theta\begin{vmatrix}-\sin\theta & \sin\theta\\ -1 & 1\end{vmatrix} = -\sin\theta(-\sin\theta+\sin\theta) = 0$$`,
            40,
          ],
          [
            "Third part: 1",
            x`$$1\begin{vmatrix}-\sin\theta & 1\\ -1 & -\sin\theta\end{vmatrix} = \sin^2\theta+1$$`,
            60,
          ],
          ["Add", x`$$|A| = 2+2\sin^2\theta$$`, 60],
          [
            "Smallest value",
            x`For $\sin\theta = 0$, for example $\theta = 0$:
$$|A| = 2+2\times 0 = 2$$`,
            180,
          ],
          [
            "Largest value",
            x`For $\sin\theta = 1$, that is $\theta = \frac{\pi}{2}$:
$$|A| = 2+2\times 1 = 4$$`,
            90,
          ],
          [
            "Choose",
            "Both ends are reached. So we need the square brackets: answer **(D)**.",
            270,
          ],
        ),
      ),
    ],
    answer: x`(D) $\det(A)\in[2, 4]$`,
  },
];
