import { sheet } from "../shared/exercises";

const x = String.raw;
const turn = [
  ["Transpose", x`(A')_{ij} = a_{ji}`, "Rows become columns."],
  ["Turn two times", "(A')' = A", "Nothing has changed."],
  ["Sum", x`(A\pm B)' = A'\pm B'`, "Turn each matrix."],
  ["Number in front", "(kA)' = kA'", "The number stays."],
  ["Product", "(AB)' = B'A'", "The order changes!"],
] as const;
const kinds = [
  ["Symmetric", "A' = A", "Mirror places are equal."],
  [
    "Skew symmetric",
    "A' = -A",
    "Mirror places are opposite. The diagonal is 0.",
  ],
  [
    "Split a matrix",
    x`A = \frac12(A+A')+\frac12(A-A')`,
    "First part symmetric, second part skew symmetric.",
  ],
] as const;
const multiply = [
  [
    "Can we multiply?",
    x`(m\times n)(n\times p)\to m\times p`,
    "The inner numbers must be equal.",
  ],
  [
    "Row times column",
    x`c_{ij} = a_{i1}b_{1j}+a_{i2}b_{2j}+\dots`,
    "One entry of the product.",
    "row-column",
  ],
  ["Order matters", x`AB\ne BA`, "In general."],
  [
    "Powers",
    x`A^2 = A\cdot A,\quad A^3 = A^2\cdot A`,
    "Do not square the single entries.",
  ],
] as const;

/** Exercise 3.1. */
export const sheet31 = sheet({
  "Order of a matrix": [
    ["Order", x`m\times n`, "m rows, n columns. Say: m by n."],
    [
      "Number of entries",
      x`N = m\cdot n`,
      "Questions 1, 2 and 3.",
      "matrix-size",
    ],
    ["Square matrix", "m = n", "Question 8."],
  ],
  Entries: [
    ["Entry", "a_{ij}", "Row i, column j. First the row."],
    [
      "Construct a matrix",
      x`a_{ij} = \text{rule with } i \text{ and } j`,
      "Questions 4 and 5: put in i and j.",
    ],
  ],
  "Equal matrices": [
    [
      "Equal",
      x`A = B\ \Leftrightarrow\ a_{ij} = b_{ij}`,
      "Same order, and equal at every place. Questions 6, 7 and 9.",
    ],
  ],
  Counting: [
    ["Each entry has 2 choices", x`2^{m\cdot n}`, "Question 10: 2⁹ = 512."],
  ],
});

/** Exercise 3.2. */
export const sheet32 = sheet({
  "Add and subtract": [
    [
      "Sum and difference",
      x`(A\pm B)_{ij} = a_{ij}\pm b_{ij}`,
      "Only for equal orders.",
    ],
    ["Number in front", x`(kA)_{ij} = k\,a_{ij}`, "It multiplies every entry."],
    ["Brackets", "A+(B-C) = (A+B)-C", "Question 4."],
  ],
  Multiply: multiply,
  "Matrix equations": [
    [
      "Sum and difference are known",
      x`X = \frac12(P+Q),\quad Y = \frac12(P-Q)`,
      "Question 7 (i): P = X + Y, Q = X − Y.",
    ],
    ["Compare places", x`a_{ij} = b_{ij}`, "Questions 9 to 12 and 17."],
  ],
  Trigonometry: [
    ["Always 1", x`\sin^2x+\cos^2x = 1`, "Questions 2 (iv) and 6."],
    [
      "Sum of angles",
      x`\cos(x+y) = \cos x\cos y-\sin x\sin y,\quad \sin(x+y) = \sin x\cos y+\cos x\sin y`,
      "Question 13.",
    ],
    [
      "Half angle",
      x`\cos\alpha = \frac{1-t^2}{1+t^2},\quad \sin\alpha = \frac{2t}{1+t^2}`,
      "Question 18: t = tan(α/2).",
    ],
  ],
  Money: [
    ["Interest", x`I = \frac{px+q(T-x)}{100}`, "Question 19.", "two-bonds"],
    [
      "Income",
      x`\text{number}\times\text{price}`,
      "Question 20: row times column.",
    ],
  ],
});

/** Exercise 3.3. */
export const sheet33 = sheet({
  Transpose: turn,
  "Two special kinds": kinds,
  "Useful values": [
    ["Always 1", x`\sin^2\alpha+\cos^2\alpha = 1`, "Question 6."],
    ["Cosine one half", x`\cos\frac{\pi}{3} = \frac12`, "Question 12."],
  ],
});

/** Exercise 3.4. */
export const sheet34 = sheet({
  "Inverse matrix": [
    ["Inverse", "AB = BA = I", "Then B is the inverse of A."],
    ["Only one", "A^{-1}", "A square matrix has at most one inverse."],
    ["Product", "(AB)^{-1} = B^{-1}A^{-1}", "The order changes."],
    [
      "Identity matrix",
      x`I = \begin{bmatrix}1 & 0\\ 0 & 1\end{bmatrix}`,
      "It changes nothing: IA = AI = A.",
    ],
  ],
});

/** Miscellaneous exercise of chapter 3. */
export const sheetMisc3 = sheet({
  Transpose: turn,
  "Two special kinds": kinds.slice(0, 2),
  Multiply: multiply,
  "Three matrices": [
    [
      "Multiply step by step",
      "ABC = (AB)C = A(BC)",
      "Questions 4 and 6. Keep the order.",
    ],
    [
      "Turn three matrices",
      "(B'AB)' = B'A'B",
      "Question 2: from the back to the front.",
    ],
  ],
  "Special property": [
    ["A² = A", x`A^3 = A,\quad (I+A)^3 = I+7A`, "Question 11."],
  ],
  Business: [
    ["Revenue", x`\text{number}\times\text{price}`, "Question 7 (a)."],
    ["Profit", x`\text{revenue}-\text{cost}`, "Question 7 (b)."],
  ],
});
