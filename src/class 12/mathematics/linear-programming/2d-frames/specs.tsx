import React from "react";
import { num } from "../../shared/frames";
import type { PlainSpec } from "../../shared/plain-frame";
import type { PlainLine } from "../../shared/plain-math";
import { unicodeTex } from "../../shared/plain-text";
import type { Vec } from "../../shared/space";
import { problems } from "../problems";
import {
  corners,
  cut,
  endless,
  meets,
  valueOf,
  type Problem,
  type Spot,
} from "../region";

const COLORS = ["#2563EB", "#C2620A", "#7C3AED"];
const [WIDE, HIGH] = [10, 7.6];
/** Writes 1.0526 as 20/19, and whole numbers as they are. */
function fraction(n: number) {
  for (const below of [1, 2, 3, 4, 5, 19]) {
    const top = n * below;
    if (Math.abs(top - Math.round(top)) < 1e-6)
      return `${num(Math.round(top))}${below === 1 ? "" : `/${below}`}`;
  }
  return num(n);
}
const spotName = ([x, y]: Spot) => `(${fraction(x)}, ${fraction(y)})`;
const signed = (n: number, letter: string, first = false) => {
  const size = Math.abs(n) === 1 ? "" : num(Math.abs(n));
  const sign = n < 0 ? "−" : first ? "" : "+";
  return `${sign}${first ? "" : " "}${size}${letter}`;
};
const objective = ({ p, q }: Problem) =>
  `${signed(p, "x", true)} ${signed(q, "y")}`;
/** Round steps for the numbers on an axis. */
const round = (high: number, count: number) => {
  const rough = high / count;
  const ten = 10 ** Math.floor(Math.log10(rough));
  const size = [1, 2, 5, 10].find((n) => n * ten >= rough)! * ten;
  return Array.from({ length: Math.floor((high * 0.94) / size) }, (_, i) =>
    Number(((i + 1) * size).toFixed(6)),
  );
};

interface Look {
  title: string;
  /** Range of the slider for Z. */
  z: [number, number];
  step: number;
  start: number;
  /** Sentence when the line stands at its best place. */
  best: Record<string, string>;
  /** The rules as the question writes them. */
  rules: string[];
}

function region(problem: Problem, look: Look): PlainSpec {
  const { rules, p, q, wide, high } = problem;
  const at = ([x, y]: Spot): Vec => [(x / wide) * WIDE, (y / high) * HIGH, 0];
  const shape = cut(problem);
  const points = corners(problem);
  const values = points.map((spot) => valueOf(problem, spot));
  const [least, most] = [Math.min(...values), Math.max(...values)];
  /** Visible part of a x + b y = c. */
  const line = (a: number, b: number, c: number): [Spot, Spot] | null => {
    const ends: Spot[] = [];
    if (Math.abs(b) > 1e-9)
      for (const x of [0, wide]) {
        const y = (c - a * x) / b;
        if (y >= -1e-9 && y <= high + 1e-9) ends.push([x, y]);
      }
    if (Math.abs(a) > 1e-9)
      for (const y of [0, high]) {
        const x = (c - b * y) / a;
        if (x >= -1e-9 && x <= wide + 1e-9) ends.push([x, y]);
      }
    if (!ends.length) return null;
    const far = (s: Spot) => Math.hypot(s[0] - ends[0][0], s[1] - ends[0][1]);
    const other = ends.reduce((m, s) => (far(s) > far(m) ? s : m));
    return far(other) > 1e-6 ? [ends[0], other] : null;
  };
  /** A little longer than the paper, so that the line clearly goes on. */
  const longer = ([a, b]: [Spot, Spot], by = 0.045): [Vec, Vec] => {
    const [u, w] = [at(a), at(b)];
    const long = Math.hypot(w[0] - u[0], w[1] - u[1]);
    const k = (by * WIDE) / long;
    return [
      [u[0] - (w[0] - u[0]) * k, u[1] - (w[1] - u[1]) * k, 0],
      [w[0] + (w[0] - u[0]) * k, w[1] + (w[1] - u[1]) * k, 0],
    ];
  };
  const near = (a: number, b: number) =>
    Math.abs(a - b) <= look.step * 0.6 + 1e-9;
  const goalOf = (z: number) =>
    Object.keys(look.best).find((key) => near(Number(key), z));
  const written = (z: number) => {
    const best = goalOf(z);
    return best !== undefined ? fraction(Number(best)) : num(z, 1);
  };

  return {
    title: look.title,
    flat: true,
    grid: {
      wide: WIDE,
      high: HIGH,
      x: round(wide, 6).map((x) => [at([x, 0])[0], num(x)]),
      y: round(high, 5).map((y) => [at([0, y])[1], num(y)]),
    },
    control: {
      id: "z",
      label: `Move the red line ${objective(problem)} = Z`,
      min: look.z[0],
      max: look.z[1],
      step: look.step,
      initial: look.start,
      display: written,
    },
    scene: (z) => {
      const now = line(p, q, z);
      const best = goalOf(z) !== undefined;
      const ends = now && longer(now, 0.02);
      return {
        faces: shape.length
          ? [{ points: shape.map(at), color: "#22C55E" }]
          : [],
        lines: [
          ...rules.flatMap(({ a, b, c }, i): PlainLine[] => {
            const seen = line(a, b, c);
            if (!seen) return [];
            const [from, to] = longer(seen);
            return [
              {
                id: `rule${i}`,
                kind: "line",
                from,
                to,
                color: COLORS[i],
                name: `Rule ${i + 1}`,
                tex: unicodeTex(look.rules[i]),
              },
            ];
          }),
          ...(ends
            ? [
                {
                  id: "z",
                  kind: "rod" as const,
                  from: ends[0],
                  to: ends[1],
                  color: best ? "#15803D" : "#C0222E",
                  sweeps: true,
                },
              ]
            : []),
        ],
        points: [
          ...points.map((spot, i) => ({
            name: spotName(spot),
            at: at(spot),
            color: near(values[i], z) ? "#B45309" : "#1E293B",
            strong: near(values[i], z),
          })),
          ...(ends
            ? [
                {
                  name: `Z = ${written(z)}`,
                  key: "z",
                  at: ends[0],
                  slide: ends,
                  color: best ? "#15803D" : "#C0222E",
                  strong: true,
                  bare: true,
                },
              ]
            : []),
        ],
      };
    },
    caption: (z) => {
      const best = goalOf(z);
      if (best !== undefined) return look.best[best];
      if (!shape.length)
        return "No point is allowed by both rules. So there is no answer.";
      return meets(problem, z)
        ? `The red line still crosses the green region, so Z = ${written(z)} is possible.`
        : `The red line does not touch the green region, so Z = ${written(z)} is not possible.`;
    },
    aside: (z) => (
      <div className="border-t border-[#E5E5E5] bg-white px-3 py-3">
        <p className="mb-2 text-center text-[13px] font-bold text-neutral-600">
          {points.length
            ? `Corner points and Z = ${objective(problem)}`
            : "There are no corner points"}
        </p>
        <ul className="flex flex-wrap justify-center gap-2">
          {points.map((spot, i) => {
            const value = values[i];
            const top =
              (problem.goal !== "min" && Math.abs(value - most) < 1e-9) ||
              (problem.goal !== "max" && Math.abs(value - least) < 1e-9);
            return (
              <li
                key={i}
                className={`min-w-[104px] rounded-lg border px-3 py-1.5 text-center text-[15px] font-bold tabular-nums ${near(value, z) ? "border-amber-500 bg-amber-50" : top ? "border-[#C0222E] bg-rose-50" : "border-[#E5E5E5] bg-white"}`}
              >
                <span className="block text-neutral-600">{spotName(spot)}</span>
                <span className={top ? "text-[#C0222E]" : "text-neutral-900"}>
                  Z = {fraction(value)}
                </span>
              </li>
            );
          })}
        </ul>
        {endless(problem) && points.length > 0 && (
          <p className="mt-2 text-center text-[13px] font-semibold text-emerald-800">
            The green region goes on without end.
          </p>
        )}
      </div>
    ),
    readouts: (z) => [
      ["Value of Z", written(z)],
      ["Does the line touch the region?", meets(problem, z) ? "Yes" : "No"],
    ],
  };
}

export const region1 = region(problems.q1, {
  title: "Region x + y ≤ 4 and the moving line 3x + 4y = Z",
  z: [0, 20],
  step: 0.1,
  start: 4,
  best: {
    16: "This is the maximum: the line touches the region only at the corner (0, 4).",
  },
  rules: ["x + y ≤ 4"],
});
export const region2 = region(problems.q2, {
  title: "Region of question 2 and the moving line −3x + 4y = Z",
  z: [-20, 18],
  step: 0.2,
  start: 8,
  best: {
    [-12]:
      "This is the minimum: the line touches the region only at the corner (4, 0).",
  },
  rules: ["x + 2y ≤ 8", "3x + 2y ≤ 12"],
});
export const region3 = region(problems.q3, {
  title: "Region of question 3 and the moving line 5x + 3y = Z",
  z: [0, 16],
  step: 0.05,
  start: 3,
  best: {
    [235 / 19]:
      "This is the maximum: the line touches the region only at (20/19, 45/19).",
  },
  rules: ["3x + 5y ≤ 15", "5x + 2y ≤ 10"],
});
export const region4 = region(problems.q4, {
  title: "Open region of question 4 and the moving line 3x + 5y = Z",
  z: [3, 18],
  step: 0.1,
  start: 13,
  best: {
    7: "This is the minimum: below 7 the line leaves the region. It touches (3/2, 1/2).",
  },
  rules: ["x + 3y ≥ 3", "x + y ≥ 2"],
});
export const region5 = region(problems.q5, {
  title: "Region of question 5 and the moving line 3x + 2y = Z",
  z: [0, 24],
  step: 0.1,
  start: 6,
  best: {
    18: "This is the maximum: the line touches the region only at the corner (4, 3).",
  },
  rules: ["x + 2y ≤ 10", "3x + y ≤ 15"],
});
export const region6 = region(problems.q6, {
  title: "Open region of question 6 and the moving line x + 2y = Z",
  z: [2, 14],
  step: 0.1,
  start: 11,
  best: {
    6: "This is the minimum. The line lies on the whole edge from (6, 0) to (0, 3): every point there is an answer.",
  },
  rules: ["2x + y ≥ 3", "x + 2y ≥ 6"],
});
export const region7 = region(problems.q7, {
  title: "Region of question 7 and the moving line 5x + 10y = Z",
  z: [150, 720],
  step: 5,
  start: 450,
  best: {
    300: "This is the minimum: the line touches the region only at the corner (60, 0).",
    600: "This is the maximum. The line lies on the whole edge from (120, 0) to (60, 30).",
  },
  rules: ["x + 2y ≤ 120", "x + y ≥ 60", "x − 2y ≥ 0"],
});
export const region8 = region(problems.q8, {
  title: "Region of question 8 and the moving line x + 2y = Z",
  z: [40, 460],
  step: 5,
  start: 250,
  best: {
    100: "This is the minimum. The line lies on the whole edge from (0, 50) to (20, 40).",
    400: "This is the maximum: the line touches the region only at the corner (0, 200).",
  },
  rules: ["x + 2y ≥ 100", "2x − y ≤ 0", "2x + y ≤ 200"],
});
export const region9 = region(problems.q9, {
  title: "Open region of question 9 and the moving line −x + 2y = Z",
  z: [-8, 9],
  step: 0.1,
  start: -4,
  best: {
    1: "1 is the largest corner value. But the region is open: move the line on, and Z still grows.",
  },
  rules: ["x ≥ 3", "x + y ≥ 5", "x + 2y ≥ 6"],
});
export const region10 = region(problems.q10, {
  title: "Two half planes that never meet",
  z: [0, 10],
  step: 0.1,
  start: 4,
  best: {},
  rules: ["x − y ≤ −1", "−x + y ≤ 0"],
});
