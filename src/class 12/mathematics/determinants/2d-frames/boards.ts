import { blackboard, type Stage } from "../../shared/blackboard";
import {
  adjoint,
  blend,
  determinant,
  inverse,
  over,
  product,
  show,
  unit,
  zero,
  type Entry,
  type Matrix,
} from "../../shared/matrix";
import * as data from "../data";

/* Blackboards of chapter 4. */

type Along = ["row" | "col", number];
const cross = (
  m: Matrix,
  name: string,
  work?: [string, string, string],
): Stage => ({ kind: "cross", m, name, work });
const expand = (
  m: Matrix,
  name: string,
  along: Along,
  work?: [string, string][],
): Stage => ({ kind: "expand", m, name, along, work });
const mul = (a: Matrix, b: Matrix, names: [string, string, string]): Stage => ({
  kind: "product",
  a,
  b,
  names,
});
const swap = (m: Matrix, name = "A"): Stage => ({ kind: "swap", m, name });
const cofactors = (m: Matrix, name = "A"): Stage => ({
  kind: "cofactor",
  m,
  name,
  show: "cofactor",
});
const turn = (m: Matrix, name: string): Stage => ({ kind: "turn", m, name });
/** Cofactors: the adjoint matrix is this matrix turned. */
const cofactorMatrix = (m: Matrix) =>
  adjoint(m)[0].map((_, i) => adjoint(m).map((row) => row[i]));
/** Every entry divided by the determinant. */
const divide = (m: Matrix, d: Entry, before: string, name: string): Stage => ({
  kind: "sum",
  terms: [{ k: over(1, d), m, name: before }],
  name,
  say: `Divide every number by ${show(d)}.`,
  work: m.map((row) =>
    row.map(
      (e) =>
        `${show(e)} ÷ ${String(d).startsWith("-") ? `(${show(d)})` : show(d)}`,
    ),
  ),
});

/* ---------- Exercise 4.1 ---------- */

export const cross1 = blackboard({
  title: "Two ropes over the numbers",
  kid: 0,
  start: "Each rope connects two numbers. Multiply the numbers of a rope.",
  stages: [
    cross(
      [
        [2, 4],
        [-5, -1],
      ],
      "Δ",
    ),
  ],
  end: "Green minus pink: the determinant is 18.",
});
export const cross2ii = blackboard({
  title: "Two ropes, with letters",
  kid: 1,
  stages: [
    cross(
      [
        ["x²−x+1", "x−1"],
        ["x+1", "x+1"],
      ],
      "Δ",
      [
        "(x²−x+1)(x+1) = x³ + 1",
        "(x−1)(x+1) = x² − 1",
        "x³ + 1 − (x² − 1) = x³ − x² + 2",
      ],
    ),
  ],
  end: "Green minus pink: the determinant is x³ − x² + 2.",
});
export const triple4 = blackboard({
  title: "|A|, and then |3A|",
  kid: 2,
  stages: [
    expand(data.D4, "|A|", ["col", 0]),
    expand(data.D4x3, "|3A|", ["col", 0]),
  ],
  end: "|A| = 4 and |3A| = 108. This is 27 times as much.",
});
const expand5 = (m: Matrix, along: Along, end: string, kid: number) =>
  blackboard({
    title: `Expand along ${along[0] === "row" ? "row" : "column"} ${along[1] + 1}`,
    kid,
    stages: [expand(m, "Δ", along)],
    end,
  });
export const expand5i = expand5(
  data.D5.i,
  ["row", 1],
  "Row 2 has two zeros. So only one part is left: Δ = −12.",
  3,
);
export const expand5ii = expand5(
  data.D5.ii,
  ["row", 0],
  "Three parts, one sum: Δ = 46.",
  4,
);
export const expand5iii = expand5(
  data.D5.iii,
  ["row", 0],
  "6 and −6 cancel. Δ = 0.",
  0,
);
export const expand5iv = expand5(
  data.D5.iv,
  ["col", 0],
  "Column 1 has a zero. Δ = −10 + 15 = 5.",
  1,
);
export const expand6 = blackboard({
  title: "Expand |A| along row 1",
  kid: 2,
  stages: [expand(data.D6, "|A|", ["row", 0])],
  end: "3 + 3 − 6 = 0. So |A| = 0, and A is singular.",
});

/* ---------- Exercise 4.3 ---------- */

const both = (m: Matrix, kid: number, minors?: Matrix) =>
  blackboard({
    title: "Cover a row and a column",
    kid,
    start:
      "Choose a yellow number. Cover its row and its column. What is left gives the minor.",
    stages: [{ kind: "cofactor", m, name: "Δ", show: "both", minors }],
    end: "Minor and cofactor are equal, or they differ only in the sign.",
  });
export const minors1i = both(data.M1, 0);
export const minors1ii = both(
  [
    ["a", "c"],
    ["b", "d"],
  ],
  1,
  [
    ["d", "b"],
    ["c", "a"],
  ],
);
export const minors2i = both(data.M2i, 2);
export const minors2ii = both(data.M2ii, 3);
export const second3 = blackboard({
  title: "Expand along the second row",
  kid: 4,
  stages: [expand(data.M3, "Δ", ["row", 1])],
  end: "2 · 7 + 0 + 1 · (−7) = 7.",
});
export const third4 = blackboard({
  title: "Expand along the third column",
  kid: 0,
  stages: [
    expand(
      [
        [1, "x", "yz"],
        [1, "y", "zx"],
        [1, "z", "xy"],
      ],
      "Δ",
      ["col", 2],
      [
        ["yz (z − y)", "yz² − y²z"],
        ["− zx (z − x)", "zx² − z²x"],
        ["xy (y − x)", "xy² − x²y"],
        ["Sum", "(x−y)(y−z)(z−x)"],
      ],
    ),
  ],
  end: "The sum of the six products is (x − y)(y − z)(z − x).",
});

/* ---------- Exercise 4.4 ---------- */

export const adjoint1 = blackboard({
  title: "Adjoint of a 2 × 2 matrix",
  kid: 1,
  stages: [swap(data.A1)],
  end: "Swap 1 and 4, change the signs of 2 and 3. This is adj A.",
});
export const adjoint2 = blackboard({
  title: "Cofactors first, then turn",
  kid: 2,
  stages: [cofactors(data.A2), turn(cofactorMatrix(data.A2), "C")],
  end: "The cofactors were turned: rows became columns. This is adj A.",
});
export const verify3 = blackboard({
  title: "A · adj A and adj A · A",
  kid: 3,
  stages: [
    cross(data.A3, "|A|"),
    swap(data.A3),
    mul(data.A3, adjoint(data.A3), ["A", "adj A", "A · adj A"]),
    mul(adjoint(data.A3), data.A3, ["adj A", "A", "adj A · A"]),
  ],
  end: "|A| = 0. Both products are the zero matrix, and |A| I is also O.",
});
export const verify4 = blackboard({
  title: "A · adj A and adj A · A",
  kid: 4,
  stages: [
    expand(data.A4, "|A|", ["col", 1]),
    mul(data.A4, adjoint(data.A4), ["A", "adj A", "A · adj A"]),
    mul(adjoint(data.A4), data.A4, ["adj A", "A", "adj A · A"]),
  ],
  end: "Both products have 11 on the diagonal: 11 · I = |A| I.",
});
const inverse2 = (m: Matrix, kid: number) =>
  blackboard({
    title: "Determinant, swap, divide, test",
    kid,
    stages: [
      cross(m, "|A|"),
      swap(m),
      divide(adjoint(m), determinant(m), "adj A", "A⁻¹"),
      mul(m, inverse(m), ["A", "A⁻¹", "I"]),
    ],
    end: "A times A⁻¹ is the identity matrix. The inverse is right.",
  });
export const inverse5 = inverse2(data.A5, 0);
export const inverse6 = inverse2(data.A6, 1);
const inverse3 = (m: Matrix, along: Along, kid: number) =>
  blackboard({
    title: "Determinant, cofactors, turn, divide",
    kid,
    stages: [
      expand(m, "|A|", along),
      cofactors(m),
      turn(cofactorMatrix(m), "C"),
      divide(adjoint(m), determinant(m), "adj A", "A⁻¹"),
    ],
    end: "Every entry of adj A is divided by |A|. This is A⁻¹.",
  });
export const inverse7 = inverse3(data.A7, ["col", 0], 2);
export const inverse8 = inverse3(data.A8, ["row", 0], 3);
export const inverse9 = inverse3(data.A9, ["row", 1], 4);
export const inverse10 = inverse3(data.A10, ["col", 0], 0);

const AB12 = product(data.A12, data.B12);
export const reverse12 = blackboard({
  title: "(AB)⁻¹ and B⁻¹A⁻¹",
  kid: 1,
  stages: [
    mul(data.A12, data.B12, ["A", "B", "AB"]),
    cross(AB12, "|AB|"),
    divide(adjoint(AB12), determinant(AB12), "adj (AB)", "(AB)⁻¹"),
    mul(inverse(data.B12), inverse(data.A12), ["B⁻¹", "A⁻¹", "B⁻¹A⁻¹"]),
  ],
  end: "Both ways give the same four numbers.",
});
const { A13, A14, A15, A16 } = data;
const sq = (m: Matrix) => product(m, m);
const sum = (terms: [Entry, Matrix, string][], name: string): Stage => ({
  kind: "sum",
  terms: terms.map(([k, m, n]) => ({ k, m, name: n })),
  name,
});
/** Inverse from an equation: a sum that is divided at the end. */
const divided = (terms: [Entry, Matrix][], d: Entry, before: string): Stage =>
  divide(blend(...terms), d, before, "A⁻¹");
export const equation13 = blackboard({
  title: "A² − 5A + 7I = O, and then A⁻¹",
  kid: 2,
  stages: [
    mul(A13, A13, ["A", "A", "A²"]),
    sum(
      [
        [1, sq(A13), "A²"],
        [-5, A13, "A"],
        [7, unit(2), "I"],
      ],
      "all zero",
    ),
    divided(
      [
        [5, unit(2)],
        [-1, A13],
      ],
      7,
      "5I − A",
    ),
  ],
  end: "The equation gives the inverse without cofactors: A⁻¹ = (5I − A)/7.",
});
export const equation14 = blackboard({
  title: "Find a and b in A² + aA + bI = O",
  kid: 3,
  stages: [
    mul(A14, A14, ["A", "A", "A²"]),
    {
      kind: "equal",
      left: [
        ["11+3a+b", "8+2a"],
        ["4+a", "3+a+b"],
      ],
      right: zero(2),
      names: ["A² + aA + bI", "O"],
      look: [
        [0, 1, "8 + 2a = 0, so a = −4"],
        [1, 0, "4 + a = 0: a = −4 fits"],
        [1, 1, "3 − 4 + b = 0, so b = 1"],
        [0, 0, "11 − 12 + 1 = 0: fits"],
      ],
    },
  ],
  end: "a = −4 and b = 1.",
});
const cubic = (
  m: Matrix,
  [p, q, r]: [number, number, number],
  names: [string, string],
  kid: number,
) =>
  blackboard({
    title: `${names[0]} = O, and then A⁻¹`,
    kid,
    stages: [
      mul(m, m, ["A", "A", "A²"]),
      mul(sq(m), m, ["A²", "A", "A³"]),
      sum(
        [
          [1, product(sq(m), m), "A³"],
          [p, sq(m), "A²"],
          [q, m, "A"],
          [r, unit(3), "I"],
        ],
        "all zero",
      ),
      divided(
        [
          [1, sq(m)],
          [p, m],
          [q, unit(3)],
        ],
        -r,
        names[1],
      ),
    ],
    end: "All nine places are 0. And the equation gives A⁻¹ without cofactors.",
  });
export const equation15 = cubic(
  A15,
  [-6, 5, 11],
  ["A³ − 6A² + 5A + 11I", "A² − 6A + 5I"],
  4,
);
export const equation16 = cubic(
  A16,
  [-6, 9, -4],
  ["A³ − 6A² + 9A − 4I", "A² − 6A + 9I"],
  0,
);

/* ---------- Exercise 4.5 ---------- */

export const letters4 = blackboard({
  title: "Is |A| zero?",
  kid: 1,
  stages: [
    expand(
      [
        [1, 1, 1],
        [2, 3, 2],
        ["a", "a", "2a"],
      ],
      "|A|",
      ["row", 0],
      [
        ["1 (6a − 2a)", "4a"],
        ["− 1 (4a − 2a)", "−2a"],
        ["1 (2a − 3a)", "−a"],
        ["4a − 2a − a", "a"],
      ],
    ),
  ],
  end: "|A| = a. For a ≠ 0 the system is consistent, with one solution.",
});
export const none5 = blackboard({
  title: "|A| = 0: look at adj A · B",
  kid: 2,
  stages: [
    expand(data.S5[0], "|A|", ["col", 0]),
    mul(adjoint(data.S5[0]), data.S5[1], ["adj A", "B", "adj A · B"]),
  ],
  end: "|A| = 0, but adj A · B is not the zero matrix. So there is no solution.",
});
export const one6 = blackboard({
  title: "Is |A| zero?",
  kid: 3,
  stages: [expand(data.S6[0], "|A|", ["row", 0])],
  end: "|A| = 51. This is not 0, so there is exactly one solution.",
});

const solution = ([a, b]: data.System) =>
  product(inverse(a), b).map(([e]) => e);
const test = ([a, b]: data.System, names: string[]): Stage => ({
  kind: "test",
  names,
  values: solution([a, b]),
  equations: a.map((row, i) => ({ a: row, b: b[i][0] })),
});
const solveBoard = (
  system: data.System,
  along: Along | null,
  kid: number,
  names = along ? ["x", "y", "z"] : ["x", "y"],
  first: Stage[] = [],
) => {
  const [a, b] = system;
  const d = determinant(a);
  return blackboard({
    title: "X = A⁻¹B in small steps",
    kid,
    stages: [
      along ? expand(a, "|A|", along) : cross(a, "|A|"),
      ...first,
      ...(along ? [] : [swap(a)]),
      mul(adjoint(a), b, ["adj A", "B", "adj A · B"]),
      divide(product(adjoint(a), b), d, "adj A · B", "X"),
      test(system, names),
    ],
    end: `The solution is ${solution(system)
      .map((e, i) => `${names[i]} = ${show(e)}`)
      .join(", ")}.`,
  });
};
export const solve7 = solveBoard(data.S7, null, 0);
export const solve10 = solveBoard(data.S10, null, 3);
export const solve11 = solveBoard(data.S11, ["col", 0], 4);
export const solve12 = solveBoard(data.S12, ["row", 0], 0);
export const solve13 = solveBoard(data.S13, ["row", 0], 1);
export const solve14 = solveBoard(data.S14, ["row", 0], 2);
export const solve15 = solveBoard(data.S15, ["row", 0], 3, undefined, [
  cofactors(data.S15[0]),
]);

/* ---------- Miscellaneous exercise ---------- */

export const reverse3 = blackboard({
  title: "First B⁻¹, then B⁻¹A⁻¹",
  kid: 4,
  stages: [
    expand(data.N3b, "|B|", ["row", 1]),
    cofactors(data.N3b, "B"),
    turn(cofactorMatrix(data.N3b), "C"),
    mul(inverse(data.N3b), data.N3inv, ["B⁻¹", "A⁻¹", "(AB)⁻¹"]),
  ],
  end: "B⁻¹ times A⁻¹ is the inverse of AB.",
});
const adj4 = adjoint(data.N4);
export const both4i = blackboard({
  title: "(adj A)⁻¹ and adj (A⁻¹)",
  kid: 0,
  stages: [
    cofactors(data.N4),
    cofactors(adj4, "adj A"),
    divide(adjoint(adj4), determinant(adj4), "adj (adj A)", "(adj A)⁻¹"),
    cofactors(inverse(data.N4), "A⁻¹"),
  ],
  end: "Both results are the same matrix. It is symmetric, so turning it changes nothing.",
});
export const twice4ii = blackboard({
  title: "The inverse of A⁻¹ is A",
  kid: 1,
  stages: [
    divide(adj4, determinant(data.N4), "adj A", "A⁻¹"),
    mul(inverse(data.N4), data.N4, ["A⁻¹", "A", "I"]),
  ],
  end: "A⁻¹ · A = I. So A undoes A⁻¹: the inverse of A⁻¹ is A.",
});
export const letters5 = blackboard({
  title: "Expand along row 1, with letters",
  kid: 2,
  stages: [
    expand(
      [
        ["x", "y", "x+y"],
        ["y", "x+y", "x"],
        ["x+y", "x", "y"],
      ],
      "Δ",
      ["row", 0],
      [
        ["x (xy + y² − x²)", "x²y + xy² − x³"],
        ["− y (y² − x² − xy)", "x²y + xy² − y³"],
        ["(x+y)(−x² − xy − y²)", "−x³ − 2x²y − 2xy² − y³"],
        ["Sum", "−2x³ − 2y³"],
      ],
    ),
  ],
  end: "All parts with x²y and xy² cancel. Δ = −2(x³ + y³).",
});
export const solve7m = solveBoard(data.N7, ["row", 0], 3, ["p", "q", "r"]);
const line = (a: string, i: number) => [0, 1, 2].map((j) => (i === j ? a : 0));
export const diagonal8 = blackboard({
  title: "Test answer (A): A · A⁻¹",
  kid: 4,
  stages: [
    {
      kind: "product",
      a: [line("x", 0), line("y", 1), line("z", 2)],
      b: [line("1/x", 0), line("1/y", 1), line("1/z", 2)],
      names: ["A", "answer (A)", "I"],
      out: unit(3),
      work: [0, 1, 2].map((i) =>
        [0, 1, 2].map((j) =>
          i === j ? `${"xyz"[i]} · 1/${"xyz"[i]}` : "0 + 0 + 0",
        ),
      ),
    },
  ],
  end: "The product is the identity matrix. So answer (A) is right.",
});
