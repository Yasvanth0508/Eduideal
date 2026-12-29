import { sheet } from "../shared/exercises";

const x = String.raw;
const two = [
  "2 × 2 determinant",
  x`\begin{vmatrix}a & b\\ c & d\end{vmatrix} = ad-bc`,
  "Main diagonal minus the other diagonal.",
  "two-by-two",
] as const;
const three = [
  [
    "Signs of the places",
    x`\begin{vmatrix}+ & - & +\\ - & + & -\\ + & - & +\end{vmatrix}`,
    "They begin with plus and change.",
  ],
  [
    "Expand along row 1",
    x`\Delta = a_{11}A_{11}+a_{12}A_{12}+a_{13}A_{13}`,
    "Better: the row or column with the most zeros.",
  ],
] as const;
const cofactors = [
  [
    "Minor",
    x`M_{ij} = \text{determinant without row } i,\ \text{column } j`,
    "Cover the row and the column.",
  ],
  [
    "Cofactor",
    x`A_{ij} = (-1)^{i+j}M_{ij}`,
    "Minor with the sign of its place.",
  ],
] as const;
const inverse = [
  [
    "Adjoint, 2 × 2",
    x`\text{adj}\begin{bmatrix}a & b\\ c & d\end{bmatrix} = \begin{bmatrix}d & -b\\ -c & a\end{bmatrix}`,
    "Swap a and d, change the signs of b and c.",
  ],
  [
    "Adjoint, 3 × 3",
    x`\text{adj}\,A = \begin{bmatrix}A_{11} & A_{21} & A_{31}\\ A_{12} & A_{22} & A_{32}\\ A_{13} & A_{23} & A_{33}\end{bmatrix}`,
    "Cofactors, but rows became columns.",
  ],
  [
    "Inverse",
    x`A^{-1} = \frac{1}{|A|}\,\text{adj}\,A`,
    "Only if |A| is not 0.",
  ],
] as const;
const rules = [
  [
    "Adjoint rule",
    x`A(\text{adj}\,A) = (\text{adj}\,A)A = |A|I`,
    "|A| on the diagonal.",
  ],
  ["Product", "(AB)^{-1} = B^{-1}A^{-1}", "The order changes!"],
  [
    "Determinant of a product",
    x`|AB| = |A|\cdot|B|`,
    "For square matrices of the same order.",
  ],
  [
    "Determinant of the adjoint",
    x`|\text{adj}\,A| = |A|^{n-1}`,
    "Order 3: |A|².",
  ],
  [
    "Determinant of the inverse",
    x`|A^{-1}| = \frac{1}{|A|}`,
    "Valid for every order.",
  ],
] as const;

/** Exercise 4.1. */
export const sheet41 = sheet({
  "Two rows": [two],
  "Three rows": three,
  "A number in front": [
    ["Order 2", "|kA| = k^2|A|", "Question 3: |2A| = 4|A|."],
    [
      "Order 3",
      "|kA| = k^3|A|",
      "Question 4: |3A| = 27|A|.",
      "scaled-determinant",
    ],
  ],
  "Useful values": [
    ["Always 1", x`\sin^2\theta+\cos^2\theta = 1`, "Question 2 (i)."],
    ["Sum of cubes", "(x+1)(x^2-x+1) = x^3+1", "Question 2 (ii)."],
    ["Singular matrix", "|A| = 0", "Question 6. There is no inverse."],
  ],
});

/** Exercise 4.2. */
export const sheet42 = sheet({
  "Area of a triangle": [
    [
      "Determinant form",
      x`\Delta = \frac12\begin{vmatrix}x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix}`,
      "Take the value without a minus sign.",
    ],
    [
      "Expanded",
      x`\Delta = \frac12\left[x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right]`,
      "Questions 1, 3 and 5.",
      "triangle-area",
    ],
    [
      "Area is given",
      x`\frac12\cdot\text{determinant} = \pm\Delta`,
      "Two cases, so often two answers. Questions 3 and 5.",
    ],
  ],
  "One line": [
    [
      "Collinear points",
      x`\begin{vmatrix}x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix} = 0`,
      "Question 2: the area is 0.",
    ],
    [
      "Line through two points",
      x`\begin{vmatrix}x & y & 1\\ x_1 & y_1 & 1\\ x_2 & y_2 & 1\end{vmatrix} = 0`,
      "Question 4: P(x, y) is any point of the line.",
    ],
  ],
});

/** Exercise 4.3. */
export const sheet43 = sheet({
  "Minor and cofactor": cofactors,
  "Signs and the small determinant": [three[0], two],
  "Expand with cofactors": [
    [
      "Second row",
      x`\Delta = a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}`,
      "Question 3.",
    ],
    [
      "Third column",
      x`\Delta = a_{13}A_{13}+a_{23}A_{23}+a_{33}A_{33}`,
      "Question 4.",
    ],
    [
      "Wrong cofactors",
      x`a_{11}A_{31}+a_{12}A_{32}+a_{13}A_{33} = 0`,
      "Question 5: a row with the cofactors of another row.",
    ],
  ],
});

/** Exercise 4.4. */
export const sheet44 = sheet({
  "Adjoint and inverse": inverse,
  "Before you begin": [two, three[0], cofactors[1]],
  Rules: rules,
  "Inverse from an equation": [
    [
      "Multiply with the inverse",
      x`A^2-5A+7I = O\ \Rightarrow\ A^{-1} = \frac17(5I-A)`,
      "Questions 13, 15 and 16: every power goes down by one.",
    ],
    [
      "Quick check for order 2",
      x`A^2-(\text{sum of the diagonal})A+|A|I = O`,
      "Question 14.",
    ],
  ],
});

/** Exercise 4.5. */
export const sheet45 = sheet({
  "Matrix method": [
    [
      "Write the system",
      "AX = B",
      "A: numbers in front, X: letters, B: right sides.",
    ],
    [
      "Solve it",
      x`X = A^{-1}B = \frac{1}{|A|}(\text{adj}\,A)B`,
      "Questions 7 to 16.",
    ],
  ],
  "Consistent or not": [
    ["One solution", x`|A|\ne 0`, "Consistent."],
    [
      "No solution",
      x`|A| = 0,\quad (\text{adj}\,A)B\ne O`,
      "Inconsistent. Questions 3 and 5.",
    ],
    [
      "Not decided",
      x`|A| = 0,\quad (\text{adj}\,A)B = O`,
      "Infinitely many solutions, or none.",
    ],
  ],
  "Adjoint and inverse": inverse,
  Determinant: [two, three[0]],
});

/** Miscellaneous exercise of chapter 4. */
export const sheetMisc4 = sheet({
  Determinant: [two, ...three],
  "Useful values": [
    ["Always 1", x`\sin^2\theta+\cos^2\theta = 1`, "Questions 1, 2 and 9."],
    ["Range of a square", x`0\le\sin^2\theta\le 1`, "Question 9."],
    ["Square of a sum", "(x+y)^2 = x^2+2xy+y^2", "Questions 5 and 6."],
  ],
  "Adjoint and inverse": inverse,
  Rules: [
    rules[1],
    rules[3],
    ["Inverse of the inverse", "(A^{-1})^{-1} = A", "Question 4 (ii)."],
  ],
  Equations: [
    [
      "New letters",
      x`p = \frac1x,\quad q = \frac1y,\quad r = \frac1z`,
      "Question 7.",
    ],
    ["Matrix method", "X = A^{-1}B", "Then go back to x, y and z."],
  ],
});
