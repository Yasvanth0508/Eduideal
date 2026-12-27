import type { Pattern } from "../shared/exercises";

const x = String.raw;
const signs = x`\begin{vmatrix}+&-&+\\-&+&-\\+&-&+\end{vmatrix}`;

export const patterns41: Pattern[] = [
  {
    name: "Two rows: the cross",
    spot: ["“Evaluate” and a determinant with **two** rows"],
    rule: x`\begin{vmatrix}a & b\\ c & d\end{vmatrix} = ad-bc`,
    example: x`$\begin{vmatrix}2 & 4\\ -5 & -1\end{vmatrix}$`,
    steps: [
      ["Multiply along the main diagonal.", x`2\times(-1) = -2`],
      ["Multiply along the other diagonal.", x`4\times(-5) = -20`],
      ["First minus second.", x`-2-(-20) = 18`],
    ],
    answer: "$18$",
    trap: "Minus a negative number becomes **plus**. Write the bracket: $-(-20)$.",
    questions: [1, 2],
  },
  {
    name: "Three rows: expand",
    spot: [
      "“Evaluate” and a determinant with **three** rows",
      "A row or a column with zeros",
    ],
    rule: signs,
    example: x`$\begin{vmatrix}3 & -1 & -2\\ 0 & 0 & -1\\ 3 & -5 & 0\end{vmatrix}$`,
    steps: [
      ["Choose the row or column with the most zeros.", x`\text{row 2}`],
      ["Read the sign of the place.", x`\text{row 2, column 3: minus}`],
      [
        "Cover row and column. Find the small determinant.",
        x`3\times(-5)-(-1)\times 3 = -12`,
      ],
      ["Sign times number times small determinant.", x`-(-1)\times(-12) = -12`],
    ],
    answer: "$-12$",
    trap: "The sign belongs to the **place**, not to the number. At the place with minus, $-1$ becomes $+1$.",
    questions: [5, 6],
  },
  {
    name: "A number in front of A",
    spot: ["“Show that $|2A| = 4|A|$” or “$|3A| = 27|A|$”"],
    rule: "|kA| = k^n|A|",
    example: x`$|3A|$ for $|A| = 4$ and order 3`,
    steps: [
      ["Count the rows. This is n.", "n = 3"],
      ["k comes out of every row.", x`3\times 3\times 3 = 27`],
      ["Multiply.", x`27\times 4 = 108`],
    ],
    answer: "$|3A| = 108$",
    trap: "It is **not** $|3A| = 3|A|$. In the exam, calculate both sides, because the question says “show”.",
    questions: [3, 4],
  },
  {
    name: "Equation with determinants",
    spot: ["“Find $x$, if” and a determinant on both sides"],
    rule: x`ad-bc = eh-fg`,
    example: x`$\begin{vmatrix}x & 2\\ 18 & x\end{vmatrix} = \begin{vmatrix}6 & 2\\ 18 & 6\end{vmatrix}$`,
    steps: [
      ["Expand the left side.", "x^2-36"],
      ["Expand the right side.", x`36-36 = 0`],
      ["Make them equal and solve.", x`x^2 = 36`],
      ["Take both roots.", x`x = \pm 6`],
    ],
    answer: x`$x = \pm 6$`,
    trap: "Do not compare the entries like in equal **matrices**. Only the two numbers must be equal. And do not forget the negative root.",
    questions: [7, 8],
  },
];

export const patterns42: Pattern[] = [
  {
    name: "Three points: area",
    spot: ["“Find the area of the triangle with vertices …”"],
    rule: x`\frac12\left[x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\right]`,
    example: "$(1, 0),\\ (6, 0),\\ (4, 3)$",
    steps: [
      [
        "Write each x with the difference of the other two y.",
        x`1(0-3)+6(3-0)+4(0-0)`,
      ],
      ["Add.", x`-3+18+0 = 15`],
      ["Take half, without a minus sign.", x`\frac{15}{2}`],
    ],
    answer: x`$\frac{15}{2}$ square units`,
    trap: "Do not forget $\\frac12$. A negative result only means the other direction around the triangle.",
    questions: [1],
  },
  {
    name: "Points on one line",
    spot: [
      "“Show that the points are collinear”",
      "“Find the equation of the line using determinants”",
    ],
    rule: x`\begin{vmatrix}x & y & 1\\ x_1 & y_1 & 1\\ x_2 & y_2 & 1\end{vmatrix} = 0`,
    example: "Line through $(1, 2)$ and $(3, 6)$",
    steps: [
      ["Take a point P(x, y). The area is 0.", x`x(2-6)+1(6-y)+3(y-2) = 0`],
      ["Put equal parts together.", "-4x+2y = 0"],
      ["Simplify.", "y = 2x"],
    ],
    answer: "$y = 2x$",
    trap: "Test the result with both points. If one does not fit, a sign is wrong.",
    questions: [2, 4],
  },
  {
    name: "The area is given: find k",
    spot: ["“Find $k$, if the area is 4 sq. units”"],
    rule: x`\frac12\cdot\text{determinant} = \pm\text{area}`,
    example: "$(k, 0),\\ (4, 0),\\ (0, 2)$, area 4",
    steps: [
      ["Expand with k.", "-2k+8"],
      ["Write 2 times the area with both signs.", x`-2k+8 = \pm 8`],
      ["Plus.", x`k = 0`],
      ["Minus.", x`k = 8`],
    ],
    answer: "$k = 0$ or $k = 8$",
    trap: "Without $\\pm$ you lose one answer. In a question with options, look for the one with **two** numbers.",
    questions: [3, 5],
  },
];

export const patterns43: Pattern[] = [
  {
    name: "Write minors and cofactors",
    spot: ["“Write minors and cofactors of the elements”"],
    rule: "A_{ij} = (-1)^{i+j}M_{ij}",
    example: x`Row 1, column 2 of $\begin{vmatrix}1 & 0 & 4\\ 3 & 5 & -1\\ 0 & 1 & 2\end{vmatrix}$`,
    steps: [
      [
        "Cover row 1 and column 2.",
        x`\begin{vmatrix}3 & -1\\ 0 & 2\end{vmatrix}`,
      ],
      [
        "The small determinant is the minor.",
        x`M_{12} = 3\times 2-(-1)\times 0 = 6`,
      ],
      ["Add both place numbers: odd means minus.", x`1+2 = 3`],
      ["Cofactor.", "A_{12} = -6"],
    ],
    answer: "$M_{12} = 6$, $A_{12} = -6$",
    trap: "In a 2 × 2 determinant the minor is the **opposite** number: $M_{11}$ is the number at place 22.",
    questions: [1, 2],
  },
  {
    name: "Use the cofactors of a row or column",
    spot: [
      "“Using cofactors of elements of the second row, evaluate”",
      "Sums like $a_{11}A_{11}+a_{21}A_{21}+a_{31}A_{31}$",
    ],
    rule: x`\Delta = a_{21}A_{21}+a_{22}A_{22}+a_{23}A_{23}`,
    example: "Row 2 is $2, 0, 1$ with the cofactors $7, 7, -7$",
    steps: [
      ["Take the row that the question names.", x`2,\ 0,\ 1`],
      ["Find the cofactors of the same places.", x`7,\ 7,\ -7`],
      ["Multiply and add.", x`2\times 7+0\times 7+1\times(-7) = 7`],
    ],
    answer: x`$\Delta = 7$`,
    trap: "Each number needs its **own** cofactor. With the cofactors of another row the sum is always 0.",
    questions: [3, 4, 5],
  },
];

export const patterns44: Pattern[] = [
  {
    name: "Adjoint",
    spot: ["“Find adjoint of …”", x`“Verify $A(\text{adj}\,A) = |A|I$”`],
    rule: x`\text{adj}\begin{bmatrix}a & b\\ c & d\end{bmatrix} = \begin{bmatrix}d & -b\\ -c & a\end{bmatrix}`,
    example: x`$\begin{bmatrix}1 & 2\\ 3 & 4\end{bmatrix}$`,
    steps: [
      ["Order 2: swap the main diagonal.", x`1 \leftrightarrow 4`],
      ["Change the other two signs.", x`-2,\ -3`],
      [
        "Order 3: nine cofactors, then rows become columns.",
        x`\text{adj}\,A = [A_{ij}]'`,
      ],
    ],
    answer: x`$\begin{bmatrix}4 & -2\\ -3 & 1\end{bmatrix}$`,
    trap: "For order 3 many students forget to **turn** the cofactors.",
    questions: [1, 2, 3, 4],
  },
  {
    name: "Inverse",
    spot: ["“Find the inverse, if it exists”"],
    rule: x`A^{-1} = \frac{1}{|A|}\,\text{adj}\,A`,
    example: x`$\begin{bmatrix}2 & -2\\ 4 & 3\end{bmatrix}$`,
    steps: [
      ["Find |A|. If it is 0: no inverse.", x`2\times 3-(-2)\times 4 = 14`],
      ["Find adj A.", x`\begin{bmatrix}3 & 2\\ -4 & 2\end{bmatrix}`],
      [
        "Divide by |A|.",
        x`A^{-1} = \frac{1}{14}\begin{bmatrix}3 & 2\\ -4 & 2\end{bmatrix}`,
      ],
    ],
    answer: x`$\frac{1}{14}\begin{bmatrix}3 & 2\\ -4 & 2\end{bmatrix}$`,
    trap: x`Always test one place: row 1 of $A$ times column 1 of $A^{-1}$ must be 1.`,
    questions: [5, 6, 7, 8, 9, 10, 11],
  },
  {
    name: "Inverse of a product",
    spot: ["“Verify that $(AB)^{-1} = B^{-1}A^{-1}$”"],
    rule: "(AB)^{-1} = B^{-1}A^{-1}",
    example: "$|A| = 1$ and $|B| = -2$",
    steps: [
      [
        "Left: multiply A and B, then find the inverse.",
        x`|AB| = 1\times(-2) = -2`,
      ],
      ["Right: find both inverses.", x`B^{-1},\ A^{-1}`],
      ["Multiply in the **other** order and compare.", "B^{-1}A^{-1}"],
    ],
    answer: "Both sides are equal.",
    trap: "$A^{-1}B^{-1}$ is another matrix. The order must change.",
    questions: [12],
  },
  {
    name: "Equation with powers of A",
    spot: [
      "“Show that $A^2-5A+7I = O$. Hence find $A^{-1}$”",
      "“Find $a$ and $b$ such that …”",
    ],
    rule: x`A^2-5A+7I = O\ \Rightarrow\ 7A^{-1} = 5I-A`,
    example: x`$A = \begin{bmatrix}3 & 1\\ -1 & 2\end{bmatrix}$`,
    steps: [
      [
        "Calculate the powers. Put them in: all places are 0.",
        x`A^2-5A+7I = O`,
      ],
      ["Multiply every part with the inverse.", x`A-5I+7A^{-1} = O`],
      ["Solve for the inverse.", x`A^{-1} = \frac17(5I-A)`],
    ],
    answer: x`$\frac17\begin{bmatrix}2 & -1\\ 1 & 3\end{bmatrix}$`,
    trap: "“Hence” means: use the equation. Do not start again with cofactors.",
    questions: [13, 14, 15, 16],
  },
  {
    name: "Determinant of adj A and of the inverse",
    spot: [x`“$|\text{adj}\,A|$ is equal to”`, x`“$\det(A^{-1})$ is equal to”`],
    rule: x`|\text{adj}\,A| = |A|^{n-1},\quad |A^{-1}| = \frac{1}{|A|}`,
    example: "Order 3 and $|A| = 5$",
    steps: [
      ["Read the order n.", "n = 3"],
      ["Adjoint: the power is n − 1.", x`5^2 = 25`],
      ["Inverse: 1 divided by |A|.", x`\frac15`],
    ],
    answer: x`$|\text{adj}\,A| = 25$ and $|A^{-1}| = \frac15$`,
    trap: "For order 2 the power is 1, for order 3 it is 2. Read the order in the question.",
    questions: [17, 18],
  },
];

export const patterns45: Pattern[] = [
  {
    name: "Is the system consistent?",
    spot: ["“Examine the consistency of the system”"],
    rule: x`|A|\ne 0:\ \text{one solution}`,
    example: "$x+3y = 5,\\ 2x+6y = 8$",
    steps: [
      ["Write A and find |A|.", x`1\times 6-3\times 2 = 0`],
      [
        "Not 0: consistent, finished. 0: find (adj A)B.",
        x`\begin{bmatrix}6 & -3\\ -2 & 1\end{bmatrix}\begin{bmatrix}5\\ 8\end{bmatrix} = \begin{bmatrix}6\\ -2\end{bmatrix}`,
      ],
      ["Not the zero matrix: no solution.", x`(\text{adj}\,A)B\ne O`],
    ],
    answer: "Inconsistent",
    trap: "You do not need the solution itself. |A| is enough if it is not 0.",
    questions: [1, 2, 3, 4, 5, 6],
  },
  {
    name: "Two unknowns: matrix method",
    spot: ["“Solve, using matrix method” and **two** equations"],
    rule: x`X = \frac{1}{|A|}(\text{adj}\,A)B`,
    example: "$5x+2y = 4,\\ 7x+3y = 5$",
    steps: [
      ["Find |A|.", x`5\times 3-2\times 7 = 1`],
      [
        "Swap and change signs.",
        x`\begin{bmatrix}3 & -2\\ -7 & 5\end{bmatrix}`,
      ],
      [
        "Multiply with B and divide by |A|.",
        x`3\times 4+(-2)\times 5 = 2,\quad (-7)\times 4+5\times 5 = -3`,
      ],
    ],
    answer: "$x = 2,\\ y = -3$",
    trap: "The inverse stands on the **left** of B. $BA^{-1}$ is not possible.",
    questions: [7, 8, 9, 10],
  },
  {
    name: "Three unknowns: matrix method",
    spot: [
      "“Solve, using matrix method” and **three** equations",
      "“Using $A^{-1}$ solve the system”",
      "A story with three prices",
    ],
    rule: x`X = \frac{1}{|A|}(\text{adj}\,A)B`,
    example: "$x-y+z = 4,\\ 2x+y-3z = 0,\\ x+y+z = 2$",
    steps: [
      ["Write A and B. A missing letter gives 0.", x`AX = B`],
      ["Find |A|.", "|A| = 10"],
      ["Nine cofactors, then turn them.", x`\text{adj}\,A`],
      [
        "Multiply with B, divide by |A|.",
        x`\frac{1}{10}\begin{bmatrix}20\\ -10\\ 10\end{bmatrix}`,
      ],
      ["Test one equation.", x`2-(-1)+1 = 4`],
    ],
    answer: "$x = 2,\\ y = -1,\\ z = 1$",
    trap: "Write the letters in the same order in every equation before you read off A.",
    questions: [11, 12, 13, 14, 15, 16],
  },
];

export const patternsMisc4: Pattern[] = [
  {
    name: "Determinant with sine and cosine",
    spot: [
      x`$\sin\theta$ and $\cos\theta$ inside a determinant`,
      "“is independent of $\\theta$”",
    ],
    rule: x`\sin^2\theta+\cos^2\theta = 1`,
    example: "Question 1",
    steps: [
      [
        "Expand along a row or a column.",
        x`-x^3-x+x\sin^2\theta+x\cos^2\theta`,
      ],
      ["Put the squares together.", x`-x^3-x+x(\sin^2\theta+\cos^2\theta)`],
      ["Use 1.", x`-x^3-x+x = -x^3`],
    ],
    answer: "$-x^3$, without $\\theta$",
    trap: x`For a range use $0\le\sin^2\theta\le 1$. If both ends are reached, write square brackets: $[2, 4]$.`,
    questions: [1, 2, 9],
  },
  {
    name: "Determinant with letters",
    spot: ["“Evaluate” and entries like $x$, $y$ and $x+y$"],
    rule: x`(x+y)^2 = x^2+2xy+y^2`,
    example: "Question 6",
    steps: [
      ["Expand along row 1.", x`(x+y)^2-xy-x^2-y^2`],
      ["Open the brackets.", x`x^2+2xy+y^2-xy-x^2-y^2`],
      ["Cancel.", "xy"],
    ],
    answer: "$xy$",
    trap: "Put $x = 1$ and $y = 1$ into the question and into your answer. Both must be equal.",
    questions: [5, 6],
  },
  {
    name: "Rules for the inverse",
    spot: [
      "$A^{-1}$ is given, “find $(AB)^{-1}$”",
      x`“Verify that $(A^{-1})^{-1} = A$”`,
      "A diagonal matrix",
    ],
    rule: "(AB)^{-1} = B^{-1}A^{-1}",
    example: "Question 3",
    steps: [
      [
        "Find only the missing inverse.",
        x`|B| = 1,\quad B^{-1} = \text{adj}\,B`,
      ],
      ["Multiply in the **other** order.", "B^{-1}A^{-1}"],
      ["To verify an inverse: the product must be I.", "A^{-1}A = I"],
    ],
    answer: x`$\begin{bmatrix}9 & -3 & 5\\ -2 & 1 & 0\\ 1 & 0 & 2\end{bmatrix}$`,
    trap: "Do not calculate $A$ from $A^{-1}$. It costs time and is not needed.",
    questions: [3, 4, 8],
  },
  {
    name: "Unknowns below the line",
    spot: [x`Equations with $\frac2x,\ \frac3y,\ \frac{10}z$`],
    rule: x`p = \frac1x,\ q = \frac1y,\ r = \frac1z`,
    example: "Question 7",
    steps: [
      ["Use new letters.", x`2p+3q+10r = 4`],
      [
        "Solve for them with the matrix method.",
        x`p = \frac12,\ q = \frac13,\ r = \frac15`,
      ],
      ["Go back: turn the fractions around.", x`x = 2,\ y = 3,\ z = 5`],
    ],
    answer: "$x = 2,\\ y = 3,\\ z = 5$",
    trap: "$p$, $q$ and $r$ are **not** the answer. Do the last step.",
    questions: [7],
  },
];
