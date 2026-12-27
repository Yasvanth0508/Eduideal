import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
} from "../shared/exercises";
import * as board from "./2d-frames/boards";
import * as school from "./2d-frames/school";
import { equalWay, type Pair } from "./ways";

const x = String.raw;
const ORDER: Pair = [
  x`m\times n`,
  "Order of a matrix: m rows and n columns. Say: m by n.",
];
const COUNT: Pair = [
  x`\text{number of entries} = m\cdot n`,
  "Rows times columns.",
];
const MN: Pair[] = [
  ["m", "number of rows (they lie flat)"],
  ["n", "number of columns (they stand upright)"],
];

/** All orders for a number of entries. */
function orders(all: number, prime: number, at: [number, number]): Way {
  const pairs = (n: number) => {
    const found: string[] = [];
    for (let m = 1; m <= n; m++)
      if (n % m === 0) found.push(x`${m}\times ${n / m}`);
    return found;
  };
  const lines = (n: number) =>
    pairs(n)
      .map((p) => `$${p}$`)
      .join(", ");
  return solve(
    "Factor pairs",
    "Rows times columns is the number of entries. So look for all pairs of factors.",
    [
      [
        `${all} entries`,
        x`$m\cdot n = ${all}$. All pairs of factors:
${lines(all)}.`,
        at[0],
      ],
      [
        `${prime} entries`,
        x`${prime} is a prime number. So only ${lines(prime)}.`,
        at[1],
      ],
    ],
    detail(
      [COUNT],
      MN,
      [
        "The idea",
        `Take ${all} chairs and put them into full rows. Each way to do this is one possible order.`,
        1,
      ],
      [
        "Begin with one row",
        x`One row with ${all} chairs is $1\times ${all}$. Then try 2 rows, 3 rows and so on. The rows must be **full**.`,
        1,
      ],
      [
        "Which numbers divide?",
        pairs(all)
          .slice(0, pairs(all).length / 2)
          .map((p) => `$$${p} = ${all}$$`)
          .join("\n"),
        at[0] / 2,
      ],
      [
        "Turn the pairs around",
        x`Every pair may also be turned: many rows with few chairs. Together: ${lines(all)}. These are ${pairs(all).length} orders.`,
        at[0],
      ],
      [
        `Now ${prime} chairs`,
        x`${prime} is a **prime number**. Only 1 and ${prime} divide it. So there is one long row or one long column: ${lines(prime)}.`,
        at[1],
      ],
    ),
  );
}

/** Construct a matrix from a rule. */
function fill(
  rule: string,
  lines: string[][],
  result: string,
  words: string,
): Way {
  const wide = lines[0].length;
  const all = lines.length * wide;
  return solve(
    "Put in i and j",
    "$i$ is the number of the row, $j$ is the number of the column. Put both into the rule.",
    [
      [
        "Calculate the entries",
        lines
          .flat()
          .map((line) => `$$${line}$$`)
          .join("\n"),
        all - 0.1,
      ],
      ["Write the matrix", `$$A = ${result}$$`, all],
    ],
    detail(
      [[`a_{ij} = ${rule}`, "The rule of this question."]],
      [
        ["a_{ij}", "entry in row $i$ and column $j$"],
        ["i", "row number"],
        ["j", "column number"],
      ],
      [
        "The idea",
        `The rule tells what stands at every place. $a_{12}$ means: row 1, column 2. So put $i = 1$ and $j = 2$. ${words}`,
        0,
      ],
      ...lines.map((row, i): Line => [
        `Row ${i + 1}: put i = ${i + 1}`,
        row.map((line) => `$$${line}$$`).join("\n"),
        (i + 1) * wide,
      ]),
      [
        "Write the matrix",
        x`Put every number at its place.
$$A = ${result}$$`,
        all,
      ],
    ),
  );
}
const grid = (
  rows: number,
  cols: number,
  line: (i: number, j: number) => string,
) =>
  Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => line(i + 1, j + 1)),
  );
const half = (n: number) => (n % 2 ? x`\frac{${n}}{2}` : String(n / 2));

export const questions31: Question[] = [
  {
    n: 1,
    ask: x`In the matrix $A = \begin{bmatrix}2 & 5 & 19 & -7\\ 35 & -2 & \frac52 & 12\\ \sqrt3 & 1 & -5 & 17\end{bmatrix}$, write: (i) The order of the matrix, (ii) The number of elements, (iii) Write the elements $a_{13}, a_{21}, a_{33}, a_{24}, a_{23}$.`,
    topic: "Find the seat",
    story: school.seats,
    ways: [
      solve(
        "Count and point",
        "Count rows first, then columns. In $a_{ij}$ the first number is the row.",
        [
          ["Order", x`3 rows and 4 columns: the order is $3\times 4$.`, 2],
          ["Number of elements", x`$$3\times 4 = 12$$`, 2],
          [
            "The five elements",
            x`$a_{13} = 19$, $a_{21} = 35$, $a_{33} = -5$, $a_{24} = 12$, $a_{23} = \dfrac52$`,
            7,
          ],
        ],
        detail(
          [
            ORDER,
            COUNT,
            [
              "a_{ij}",
              "Element in row i and column j. First the row, then the column.",
            ],
          ],
          [...MN, ["a_{13}", "say: a one three, not a thirteen"]],
          [
            "The idea",
            "Think of children in a class. A **row** goes from left to right. A **column** goes from the front to the back.",
            0,
          ],
          ["Count the rows", "There are 3 rows. So $m = 3$.", 1],
          [
            "Count the columns",
            x`There are 4 columns. So $n = 4$. The order is $3\times 4$.`,
            2,
          ],
          [
            "How many elements?",
            x`3 rows with 4 numbers each.
$$3\times 4 = 12$$`,
            2,
          ],
          [
            "Find a₁₃",
            "Go down to row **1**, then right to column **3**. There stands 19.",
            3,
          ],
          [
            "Find the others",
            x`$a_{21}$: row 2, column 1: 35.
$a_{33}$: row 3, column 3: $-5$.
$a_{24}$: row 2, column 4: 12.
$a_{23}$: row 2, column 3: $\dfrac52$.`,
            7,
          ],
        ),
      ),
    ],
    answer: x`(i) $3\times 4$ (ii) 12 (iii) $19,\ 35,\ -5,\ 12,\ \dfrac52$`,
  },
  {
    n: 2,
    ask: "If a matrix has 24 elements, what are the possible orders it can have? What, if it has 13 elements?",
    topic: "24 and 13 chairs",
    story: school.chairs24,
    ways: [orders(24, 13, [8, 9])],
    answer: x`24 elements: $1\times 24$, $2\times 12$, $3\times 8$, $4\times 6$, $6\times 4$, $8\times 3$, $12\times 2$, $24\times 1$. 13 elements: $1\times 13$, $13\times 1$.`,
  },
  {
    n: 3,
    ask: "If a matrix has 18 elements, what are the possible orders it can have? What, if it has 5 elements?",
    topic: "18 and 5 chairs",
    story: school.chairs18,
    ways: [orders(18, 5, [6, 7])],
    answer: x`18 elements: $1\times 18$, $2\times 9$, $3\times 6$, $6\times 3$, $9\times 2$, $18\times 1$. 5 elements: $1\times 5$, $5\times 1$.`,
  },
  {
    n: 4,
    ask: x`Construct a $2\times 2$ matrix, $A = [a_{ij}]$, whose elements are given by:`,
    topic: "Fill by a rule",
    parts: [
      {
        label: "(i)",
        ask: x`$a_{ij} = \dfrac{(i+j)^2}{2}$`,
        story: board.makeI,
        ways: [
          fill(
            x`\frac{(i+j)^2}{2}`,
            grid(
              2,
              2,
              (i, j) =>
                x`a_{${i}${j}} = \frac{(${i}+${j})^2}{2} = ${half((i + j) ** 2)}`,
            ),
            x`\begin{bmatrix}2 & \frac92\\[5pt] \frac92 & 8\end{bmatrix}`,
            "First add, then square, then halve.",
          ),
        ],
        answer: x`$A = \begin{bmatrix}2 & \frac92\\[5pt] \frac92 & 8\end{bmatrix}$`,
      },
      {
        label: "(ii)",
        ask: x`$a_{ij} = \dfrac ij$`,
        story: board.makeII,
        ways: [
          fill(
            x`\frac ij`,
            [
              [x`a_{11} = \frac11 = 1`, x`a_{12} = \frac12`],
              [x`a_{21} = \frac21 = 2`, x`a_{22} = \frac22 = 1`],
            ],
            x`\begin{bmatrix}1 & \frac12\\[5pt] 2 & 1\end{bmatrix}`,
            "Row number divided by column number.",
          ),
        ],
        answer: x`$A = \begin{bmatrix}1 & \frac12\\[5pt] 2 & 1\end{bmatrix}$`,
      },
      {
        label: "(iii)",
        ask: x`$a_{ij} = \dfrac{(i+2j)^2}{2}$`,
        story: board.makeIII,
        ways: [
          fill(
            x`\frac{(i+2j)^2}{2}`,
            grid(
              2,
              2,
              (i, j) =>
                x`a_{${i}${j}} = \frac{(${i}+${2 * j})^2}{2} = ${half((i + 2 * j) ** 2)}`,
            ),
            x`\begin{bmatrix}\frac92 & \frac{25}{2}\\[5pt] 8 & 18\end{bmatrix}`,
            "First double $j$, then add, then square, then halve.",
          ),
        ],
        answer: x`$A = \begin{bmatrix}\frac92 & \frac{25}{2}\\[5pt] 8 & 18\end{bmatrix}$`,
      },
    ],
  },
  {
    n: 5,
    ask: x`Construct a $3\times 4$ matrix, whose elements are given by:`,
    topic: "Fill by a rule",
    parts: [
      {
        label: "(i)",
        ask: x`$a_{ij} = \dfrac12|-3i+j|$`,
        story: board.make5I,
        ways: [
          fill(
            x`\frac12|-3i+j|`,
            grid(
              3,
              4,
              (i, j) =>
                x`a_{${i}${j}} = \frac12|-${3 * i}+${j}| = ${half(Math.abs(j - 3 * i))}`,
            ),
            x`\begin{bmatrix}1 & \frac12 & 0 & \frac12\\[5pt] \frac52 & 2 & \frac32 & 1\\[5pt] 4 & \frac72 & 3 & \frac52\end{bmatrix}`,
            "The lines $|\\ |$ take a minus sign away.",
          ),
        ],
        answer: x`$A = \begin{bmatrix}1 & \frac12 & 0 & \frac12\\[5pt] \frac52 & 2 & \frac32 & 1\\[5pt] 4 & \frac72 & 3 & \frac52\end{bmatrix}$`,
      },
      {
        label: "(ii)",
        ask: x`$a_{ij} = 2i-j$`,
        story: board.make5II,
        ways: [
          fill(
            "2i-j",
            grid(
              3,
              4,
              (i, j) => x`a_{${i}${j}} = 2\times ${i}-${j} = ${2 * i - j}`,
            ),
            x`\begin{bmatrix}1 & 0 & -1 & -2\\ 3 & 2 & 1 & 0\\ 5 & 4 & 3 & 2\end{bmatrix}`,
            "Two times the row number minus the column number.",
          ),
        ],
        answer: x`$A = \begin{bmatrix}1 & 0 & -1 & -2\\ 3 & 2 & 1 & 0\\ 5 & 4 & 3 & 2\end{bmatrix}$`,
      },
    ],
  },
  {
    n: 6,
    ask: "Find the values of $x$, $y$ and $z$ from the following equations:",
    topic: "Equal matrices",
    parts: [
      {
        label: "(i)",
        ask: x`$\begin{bmatrix}4 & 3\\ x & 5\end{bmatrix} = \begin{bmatrix}y & z\\ 1 & 5\end{bmatrix}$`,
        story: board.equal6I,
        ways: [
          equalWay(
            [
              [
                "First row",
                "$y = 4$ and $z = 3$.",
                "Row 1, column 1: on the left stands 4, on the right $y$. So $y = 4$. Row 1, column 2: 3 and $z$. So $z = 3$.",
                2,
              ],
              [
                "Second row",
                "$x = 1$, and $5 = 5$ is true.",
                "Row 2, column 1: $x$ and 1. So $x = 1$. The last place has 5 on both sides. This is fine.",
                3,
              ],
            ],
            [["x, y, z", "the numbers that we look for"]],
            "Put the numbers in: both matrices are $\\begin{bmatrix}4 & 3\\\\ 1 & 5\\end{bmatrix}$.",
          ),
        ],
        answer: "$x = 1,\\ y = 4,\\ z = 3$",
      },
      {
        label: "(ii)",
        ask: x`$\begin{bmatrix}x+y & 2\\ 5+z & xy\end{bmatrix} = \begin{bmatrix}6 & 2\\ 5 & 8\end{bmatrix}$`,
        story: board.equal6II,
        ways: [
          equalWay(
            [
              [
                "Find z",
                "$5+z = 5$, so $z = 0$.",
                "Row 2, column 1 has only one letter. Begin there.\n$$5+z = 5$$\n$$z = 0$$",
                1,
              ],
              [
                "Two equations for x and y",
                x`$x+y = 6$ and $xy = 8$. So
$$x(6-x) = 8$$
$$x^2-6x+8 = 0$$`,
                x`The sum of the two numbers is 6, and their product is 8. From $x+y = 6$ we get $y = 6-x$. Put this into $xy = 8$.
$$x(6-x) = 8$$
$$x^2-6x+8 = 0$$`,
                2,
              ],
              [
                "Solve",
                x`$$(x-2)(x-4) = 0$$
$x = 4,\ y = 2$ or $x = 2,\ y = 4$.`,
                x`Look for two numbers with the product 8 and the sum 6: they are 2 and 4.
$$2+4 = 6$$
$$2\times 4 = 8$$
So $x = 4$ and $y = 2$, or $x = 2$ and $y = 4$. Both answers are right.`,
                3,
              ],
            ],
            [["x, y, z", "the numbers that we look for"]],
            "Both pairs give the sum 6 and the product 8.",
          ),
        ],
        answer: "$x = 4,\\ y = 2,\\ z = 0$ or $x = 2,\\ y = 4,\\ z = 0$",
      },
      {
        label: "(iii)",
        ask: x`$\begin{bmatrix}x+y+z\\ x+z\\ y+z\end{bmatrix} = \begin{bmatrix}9\\ 5\\ 7\end{bmatrix}$`,
        story: board.equal6III,
        ways: [
          equalWay(
            [
              [
                "Find y",
                x`$(x+y+z)-(x+z) = 9-5$, so $y = 4$.`,
                x`The first sum has all three letters. The second one has no $y$. So the difference is $y$.
$$9-5 = 4$$
$$y = 4$$`,
                2,
              ],
              [
                "Find x",
                x`$(x+y+z)-(y+z) = 9-7$, so $x = 2$.`,
                x`The third sum has no $x$. So the difference is $x$.
$$9-7 = 2$$
$$x = 2$$`,
                3,
              ],
              [
                "Find z",
                x`$2+4+z = 9$, so $z = 3$.`,
                x`Put $x$ and $y$ into the first sum.
$$2+4 = 6$$
$$9-6 = 3$$
$$z = 3$$`,
                4,
              ],
            ],
            [["x, y, z", "the numbers that we look for"]],
            "$2+4+3 = 9$, $2+3 = 5$ and $4+3 = 7$. All three are right.",
          ),
        ],
        answer: "$x = 2,\\ y = 4,\\ z = 3$",
      },
    ],
  },
  {
    n: 7,
    ask: x`Find the value of $a$, $b$, $c$ and $d$ from the equation: $\begin{bmatrix}a-b & 2a+c\\ 2a-b & 3c+d\end{bmatrix} = \begin{bmatrix}-1 & 5\\ 0 & 13\end{bmatrix}$`,
    topic: "Equal matrices",
    story: board.equal7,
    ways: [
      equalWay(
        [
          [
            "Find a and b",
            x`$2a-b = 0$, so $b = 2a$. Then $a-2a = -1$, so $a = 1$ and $b = 2$.`,
            x`Two places have only $a$ and $b$. From row 2, column 1:
$$2a-b = 0$$
$$b = 2a$$
Put this into row 1, column 1.
$$a-2a = -1$$
$$-a = -1$$
So $a = 1$, and $b$ is two times 1, that is 2.`,
            2,
          ],
          [
            "Find c",
            x`$$2\times 1+c = 5\ \Rightarrow\ c = 3$$`,
            x`Row 1, column 2: $2a+c = 5$. We know $a = 1$.
$$2+c = 5$$
$$c = 3$$`,
            3,
          ],
          [
            "Find d",
            x`$$3\times 3+d = 13\ \Rightarrow\ d = 4$$`,
            x`Row 2, column 2: $3c+d = 13$. We know $c = 3$.
$$9+d = 13$$
$$d = 4$$`,
            4,
          ],
        ],
        [["a, b, c, d", "the numbers that we look for"]],
        "$1-2 = -1$, $2\\times 1+3 = 5$, $2\\times 1-2 = 0$ and $3\\times 3+4 = 13$. All four places are right.",
      ),
    ],
    answer: "$a = 1,\\ b = 2,\\ c = 3,\\ d = 4$",
  },
  {
    n: 8,
    ask: x`$A = [a_{ij}]_{m\times n}$ is a square matrix, if`,
    options: ["$m < n$", "$m > n$", "$m = n$", "None of these"],
    topic: "Square matrix",
    story: school.photo,
    ways: [
      solve(
        "Look at the shape",
        "A square has equal sides.",
        [
          [
            "Rows and columns",
            x`$m$ is the number of rows, $n$ the number of columns.`,
            2,
          ],
          [
            "Square",
            x`Square means: as many rows as columns, $m = n$. This is option (C).`,
            4,
          ],
        ],
        detail(
          [ORDER],
          MN,
          [
            "Think of a school photo",
            "The children stand in $m$ rows. In each row there are $n$ children.",
            2,
          ],
          [
            "Not square",
            "With 4 rows and 2 children in each row the photo is high and narrow. With 6 children in each row it is wide.",
            6,
          ],
          [
            "Square",
            "With 4 rows and 4 children in each row it is a square. So $m$ and $n$ must be equal: option (C).",
            4,
          ],
        ),
      ),
    ],
    answer: "(C) $m = n$",
  },
  {
    n: 9,
    ask: x`Which of the given values of $x$ and $y$ make the following pair of matrices equal $\begin{bmatrix}3x+7 & 5\\ y+1 & 2-3x\end{bmatrix}$, $\begin{bmatrix}0 & y-2\\ 8 & 4\end{bmatrix}$`,
    options: [
      x`$x = \dfrac{-1}{3},\ y = 7$`,
      "Not possible to find",
      x`$y = 7,\ x = \dfrac{-2}{3}$`,
      x`$x = \dfrac{-1}{3},\ y = \dfrac{-2}{3}$`,
    ],
    topic: "No solution",
    story: board.equal9,
    ways: [
      equalWay(
        [
          [
            "Two places for x",
            x`$3x+7 = 0$ gives $x = -\dfrac73$. But $2-3x = 4$ gives $x = -\dfrac23$.`,
            x`Row 1, column 1:
$$3x+7 = 0$$
$$x = -\frac73$$
Row 2, column 2:
$$2-3x = 4$$
$$x = -\frac23$$`,
            2,
          ],
          [
            "Compare",
            "$x$ cannot have two different values. So the matrices are never equal: option (B).",
            "$-\\dfrac73$ and $-\\dfrac23$ are different numbers. But $x$ is **one** number. It cannot be both at the same time. So no $x$ makes the matrices equal.",
            4,
          ],
        ],
        [["x, y", "the unknown numbers"]],
        "For $y$ both places give 7. That is fine, but $x$ does not work. Look at **all** places before you choose. The answer is (B).",
      ),
    ],
    answer: "(B) Not possible to find",
  },
  {
    n: 10,
    ask: x`The number of all possible matrices of order $3\times 3$ with each entry 0 or 1 is:`,
    options: ["27", "18", "81", "512"],
    topic: "Nine lamps",
    story: school.lamps,
    ways: [
      solve(
        "Count the choices",
        "Each of the 9 places has 2 choices.",
        [
          [
            "Places and choices",
            x`A $3\times 3$ matrix has $3\times 3 = 9$ places. Each place is 0 or 1: 2 choices.`,
            1,
          ],
          [
            "Multiply",
            x`$$2\times 2\times\dots\times 2 = 2^9 = 512$$
This is option (D).`,
            9,
          ],
        ],
        detail(
          [
            [
              x`\text{number of ways} = 2^9`,
              "Two choices, nine times one after the other.",
            ],
          ],
          [
            ["2", "choices for each place: 0 or 1"],
            ["9", "number of places"],
          ],
          [
            "Think of lamps",
            "Every place is a lamp. 1 means on, 0 means off. How many different pictures can nine lamps make?",
            0,
          ],
          ["One lamp", "One lamp has 2 pictures: on or off.", 1],
          [
            "Two lamps",
            x`For each picture of the first lamp the second one can be on or off.
$$2\times 2 = 4$$`,
            2,
          ],
          [
            "Three lamps",
            x`Again two times as many.
$$2\times 2\times 2 = 8$$
This is the first row of the matrix.`,
            3,
          ],
          [
            "All nine lamps",
            x`Three rows: multiply three times.
$$8\times 8\times 8 = 512$$
So there are 512 matrices: option (D). Do not take $9\times 2 = 18$. We **multiply** the choices, we do not add them.`,
            9,
          ],
        ),
      ),
    ],
    answer: "(D) 512",
  },
];
