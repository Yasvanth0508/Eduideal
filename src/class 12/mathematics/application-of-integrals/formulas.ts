import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const { PI, cos, acos, cbrt } = Math;
const real = "real" as const;

relation(
  "power-area",
  "1.2",
  "Area under a power curve",
  "The region lies under y = xⁿ between x = a and x = b. The further to the right, the faster the area grows.",
  [
    [
      ["A", "Area (square units)", 2.3333],
      tex`\frac{b^{n+1}-a^{n+1}}{n+1}`,
      (v) => (v.b ** (v.n + 1) - v.a ** (v.n + 1)) / (v.n + 1),
    ],
    [
      ["b", "Right end b", 2, [1, 6, 0.1]],
      tex`\left[(n+1)A+a^{n+1}\right]^{\frac{1}{n+1}}`,
      (v) => ((v.n + 1) * v.A + v.a ** (v.n + 1)) ** (1 / (v.n + 1)),
    ],
    [["a", "Left end a", 1, [0, 1, 0.1], "nonnegative"]],
    [["n", "Power n", 2, [1, 4, 1]]],
  ],
  { graph: "Area vs right end b" },
);
relation(
  "parabola-area",
  "1.3",
  "Parabola y² = 4ax up to the line y = k",
  "The region lies between the curve, the y-axis and the line y = k. Double the height gives 8 times the area.",
  [
    [
      ["A", "Area (square units)", 2.25],
      tex`\frac{k^{3}}{12a}`,
      (v) => v.k ** 3 / (12 * v.a),
    ],
    [
      ["k", "Height of the line k", 3, [0.5, 8, 0.1]],
      tex`\sqrt[3]{12aA}`,
      (v) => cbrt(12 * v.a * v.A),
    ],
    [
      ["a", "Number a of the parabola", 1, [0.5, 5, 0.1]],
      tex`\frac{k^{3}}{12A}`,
      (v) => v.k ** 3 / (12 * v.A),
    ],
  ],
  { graph: "Area vs height of the line" },
);
ratio(
  "ellipse-area",
  "1.4",
  "Area of an ellipse",
  "For a = b the ellipse is a circle and the area is πr².",
  ["A", "Area (square units)", 37.7],
  [
    ["a", "Half axis a", 4, [0.5, 10, 0.1]],
    ["b", "Half axis b", 3, [0.5, 10, 0.1]],
  ],
  [],
  {
    scale: PI,
    constant: [tex`\pi\,`],
    graph: "Area vs half axis a",
  },
);
relation(
  "sine-area",
  "2.1",
  "Area under the sine curve from 0 to b",
  "Up to b = π the curve is above the axis, and the area grows to 2. The next part, from π to 2π, has the same area.",
  [
    [
      ["A", "Area (square units)", 1, undefined, real],
      tex`1-\cos b`,
      (v) => 1 - cos(v.b),
    ],
    [
      ["b", "Right end b (0 to π)", 1.5708, [0, 3.14, 0.02], "nonnegative"],
      tex`\cos^{-1}(1-A)`,
      (v) => acos(1 - v.A),
    ],
  ],
  { graph: "Area vs right end b" },
);

export { experiments, modes };
export const integralsFormulas = widgets();
