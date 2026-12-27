import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const real = "real" as const;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const deg = (radians: number) => (radians * 180) / Math.PI;

relation(
  "length-of-a-vector",
  "1.3",
  "Length and one direction cosine",
  "Three steps x, y and z. The straight way is the length. x divided by the length is the cosine with the x-axis.",
  [
    [
      ["L", "Length |a|", 7],
      tex`\sqrt{x^2+y^2+z^2}`,
      (v) => Math.hypot(v.x, v.y, v.z),
    ],
    [
      ["l", "Cosine l", 0.42857, undefined, real],
      tex`\frac{x}{\sqrt{x^2+y^2+z^2}}`,
      (v) => v.x / Math.hypot(v.x, v.y, v.z),
    ],
    [["x", "Step x", 3, [-10, 10, 1], real]],
    [["y", "Step y", 2, [-10, 10, 1], real]],
    [["z", "Step z", 6, [-10, 10, 1], real]],
  ],
  { graph: "Length vs step x" },
);
relation(
  "dot-product",
  "2.1",
  "Dot product a · b",
  "Length of a times length of b times the cosine of the angle.",
  [
    [
      ["p", "Dot product", 6, undefined, real],
      tex`|\vec a||\vec b|\cos\theta`,
      (v) => v.a * v.b * Math.cos(rad(v.w)),
    ],
    [
      ["w", "Angle θ (degrees)", 60, [0, 180, 1], real],
      tex`\cos^{-1}\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}`,
      (v) => deg(Math.acos(v.p / (v.a * v.b))),
    ],
    [
      ["a", "Length |a|", 3, [0.5, 10, 0.5]],
      tex`\frac{\vec a\cdot\vec b}{|\vec b|\cos\theta}`,
      (v) => v.p / (v.b * Math.cos(rad(v.w))),
    ],
    [["b", "Length |b|", 4, [0.5, 10, 0.5]]],
  ],
  { graph: "Dot product vs angle" },
);
relation(
  "cross-product",
  "2.3",
  "Length of a × b: an area",
  "Length of a times length of b times the sine of the angle. This is the area of the parallelogram.",
  [
    [
      ["S", "Area |a × b|", 6],
      tex`|\vec a||\vec b|\sin\theta`,
      (v) => v.a * v.b * Math.sin(rad(v.w)),
    ],
    [
      ["a", "Length |a|", 3, [0.5, 10, 0.5]],
      tex`\frac{|\vec a\times\vec b|}{|\vec b|\sin\theta}`,
      (v) => v.S / (v.b * Math.sin(rad(v.w))),
    ],
    [["b", "Length |b|", 4, [0.5, 10, 0.5]]],
    [["w", "Angle θ (degrees)", 30, [1, 179, 1]]],
  ],
  { graph: "Area vs angle" },
);

export { experiments, modes };
export const vectorFormulas = widgets();
