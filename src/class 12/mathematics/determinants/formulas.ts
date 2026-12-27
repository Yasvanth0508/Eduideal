import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const real = "real" as const;

relation(
  "two-by-two",
  "1.1",
  "Determinant of a 2 × 2 matrix",
  "Main diagonal minus the other diagonal. The numbers a and b stand on top, c and d below.",
  [
    [
      ["D", "Determinant Δ", 18, undefined, real],
      tex`ad-bc`,
      (v) => v.a * v.d - v.b * v.c,
    ],
    [
      ["a", "Top left: a", 2, [-6, 6, 1], real],
      tex`\frac{\Delta+bc}{d}`,
      (v) => (v.D + v.b * v.c) / v.d,
    ],
    [["b", "Top right: b", 4, [-6, 6, 1], real]],
    [["c", "Bottom left: c", -5, [-6, 6, 1], real]],
    [
      ["d", "Bottom right: d", -1, [-6, 6, 1], real],
      tex`\frac{\Delta+bc}{a}`,
      (v) => (v.D + v.b * v.c) / v.a,
    ],
  ],
  { graph: "Δ vs number a" },
);
relation(
  "triangle-area",
  "1.4",
  "Area of a triangle from its corners",
  "One corner is (0, 0). If the result is negative, take it without the minus sign.",
  [
    [
      ["A", "Area (with sign)", 11, undefined, real],
      tex`\tfrac12(x_2y_3-x_3y_2)`,
      (v) => (v.p * v.s - v.r * v.q) / 2,
    ],
    [
      ["p", "x₂", 6, [-8, 8, 1], real],
      tex`\frac{2A+x_3y_2}{y_3}`,
      (v) => (2 * v.A + v.r * v.q) / v.s,
    ],
    [["q", "y₂", 1, [-8, 8, 1], real]],
    [["r", "x₃", 2, [-8, 8, 1], real]],
    [
      ["s", "y₃", 4, [-8, 8, 1], real],
      tex`\frac{2A+x_3y_2}{x_2}`,
      (v) => (2 * v.A + v.r * v.q) / v.p,
    ],
  ],
  { graph: "Area vs x₂" },
);
relation(
  "scaled-determinant",
  "1.3",
  "A number times a 3 × 3 matrix",
  "The number k comes out of each of the three rows. So the determinant grows with k³.",
  [
    [["D", "|kA|", 108, undefined, real], tex`k^3|A|`, (v) => v.k ** 3 * v.d],
    [
      ["k", "Number k", 3, [-4, 4, 0.5], real],
      tex`\sqrt[3]{\frac{|kA|}{|A|}}`,
      (v) => Math.cbrt(v.D / v.d),
    ],
    [
      ["d", "|A|", 4, [-10, 10, 1], real],
      tex`\frac{|kA|}{k^3}`,
      (v) => v.D / v.k ** 3,
    ],
  ],
  { graph: "|kA| vs k" },
);

export { experiments, modes };
export const determinantsFormulas = widgets();
