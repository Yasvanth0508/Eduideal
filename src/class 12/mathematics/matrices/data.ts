import type { Matrix } from "../shared/matrix";

/** Matrices of the exercises. Pictures and solutions use the same numbers. */
export const Q1 = {
  A: [
    [2, 4],
    [3, 2],
  ],
  B: [
    [1, 3],
    [-2, 5],
  ],
  C: [
    [-2, 5],
    [3, 4],
  ],
} satisfies Record<string, Matrix>;
export const Q2iii: [Matrix, Matrix] = [
  [
    [-1, 4, -6],
    [8, 5, 16],
    [2, 8, 5],
  ],
  [
    [12, 7, 6],
    [8, 0, 5],
    [3, 2, 4],
  ],
];
/** Products of Exercise 3.2, question 3. */
export const Q3: Record<"ii" | "iii" | "iv" | "v" | "vi", [Matrix, Matrix]> = {
  ii: [[[1], [2], [3]], [[2, 3, 4]]],
  iii: [
    [
      [1, -2],
      [2, 3],
    ],
    [
      [1, 2, 3],
      [2, 3, 1],
    ],
  ],
  iv: [
    [
      [2, 3, 4],
      [3, 4, 5],
      [4, 5, 6],
    ],
    [
      [1, -3, 5],
      [0, 2, 4],
      [3, 0, 5],
    ],
  ],
  v: [
    [
      [2, 1],
      [3, 2],
      [-1, 1],
    ],
    [
      [1, 0, 1],
      [-1, 2, 1],
    ],
  ],
  vi: [
    [
      [3, -1, 3],
      [-1, 0, 2],
    ],
    [
      [2, -3],
      [1, 0],
      [3, 1],
    ],
  ],
};
export const Q4 = {
  A: [
    [1, 2, -3],
    [5, 0, 2],
    [1, -1, 1],
  ],
  B: [
    [3, -1, 2],
    [4, 2, 5],
    [2, 0, 3],
  ],
  C: [
    [4, 1, 2],
    [0, 3, 2],
    [1, -2, 3],
  ],
} satisfies Record<string, Matrix>;
export const Q5 = {
  A: [
    ["2/3", 1, "5/3"],
    ["1/3", "2/3", "4/3"],
    ["7/3", 2, "2/3"],
  ],
  B: [
    ["2/5", "3/5", 1],
    ["1/5", "2/5", "4/5"],
    ["7/5", "6/5", "2/5"],
  ],
} satisfies Record<string, Matrix>;
export const Q7: Record<"i" | "ii", [Matrix, Matrix]> = {
  i: [
    [
      [7, 0],
      [2, 5],
    ],
    [
      [3, 0],
      [0, 3],
    ],
  ],
  ii: [
    [
      [2, 3],
      [4, 0],
    ],
    [
      [2, -2],
      [-1, 5],
    ],
  ],
};
export const Q8 = {
  Y: [
    [3, 2],
    [1, 4],
  ],
  P: [
    [1, 0],
    [-3, 2],
  ],
} satisfies Record<string, Matrix>;
export const Q14: Record<"i" | "ii", [Matrix, Matrix]> = {
  i: [
    [
      [5, -1],
      [6, 7],
    ],
    [
      [2, 1],
      [3, 4],
    ],
  ],
  ii: [
    [
      [1, 2, 3],
      [0, 1, 0],
      [1, 1, 0],
    ],
    [
      [-1, 1, 0],
      [0, -1, 1],
      [2, 3, 4],
    ],
  ],
};
export const Q15: Matrix = [
  [2, 0, 1],
  [2, 1, 3],
  [1, -1, 0],
];
export const Q16: Matrix = [
  [1, 0, 2],
  [0, 2, 1],
  [2, 0, 3],
];
export const Q17: Matrix = [
  [3, -2],
  [4, -2],
];

/* Exercise 3.3 */
export const T1: Record<"i" | "ii" | "iii", Matrix> = {
  i: [[5], ["1/2"], [-1]],
  ii: [
    [1, -1],
    [2, 3],
  ],
  iii: [
    [-1, 5, 6],
    ["√3", 5, 6],
    [2, 3, -1],
  ],
};
export const T2 = {
  A: [
    [-1, 2, 3],
    [5, 7, 9],
    [-2, 1, 1],
  ],
  B: [
    [-4, 1, -5],
    [1, 2, 0],
    [1, 3, 1],
  ],
} satisfies Record<string, Matrix>;
export const T3s = {
  /** A′ is given. */
  At: [
    [3, 4],
    [-1, 2],
    [0, 1],
  ],
  B: [
    [-1, 2, 1],
    [1, 2, 3],
  ],
} satisfies Record<string, Matrix>;
export const T4 = {
  At: [
    [-2, 3],
    [1, 2],
  ],
  B: [
    [-1, 0],
    [1, 2],
  ],
} satisfies Record<string, Matrix>;
export const T5: Record<"i" | "ii", [Matrix, Matrix]> = {
  i: [[[1], [-4], [3]], [[-1, 2, 1]]],
  ii: [[[0], [1], [2]], [[1, 5, 7]]],
};
export const T7: Record<"i" | "ii", Matrix> = {
  i: [
    [1, -1, 5],
    [-1, 2, 1],
    [5, 1, 3],
  ],
  ii: [
    [0, 1, -1],
    [-1, 0, 1],
    [1, -1, 0],
  ],
};
export const T8: Matrix = [
  [1, 5],
  [6, 7],
];
export const T10: Record<"i" | "ii" | "iii" | "iv", Matrix> = {
  i: [
    [3, 5],
    [1, -1],
  ],
  ii: [
    [6, -2, 2],
    [-2, 3, -1],
    [2, -1, 3],
  ],
  iii: [
    [3, 3, -1],
    [-2, -2, 1],
    [-4, -5, 2],
  ],
  iv: [
    [1, 5],
    [-1, 2],
  ],
};
/** Two symmetric matrices for an example. */
export const SYM: [Matrix, Matrix] = [
  [
    [1, 2],
    [2, 3],
  ],
  [
    [0, 1],
    [1, 4],
  ],
];
export const M5: Matrix = [
  [3, 1],
  [-1, 2],
];
export const M7 = {
  sales: [
    [10000, 2000, 18000],
    [6000, 20000, 8000],
  ],
  price: [["5/2"], ["3/2"], [1]],
  cost: [[2], [1], ["1/2"]],
} satisfies Record<string, Matrix>;
/** A · A = A, for an example. */
export const IDEM: Matrix = [
  [2, -2],
  [1, -1],
];
