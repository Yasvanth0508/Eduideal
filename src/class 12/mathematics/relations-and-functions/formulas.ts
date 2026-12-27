import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const { log2, sqrt } = Math;
const real = "real" as const;

relation(
  "relation-count",
  "1.1",
  "How many relations are there?",
  "A set with n elements has n² pairs. Each pair may be in R or not. So the number of relations grows extremely fast.",
  [
    [["N", "Number of relations", 512], tex`2^{n^2}`, (v) => 2 ** (v.n * v.n)],
    [
      ["n", "Elements of the set", 3, [1, 4, 1]],
      tex`\sqrt{\log_2 N}`,
      (v) => sqrt(log2(v.N)),
    ],
  ],
  { graph: "Relations vs elements" },
);
relation(
  "line-function",
  "2.2",
  "Line: every y has exactly one x",
  "Turn the formula around and find the x of any y. This shows that a line with m ≠ 0 is one-one and onto.",
  [
    [["y", "Value y", 11, undefined, real], tex`mx+c`, (v) => v.m * v.x + v.c],
    [
      ["x", "Number x", -2, [-5, 5, 0.1], real],
      tex`\frac{y-c}{m}`,
      (v) => (v.y - v.c) / v.m,
    ],
    [["m", "Slope m", -4, [-6, -0.5, 0.5], real]],
    [["c", "Number c", 3, [-6, 6, 0.5], real]],
  ],
  { graph: "Value vs x" },
);
relation(
  "composition",
  "2.4",
  "Composition of two lines",
  "First f(x) = ax + b, then g(x) = cx + d. The result is again a line.",
  [
    [
      ["y", "Value of g(f(x))", 16, undefined, real],
      tex`c(ax+b)+d`,
      (v) => v.c * (v.a * v.x + v.b) + v.d,
    ],
    [
      ["x", "Number x", 2, [-5, 5, 0.1], real],
      tex`\frac{1}{a}\left(\frac{y-d}{c}-b\right)`,
      (v) => ((v.y - v.d) / v.c - v.b) / v.a,
    ],
    [["a", "Number a of f", 2, [0.5, 5, 0.5], real]],
    [["b", "Number b of f", 1, [-5, 5, 0.5], real]],
    [["c", "Number c of g", 3, [0.5, 5, 0.5], real]],
    [["d", "Number d of g", 1, [-5, 5, 0.5], real]],
  ],
  { graph: "g(f(x)) vs x" },
);

export { experiments, modes };
export const relationsFormulas = widgets();
