import { sheet } from "../shared/exercises";

const x = String.raw;
const three = [
  [
    "Reflexive",
    x`(a,a)\in R\ \text{ for every } a\in A`,
    "Everybody has a loop.",
  ],
  [
    "Symmetric",
    x`(a,b)\in R\ \Rightarrow\ (b,a)\in R`,
    "Every arrow has a way back.",
  ],
  [
    "Transitive",
    x`(a,b),(b,c)\in R\ \Rightarrow\ (a,c)\in R`,
    "Every chain has its short way.",
  ],
  [
    "Equivalence relation",
    x`\text{reflexive + symmetric + transitive}`,
    "All three tests are passed.",
  ],
] as const;
const functions = [
  [
    "One-one (injective)",
    x`f(x_1) = f(x_2)\ \Rightarrow\ x_1 = x_2`,
    "Different numbers have different values.",
  ],
  [
    "Onto (surjective)",
    x`\text{for every } y:\ f(x) = y \text{ has a solution}`,
    "Range = codomain.",
    "line-function",
  ],
  [
    "Bijective",
    x`\text{one-one + onto}`,
    "Exactly these functions have an inverse.",
  ],
] as const;

/** Exercise 1.1. */
export const sheet11 = sheet({
  "The relation": [
    ["Relation in A", x`R\subseteq A\times A`, "A set of pairs (a, b)."],
    [
      "Number of relations",
      x`2^{n^2}`,
      "For a set with n elements.",
      "relation-count",
    ],
    [
      "Empty and universal",
      x`R = \phi,\quad R = A\times A`,
      "No pair, or all pairs.",
    ],
  ],
  "The three tests": three,
  "Say no with one example": [
    ["Not reflexive", x`\text{find } a:\ (a,a)\notin R`, "One missing loop."],
    [
      "Not symmetric",
      x`(a,b)\in R,\quad (b,a)\notin R`,
      "One missing way back.",
    ],
    [
      "Not transitive",
      x`(a,b),(b,c)\in R,\quad (a,c)\notin R`,
      "c may be equal to a.",
    ],
  ],
  "Equivalence classes": [
    [
      "Class of a",
      x`[a] = \{x\in A : (x,a)\in R\}`,
      "All elements related to a. Questions 8, 9, 11, 13 and 14.",
    ],
  ],
  "Facts that help": [
    ["Distance", x`|a-b| = |b-a|`, "Questions 8 and 9: symmetric."],
    [
      "Add the differences",
      x`(a-b)+(b-c) = a-c`,
      "Questions 1 (iv), 8 and 9: transitive.",
    ],
    ["Parallel lines", x`m_1 = m_2`, "Question 14: equal slopes."],
    [
      "Similar triangles",
      x`\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}`,
      "Question 12: equal ratios.",
    ],
  ],
});

/** Exercise 1.2. */
export const sheet12 = sheet({
  "Types of functions": functions,
  "Say no with one example": [
    [
      "Not one-one",
      x`x_1\ne x_2,\quad f(x_1) = f(x_2)`,
      "For example 1 and −1 for x².",
    ],
    [
      "Not onto",
      x`\text{find } y:\ f(x) = y \text{ has no solution}`,
      "For example y = −1 for x².",
    ],
  ],
  "Special functions": [
    ["Modulus", x`|x| = x\ (x\ge 0),\quad |x| = -x\ (x < 0)`, "Question 4."],
    ["Greatest integer", x`[x] = n\ \text{ if }\ n\le x < n+1`, "Question 3."],
    [
      "Signum",
      x`f(x) = 1,\ 0,\ -1\ \text{ for }\ x > 0,\ x = 0,\ x < 0`,
      "Question 5.",
    ],
  ],
  "How to show it": [
    [
      "One-one",
      x`f(x_1) = f(x_2)\ \to\ \text{solve}\ \to\ x_1 = x_2`,
      "Begin with equal values.",
    ],
    [
      "Onto",
      x`y = f(x)\ \to\ \text{solve for } x`,
      "x must exist for every y, and it must be in the domain.",
    ],
  ],
});

/** Miscellaneous exercise of chapter 1. */
export const sheetMisc1 = sheet({
  "Types of functions": functions,
  Relations: three,
  Counting: [
    [
      "Onto functions of n elements to itself",
      x`n! = n(n-1)(n-2)\cdots 2\cdot 1`,
      "Question 4.",
    ],
    [
      "All pairs of a set",
      x`n\times n = n^2`,
      "Question 6: 9 pairs for n = 3.",
    ],
  ],
  "Equal functions": [
    ["Equal functions", x`f(a) = g(a)\ \text{ for all } a\in A`, "Question 5."],
  ],
  "Composition and inverse": [
    [
      "First f, then g",
      x`(g\circ f)(x) = g(f(x))`,
      "Work from the inside to the outside.",
      "composition",
    ],
    ["Inverse", x`f^{-1}(f(x)) = x`, "Only for bijective functions."],
  ],
  "Useful for question 2": [
    ["Difference of cubes", x`p^3-q^3 = (p-q)(p^2+pq+q^2)`, "Second approach."],
  ],
});
