import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const real = "real" as const;

relation(
  "find-the-constant",
  "1.1",
  "Find C: the road goes through a point",
  "F(x) = xⁿ⁺¹/(n + 1) + C has the slope xⁿ. One point (p, q) of the road tells the height C.",
  [
    [
      ["C", "Constant C", -8, undefined, real],
      tex`q-\frac{p^{n+1}}{n+1}`,
      (v) => v.q - v.p ** (v.n + 1) / (v.n + 1),
    ],
    [
      ["q", "Height q", 1, [-20, 20, 1], real],
      tex`\frac{p^{n+1}}{n+1}+C`,
      (v) => v.p ** (v.n + 1) / (v.n + 1) + v.C,
    ],
    [["p", "Place p", 3, [-5, 5, 0.5], real]],
    [["n", "Power n", 2, [1, 5, 1]]],
  ],
  { graph: "Constant C vs place p" },
);
relation(
  "area-of-a-power",
  "4.1",
  "Definite integral of xⁿ",
  "Value at the upper border minus value at the lower border.",
  [
    [
      ["I", "Integral I", 9, undefined, real],
      tex`\frac{b^{n+1}-a^{n+1}}{n+1}`,
      (v) => (v.b ** (v.n + 1) - v.a ** (v.n + 1)) / (v.n + 1),
    ],
    [["a", "Lower border a", 0, [-4, 4, 0.5], real]],
    [["b", "Upper border b", 3, [-4, 4, 0.5], real]],
    [["n", "Power n", 2, [1, 5, 1]]],
  ],
  { graph: "Integral vs upper border b" },
);
relation(
  "split-a-fraction",
  "3.1",
  "Partial fractions: find A and B",
  "(px + q) over (x − a)(x − b) becomes A/(x − a) + B/(x − b). Put in x = a, then only A is left.",
  [
    [
      ["A", "Number A", -1, undefined, real],
      tex`\frac{pa+q}{a-b}`,
      (v) => (v.p * v.a + v.q) / (v.a - v.b),
    ],
    [
      ["B", "Number B", 2, undefined, real],
      tex`\frac{pb+q}{b-a}`,
      (v) => (v.p * v.b + v.q) / (v.b - v.a),
    ],
    [["p", "Number p", 1, [-6, 6, 1], real]],
    [["q", "Number q", 0, [-6, 6, 1], real]],
    [["a", "Place a", -1, [-6, 6, 0.5], real]],
    [["b", "Place b", -2, [-6, 6, 0.5], real]],
  ],
  { graph: "Number A vs place a" },
);

export { experiments, modes };
export const integrationFormulas = widgets();
