import { num, type Story } from "../../shared/frames";
import {
  add,
  angle,
  cross,
  dot,
  feet,
  less,
  seen,
  size,
  spaceStory,
  unit,
  type Vec,
} from "../../shared/space";
import { plainFrame } from "../../shared/plain-frame";
import { ijk, line, LINES_10 } from "../tex";

const RED = "#C0222E";
const BLUE = "#2563EB";
const GREEN = "#15803D";
const VIOLET = "#7C3AED";
const AMBER = "#D97706";
const O: Vec = [0, 0, 0];
const E1: Vec = [1, 0, 0];
const E2: Vec = [0, 1, 0];
const E3: Vec = [0, 0, 1];
const at = ([x, y, z]: Vec) => `(${num(x)}, ${num(y)}, ${num(z)})`;
const rounded = (p: Vec) => p.map((n) => Number(n.toFixed(1))) as Vec;
const half = Math.SQRT1_2;

/* ---------- Exercise 11.1 ---------- */

const slanted: Vec = [0, -half, half];
export const threeAngles = spaceStory({
  title: "A line that makes the angles 90°, 135° and 45° with the axes",
  reach: 1.25,
  axes: 1.05,
  look: E1,
  things: [
    {
      kind: "line",
      at: O,
      to: slanted,
      span: [-0.9, 1.15],
      color: VIOLET,
      note: { name: "Line", tex: line(O, [0, -1, 1]) },
    },
    {
      kind: "arc",
      at: O,
      a: E3,
      b: slanted,
      r: 0.42,
      color: BLUE,
      name: "45°",
    },
    {
      kind: "arc",
      at: O,
      a: E2,
      b: slanted,
      r: 0.26,
      color: GREEN,
      name: "135°",
    },
  ],
  strip: "Angles: 90° with x, 135° with y, 45° with z",
  hint: "Seen along the x-axis: 135° and 45° in true size",
  readouts: () => [
    ["l = cos 90°", "0"],
    ["m = cos 135°", "−0.71"],
    ["n = cos 45°", "0.71"],
  ],
});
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
export const equalAngles = spaceStory({
  title: "The diagonal of a cube makes equal angles with the three axes",
  reach: 1.2,
  axes: 1.4,
  look: diagonal,
  things: [
    ...edges.map(([from, to]) => ({
      kind: "segment" as const,
      from,
      to,
      color: "#94A3B8",
      thin: true,
    })),
    {
      kind: "arrow",
      from: O,
      to: diagonal,
      color: VIOLET,
      note: { name: "Line", tex: line(O, diagonal) },
    },
    {
      kind: "arc",
      at: O,
      a: E1,
      b: diagonal,
      r: 0.6,
      color: "#DC2626",
      name: "α",
    },
    { kind: "arc", at: O, a: E2, b: diagonal, r: 0.6, color: GREEN, name: "α" },
    { kind: "arc", at: O, a: E3, b: diagonal, r: 0.6, color: BLUE, name: "α" },
  ],
  strip: "α = β = γ, so cos²α + cos²α + cos²α = 1",
  hint: "Seen along the line: the three axes look the same",
  readouts: () => [
    ["l = m = n", "± 1/√3 = ± 0.577"],
    ["Angle with each axis", `${num(angle(E1, diagonal), 1)}°`],
  ],
});
const ratios: Vec = [-18, 12, -4];
export const fromRatios = spaceStory({
  title: "The vector (−18, 12, −4) has the length 22",
  reach: 16,
  axes: 12,
  look: cross(ratios, E3),
  things: [
    {
      kind: "arrow",
      from: O,
      to: ratios,
      color: VIOLET,
      note: { name: "Vector", tex: `\\vec v = ${ijk(ratios)}` },
    },
    {
      kind: "point",
      at: ratios,
      color: RED,
      name: "(−18, 12, −4)",
      steps: true,
      side: [0, 26],
    },
    {
      kind: "arrow",
      from: O,
      to: add(O, unit(ratios), 5),
      color: AMBER,
      note: {
        name: "Unit vector, drawn larger",
        tex: "\\hat v = -\\tfrac{9}{11}\\hat i+\\tfrac{6}{11}\\hat j-\\tfrac{2}{11}\\hat k",
      },
    },
  ],
  strip: "length = √(18² + 12² + 4²) = √484 = 22",
  hint: "Seen from the side: the arrow in its true length",
  readouts: (v) => [
    ["Length seen now", num(seen(cross(ratios, E3), v).length(ratios), 1)],
    ["True length", "22"],
    ["l, m, n", "−9/11, 6/11, −2/11"],
  ],
});
const [A4, B4, C4]: Vec[] = [
  [2, 3, 4],
  [-1, -2, 1],
  [5, 8, 7],
];
export const collinear = spaceStory({
  title: "The points A, B and C lie on one line",
  reach: 7.6,
  axes: 6,
  look: less(B4, A4),
  things: [
    {
      kind: "line",
      at: A4,
      to: [3, 5, 3],
      span: [-1.35, 1.35],
      color: VIOLET,
      note: {
        name: "Line through A, B and C",
        tex: "\\frac{x-2}{3} = \\frac{y-3}{5} = \\frac{z-4}{3}",
      },
    },
    {
      kind: "point",
      at: B4,
      color: BLUE,
      name: "B (−1, −2, 1)",
      steps: true,
      side: [12, 20],
    },
    {
      kind: "point",
      at: A4,
      color: RED,
      name: "A (2, 3, 4)",
      steps: true,
      side: [-12, -8],
    },
    {
      kind: "point",
      at: C4,
      color: GREEN,
      name: "C (5, 8, 7)",
      steps: true,
      side: [-12, -8],
    },
  ],
  strip: "AB: −3, −5, −3 and BC: 6, 10, 6 = −2 × AB",
  hint: "Seen along AB: the three points become one point",
  readouts: () => [
    ["Direction ratios of AB", "−3, −5, −3"],
    ["Direction ratios of BC", "6, 10, 6"],
    ["Ratio", "−2 in all three"],
  ],
});
const [A5, B5, C5]: Vec[] = [
  [3, 5, -4],
  [-1, 1, 2],
  [-5, -5, -2],
];
const side = (name: string, from: Vec, to: Vec) => ({
  name: `Side ${name}`,
  tex: `\\overrightarrow{${name}} = ${ijk(less(to, from))}`,
});
export const triangle = spaceStory({
  title: "Triangle with the corners A, B and C",
  reach: 7.6,
  axes: 6,
  look: cross(less(B5, A5), less(C5, A5)),
  things: [
    { kind: "face", points: [A5, B5, C5], color: "#FBBF24" },
    { kind: "arrow", from: A5, to: B5, color: RED, note: side("AB", A5, B5) },
    { kind: "arrow", from: B5, to: C5, color: BLUE, note: side("BC", B5, C5) },
    { kind: "arrow", from: C5, to: A5, color: GREEN, note: side("CA", C5, A5) },
    {
      kind: "point",
      at: A5,
      color: "#1E293B",
      name: "A (3, 5, −4)",
      side: [0, 26],
    },
    {
      kind: "point",
      at: B5,
      color: "#1E293B",
      name: "B (−1, 1, 2)",
      side: [0, -14],
    },
    {
      kind: "point",
      at: C5,
      color: "#1E293B",
      name: "C (−5, −5, −2)",
      side: [0, 26],
    },
  ],
  strip: "AB = 2√17, BC = 2√17, CA = 2√42",
  hint: "Seen from the front: AB and BC are equally long",
  readouts: () => [
    ["AB", num(size(less(B5, A5)))],
    ["BC", num(size(less(C5, B5)))],
    ["CA", num(size(less(A5, C5)))],
  ],
});

/* ---------- Exercise 11.2 ---------- */

const three: Vec[] = [
  [12, -3, -4],
  [4, 12, 3],
  [3, -4, 12],
];
export const perpendicularThree = spaceStory({
  title: "Three lines through one point, each at right angles to the others",
  reach: 1.35,
  axes: 0.9,
  look: three[2],
  things: [
    ...three.map((d, i) => ({
      kind: "arrow" as const,
      from: O,
      to: unit(d),
      color: [RED, GREEN, VIOLET][i],
      note: {
        name: `Line ${i + 1}`,
        tex: `\\vec b_${i + 1} = \\tfrac{1}{13}(${ijk(d)})`,
      },
    })),
    {
      kind: "arc",
      at: O,
      a: three[0],
      b: three[1],
      r: 0.32,
      color: AMBER,
      name: "90°",
    },
    {
      kind: "arc",
      at: O,
      a: three[1],
      b: three[2],
      r: 0.24,
      color: "#94A3B8",
      name: "",
    },
    {
      kind: "arc",
      at: O,
      a: three[2],
      b: three[0],
      r: 0.24,
      color: "#94A3B8",
      name: "",
    },
  ],
  strip: "Sum of products = 0 for each pair of lines",
  hint: "Seen along line 3: lines 1 and 2 make a true right angle",
  readouts: (v) => [
    [
      "Lines 1 and 2, seen now",
      `${num(seen(three[2], v).angle(three[0], three[1]), 0)}°`,
    ],
    ["True angle of each pair", "90°"],
  ],
});

/** Two lines through given points. The last view shows the true angle. */
function pairStory({
  title,
  points,
  names,
  reach,
  look,
  strip,
  hint,
  readouts,
  sides,
}: {
  title: string;
  points: [Vec, Vec, Vec, Vec];
  names: [string, string, string, string];
  reach: number;
  look: Vec;
  strip: string;
  hint: string;
  readouts: Story["readouts"];
  sides?: ([number, number] | undefined)[];
}): Story {
  const [a, b, c, d] = points;
  return spaceStory({
    title,
    reach,
    axes: reach * 0.75,
    look,
    things: [
      {
        kind: "line",
        at: a,
        to: less(b, a),
        span: [-0.35, 1.35],
        color: RED,
        note: { name: `Line ${names[0]}${names[1]}`, tex: line(a, less(b, a)) },
      },
      {
        kind: "line",
        at: c,
        to: less(d, c),
        span: [-0.35, 1.35],
        color: BLUE,
        note: {
          name: `Line ${names[2]}${names[3]}`,
          tex: line(c, less(d, c), "\\mu"),
        },
      },
      ...points.map((p, i) => ({
        kind: "point" as const,
        at: p,
        color: i < 2 ? RED : BLUE,
        name: `${names[i]} ${at(p)}`,
        side: sides?.[i],
      })),
    ],
    strip,
    hint,
    readouts,
  });
}
const [dir2a, dir2b]: Vec[] = [
  [2, 5, -4],
  [3, 2, 4],
];
export const perpendicularPair = pairStory({
  title: "The lines AB and CD are at right angles",
  points: [
    [1, -1, 2],
    [3, 4, -2],
    [0, 3, 2],
    [3, 5, 6],
  ],
  names: ["A", "B", "C", "D"],
  reach: 6.4,
  look: cross(dir2b, dir2a),
  strip: "2 × 3 + 5 × 2 + (−4) × 4 = 6 + 10 − 16 = 0",
  hint: "Seen from the front: a true right angle",
  readouts: (v) => [
    [
      "Angle seen now",
      `${num(seen(cross(dir2b, dir2a), v).angle(dir2a, dir2b), 0)}°`,
    ],
    ["True angle", "90°"],
  ],
  sides: [
    [-12, 18],
    [12, 16],
    [-12, 16],
    [12, -8],
  ],
});
export const parallelPair = pairStory({
  title: "The lines AB and CD have the same direction",
  points: [
    [4, 7, 8],
    [2, 3, 4],
    [-1, -2, 1],
    [1, 2, 5],
  ],
  names: ["A", "B", "C", "D"],
  reach: 7.4,
  look: [2, 4, 4],
  strip: "AB: −2, −4, −4 and CD: 2, 4, 4 = −1 × AB",
  hint: "Seen along AB: both lines become points",
  readouts: () => [
    ["Direction ratios of AB", "−2, −4, −4"],
    ["Direction ratios of CD", "2, 4, 4"],
    ["Ratio", "−1 in all three"],
  ],
  sides: [
    [12, 6],
    [12, 20],
    [-12, 14],
    [-12, -8],
  ],
});

/** A point runs along a line when λ changes. */
function runStory({
  title,
  a,
  b,
  reach,
  span = [-1.6, 1.8],
  strip,
  tex,
  other,
  start = -1,
  side = [-12, -10],
  axes,
  eye,
}: {
  title: string;
  a: Vec;
  b: Vec;
  reach: number;
  span?: [number, number];
  strip: string;
  /** Equation of the line, if it is not the vector form. */
  tex?: string;
  /** A second line with the same direction. */
  other?: Vec;
  start?: number;
  side?: [number, number];
  axes?: number;
  eye?: Vec;
}): Story {
  return spaceStory({
    title,
    eye,
    reach,
    axes,
    things: (v) => {
      const p = add(a, b, v);
      return [
        ...(other
          ? [
              {
                kind: "line" as const,
                at: other,
                to: b,
                span: [-1, 1.2] as [number, number],
                color: "#94A3B8",
                note: {
                  name: "Given line",
                  tex: "\\frac{x+3}{3} = \\frac{y-4}{5} = \\frac{z+8}{6}",
                },
              },
            ]
          : []),
        {
          kind: "line",
          at: a,
          to: b,
          span,
          color: RED,
          note: { name: "Line", tex: tex ?? line(a, b) },
        },
        {
          kind: "arrow",
          from: a,
          to: add(a, b),
          color: AMBER,
          note: { name: "Direction", tex: `\\vec b = ${ijk(b)}` },
        },
        {
          kind: "arrow",
          from: O,
          to: p,
          color: GREEN,
          note: { name: "Position of P now", tex: `\\vec r = ${ijk(p)}` },
        },
        {
          kind: "point",
          at: a,
          color: BLUE,
          name: `A ${at(a)}`,
          side: [12, 22],
        },
        { kind: "point", at: p, color: GREEN, name: "P", steps: true, side },
      ];
    },
    strip: (v) => `${strip} λ = ${num(v)} gives P = ${at(add(a, b, v))}`,
    control: {
      label: "Number λ",
      min: span[0],
      max: span[1],
      step: 0.05,
      initial: start,
      display: (v) => num(v),
    },
    readouts: (v) => {
      const p = add(a, b, v);
      return [
        ["x", num(p[0])],
        ["y", num(p[1])],
        ["z", num(p[2])],
      ];
    },
  });
}
export const run4 = runStory({
  title: "Line through (1, 2, 3) with the direction 3i + 2j − 2k",
  a: [1, 2, 3],
  b: [3, 2, -2],
  eye: [0.45, 1, 0.42],
  reach: 6.2,
  strip: "r = a + λ b.",
});
const [a5, b5]: Vec[] = [
  [2, -1, 4],
  [1, 2, -1],
];
const run5Old = runStory({
  title: "Line through (2, −1, 4) with the direction i + 2j − k",
  a: a5,
  b: b5,
  reach: 5.2,
  span: [-1, 2],
  strip: "r = a + λ b.",
});
export const run5: Story = {
  ...run5Old,
  // Steps of 0.1 keep the coordinates short.
  control: { ...run5Old.control, step: 0.1, display: (v) => num(v, 1) },
  plain: plainFrame({
    title: run5Old.title,
    // From here the line, b, r and the axes all point in different directions.
    eye: [0.249, 0.9285, 0.2756],
    axes: 2.4,
    range: [-1, 2],
    start: { name: "A", at: a5, color: BLUE, text: "(2, −1, 4)" },
    mover: (v) => {
      const p = add(a5, b5, v);
      return { name: "P", at: p, color: GREEN, text: at(rounded(p)) };
    },
    lines: (v) => [
      {
        id: "line",
        kind: "line",
        from: add(a5, b5, -1.32),
        to: add(a5, b5, 2.95),
        color: RED,
        name: "The line",
        tex: line(a5, b5),
        about: "goes through A, parallel to b",
      },
      {
        id: "b",
        kind: "arrow",
        from: O,
        to: b5,
        color: AMBER,
        name: "Direction b",
        tex: `\\vec b = ${ijk(b5)}`,
        about: "where the line goes",
      },
      {
        id: "r",
        kind: "arrow",
        from: O,
        to: add(a5, b5, v),
        color: GREEN,
        name: "Position of P",
        tex: `\\vec r = ${ijk(rounded(add(a5, b5, v)))}`,
        about: "from the origin O to P",
      },
    ],
    caption: (v) => {
      const p = at(rounded(add(a5, b5, v)));
      return Math.abs(v) < 0.05
        ? "λ = 0: no step along b. P is at the given point A."
        : `λ = ${num(v, 1)}: start at A, go ${num(Math.abs(v), 1)} × b ${v < 0 ? "backwards" : "forwards"}, and you are at P ${p}.`;
    },
    desktop: {
      width: 860,
      height: 500,
      origin: [520, 390],
      unit: 53,
      font: 16,
      cards: {
        line: { left: 16, top: 374, width: 270, arrow: ["right", 404] },
        r: { left: 462, top: 14, width: 236, arrow: ["down", 476] },
        b: { left: 636, top: 412, width: 208, arrow: ["left", 450] },
      },
    },
    phone: {
      width: 360,
      height: 480,
      origin: [272, 322],
      unit: 38,
      font: 12.5,
      cards: {
        line: { left: 6, top: 398, width: 206, arrow: ["up", 148], tex: 12.6 },
        r: { left: 180, top: 8, width: 174, arrow: ["down", 240] },
        b: { left: 218, top: 398, width: 136, arrow: ["up", 257] },
      },
    },
  }),
};
export const run6 = runStory({
  title: "Line through (−2, 4, −5), parallel to a given line",
  a: [-2, 4, -5],
  b: [3, 5, 6],
  other: [-3, 4, -8],
  reach: 13,
  span: [-1.1, 1.4],
  strip: "Same direction.",
  tex: "\\frac{x+2}{3} = \\frac{y-4}{5} = \\frac{z+5}{6}",
  axes: 8,
  side: [12, 10],
});
export const run7 = runStory({
  title: "Line through (5, −4, 6) with the direction 3i + 7j + 2k",
  a: [5, -4, 6],
  b: [3, 7, 2],
  reach: 12,
  span: [-1.2, 1.4],
  strip: "r = a + λ b.",
  axes: 7,
});
export const runAxis = runStory({
  title: "The line through the origin along the x-axis",
  a: O,
  b: E1,
  reach: 3.6,
  span: [-3, 3],
  strip: "y = 0 and z = 0.",
  axes: 2.8,
});

/** Two directions from one point. The last view shows the true angle. */
function angleStory(
  title: string,
  b1: Vec,
  b2: Vec,
  strip: string,
  zoom: [number, number] = [1, 1],
): Story {
  const [u, w] = [add(O, unit(b1), zoom[0]), add(O, unit(b2), zoom[1])];
  // The normal is chosen so that the eye does not jump behind the lines.
  const n = cross(b1, b2);
  const look: Vec = dot(n, [1, 0.62, 0.52]) < 0 ? [-n[0], -n[1], -n[2]] : n;
  const true_ = angle(b1, b2);
  const sharp = true_ > 90 ? 180 - true_ : true_;
  const second: Vec = true_ > 90 ? [-b2[0], -b2[1], -b2[2]] : b2;
  return spaceStory({
    title,
    reach: 1.3,
    axes: 0.95,
    look,
    things: [
      {
        kind: "line",
        at: O,
        to: u,
        span: [-1, 1.1],
        color: RED,
        note: { name: "Direction of line 1", tex: `\\vec b_1 = ${ijk(b1)}` },
      },
      {
        kind: "line",
        at: O,
        to: w,
        span: [-1, 1.1],
        color: BLUE,
        note: { name: "Direction of line 2", tex: `\\vec b_2 = ${ijk(b2)}` },
      },
      {
        kind: "arc",
        at: O,
        a: b1,
        b: second,
        r: 0.42,
        color: VIOLET,
        name: Math.abs(sharp - 90) < 1e-6 ? "90°" : "θ",
      },
    ],
    strip,
    hint: `Seen from the front: the true angle ${num(sharp, 1)}°`,
    readouts: (v) => [
      ["Angle seen now", `${num(seen(look, v).angle(b1, second), 1)}°`],
      ["True angle θ", `${num(sharp, 1)}°`],
      ["cos θ", num(Math.abs(Math.cos((sharp * Math.PI) / 180)), 3)],
    ],
  });
}
export const angle8a = angleStory(
  "Angle between the directions (3, 2, 6) and (1, 2, 2)",
  [3, 2, 6],
  [1, 2, 2],
  "b₁ · b₂ = 19,  |b₁| = 7,  |b₂| = 3",
);
export const angle8b = angleStory(
  "Angle between the directions (1, −1, −2) and (3, −5, −4)",
  [1, -1, -2],
  [3, -5, -4],
  "b₁ · b₂ = 16,  |b₁| = √6,  |b₂| = 5√2",
);
export const angle9a = angleStory(
  "Angle between the directions (2, 5, −3) and (−1, 8, 4)",
  [2, 5, -3],
  [-1, 8, 4],
  "b₁ · b₂ = 26,  |b₁| = √38,  |b₂| = 9",
);
export const angle9b = angleStory(
  "Angle between the directions (2, 2, 1) and (4, 1, 8)",
  [2, 2, 1],
  [4, 1, 8],
  "b₁ · b₂ = 18,  |b₁| = 3,  |b₂| = 9",
);
export const angle11 = angleStory(
  "The directions (7, −5, 1) and (1, 2, 3) are at right angles",
  [7, -5, 1],
  [1, 2, 3],
  "b₁ · b₂ = 7 − 10 + 3 = 0",
);
export const angleM1 = angleStory(
  "An example with a = 3, b = 1, c = 2",
  [3, 1, 2],
  [-1, -1, 2],
  "Example a = 3, b = 1, c = 2:  −3 − 1 + 4 = 0",
);

/** The slider changes a number inside the directions. */
function searchStory({
  title,
  letter,
  range,
  best,
  b1,
  b2,
  equation,
  lines,
  step = 0.02,
}: {
  title: string;
  letter: string;
  range: [number, number];
  best: [number, string];
  b1: (n: number) => Vec;
  b2: (n: number) => Vec;
  equation: string;
  /** Both lines as the question gives them. */
  lines: [string, string];
  step?: number;
}): Story {
  const close = (n: number) => Math.abs(n - best[0]) < step;
  return spaceStory({
    title,
    reach: 1.3,
    axes: 0.95,
    look: (n) => {
      const c = cross(b1(n), b2(n));
      return size(c) < 1e-6 ? [1, 0.6, 0.5] : c;
    },
    up: E3,
    things: (n) => [
      {
        kind: "line",
        at: O,
        to: unit(b1(n)),
        span: [-1, 1.1],
        color: RED,
        note: { name: "Line 1", tex: lines[0] },
      },
      {
        kind: "line",
        at: O,
        to: unit(b2(n)),
        span: [-1, 1.1],
        color: BLUE,
        note: { name: "Line 2", tex: lines[1] },
      },
      {
        kind: "arc",
        at: O,
        a: b1(n),
        b: b2(n),
        r: 0.4,
        color: close(n) ? GREEN : VIOLET,
        name: `${num(close(n) ? 90 : angle(b1(n), b2(n)), 1)}°`,
      },
    ],
    strip: (n) =>
      close(n)
        ? `Sum of products = 0: right angle at ${letter} = ${best[1]}`
        : `${equation} = ${num(dot(b1(n), b2(n)))}`,
    control: {
      label: `Value of ${letter}`,
      min: range[0],
      max: range[1],
      step,
      initial: range[0],
      display: (n) => num(n),
    },
    readouts: (n) => [
      [
        "Direction 1",
        b1(n)
          .map((x) => num(x))
          .join(", "),
      ],
      [
        "Direction 2",
        b2(n)
          .map((x) => num(x))
          .join(", "),
      ],
      ["Angle", `${num(angle(b1(n), b2(n)), 1)}°`],
    ],
  });
}
export const searchP = searchStory({
  title: "The number p turns both lines. At one value they are at right angles",
  letter: "p",
  range: [1, 12],
  best: [70 / 11, "70/11"],
  b1: (p) => [-3, (2 * p) / 7, 2],
  b2: (p) => [(-3 * p) / 7, 1, -5],
  equation: "Sum of products 11p/7 − 10",
  lines: LINES_10,
});
export const searchK = searchStory({
  title: "The number k turns both lines. At one value they are at right angles",
  letter: "k",
  range: [-4, 2],
  best: [-10 / 7, "−10/7"],
  b1: (k) => [-3, 2 * k, 2],
  b2: (k) => [3 * k, 1, -5],
  equation: "Sum of products −7k − 10",
  lines: [
    "\\frac{x-1}{-3} = \\frac{y-2}{2k} = \\frac{z-3}{2}",
    "\\frac{x-1}{3k} = \\frac{y-1}{1} = \\frac{z-6}{-5}",
  ],
});

/** Two skew lines and their common perpendicular. */
function gapStory({
  title,
  a1,
  b1,
  a2,
  b2,
  answer,
  reach,
  spans,
  axes,
  d,
  lines = [line(a1, b1), line(a2, b2, "\\mu")],
  eye = [1, 0.62, 0.52],
}: {
  title: string;
  a1: Vec;
  b1: Vec;
  a2: Vec;
  b2: Vec;
  answer: string;
  reach: number;
  spans: [[number, number], [number, number]];
  axes?: number;
  /** Shortest distance in TeX. */
  d: string;
  lines?: [string, string];
  /** Place of the eye in the first view. */
  eye?: Vec;
}): Story {
  const [p, q] = feet(a1, b1, a2, b2);
  const gap = less(q, p);
  const look: Vec = dot(b1, eye) < 0 ? [-b1[0], -b1[1], -b1[2]] : b1;
  return spaceStory({
    title,
    reach,
    axes,
    eye,
    look,
    up: Math.abs(dot(unit(gap), unit(b1))) < 0.9 ? gap : undefined,
    things: [
      {
        kind: "line",
        at: a1,
        to: b1,
        span: spans[0],
        color: RED,
        note: { name: "Line 1", tex: lines[0] },
      },
      {
        kind: "line",
        at: a2,
        to: b2,
        span: spans[1],
        color: BLUE,
        note: { name: "Line 2", tex: lines[1] },
      },
      {
        kind: "segment",
        from: p,
        to: q,
        color: GREEN,
        note: { name: "Shortest distance", tex: `d = ${d}` },
      },
      {
        kind: "arc",
        at: p,
        a: b1,
        b: gap,
        r: reach * 0.09,
        color: AMBER,
        name: "",
      },
      {
        kind: "arc",
        at: q,
        a: b2,
        b: less(p, q),
        r: reach * 0.09,
        color: AMBER,
        name: "",
      },
      { kind: "point", at: a1, color: RED, name: at(a1), side: [-10, -9] },
      { kind: "point", at: a2, color: BLUE, name: at(a2), side: [-10, -9] },
    ],
    strip: "The green piece is at right angles to both lines",
    hint: "Seen along line 1: it is a point, and d has its true length",
    readouts: (v) => [
      ["Length of d, seen now", num(seen(look, v, gap, eye).length(gap))],
      ["Shortest distance", answer],
      ["Angles at both ends", "90°"],
    ],
  });
}
export const gap12 = gapStory({
  title: "Shortest distance between two skew lines, question 12",
  a1: [1, 2, 1],
  b1: [1, -1, 1],
  a2: [2, -1, -1],
  b2: [2, 1, 2],
  answer: "3√2/2 = 2.12",
  reach: 5,
  spans: [
    [-0.9, 4],
    [-0.5, 2.4],
  ],
  axes: 3.6,
  eye: [0.8, 1.6, 0.9],
  d: "\\frac{3\\sqrt2}{2}",
});
export const gap13 = gapStory({
  title: "Shortest distance between two skew lines, question 13",
  a1: [-1, -1, -1],
  b1: [7, -6, 1],
  a2: [3, 5, 7],
  b2: [1, -2, 1],
  answer: "2√29 = 10.77",
  reach: 11.5,
  spans: [
    [-1, 1.1],
    [-3.2, 3.2],
  ],
  axes: 7,
  d: "2\\sqrt{29}",
  lines: [
    "\\frac{x+1}{7} = \\frac{y+1}{-6} = \\frac{z+1}{1}",
    "\\frac{x-3}{1} = \\frac{y-5}{-2} = \\frac{z-7}{1}",
  ],
});
export const gap14 = gapStory({
  title: "Shortest distance between two skew lines, question 14",
  a1: [1, 2, 3],
  b1: [1, -3, 2],
  a2: [4, 5, 6],
  b2: [2, 3, 1],
  answer: "3/√19 = 0.69",
  reach: 5.2,
  spans: [
    [-1.1, 1.2],
    [-2.1, 0.35],
  ],
  axes: 3.4,
  d: "\\frac{3}{\\sqrt{19}}",
});
export const gap15 = gapStory({
  title: "Shortest distance between two skew lines, question 15",
  a1: [1, -2, 3],
  b1: [-1, 1, -2],
  a2: [1, -1, -1],
  b2: [1, 2, -2],
  answer: "8/√29 = 1.49",
  reach: 5,
  spans: [
    [-0.8, 2.8],
    [-2.2, 1.4],
  ],
  axes: 3,
  d: "\\frac{8}{\\sqrt{29}}",
  lines: [
    line([1, -2, 3], [-1, 1, -2], "t"),
    line([1, -1, -1], [1, 2, -2], "s"),
  ],
});
export const gapM4 = gapStory({
  title: "Shortest distance between two skew lines, question 4",
  a1: [6, 2, 2],
  b1: [1, -2, 2],
  a2: [-4, 0, -1],
  b2: [3, -2, -2],
  answer: "9",
  reach: 9.5,
  spans: [
    [-2.2, 2.4],
    [-1.2, 2.4],
  ],
  axes: 6,
  d: "9",
});

const P5: Vec = [1, 2, -4];
const [g1, g2, n5]: Vec[] = [
  [3, -16, 7],
  [3, 8, -5],
  [2, 3, 6],
];
export const bothPerpendicular = spaceStory({
  title: "A line through (1, 2, −4) at right angles to two given directions",
  reach: 8.6,
  axes: 5,
  look: n5,
  things: [
    {
      kind: "line",
      at: P5,
      to: unit(g1),
      span: [-5.5, 6.5],
      color: VIOLET,
      note: { name: "Direction of line 1", tex: `\\vec b_1 = ${ijk(g1)}` },
    },
    {
      kind: "line",
      at: P5,
      to: unit(g2),
      span: [-5.5, 6.5],
      color: BLUE,
      note: { name: "Direction of line 2", tex: `\\vec b_2 = ${ijk(g2)}` },
    },
    {
      kind: "line",
      at: P5,
      to: n5,
      span: [-0.7, 1.05],
      color: RED,
      note: { name: "New line", tex: line(P5, n5) },
    },
    { kind: "arc", at: P5, a: g1, b: n5, r: 1.3, color: AMBER, name: "" },
    { kind: "arc", at: P5, a: g2, b: n5, r: 1.3, color: AMBER, name: "" },
    { kind: "point", at: P5, color: GREEN, name: "(1, 2, −4)", side: [14, 24] },
  ],
  strip: "b₁ × b₂ = (24, 36, 72) = 12 × (2, 3, 6)",
  hint: "Seen along the new line: it is only a point",
  readouts: () => [
    ["(3, −16, 7) · (2, 3, 6)", num(dot(g1, n5))],
    ["(3, 8, −5) · (2, 3, 6)", num(dot(g2, n5))],
    ["Both are 0", "right angles"],
  ],
});
