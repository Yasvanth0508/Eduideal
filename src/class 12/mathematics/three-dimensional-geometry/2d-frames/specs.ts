import { num } from "../../shared/frames";
import type { PlainSpec } from "../../shared/plain-frame";
import type { PlainArc, PlainLine } from "../../shared/plain-math";
import {
  add,
  angle,
  cross,
  dot,
  feet,
  less,
  size,
  unit,
  type Vec,
} from "../../shared/space";
import { ijk, line, LINES_10 } from "../tex";

/* What each picture shows. The place of the cards is in layouts.ts. */

const RED = "#C0222E";
const BLUE = "#2563EB";
const GREEN = "#15803D";
const VIOLET = "#7C3AED";
const AMBER = "#C2620A";
const INK = "#334155";
const O: Vec = [0, 0, 0];
const E1: Vec = [1, 0, 0];
const E2: Vec = [0, 1, 0];
const E3: Vec = [0, 0, 1];
const scale = (v: Vec, k: number): Vec => add(O, v, k);
const at = ([x, y, z]: Vec) => `(${num(x)}, ${num(y)}, ${num(z)})`;
const rounded = (p: Vec) => p.map((n) => Number(n.toFixed(1)) || 0) as Vec;
/** Part of the slider that belongs to step i of n, from 0 to 1. */
const share = (v: number, i: number, n: number) =>
  Math.min(1, Math.max(0, v * n - i));
const which = (v: number, n: number) => Math.min(n - 1, Math.floor(v * n));
const slide = (label: string, initial = 0): PlainSpec["control"] => ({
  id: "v",
  label,
  min: 0,
  max: 1,
  step: 0.01,
  initial,
  display: (v) => `${num(v * 100, 0)} %`,
});
/** A slider with a few stops: 0, 1/2, 1 for three stops. */
const stops = (label: string, names: string[]): PlainSpec["control"] => ({
  id: "v",
  label,
  min: 0,
  max: 1,
  step: 0.01,
  initial: 0,
  display: (v) => names[which(v, names.length)],
});

/* ---------- Exercise 11.1 ---------- */

const slanted: Vec = unit([0, -1, 1]);
export const threeAngles: PlainSpec = {
  title: "A line that makes the angles 90°, 135° and 45° with the axes",
  axes: 1.25,
  control: slide("Open the angles", 1),
  scene: (v) => ({
    lines: [
      {
        id: "line",
        kind: "line",
        from: scale(slanted, -0.9),
        to: scale(slanted, 1.35),
        color: VIOLET,
        name: "The line",
        tex: line(O, [0, -1, 1]),
        about: "goes through the origin",
      },
    ],
    arcs: (
      [
        [E1, 0.55, "#DC2626", "90°"],
        [E2, 0.42, GREEN, "135°"],
        [E3, 0.62, BLUE, "45°"],
      ] as [Vec, number, string, string][]
    ).map(([axis, r, color, text], i) => ({
      at: O,
      a: axis,
      b: slanted,
      r,
      color,
      open: Math.max(0.001, share(v, i, 3)),
      text: share(v, i, 3) > 0.9 ? text : "",
    })),
  }),
  caption: (v) =>
    [
      "Red: the angle with the x-axis is 90°, so l = cos 90° = 0.",
      "Green: the angle with the y-axis is 135°, so m = cos 135° = −1/√2.",
      "Blue: the angle with the z-axis is 45°, so n = cos 45° = 1/√2.",
    ][which(v, 3)],
  readouts: () => [
    ["l = cos 90°", "0"],
    ["m = cos 135°", "−1/√2"],
    ["n = cos 45°", "1/√2"],
  ],
};
const diagonal: Vec = [1, 1, 1];
const edges: [Vec, Vec][] = [
  [E1, [1, 1, 0]],
  [E1, [1, 0, 1]],
  [E2, [1, 1, 0]],
  [E2, [0, 1, 1]],
  [E3, [1, 0, 1]],
  [E3, [0, 1, 1]],
  [[1, 1, 0], diagonal],
  [[1, 0, 1], diagonal],
  [[0, 1, 1], diagonal],
];
export const equalAngles: PlainSpec = {
  title: "The diagonal of a cube makes equal angles with the three axes",
  axes: 1.35,
  control: slide("Open the angles", 1),
  scene: (v) => ({
    lines: [
      ...edges.map(([from, to], i): PlainLine => ({
        id: `edge${i}`,
        kind: "rod",
        from,
        to,
        color: "#94A3B8",
        thin: true,
      })),
      {
        id: "line",
        kind: "arrow",
        from: O,
        to: diagonal,
        color: VIOLET,
        name: "The line",
        tex: line(O, diagonal),
        about: "long diagonal of a cube",
      },
    ],
    arcs: (
      [
        [E1, "#DC2626"],
        [E2, GREEN],
        [E3, BLUE],
      ] as [Vec, string][]
    ).map(([axis, color], i) => ({
      at: O,
      a: axis,
      b: diagonal,
      r: 0.62,
      color,
      open: Math.max(0.001, share(v, i, 3)),
      text: share(v, i, 3) > 0.9 ? "α" : "",
    })),
  }),
  caption: (v) =>
    v > 0.97
      ? "All three angles are the same: cos²α + cos²α + cos²α = 1."
      : [
          "The angle with the x-axis is α.",
          "The angle with the y-axis is α too.",
          "The angle with the z-axis is also α.",
        ][which(v, 3)],
  readouts: () => [
    ["l = m = n", "± 1/√3"],
    ["Angle α", `${num(angle(E1, diagonal), 1)}°`],
  ],
};
const legs = [18, 12, 4];
const walkTo = (v: number): Vec => {
  let left = v * 34;
  const [x, y, z] = legs.map((leg) => {
    const part = Math.min(leg, left);
    left -= part;
    return part;
  });
  return [-x, y, -z];
};
export const fromRatios: PlainSpec = {
  title: "The vector (−18, 12, −4) has the length 22",
  axes: 9,
  control: slide("Walk along the axes", 1),
  grab: walkTo,
  scene: (v) => {
    const p = walkTo(v);
    const way: Vec[] = [O, [p[0], 0, 0], [p[0], p[1], 0], p];
    return {
      lines: [
        ...[0, 1, 2].map((i): PlainLine => ({
          id: `leg${i}`,
          kind: "rod",
          from: way[i],
          to: way[i + 1],
          color: AMBER,
          thin: true,
        })),
        {
          id: "vector",
          kind: "arrow",
          from: O,
          to: p,
          color: VIOLET,
          name: "The vector",
          tex: "\\vec v = -18\\hat i+12\\hat j-4\\hat k",
          about: "its length is 22",
        },
      ],
      points: [
        { name: "Start", at: O, color: INK },
        ...(v > 0.53
          ? [
              {
                name: "18 back",
                at: [-9, 0, 0] as Vec,
                color: AMBER,
                bare: true,
              },
            ]
          : []),
        ...(v > 0.88
          ? [
              {
                name: "12 right",
                at: [-18, 6, 0] as Vec,
                color: AMBER,
                bare: true,
              },
            ]
          : []),
        ...(v > 0.99
          ? [
              {
                name: "4 down",
                at: [-18, 12, -2] as Vec,
                color: AMBER,
                bare: true,
              },
            ]
          : []),
      ],
    };
  },
  caption: (v) =>
    v > 0.99
      ? "You are at (−18, 12, −4). The straight way back is √(18² + 12² + 4²) = 22."
      : v * 34 <= 18
        ? "First go back along the x-axis: −18."
        : v * 34 <= 30
          ? "Now go right, along y: +12."
          : "Last go down, along z: −4.",
  readouts: () => [
    ["l = −18 ÷ 22", "−9/11"],
    ["m = 12 ÷ 22", "6/11"],
    ["n = −4 ÷ 22", "−2/11"],
  ],
};
const [A4, B4, C4]: Vec[] = [
  [2, 3, 4],
  [-1, -2, 1],
  [5, 8, 7],
];
const beside = unit(cross([3, 5, 3], [1, 0.62, 0.52]));
export const collinear: PlainSpec = {
  title: "The points A, B and C lie on one line",
  control: slide("Stretch the arrow AB"),
  scene: (v) => {
    const times = 1 - 3 * v;
    const from = add(B4, beside, 1.5);
    return {
      lines: [
        {
          id: "line",
          kind: "line",
          from: add(A4, [3, 5, 3], -1.4),
          to: add(A4, [3, 5, 3], 1.4),
          color: VIOLET,
          name: "One line",
          tex: "\\frac{x-2}{3} = \\frac{y-3}{5} = \\frac{z-4}{3}",
          about: "A, B and C are on it",
        },
        {
          id: "bc",
          kind: "arrow",
          from: add(B4, beside, -1.5),
          to: add(C4, beside, -1.5),
          color: BLUE,
          name: "From B to C",
          tex: "6,\\ 10,\\ 6",
          about: "direction ratios",
        },
        {
          id: "ab",
          kind: "arrow",
          from,
          to: add(from, [-3, -5, -3], times),
          color: RED,
          name: `${num(times, 1)} times AB`,
          tex: `${rounded(scale([-3, -5, -3], times)).join(",\\ ")}`,
          about: "AB is −3, −5, −3",
        },
      ],
      points: [
        { name: "A", at: A4, color: INK, text: at(A4) },
        { name: "B", at: B4, color: INK, text: at(B4) },
        { name: "C", at: C4, color: INK, text: at(C4) },
      ],
    };
  },
  caption: (v) =>
    v > 0.985
      ? "−2 times AB is exactly BC. So AB and BC are parallel, and they share B."
      : "Move the slider. When does the red arrow become as long as the blue one?",
  readouts: () => [
    ["AB", "−3, −5, −3"],
    ["BC", "6, 10, 6"],
    ["BC ÷ AB", "−2, −2, −2"],
  ],
};
const [A5, B5, C5]: Vec[] = [
  [3, 5, -4],
  [-1, 1, 2],
  [-5, -5, -2],
];
const sides: [string, Vec, Vec, string, string][] = [
  ["AB", A5, B5, "2√17", "−2/√17, −2/√17, 3/√17"],
  ["BC", B5, C5, "2√17", "−2/√17, −3/√17, −2/√17"],
  ["CA", C5, A5, "2√42", "4/√42, 5/√42, −1/√42"],
];
export const triangle: PlainSpec = {
  title: "Triangle with the corners A, B and C",
  control: stops("Choose a side", ["AB", "BC", "CA"]),
  scene: (v) => ({
    faces: [{ points: [A5, B5, C5], color: "#F59E0B" }],
    focus: [sides[which(v, 3)][0]],
    lines: sides.map(([name, from, to], i) => ({
      id: name,
      kind: "arrow",
      from,
      to,
      color: [RED, BLUE, GREEN][i],
      name: `Side ${name}`,
      tex: `\\overrightarrow{${name}} = ${ijk(less(to, from))}`,
      about: `length ${sides[i][3]}`,
    })),
    points: [
      { name: "A", at: A5, color: INK, text: at(A5) },
      { name: "B", at: B5, color: INK, text: at(B5) },
      { name: "C", at: C5, color: INK, text: at(C5) },
    ],
  }),
  caption: (v) => {
    const [name, from, to, long] = sides[which(v, 3)];
    return `${name}: end minus start gives ${less(to, from)
      .map((n) => num(n))
      .join(", ")}. Divide by the length ${long}.`;
  },
  readouts: () => sides.map(([name, , , , cosines]) => [name, cosines]),
};

/* ---------- Exercise 11.2 ---------- */

const three: Vec[] = [
  [12, -3, -4],
  [4, 12, 3],
  [3, -4, 12],
];
const tests: [number, number, string][] = [
  [0, 1, "48 − 36 − 12 = 0"],
  [1, 2, "12 − 48 + 36 = 0"],
  [2, 0, "36 + 12 − 48 = 0"],
];
export const perpendicularThree: PlainSpec = {
  title: "Three lines through one point, each at right angles to the others",
  control: stops("Choose a pair", ["1 and 2", "2 and 3", "3 and 1"]),
  scene: (v) => {
    const [i, j] = tests[which(v, 3)];
    return {
      focus: [`l${i}`, `l${j}`],
      lines: three.map((d, k) => ({
        id: `l${k}`,
        kind: "arrow",
        from: O,
        to: unit(d),
        color: [RED, GREEN, VIOLET][k],
        name: `Line ${k + 1}`,
        tex: `\\tfrac{1}{13}(${ijk(d)})`,
        about: "direction, length 1",
      })),
      arcs: [
        {
          at: O,
          a: three[i],
          b: three[j],
          r: 0.3,
          color: AMBER,
          text: "90°",
        },
      ],
    };
  },
  caption: (v) => {
    const [i, j, sum] = tests[which(v, 3)];
    return `Lines ${i + 1} and ${j + 1}: ${sum}. The sum is zero, so this is a right angle.`;
  },
  readouts: () =>
    tests.map(([i, j, sum]) => [`Lines ${i + 1} and ${j + 1}`, sum]),
};
const [A2, B2, C2, D2]: Vec[] = [
  [1, -1, 2],
  [3, 4, -2],
  [0, 3, 2],
  [3, 5, 6],
];
const [ab2, cd2] = [less(B2, A2), less(D2, C2)];
const meet2 = add(A2, ab2, 0.5);
export const perpendicularPair: PlainSpec = {
  title: "The lines AB and CD are at right angles",
  control: slide("Move CD until it meets AB"),
  scene: (v) => {
    const shift = scale(less(meet2, C2), v);
    const [c, d] = [add(C2, shift), add(D2, shift)];
    return {
      lines: [
        {
          id: "ab",
          kind: "line",
          from: add(A2, ab2, -0.3),
          to: add(A2, ab2, 1.3),
          color: RED,
          name: "Line AB",
          tex: "2,\\ 5,\\ -4",
          about: "direction ratios",
        },
        {
          id: "cd",
          kind: "line",
          from: add(c, cd2, -0.3),
          to: add(c, cd2, 1.35),
          color: BLUE,
          name: "Line CD",
          tex: "3,\\ 2,\\ 4",
          about: "direction ratios",
        },
      ],
      points: [
        { name: "A", at: A2, color: RED, text: at(A2) },
        { name: "B", at: B2, color: RED, text: at(B2) },
        { name: "C", at: c, color: BLUE, text: v < 0.01 ? at(C2) : "" },
        { name: "D", at: d, color: BLUE, text: v < 0.01 ? at(D2) : "" },
      ],
      arcs:
        v > 0.985
          ? [{ at: meet2, a: ab2, b: cd2, r: 1.5, color: AMBER, text: "90°" }]
          : [],
    };
  },
  caption: (v) =>
    v > 0.985
      ? "Now they meet: a right angle. 2 × 3 + 5 × 2 + (−4) × 4 = 6 + 10 − 16 = 0."
      : "Moving a line does not turn it. Its direction ratios stay the same.",
  readouts: () => [
    ["AB", "2, 5, −4"],
    ["CD", "3, 2, 4"],
    ["Sum of products", "6 + 10 − 16 = 0"],
  ],
};
const [A3, B3, C3, D3]: Vec[] = [
  [4, 7, 8],
  [2, 3, 4],
  [-1, -2, 1],
  [1, 2, 5],
];
const way3: Vec = [2, 4, 4];
const gap3 = (() => {
  const w = less(B3, C3);
  return add(w, way3, -dot(w, way3) / dot(way3, way3));
})();
export const parallelPair: PlainSpec = {
  title: "The lines AB and CD have the same direction",
  control: slide("Move the green bridge"),
  scene: (v) => {
    const p = add(C3, way3, 1.15 * v - 0.05);
    return {
      lines: [
        {
          id: "ab",
          kind: "line",
          from: add(B3, way3, -0.3),
          to: add(B3, way3, 1.3),
          color: RED,
          name: "Line AB",
          tex: "-2,\\ -4,\\ -4",
          about: "direction ratios",
        },
        {
          id: "cd",
          kind: "line",
          from: add(C3, way3, -0.3),
          to: add(C3, way3, 1.45),
          color: BLUE,
          name: "Line CD",
          tex: "2,\\ 4,\\ 4",
          about: "direction ratios",
        },
        {
          id: "gap",
          kind: "rod",
          from: p,
          to: add(p, gap3),
          color: GREEN,
        },
      ],
      points: [
        { name: "A", at: A3, color: RED, text: at(A3) },
        { name: "B", at: B3, color: RED, text: at(B3) },
        { name: "C", at: C3, color: BLUE, text: at(C3) },
        { name: "D", at: D3, color: BLUE, text: at(D3) },
      ],
    };
  },
  caption: () =>
    "The green bridge always has the same length. So the lines never come closer: they are parallel.",
  readouts: () => [
    ["AB", "−2, −4, −4"],
    ["CD", "2, 4, 4"],
    ["AB ÷ CD", "−1, −1, −1"],
  ],
};

/** A point runs along a line when λ changes. */
function run({
  title,
  a,
  b,
  range = [-1, 2],
  tex,
  given,
  axes,
  start = 1,
}: {
  title: string;
  a: Vec;
  b: Vec;
  range?: [number, number];
  /** Equation of the line, if it is not the vector form. */
  tex?: string;
  /** A given line with the same direction. */
  given?: { point: Vec; tex: string };
  axes: number;
  start?: number;
}): PlainSpec {
  const place = (v: number) => add(a, b, v);
  const [low, high] = range;
  const onAxis = size(a) === 0;
  return {
    title,
    axes,
    grab: place,
    control: {
      id: "v",
      label: "Number λ",
      min: low,
      max: high,
      step: 0.1,
      initial: start,
      display: (v) => num(v, 1),
    },
    scene: (v) => {
      const p = place(v);
      const seen = rounded(p);
      return {
        lines: [
          ...(given
            ? [
                {
                  id: "given",
                  kind: "line" as const,
                  from: add(given.point, b, -0.9),
                  to: add(given.point, b, 1.5),
                  color: "#64748B",
                  name: "Given line",
                  tex: given.tex,
                  about: "gives the direction",
                },
              ]
            : onAxis
              ? []
              : [
                  {
                    id: "b",
                    kind: "arrow" as const,
                    from: O,
                    to: b,
                    color: AMBER,
                    name: "Direction b",
                    tex: `\\vec b = ${ijk(b)}`,
                    about: "where the line goes",
                  },
                ]),
          {
            id: "line",
            kind: "line",
            from: place(low - (high - low) * 0.11),
            to: place(high + (high - low) * 0.3),
            color: RED,
            name: "The line",
            tex: tex ?? line(a, b),
            about: given
              ? "new line through A"
              : onAxis
                ? "runs along the x-axis"
                : "goes through A, parallel to b",
          },
          ...(onAxis
            ? []
            : [
                {
                  id: "r",
                  kind: "arrow" as const,
                  from: O,
                  to: p,
                  color: GREEN,
                  name: "Position of P",
                  tex: `\\vec r = ${ijk(seen)}`,
                  about: "from the origin O to P",
                },
              ]),
        ],
        points: [
          {
            name: onAxis ? "O" : "A",
            at: a,
            color: onAxis ? INK : BLUE,
            text: at(a),
          },
          { name: "P", at: p, color: GREEN, text: at(seen), strong: true },
        ],
      };
    },
    caption: (v) => {
      const p = at(rounded(place(v)));
      if (onAxis)
        return `λ = ${num(v, 1)}: P is at ${p}. Only x changes. y and z stay 0.`;
      return Math.abs(v) < 0.05
        ? "λ = 0: no step along the line. P is at the given point A."
        : `λ = ${num(v, 1)}: start at A, go ${num(Math.abs(v), 1)} × b ${v < 0 ? "backwards" : "forwards"}, and you are at P ${p}.`;
    },
    readouts: (v) => {
      const p = place(v);
      return [
        ["x", num(p[0], 1)],
        ["y", num(p[1], 1)],
        ["z", num(p[2], 1)],
      ];
    },
  };
}
export const run4 = run({
  title: "Line through (1, 2, 3) with the direction 3i + 2j − 2k",
  a: [1, 2, 3],
  b: [3, 2, -2],
  axes: 2.6,
});
export const run5 = run({
  title: "Line through (2, −1, 4) with the direction i + 2j − k",
  a: [2, -1, 4],
  b: [1, 2, -1],
  axes: 2.4,
});
export const run6 = run({
  title: "Line through (−2, 4, −5), parallel to a given line",
  a: [-2, 4, -5],
  b: [3, 5, 6],
  range: [-0.6, 1.2],
  given: {
    point: [-3, 4, -8],
    tex: "\\frac{x+3}{3} = \\frac{y-4}{5} = \\frac{z+8}{6}",
  },
  tex: "\\frac{x+2}{3} = \\frac{y-4}{5} = \\frac{z+5}{6}",
  axes: 4,
});
export const run7 = run({
  title: "Line through (5, −4, 6) with the direction 3i + 7j + 2k",
  a: [5, -4, 6],
  b: [3, 7, 2],
  range: [-0.8, 1.2],
  axes: 4.5,
});
export const runAxis = run({
  title: "The line through the origin along the x-axis",
  a: O,
  b: E1,
  range: [-2, 3],
  axes: 2.4,
  start: 2,
});

/** Two directions that start at one point, seen from the front. */
function angleSpec(
  title: string,
  b1: Vec,
  b2: Vec,
  sum: string,
  result: string,
): PlainSpec {
  const wide = angle(b1, b2);
  const right = Math.abs(wide - 90) < 1e-6;
  const turn = (wide * Math.PI) / 180;
  const u: Vec = [1, 0, 0];
  const w: Vec = [Math.cos(turn), Math.sin(turn), 0];
  return {
    title,
    flat: true,
    control: slide("Open the angle", 1),
    scene: (v) => ({
      lines: [
        {
          id: "b1",
          kind: "line",
          from: scale(u, -0.45),
          to: scale(u, 1),
          color: RED,
          name: "Direction of line 1",
          tex: `\\vec b_1 = ${ijk(b1)}`,
        },
        {
          id: "b2",
          kind: "line",
          from: scale(w, -0.45),
          to: w,
          color: BLUE,
          name: "Direction of line 2",
          tex: `\\vec b_2 = ${ijk(b2)}`,
        },
      ],
      arcs: [
        {
          at: O,
          a: u,
          b: w,
          r: right ? 0.3 : wide < 35 ? 0.56 : 0.36,
          color: v > 0.99 && right ? GREEN : VIOLET,
          open: Math.max(0.001, v),
          text: v < 0.08 ? "" : `${num(wide * v, 1)}°`,
        },
      ],
    }),
    caption: (v) =>
      v > 0.99
        ? result
        : `Put both directions at one point. Then open the angle. ${sum}`,
    readouts: () => [
      ["b₁ · b₂", num(dot(b1, b2))],
      ["|b₁|", num(size(b1))],
      ["|b₂|", num(size(b2))],
    ],
  };
}
export const angle8a = angleSpec(
  "Angle between the directions (3, 2, 6) and (1, 2, 2)",
  [3, 2, 6],
  [1, 2, 2],
  "3 + 4 + 12 = 19.",
  "cos θ = 19 ÷ (7 × 3) = 19/21, so θ = 25.2°.",
);
export const angle8b = angleSpec(
  "Angle between the directions (1, −1, −2) and (3, −5, −4)",
  [1, -1, -2],
  [3, -5, -4],
  "3 + 5 + 8 = 16.",
  "cos θ = 16 ÷ (√6 × 5√2) = 8/(5√3), so θ = 22.5°.",
);
export const angle9a = angleSpec(
  "Angle between the directions (2, 5, −3) and (−1, 8, 4)",
  [2, 5, -3],
  [-1, 8, 4],
  "−2 + 40 − 12 = 26.",
  "cos θ = 26 ÷ (√38 × 9), so θ = 62.1°.",
);
export const angle9b = angleSpec(
  "Angle between the directions (2, 2, 1) and (4, 1, 8)",
  [2, 2, 1],
  [4, 1, 8],
  "8 + 2 + 8 = 18.",
  "cos θ = 18 ÷ (3 × 9) = 2/3, so θ = 48.2°.",
);
export const angle11 = angleSpec(
  "The directions (7, −5, 1) and (1, 2, 3) are at right angles",
  [7, -5, 1],
  [1, 2, 3],
  "7 − 10 + 3 = 0.",
  "The sum of the products is 7 − 10 + 3 = 0, so the angle is 90°.",
);
export const angleM1 = angleSpec(
  "An example with a = 3, b = 1, c = 2",
  [3, 1, 2],
  [-1, -1, 2],
  "Example: a = 3, b = 1, c = 2.",
  "Example a = 3, b = 1, c = 2: −3 − 1 + 4 = 0, so the angle is 90°.",
);

/** The slider changes a number inside the directions. */
function search({
  title,
  letter,
  range,
  best,
  b1,
  b2,
  sum,
  lines,
}: {
  title: string;
  letter: string;
  range: [number, number];
  best: [number, string];
  b1: (n: number) => Vec;
  b2: (n: number) => Vec;
  sum: string;
  /** Both lines as the question gives them. */
  lines: [string, string];
}): PlainSpec {
  const close = (n: number) => Math.abs(n - best[0]) < 0.012;
  return {
    title,
    flat: true,
    control: {
      id: "v",
      label: `Value of ${letter}`,
      min: range[0],
      max: range[1],
      step: 0.02,
      initial: range[0],
      display: (n) => num(n),
    },
    scene: (n) => {
      const wide = close(n) ? 90 : angle(b1(n), b2(n));
      const turn = (wide * Math.PI) / 180;
      const w: Vec = [Math.cos(turn), Math.sin(turn), 0];
      return {
        lines: [
          {
            id: "b1",
            kind: "line",
            from: scale(E1, -0.8),
            to: E1,
            color: RED,
            name: "Line 1",
            tex: lines[0],
          },
          {
            id: "b2",
            kind: "line",
            from: scale(w, -0.5),
            to: w,
            color: BLUE,
            name: "Line 2",
            tex: lines[1],
          },
        ],
        arcs: [
          {
            at: O,
            a: E1,
            b: w,
            r: 0.34,
            color: close(n) ? GREEN : VIOLET,
            text: `${num(wide, 1)}°`,
          },
        ],
      };
    },
    caption: (n) =>
      close(n)
        ? `Found it! At ${letter} = ${best[1]} the sum of the products is 0: right angle.`
        : `${sum} = ${num(dot(b1(n), b2(n)))}. It is not 0, so the angle is not 90°. Move ${letter}.`,
    readouts: (n) => [
      [
        "Ratios of line 1",
        b1(n)
          .map((x) => num(x))
          .join(", "),
      ],
      [
        "Ratios of line 2",
        b2(n)
          .map((x) => num(x))
          .join(", "),
      ],
      ["Sum of products", num(close(n) ? 0 : dot(b1(n), b2(n)))],
    ],
  };
}
export const searchP = search({
  title: "The number p turns the lines. At one value they are at right angles",
  letter: "p",
  range: [1, 12],
  best: [70 / 11, "70/11"],
  b1: (p) => [-3, (2 * p) / 7, 2],
  b2: (p) => [(-3 * p) / 7, 1, -5],
  sum: "11p/7 − 10",
  lines: LINES_10,
});
export const searchK = search({
  title: "The number k turns the lines. At one value they are at right angles",
  letter: "k",
  range: [-4, 2],
  best: [-10 / 7, "−10/7"],
  b1: (k) => [-3, 2 * k, 2],
  b2: (k) => [3 * k, 1, -5],
  sum: "−7k − 10",
  lines: [
    "\\frac{x-1}{-3} = \\frac{y-2}{2k} = \\frac{z-3}{2}",
    "\\frac{x-1}{3k} = \\frac{y-1}{1} = \\frac{z-6}{-5}",
  ],
});

/** Two skew lines. P and Q move until the way between them is shortest. */
function gapSpec({
  title,
  a1,
  b1,
  a2,
  b2,
  answer,
  d,
  spans,
  lines = [line(a1, b1), line(a2, b2, "\\mu")],
}: {
  title: string;
  a1: Vec;
  b1: Vec;
  a2: Vec;
  b2: Vec;
  answer: string;
  /** Shortest distance in TeX. */
  d: string;
  spans: [[number, number], [number, number]];
  lines?: [string, string];
}): PlainSpec {
  const [p1, q1] = feet(a1, b1, a2, b2);
  const gap = less(q1, p1);
  return {
    title,
    control: slide("Move P and Q to the shortest place"),
    scene: (v) => {
      const p = add(a1, less(p1, a1), v);
      const q = add(a2, less(q1, a2), v);
      const done = v > 0.985;
      const mark = size(gap) * 0.24;
      const arcs: PlainArc[] = done
        ? [
            { at: p1, a: b1, b: gap, r: mark, color: AMBER },
            { at: q1, a: b2, b: scale(gap, -1), r: mark, color: AMBER },
          ]
        : [];
      return {
        lines: [
          {
            id: "l1",
            kind: "line",
            from: add(a1, b1, spans[0][0]),
            to: add(a1, b1, spans[0][1]),
            color: RED,
            name: "Line 1",
            tex: lines[0],
          },
          {
            id: "l2",
            kind: "line",
            from: add(a2, b2, spans[1][0]),
            to: add(a2, b2, spans[1][1]),
            color: BLUE,
            name: "Line 2",
            tex: lines[1],
          },
          {
            id: "d",
            kind: "rod",
            from: p,
            to: q,
            color: GREEN,
            name: done ? "Shortest distance" : "Bridge PQ",
            tex: done ? `d = ${d}` : `PQ = ${num(size(less(q, p)))}`,
          },
        ],
        arcs,
        points: [
          { name: "P", at: p, color: RED, text: v < 0.01 ? at(a1) : "" },
          { name: "Q", at: q, color: BLUE, text: v < 0.01 ? at(a2) : "" },
        ],
      };
    },
    caption: (v) =>
      v > 0.985
        ? `Now PQ is at right angles to both lines. No bridge is shorter: d = ${answer}.`
        : "P runs on line 1 and Q on line 2. Watch the length of the bridge.",
    readouts: (v) => {
      const p = add(a1, less(p1, a1), v);
      const q = add(a2, less(q1, a2), v);
      return [
        ["Length PQ now", num(size(less(q, p)))],
        ["Shortest distance", answer],
      ];
    },
  };
}
export const gap12 = gapSpec({
  title: "Shortest distance between two skew lines, question 12",
  a1: [1, 2, 1],
  b1: [1, -1, 1],
  a2: [2, -1, -1],
  b2: [2, 1, 2],
  answer: "3√2/2 = 2.12",
  d: "\\frac{3\\sqrt2}{2}",
  spans: [
    [-0.8, 3.4],
    [-0.5, 2.1],
  ],
});
export const gap13 = gapSpec({
  title: "Shortest distance between two skew lines, question 13",
  a1: [-1, -1, -1],
  b1: [7, -6, 1],
  a2: [3, 5, 7],
  b2: [1, -2, 1],
  answer: "2√29 = 10.77",
  d: "2\\sqrt{29}",
  spans: [
    [-1, 1.1],
    [-3.2, 3.2],
  ],
  lines: [
    "\\frac{x+1}{7} = \\frac{y+1}{-6} = \\frac{z+1}{1}",
    "\\frac{x-3}{1} = \\frac{y-5}{-2} = \\frac{z-7}{1}",
  ],
});
export const gap14 = gapSpec({
  title: "Shortest distance between two skew lines, question 14",
  a1: [1, 2, 3],
  b1: [1, -3, 2],
  a2: [4, 5, 6],
  b2: [2, 3, 1],
  answer: "3/√19 = 0.69",
  d: "\\frac{3}{\\sqrt{19}}",
  spans: [
    [-1.1, 1.2],
    [-2.1, 0.45],
  ],
});
export const gap15 = gapSpec({
  title: "Shortest distance between two skew lines, question 15",
  a1: [1, -2, 3],
  b1: [-1, 1, -2],
  a2: [1, -1, -1],
  b2: [1, 2, -2],
  answer: "8/√29 = 1.49",
  d: "\\frac{8}{\\sqrt{29}}",
  spans: [
    [-0.8, 2.6],
    [-2.1, 1.1],
  ],
  lines: [
    line([1, -2, 3], [-1, 1, -2], "t"),
    line([1, -1, -1], [1, 2, -2], "s"),
  ],
});
export const gapM4 = gapSpec({
  title: "Shortest distance between two skew lines, question 4",
  a1: [6, 2, 2],
  b1: [1, -2, 2],
  a2: [-4, 0, -1],
  b2: [3, -2, -2],
  answer: "9",
  d: "9",
  spans: [
    [-2.2, 2.4],
    [-1.2, 2.4],
  ],
});

const P5: Vec = [1, 2, -4];
const [g1, g2, n5]: Vec[] = [
  [3, -16, 7],
  [3, 8, -5],
  [2, 3, 6],
];
export const bothPerpendicular: PlainSpec = {
  title: "A line through (1, 2, −4) at right angles to two given directions",
  control: slide("Let the new line grow"),
  scene: (v) => {
    const [u, w] = [unit(g1), unit(g2)];
    const s = 5;
    const far = Math.max(0.05, v);
    return {
      faces: [
        {
          points: [
            add(P5, u, s),
            add(P5, w, s),
            add(P5, u, -s),
            add(P5, w, -s),
          ],
          color: "#64748B",
        },
      ],
      lines: [
        {
          id: "b1",
          kind: "line",
          from: add(P5, u, -s),
          to: add(P5, u, s),
          color: VIOLET,
          name: "Direction of line 1",
          tex: `\\vec b_1 = ${ijk(g1)}`,
        },
        {
          id: "b2",
          kind: "line",
          from: add(P5, w, -s),
          to: add(P5, w, s),
          color: BLUE,
          name: "Direction of line 2",
          tex: `\\vec b_2 = ${ijk(g2)}`,
        },
        {
          id: "new",
          kind: "line",
          from: add(P5, n5, -0.55 * far),
          to: add(P5, n5, 0.95 * far),
          color: RED,
          name: "New line",
          tex: line(P5, n5),
          about: "direction b₁ × b₂",
        },
      ],
      points: [{ name: "Point", at: P5, color: INK, text: at(P5) }],
      arcs:
        v > 0.985
          ? [
              { at: P5, a: g1, b: n5, r: 1.3, color: AMBER },
              { at: P5, a: g2, b: n5, r: 1.3, color: AMBER },
            ]
          : [],
    };
  },
  caption: (v) =>
    v > 0.985
      ? "The new line stands straight up on both directions: b₁ × b₂ = 12 × (2, 3, 6)."
      : "Two given directions lie in the grey sheet. Which line stands straight up on both?",
  readouts: () => [
    ["(3, −16, 7) · (2, 3, 6)", "6 − 48 + 42 = 0"],
    ["(3, 8, −5) · (2, 3, 6)", "6 + 24 − 30 = 0"],
  ],
};
