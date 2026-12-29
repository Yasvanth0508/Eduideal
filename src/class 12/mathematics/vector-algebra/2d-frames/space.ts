import { board, TONE, type Fact, type Item, type P } from "../../shared/board";
import { num, type Story } from "../../shared/frames";
import {
  add,
  between,
  cap,
  corners,
  dot,
  len,
  minus,
  show,
  times,
  type V3,
} from "./tools";

/* Vectors in a room: x comes to the front, y goes right, z goes up. */

const O: V3 = [0, 0, 0];
const EDGE = "#94A3B8";
const edges = (a: P, b: P): Item[] => {
  const c = corners(a, b);
  const pairs: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 4],
    [1, 3],
    [1, 5],
    [2, 3],
    [2, 6],
    [3, 7],
    [4, 5],
    [4, 6],
    [5, 7],
    [6, 7],
  ];
  return pairs
    .filter(([p, q]) => len(minus(c[p], c[q])) > 1e-9)
    .map(([p, q]) => ({
      kind: "arrow",
      from: c[p],
      to: c[q],
      color: EDGE,
      thick: 1.6,
      dash: true,
      plain: true,
    }));
};
const floor = (v: P): Item => ({
  kind: "area",
  points: [O, [v[0], 0, 0], [v[0], v[1], 0], [0, v[1], 0]],
  color: "#86EFAC",
  edge: "#86EFAC",
  quiet: 0.45,
});

/** A drone flies three steps along the axes. Then it takes the straight way. */
export function flight({
  title,
  v,
  name = "a",
  length,
  kid = 0,
  cosines,
  note,
}: {
  title: string;
  v: V3;
  name?: string;
  /** Text of the length: "√62". */
  length: string;
  kid?: number;
  /** Show the direction cosines instead of the parts. */
  cosines?: [string, string, string];
  note?: string;
}): Story {
  const long = len(v);
  const [x, y, z] = v;
  const reach = Math.max(...v.map(Math.abs)) * 0.35;
  return board({
    title,
    kid,
    control: {
      label: "Fly the drone",
      min: 0,
      max: 4,
      initial: 3.6,
      display: (t) =>
        t >= 3 ? "straight way" : ["x-step", "y-step", "z-step"][Math.floor(t)],
    },
    view: {
      fit: [...corners(O, v), [reach, 0, 0], [0, reach, 0], [0, 0, reach]],
      axes: [
        Math.max(x, 0) + reach,
        Math.max(y, 0) + reach,
        Math.max(z, 0) + reach,
      ],
    },
    items: (t) => {
      const [p, q, r, s] = [0, 1, 2, 3].map((n) => cap(t - n));
      const a: P = [x * p, 0, 0];
      const b: P = [x, y * q, 0];
      const c: P = [x, y, z * r];
      const at = s > 0 ? times(v, s) : r > 0 ? c : q > 0 ? b : a;
      const list: Item[] = [floor(v), ...edges(O, v)];
      const quiet = s > 0 ? 0.55 : 1;
      if (x && p > 0)
        list.push({
          kind: "arrow",
          from: O,
          to: a,
          color: TONE.i,
          thick: 4.4,
          quiet,
          tag: p > 0.9 && t < 3.1 ? [`x = ${show(x)}`, "left", 0.5] : undefined,
        });
      if (y && q > 0)
        list.push({
          kind: "arrow",
          from: [x, 0, 0],
          to: b,
          color: TONE.j,
          thick: 4.4,
          quiet,
          tag:
            q > 0.9 && t < 3.1
              ? [`y = ${show(y)}`, "down", 0.5, 24]
              : undefined,
        });
      if (z && r > 0)
        list.push({
          kind: "arrow",
          from: [x, y, 0],
          to: c,
          color: TONE.k,
          thick: 4.4,
          quiet,
          tag:
            r > 0.9 && t < 3.1
              ? [`z = ${show(z)}`, y >= 0 ? "right" : "left", 0.5, 26]
              : undefined,
        });
      if (s > 0)
        list.push({
          kind: "arrow",
          from: O,
          to: times(v, s),
          color: TONE.dark,
          thick: 6,
          tag: s > 0.9 ? [name, "up", 0.6, 34] : undefined,
        });
      list.push({ kind: "drone", at });
      return list;
    },
    cards: (t) => {
      const done = t > 3.9;
      if (cosines)
        return [
          { name: "length", value: t >= 3 ? length : "…", color: TONE.dark },
          ...(["x", "y", "z"] as const).map((axis, i): Fact => ({
            name: `cosine with ${axis}`,
            value: done ? cosines[i] : "…",
            color: [TONE.i, TONE.j, TONE.k][i],
          })),
        ];
      return [
        { name: "step x", value: show(x), color: TONE.i },
        { name: "step y", value: t >= 1 ? show(y) : "…", color: TONE.j },
        { name: "step z", value: t >= 2 ? show(z) : "…", color: TONE.k },
        {
          name: "straight way",
          value: done ? length : t > 3 ? num(long * cap(t - 3)) : "…",
          color: TONE.dark,
          ok: done,
        },
      ];
    },
    tests: [
      ["length", () => x * x + y * y + z * z, () => long * long],
      ...(cosines
        ? ([
            [
              "squares of the cosines give 1",
              () => dot(times(v, 1 / long), times(v, 1 / long)),
              () => 1,
            ],
          ] as [string, () => number, () => number][])
        : []),
    ],
    caption: (t) =>
      t < 3
        ? "The three numbers of the vector are three steps: to the front, to the right, and up. Minus means the other way."
        : (note ??
          `The straight way is the length. By Pythagoras it is √(x² + y² + z²) = ${length}.`),
  });
}

/** Makes an arrow longer or shorter without turning it. */
export function stretch({
  title,
  v,
  goal,
  most,
  name,
  shown,
  kid = 1,
  factor,
  note,
  done,
}: {
  title: string;
  v: V3;
  /** Length that we look for. */
  goal: number;
  most: number;
  name: string;
  /** The parts at the goal, as they stand in the answer. */
  shown?: [string, string, string];
  kid?: number;
  /** The slider is the factor in front of the vector, not the length. */
  factor?: { least: number; goals: number[]; letter: string; shown: string[] };
  note: string;
  /** What happens at the goal. */
  done?: string;
}): Story {
  const one = times(v, 1 / len(v));
  const far = Math.max(most, len(v));
  const at = (t: number) => (factor ? times(v, t) : times(one, t));
  const hit = (t: number) =>
    factor
      ? factor.goals.findIndex((g) => Math.abs(g - t) < most * 0.012)
      : Math.abs(t - goal) < most * 0.012
        ? 0
        : -1;
  const low = factor?.least ?? 0.05;
  const ends = [at(factor ? low : most), at(most), v];
  const reach = far * 0.4;
  // Does the arrow lie flat in the picture?
  const flat =
    Math.abs(0.85 * v[1] - 0.53 * v[0]) >
    Math.abs(0.94 * v[2] - 0.3 * v[0] - 0.19 * v[1]);
  return board({
    title,
    kid,
    control: {
      label: factor ? `Change ${factor.letter}` : "Change the length",
      min: low,
      max: most,
      initial: factor ? most * 0.8 : Math.min(most, len(v)),
      display: (t) =>
        factor ? `${factor.letter} = ${show(t)}` : `length ${show(t)}`,
    },
    view: {
      fit: [...ends, O, [reach, 0, 0], [0, reach, 0], [0, 0, reach]],
      axes: [reach, reach, reach],
    },
    items: (t) => {
      const ok = hit(t) >= 0;
      return [
        {
          kind: "arrow",
          from: times(v, -20),
          to: times(v, 20),
          color: "#CBD5E1",
          thick: 2,
          dash: true,
          plain: true,
        },
        {
          kind: "arrow",
          from: O,
          to: v,
          color: "#64748B",
          thick: 3,
          quiet: 0.8,
          tag: flat ? [name, "down", 0.5, 30] : [name, "right", 1, 22],
        },
        {
          kind: "arrow",
          from: O,
          to: at(t),
          color: ok ? "#15803D" : TONE.sum,
          thick: 6.5,
          tag: [`length ${show(len(at(t)))}`, flat ? "up" : "left", 0.96, 32],
        },
      ];
    },
    cards: (t) => {
      const k = hit(t);
      const p = k >= 0 && shown && !factor ? shown : at(t).map(show);
      return [
        {
          name: factor ? factor.letter : "length",
          value: factor && k >= 0 ? factor.shown[k] : show(t),
          ok: k >= 0,
          color: TONE.sum,
        },
        { name: "x-part", value: p[0], color: TONE.i },
        { name: "y-part", value: p[1], color: TONE.j },
        { name: "z-part", value: p[2], color: TONE.k },
      ];
    },
    tests: [
      [
        "length at the goal",
        () => (factor ? len(times(v, factor.goals[0])) : len(times(one, goal))),
        () => goal,
      ],
      ["direction stays", (t) => len(at(t)), (t) => Math.abs(dot(at(t), one))],
    ],
    caption: (t) =>
      hit(t) >= 0
        ? (done ??
          `Now the length is exactly ${show(goal)}. The direction is still the same.`)
        : note,
  });
}

export interface Leg {
  v: V3;
  name: string;
  color: string;
}
/** Arrows, tip to tail. The sum is the straight way from start to end. */
export function chain({
  title,
  legs,
  total,
  kid = 2,
  turn,
  note,
}: {
  title: string;
  legs: Leg[];
  total: string;
  kid?: number;
  turn?: number;
  note?: string;
}): Story {
  const spots: P[] = [O];
  for (const { v } of legs) spots.push(add(spots[spots.length - 1], v));
  const end = spots[spots.length - 1];
  const n = legs.length;
  const wide = Math.max(...spots.flatMap((p) => p.map(Math.abs))) * 0.4;
  const now = (t: number): P => {
    const i = Math.min(n - 1, Math.floor(t));
    return t >= n
      ? times(end, cap(t - n))
      : add(spots[i], times(legs[i].v, t - i));
  };
  return board({
    title,
    kid,
    control: {
      label: "Fly along the arrows",
      min: 0,
      max: n + 1,
      initial: n + 0.6,
      display: (t) => (t >= n ? "sum" : legs[Math.floor(t)].name),
    },
    view: {
      fit: [...spots, [wide, 0, 0], [0, wide, 0], [0, 0, wide]],
      axes: [wide, wide, wide],
      turn,
    },
    items: (t) => [
      ...legs.flatMap(({ v, name, color }, i): Item[] => {
        const s = cap(t - i);
        return s > 0
          ? [
              {
                kind: "arrow",
                from: spots[i],
                to: add(spots[i], times(v, s)),
                color,
                quiet: t > n ? 0.7 : 1,
                tag:
                  s > 0.9
                    ? [name, i % 2 ? "right" : "left", 0.5, 30]
                    : undefined,
              },
            ]
          : [];
      }),
      ...(t > n
        ? ([
            {
              kind: "arrow",
              from: O,
              to: now(t),
              color: TONE.dark,
              thick: 6.5,
              tag: t > n + 0.9 ? [total, "down", 0.55, 26] : undefined,
            },
          ] as Item[])
        : []),
      { kind: "post", at: O, r: 6 },
      { kind: "drone", at: now(t) },
    ],
    cards: (t) => {
      const p = t >= n ? end : now(t);
      const done = t > n + 0.9;
      return [
        { name: "x", value: show(p[0]), color: TONE.i, ok: done },
        { name: "y", value: show(p[1]), color: TONE.j, ok: done },
        { name: "z", value: show(p[2]), color: TONE.k, ok: done },
      ];
    },
    tests: [0, 1, 2].map((i) => [
      `part ${"xyz"[i]}`,
      () => end[i],
      () => legs.reduce((sum, { v }) => sum + v[i], 0),
    ]),
    caption: (t) =>
      t < n
        ? "The next arrow starts where the last one ends."
        : (note ??
          `The straight way from start to end is the sum: add all x, all y and all z.`),
  });
}

/** Two or three arrows from one place. The slider walks around them. */
export function around({
  title,
  arrows,
  marks,
  cards,
  caption,
  kid = 3,
  area,
  tests,
  from = -10,
}: {
  title: string;
  arrows: Leg[];
  /** Right angles between arrows number i and k. */
  marks: [number, number][];
  cards: Fact[];
  caption: string;
  kid?: number;
  /** Table between the first two arrows. */
  area?: boolean;
  tests?: [string, () => number, () => number][];
  from?: number;
}): Story {
  const tips = arrows.map(({ v }) => v);
  const size = Math.max(...tips.map(len));
  const ball: P[] = [];
  for (let i = 0; i < 12; i++) {
    const w = (i * Math.PI) / 6;
    ball.push([size * 0.94 * Math.cos(w), size * 0.94 * Math.sin(w), 0]);
  }
  const heights = tips.map((v) => v[2]);
  const sides = ["left", "right", "up"] as const;
  return board({
    title,
    kid,
    control: {
      label: "Walk around the arrows",
      min: from,
      max: from + 150,
      initial: from + 45,
      display: (t) => `${Math.round(t - from)}°`,
    },
    view: {
      fit: [
        ...ball,
        [0, 0, Math.max(0, ...heights)],
        [0, 0, Math.min(0, ...heights)],
      ],
      turn: (t) => t,
    },
    items: () => [
      {
        kind: "area",
        points: ball,
        color: "#BFDBFE",
        edge: "#93C5FD",
        quiet: 0.35,
      },
      ...(area
        ? ([
            {
              kind: "area",
              points: [O, tips[0], add(tips[0], tips[1]), tips[1]],
              color: "#F59E0B",
              edge: "#B45309",
              quiet: 0.4,
            },
          ] as Item[])
        : []),
      ...marks.map(([i, k]): Item => ({
        kind: "right",
        at: O,
        a: tips[i],
        b: tips[k],
      })),
      ...arrows.map(({ v, name, color }, i): Item => ({
        kind: "arrow",
        from: O,
        to: v,
        color,
        thick: 6,
        tag: [name, sides[i % 3], 0.92, 24],
      })),
    ],
    cards: () => cards,
    tests: [
      ...marks.map(([i, k]): [string, () => number, () => number] => [
        "right angle",
        () => between(tips[i], tips[k]),
        () => 90,
      ]),
      ...(tests ?? []),
    ],
    caption: () => caption,
  });
}
