import {
  board,
  TONE,
  type BoardSpec,
  type Fact,
  type Item,
  type P,
} from "../../shared/board";
import { num, type Story } from "../../shared/frames";
import { add, cap, len, place, polar, show, times } from "./tools";

/* Vectors on a map and on a road. */

const O = [0, 0];
const deg = (n: number) => `${num(n, 1)}°`;
type Test = [string, (v: number) => number, (v: number) => number];
interface Slider {
  label: string;
  min: number;
  max: number;
  initial: number;
  show: (v: number) => string;
}
const control = ({ show: display, ...rest }: Slider) => ({ ...rest, display });
const ANGLE: Slider = {
  label: "Turn vector a",
  min: 0,
  max: 180,
  initial: 70,
  show: deg,
};
const near = (a: number, b: number, by: number) => Math.abs(a - b) <= by;

export interface Pull {
  a: number;
  b: number;
  angle: number;
}
/** The sun shines from above: the shadow of a on b gives the dot product. */
export function shadow({
  title,
  slider = ANGLE,
  state,
  names = ["a", "b"],
  goal,
  cards,
  note,
  kid = 1,
  tests = [],
  free,
}: {
  title: string;
  slider?: Slider;
  state: (v: number) => Pull;
  names?: [string, string];
  /** Slider value that we look for. */
  goal?: { at: number; text: string };
  cards?: (v: number, now: Pull, ok: boolean) => Fact[];
  note?: string;
  kid?: number;
  tests?: Test[];
  /** The arrow is not drawn to scale: no number at the shadow. */
  free?: boolean;
}): Story {
  const list = Array.from({ length: 41 }, (_, i) =>
    state(slider.min + ((slider.max - slider.min) * i) / 40),
  );
  const [ma, mb] = [
    Math.max(...list.map(({ a }) => a), 0.5),
    Math.max(...list.map(({ b }) => b), 0.5),
  ];
  const back = Math.min(
    -0.2 * ma,
    ...list.map(({ a, angle }) => polar(a, angle)[0] * 1.15),
  );
  const right = Math.max(ma, mb) * 1.15;
  const by = (slider.max - slider.min) * 0.012;
  const hit = (v: number) => !!goal && near(v, goal.at, by);
  return board({
    title,
    kid,
    control: control(slider),
    view: {
      x: [back, right],
      y: [-0.44 * ma, ma * 1.28],
      step: 1000,
      numbers: 0,
    },
    ground: "#E0F2FE",
    items: (v) => {
      const now = state(v);
      const tip = polar(now.a, now.angle);
      const ok = hit(v);
      const down = tip[0] < -1e-6;
      const dark = down ? TONE.sum : "#B45309";
      return [
        {
          kind: "area",
          points: [
            [-99, 0],
            [99, 0],
            [99, -99],
            [-99, -99],
          ],
          color: "#D6B98C",
          edge: "#92400E",
          quiet: 1,
        },
        {
          kind: "arrow",
          from: [tip[0], ma * 1.6],
          to: [tip[0], 0],
          color: "#F59E0B",
          thick: 2.4,
          dash: true,
          plain: true,
        },
        { kind: "post", at: [tip[0], ma * 1.17], color: "#FACC15", r: 13 },
        {
          kind: "angle",
          at: O,
          from: 0,
          to: now.a > 0.02 * ma ? now.angle : 0,
          name: deg(now.angle),
          color: ok ? "#15803D" : TONE.c,
          r: 40,
        },
        {
          kind: "arrow",
          from: O,
          to: [now.b, 0],
          color: TONE.b,
          thick: 5,
          tag: [names[1], "down", 0.86, 54],
        },
        {
          kind: "arrow",
          from: [0, -0.045 * ma],
          to: [tip[0], -0.045 * ma],
          color: dark,
          thick: 8,
          quiet: 0.95,
          plain: true,
          tag:
            Math.abs(tip[0]) > 0.16 * ma
              ? [free ? "shadow" : `shadow ${show(tip[0])}`, "down", 0.5, 18]
              : undefined,
        },
        {
          kind: "arrow",
          from: O,
          to: tip,
          color: TONE.a,
          thick: 6,
          tag: [names[0], tip[0] < 0 ? "left" : "right", 0.72, 30],
        },
      ];
    },
    cards: (v) => {
      const now = state(v);
      const ok = hit(v);
      if (cards) return cards(v, now, ok);
      const part = now.a * Math.cos((now.angle * Math.PI) / 180);
      return [
        { name: "angle", value: deg(now.angle), color: TONE.c, ok },
        { name: `shadow of ${names[0]}`, value: show(part), color: "#B45309" },
        { name: `length of ${names[1]}`, value: show(now.b), color: TONE.b },
        {
          name: `${names[0]} · ${names[1]}`,
          value: show(part * now.b),
          color: TONE.dark,
          ok,
        },
      ];
    },
    tests,
    caption: (v) =>
      hit(v)
        ? goal!.text
        : (note ??
          "The dot product is the shadow of a times the length of b. Turn a until the number fits."),
  });
}

export interface Land {
  a: number;
  b: number;
  angle: number;
}
/** Field between two vectors: its area is the length of the cross product. */
export function land({
  title,
  slider = { ...ANGLE, max: 150 },
  state,
  names = ["a", "b"],
  half,
  goal,
  cards,
  diagonal,
  note,
  kid = 2,
  tests = [],
}: {
  title: string;
  slider?: Slider;
  state: (v: number) => Land;
  names?: [string, string];
  /** Only the triangle. */
  half?: boolean;
  goal?: { at: number; text: string };
  cards?: (v: number, now: Land, ok: boolean) => Fact[];
  /** Name of the long diagonal. */
  diagonal?: string;
  note?: string;
  kid?: number;
  tests?: Test[];
}): Story {
  const list = Array.from({ length: 41 }, (_, i) =>
    state(slider.min + ((slider.max - slider.min) * i) / 40),
  );
  const xs = list.flatMap(({ a, b, angle }) => {
    const [x] = polar(a, angle);
    return [0, b, x, half ? 0 : x + b];
  });
  const high = Math.max(
    ...list.map(({ a, angle }) => polar(a, angle)[1]),
    0.4 * Math.max(...list.map(({ b }) => b)),
  );
  const [low, far] = [Math.min(...xs), Math.max(...xs)];
  const room = (far - low) * 0.1;
  const by = (slider.max - slider.min) * 0.012;
  const hit = (v: number) => !!goal && near(v, goal.at, by);
  return board({
    title,
    kid,
    control: control(slider),
    view: {
      x: [low - room * (low < 0 ? 2.6 : 1.4), far + room],
      y: [-high * 0.28, high * 1.18],
      step: 1000,
      numbers: 0,
    },
    items: (v) => {
      const { a, b, angle } = state(v);
      const tip = polar(a, angle);
      const end = add(tip, [b, 0]);
      const ok = hit(v);
      const list: Item[] = [
        {
          kind: "crop",
          points: half ? [O, [b, 0], tip] : [O, [b, 0], end, tip],
        },
      ];
      if (half)
        list.push({
          kind: "area",
          points: [[b, 0], end, tip],
          color: "#CBD5E1",
          quiet: 0.35,
          edge: "#64748B",
          dash: true,
        });
      if (tip[1] > high * 0.06)
        list.push({
          kind: "arrow",
          from: tip,
          to: [tip[0], 0],
          color: "#15803D",
          thick: 3,
          dash: true,
          plain: true,
          tag: [
            "h",
            tip[0] < 0 || tip[0] > b * 0.45 ? "left" : "right",
            0.55,
            22,
          ],
        });
      if (diagonal)
        list.push({
          kind: "arrow",
          from: O,
          to: end,
          color: TONE.c,
          thick: 4.5,
          tag: [diagonal, "up", 0.7, 30],
        });
      list.push(
        {
          kind: "arrow",
          from: O,
          to: [b, 0],
          color: TONE.b,
          thick: 6,
          tag: [names[1], "down", 0.62, 22],
        },
        {
          kind: "arrow",
          from: O,
          to: tip,
          color: TONE.a,
          thick: 6,
          tag:
            tip[0] < 0
              ? [names[0], "up", 0.45, 24]
              : [names[0], "left", 0.62, 30],
        },
        {
          kind: "angle",
          at: O,
          from: 0,
          to: angle,
          name: angle > 9 && !diagonal && a > 0.3 * b ? deg(angle) : undefined,
          color: ok ? "#15803D" : "#B45309",
          r: 30,
        },
      );
      return list;
    },
    cards: (v) => {
      const now = state(v);
      const ok = hit(v);
      if (cards) return cards(v, now, ok);
      const height = polar(now.a, now.angle)[1];
      return [
        { name: `base ${names[1]}`, value: show(now.b), color: TONE.b },
        { name: "height h", value: show(height), color: "#15803D" },
        {
          name: half ? "area of the triangle" : "area = base · height",
          value: show((now.b * height) / (half ? 2 : 1)),
          color: TONE.dark,
          ok,
        },
      ];
    },
    tests,
    caption: (v) =>
      hit(v)
        ? goal!.text
        : (note ??
          "The area of the field is the length of a × b. Turn a: the height changes, and so does the area."),
  });
}

export interface Way {
  v: [number, number];
  name: string;
  color: string;
}
/** A child walks on a map, arrow after arrow. Then comes the straight way. */
export function trail({
  title,
  start = [0, 0],
  legs,
  total,
  view,
  cards,
  caption,
  kid = 1,
  points = [],
  step,
  tests = [],
  home,
  angle,
}: {
  title: string;
  start?: [number, number];
  legs: Way[];
  /** Name of the straight way. Without it the walk ends after the legs. */
  total?: string;
  view: BoardSpec["view"];
  cards: (v: number, at: P) => Fact[];
  caption: (v: number) => string;
  kid?: number;
  points?: { at: P; name: string; side: "up" | "down" | "left" | "right" }[];
  step?: string[];
  tests?: Test[];
  home?: boolean;
  angle?: Item[];
}): Story {
  const spots: P[] = [start];
  for (const { v } of legs) spots.push(add(spots[spots.length - 1], v));
  const n = legs.length;
  const end = spots[n];
  const top = total ? n + 1 : n;
  const at = (t: number): P => {
    if (t >= n)
      return total
        ? add(start, times(add(end, times(start, -1)), cap(t - n)))
        : end;
    const i = Math.floor(t);
    return add(spots[i], times(legs[i].v, t - i));
  };
  return board({
    title,
    control: {
      label: "Walk along the arrows",
      min: 0,
      max: top,
      initial: top * 0.86,
      display: (t) =>
        t >= n
          ? (total ?? "end")
          : (step?.[Math.floor(t)] ?? legs[Math.floor(t)].name),
    },
    view,
    items: (t) => [
      ...(t >= n - 0.02 ? (angle ?? []) : []),
      ...legs.flatMap(({ v, name, color }, i): Item[] => {
        const s = cap(t - i);
        const flat = Math.abs(v[0]) > Math.abs(v[1]) * 1.4;
        return s > 0
          ? [
              {
                kind: "arrow",
                from: spots[i],
                to: add(spots[i], times(v, s)),
                color,
                tag:
                  s > 0.85
                    ? [
                        name,
                        flat ? (v[0] < 0 && !home ? "up" : "down") : "right",
                        0.5,
                        24,
                      ]
                    : undefined,
              },
            ]
          : [];
      }),
      ...(total && t > n
        ? ([
            {
              kind: "arrow",
              from: start,
              to: at(t),
              color: TONE.sum,
              thick: 6.5,
              tag: t > n + 0.85 ? [total, "left", 0.5, 34] : undefined,
            },
          ] as Item[])
        : []),
      ...points.map(({ at: spot, name, side }): Item => ({
        kind: "post",
        at: spot,
        tag: [name, side, 0, 20],
      })),
      { kind: "kid", at: at(t), i: kid, size: 0.72 },
    ],
    cards: (t) => cards(t, at(t)),
    tests,
    caption,
  });
}

/** A line between two places. A ring slides on it. */
export function rope({
  title,
  P,
  Q,
  names = ["P", "Q", "R"],
  min = 0,
  max = 1,
  first,
  goals,
  spot,
  ratio,
  note,
  tests = [],
  kid = 0,
}: {
  title: string;
  /** Place on the line: P is 0, Q is 1. */
  P: string;
  Q: string;
  names?: [string, string, string];
  min?: number;
  max?: number;
  first: number;
  goals: { at: number; text: string; place: string }[];
  /** Place of the ring. */
  spot: (t: number) => string;
  /** Two parts that are compared. */
  ratio: (t: number) => string;
  note: string;
  tests?: Test[];
  kid?: number;
}): Story {
  const by = (max - min) * 0.012;
  const hit = (t: number) => goals.find(({ at }) => near(at, t, by));
  const [p, q, r] = names;
  const wide = Math.max(1, max) - Math.min(0, min);
  return board({
    title,
    control: control({
      label: `Move the ring ${r}`,
      min,
      max,
      initial: first,
      show: (t) => (hit(t) ? hit(t)!.text : ratio(t)),
    }),
    view: {
      x: [Math.min(0, min) - wide * 0.12, Math.max(1, max) + wide * 0.12],
      y: [-0.42 * wide, 0.42 * wide],
      step: 1000,
      numbers: 0,
    },
    items: (t) => {
      const ok = !!hit(t);
      const low = -0.2 * wide;
      const part = (a: number, b: number, color: string, y: number): Item => ({
        kind: "arrow",
        from: [a, y],
        to: [b, y],
        color,
        thick: 9,
        plain: true,
        quiet: 0.9,
      });
      return [
        {
          kind: "arrow",
          from: [Math.min(0, min) - wide * 0.1, 0],
          to: [Math.max(1, max) + wide * 0.1, 0],
          color: "#64748B",
          thick: 3,
          plain: true,
          dash: true,
        },
        part(0, 1, "#92400E", 0),
        part(0, t, TONE.a, low * 0.42),
        part(t, 1, TONE.b, low * 0.62),
        { kind: "kid", at: [0, 0.02 * wide], i: kid + 1, size: 0.85 },
        { kind: "kid", at: [1, 0.02 * wide], i: kid + 2, size: 0.85 },
        { kind: "post", at: [0, 0], tag: [`${p} ${P}`, "down", 0, 64] },
        { kind: "post", at: [1, 0], tag: [`${q} ${Q}`, "down", 0, 64] },
        {
          kind: "post",
          at: [t, 0],
          color: ok ? "#15803D" : TONE.sum,
          r: 9,
          tag: [r, "up", 0, 76],
        },
      ];
    },
    cards: (t) => {
      const goal = hit(t);
      return [
        {
          name: `${p}${r} : ${r}${q}`,
          value: goal ? goal.text : ratio(t),
          ok: !!goal,
          color: TONE.c,
        },
        {
          name: `place of ${r}`,
          value: goal ? goal.place : spot(t),
          ok: !!goal,
          color: TONE.sum,
        },
      ];
    },
    tests,
    caption: (t) =>
      hit(t) ? `The ring is at the right place: ${hit(t)!.place}.` : note,
  });
}

/** Right angle at the first corner: squares over the three sides. */
export function squares({
  title,
  corner,
  sides,
  long,
  kid = 4,
}: {
  title: string;
  /** Names: right angle, end of the first side, end of the second side. */
  corner: [string, string, string];
  /** Squares of the two short sides. */
  sides: [number, number];
  long: number;
  kid?: number;
}): Story {
  const [a, b] = sides.map(Math.sqrt);
  const [A, B, D] = corner;
  return board({
    title,
    kid,
    control: {
      label: "Build squares over the sides",
      min: 0,
      max: 1,
      initial: 1,
      display: (v) => `${Math.round(v * 100)} %`,
    },
    view: {
      x: [-b * 1.15 - 0.4, a + b * 1.1],
      y: [-a * 1.06, b + a * 1.06],
      step: 1000,
      numbers: 0,
    },
    items: (v) => [
      {
        kind: "area",
        points: [O, [a, 0], [a, -a * v], [0, -a * v]],
        color: TONE.b,
        quiet: 0.35,
      },
      {
        kind: "area",
        points: [O, [0, b], [-b * v, b], [-b * v, 0]],
        color: TONE.a,
        quiet: 0.35,
      },
      {
        kind: "area",
        points: [
          [a, 0],
          [a + b * v, a * v],
          [b * v, b + a * v],
          [0, b],
        ],
        color: TONE.c,
        quiet: 0.35,
      },
      {
        kind: "area",
        points: [O, [a, 0], [0, b]],
        color: "#FDE68A",
        quiet: 1,
        edge: "#92400E",
      },
      { kind: "right", at: O, a: [1, 0], b: [0, 1] },
      { kind: "post", at: O },
      { kind: "text", at: O, text: A, color: TONE.dark, move: [-17, 17] },
      { kind: "post", at: [a, 0], tag: [B, "right", 0, 24] },
      { kind: "post", at: [0, b], tag: [D, "up", 0, 20] },
      ...(v > 0.8
        ? ([
            {
              kind: "text",
              at: [a / 2, -a / 2],
              text: `${sides[0]}`,
              color: TONE.b,
            },
            {
              kind: "text",
              at: [-b / 2, b / 2],
              text: `${sides[1]}`,
              color: TONE.a,
            },
            {
              kind: "text",
              at: [(a + b) / 2, (a + b) / 2],
              text: `${long}`,
              color: TONE.c,
            },
          ] as Item[])
        : []),
    ],
    cards: () => [
      { name: `${A}${B}²`, value: `${sides[0]}`, color: TONE.b },
      { name: `${A}${D}²`, value: `${sides[1]}`, color: TONE.a },
      { name: `${B}${D}²`, value: `${long}`, color: TONE.c },
      {
        name: "sum of the small ones",
        value: `${sides[0] + sides[1]}`,
        ok: true,
      },
    ],
    tests: [["Pythagoras", () => a * a + b * b, () => long]],
    caption: () =>
      `The two small squares together are exactly as large as the big one. So there is a right angle at ${A}.`,
  });
}

/** Everything on one circle: arrows with the same length. */
export function spinner({
  title,
  r,
  fixed,
  goal,
  cards,
  caption,
  slider = ANGLE,
  view,
  items,
  kid = 3,
  tests = [],
  moving = "b",
}: {
  title: string;
  r: number;
  /** Arrow that does not move: angle and name. */
  fixed?: [number, string];
  goal?: { at: number[]; text: string };
  cards: (v: number, tip: [number, number], ok: boolean) => Fact[];
  caption: string;
  slider?: Slider;
  view: BoardSpec["view"];
  items?: (v: number, tip: [number, number]) => Item[];
  kid?: number;
  tests?: Test[];
  moving?: string;
}): Story {
  const by = (slider.max - slider.min) * 0.012;
  const hit = (v: number) => !!goal && goal.at.some((g) => near(g, v, by));
  return board({
    title,
    kid,
    control: control(slider),
    view,
    items: (v) => {
      const tip = polar(r, v);
      return [
        { kind: "circle", at: O, r, color: "#64748B" },
        ...(items?.(v, tip) ?? []),
        ...(fixed
          ? ([
              {
                kind: "arrow",
                from: O,
                to: polar(r, fixed[0]),
                color: TONE.a,
                tag: [fixed[1], "left", 0.5, 30],
              },
            ] as Item[])
          : []),
        {
          kind: "arrow",
          from: O,
          to: tip,
          color: hit(v) ? "#15803D" : TONE.sum,
          thick: 6,
          tag: [moving, tip[0] < 0 ? "left" : "right", 0.72, 32],
        },
      ];
    },
    cards: (v) => cards(v, polar(r, v), hit(v)),
    tests,
    caption: (v) => (hit(v) ? goal!.text : caption),
  });
}

/** One vector and its multiples on the same line. */
export function multiples({
  title,
  v,
  name = "a",
  min,
  max,
  first,
  view,
  cards,
  caption,
  kid = 1,
  goal,
  tests = [],
}: {
  title: string;
  v: [number, number];
  name?: string;
  min: number;
  max: number;
  first: number;
  view: BoardSpec["view"];
  cards: (k: number, tip: P, ok: boolean) => Fact[];
  caption: (k: number) => string;
  kid?: number;
  goal?: number[];
  tests?: Test[];
}): Story {
  const by = (max - min) * 0.012;
  const hit = (k: number) => !!goal?.some((g) => near(g, k, by));
  const n = len(v);
  /** Little step to the side, so that both arrows are visible. */
  const off = [(-v[1] / n) * 0.16 * n * 0.45, (v[0] / n) * 0.16 * n * 0.45];
  return board({
    title,
    kid,
    control: control({
      label: "Change the number λ",
      min,
      max,
      initial: first,
      show: (k) => `λ = ${show(k)}`,
    }),
    view,
    items: (k) => [
      {
        kind: "arrow",
        from: times(v, -30),
        to: times(v, 30),
        color: "#94A3B8",
        thick: 2,
        dash: true,
        plain: true,
      },
      {
        kind: "arrow",
        from: O,
        to: v,
        color: TONE.a,
        tag: [name, "right", 0.6, 34],
      },
      {
        kind: "arrow",
        from: off,
        to: add(off, times(v, k)),
        color: hit(k) ? "#15803D" : TONE.sum,
        tag: [`λ · ${name}`, "left", 0.6, 34],
      },
    ],
    cards: (k) => cards(k, times(v, k), hit(k)),
    tests,
    caption,
  });
}
export { deg, near, place, type Test };
