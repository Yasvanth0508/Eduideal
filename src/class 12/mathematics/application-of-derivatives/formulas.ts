import { studio, type Quantity } from "../../physics/shared/studio";

const { experiments, modes, relation, ratio, widgets } = studio();
const tex = String.raw;
const PI = Math.PI;
/** Rate of one quantity with respect to another: rate("A", "t") is dA/dt. */
const rate = (y: string, x = "t") => tex`\frac{d${y}}{d${x}}`;
const [dA, dC, dV, dS, dr, dx, dh] = ["A", "C", "V", "S", "r", "x", "h"].map(
  (y) => rate(y),
);
const radius = (value: number, most: number): Quantity => [
  "r",
  "Radius (cm)",
  value,
  [0.1, most, 0.1],
];
const real = "real" as const;

relation(
  "area-by-radius",
  "1.1",
  "Area of a circle, changing with r",
  "The rate is the length of the edge. A larger circle gets a longer ring for the same small step of the radius.",
  [
    [
      [rate("A", "r"), "Rate of the area (cm²/cm)", 18.85],
      tex`2\pi r`,
      (v) => 2 * PI * v.r,
    ],
    [
      radius(3, 12),
      tex`\frac{1}{2\pi}\,\frac{dA}{dr}`,
      (v) => v[rate("A", "r")] / (2 * PI),
    ],
  ],
  { graph: "Rate of the area vs radius" },
);
ratio(
  "area-rate",
  "1.2",
  "Area of a growing circle",
  "The radius grows evenly, but the area grows faster and faster. Double the radius and the rate doubles.",
  [dA, "Rate of the area (cm²/s)", 251.3],
  [radius(8, 20), [dr, "Rate of the radius (cm/s)", 5, [0.1, 10, 0.1]]],
  [],
  {
    scale: 2 * PI,
    constant: [tex`2\pi\,`],
    graph: "Rate of the area vs radius",
  },
);
ratio(
  "circumference-rate",
  "1.2",
  "Circumference of a growing circle",
  "The radius is not in the formula. A small ring and a large ring grow equally fast.",
  [dC, "Rate of the circumference (cm/s)", 4.398],
  [[dr, "Rate of the radius (cm/s)", 0.7, [0.1, 5, 0.1]]],
  [],
  {
    scale: 2 * PI,
    constant: [tex`2\pi\,`],
    graph: "Rate of the circumference vs rate of the radius",
  },
);
relation(
  "rectangle-area-rate",
  "1.4",
  "Area of a changing rectangle",
  "One side shrinks (negative rate) and the other grows. The sign of the result tells which one wins.",
  [
    [
      [dA, "Rate of the area (cm²/min)", 2, undefined, real],
      tex`x\,\frac{dy}{dt}+y\,\frac{dx}{dt}`,
      (v) => v.x * v[rate("y")] + v.y * v[dx],
    ],
    [["x", "Length x (cm)", 8, [0, 20, 0.5], "nonnegative"]],
    [["y", "Width y (cm)", 6, [0, 20, 0.5], "nonnegative"]],
    [[dx, "Rate of the length (cm/min)", -5, [-10, 10, 0.5], real]],
    [[rate("y"), "Rate of the width (cm/min)", 4, [-10, 10, 0.5], real]],
  ],
  { graph: "Rate of the area vs length" },
);
relation(
  "cube-volume-rate",
  "1.3",
  "Volume of a growing cube",
  "Three faces get a new layer. Each face has the area x², so the rate is 3x² times the rate of the edge.",
  [
    [
      [dV, "Rate of the volume (cm³/s)", 900],
      tex`3x^{2}\,\frac{dx}{dt}`,
      (v) => 3 * v.x ** 2 * v[dx],
    ],
    [
      ["x", "Edge (cm)", 10, [1, 20, 0.5]],
      tex`\sqrt{\frac{dV/dt}{3\,dx/dt}}`,
      (v) => Math.sqrt(v[dV] / (3 * v[dx])),
    ],
    [
      [dx, "Rate of the edge (cm/s)", 3, [0.1, 10, 0.1]],
      tex`\frac{dV/dt}{3x^{2}}`,
      (v) => v[dV] / (3 * v.x ** 2),
    ],
  ],
  { graph: "Rate of the volume vs edge" },
);
ratio(
  "cube-surface-rate",
  "1.3",
  "Surface of a cube from its volume rate",
  "The same volume is added in each second, but on a large cube it makes only a thin layer. So the surface grows more and more slowly.",
  [dS, "Rate of the surface (cm²/s)", 2.667],
  [[dV, "Rate of the volume (cm³/s)", 8, [1, 50, 1]]],
  [["x", "Edge (cm)", 12, [1, 30, 0.5]]],
  {
    scale: 4,
    constant: ["4\\,"],
    graph: "Rate of the surface vs rate of the volume",
    formula: tex`${dS}=\frac{4}{x}\,${dV}`,
  },
);
relation(
  "sphere-volume-rate",
  "1.3",
  "Volume of a growing sphere",
  "The factor 4πr² is the surface of the sphere. The new air lies like a thin skin on it.",
  [
    [
      [dV, "Rate of the volume (cm³/s)", 6.283],
      tex`4\pi r^{2}\,\frac{dr}{dt}`,
      (v) => 4 * PI * v.r ** 2 * v[dr],
    ],
    [
      radius(1, 20),
      tex`\sqrt{\frac{dV/dt}{4\pi\,dr/dt}}`,
      (v) => Math.sqrt(v[dV] / (4 * PI * v[dr])),
    ],
    [
      [dr, "Rate of the radius (cm/s)", 0.5, [0.1, 5, 0.1]],
      tex`\frac{dV/dt}{4\pi r^{2}}`,
      (v) => v[dV] / (4 * PI * v.r ** 2),
    ],
  ],
  { graph: "Rate of the volume vs radius" },
);
relation(
  "balloon-radius-rate",
  "1.3",
  "Radius of a balloon that is pumped",
  "The pump gives the same gas in each second. The larger the balloon, the slower its radius grows.",
  [
    [
      [dr, "Rate of the radius (cm/s)", 0.318],
      tex`\frac{1}{4\pi r^{2}}\,\frac{dV}{dt}`,
      (v) => v[dV] / (4 * PI * v.r ** 2),
    ],
    [
      ["r", "Radius (cm)", 15, [3, 30, 0.5]],
      tex`\sqrt{\frac{dV/dt}{4\pi\,dr/dt}}`,
      (v) => Math.sqrt(v[dV] / (4 * PI * v[dr])),
    ],
    [
      [dV, "Gas pumped in (cm³/s)", 900, [50, 2000, 10]],
      tex`4\pi r^{2}\,\frac{dr}{dt}`,
      (v) => 4 * PI * v.r ** 2 * v[dr],
    ],
  ],
  { graph: "Rate of the radius vs radius" },
);
relation(
  "sand-cone-rate",
  "1.4",
  "Height of a sand cone",
  "k tells how many times the radius is larger than the height. In Exercise 6.1 the height is one-sixth of the radius, so k = 6.",
  [
    [
      [dh, "Rate of the height (cm/s)", 0.00663],
      tex`\frac{1}{\pi k^{2}h^{2}}\,\frac{dV}{dt}`,
      (v) => v[dV] / (PI * v.k ** 2 * v.h ** 2),
    ],
    [
      ["h", "Height (cm)", 4, [1, 12, 0.1]],
      tex`\sqrt{\frac{dV/dt}{\pi k^{2}\,dh/dt}}`,
      (v) => Math.sqrt(v[dV] / (PI * v.k ** 2 * v[dh])),
    ],
    [
      [dV, "Sand poured (cm³/s)", 12, [1, 50, 1]],
      tex`\pi k^{2}h^{2}\,\frac{dh}{dt}`,
      (v) => PI * v.k ** 2 * v.h ** 2 * v[dh],
    ],
    [["k", "Radius ÷ height", 6, [1, 8, 0.5]]],
  ],
  { graph: "Rate of the height vs height" },
);
relation(
  "ladder-rate",
  "1.4",
  "Sliding ladder",
  "Near the wall the top hardly moves. When the foot is far out, the top falls very fast. The minus sign says that the height gets smaller.",
  [
    [
      [rate("y"), "Rate of the height (cm/s)", -2.667, undefined, real],
      tex`-\frac{x}{\sqrt{l^{2}-x^{2}}}\,\frac{dx}{dt}`,
      (v) => (-v.x / Math.sqrt(v.l ** 2 - v.x ** 2)) * v[dx],
    ],
    [["x", "Foot from the wall (m)", 4, [0, 4.8, 0.1], "nonnegative"]],
    [["l", "Length of the ladder (m)", 5, [5, 10, 0.1]]],
    [[dx, "Rate of the foot (cm/s)", 2, [0.5, 10, 0.5]]],
  ],
  { graph: "Rate of the height vs distance of the foot" },
);
relation(
  "marginal-cost",
  "1.5",
  "Marginal cost",
  "C(x) = ax³ + bx² + cx + fixed cost. The fixed cost does not appear, because a constant has the rate zero.",
  [
    [
      ["MC", "Marginal cost (₹)", 20.967, undefined, real],
      "3ax^{2}+2bx+c",
      (v) => 3 * v.a * v.x ** 2 + 2 * v.b * v.x + v.c,
    ],
    [["x", "Units produced", 17, [0, 50, 1], "nonnegative"]],
    [["a", "Number before x³", 0.007, [0, 0.02, 0.001], real]],
    [["b", "Number before x²", -0.003, [-0.1, 0.1, 0.001], real]],
    [["c", "Number before x", 15, [0, 50, 0.5], real]],
  ],
  { graph: "Marginal cost vs units produced" },
);
relation(
  "marginal-revenue",
  "1.5",
  "Marginal revenue",
  "R(x) = ax² + bx + c. The marginal revenue is a straight line: each new unit brings a little more than the last one.",
  [
    [
      ["MR", "Marginal revenue (₹)", 208, undefined, real],
      "2ax+b",
      (v) => 2 * v.a * v.x + v.b,
    ],
    [
      ["x", "Units sold", 7, [0, 30, 1], "nonnegative"],
      tex`\frac{MR-b}{2a}`,
      (v) => (v.MR - v.b) / (2 * v.a),
    ],
    [
      ["a", "Number before x²", 13, [0.5, 20, 0.5]],
      tex`\frac{MR-b}{2x}`,
      (v) => (v.MR - v.b) / (2 * v.x),
    ],
    [
      ["b", "Number before x", 26, [0, 60, 1], real],
      "MR-2ax",
      (v) => v.MR - 2 * v.a * v.x,
    ],
  ],
  { graph: "Marginal revenue vs units sold" },
);

relation(
  "slope-of-a-cubic",
  "2.1",
  "Slope of a cubic curve",
  "f(x) = ax³ + bx² + cx + d. Where the graph of f′ is above the axis, f increases. Where it is below, f decreases.",
  [
    [
      ["f'(x)", "Slope f′(x)", -36, undefined, real],
      "3ax^{2}+2bx+c",
      (v) => 3 * v.a * v.x ** 2 + 2 * v.b * v.x + v.c,
    ],
    [["x", "x", 0, [-6, 6, 0.1], real]],
    [["a", "Number before x³", 2, [-5, 5, 0.5], real]],
    [["b", "Number before x²", -3, [-20, 20, 0.5], real]],
    [["c", "Number before x", -36, [-50, 50, 1], real]],
  ],
  { graph: "Slope vs x" },
);
relation(
  "parabola-turning-point",
  "2.2",
  "Turning point of a parabola",
  "f(x) = ax² + bx + c turns where 2ax + b = 0. For a > 0 it is the lowest point, for a < 0 the highest one.",
  [
    [
      ["x_0", "Turning point", 0.75, undefined, real],
      tex`-\frac{b}{2a}`,
      (v) => -v.b / (2 * v.a),
    ],
    [
      ["b", "Number before x", -3, [-20, 20, 0.5], real],
      "-2ax_0",
      (v) => -2 * v.a * v.x_0,
    ],
    [
      ["a", "Number before x²", 2, [0.5, 10, 0.5], real],
      tex`-\frac{b}{2x_0}`,
      (v) => -v.b / (2 * v.x_0),
    ],
  ],
  { graph: "Turning point vs number before x" },
);
relation(
  "largest-product",
  "3.4",
  "Product of two numbers with a fixed sum",
  "The product is largest when both numbers are equal, x = S/2.",
  [
    [
      ["P", "Product", 144, undefined, real],
      "x(S-x)",
      (v) => v.x * (v.S - v.x),
    ],
    [["x", "First number", 12, [0, 24, 0.5], real]],
    [
      ["S", "Sum of the numbers", 24, [1, 60, 1], real],
      tex`\frac{P}{x}+x`,
      (v) => v.P / v.x + v.x,
    ],
  ],
  { graph: "Product vs first number" },
);
relation(
  "open-box-volume",
  "3.4",
  "Volume of an open box",
  "A larger cut gives a higher box, but a smaller base. In between there is one best cut.",
  [
    [
      ["V", "Volume (cm³)", 432],
      "x(L-2x)(B-2x)",
      (v) => v.x * (v.L - 2 * v.x) * (v.B - 2 * v.x),
    ],
    [["x", "Side of the cut square (cm)", 3, [0, 9, 0.1], "nonnegative"]],
    [
      ["L", "Length of the sheet (cm)", 18, [18, 60, 1]],
      tex`\frac{V}{x(B-2x)}+2x`,
      (v) => v.V / (v.x * (v.B - 2 * v.x)) + 2 * v.x,
    ],
    [
      ["B", "Breadth of the sheet (cm)", 18, [18, 60, 1]],
      tex`\frac{V}{x(L-2x)}+2x`,
      (v) => v.V / (v.x * (v.L - 2 * v.x)) + 2 * v.x,
    ],
  ],
  { graph: "Volume vs side of the cut square" },
);
relation(
  "can-surface",
  "3.4",
  "Surface of a closed can",
  "For a fixed volume a very thin can and a very wide can both need much metal. The least metal is needed at h = 2r.",
  [
    [
      ["S", "Surface (cm²)", 119.27],
      tex`2\pi r^{2}+\frac{2V}{r}`,
      (v) => 2 * PI * v.r ** 2 + (2 * v.V) / v.r,
    ],
    [["r", "Radius (cm)", 2.52, [0.8, 6, 0.02]]],
    [
      ["V", "Volume (cm³)", 100, [10, 500, 10]],
      tex`\frac{r(S-2\pi r^{2})}{2}`,
      (v) => (v.r * (v.S - 2 * PI * v.r ** 2)) / 2,
    ],
  ],
  { graph: "Surface vs radius", zoom: true },
);
relation(
  "cone-in-sphere",
  "3.4",
  "Cone in a sphere",
  "The volume is zero at h = 0 and at h = 2R. The largest cone has the height 4R/3.",
  [
    [
      ["V", "Volume of the cone", 268.08],
      tex`\frac{\pi}{3}\left(2Rh^{2}-h^{3}\right)`,
      (v) => (PI / 3) * (2 * v.R * v.h ** 2 - v.h ** 3),
    ],
    [["h", "Height of the cone", 8, [0, 12, 0.1], "nonnegative"]],
    [
      ["R", "Radius of the sphere", 6, [6, 20, 0.5]],
      tex`\frac{3V}{2\pi h^{2}}+\frac{h}{2}`,
      (v) => (3 * v.V) / (2 * PI * v.h ** 2) + v.h / 2,
    ],
  ],
  { graph: "Volume vs height of the cone" },
);
relation(
  "cylinder-in-sphere",
  "3.4",
  "Cylinder in a sphere",
  "The volume is zero at h = 0 and at h = 2R. The largest cylinder has the height 2R/√3.",
  [
    [
      ["V", "Volume of the cylinder", 522.37],
      tex`\pi\left(R^{2}h-\frac{h^{3}}{4}\right)`,
      (v) => PI * (v.R ** 2 * v.h - v.h ** 3 / 4),
    ],
    [["h", "Height of the cylinder", 6.93, [0, 12, 0.01], "nonnegative"]],
    [
      ["R", "Radius of the sphere", 6, [6, 20, 0.5]],
      tex`\sqrt{\frac{V}{\pi h}+\frac{h^{2}}{4}}`,
      (v) => Math.sqrt(v.V / (PI * v.h) + v.h ** 2 / 4),
    ],
  ],
  { graph: "Volume vs height of the cylinder" },
);

export { experiments, modes };
export const derivativesFormulas = widgets();
