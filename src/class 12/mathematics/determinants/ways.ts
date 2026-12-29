import { detail, solve, type Line, type Way } from "../shared/exercises";
import {
  adjoint,
  cofactor,
  determinant,
  factorTex,
  inverse,
  matrixTex,
  minus,
  over,
  product,
  tex,
  times,
  without,
  type Entry,
  type Matrix,
} from "../shared/matrix";
import type { System } from "./data";
import { productRow } from "../matrices/ways";

const x = String.raw;
export type Pair = [string, string];
export type Along = ["row" | "col", number];
export const mat = matrixTex;
export const bars = (m: Matrix) =>
  matrixTex(m).replaceAll("bmatrix", "vmatrix");

export const CROSS: Pair = [
  x`\begin{vmatrix}a & b\\ c & d\end{vmatrix} = ad-bc`,
  "Main diagonal minus the other diagonal.",
];
export const COFACTOR: Pair = [
  "A_{ij} = (-1)^{i+j}M_{ij}",
  "Cofactor: the minor with the sign of its place. The signs change like on a chess board, and they begin with plus.",
];
export const EXPAND: Pair = [
  x`\Delta = a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}`,
  "Take the numbers of one row. Multiply each with its own cofactor, and add.",
];
export const ADJOINT: Pair = [
  x`\text{adj}\,A = \text{cofactors, turned}`,
  "Find all cofactors. Then rows become columns.",
];
export const INVERSE: Pair = [
  x`A^{-1} = \frac{1}{|A|}\,\text{adj}\,A`,
  "Only possible if the determinant is not 0.",
];
export const SOLVE: Pair = [
  x`AX = B\ \Rightarrow\ X = A^{-1}B`,
  "The equations are one matrix equation. The inverse gives the unknowns.",
];
export const MINOR: Pair = [
  "M_{ij}",
  "minor: cover row $i$ and column $j$, and take the determinant of the rest",
];
export const DET: Pair = ["|A|", "determinant of $A$, a single number"];
export const COF: Pair = ["A_{ij}", "cofactor of the entry $a_{ij}$"];
export const adj = x`\text{adj}\,A`;

const neg = (e: Entry) => String(e).startsWith("-");
/** "2×(−1) − 4×(−5)" */
export const crossTex = ([[a, b], [c, d]]: Matrix) =>
  x`${factorTex(a)}\times ${factorTex(d)}-${factorTex(b)}\times ${factorTex(c)}`;
/** "−2 − (−20)" */
const crossParts = ([[a, b], [c, d]]: Matrix) =>
  `${tex(times(a, d))}-${factorTex(times(b, c))}`;
const chain = (list: Entry[]) =>
  list.map((e, i) => (i && !neg(e) ? `+${tex(e)}` : tex(e))).join("");
const spots = ([kind, k]: Along) =>
  [0, 1, 2].map((n): [number, number] => (kind === "row" ? [k, n] : [n, k]));
const signTex = (i: number, j: number) => ((i + j) % 2 ? "-" : "");
const lineName = ([kind, k]: Along) =>
  `${kind === "row" ? "row" : "column"} ${k + 1}`;

/** Determinant of a 2 × 2 matrix. */
export const crossLines = (
  m: Matrix,
  name: string,
  from = 0,
): { short: Line[]; long: Line[] } => {
  const [[a, b], [c, d]] = m;
  const value = determinant(m);
  const line = `$$${name} = ${crossTex(m)}$$\n$$= ${crossParts(m)} = ${tex(value)}$$`;
  return {
    short: [
      [`Find ${name.includes("|") ? "the determinant" : "Δ"}`, line, from + 3],
    ],
    long: [
      [
        "Main diagonal",
        x`From the top left to the bottom right: $${factorTex(a)}\times ${factorTex(d)} = ${tex(times(a, d))}$.`,
        from + 1,
      ],
      [
        "Other diagonal",
        x`From the top right to the bottom left: $${factorTex(b)}\times ${factorTex(c)} = ${tex(times(b, c))}$.`,
        from + 2,
      ],
      [
        "Subtract",
        `First product **minus** second product.\n$$${name} = ${crossParts(m)} = ${tex(value)}$$`,
        from + 3,
      ],
    ],
  };
};

/** Determinant of a 3 × 3 matrix along a row or a column. */
export const expandLines = (
  m: Matrix,
  along: Along,
  name = "|A|",
  from = 0,
): { short: Line[]; long: Line[] } => {
  const places = spots(along);
  const values = places.map(([i, j]) => times(m[i][j], cofactor(m, i, j)));
  const used = places
    .map((p, k) => ({ p, k }))
    .filter(({ p: [i, j] }) => String(m[i][j]) !== "0");
  const zeros = 3 - used.length;
  const term = ([i, j]: [number, number]) =>
    x`${signTex(i, j)}${factorTex(m[i][j])}\left(${crossTex(without(m, i, j))}\right)`;
  const sum = `$$${name} = ${chain(used.map(({ k }) => values[k]))}${used.length > 1 ? ` = ${tex(determinant(m))}` : ""}$$`;
  return {
    short: [
      [
        `Expand along ${lineName(along)}`,
        `${zeros ? `There ${zeros > 1 ? "are two zeros" : "is a zero"} in ${lineName(along)}. This saves work.\n` : ""}${used.map(({ p, k }) => `$$${term(p)} = ${tex(values[k])}$$`).join("\n")}`,
        from + 3,
      ],
      ["Add", sum, from + 4],
    ],
    long: [
      [
        "Choose a row or a column",
        `Every row and every column gives the same determinant. ${zeros ? `We take ${lineName(along)}, because it has ${zeros > 1 ? "two zeros" : "a zero"}. A zero needs no work.` : `We take ${lineName(along)}.`}\nThe signs of the places are $\\begin{vmatrix}+&-&+\\\\-&+&-\\\\+&-&+\\end{vmatrix}$.`,
        from,
      ],
      ...used.map(({ p: [i, j], k }): Line => {
        const rest = without(m, i, j);
        return [
          `Number ${tex(m[i][j]).replace("-", "−")} in row ${i + 1}, column ${j + 1}`,
          `Cover row ${i + 1} and column ${j + 1}. The sign of this place is ${(i + j) % 2 ? "minus" : "plus"}.\n$$${bars(rest)} = ${crossParts(rest)} = ${tex(determinant(rest))}$$\n$$${signTex(i, j)}${factorTex(m[i][j])}\\times ${factorTex(determinant(rest))} = ${tex(values[k])}$$`,
          from + k + 1,
        ];
      }),
      [
        used.length > 1 ? "Add the parts" : "Only one part is left",
        sum,
        from + 4,
      ],
    ],
  };
};
const detLines = (m: Matrix, along: Along | null, name: string, from = 0) =>
  along ? expandLines(m, along, name, from) : crossLines(m, name, from);
export const detLength = (along: Along | null) => (along ? 4 : 3);
export const detFormulas = (along: Along | null): Pair[] =>
  along ? [EXPAND, COFACTOR, CROSS] : [CROSS];

/** A complete solution for one determinant. */
export function detWay(
  m: Matrix,
  along: Along | null,
  {
    name = x`\Delta`,
    title = along ? `Expand along ${lineName(along)}` : "Cross rule",
    close,
  }: { name?: string; title?: string; close?: Line } = {},
): Way {
  const { short, long } = detLines(m, along, name);
  return solve(
    title,
    along
      ? "Turn the large determinant into small 2 × 2 determinants."
      : "Multiply along both diagonals and subtract.",
    [
      ["Given", `$$${name} = ${bars(m)}$$`, 0],
      ...short,
      ...(close ? [close] : []),
    ],
    detail(
      detFormulas(along),
      along
        ? [[name, "the determinant that we look for"], MINOR, COF]
        : [
            [
              "a,\\ b,\\ c,\\ d",
              "the four numbers: a and b on top, c and d below",
            ],
          ],
      ["Given", `$$${name} = ${bars(m)}$$`, 0],
      ...long,
      ...(close ? [close] : []),
    ),
  );
}

const index = (i: number, j: number) => `${i + 1}${j + 1}`;
export const cofactorMatrix = (m: Matrix): Matrix =>
  m.map((row, i) => row.map((_, j) => cofactor(m, i, j)));
/** Cofactors of all places, row by row. */
export const cofactorRow = (m: Matrix, i: number) =>
  m[i]
    .map((_, j) => {
      const rest = without(m, i, j);
      const value = tex(cofactor(m, i, j));
      return `$$A_{${index(i, j)}} = ${signTex(i, j) || "+"}(${crossTex(rest)}) = ${value}$$`;
    })
    .join("\n");
export const cofactorLines = (
  m: Matrix,
  from = 0,
): { short: Line[]; long: Line[] } => ({
  short: [
    [
      "Cofactors, then turn",
      `$$\\text{Cofactors: } ${mat(cofactorMatrix(m))}$$\n$$${adj} = ${mat(adjoint(m))}$$`,
      from + 18,
    ],
  ],
  long: [
    ...m.map((_, i): Line => [
      `Cofactors of row ${i + 1}`,
      `${i ? "" : "Cover the row and the column of each number. Mind the signs + − +, − + −, + − +.\n"}${cofactorRow(m, i)}`,
      from + 3 * (i + 1),
    ]),
    [
      "Turn the cofactors",
      `The cofactors stand in this matrix:\n$$${mat(cofactorMatrix(m))}$$\nRows become columns. This is adj A.\n$$${adj} = ${mat(adjoint(m))}$$`,
      from + 18,
    ],
  ],
});
/** Adjoint of a 2 × 2 matrix by swapping. */
export const swapLines = (
  m: Matrix,
  from = 0,
): { short: Line[]; long: Line[] } => ({
  short: [
    [
      "Adjoint: swap and change signs",
      `$$${adj} = ${mat(adjoint(m))}$$`,
      from + 2,
    ],
  ],
  long: [
    [
      "Swap the main diagonal",
      `$${tex(m[0][0])}$ and $${tex(m[1][1])}$ change places.`,
      from + 1,
    ],
    [
      "Change the other two signs",
      `$${tex(m[0][1])}$ becomes $${tex(minus(m[0][1]))}$, and $${tex(m[1][0])}$ becomes $${tex(minus(m[1][0]))}$. They stay at their places.\n$$${adj} = ${mat(adjoint(m))}$$`,
      from + 2,
    ],
  ],
});
export const adjointLines = (m: Matrix, from: number) =>
  m.length === 2 ? swapLines(m, from) : cofactorLines(m, from);

/** Determinant, adjoint, divide. */
export function inverseWay(m: Matrix, along: Along | null): Way {
  const n = m.length;
  const first = detLines(m, along, "|A|");
  const from = detLength(along);
  const second = adjointLines(m, from);
  const third = from + (n === 2 ? 2 : 18);
  const end = third + n * n;
  const d = determinant(m);
  const whole = String(d) === "1" || String(d) === "-1";
  const last = `$$A^{-1} = ${tex(over(1, d))}${mat(adjoint(m))}$$${whole && String(d) === "1" ? "" : `\n$$= ${mat(inverse(m))}$$`}`;
  return solve(
    "Determinant, adjoint, divide",
    x`$A^{-1} = \dfrac{1}{|A|}\,\text{adj}\,A$`,
    [
      ...first.short,
      [
        "Does the inverse exist?",
        `$|A| = ${tex(d)}\\ne 0$. Yes, $A^{-1}$ exists.`,
        from,
      ],
      ...second.short,
      ["Divide by |A|", last, end],
    ],
    detail(
      [INVERSE, ADJOINT, ...detFormulas(along)],
      [
        DET,
        COF,
        ["A^{-1}", "inverse of $A$: it undoes $A$, because $AA^{-1} = I$"],
      ],
      [
        "Plan",
        `First find $|A|$. Then find adj A. Then divide every number of adj A by $|A|$.\n$$A = ${mat(m)}$$`,
        0,
      ],
      ...first.long,
      [
        "Does the inverse exist?",
        `$|A| = ${tex(d)}$ is not 0. So the inverse exists.`,
        from,
      ],
      ...second.long,
      [`Divide by ${tex(d).replace("-", "−")}`, last, end],
      ...(n === 2
        ? [
            [
              "Test",
              `$$AA^{-1} = ${mat(product(m, inverse(m)))} = I$$\nThe inverse is right.`,
              end + 4,
            ] as Line,
          ]
        : [
            [
              "Test one place",
              `Row 1 of $A$ times column 1 of $A^{-1}$ must be 1.\n$$${m[0].map((e, k) => `${factorTex(e)}\\times ${factorTex(inverse(m)[k][0])}`).join("+")} = 1$$`,
              end,
            ] as Line,
          ]),
    ),
  );
}

/** "2x − 3y + 5z = 11" */
export const equationTex = (row: Entry[], b: Entry, names: string[]) =>
  `${row
    .map((e, k) => {
      if (String(e) === "0") return "";
      const first = row.slice(0, k).every((u) => String(u) === "0");
      const size = String(e).replace("-", "");
      return `${neg(e) ? "-" : first ? "" : "+"}${size === "1" ? "" : tex(size)}${names[k]}`;
    })
    .join("")} = ${tex(b)}`;
const vector = (names: string[]) =>
  x`\begin{bmatrix}${names.join(x` \\ `)}\end{bmatrix}`;
const column = (m: Matrix) => m.map(([e]) => e);

interface SystemWay {
  names?: string[];
  /** The slider passes the cofactors before the product. */
  cofactors?: boolean;
  /** Is the picture a map with roads? */
  map?: boolean;
  first?: Line;
  last?: Line;
}
/** Solves AX = B with the inverse matrix. */
export function systemWay(
  [a, b]: System,
  along: Along | null,
  {
    names = along ? ["x", "y", "z"] : ["x", "y"],
    cofactors = false,
    map = false,
    first,
    last,
  }: SystemWay = {},
): Way {
  const n = a.length;
  const d = determinant(a);
  const det = detLines(a, along, "|A|");
  const whole: Line = [
    "Determinant",
    det.short.map(([, text]) => text).join("\n"),
    detLength(along),
  ];
  const place = (at: number) => (map ? Math.min(2, at) : at);
  const move = (lines: Line[], limit?: number): Line[] =>
    lines.map(([title, text, at = 0]) => [
      title,
      text,
      map ? 0 : limit === undefined ? at : Math.min(limit, at),
    ]);
  const s0 = detLength(along);
  const s1 = s0 + (n === 2 ? 2 : cofactors ? 9 : 0);
  const adjacent = adjointLines(a, s0);
  const work = product(adjoint(a), b);
  const s2 = s1 + n;
  const s3 = s2 + n;
  const x_ = product(inverse(a), b);
  const answer = column(x_)
    .map((e, i) => `${names[i]} = ${tex(e)}`)
    .join(x`,\ `);
  const write = `$$A = ${mat(a)}$$\n$$X = ${vector(names)},\\quad B = ${mat(b)}$$`;
  const top = `$$${adj}\\cdot B = ${mat(work)}$$`;
  return solve(
    "Matrix method",
    x`Write $AX = B$. Then $X = A^{-1}B = \dfrac{1}{|A|}\,(\text{adj}\,A)\,B$.`,
    [
      ...(first ? [first] : []),
      ["Write AX = B", write, 0],
      ...move([whole]),
      ...move(adjacent.short, s1),
      [
        "Solve",
        `$$X = ${tex(over(1, d))}${mat(adjoint(a))}${mat(b)}$$\n$$= ${tex(over(1, d))}${mat(work)} = ${mat(x_)}$$`,
        place(map ? 1 : s3),
      ],
      ...(last ? [last] : []),
    ],
    detail(
      [SOLVE, INVERSE, ...(along ? [ADJOINT] : []), CROSS],
      [
        ["A", "matrix of the numbers in front of the letters"],
        ["X", "column with the unknown numbers"],
        ["B", "column with the numbers on the right side"],
        DET,
      ],
      ...(first ? [first] : []),
      [
        "Write the equations as AX = B",
        `The numbers in front of ${names.join(", ")} go into $A$. If a letter is missing, write 0.\n${write}`,
        0,
      ],
      ...move(det.long),
      [
        "Is there exactly one solution?",
        `$|A| = ${tex(d)}\\ne 0$. Yes. So $A^{-1}$ exists.`,
        place(map ? 0 : s0),
      ],
      ...move(adjacent.long, s1),
      [
        "Multiply adj A and B",
        `Row times column:\n${adjoint(a)
          .map((_, i) => productRow(adjoint(a), b, i))
          .join("\n")}\n${top}`,
        place(map ? 1 : s2),
      ],
      [
        `Divide by |A| = ${tex(d).replace("-", "−")}`,
        `$$X = ${tex(over(1, d))}${mat(work)} = ${mat(x_)}$$\n$$${answer}$$`,
        place(map ? 1.5 : s3),
      ],
      [
        "Test",
        `Put the numbers into the equations.\n${a
          .map(
            (row, i) =>
              `$$${row
                .map((e, k) =>
                  String(e) === "0"
                    ? ""
                    : `${factorTex(e)}\\times ${factorTex(x_[k][0])}`,
                )
                .filter(Boolean)
                .join("+")} = ${tex(b[i][0])}$$`,
          )
          .join("\n")}\nAll equations fit.`,
        place(map ? 2 : s3 + n),
      ],
      ...(last ? [last] : []),
    ),
  );
}
export const systemAnswer = ([a, b]: System, names = ["x", "y", "z"]) =>
  column(product(inverse(a), b))
    .map((e, i) => `$${names[i]} = ${tex(e)}$`)
    .join(", ");
export const systemAsk = ([a, b]: System, names = ["x", "y", "z"]) =>
  a.map((row, i) => `$$${equationTex(row, b[i][0], names)}$$`).join("\n");
