import { detail, solve, type Line, type Question } from "../shared/exercises";
import { blend, product, unit, type Matrix } from "../shared/matrix";
import * as board from "./2d-frames/boards";
import * as school from "./2d-frames/school";
import * as data from "./data";
import {
  equalWay,
  mat,
  productLines,
  productRow,
  sumLines,
  type Pair,
} from "./ways";

const x = String.raw;
const REVERSE: Pair = [
  "(AB)' = B'A'",
  "Transpose of a product: the order changes.",
];
const SYM: Pair = ["A' = A", "Symmetric matrix."];
const SKEW: Pair = ["A' = -A", "Skew symmetric matrix."];
const DASH: Pair = ["A'", "transpose of $A$: rows become columns"];
const { M5, M7, Q16 } = data;
const S5 = product(M5, M5);
const money = (rows: Matrix) => rows.map((row) => row[0]);
const [IN, OUT] = [product(M7.sales, M7.price), product(M7.sales, M7.cost)];

const sandwich = (sign: 1 | -1) =>
  solve(
    "Turn the product",
    "Turn $B'AB$ from the back to the front. Then use what you know about $A$.",
    [
      ["Turn", "$$(B'AB)' = B'A'(B')'$$\n$$= B'A'B$$", 8],
      [
        "Use A",
        sign > 0
          ? "$A' = A$, so $(B'AB)' = B'AB$. The matrix is **symmetric**."
          : "$A' = -A$, so $(B'AB)' = -B'AB$. The matrix is **skew symmetric**.",
        sign > 0 ? 9 : 11,
      ],
    ],
    detail(
      [
        [
          "(PQR)' = R'Q'P'",
          "Transpose of three matrices: from the back to the front.",
        ],
        ["(B')' = B", "Turn two times: nothing has changed."],
        sign > 0 ? SYM : SKEW,
      ],
      [DASH, ["B", "any matrix with a fitting order"]],
      [
        "The idea",
        `We want to know whether $B'AB$ stays the same when we turn it. The picture shows an example with a ${sign > 0 ? "symmetric" : "skew symmetric"} $A$.`,
        0,
      ],
      [
        "Turn three matrices",
        "The last one comes first, and each one is turned.\n$$(B'AB)' = B'\\,A'\\,(B')'$$",
        4,
      ],
      ["Turn two times", "$(B')'$ is $B$ again.\n$$= B'A'B$$", 6],
      [
        "Use what we know about A",
        sign > 0
          ? "$A$ is symmetric: $A' = A$.\n$$= B'AB$$\nThis is the matrix from the beginning."
          : "$A$ is skew symmetric: $A' = -A$.\n$$= -B'AB$$\nThis is the opposite of the matrix from the beginning.",
        8,
      ],
      [
        "Say the result",
        sign > 0
          ? "Nothing has changed. So $B'AB$ is **symmetric**."
          : "Only the sign has changed. So $B'AB$ is **skew symmetric**.",
        sign > 0 ? 9 : 11,
      ],
    ),
  );

export const questionsMisc: Question[] = [
  {
    n: 1,
    ask: "If $A$ and $B$ are symmetric matrices, prove that $AB-BA$ is a skew symmetric matrix.",
    topic: "AB − BA",
    story: board.skew11,
    ways: [
      solve(
        "Turn the difference",
        "Show that $(AB-BA)' = -(AB-BA)$.",
        [
          ["Turn", "$$(AB-BA)' = (AB)'-(BA)'$$\n$$= B'A'-A'B'$$", 8],
          ["Use A′ = A and B′ = B", "$$= BA-AB$$\n$$= -(AB-BA)$$", 12],
          ["Result", "So $AB-BA$ is skew symmetric. (Proved)", 15],
        ],
        detail(
          [REVERSE, SYM, SKEW],
          [DASH, ["A, B", "symmetric matrices: $A' = A$ and $B' = B$"]],
          [
            "What must we show?",
            "Skew symmetric means: when we turn the matrix, only the **sign** changes. So turn $AB-BA$ and look.",
            0,
          ],
          ["Turn both parts", "$$(AB-BA)' = (AB)'-(BA)'$$", 4],
          ["Change the order", "$$(AB)' = B'A'$$\n$$(BA)' = A'B'$$", 8],
          [
            "A and B are symmetric",
            "The dashes may go away: $B'A' = BA$ and $A'B' = AB$. So we have\n$$BA-AB$$",
            10,
          ],
          ["Take the minus sign out", "$$BA-AB = -(AB-BA)$$", 12],
          [
            "Say the result",
            "Only the sign has changed. So $AB-BA$ is **skew symmetric**. The example in the picture shows it: 0 on the diagonal and opposite numbers beside it.",
            15,
          ],
        ),
      ),
    ],
    answer: "$(AB-BA)' = -(AB-BA)$, so it is skew symmetric. (Proved)",
  },
  {
    n: 2,
    ask: "Show that the matrix $B'AB$ is symmetric or skew symmetric according as $A$ is symmetric or skew symmetric.",
    topic: "B′AB",
    parts: [
      {
        label: "A symmetric",
        ask: "$A' = A$",
        story: board.misc2.sym,
        ways: [sandwich(1)],
        answer: "$(B'AB)' = B'AB$, so $B'AB$ is symmetric. (Proved)",
      },
      {
        label: "A skew symmetric",
        ask: "$A' = -A$",
        story: board.misc2.skew,
        ways: [sandwich(-1)],
        answer: "$(B'AB)' = -B'AB$, so $B'AB$ is skew symmetric. (Proved)",
      },
    ],
  },
  {
    n: 3,
    ask: x`Find the values of $x$, $y$, $z$ if the matrix $A = \begin{bmatrix}0 & 2y & z\\ x & y & -z\\ x & -y & z\end{bmatrix}$ satisfy the equation $A'A = I$.`,
    topic: "A′A = I",
    story: board.misc3,
    ways: [
      solve(
        "Multiply and compare",
        "Calculate $A'A$. Its diagonal must be $1, 1, 1$.",
        [
          [
            "Multiply",
            x`$$A' = \begin{bmatrix}0 & x & x\\ 2y & y & -y\\ z & -z & z\end{bmatrix}$$
$$A'A = \begin{bmatrix}2x^2 & 0 & 0\\ 0 & 6y^2 & 0\\ 0 & 0 & 3z^2\end{bmatrix}$$`,
            9,
          ],
          ["Compare with I", x`$$2x^2 = 1,\quad 6y^2 = 1,\quad 3z^2 = 1$$`, 11],
          [
            "Solve",
            x`$$x = \pm\frac{1}{\sqrt2},\quad y = \pm\frac{1}{\sqrt6},\quad z = \pm\frac{1}{\sqrt3}$$`,
            12,
          ],
        ],
        detail(
          [
            ["A'A = I", "The equation of the question."],
            [
              x`t^2 = c\ \Rightarrow\ t = \pm\sqrt c`,
              "A square equation has two answers.",
            ],
          ],
          [
            DASH,
            ["x, y, z", "the numbers that we look for"],
            ["I", "identity matrix"],
          ],
          [
            "Turn A",
            x`Rows become columns.
$$A' = \begin{bmatrix}0 & x & x\\ 2y & y & -y\\ z & -z & z\end{bmatrix}$$`,
            0,
          ],
          [
            "Diagonal of the product",
            x`$$0+x^2+x^2 = 2x^2$$
$$4y^2+y^2+y^2 = 6y^2$$
$$z^2+z^2+z^2 = 3z^2$$`,
            9,
          ],
          [
            "Other places",
            x`They are all 0. For example row 1 times column 2:
$$0+xy-xy = 0$$`,
            8,
          ],
          [
            "Compare with I",
            x`On the diagonal of $I$ stands 1.
$$2x^2 = 1,\quad 6y^2 = 1,\quad 3z^2 = 1$$`,
            10,
          ],
          [
            "Find x",
            x`$$x^2 = \frac12$$
$$x = \pm\frac{1}{\sqrt2}$$`,
            10,
          ],
          [
            "Find y and z",
            x`$$y^2 = \frac16,\quad y = \pm\frac{1}{\sqrt6}$$
$$z^2 = \frac13,\quad z = \pm\frac{1}{\sqrt3}$$
Do not forget the minus sign. Both signs are possible.`,
            12,
          ],
        ),
      ),
    ],
    answer: x`$x = \pm\dfrac{1}{\sqrt2},\ y = \pm\dfrac{1}{\sqrt6},\ z = \pm\dfrac{1}{\sqrt3}$`,
  },
  {
    n: 4,
    ask: x`For what values of $x$: $\begin{bmatrix}1 & 2 & 1\end{bmatrix}$ $\begin{bmatrix}1 & 2 & 0\\ 2 & 0 & 1\\ 1 & 0 & 2\end{bmatrix}$ $\begin{bmatrix}0\\ 2\\ x\end{bmatrix} = O$?`,
    topic: "Three matrices",
    story: board.misc4,
    ways: [
      solve(
        "From the left to the right",
        "Multiply the first two matrices. Then multiply by the column.",
        [
          [
            "First product",
            `${productRow(
              [[1, 2, 1]],
              [
                [1, 2, 0],
                [2, 0, 1],
                [1, 0, 2],
              ],
              0,
            )}\n$$\\begin{bmatrix}6 & 2 & 4\\end{bmatrix}$$`,
            3,
          ],
          ["Second product", x`$$6\times 0+2\times 2+4x = 4+4x$$`, 4],
          ["Solve", x`$$4+4x = 0\ \Rightarrow\ x = -1$$`, 4],
        ],
        detail(
          [
            [
              x`(1\times 3)(3\times 3)(3\times 1)\to 1\times 1`,
              "The result is one single number.",
            ],
          ],
          [
            ["x", "the number that we look for"],
            ["O", "zero matrix: here it has only one entry, 0"],
          ],
          [
            "The plan",
            "Three matrices stand in a row. Multiply two of them, then the result with the third one.",
            0,
          ],
          [
            "Row times matrix",
            productRow(
              [[1, 2, 1]],
              [
                [1, 2, 0],
                [2, 0, 1],
                [1, 0, 2],
              ],
              0,
            ),
            3,
          ],
          ["New row", x`$$\begin{bmatrix}6 & 2 & 4\end{bmatrix}$$`, 3],
          ["Row times column", x`$$6\times 0+2\times 2+4x = 4+4x$$`, 4],
          [
            "Set it equal to 0",
            x`$$4+4x = 0$$
$$4x = -4$$
$$x = -1$$`,
            4,
          ],
        ),
      ),
    ],
    answer: "$x = -1$",
  },
  {
    n: 5,
    ask: x`If $A = ${mat(M5)}$, show that $A^2-5A+7I = 0$.`,
    topic: "Matrix polynomial",
    story: board.misc5,
    ways: [
      (() => {
        const square = productLines(M5, M5, ["A", "A", "A^2"]);
        const end = sumLines(
          [
            [1, S5],
            [-5, M5],
            [7, unit(2)],
          ],
          "A^2-5A+7I",
          4,
        );
        return solve(
          "Square first, then add",
          "Calculate $A^2$. Then put the three matrices together.",
          [
            ["Calculate A²", `${square.short[1][1]}\n$$A^2 = ${mat(S5)}$$`, 4],
            ["Put everything together", end.short[0][1], 7.9],
            ["Result", "All four places are 0. (Proved)", 8],
          ],
          detail(
            [
              ["A^2 = A\\cdot A", "Row times column."],
              ["I", "Identity matrix."],
            ],
            [
              ["5A", "every entry times 5"],
              ["7I", "7 on the diagonal, 0 elsewhere"],
            ],
            [
              "The plan",
              "First $A^2$. Then $5A$ and $7I$. Then add place by place. We want 0 everywhere.",
              0,
            ],
            ...square.long.slice(1),
            ...end.long.slice(1),
          ),
        );
      })(),
    ],
    answer: "$A^2-5A+7I = 0$ (Proved)",
  },
  {
    n: 6,
    ask: x`Find $x$, if $\begin{bmatrix}x & -5 & -1\end{bmatrix}$ $${mat(Q16)}$ $\begin{bmatrix}x\\ 4\\ 1\end{bmatrix} = O$`,
    topic: "Three matrices",
    story: board.misc6,
    ways: [
      solve(
        "From the left to the right",
        "Multiply the first two matrices. Then multiply by the column.",
        [
          [
            "First product",
            x`$$\begin{bmatrix}x-2 & -10 & 2x-8\end{bmatrix}$$`,
            3,
          ],
          [
            "Second product",
            x`$$(x-2)x-10\times 4+(2x-8)\times 1$$
$$= x^2-2x-40+2x-8 = x^2-48$$`,
            4,
          ],
          [
            "Solve",
            x`$$x^2 = 48\ \Rightarrow\ x = \pm\sqrt{48} = \pm 4\sqrt3$$`,
            4,
          ],
        ],
        detail(
          [
            [
              x`\sqrt{48} = \sqrt{16\times 3} = 4\sqrt3`,
              "Take the largest square out of the root.",
            ],
          ],
          [
            ["x", "the number that we look for"],
            ["O", "zero matrix with one entry"],
          ],
          [
            "First entry of the new row",
            x`Row times column 1:
$$x\cdot 1+(-5)\cdot 0+(-1)\cdot 2 = x-2$$`,
            1,
          ],
          [
            "Second and third entry",
            x`$$x\cdot 0+(-5)\cdot 2+(-1)\cdot 0 = -10$$
$$x\cdot 2+(-5)\cdot 1+(-1)\cdot 3 = 2x-8$$`,
            3,
          ],
          [
            "New row times column",
            x`$$(x-2)\cdot x+(-10)\cdot 4+(2x-8)\cdot 1$$`,
            4,
          ],
          [
            "Make it short",
            x`$$x^2-2x-40+2x-8$$
$-2x$ and $+2x$ cancel.
$$= x^2-48$$`,
            4,
          ],
          [
            "Set it equal to 0",
            x`$$x^2 = 48$$
$$x = \pm\sqrt{48}$$
$$\sqrt{48} = 4\sqrt3$$
So $x = 4\sqrt3$ or $x = -4\sqrt3$.`,
            4,
          ],
        ),
      ),
    ],
    answer: x`$x = \pm 4\sqrt3$`,
  },
  {
    n: 7,
    ask: x`A manufacturer produces three products $x$, $y$, $z$ which he sells in two markets. Annual sales are indicated below:

| Market | $x$ | $y$ | $z$ |
|---|---|---|---|
| I | 10,000 | 2,000 | 18,000 |
| II | 6,000 | 20,000 | 8,000 |`,
    topic: "Two markets",
    parts: [
      {
        label: "(a)",
        ask: "If unit sale prices of $x$, $y$ and $z$ are ₹ 2.50, ₹ 1.50 and ₹ 1.00, respectively, find the total revenue in each market with the help of matrix algebra.",
        story: board.misc7.a,
        ways: [
          solve(
            "Sales times prices",
            "Each market is a row. The prices are a column.",
            [
              [
                "Write the product",
                x`$$\begin{bmatrix}10000 & 2000 & 18000\\ 6000 & 20000 & 8000\end{bmatrix}\begin{bmatrix}2.5\\ 1.5\\ 1\end{bmatrix}$$`,
                0,
              ],
              ["Market I", x`$$25000+3000+18000 = 46000$$`, 1],
              ["Market II", x`$$15000+30000+8000 = 53000$$`, 2],
            ],
            detail(
              [
                [
                  x`\text{revenue} = \text{number}\times\text{price}`,
                  "Revenue is the money that comes in.",
                ],
              ],
              [["x, y, z", "the three products"]],
              [
                "The idea",
                "Number times price for each product, and then the sum. This is exactly **row times column**.",
                0,
              ],
              [
                "Market I, each product",
                x`$$10000\times 2.5 = 25000$$
$$2000\times 1.5 = 3000$$
$$18000\times 1 = 18000$$`,
                0.6,
              ],
              ["Market I, sum", x`$$25000+3000+18000 = 46000$$`, 1],
              [
                "Market II, each product",
                x`$$6000\times 2.5 = 15000$$
$$20000\times 1.5 = 30000$$
$$8000\times 1 = 8000$$`,
                1.6,
              ],
              ["Market II, sum", x`$$15000+30000+8000 = 53000$$`, 2],
            ),
          ),
        ],
        answer: `Market I: ₹ ${Number(money(IN)[0]).toLocaleString("en-IN")}, market II: ₹ ${Number(money(IN)[1]).toLocaleString("en-IN")}`,
      },
      {
        label: "(b)",
        ask: "If the unit costs of the above three commodities are ₹ 2.00, ₹ 1.00 and 50 paise respectively, find the gross profit.",
        story: board.misc7.b,
        ways: [
          solve(
            "Revenue minus cost",
            "Calculate the costs in the same way. Then subtract.",
            [
              [
                "Costs",
                x`$$\begin{bmatrix}10000 & 2000 & 18000\\ 6000 & 20000 & 8000\end{bmatrix}\begin{bmatrix}2\\ 1\\ 0.5\end{bmatrix}$$
$$= \begin{bmatrix}31000\\ 36000\end{bmatrix}$$`,
                2,
              ],
              [
                "Profit",
                x`$$46000-31000 = 15000$$
$$53000-36000 = 17000$$`,
                4,
              ],
            ],
            detail(
              [
                [
                  x`\text{profit} = \text{revenue}-\text{cost}`,
                  "What remains after paying the costs.",
                ],
              ],
              [["50\\text{ paise}", "half a rupee: 0.5"]],
              [
                "Costs in market I",
                x`$$10000\times 2+2000\times 1+18000\times 0.5$$
$$= 20000+2000+9000 = 31000$$`,
                1,
              ],
              [
                "Costs in market II",
                x`$$6000\times 2+20000\times 1+8000\times 0.5$$
$$= 12000+20000+4000 = 36000$$`,
                2,
              ],
              [
                "Take the revenue from part (a)",
                "Market I: 46000. Market II: 53000.",
                2,
              ],
              [
                "Subtract",
                x`$$46000-31000 = 15000$$
$$53000-36000 = 17000$$`,
                4,
              ],
            ),
          ),
        ],
        answer: `Market I: ₹ ${(Number(money(IN)[0]) - Number(money(OUT)[0])).toLocaleString("en-IN")}, market II: ₹ ${(Number(money(IN)[1]) - Number(money(OUT)[1])).toLocaleString("en-IN")}`,
      },
    ],
  },
  {
    n: 8,
    ask: x`Find the matrix $X$ so that $X\begin{bmatrix}1 & 2 & 3\\ 4 & 5 & 6\end{bmatrix} = \begin{bmatrix}-7 & -8 & -9\\ 2 & 4 & 6\end{bmatrix}$`,
    topic: "Unknown matrix",
    story: board.misc8,
    ways: [
      equalWay(
        [
          [
            "Order of X",
            x`$X\cdot(2\times 3) = 2\times 3$, so $X$ is $2\times 2$. Let $X = \begin{bmatrix}a & b\\ c & d\end{bmatrix}$.`,
            x`$X$ times a $2\times 3$ matrix gives a $2\times 3$ matrix. So $X$ has 2 rows and 2 columns. Call its entries $a, b, c, d$.`,
            0,
          ],
          [
            "First row",
            x`$$a+4b = -7,\quad 2a+5b = -8$$
$$b = -2,\quad a = 1$$`,
            x`Row 1 of $X$ times the columns gives the first row on the right.
$$a+4b = -7$$
$$2a+5b = -8$$
Take the first equation times 2: $2a+8b = -14$. Subtract the second one.
$$3b = -6$$
$$b = -2$$
$$a = -7+8 = 1$$`,
            8,
          ],
          [
            "Second row",
            x`$$c+4d = 2,\quad 2c+5d = 4$$
$$d = 0,\quad c = 2$$`,
            x`$$c+4d = 2$$
$$2c+5d = 4$$
First equation times 2: $2c+8d = 4$. Subtract the second one.
$$3d = 0$$
$$d = 0$$
$$c = 2$$`,
            10,
          ],
        ],
        [["a, b, c, d", "the entries of $X$"]],
        `$$X = ${mat([
          [1, -2],
          [2, 0],
        ])}$$\nThe third column is right too: $3-12 = -9$ and $6+0 = 6$.`,
        "Give the unknown entries names. Multiply. Then compare with the right side.",
      ),
    ],
    answer: `$X = ${mat([
      [1, -2],
      [2, 0],
    ])}$`,
  },
  {
    n: 9,
    ask: x`If $A = \begin{bmatrix}\alpha & \beta\\ \gamma & -\alpha\end{bmatrix}$ is such that $A^2 = I$, then`,
    options: [
      x`$1+\alpha^2+\beta\gamma = 0$`,
      x`$1-\alpha^2+\beta\gamma = 0$`,
      x`$1-\alpha^2-\beta\gamma = 0$`,
      x`$1+\alpha^2-\beta\gamma = 0$`,
    ],
    topic: "A² = I",
    story: board.misc9,
    ways: [
      solve(
        "Multiply and compare",
        "Calculate $A^2$ and compare it with $I$.",
        [
          [
            "Square",
            x`$$A^2 = \begin{bmatrix}\alpha^2+\beta\gamma & 0\\ 0 & \alpha^2+\beta\gamma\end{bmatrix}$$`,
            4,
          ],
          [
            "Compare",
            x`$$\alpha^2+\beta\gamma = 1\ \Rightarrow\ 1-\alpha^2-\beta\gamma = 0$$
This is option (C).`,
            5,
          ],
        ],
        detail(
          [["A^2 = A\\cdot A", "Row times column."]],
          [
            [
              x`\alpha,\ \beta,\ \gamma`,
              "Greek letters for numbers: alpha, beta, gamma",
            ],
            ["I", "identity matrix"],
          ],
          [
            "Row 1 times column 1",
            x`$$\alpha\cdot\alpha+\beta\cdot\gamma = \alpha^2+\beta\gamma$$`,
            1,
          ],
          [
            "Row 1 times column 2",
            x`$$\alpha\cdot\beta+\beta\cdot(-\alpha) = 0$$`,
            2,
          ],
          [
            "Row 2",
            x`$$\gamma\cdot\alpha+(-\alpha)\cdot\gamma = 0$$
$$\gamma\cdot\beta+(-\alpha)\cdot(-\alpha) = \beta\gamma+\alpha^2$$`,
            4,
          ],
          [
            "Compare with I",
            x`The diagonal of $I$ is 1.
$$\alpha^2+\beta\gamma = 1$$`,
            5,
          ],
          [
            "Bring everything to one side",
            x`$$1-\alpha^2-\beta\gamma = 0$$
This is option (C). Be careful with the signs: **both** parts get a minus sign.`,
            5,
          ],
        ),
      ),
    ],
    answer: x`(C) $1-\alpha^2-\beta\gamma = 0$`,
  },
  {
    n: 10,
    ask: "If the matrix $A$ is both symmetric and skew symmetric, then",
    options: [
      "$A$ is a diagonal matrix",
      "$A$ is a zero matrix",
      "$A$ is a square matrix",
      "None of these",
    ],
    topic: "Only zero",
    story: school.zeroOnly,
    ways: [
      solve(
        "Put both rules together",
        "$A' = A$ and $A' = -A$ at the same time.",
        [
          ["Two rules", "$A' = A$ and $A' = -A$. So $A = -A$.", 3],
          [
            "Solve",
            "$$2A = O\\ \\Rightarrow\\ A = O$$\nSo $A$ is a zero matrix: option (B).",
            0,
          ],
        ],
        detail(
          [SYM, SKEW],
          [
            DASH,
            ["O", "zero matrix: all entries are 0"],
            ["x", "any entry of the matrix"],
          ],
          [
            "Take one entry",
            "Call it $x$. **Symmetric** says: on the other side of the mirror stands $x$.",
            3,
          ],
          [
            "Second rule",
            "**Skew symmetric** says: on the other side stands $-x$.",
            2,
          ],
          [
            "Both at once",
            "So $x$ and $-x$ must be the same number. Move the slider: the two children meet only at **0**.",
            0,
          ],
          [
            "Say the result",
            "Every entry must be 0. So $A$ is the zero matrix: option (B). (A zero matrix is also square and diagonal, but “zero matrix” is the exact answer.)",
            0,
          ],
        ),
      ),
    ],
    answer: "(B) $A$ is a zero matrix",
  },
  {
    n: 11,
    ask: "If $A$ is square matrix such that $A^2 = A$, then $(I+A)^3-7A$ is equal to",
    options: ["$A$", "$I-A$", "$I$", "$3A$"],
    topic: "A² = A",
    story: board.misc11,
    ways: [
      solve(
        "Open the bracket",
        "Multiply out. Every power of $A$ is $A$ again.",
        [
          [
            "Powers of A",
            "$A^2 = A$, so $A^3 = A^2\\cdot A = A\\cdot A = A$.",
            4,
          ],
          [
            "Open the bracket",
            "$$(I+A)^3 = I+3A+3A^2+A^3$$\n$$= I+3A+3A+A = I+7A$$",
            16,
          ],
          ["Subtract 7A", "$$I+7A-7A = I$$\nThis is option (C).", 20],
        ],
        detail(
          [
            [
              "(p+q)^3 = p^3+3p^2q+3pq^2+q^3",
              "It works here, because $I$ and $A$ may change places.",
            ],
            ["I\\cdot A = A", "The identity matrix changes nothing."],
          ],
          [
            ["I", "identity matrix"],
            ["A", "a matrix with $A^2 = A$"],
          ],
          [
            "The special property",
            "$A$ times $A$ is $A$ again. So all powers are $A$.\n$$A^3 = A^2\\cdot A = A\\cdot A = A$$",
            4,
          ],
          [
            "Look at the example",
            "The picture takes $A = \\begin{bmatrix}2 & -2\\\\ 1 & -1\\end{bmatrix}$. Check: its square is the same matrix.",
            4,
          ],
          ["Open the bracket", "$$(I+A)^3 = I+3A+3A^2+A^3$$", 8],
          ["Use A² = A and A³ = A", "$$I+3A+3A+A = I+7A$$", 16],
          [
            "Subtract",
            "$$I+7A-7A = I$$\nSo option (C) is right. In the example the last matrix is really $I$.",
            20,
          ],
        ),
      ),
    ],
    answer: "(C) $I$",
  },
];
