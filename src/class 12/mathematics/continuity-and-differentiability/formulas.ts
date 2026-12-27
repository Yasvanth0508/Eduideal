import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const real = "real" as const;

relation(
  "close-the-road",
  "1.2",
  "Close the road: ax + b meets cx + d",
  "Both rules must give the same height at the place x₀. Then the function is continuous there.",
  [
    [
      ["a", "Left road: a", 2, undefined, real],
      tex`\frac{cx_0+d-b}{x_0}`,
      (v) => (v.c * v.x + v.d - v.b) / v.x,
    ],
    [
      ["b", "Left road: b", 1, [-8, 8, 1], real],
      tex`cx_0+d-ax_0`,
      (v) => v.c * v.x + v.d - v.a * v.x,
    ],
    [["c", "Right road: c", 3, [-5, 5, 0.5], real]],
    [["d", "Right road: d", -4, [-12, 12, 1], real]],
    [["x", "Place x₀", 5, [1, 10, 0.5], real]],
  ],
  { graph: "a vs place x₀" },
);
relation(
  "chain-rule",
  "2.2",
  "Chain rule for (ax + b)ⁿ",
  "Outside is the power, inside is ax + b. The inside gives the factor a.",
  [
    [
      ["D", "Slope dy/dx", 54, undefined, real],
      tex`n\,a\,(ax+b)^{n-1}`,
      (v) => v.n * v.a * (v.a * v.x + v.b) ** (v.n - 1),
    ],
    [["a", "Number a", 2, [-4, 4, 0.5], real]],
    [["b", "Number b", 1, [-6, 6, 1], real]],
    [["n", "Power n", 3, [1, 5, 1]]],
    [["x", "Place x", 1, [-4, 4, 0.25], real]],
  ],
  { graph: "Slope vs place x" },
);
relation(
  "two-speeds",
  "3.2",
  "Slope from two speeds",
  "Speed upwards divided by speed to the right. This is the slope of a path that is given with t.",
  [
    [
      ["m", "Slope dy/dx", 1.5, undefined, real],
      tex`\frac{q}{p}`,
      (v) => v.q / v.p,
    ],
    [
      ["p", "dx/dt = p", 4, [-10, 10, 0.5], real],
      tex`\frac{q}{dy/dx}`,
      (v) => v.q / v.m,
    ],
    [
      ["q", "dy/dt = q", 6, [-10, 10, 0.5], real],
      tex`p\cdot\frac{dy}{dx}`,
      (v) => v.p * v.m,
    ],
  ],
  { graph: "Slope vs dx/dt" },
);

export { experiments, modes };
export const continuityFormulas = widgets();
