import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const real = "real" as const;

ratio(
  "matrix-size",
  "1.1",
  "How many entries does a matrix have?",
  "Rows times columns. From the number of entries and the rows you get the columns. Only whole numbers make sense.",
  ["N", "Number of entries", 24],
  [
    ["m", "Rows m", 4, [1, 24, 1]],
    ["n", "Columns n", 6, [1, 24, 1]],
  ],
  [],
  { graph: "Entries vs rows" },
);
relation(
  "row-column",
  "2.2",
  "Row times column",
  "First times first, second times second, then add. This is one entry of a product.",
  [
    [
      ["c", "Entry of the product", 26, undefined, real],
      tex`ap+bq`,
      (v) => v.a * v.p + v.b * v.q,
    ],
    [["a", "Row: first number a", 2, [-6, 6, 1], real]],
    [["b", "Row: second number b", 4, [-6, 6, 1], real]],
    [["p", "Column: first number p", 3, [-6, 6, 1], real]],
    [
      ["q", "Column: second number q", 5, [-6, 6, 1], real],
      tex`\frac{c-ap}{b}`,
      (v) => (v.c - v.a * v.p) / v.b,
    ],
  ],
  { graph: "Entry vs number a" },
);
relation(
  "two-bonds",
  "2.2",
  "Divide money between two bonds",
  "The more money goes to the bond with the lower rate, the smaller is the interest.",
  [
    [
      ["I", "Interest in a year (₹)", 1800],
      tex`\frac{px+q(T-x)}{100}`,
      (v) => (v.p * v.x + v.q * (v.T - v.x)) / 100,
    ],
    [
      [
        "x",
        "Money in the first bond (₹)",
        15000,
        [0, 30000, 1000],
        "nonnegative",
      ],
      tex`\frac{qT-100I}{q-p}`,
      (v) => (v.q * v.T - 100 * v.I) / (v.q - v.p),
    ],
    [["p", "First rate (%)", 5, [1, 6, 0.5]]],
    [["q", "Second rate (%)", 7, [6.5, 12, 0.5]]],
    [["T", "Money together (₹)", 30000, [30000, 60000, 5000]]],
  ],
  { graph: "Interest vs money in the first bond" },
);

export { experiments, modes };
export const matricesFormulas = widgets();
