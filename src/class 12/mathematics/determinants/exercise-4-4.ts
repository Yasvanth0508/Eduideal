import {
  detail,
  solve,
  type Line,
  type Question,
  type Way,
} from "../shared/exercises";
import {
  adjoint,
  blend,
  determinant,
  inverse,
  over,
  product,
  tex,
  unit,
  type Entry,
  type Matrix,
} from "../shared/matrix";
import { blendRow, productRow } from "../matrices/ways";
import * as board from "./2d-frames/boards";
import * as town from "./2d-frames/town";
import * as data from "./data";
import {
  adj,
  ADJOINT,
  adjointLines,
  type Along,
  COF,
  COFACTOR,
  CROSS,
  crossLines,
  crossTex,
  DET,
  expandLines,
  INVERSE,
  inverseWay,
  mat,
  type Pair,
} from "./ways";

const x = String.raw;
const IDENTITY: Pair = [
  x`A(\text{adj}\,A) = (\text{adj}\,A)A = |A|I`,
  "Both products have |A| on the diagonal and 0 beside it.",
];
const I: Pair = ["I", "identity matrix: 1 on the diagonal, 0 beside it"];
const INV: Pair = ["A^{-1}", "inverse matrix of $A$"];
const invAnswer = (m: Matrix) => `$A^{-1} = ${mat(inverse(m))}$`;
const invAnswerOver = (m: Matrix) =>
  `$A^{-1} = ${tex(over(1, determinant(m)))}${mat(adjoint(m))}$`;

/** A · adj A = adj A · A = |A| I */
function verifyWay(m: Matrix, along: Along | null): Way {
  const n = m.length;
  const d = determinant(m);
  const a = adjoint(m);
  const det = along ? expandLines(m, along) : crossLines(m, "|A|");
  const from = along ? 4 : 3;
  const s1 = from + (n === 2 ? 2 : 0);
  const adjacent = adjointLines(m, from);
  const keep = (lines: Line[]): Line[] =>
    lines.map(([t, text, at = 0]) => [t, text, Math.min(at, s1)]);
  const one = s1 + n * n;
  const two = one + n * n;
  return solve(
    "Calculate all three sides",
    "Find |A| and adj A. Multiply in both orders. Compare with |A| I.",
    [
      ...det.short.slice(0, 1),
      ...(det.short.length > 1
        ? [["Determinant", `$$|A| = ${tex(d)}$$`, from] as Line]
        : []),
      ...keep(adjacent.short),
      [
        "Multiply both ways",
        `$$A(${adj}) = ${mat(product(m, a))}$$\n$$(${adj})A = ${mat(product(a, m))}$$`,
        two,
      ],
      [
        "Compare",
        `$$|A|I = ${tex(d)}\\cdot ${mat(unit(n))} = ${mat(product(m, a))}$$\nAll three are equal. (Verified)`,
        two,
      ],
    ],
    detail(
      [IDENTITY, ADJOINT, CROSS],
      [DET, COF, I],
      ...det.long,
      ...keep(adjacent.long),
      [
        `A times adj A`,
        `Row times column:\n${m.map((_, i) => productRow(m, a, i)).join("\n")}\n$$A(${adj}) = ${mat(product(m, a))}$$`,
        one,
      ],
      [
        `adj A times A`,
        `${a.map((_, i) => productRow(a, m, i)).join("\n")}\n$$(${adj})A = ${mat(product(a, m))}$$`,
        two,
      ],
      [
        "|A| times I",
        `$$|A|I = ${tex(d)}\\cdot ${mat(unit(n))} = ${mat(product(m, a))}$$`,
        two,
      ],
      ["Compare", "All three results are equal. (Verified)", two],
    ),
  );
}

const power = (m: Matrix, n: number): Matrix =>
  n === 1 ? m : product(power(m, n - 1), m);
/** The matrix solves an equation, and the equation gives the inverse. */
function equationWay({
  m,
  terms,
  name,
  change,
  rest,
  by,
  restName,
}: {
  m: Matrix;
  terms: [Entry, Matrix][];
  name: string;
  change: string;
  rest: [Entry, Matrix][];
  by: Entry;
  restName: string;
}): Way {
  const n = m.length;
  const two = power(m, 2);
  const cube = n === 3;
  const s1 = n * n;
  const s2 = cube ? 2 * s1 : s1;
  const s3 = s2 + n * n;
  const last = `$$${restName} = ${mat(blend(...rest))}$$\n$$A^{-1} = ${tex(over(1, by))}${mat(blend(...rest))}$$`;
  const rows = (a: Matrix, b: Matrix) =>
    a.map((_, i) => productRow(a, b, i)).join("\n");
  return solve(
    "Powers first, then the equation",
    "Calculate the powers of A. Then multiply the equation with $A^{-1}$.",
    [
      [
        "Powers",
        `$$A^2 = ${mat(two)}$$${cube ? `\n$$A^3 = ${mat(power(m, 3))}$$` : ""}`,
        s2,
      ],
      ["Put them in", `$$${name} = ${mat(blend(...terms))} = O$$`, s3],
      ["Multiply with A⁻¹", `$$${change}$$`, s3],
      ["Inverse", last, s3 + n * n],
    ],
    detail(
      [
        [x`A\cdot A^{-1} = I`, "A and its inverse cancel."],
        [
          x`A^2\cdot A^{-1} = A${cube ? x`,\quad A^3\cdot A^{-1} = A^2` : ""}`,
          "Every power goes down by one.",
        ],
      ],
      [I, INV, ["O", "zero matrix: all entries are 0"]],
      [
        "Find A²",
        `$A^2 = A\\cdot A$, row times column.\n${rows(m, m)}\n$$A^2 = ${mat(two)}$$`,
        s1,
      ],
      ...(cube
        ? [
            [
              "Find A³",
              `$A^3 = A^2\\cdot A$\n${rows(two, m)}\n$$A^3 = ${mat(power(m, 3))}$$`,
              s2,
            ] as Line,
          ]
        : []),
      [
        "Check the equation",
        `Take the numbers from the same place. First row:\n${blendRow(terms, 0)}\nThe other rows give 0 in the same way. So $${name} = O$.`,
        s3,
      ],
      [
        "Multiply every part with A⁻¹",
        `$A^{-1}$ exists, because $|A| = ${tex(determinant(m))}\\ne 0$.\n$$${change}$$`,
        s3,
      ],
      ["Find the inverse", last, s3 + n * n],
      ["Test", `$$AA^{-1} = ${mat(product(m, inverse(m)))} = I$$`, s3 + n * n],
    ),
  );
}
const cross12 = (m: Matrix, name: string) =>
  `$$|${name}| = ${crossTex(m)} = ${tex(determinant(m))}$$`;
const AB = product(data.A12, data.B12);
const invTex = (m: Matrix) =>
  `${tex(over(1, determinant(m)))}${mat(adjoint(m))}`;

export const questions44: Question[] = [
  {
    n: 1,
    ask: `Find the adjoint of the matrix $${mat(data.A1)}$.`,
    topic: "Swap two numbers, change two signs",
    story: board.adjoint1,
    ways: [
      solve(
        "Swap and change signs",
        "For a 2 × 2 matrix the adjoint needs only two moves.",
        [
          ["Swap the main diagonal", "$1$ and $4$ change places.", 1],
          [
            "Change the other signs",
            `$2$ becomes $-2$, and $3$ becomes $-3$.\n$$${adj} = ${mat(adjoint(data.A1))}$$`,
            2,
          ],
        ],
        detail(
          [
            [
              x`\text{adj}\begin{bmatrix}a & b\\ c & d\end{bmatrix} = \begin{bmatrix}d & -b\\ -c & a\end{bmatrix}`,
              "Swap a and d. Change the signs of b and c.",
            ],
          ],
          [
            ["a,\\ d", "the numbers on the main diagonal"],
            ["b,\\ c", "the other two numbers"],
          ],
          [
            "Look at the diagonal",
            "On the main diagonal are $1$ and $4$. The other numbers are $2$ and $3$.",
            0,
          ],
          [
            "Swap 1 and 4",
            "$4$ goes to the top left, $1$ goes to the bottom right.",
            1,
          ],
          [
            "Change the signs of 2 and 3",
            `They stay at their places, but get a minus.\n$$${adj} = ${mat(adjoint(data.A1))}$$`,
            2,
          ],
          [
            "Why is this right?",
            x`With cofactors: $A_{11} = 4$, $A_{12} = -3$, $A_{21} = -2$, $A_{22} = 1$. Turn them, and you get the same matrix.`,
            2,
          ],
        ),
      ),
    ],
    answer: `$${mat(adjoint(data.A1))}$`,
  },
  {
    n: 2,
    ask: `Find the adjoint of the matrix $${mat(data.A2)}$.`,
    topic: "Cofactors first, then turn",
    story: board.adjoint2,
    ways: [
      (() => {
        const { short, long } = adjointLines(data.A2, 0);
        return solve(
          "Cofactors, then transpose",
          "Find nine cofactors. Then rows become columns.",
          [
            [
              "Cofactor of the first place",
              x`$$A_{11} = 3\times 1-5\times 0 = 3$$
All other places in the same way.`,
              1,
            ],
            ...short,
          ],
          detail(
            [COFACTOR, ADJOINT, CROSS],
            [COF, [adj, "adjoint matrix of $A$"]],
            ...long,
          ),
        );
      })(),
    ],
    answer: `$${mat(adjoint(data.A2))}$`,
  },
  {
    n: 3,
    ask: x`Verify $A(\text{adj}\,A) = (\text{adj}\,A)A = |A|I$ for $A = ${mat(data.A3)}$.`,
    topic: "Two products that are zero",
    story: board.verify3,
    ways: [verifyWay(data.A3, null)],
    answer: "All three sides are the zero matrix, because $|A| = 0$.",
  },
  {
    n: 4,
    ask: x`Verify $A(\text{adj}\,A) = (\text{adj}\,A)A = |A|I$ for $A = ${mat(data.A4)}$.`,
    topic: "11 on the diagonal",
    story: board.verify4,
    ways: [verifyWay(data.A4, ["col", 1])],
    answer: "All three sides are $11\\,I$.",
  },
  ...(
    [
      [5, data.A5, null, board.inverse5, "Inverse of a 2 × 2 matrix"],
      [6, data.A6, null, board.inverse6, "Swap, change signs, divide"],
      [7, data.A7, ["col", 0], board.inverse7, "Zeros below the diagonal"],
      [8, data.A8, ["row", 0], board.inverse8, "Zeros above the diagonal"],
      [9, data.A9, ["row", 1], board.inverse9, "Nine cofactors, then divide"],
      [10, data.A10, ["col", 0], board.inverse10, "Divide by −1"],
    ] as const
  ).map(([n, m, along, story, topic]): Question => ({
    n,
    ask: `Find the inverse of the matrix $A = ${mat(m)}$, if it exists.`,
    topic,
    story,
    ways: [inverseWay(m, along as Along | null)],
    answer: n === 10 ? invAnswer(m) : invAnswerOver(m),
  })),
  {
    n: 11,
    ask: x`Find the inverse of the matrix $A = \begin{bmatrix}1 & 0 & 0\\ 0 & \cos\alpha & \sin\alpha\\ 0 & \sin\alpha & -\cos\alpha\end{bmatrix}$.`,
    topic: "Look into a mirror two times",
    story: town.mirror11,
    ways: [
      solve(
        "Determinant, adjoint, divide",
        "Row 1 has two zeros. So the work is short.",
        [
          [
            "Determinant",
            x`$$|A| = 1\left(-\cos^2\alpha-\sin^2\alpha\right) = -1$$`,
            0,
          ],
          [
            "Adjoint",
            x`$$\text{adj}\,A = \begin{bmatrix}-1 & 0 & 0\\ 0 & -\cos\alpha & -\sin\alpha\\ 0 & -\sin\alpha & \cos\alpha\end{bmatrix}$$`,
            1,
          ],
          [
            "Divide by −1",
            x`$$A^{-1} = \begin{bmatrix}1 & 0 & 0\\ 0 & \cos\alpha & \sin\alpha\\ 0 & \sin\alpha & -\cos\alpha\end{bmatrix} = A$$`,
            2,
          ],
        ],
        detail(
          [
            INVERSE,
            ADJOINT,
            [
              x`\cos^2\alpha+\sin^2\alpha = 1`,
              "Cosine square plus sine square is always 1.",
            ],
          ],
          [DET, COF, [x`\alpha`, "any angle (say: alpha)"]],
          [
            "Determinant",
            x`Expand along row 1. Only the first number is not 0.
$$|A| = 1\left(\cos\alpha\cdot(-\cos\alpha)-\sin\alpha\cdot\sin\alpha\right)$$
$$= -(\cos^2\alpha+\sin^2\alpha) = -1$$`,
            0,
          ],
          [
            "Cofactors of row 1",
            x`$$A_{11} = -\cos^2\alpha-\sin^2\alpha = -1$$
$$A_{12} = 0,\quad A_{13} = 0$$`,
            0.5,
          ],
          [
            "Cofactors of row 2",
            x`$$A_{21} = 0$$
$$A_{22} = 1\cdot(-\cos\alpha)-0 = -\cos\alpha$$
$$A_{23} = -(1\cdot\sin\alpha-0) = -\sin\alpha$$`,
            0.7,
          ],
          [
            "Cofactors of row 3",
            x`$$A_{31} = 0$$
$$A_{32} = -(1\cdot\sin\alpha-0) = -\sin\alpha$$
$$A_{33} = 1\cdot\cos\alpha-0 = \cos\alpha$$`,
            1,
          ],
          [
            "Turn them",
            x`Rows become columns. Here nothing changes, because the matrix is symmetric.
$$\text{adj}\,A = \begin{bmatrix}-1 & 0 & 0\\ 0 & -\cos\alpha & -\sin\alpha\\ 0 & -\sin\alpha & \cos\alpha\end{bmatrix}$$`,
            1.2,
          ],
          [
            "Divide by −1",
            x`Every sign changes.
$$A^{-1} = \begin{bmatrix}1 & 0 & 0\\ 0 & \cos\alpha & \sin\alpha\\ 0 & \sin\alpha & -\cos\alpha\end{bmatrix}$$`,
            1.6,
          ],
          [
            "What does it mean?",
            x`$A^{-1} = A$. The matrix works like a mirror. If you use a mirror two times, everything is as before: $A\cdot A = I$.`,
            2,
          ],
        ),
      ),
    ],
    answer: x`$A^{-1} = \begin{bmatrix}1 & 0 & 0\\ 0 & \cos\alpha & \sin\alpha\\ 0 & \sin\alpha & -\cos\alpha\end{bmatrix} = A$`,
  },
  {
    n: 12,
    ask: `Let $A = ${mat(data.A12)}$ and $B = ${mat(data.B12)}$. Verify that $(AB)^{-1} = B^{-1}A^{-1}$.`,
    topic: "The order changes",
    story: board.reverse12,
    ways: [
      solve(
        "Calculate both sides",
        "Left: multiply, then find the inverse. Right: find both inverses, then multiply in the other order.",
        [
          [
            "Left side",
            `$$AB = ${mat(AB)},\\quad |AB| = ${tex(determinant(AB))}$$\n$$(AB)^{-1} = ${invTex(AB)}$$`,
            11,
          ],
          [
            "Inverses of A and B",
            `$$A^{-1} = ${mat(inverse(data.A12))}$$\n$$B^{-1} = ${invTex(data.B12)}$$`,
            11,
          ],
          [
            "Right side",
            `$$B^{-1}A^{-1} = ${invTex(AB)}$$\nBoth sides are equal. (Verified)`,
            15,
          ],
        ],
        detail(
          [
            [
              "(AB)^{-1} = B^{-1}A^{-1}",
              "The order changes, as with shoes and socks: put on first, take off last.",
            ],
            INVERSE,
            CROSS,
          ],
          [
            ["AB", "product of $A$ and $B$"],
            ["(AB)^{-1}", "inverse of the product"],
            DET,
          ],
          [
            "Multiply A and B",
            `${data.A12.map((_, i) => productRow(data.A12, data.B12, i)).join("\n")}\n$$AB = ${mat(AB)}$$`,
            4,
          ],
          ["Determinant of AB", cross12(AB, "AB"), 7],
          [
            "Inverse of AB",
            `Swap $67$ and $61$, change the other signs, divide by $-2$.\n$$(AB)^{-1} = ${invTex(AB)}$$`,
            11,
          ],
          [
            "Inverse of A",
            `${cross12(data.A12, "A")}\n$$A^{-1} = ${mat(inverse(data.A12))}$$`,
            11,
          ],
          [
            "Inverse of B",
            `${cross12(data.B12, "B")}\n$$B^{-1} = ${invTex(data.B12)}$$`,
            11,
          ],
          [
            "Multiply B⁻¹ and A⁻¹",
            `Leave the factor in front. First $B^{-1}$, then $A^{-1}$.\n${adjoint(
              data.B12,
            )
              .map((_, i) =>
                productRow(adjoint(data.B12), inverse(data.A12), i),
              )
              .join("\n")}\n$$B^{-1}A^{-1} = ${invTex(AB)}$$`,
            15,
          ],
          [
            "Compare",
            "Both sides have the same factor and the same four numbers. (Verified)",
            15,
          ],
        ),
      ),
    ],
    answer: `Both sides are $${invTex(AB)}$.`,
  },
  {
    n: 13,
    ask: `If $A = ${mat(data.A13)}$, show that $A^2-5A+7I = O$. Hence find $A^{-1}$.`,
    topic: "An equation that gives the inverse",
    story: board.equation13,
    ways: [
      equationWay({
        m: data.A13,
        terms: [
          [1, power(data.A13, 2)],
          [-5, data.A13],
          [7, unit(2)],
        ],
        name: "A^2-5A+7I",
        change: x`A-5I+7A^{-1} = O\ \Rightarrow\ 7A^{-1} = 5I-A`,
        rest: [
          [5, unit(2)],
          [-1, data.A13],
        ],
        by: 7,
        restName: "5I-A",
      }),
    ],
    answer: invAnswerOver(data.A13),
  },
  {
    n: 14,
    ask: `For the matrix $A = ${mat(data.A14)}$, find the numbers $a$ and $b$ such that $A^2+aA+bI = O$.`,
    topic: "Find a and b",
    story: board.equation14,
    ways: [
      solve(
        "Compare the places",
        "Write the left side as one matrix. Every place must be 0.",
        [
          ["Find A²", `$$A^2 = ${mat(power(data.A14, 2))}$$`, 4],
          [
            "One matrix",
            x`$$\begin{bmatrix}11+3a+b & 8+2a\\ 4+a & 3+a+b\end{bmatrix} = O$$`,
            4.5,
          ],
          [
            "Solve",
            x`$$8+2a = 0\ \Rightarrow\ a = -4$$
$$3-4+b = 0\ \Rightarrow\ b = 1$$`,
            7,
          ],
          ["Test", x`$$11+3\times(-4)+1 = 0$$`, 8],
        ],
        detail(
          [
            [
              x`(A^2+aA+bI)_{ij} = 0`,
              "Two matrices are equal if they are equal at every place.",
            ],
          ],
          [["a,\\ b", "the numbers that we look for"], I],
          [
            "Find A²",
            `${data.A14.map((_, i) => productRow(data.A14, data.A14, i)).join("\n")}\n$$A^2 = ${mat(power(data.A14, 2))}$$`,
            4,
          ],
          [
            "Write aA and bI",
            x`$$aA = \begin{bmatrix}3a & 2a\\ a & a\end{bmatrix},\quad bI = \begin{bmatrix}b & 0\\ 0 & b\end{bmatrix}$$`,
            4,
          ],
          [
            "Add all three",
            x`$$\begin{bmatrix}11+3a+b & 8+2a\\ 4+a & 3+a+b\end{bmatrix} = \begin{bmatrix}0 & 0\\ 0 & 0\end{bmatrix}$$`,
            4.5,
          ],
          [
            "Begin with the place that has only a",
            x`$$8+2a = 0$$
$$2a = -8,\quad a = -4$$
Also $4+a = 0$ gives $a = -4$. Good.`,
            6,
          ],
          [
            "Now find b",
            x`Use row 2, column 2 with $a = -4$.
$$3-4+b = 0$$
$$b = 1$$`,
            7,
          ],
          [
            "Test the last place",
            x`$$11+3\times(-4)+1 = 0$$
It fits.`,
            8,
          ],
        ),
      ),
      solve(
        "Sum and determinant",
        x`Every 2 × 2 matrix fits to $A^2-(\text{sum of the diagonal})\,A+|A|\,I = O$.`,
        [
          [
            "Two numbers",
            x`$$\text{sum of the diagonal: } 3+1 = 4$$
$$|A| = 3\times 1-2\times 1 = 1$$`,
            4,
          ],
          [
            "Read a and b",
            x`$$A^2-4A+1I = O$$
So $a = -4$ and $b = 1$.`,
            8,
          ],
        ],
        detail(
          [
            [
              x`A^2-(p+s)A+|A|I = O`,
              "For a matrix with p and s on the main diagonal.",
            ],
            CROSS,
          ],
          [["p,\\ s", "the numbers on the main diagonal, here 3 and 1"], DET],
          ["Add the main diagonal", x`$$p+s = 3+1 = 4$$`, 4],
          ["Find the determinant", x`$$|A| = 3\times 1-2\times 1 = 1$$`, 4],
          [
            "Compare",
            x`$A^2-4A+1I = O$ and $A^2+aA+bI = O$ are the same equation. So $a = -4$ and $b = 1$. Use this as a quick check.`,
            8,
          ],
        ),
      ),
    ],
    answer: "$a = -4,\\ b = 1$",
  },
  {
    n: 15,
    ask: `For the matrix $A = ${mat(data.A15)}$, show that $A^3-6A^2+5A+11I = O$. Hence, find $A^{-1}$.`,
    topic: "A third power, and then the inverse",
    story: board.equation15,
    ways: [
      equationWay({
        m: data.A15,
        terms: [
          [1, power(data.A15, 3)],
          [-6, power(data.A15, 2)],
          [5, data.A15],
          [11, unit(3)],
        ],
        name: "A^3-6A^2+5A+11I",
        change: x`A^2-6A+5I+11A^{-1} = O`,
        rest: [
          [1, power(data.A15, 2)],
          [-6, data.A15],
          [5, unit(3)],
        ],
        by: -11,
        restName: "A^2-6A+5I",
      }),
    ],
    answer: x`$A^{-1} = \frac{1}{11}${mat(blend([-1, power(data.A15, 2)], [6, data.A15], [-5, unit(3)]))}$`,
  },
  {
    n: 16,
    ask: `If $A = ${mat(data.A16)}$, verify that $A^3-6A^2+9A-4I = O$ and hence find $A^{-1}$.`,
    topic: "A third power, and then the inverse",
    story: board.equation16,
    ways: [
      equationWay({
        m: data.A16,
        terms: [
          [1, power(data.A16, 3)],
          [-6, power(data.A16, 2)],
          [9, data.A16],
          [-4, unit(3)],
        ],
        name: "A^3-6A^2+9A-4I",
        change: x`A^2-6A+9I-4A^{-1} = O`,
        rest: [
          [1, power(data.A16, 2)],
          [-6, data.A16],
          [9, unit(3)],
        ],
        by: 4,
        restName: "A^2-6A+9I",
      }),
    ],
    answer: invAnswerOver(data.A16),
  },
  {
    n: 17,
    ask: x`Let $A$ be a nonsingular square matrix of order $3\times 3$. Then $|\text{adj}\,A|$ is equal to`,
    options: ["(A) $|A|$", "(B) $|A|^2$", "(C) $|A|^3$", "(D) $3|A|$"],
    topic: "A cube made of slices",
    story: town.cube17,
    ways: [
      solve(
        "Determinant on both sides",
        x`Start with $A(\text{adj}\,A) = |A|I$.`,
        [
          [
            "Take the determinant",
            x`$$|A|\cdot|\text{adj}\,A| = \begin{vmatrix}|A| & 0 & 0\\ 0 & |A| & 0\\ 0 & 0 & |A|\end{vmatrix} = |A|^3$$`,
            3,
          ],
          [
            "Divide by |A|",
            x`$$|\text{adj}\,A| = |A|^2$$
Answer **(B)**.`,
            3,
          ],
        ],
        detail(
          [
            IDENTITY,
            [
              x`|AB| = |A|\cdot|B|`,
              "The determinant of a product is the product of the determinants.",
            ],
          ],
          [
            DET,
            [x`|\text{adj}\,A|`, "determinant of the adjoint matrix"],
            [x`\text{nonsingular}`, "the determinant is not 0"],
          ],
          [
            "Start",
            x`$$A(\text{adj}\,A) = |A|I = \begin{bmatrix}|A| & 0 & 0\\ 0 & |A| & 0\\ 0 & 0 & |A|\end{bmatrix}$$`,
            2,
          ],
          [
            "Determinant of the right side",
            x`Only the diagonal has numbers. Multiply them.
$$|A|\cdot|A|\cdot|A| = |A|^3$$`,
            3,
          ],
          ["Determinant of the left side", x`$$|A|\cdot|\text{adj}\,A|$$`, 3],
          [
            "Divide",
            x`$|A|\ne 0$, so we may divide.
$$|\text{adj}\,A| = \frac{|A|^3}{|A|} = |A|^2$$`,
            4,
          ],
          [
            "Look at the cube",
            x`For $|A| = 3$ the cube has $27$ small cubes in $3$ slices. One slice has $27\div 3 = 9 = 3^2$ cubes. Answer **(B)**.`,
            3,
          ],
        ),
      ),
    ],
    answer: "(B) $|A|^2$",
  },
  {
    n: 18,
    ask: x`If $A$ is an invertible matrix of order 2, then $\det(A^{-1})$ is equal to`,
    options: [
      x`(A) $\det(A)$`,
      x`(B) $\dfrac{1}{\det(A)}$`,
      "(C) $1$",
      "(D) $0$",
    ],
    topic: "A house grows and shrinks back",
    story: town.undo18,
    ways: [
      solve(
        "Determinant on both sides",
        x`Start with $AA^{-1} = I$.`,
        [
          [
            "Take the determinant",
            x`$$\det(A)\cdot\det(A^{-1}) = \det(I) = 1$$`,
            1,
          ],
          [
            "Divide",
            x`$$\det(A^{-1}) = \frac{1}{\det(A)}$$
Answer **(B)**.`,
            2,
          ],
        ],
        detail(
          [
            [x`AA^{-1} = I`, "A and its inverse give the identity matrix."],
            [
              x`|AB| = |A|\cdot|B|`,
              "The determinant of a product is the product of the determinants.",
            ],
          ],
          [[x`\det(A)`, "another way to write $|A|$"], INV],
          ["Start", x`$$AA^{-1} = I$$`, 0],
          [
            "Determinant of the right side",
            x`$$\det(I) = 1\times 1-0\times 0 = 1$$`,
            0,
          ],
          ["Determinant of the left side", x`$$\det(A)\cdot\det(A^{-1})$$`, 1],
          [
            "Divide",
            x`$A$ is invertible, so $\det(A)\ne 0$.
$$\det(A^{-1}) = \frac{1}{\det(A)}$$`,
            1.5,
          ],
          [
            "Look at the house",
            x`$A$ makes the wall 3 times as large. $A^{-1}$ must make it $\frac13$ as large, so that the house is as before. Answer **(B)**.`,
            2,
          ],
        ),
      ),
    ],
    answer: x`(B) $\dfrac{1}{\det(A)}$`,
  },
];
