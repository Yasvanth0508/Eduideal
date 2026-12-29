import type { Matrix } from "../shared/matrix";

/* Matrices and equations of the exercises of chapter 4. */

/** Exercise 4.1 */
export const D4: Matrix = [
  [1, 0, 1],
  [0, 1, 2],
  [0, 0, 4],
];
export const D4x3: Matrix = [
  [3, 0, 3],
  [0, 3, 6],
  [0, 0, 12],
];
export const D5: Record<"i" | "ii" | "iii" | "iv", Matrix> = {
  i: [
    [3, -1, -2],
    [0, 0, -1],
    [3, -5, 0],
  ],
  ii: [
    [3, -4, 5],
    [1, 1, -2],
    [2, 3, 1],
  ],
  iii: [
    [0, 1, 2],
    [-1, 0, -3],
    [-2, 3, 0],
  ],
  iv: [
    [2, -1, -2],
    [0, 2, -1],
    [3, -5, 0],
  ],
};
export const D6: Matrix = [
  [1, 1, -2],
  [2, 1, -3],
  [5, 4, -9],
];

/** Exercise 4.3 */
export const M1: Matrix = [
  [2, -4],
  [0, 3],
];
export const M2i: Matrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
export const M2ii: Matrix = [
  [1, 0, 4],
  [3, 5, -1],
  [0, 1, 2],
];
export const M3: Matrix = [
  [5, 3, 8],
  [2, 0, 1],
  [1, 2, 3],
];

/** Exercise 4.4 */
export const A1: Matrix = [
  [1, 2],
  [3, 4],
];
export const A2: Matrix = [
  [1, -1, 2],
  [2, 3, 5],
  [-2, 0, 1],
];
export const A3: Matrix = [
  [2, 3],
  [-4, -6],
];
export const A4: Matrix = [
  [1, -1, 2],
  [3, 0, -2],
  [1, 0, 3],
];
export const A5: Matrix = [
  [2, -2],
  [4, 3],
];
export const A6: Matrix = [
  [-1, 5],
  [-3, 2],
];
export const A7: Matrix = [
  [1, 2, 3],
  [0, 2, 4],
  [0, 0, 5],
];
export const A8: Matrix = [
  [1, 0, 0],
  [3, 3, 0],
  [5, 2, -1],
];
export const A9: Matrix = [
  [2, 1, 3],
  [4, -1, 0],
  [-7, 2, 1],
];
export const A10: Matrix = [
  [1, -1, 2],
  [0, 2, -3],
  [3, -2, 4],
];
export const A12: Matrix = [
  [3, 7],
  [2, 5],
];
export const B12: Matrix = [
  [6, 8],
  [7, 9],
];
export const A13: Matrix = [
  [3, 1],
  [-1, 2],
];
export const A14: Matrix = [
  [3, 2],
  [1, 1],
];
export const A15: Matrix = [
  [1, 1, 1],
  [1, 2, -3],
  [2, -1, 3],
];
export const A16: Matrix = [
  [2, -1, 1],
  [-1, 2, -1],
  [1, -1, 2],
];

/** Exercise 4.5: left sides and right sides. */
export type System = [a: Matrix, b: Matrix];
export const S5: System = [
  [
    [3, -1, -2],
    [0, 2, -1],
    [3, -5, 0],
  ],
  [[2], [-1], [3]],
];
export const S6: System = [
  [
    [5, -1, 4],
    [2, 3, 5],
    [5, -2, 6],
  ],
  [[5], [2], [-1]],
];
export const S7: System = [
  [
    [5, 2],
    [7, 3],
  ],
  [[4], [5]],
];
export const S8: System = [
  [
    [2, -1],
    [3, 4],
  ],
  [[-2], [3]],
];
export const S9: System = [
  [
    [4, -3],
    [3, -5],
  ],
  [[3], [7]],
];
export const S10: System = [
  [
    [5, 2],
    [3, 2],
  ],
  [[3], [5]],
];
export const S11: System = [
  [
    [2, 1, 1],
    [1, -2, -1],
    [0, 3, -5],
  ],
  [[1], ["3/2"], [9]],
];
export const S12: System = [
  [
    [1, -1, 1],
    [2, 1, -3],
    [1, 1, 1],
  ],
  [[4], [0], [2]],
];
export const S13: System = [
  [
    [2, 3, 3],
    [1, -2, 1],
    [3, -1, -2],
  ],
  [[5], [-4], [3]],
];
export const S14: System = [
  [
    [1, -1, 2],
    [3, 4, -5],
    [2, -1, 3],
  ],
  [[7], [-5], [12]],
];
export const S15: System = [
  [
    [2, -3, 5],
    [3, 2, -4],
    [1, 1, -2],
  ],
  [[11], [-5], [-3]],
];
export const S16: System = [
  [
    [4, 3, 2],
    [2, 4, 6],
    [6, 2, 3],
  ],
  [[60], [90], [70]],
];

/** Miscellaneous exercise */
export const N3inv: Matrix = [
  [3, -1, 1],
  [-15, 6, -5],
  [5, -2, 2],
];
export const N3b: Matrix = [
  [1, 2, -2],
  [-1, 3, 0],
  [0, -2, 1],
];
export const N4: Matrix = [
  [1, 2, 1],
  [2, 3, 1],
  [1, 1, 5],
];
export const N7: System = [
  [
    [2, 3, 10],
    [4, -6, 5],
    [6, 9, -20],
  ],
  [[4], [1], [2]],
];
