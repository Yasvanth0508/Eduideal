import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const real = "real" as const;

relation(
  "objective-value",
  "1.1",
  "Value of Z at a point",
  "Put the corner points one after the other. The largest and the smallest value are what you look for.",
  [
    [
      ["Z", "Value of Z", 16, undefined, real],
      "ax+by",
      (v) => v.a * v.x + v.b * v.y,
    ],
    [["x", "x of the point", 0, [0, 20, 0.5], real]],
    [["y", "y of the point", 4, [0, 20, 0.5], real]],
    [["a", "Number before x", 3, [-10, 10, 1], real]],
    [["b", "Number before y", 4, [-10, 10, 1], real]],
  ],
  { graph: "Z vs x" },
);
relation(
  "line-meets-axis",
  "1.2",
  "Where a line meets the x-axis",
  "For the y-axis put b in the place of a. With both points you can draw the line.",
  [
    [
      ["x", "x where the line meets the axis", 5, undefined, real],
      tex`\frac{c}{a}`,
      (v) => v.c / v.a,
    ],
    [["c", "Number c", 15, [1, 120, 1], real], "ax", (v) => v.a * v.x],
    [
      ["a", "Number a before x", 3, [1, 10, 1], real],
      tex`\frac{c}{x}`,
      (v) => v.c / v.x,
    ],
  ],
  { graph: "Meeting point vs c" },
);
relation(
  "lines-meet",
  "1.3",
  "Point where two lines meet",
  "This gives x of a corner point. If the lower part is zero, the lines are parallel.",
  [
    [
      ["x", "x of the corner point", 4, undefined, real],
      tex`\frac{c_1b_2-c_2b_1}{a_1b_2-a_2b_1}`,
      (v) => (v.c_1 * v.b_2 - v.c_2 * v.b_1) / (v.a_1 * v.b_2 - v.a_2 * v.b_1),
    ],
    [["c_1", "Line 1: c₁", 10, [0, 30, 1], real]],
    [["a_1", "Line 1: a₁", 1, [0, 10, 1], real]],
    [["b_1", "Line 1: b₁", 2, [0, 10, 1], real]],
    [["c_2", "Line 2: c₂", 15, [0, 30, 1], real]],
    [["a_2", "Line 2: a₂", 3, [0, 10, 1], real]],
    [["b_2", "Line 2: b₂", 1, [0, 10, 1], real]],
  ],
  { graph: "x of the corner vs c₁" },
);

export { experiments, modes };
export const programmingFormulas = widgets();
