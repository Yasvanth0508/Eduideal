import { blackboard, type Stage } from "../../shared/blackboard";
import {
  blend,
  flip,
  product,
  unit,
  type Entry,
  type Matrix,
} from "../../shared/matrix";
import * as data from "../data";

const mul = (
  a: Matrix,
  b: Matrix,
  names: [string, string, string],
  more: Partial<Extract<Stage, { kind: "product" }>> = {},
): Stage => ({ kind: "product", a, b, names, ...more });
const sum = (
  terms: [k: Entry, m: Matrix, name: string][],
  name: string,
  more: Partial<Extract<Stage, { kind: "sum" }>> = {},
): Stage => ({
  kind: "sum",
  terms: terms.map(([k, m, n]) => ({ k, m, name: n })),
  name,
  ...more,
});
const turn = (m: Matrix, name: string): Stage => ({ kind: "turn", m, name });
const mirror = (m: Matrix, name: string, sign: 1 | -1): Stage => ({
  kind: "mirror",
  m,
  name,
  sign,
});

/* ---------- Exercise 3.1 ---------- */

const make = (
  title: string,
  rule: string,
  m: Matrix,
  work: (i: number, j: number) => string,
  kid: number,
) =>
  blackboard({
    title,
    kid,
    start: `The rule is ${rule}. i is the row, j is the column.`,
    stages: [
      {
        kind: "fill",
        m,
        name: "A",
        work: m.map((row, i) => row.map((_, j) => work(i + 1, j + 1))),
      },
    ],
    end: "Every place is filled. The matrix is ready.",
  });
export const makeI = make(
  "aᵢⱼ = (i + j)²/2",
  "(i + j)²/2",
  [
    [2, "9/2"],
    ["9/2", 8],
  ],
  (i, j) => `(${i} + ${j})²/2 = ${(i + j) ** 2}/2`,
  0,
);
export const makeII = make(
  "aᵢⱼ = i/j",
  "i/j",
  [
    [1, "1/2"],
    [2, 1],
  ],
  (i, j) => `i/j = ${i}/${j}`,
  1,
);
export const makeIII = make(
  "aᵢⱼ = (i + 2j)²/2",
  "(i + 2j)²/2",
  [
    ["9/2", "25/2"],
    [8, 18],
  ],
  (i, j) => `(${i} + ${2 * j})²/2 = ${(i + 2 * j) ** 2}/2`,
  2,
);
export const make5I = make(
  "aᵢⱼ = ½|−3i + j|",
  "½|−3i + j|",
  [1, 2, 3].map((i) =>
    [1, 2, 3, 4].map((j) => {
      const n = Math.abs(-3 * i + j);
      return n % 2 ? `${n}/2` : n / 2;
    }),
  ),
  (i, j) => `½ × |−${3 * i} + ${j}| = ½ × ${Math.abs(j - 3 * i)}`,
  3,
);
export const make5II = make(
  "aᵢⱼ = 2i − j",
  "2i − j",
  [1, 2, 3].map((i) => [1, 2, 3, 4].map((j) => 2 * i - j)),
  (i, j) => `2×${i} − ${j} = ${2 * i - j}`.replace("= -", "= −"),
  4,
);

const same = (
  title: string,
  left: Matrix,
  right: Matrix,
  look: [number, number, string][],
  end: string,
  kid = 1,
) =>
  blackboard({
    title,
    kid,
    start: "Both matrices are equal. So the tiles at the same place are equal.",
    stages: [{ kind: "equal", left, right, names: ["left", "right"], look }],
    end,
  });
export const equal6I = same(
  "Compare the places",
  [
    [4, 3],
    ["x", 5],
  ],
  [
    ["y", "z"],
    [1, 5],
  ],
  [
    [0, 0, "4 = y, so y = 4"],
    [0, 1, "3 = z, so z = 3"],
    [1, 0, "x = 1"],
  ],
  "x = 1, y = 4 and z = 3.",
  0,
);
export const equal6II = same(
  "Sum 6 and product 8",
  [
    ["x + y", 2],
    ["5 + z", "xy"],
  ],
  [
    [6, 2],
    [5, 8],
  ],
  [
    [1, 0, "5 + z = 5, so z = 0"],
    [0, 0, "x + y = 6"],
    [1, 1, "xy = 8: the numbers are 2 and 4"],
  ],
  "z = 0, and x and y are 4 and 2, or 2 and 4.",
  2,
);
export const equal6III = same(
  "Three sums",
  [["x + y + z"], ["x + z"], ["y + z"]],
  [[9], [5], [7]],
  [
    [0, 0, "x + y + z = 9"],
    [1, 0, "x + z = 5, so y = 9 − 5 = 4"],
    [2, 0, "y + z = 7, so x = 9 − 7 = 2"],
    [0, 0, "2 + 4 + z = 9, so z = 3"],
  ],
  "x = 2, y = 4 and z = 3.",
  3,
);
export const equal7 = same(
  "Four letters",
  [
    ["a − b", "2a + c"],
    ["2a − b", "3c + d"],
  ],
  [
    [-1, 5],
    [0, 13],
  ],
  [
    [1, 0, "2a − b = 0, so b = 2a"],
    [0, 0, "a − 2a = −1, so a = 1 and b = 2"],
    [0, 1, "2×1 + c = 5, so c = 3"],
    [1, 1, "3×3 + d = 13, so d = 4"],
  ],
  "a = 1, b = 2, c = 3 and d = 4.",
  4,
);
export const equal9 = same(
  "Do the values fit everywhere?",
  [
    ["3x + 7", 5],
    ["y + 1", "2 − 3x"],
  ],
  [
    [0, "y − 2"],
    [8, 4],
  ],
  [
    [0, 0, "3x + 7 = 0, so x = −7/3"],
    [1, 1, "2 − 3x = 4, so x = −2/3"],
    [0, 1, "5 = y − 2, so y = 7"],
    [1, 0, "y + 1 = 8, so y = 7"],
  ],
  "x must be −7/3 and −2/3 at the same time. This is not possible.",
  0,
);

/* ---------- Exercise 3.2 ---------- */

const { A, B, C } = data.Q1;
export const sum1i = blackboard({
  title: "A + B",
  kid: 0,
  stages: [
    sum(
      [
        [1, A, "A"],
        [1, B, "B"],
      ],
      "A + B",
    ),
  ],
  end: "Each tile is the sum of two tiles from the same place.",
});
export const sum1ii = blackboard({
  title: "A − B",
  kid: 1,
  stages: [
    sum(
      [
        [1, A, "A"],
        [-1, B, "B"],
      ],
      "A − B",
    ),
  ],
  end: "Each tile is the difference of two tiles from the same place.",
});
export const sum1iii = blackboard({
  title: "3A − C",
  kid: 2,
  stages: [
    sum(
      [
        [3, A, "A"],
        [-1, C, "C"],
      ],
      "3A − C",
    ),
  ],
  end: "First three times the tile of A, then minus the tile of C.",
});
export const product1iv = blackboard({
  title: "A times B",
  kid: 3,
  stages: [mul(A, B, ["A", "B", "AB"])],
  end: "Four places, four small sums. AB is ready.",
});
export const product1v = blackboard({
  title: "B times A",
  kid: 4,
  stages: [mul(B, A, ["B", "A", "BA"])],
  end: "BA is another matrix than AB. The order matters.",
});

const letters = (
  title: string,
  a: Matrix,
  b: Matrix,
  out: Matrix,
  work: string[][],
  end: string,
  kid: number,
) =>
  blackboard({
    title,
    kid,
    stages: [
      sum(
        [
          [1, a, "first"],
          [1, b, "second"],
        ],
        "sum",
        { out, work },
      ),
    ],
    end,
  });
export const letters2i = letters(
  "Add letters",
  [
    ["a", "b"],
    ["−b", "a"],
  ],
  [
    ["a", "b"],
    ["b", "a"],
  ],
  [
    ["2a", "2b"],
    [0, "2a"],
  ],
  [
    ["a + a", "b + b"],
    ["−b + b", "a + a"],
  ],
  "Equal letters are counted: a + a = 2a.",
  0,
);
export const letters2ii = letters(
  "Complete squares",
  [
    ["a²+b²", "b²+c²"],
    ["a²+c²", "a²+b²"],
  ],
  [
    ["2ab", "2bc"],
    ["−2ac", "−2ab"],
  ],
  [
    ["(a+b)²", "(b+c)²"],
    ["(a−c)²", "(a−b)²"],
  ],
  [
    ["a² + b² + 2ab", "b² + c² + 2bc"],
    ["a² + c² − 2ac", "a² + b² − 2ab"],
  ],
  "Every sum is a complete square.",
  1,
);
export const letters2iii = blackboard({
  title: "Two matrices with nine numbers",
  kid: 2,
  stages: [
    sum(
      [
        [1, data.Q2iii[0], "first"],
        [1, data.Q2iii[1], "second"],
      ],
      "sum",
    ),
  ],
  end: "Nine places, nine small sums.",
});
export const letters2iv = letters(
  "cos² x + sin² x = 1",
  [
    ["cos² x", "sin² x"],
    ["sin² x", "cos² x"],
  ],
  [
    ["sin² x", "cos² x"],
    ["cos² x", "sin² x"],
  ],
  [
    [1, 1],
    [1, 1],
  ],
  [
    ["cos² x + sin² x", "sin² x + cos² x"],
    ["sin² x + cos² x", "cos² x + sin² x"],
  ],
  "cos² x + sin² x is always 1.",
  3,
);
export const product3i = blackboard({
  title: "Product with letters",
  kid: 0,
  stages: [
    mul(
      [
        ["a", "b"],
        ["−b", "a"],
      ],
      [
        ["a", "−b"],
        ["b", "a"],
      ],
      ["first", "second", "product"],
      {
        out: [
          ["a²+b²", 0],
          [0, "a²+b²"],
        ],
        work: [
          ["a×a + b×b", "a×(−b) + b×a"],
          ["−b×a + a×b", "−b×(−b) + a×a"],
        ],
      },
    ),
  ],
  end: "Only the diagonal stays. The other places are 0.",
});
const product3 = (key: keyof typeof data.Q3, kid: number, end: string) =>
  blackboard({
    title: "Rows times columns",
    kid,
    stages: [
      mul(data.Q3[key][0], data.Q3[key][1], ["first", "second", "product"]),
    ],
    end,
  });
export const products3 = {
  ii: product3("ii", 1, "3 × 1 times 1 × 3 gives a 3 × 3 matrix."),
  iii: product3("iii", 2, "2 × 2 times 2 × 3 gives a 2 × 3 matrix."),
  iv: product3("iv", 3, "3 × 3 times 3 × 3 gives a 3 × 3 matrix."),
  v: product3("v", 4, "3 × 2 times 2 × 3 gives a 3 × 3 matrix."),
  vi: product3("vi", 0, "2 × 3 times 3 × 2 gives a 2 × 2 matrix."),
};

const four = data.Q4;
const BC = blend([1, four.B], [-1, four.C]);
const AB = blend([1, four.A], [1, four.B]);
export const sum4a = blackboard({
  title: "A + B",
  kid: 1,
  stages: [
    sum(
      [
        [1, four.A, "A"],
        [1, four.B, "B"],
      ],
      "A + B",
    ),
  ],
  end: "A + B is ready.",
});
export const sum4b = blackboard({
  title: "B − C",
  kid: 2,
  stages: [
    sum(
      [
        [1, four.B, "B"],
        [-1, four.C, "C"],
      ],
      "B − C",
    ),
  ],
  end: "B − C is ready. Minus a negative number is plus.",
});
export const sum4c = blackboard({
  title: "A + (B − C) = (A + B) − C",
  kid: 3,
  stages: [
    sum(
      [
        [1, four.A, "A"],
        [1, BC, "B − C"],
      ],
      "A + (B − C)",
    ),
    sum(
      [
        [1, AB, "A + B"],
        [-1, four.C, "C"],
      ],
      "(A + B) − C",
    ),
  ],
  end: "Both ways give the same nine numbers.",
});
export const sum5 = blackboard({
  title: "3A − 5B",
  kid: 4,
  stages: [
    sum(
      [
        [3, data.Q5.A, "A"],
        [-5, data.Q5.B, "B"],
      ],
      "3A − 5B",
    ),
  ],
  end: "All places are 0. This is the zero matrix O.",
});
export const sum6 = blackboard({
  title: "cos θ times the first, sin θ times the second",
  kid: 0,
  stages: [
    sum(
      [
        [
          "cos θ",
          [
            ["cos θ", "sin θ"],
            ["−sin θ", "cos θ"],
          ],
          "first",
        ],
        [
          "sin θ",
          [
            ["sin θ", "−cos θ"],
            ["cos θ", "sin θ"],
          ],
          "second",
        ],
      ],
      "I",
      {
        out: unit(2),
        work: [
          ["cos² θ + sin² θ", "cos θ sin θ − sin θ cos θ"],
          ["−sin θ cos θ + cos θ sin θ", "cos² θ + sin² θ"],
        ],
      },
    ),
  ],
  end: "The result is the identity matrix I.",
});
const [P7, Q7] = data.Q7.i;
export const solve7i = blackboard({
  title: "X and Y from their sum and difference",
  kid: 1,
  start: "P = X + Y and Q = X − Y are known.",
  stages: [
    sum(
      [
        ["1/2", P7, "P"],
        ["1/2", Q7, "Q"],
      ],
      "X",
    ),
    sum(
      [
        ["1/2", P7, "P"],
        ["-1/2", Q7, "Q"],
      ],
      "Y",
    ),
  ],
  end: "Half of the sum gives X, half of the difference gives Y.",
});
const [R7, S7] = data.Q7.ii;
export const solve7ii = blackboard({
  title: "X and Y from two equations",
  kid: 2,
  start: "P = 2X + 3Y and Q = 3X + 2Y are known.",
  stages: [
    sum(
      [
        ["-2/5", R7, "P"],
        ["3/5", S7, "Q"],
      ],
      "X",
    ),
    sum(
      [
        ["3/5", R7, "P"],
        ["-2/5", S7, "Q"],
      ],
      "Y",
    ),
  ],
  end: "X = (3Q − 2P)/5 and Y = (3P − 2Q)/5.",
});
export const solve8 = blackboard({
  title: "2X = P − Y",
  kid: 3,
  start: "P = 2X + Y and Y are known.",
  stages: [
    sum(
      [
        ["1/2", data.Q8.P, "P"],
        ["-1/2", data.Q8.Y, "Y"],
      ],
      "X",
    ),
  ],
  end: "Take Y away and halve: this is X.",
});
export const equal10 = same(
  "Compare after adding",
  [
    ["2 + y", 6],
    [1, "2x + 2"],
  ],
  [
    [5, 6],
    [1, 8],
  ],
  [
    [0, 0, "2 + y = 5, so y = 3"],
    [1, 1, "2x + 2 = 8, so x = 3"],
  ],
  "x = 3 and y = 3.",
  4,
);
export const equal10b = same(
  "Four equations",
  [
    ["2x + 3", "2z − 3"],
    ["2y", "2t + 6"],
  ],
  [
    [9, 15],
    [12, 18],
  ],
  [
    [0, 0, "2x + 3 = 9, so x = 3"],
    [0, 1, "2z − 3 = 15, so z = 9"],
    [1, 0, "2y = 12, so y = 6"],
    [1, 1, "2t + 6 = 18, so t = 6"],
  ],
  "x = 3, y = 6, z = 9 and t = 6.",
  0,
);
export const equal11 = same(
  "Two equations",
  [["2x − y"], ["3x + y"]],
  [[10], [5]],
  [
    [0, 0, "2x − y = 10"],
    [1, 0, "3x + y = 5. Add both: 5x = 15, x = 3"],
    [0, 0, "2×3 − y = 10, so y = −4"],
  ],
  "x = 3 and y = −4.",
  1,
);
export const equal12 = same(
  "Four letters",
  [
    ["3x", "3y"],
    ["3z", "3w"],
  ],
  [
    ["x + 4", "6 + x + y"],
    ["−1 + z + w", "2w + 3"],
  ],
  [
    [0, 0, "3x = x + 4, so x = 2"],
    [0, 1, "3y = 6 + 2 + y, so y = 4"],
    [1, 1, "3w = 2w + 3, so w = 3"],
    [1, 0, "3z = −1 + z + 3, so z = 1"],
  ],
  "x = 2, y = 4, z = 1 and w = 3.",
  2,
);
const both = (
  title: string,
  [a, b]: [Matrix, Matrix],
  end: string,
  kid: number,
) =>
  blackboard({
    title,
    kid,
    stages: [mul(a, b, ["A", "B", "AB"]), mul(b, a, ["B", "A", "BA"])],
    end,
  });
export const order14i = both(
  "AB is not BA",
  data.Q14.i,
  "Look at the first place: AB has 7, BA has 16. They are not equal.",
  3,
);
export const order14ii = both(
  "AB is not BA",
  data.Q14.ii,
  "Look at the first place: AB has 5, BA has −1. They are not equal.",
  4,
);
const S15 = product(data.Q15, data.Q15);
export const power15 = blackboard({
  title: "A² − 5A + 6I",
  kid: 0,
  stages: [
    mul(data.Q15, data.Q15, ["A", "A", "A²"]),
    sum(
      [
        [1, S15, "A²"],
        [-5, data.Q15, "A"],
        [6, unit(3), "I"],
      ],
      "result",
    ),
  ],
  end: "First the square, then the sum of three matrices.",
});
const S16 = product(data.Q16, data.Q16);
const C16 = product(S16, data.Q16);
export const power16 = blackboard({
  title: "A³ − 6A² + 7A + 2I = O",
  kid: 1,
  stages: [
    mul(data.Q16, data.Q16, ["A", "A", "A²"]),
    mul(S16, data.Q16, ["A²", "A", "A³"]),
    sum(
      [
        [1, C16, "A³"],
        [-6, S16, "A²"],
        [7, data.Q16, "A"],
        [2, unit(3), "I"],
      ],
      "O",
    ),
  ],
  end: "All nine places are 0. (Proved)",
});
export const power17 = blackboard({
  title: "A² = kA − 2I",
  kid: 2,
  stages: [
    mul(data.Q17, data.Q17, ["A", "A", "A²"]),
    {
      kind: "equal",
      left: product(data.Q17, data.Q17),
      right: [
        ["3k − 2", "−2k"],
        ["4k", "−2k − 2"],
      ],
      names: ["A²", "kA − 2I"],
      look: [
        [0, 0, "3k − 2 = 1, so k = 1"],
        [0, 1, "−2k = −2, so k = 1"],
        [1, 0, "4k = 4, so k = 1"],
        [1, 1, "−2k − 2 = −4, so k = 1"],
      ],
    },
  ],
  end: "All four places give the same number: k = 1.",
});
export const shop20 = blackboard({
  title: "Books times prices",
  kid: 3,
  start: "One row with the numbers of books, one column with the prices.",
  stages: [
    mul([[120, 96, 120]], [[80], [60], [40]], ["books", "price", "money (₹)"], {
      labels: {
        a: { cols: ["chemistry", "physics", "economics"] },
      },
    }),
  ],
  end: "9,600 + 5,760 + 4,800 = 20,160. The shop receives ₹ 20,160.",
});

/* ---------- Exercise 3.3 ---------- */

const flips = (key: keyof typeof data.T1, kid: number) =>
  blackboard({
    title: "Rows become columns",
    kid,
    start: "Take the rows one after the other, and write them as columns.",
    stages: [turn(data.T1[key], "A")],
    end: "The first row is now the first column. This is A′.",
  });
export const turn1 = {
  i: flips("i", 0),
  ii: flips("ii", 1),
  iii: flips("iii", 2),
};
const rule = (
  title: string,
  a: Matrix,
  b: Matrix,
  sign: 1 | -1,
  kid: number,
) => {
  const op = sign > 0 ? "+" : "−";
  return blackboard({
    title,
    kid,
    stages: [
      sum(
        [
          [1, a, "A"],
          [sign, b, "B"],
        ],
        `A ${op} B`,
      ),
      turn(blend([1, a], [sign, b]), `A ${op} B`),
      sum(
        [
          [1, flip(a), "A′"],
          [sign, flip(b), "B′"],
        ],
        `A′ ${op} B′`,
      ),
    ],
    end: `(A ${op} B)′ and A′ ${op} B′ are the same matrix.`,
  });
};
export const turn2 = {
  i: rule("(A + B)′ = A′ + B′", data.T2.A, data.T2.B, 1, 3),
  ii: rule("(A − B)′ = A′ − B′", data.T2.A, data.T2.B, -1, 4),
};
export const turn3 = {
  i: rule("(A + B)′ = A′ + B′", flip(data.T3s.At), data.T3s.B, 1, 0),
  ii: rule("(A − B)′ = A′ − B′", flip(data.T3s.At), data.T3s.B, -1, 1),
};
export const turn4 = blackboard({
  title: "(A + 2B)′ = A′ + 2B′",
  kid: 2,
  stages: [
    turn(data.T4.B, "B"),
    sum(
      [
        [1, data.T4.At, "A′"],
        [2, flip(data.T4.B), "B′"],
      ],
      "(A + 2B)′",
    ),
  ],
  end: "A′ is given. So only B must be turned.",
});
const reversed = (key: "i" | "ii", kid: number) => {
  const [a, b] = data.T5[key];
  return blackboard({
    title: "(AB)′ = B′A′",
    kid,
    stages: [
      mul(a, b, ["A", "B", "AB"]),
      turn(product(a, b), "AB"),
      mul(flip(b), flip(a), ["B′", "A′", "B′A′"]),
    ],
    end: "(AB)′ and B′A′ are equal. Look: the order has changed.",
  });
};
export const turn5 = { i: reversed("i", 3), ii: reversed("ii", 4) };
const spin = (a: Matrix, work: string[][], kid: number) =>
  blackboard({
    title: "A′A = I",
    kid,
    stages: [mul(flip(a), a, ["A′", "A", "A′A"], { out: unit(2), work })],
    end: "1 on the diagonal and 0 elsewhere: A′A = I.",
  });
export const turn6 = {
  i: spin(
    [
      ["cos α", "sin α"],
      ["−sin α", "cos α"],
    ],
    [
      ["cos² α + sin² α", "cos α sin α − sin α cos α"],
      ["sin α cos α − cos α sin α", "sin² α + cos² α"],
    ],
    0,
  ),
  ii: spin(
    [
      ["sin α", "cos α"],
      ["−cos α", "sin α"],
    ],
    [
      ["sin² α + cos² α", "sin α cos α − cos α sin α"],
      ["cos α sin α − sin α cos α", "cos² α + sin² α"],
    ],
    1,
  ),
};
export const mirror7 = {
  i: blackboard({
    title: "Is A symmetric?",
    kid: 2,
    start: "The yellow line is a mirror. Compare both sides.",
    stages: [mirror(data.T7.i, "A", 1)],
    end: "All pairs are equal. A = A′, so A is symmetric.",
  }),
  ii: blackboard({
    title: "Is A skew symmetric?",
    kid: 3,
    start: "The yellow line is a mirror. Now a minus sign must appear.",
    stages: [mirror(data.T7.ii, "A", -1)],
    end: "All pairs are opposite, and the diagonal is 0. A′ = −A.",
  }),
};
const S8 = data.T8;
export const mirror8 = {
  i: blackboard({
    title: "A + A′ is symmetric",
    kid: 4,
    stages: [
      sum(
        [
          [1, S8, "A"],
          [1, flip(S8), "A′"],
        ],
        "A + A′",
      ),
      mirror(blend([1, S8], [1, flip(S8)]), "A + A′", 1),
    ],
    end: "11 stands on both sides of the mirror: symmetric.",
  }),
  ii: blackboard({
    title: "A − A′ is skew symmetric",
    kid: 0,
    stages: [
      sum(
        [
          [1, S8, "A"],
          [-1, flip(S8), "A′"],
        ],
        "A − A′",
      ),
      mirror(blend([1, S8], [-1, flip(S8)]), "A − A′", -1),
    ],
    end: "−1 and 1 are opposite, and the diagonal is 0: skew symmetric.",
  }),
};
const N9: Matrix = [
  [0, "a", "b"],
  ["−a", 0, "c"],
  ["−b", "−c", 0],
];
const N9t: Matrix = [
  [0, "−a", "−b"],
  ["a", 0, "−c"],
  ["b", "c", 0],
];
export const half9 = blackboard({
  title: "Half of the sum and half of the difference",
  kid: 1,
  stages: [
    sum(
      [
        ["1/2", N9, "A"],
        ["1/2", N9t, "A′"],
      ],
      "½(A + A′)",
      {
        out: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
        ],
        work: [
          ["½ × (0 + 0)", "½ × (a − a)", "½ × (b − b)"],
          ["½ × (−a + a)", "½ × (0 + 0)", "½ × (c − c)"],
          ["½ × (−b + b)", "½ × (−c + c)", "½ × (0 + 0)"],
        ],
      },
    ),
    sum(
      [
        ["1/2", N9, "A"],
        ["-1/2", N9t, "A′"],
      ],
      "½(A − A′)",
      {
        out: N9,
        work: [
          ["½ × (0 − 0)", "½ × (a + a)", "½ × (b + b)"],
          ["½ × (−a − a)", "½ × (0 − 0)", "½ × (c + c)"],
          ["½ × (−b − b)", "½ × (−c − c)", "½ × (0 − 0)"],
        ],
      },
    ),
  ],
  end: "The first one is O. The second one is A itself, because A is skew symmetric.",
});
const split = (key: keyof typeof data.T10, kid: number) => {
  const m = data.T10[key];
  const [p, q] = [
    blend(["1/2", m], ["1/2", flip(m)]),
    blend(["1/2", m], ["-1/2", flip(m)]),
  ];
  return blackboard({
    title: "A = symmetric part + skew symmetric part",
    kid,
    stages: [
      sum(
        [
          ["1/2", m, "A"],
          ["1/2", flip(m), "A′"],
        ],
        "P",
      ),
      sum(
        [
          ["1/2", m, "A"],
          ["-1/2", flip(m), "A′"],
        ],
        "Q",
      ),
      sum(
        [
          [1, p, "P"],
          [1, q, "Q"],
        ],
        "A",
      ),
    ],
    end: "P is symmetric, Q is skew symmetric, and P + Q is A again.",
  });
};
export const split10 = {
  i: split("i", 2),
  ii: split("ii", 3),
  iii: split("iii", 4),
  iv: split("iv", 0),
};
const [S1, S2] = data.SYM;
export const skew11 = blackboard({
  title: "AB − BA for two symmetric matrices (example)",
  kid: 1,
  stages: [
    mul(S1, S2, ["A", "B", "AB"]),
    mul(S2, S1, ["B", "A", "BA"]),
    sum(
      [
        [1, product(S1, S2), "AB"],
        [-1, product(S2, S1), "BA"],
      ],
      "AB − BA",
    ),
    mirror(blend([1, product(S1, S2)], [-1, product(S2, S1)]), "AB − BA", -1),
  ],
  end: "0 on the diagonal and opposite numbers beside it: skew symmetric.",
});
export const inverse1 = blackboard({
  title: "AB = I and BA = I",
  kid: 2,
  stages: [
    mul(
      [
        [2, 3],
        [1, 2],
      ],
      [
        [2, -3],
        [-1, 2],
      ],
      ["A", "B", "AB"],
    ),
    mul(
      [
        [2, -3],
        [-1, 2],
      ],
      [
        [2, 3],
        [1, 2],
      ],
      ["B", "A", "BA"],
    ),
  ],
  end: "Both products are I. So A and B are inverse to each other.",
});

/* ---------- Miscellaneous exercise ---------- */

const sandwich = (a: Matrix, sign: 1 | -1, kid: number) => {
  const b: Matrix = [
    [1, 2],
    [0, 1],
  ];
  const ab = product(a, b);
  return blackboard({
    title: `B′AB for a ${sign > 0 ? "symmetric" : "skew symmetric"} A (example)`,
    kid,
    stages: [
      mul(a, b, ["A", "B", "AB"]),
      mul(flip(b), ab, ["B′", "AB", "B′AB"]),
      mirror(product(flip(b), ab), "B′AB", sign),
    ],
    end:
      sign > 0
        ? "Equal numbers on both sides of the mirror: symmetric like A."
        : "Opposite numbers, and 0 on the diagonal: skew symmetric like A.",
  });
};
export const misc2 = {
  sym: sandwich(
    [
      [1, 3],
      [3, 2],
    ],
    1,
    3,
  ),
  skew: sandwich(
    [
      [0, 3],
      [-3, 0],
    ],
    -1,
    4,
  ),
};
const M3: Matrix = [
  [0, "2y", "z"],
  ["x", "y", "−z"],
  ["x", "−y", "z"],
];
export const misc3 = blackboard({
  title: "A′A = I",
  kid: 0,
  stages: [
    mul(flip(M3), M3, ["A′", "A", "A′A"], {
      out: [
        ["2x²", 0, 0],
        [0, "6y²", 0],
        [0, 0, "3z²"],
      ],
      work: [
        ["0 + x² + x²", "0 + xy − xy", "0 − xz + xz"],
        ["0 + xy − xy", "4y² + y² + y²", "2yz − yz − yz"],
        ["0 − xz + xz", "2yz − yz − yz", "z² + z² + z²"],
      ],
    }),
    {
      kind: "equal",
      left: [
        ["2x²", 0, 0],
        [0, "6y²", 0],
        [0, 0, "3z²"],
      ],
      right: unit(3),
      names: ["A′A", "I"],
      look: [
        [0, 0, "2x² = 1, so x = ±1/√2"],
        [1, 1, "6y² = 1, so y = ±1/√6"],
        [2, 2, "3z² = 1, so z = ±1/√3"],
      ],
    },
  ],
  end: "The three places of the diagonal give x, y and z.",
});
const M4: Matrix = [
  [1, 2, 0],
  [2, 0, 1],
  [1, 0, 2],
];
export const misc4 = blackboard({
  title: "Three matrices in a row",
  kid: 1,
  stages: [
    mul([[1, 2, 1]], M4, ["row", "matrix", "new row"]),
    mul([[6, 2, 4]], [[0], [2], ["x"]], ["new row", "column", "number"], {
      out: [["4 + 4x"]],
      work: [["6×0 + 2×2 + 4×x"]],
    }),
  ],
  end: "4 + 4x must be 0. So x = −1.",
});
const S5 = product(data.M5, data.M5);
export const misc5 = blackboard({
  title: "A² − 5A + 7I = O",
  kid: 2,
  stages: [
    mul(data.M5, data.M5, ["A", "A", "A²"]),
    sum(
      [
        [1, S5, "A²"],
        [-5, data.M5, "A"],
        [7, unit(2), "I"],
      ],
      "O",
    ),
  ],
  end: "All four places are 0. (Proved)",
});
export const misc6 = blackboard({
  title: "Three matrices in a row",
  kid: 3,
  stages: [
    mul([["x", -5, -1]], data.Q16, ["row", "matrix", "new row"], {
      out: [["x − 2", -10, "2x − 8"]],
      work: [["x×1 − 5×0 − 1×2", "x×0 − 5×2 − 1×0", "x×2 − 5×1 − 1×3"]],
    }),
    mul(
      [["x − 2", -10, "2x − 8"]],
      [["x"], [4], [1]],
      ["new row", "column", "number"],
      {
        out: [["x² − 48"]],
        work: [["(x−2)×x − 10×4 + (2x−8)×1"]],
      },
    ),
  ],
  end: "x² − 48 must be 0. So x = ±√48 = ±4√3.",
});
const market = (which: "price" | "cost", kid: number) =>
  blackboard({
    title: which === "price" ? "Sales times prices" : "Sales times costs",
    kid,
    start: "Each market is a row. The prices are a column.",
    stages: [
      mul(
        data.M7.sales,
        data.M7[which],
        ["sales", which === "price" ? "price ₹" : "cost ₹", "money (₹)"],
        {
          labels: {
            a: { rows: ["Market I", "Market II"], cols: ["x", "y", "z"] },
          },
        },
      ),
      ...(which === "cost"
        ? [
            sum(
              [
                [1, product(data.M7.sales, data.M7.price), "money in"],
                [-1, product(data.M7.sales, data.M7.cost), "costs"],
              ],
              "profit",
            ),
          ]
        : []),
    ],
    end:
      which === "price"
        ? "Market I brings ₹ 46,000 and market II brings ₹ 53,000."
        : "The profit is ₹ 15,000 in market I and ₹ 17,000 in market II.",
  });
export const misc7 = { a: market("price", 4), b: market("cost", 0) };
const M8: Matrix = [
  [1, 2, 3],
  [4, 5, 6],
];
export const misc8 = blackboard({
  title: "X times the matrix",
  kid: 1,
  start: "X has two rows and two columns: the letters a, b, c, d.",
  stages: [
    mul(
      [
        ["a", "b"],
        ["c", "d"],
      ],
      M8,
      ["X", "matrix", "product"],
      {
        out: [
          ["a + 4b", "2a + 5b", "3a + 6b"],
          ["c + 4d", "2c + 5d", "3c + 6d"],
        ],
        work: [
          ["a×1 + b×4", "a×2 + b×5", "a×3 + b×6"],
          ["c×1 + d×4", "c×2 + d×5", "c×3 + d×6"],
        ],
      },
    ),
    {
      kind: "equal",
      left: [
        ["a + 4b", "2a + 5b", "3a + 6b"],
        ["c + 4d", "2c + 5d", "3c + 6d"],
      ],
      right: [
        [-7, -8, -9],
        [2, 4, 6],
      ],
      names: ["product", "given"],
      look: [
        [0, 0, "a + 4b = −7"],
        [0, 1, "2a + 5b = −8, so b = −2 and a = 1"],
        [1, 0, "c + 4d = 2"],
        [1, 1, "2c + 5d = 4, so d = 0 and c = 2"],
      ],
    },
    mul(
      [
        [1, -2],
        [2, 0],
      ],
      M8,
      ["X", "matrix", "check"],
    ),
  ],
  end: "The check gives the wanted matrix. X is right.",
});
export const misc9 = blackboard({
  title: "A² = I",
  kid: 2,
  stages: [
    mul(
      [
        ["α", "β"],
        ["γ", "−α"],
      ],
      [
        ["α", "β"],
        ["γ", "−α"],
      ],
      ["A", "A", "A²"],
      {
        out: [
          ["α²+βγ", 0],
          [0, "α²+βγ"],
        ],
        work: [
          ["α×α + β×γ", "α×β − β×α"],
          ["γ×α − α×γ", "γ×β + α×α"],
        ],
      },
    ),
    {
      kind: "equal",
      left: [
        ["α²+βγ", 0],
        [0, "α²+βγ"],
      ],
      right: unit(2),
      names: ["A²", "I"],
      look: [[0, 0, "α² + βγ = 1"]],
    },
  ],
  end: "α² + βγ = 1. This is the same as 1 − α² − βγ = 0.",
});
const I_A = blend([1, unit(2)], [1, data.IDEM]);
const I_A2 = product(I_A, I_A);
export const misc11 = blackboard({
  title: "(I + A)³ − 7A for an A with A² = A (example)",
  kid: 3,
  stages: [
    mul(data.IDEM, data.IDEM, ["A", "A", "A²"]),
    sum(
      [
        [1, unit(2), "I"],
        [1, data.IDEM, "A"],
      ],
      "I + A",
    ),
    mul(I_A, I_A, ["I + A", "I + A", "(I + A)²"]),
    mul(I_A2, I_A, ["(I + A)²", "I + A", "(I + A)³"]),
    sum(
      [
        [1, product(I_A2, I_A), "(I + A)³"],
        [-7, data.IDEM, "A"],
      ],
      "I",
    ),
  ],
  end: "In the example the result is I. The proof shows it for every such A.",
});
