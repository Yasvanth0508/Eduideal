import { studio } from "../../physics/shared/studio";

const { experiments, modes, relation, widgets } = studio();
const tex = String.raw;
const real = "real" as const;

relation(
  "continuous-growth",
  "2.2",
  "Growth: P = P₀ · e^(rt/100)",
  "The amount grows by r percent all the time. This is the solution of dP/dt = rP/100.",
  [
    [
      ["P", "Amount P", 1648.7],
      tex`P_0\,e^{\frac{rt}{100}}`,
      (v) => v.p * Math.exp((v.r * v.t) / 100),
    ],
    [
      ["p", "Start amount P₀", 1000, [100, 10000, 100]],
      tex`P\,e^{-\frac{rt}{100}}`,
      (v) => v.P * Math.exp((-v.r * v.t) / 100),
    ],
    [
      ["r", "Rate r (%)", 5, [0.5, 20, 0.5], real],
      tex`\frac{100}{t}\log\frac{P}{P_0}`,
      (v) => (100 / v.t) * Math.log(v.P / v.p),
    ],
    [
      ["t", "Time t", 10, [1, 40, 1]],
      tex`\frac{100}{r}\log\frac{P}{P_0}`,
      (v) => (100 / v.r) * Math.log(v.P / v.p),
    ],
  ],
  { graph: "Amount P vs time t" },
);
relation(
  "time-to-reach",
  "2.2",
  "When is the goal reached?",
  "The amount grows by p percent in T hours. After which time is it F times as large?",
  [
    [
      ["t", "Time t", 14.545],
      tex`T\cdot\frac{\log F}{\log\left(1+\frac{p}{100}\right)}`,
      (v) => (v.T * Math.log(v.F)) / Math.log(1 + v.p / 100),
    ],
    [["F", "Factor F", 2, [1.1, 10, 0.1]]],
    [["p", "Growth p (%)", 10, [1, 100, 1]]],
    [["T", "Time for this growth T", 2, [0.5, 12, 0.5]]],
  ],
  { graph: "Time t vs growth p" },
);
relation(
  "linear-equation",
  "3.2",
  "Linear equation y′ + ay = b",
  "The solution comes closer and closer to b/a. The start is y₀ at x = 0.",
  [
    [
      ["y", "Height y", 1.72932943, undefined, real],
      tex`\frac ba+\left(y_0-\frac ba\right)e^{-ax}`,
      (v) => v.b / v.a + (v.s - v.b / v.a) * Math.exp(-v.a * v.x),
    ],
    [
      ["s", "Start y₀", 0, [-5, 5, 0.5], real],
      tex`\frac ba+\left(y-\frac ba\right)e^{ax}`,
      (v) => v.b / v.a + (v.y - v.b / v.a) * Math.exp(v.a * v.x),
    ],
    [["a", "Number a", 2, [0.5, 5, 0.5], real]],
    [["b", "Number b", 4, [-10, 10, 0.5], real]],
    [["x", "Place x", 1, [0, 4, 0.1], real]],
  ],
  { graph: "Height y vs place x" },
);

export { experiments, modes };
export const equationFormulas = widgets();
