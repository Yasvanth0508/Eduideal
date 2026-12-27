import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const { sin, asin, tan, atan, PI } = Math;
const real = "real" as const;
const rad = (d: number) => (d * PI) / 180;
const deg = (r: number) => (r * 180) / PI;

relation(
  "wheel-height",
  "1.1",
  "Giant wheel: angle and height",
  "Turn the formula around: from the height h you get the angle with sin⁻¹. Only heights from −r to r are possible.",
  [
    [
      ["h", "Height over the middle", 0.5, undefined, real],
      tex`r\sin\theta`,
      (v) => v.r * sin(rad(v["\\theta"])),
    ],
    [
      ["\\theta", "Angle in degrees (−90 to 90)", 30, [-90, 90, 5], real],
      tex`\sin^{-1}\frac{h}{r}`,
      (v) => deg(asin(v.h / v.r)),
    ],
    [["r", "Radius of the wheel", 1, [1, 10, 0.5]]],
  ],
  { graph: "Height vs angle" },
);
relation(
  "torch-wall",
  "1.2",
  "Torch and wall: angle and height",
  "The angle comes from tan⁻¹. The height can be any number, but the angle always stays below 90°.",
  [
    [
      ["h", "Height on the wall (m)", 1.7321, undefined, real],
      tex`d\tan\theta`,
      (v) => v.d * tan(rad(v["\\theta"])),
    ],
    [
      ["\\theta", "Angle in degrees (−90 to 90)", 60, [-80, 80, 5], real],
      tex`\tan^{-1}\frac{h}{d}`,
      (v) => deg(atan(v.h / v.d)),
    ],
    [["d", "Way to the wall (m)", 1, [0.5, 6, 0.5]]],
  ],
  { graph: "Height vs angle" },
);
relation(
  "tan-sum",
  "2.3",
  "Tangent of a sum",
  "Put in two tangents. The result is the tangent of both angles together. For p·q = 1 the sum is 90°, and there is no value.",
  [
    [
      ["T", "tan(A + B)", 2.8333, undefined, real],
      tex`\frac{p+q}{1-pq}`,
      (v) => (v.p + v.q) / (1 - v.p * v.q),
    ],
    [
      ["p", "tan A", 0.75, [0, 1.2, 0.05], real],
      tex`\frac{T-q}{1+Tq}`,
      (v) => (v.T - v.q) / (1 + v.T * v.q),
    ],
    [
      ["q", "tan B", 0.6667, [0, 0.75, 0.05], real],
      tex`\frac{T-p}{1+Tp}`,
      (v) => (v.T - v.p) / (1 + v.T * v.p),
    ],
  ],
  { graph: "tan(A + B) vs tan A" },
);

export { experiments, modes };
export const inverseFormulas = widgets();
