import { detail, solve, type Line, type Question } from "../shared/exercises";
import type { Matrix } from "../shared/matrix";
import { determinant, tex, without } from "../shared/matrix";
import * as board from "./2d-frames/boards";
import * as town from "./2d-frames/town";
import * as data from "./data";
import {
  bars,
  COF,
  COFACTOR,
  cofactorMatrix,
  crossTex,
  CROSS,
  detWay,
  EXPAND,
  MINOR,
  type Pair,
} from "./ways";

const x = String.raw;
const TWO: Pair = [
  x`M_{ij} = \text{the number that is left}`,
  "In a 2 × 2 determinant only one number stays uncovered.",
];
const LETTERS: Pair[] = [MINOR, COF];
const minorsOf = (m: Matrix): Matrix =>
  m.map((row, i) => row.map((_, j) => determinant(without(m, i, j))));
const at = (i: number, j: number) => `${i + 1}${j + 1}`;
const signed = (i: number, j: number, value: string) => {
  if ((i + j) % 2 === 0 || value === "0") return value;
  return value.startsWith("-") ? value.slice(1) : `-${value}`;
};

/** Minors and cofactors of a 2 × 2 determinant. */
const smallWay = (m: string[][]) => {
  const rest = [
    [m[1][1], m[1][0]],
    [m[0][1], m[0][0]],
  ];
  const all = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ];
  return solve(
    "Cover row and column",
    "One number is left: this is the minor. Then give it the sign of its place.",
    [
      [
        "Minors",
        all.map(([i, j]) => `$$M_{${at(i, j)}} = ${rest[i][j]}$$`).join("\n"),
        3.9,
      ],
      [
        "Cofactors",
        `The signs are $\\begin{vmatrix}+&-\\\\-&+\\end{vmatrix}$.\n${all.map(([i, j]) => `$$A_{${at(i, j)}} = ${signed(i, j, rest[i][j])}$$`).join("\n")}`,
        4,
      ],
    ],
    detail(
      [TWO, COFACTOR],
      LETTERS,
      ...all.map(([i, j], n): Line => [
        `Place ${i + 1}, ${j + 1}: the number ${m[i][j].replace("-", "−")}`,
        `Cover row ${i + 1} and column ${j + 1}. Then $${rest[i][j]}$ is left.\n$$M_{${at(i, j)}} = ${rest[i][j]}$$\nThe sign of this place is ${(i + j) % 2 ? "**minus**" : "plus"}.\n$$A_{${at(i, j)}} = ${signed(i, j, rest[i][j])}$$`,
        n + 1,
      ]),
    ),
  );
};
/** Minors and cofactors of a 3 × 3 determinant. */
const largeWay = (m: Matrix) => {
  const minors = minorsOf(m);
  const cofactors = cofactorMatrix(m);
  const row = (i: number) =>
    m[i]
      .map((_, j) => {
        const rest = without(m, i, j);
        const value = tex(determinant(rest));
        return `$$M_{${at(i, j)}} = ${crossTex(rest)} = ${value}$$\n$$A_{${at(i, j)}} = ${signed(i, j, value)}$$`;
      })
      .join("\n");
  return solve(
    "Cover row and column",
    "Four numbers are left. Their 2 × 2 determinant is the minor. Then give it the sign of its place.",
    [
      [
        "Minors",
        `$$M_{11} = ${crossTex(without(m, 0, 0))} = ${tex(minors[0][0])}$$\nIn the same way for all nine places:\n$$\\text{Minors: }${bars(minors)}$$`,
        8.9,
      ],
      [
        "Cofactors",
        `Change the sign at every second place.\n$$\\text{Cofactors: }${bars(cofactors)}$$`,
        9,
      ],
    ],
    detail(
      [CROSS, COFACTOR],
      LETTERS,
      [
        "The signs",
        "The signs of the places are $\\begin{vmatrix}+&-&+\\\\-&+&-\\\\+&-&+\\end{vmatrix}$. At a plus, $A$ is equal to $M$. At a minus, $A$ is $-M$.",
        0,
      ],
      ...[0, 1, 2].map((i): Line => [
        `Row ${i + 1}: cover it, and one column after the other`,
        row(i),
        3 * (i + 1),
      ]),
      [
        "All together",
        `$$\\text{Minors: }${bars(minors)}$$\n$$\\text{Cofactors: }${bars(cofactors)}$$`,
        9,
      ],
    ),
  );
};

export const questions43: Question[] = [
  {
    n: 1,
    ask: "Write the minors and cofactors of the elements of the determinants.",
    topic: "One number is left",
    parts: [
      {
        label: "(i)",
        ask: x`$\begin{vmatrix}2 & -4\\ 0 & 3\end{vmatrix}$`,
        story: board.minors1i,
        ways: [
          smallWay([
            ["2", "-4"],
            ["0", "3"],
          ]),
        ],
        answer:
          "$M_{11} = 3$, $M_{12} = 0$, $M_{21} = -4$, $M_{22} = 2$ and $A_{11} = 3$, $A_{12} = 0$, $A_{21} = 4$, $A_{22} = 2$",
      },
      {
        label: "(ii)",
        ask: x`$\begin{vmatrix}a & c\\ b & d\end{vmatrix}$`,
        story: board.minors1ii,
        ways: [
          smallWay([
            ["a", "c"],
            ["b", "d"],
          ]),
        ],
        answer:
          "$M_{11} = d$, $M_{12} = b$, $M_{21} = c$, $M_{22} = a$ and $A_{11} = d$, $A_{12} = -b$, $A_{21} = -c$, $A_{22} = a$",
      },
    ],
  },
  {
    n: 2,
    ask: "Write the minors and cofactors of the elements of the determinants.",
    topic: "Four numbers are left",
    parts: [
      {
        label: "(i)",
        ask: `$${bars(data.M2i)}$`,
        story: board.minors2i,
        ways: [largeWay(data.M2i)],
        answer: `Minors $${bars(minorsOf(data.M2i))}$, cofactors $${bars(cofactorMatrix(data.M2i))}$`,
      },
      {
        label: "(ii)",
        ask: `$${bars(data.M2ii)}$`,
        story: board.minors2ii,
        ways: [largeWay(data.M2ii)],
        answer: `Minors $${bars(minorsOf(data.M2ii))}$, cofactors $${bars(cofactorMatrix(data.M2ii))}$`,
      },
    ],
  },
  {
    n: 3,
    ask: x`Using cofactors of elements of the second row, evaluate $\Delta = ${bars(data.M3)}$.`,
    topic: "Expand along the second row",
    story: board.second3,
    ways: [
      detWay(data.M3, ["row", 1], {
        title: "Second row with its cofactors",
        close: [
          "The same with cofactors",
          x`$$A_{21} = 7,\ A_{22} = 7,\ A_{23} = -7$$
$$\Delta = 2\times 7+0\times 7+1\times(-7) = 7$$`,
          4,
        ],
      }),
    ],
    answer: x`$\Delta = 7$`,
  },
  {
    n: 4,
    ask: x`Using cofactors of elements of the third column, evaluate $\Delta = \begin{vmatrix}1 & x & yz\\ 1 & y & zx\\ 1 & z & xy\end{vmatrix}$.`,
    topic: "Expand along the third column",
    story: board.third4,
    ways: [
      solve(
        "Third column with its cofactors",
        x`$\Delta = yz\,A_{13}+zx\,A_{23}+xy\,A_{33}$`,
        [
          [
            "Cofactors",
            x`$$A_{13} = z-y$$
$$A_{23} = -(z-x) = x-z$$
$$A_{33} = y-x$$`,
            3,
          ],
          ["Expand", x`$$\Delta = yz(z-y)+zx(x-z)+xy(y-x)$$`, 3.5],
          ["Factorise", x`$$\Delta = (x-y)(y-z)(z-x)$$`, 4],
        ],
        detail(
          [
            [
              x`\Delta = a_{13}A_{13}+a_{23}A_{23}+a_{33}A_{33}`,
              "Third column, each number with its own cofactor.",
            ],
            COFACTOR,
            CROSS,
          ],
          [[x`x,\ y,\ z`, "any three numbers"], ...LETTERS],
          [
            "Cofactor of yz",
            x`Cover row 1 and column 3. The sign is plus.
$$A_{13} = \begin{vmatrix}1 & y\\ 1 & z\end{vmatrix} = z-y$$`,
            1,
          ],
          [
            "Cofactor of zx",
            x`Cover row 2 and column 3. The sign is minus.
$$A_{23} = -\begin{vmatrix}1 & x\\ 1 & z\end{vmatrix} = -(z-x) = x-z$$`,
            2,
          ],
          [
            "Cofactor of xy",
            x`Cover row 3 and column 3. The sign is plus.
$$A_{33} = \begin{vmatrix}1 & x\\ 1 & y\end{vmatrix} = y-x$$`,
            3,
          ],
          [
            "Multiply and add",
            x`$$\Delta = yz(z-y)+zx(x-z)+xy(y-x)$$
$$= yz^2-y^2z+zx^2-z^2x+xy^2-x^2y$$`,
            3.6,
          ],
          [
            "Take out z − y",
            x`Sort by powers of $x$.
$$= x^2(z-y)-x(z^2-y^2)+yz(z-y)$$
$$= (z-y)\left[x^2-x(z+y)+yz\right]$$`,
            4,
          ],
          [
            "Factorise the bracket",
            x`Two numbers with the sum $y+z$ and the product $yz$ are $y$ and $z$.
$$= (z-y)(x-y)(x-z)$$
Change the signs of two brackets. This changes nothing.
$$= (x-y)(y-z)(z-x)$$`,
            4,
          ],
        ),
      ),
    ],
    answer: x`$\Delta = (x-y)(y-z)(z-x)$`,
  },
  {
    n: 5,
    ask: x`If $\Delta = \begin{vmatrix}a_{11} & a_{12} & a_{13}\\ a_{21} & a_{22} & a_{23}\\ a_{31} & a_{32} & a_{33}\end{vmatrix}$ and $A_{ij}$ is the cofactor of $a_{ij}$, then the value of $\Delta$ is given by`,
    options: [
      "(A) $a_{11}A_{31}+a_{12}A_{32}+a_{13}A_{33}$",
      "(B) $a_{11}A_{11}+a_{12}A_{21}+a_{13}A_{31}$",
      "(C) $a_{21}A_{11}+a_{22}A_{12}+a_{23}A_{13}$",
      "(D) $a_{11}A_{11}+a_{21}A_{21}+a_{31}A_{31}$",
    ],
    topic: "Which pairs belong together?",
    story: town.pairs5,
    ways: [
      solve(
        "Each number with its own cofactor",
        "The two small numbers below $a$ and $A$ must be equal in every pair.",
        [
          [
            "Compare the places",
            x`(A) $a_{11}A_{31}$, (B) $a_{12}A_{21}$ and (C) $a_{21}A_{11}$ have different places. These answers are wrong.`,
            3,
          ],
          [
            "Check (D)",
            x`$$a_{11}A_{11}+a_{21}A_{21}+a_{31}A_{31}$$
All pairs fit. This is the expansion along column 1. Answer **(D)**.`,
            4,
          ],
        ],
        detail(
          [
            EXPAND,
            [
              x`a_{11}A_{31}+a_{12}A_{32}+a_{13}A_{33} = 0`,
              "A row with the cofactors of another row gives 0.",
            ],
          ],
          LETTERS,
          [
            "The rule",
            "Take one row or one column. Multiply each number with **its own** cofactor. Then add.",
            1,
          ],
          [
            "Answer (A)",
            x`Row 1 with the cofactors of row 3. Test with the numbers in the picture:
$$5\times 3+3\times 11+8\times(-6) = 0$$
But $\Delta = 7$. Wrong.`,
            1,
          ],
          [
            "Answer (B)",
            x`Row 1 with the cofactors of column 1.
$$5\times(-2)+3\times 7+8\times 3 = 35$$
Wrong.`,
            2,
          ],
          [
            "Answer (C)",
            x`Row 2 with the cofactors of row 1.
$$2\times(-2)+0\times(-5)+1\times 4 = 0$$
Wrong.`,
            3,
          ],
          [
            "Answer (D)",
            x`Column 1 with its own cofactors.
$$5\times(-2)+2\times 7+1\times 3 = 7$$
This is $\Delta$. Answer **(D)**.`,
            4,
          ],
        ),
      ),
    ],
    answer: "(D)",
  },
];
