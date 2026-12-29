import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const { acos, cos, hypot, abs, sqrt, PI } = Math;
const real = "real" as const;
const deg = PI / 180;

relation(
  "third-cosine",
  "1.1",
  "Third angle of a line",
  "Two angles with the axes fix the third one, because the squares of the cosines add up to 1. The two given angles must not be too small together.",
  [
    [
      ["n", "Direction cosine n", 0.8124, undefined, "nonnegative"],
      tex`\sqrt{1-l^{2}-m^{2}}`,
      (v) => sqrt(Math.max(0, 1 - v.l ** 2 - v.m ** 2)),
    ],
    [
      ["l", "Direction cosine l", 0.3, [0, 0.7, 0.01], "nonnegative"],
      tex`\sqrt{1-m^{2}-n^{2}}`,
      (v) => sqrt(Math.max(0, 1 - v.m ** 2 - v.n ** 2)),
    ],
    [["m", "Direction cosine m", -0.5, [-0.7, 0.7, 0.01], real]],
  ],
  { graph: "n vs l" },
);
relation(
  "direction-cosine",
  "1.2",
  "From direction ratios to direction cosines",
  "Divide a ratio by the length of the vector. For m and n put b or c in the first place.",
  [
    [
      ["l", "Direction cosine l", -0.8182, undefined, real],
      tex`\frac{a}{\sqrt{a^{2}+b^{2}+c^{2}}}`,
      (v) => v.a / hypot(v.a, v.b, v.c),
    ],
    [["a", "Direction ratio a", -18, [-30, 30, 1], real]],
    [["b", "Direction ratio b", 12, [-30, 30, 1], real]],
    [["c", "Direction ratio c", -4, [-30, 30, 1], real]],
  ],
  { graph: "l vs a" },
);
relation(
  "point-on-line",
  "2.1",
  "Point on a line",
  "Each λ gives one point. Use the same λ for y with y₁ and b, and for z with z₁ and c.",
  [
    [
      ["x", "x of the point", 4, undefined, real],
      tex`x_1+\lambda a`,
      (v) => v.x_1 + v["\\lambda"] * v.a,
    ],
    [
      [tex`\lambda`, "Number λ", 1, [-5, 5, 0.1], real],
      tex`\frac{x-x_1}{a}`,
      (v) => (v.x - v.x_1) / v.a,
    ],
    [
      ["x_1", "x of the given point", 1, [-10, 10, 0.5], real],
      tex`x-\lambda a`,
      (v) => v.x - v["\\lambda"] * v.a,
    ],
    [
      ["a", "Direction ratio a", 3, [-10, 10, 0.5], real],
      tex`\frac{x-x_1}{\lambda}`,
      (v) => (v.x - v.x_1) / v["\\lambda"],
    ],
  ],
  { graph: "x vs λ" },
);
relation(
  "angle-of-lines",
  "2.2",
  "Angle from the dot product",
  "First find b₁ · b₂ and the two lengths. A dot product of zero gives 90°.",
  [
    [
      [tex`\theta`, "Angle (degrees)", 25.21, undefined, "nonnegative"],
      tex`\cos^{-1}\left|\frac{D}{|b_1||b_2|}\right|`,
      (v) => acos(Math.min(1, abs(v.D) / (v["|b_1|"] * v["|b_2|"]))) / deg,
    ],
    [
      ["D", "Dot product b₁ · b₂", 19, [0, 21, 0.5], "nonnegative"],
      tex`|b_1||b_2|\cos\theta`,
      (v) => v["|b_1|"] * v["|b_2|"] * cos(v[tex`\theta`] * deg),
    ],
    [["|b_1|", "Length of b₁", 7, [1, 20, 0.5]]],
    [["|b_2|", "Length of b₂", 3, [1, 20, 0.5]]],
  ],
  { graph: "Angle vs dot product" },
);

export { experiments, modes };
export const geometryFormulas = widgets();
