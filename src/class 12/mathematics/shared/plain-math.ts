import { add, angle, dot, unit, type Vec } from "./space";

/* Geometry of the calm pictures. The drawing, the search for a good layout and
   the test all use these functions, so they always agree. */

export type Flat = [x: number, y: number];
export type Box = [left: number, top: number, right: number, bottom: number];
export type Piece = [Flat, Flat];

export interface PlainLine {
  id: string;
  from: Vec;
  to: Vec;
  color: string;
  /** A line goes on at both ends. An arrow has one tip. A rod has none. */
  kind: "line" | "arrow" | "rod";
  /** A line with a name gets a card. */
  name?: string;
  tex?: string;
  /** What it is, in a few easy words. */
  about?: string;
  /** Helping line: thin and dashed. */
  thin?: boolean;
  /** It sweeps over the whole picture, so it may pass an arrow. */
  sweeps?: boolean;
}
export interface PlainPoint {
  name: string;
  at: Vec;
  color: string;
  /** Coordinates or another short value. */
  text?: string;
  /** Filled label, for the thing that moves. */
  strong?: boolean;
  /** Only a label, without a dot. */
  bare?: boolean;
  /** Name in the layout, if the text itself changes. */
  key?: string;
  /** The label stands on this line, where there is room. */
  slide?: [Vec, Vec];
  /** Fixed side of the label, for corners on an axis. */
  side?: TagSide;
}
export interface PlainArc {
  at: Vec;
  a: Vec;
  b: Vec;
  r: number;
  color: string;
  /** From 0 to 1. A full right angle becomes a square. */
  open?: number;
  text?: string;
}
export interface PlainScene {
  lines: PlainLine[];
  points?: PlainPoint[];
  arcs?: PlainArc[];
  faces?: { points: Vec[]; color: string }[];
  /** Only these lines stay bright. */
  focus?: string[];
}
/** Axes with numbers, for a graph that stands upright. */
export interface PlainGrid {
  wide: number;
  high: number;
  x: [at: number, name: string][];
  y: [at: number, name: string][];
}
export type Side = "right" | "left" | "down" | "up";
/** Place of a card, and the arrow that leaves it at `place`. */
export interface Card {
  left: number;
  top: number;
  width: number;
  side: Side;
  place: number;
}
export type TagSide = "l" | "r" | "u" | "d" | "lu" | "ld" | "ru" | "rd";
export interface PlainLayout {
  width: number;
  height: number;
  /** Directions of the picture in space. */
  right: Vec;
  up: Vec;
  /** Place of the origin and size of one unit. */
  origin: Flat;
  unit: number;
  cards: Record<string, Card>;
  tags: Record<string, TagSide>;
  /** Place of the small axes, if the origin is not in the picture. */
  corner?: Flat;
}
export type Device = "desktop" | "phone";
export const DEVICES: Record<
  Device,
  { width: number; height: number; font: number; card: number }
> = {
  desktop: { width: 860, height: 480, font: 16, card: 74 },
  phone: { width: 360, height: 470, font: 12.5, card: 62 },
};
export const cardHeight = (device: Device, tex = "") =>
  DEVICES[device].card +
  (tex.includes("\\frac") ? DEVICES[device].font * 1.3 : 0);

export const project =
  ({ right, up, origin, unit: k }: PlainLayout) =>
  (p: Vec): Flat => [origin[0] + dot(p, right) * k, origin[1] - dot(p, up) * k];
export const tagText = ({ name, text }: PlainPoint) =>
  text ? `${name} ${text}` : name;

const TAG_WAY: Record<TagSide, Flat> = {
  l: [-1, 0],
  r: [1, 0],
  u: [0, -1],
  d: [0, 1],
  lu: [-1, -1],
  ld: [-1, 1],
  ru: [1, -1],
  rd: [1, 1],
};
export function tagBox(
  point: PlainPoint,
  [x, y]: Flat,
  side: TagSide,
  font: number,
): Box {
  const wide = tagText(point).length * font * 0.5 + font * 1.3;
  const high = font * 1.7;
  const [dx, dy] = TAG_WAY[side];
  const gap = point.bare ? 5 : point.side ? 11 : dx && dy ? 7 : 17;
  const cx = x + dx * (gap + wide / 2);
  const cy = y + dy * (gap + high / 2);
  return [cx - wide / 2, cy - high / 2, cx + wide / 2, cy + high / 2];
}
export const hit = (a: Box, b: Box, room = 0) =>
  a[0] < b[2] + room &&
  b[0] < a[2] + room &&
  a[1] < b[3] + room &&
  b[1] < a[3] + room;

/** Labels of all points. If two meet, the second one makes room. */
export function placeTags(
  points: PlainPoint[],
  layout: PlainLayout,
  font: number,
): Box[] {
  const P = project(layout);
  const device: Device = layout.width > 500 ? "desktop" : "phone";
  const cards = Object.values(layout.cards).map(({ left, top, width }): Box => [
    left,
    top,
    left + width,
    top + DEVICES[device].card,
  ]);
  const dots = points
    .filter(({ bare }) => !bare)
    .map((point): Box => {
      const [x, y] = P(point.at);
      return [x - 8, y - 8, x + 8, y + 8];
    });
  const boxes: Box[] = [];
  for (const point of points) {
    const at = P(point.at);
    if (point.slide) {
      const [a, b] = point.slide.map(P);
      const wide = tagText(point).length * font * 0.5 + font * 1.3;
      const high = font * 1.7;
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const side: Flat = [(a[1] - b[1]) / long, (b[0] - a[0]) / long];
      // On the line if there is room, or else beside it.
      const spots = [0, 1, -1, 2, -2].flatMap((off) =>
        [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9, 0, 1].map((t) => {
          const away =
            off *
            ((Math.abs(side[0]) * wide + Math.abs(side[1]) * high) / 2 + 6);
          const x = a[0] + (b[0] - a[0]) * t + side[0] * away;
          const y = a[1] + (b[1] - a[1]) * t + side[1] * away;
          const box: Box = [
            x - wide / 2,
            y - high / 2,
            x + wide / 2,
            y + high / 2,
          ];
          const bad =
            boxes.filter((other) => hit(box, other, 3)).length * 10 +
            cards.filter((other) => hit(box, other, 3)).length * 10 +
            dots.filter((dot) => hit(box, dot, 2)).length * 8 +
            (box[0] < 3 || box[2] > layout.width - 3 ? 20 : 0) +
            (box[1] < 3 || box[3] > layout.height - 3 ? 20 : 0);
          return { box, bad };
        }),
      );
      boxes.push(spots.reduce((m, s) => (s.bad < m.bad ? s : m)).box);
      continue;
    }
    let box = tagBox(
      point,
      at,
      layout.tags[point.key ?? point.name] ?? point.side ?? "l",
      font,
    );
    const over = boxes.findIndex((other) => hit(box, other, 3));
    if (over >= 0) {
      const other = boxes[over];
      const down = at[1] >= P(points[over].at)[1];
      const high = box[3] - box[1];
      const top = down ? other[3] + 5 : other[1] - 5 - high;
      box = [box[0], top, box[2], top + high];
    }
    const push =
      Math.max(0, 3 - box[0]) - Math.max(0, box[2] - layout.width + 3);
    boxes.push([box[0] + push, box[1], box[2] + push, box[3]]);
  }
  return boxes;
}

/** Horizontal or vertical arrow from a card to its line. */
export function leaderOf(
  { left, top, width, side, place }: Card,
  high: number,
  [[x0, y0], [x1, y1]]: Piece,
): Piece | null {
  const flat = side === "left" || side === "right";
  const t = flat ? (place - y0) / (y1 - y0) : (place - x0) / (x1 - x0);
  if (!(t >= 0.04 && t <= 0.96)) return null;
  const goal: Flat = flat
    ? [x0 + (x1 - x0) * t, place]
    : [place, y0 + (y1 - y0) * t];
  const from: Flat = {
    right: [left + width, place] as Flat,
    left: [left, place] as Flat,
    down: [place, top + high] as Flat,
    up: [place, top] as Flat,
  }[side];
  const long = {
    right: goal[0] - from[0],
    left: from[0] - goal[0],
    down: goal[1] - from[1],
    up: from[1] - goal[1],
  }[side];
  return long > 14 ? [from, goal] : null;
}

/** Points of an angle, seen from its corner. A right angle is a square. */
export function arcPath({ at, a, b, r, open = 1 }: PlainArc): Vec[] {
  const [u, v] = [unit(a), unit(b)];
  const w = unit(add(v, u, -dot(u, v)));
  const whole = (angle(u, v) * Math.PI) / 180;
  if (Math.abs(whole - Math.PI / 2) < 1e-6 && open > 0.98)
    return [
      add(at, u, r * 0.62),
      add(add(at, u, r * 0.62), v, r * 0.62),
      add(at, v, r * 0.62),
    ];
  return Array.from({ length: 25 }, (_, i) => {
    const t = (whole * open * i) / 24;
    return add(add(at, u, r * Math.cos(t)), w, r * Math.sin(t));
  });
}
/** The label of an angle stands outside, on the middle ray. */
export function arcLabel(arc: PlainArc): PlainPoint {
  const [u, v] = [unit(arc.a), unit(arc.b)];
  const w = unit(add(v, u, -dot(u, v)));
  const t = ((angle(u, v) * Math.PI) / 360) * (arc.open ?? 1);
  return {
    name: arc.text ?? "",
    at: add(
      add(arc.at, u, arc.r * 1.08 * Math.cos(t)),
      w,
      arc.r * 1.08 * Math.sin(t),
    ),
    color: arc.color,
    bare: true,
  };
}
/** All labels of a moment: points first, then angles. */
export const labelsOf = ({ points = [], arcs = [] }: PlainScene) => [
  ...points,
  ...arcs
    .map((arc, i) => ({ ...arcLabel(arc), key: `arc${i}` }))
    .filter(({ name }) => name),
];

/* ---------- Does anything touch? ---------- */

export const crossing = ([a, b]: Piece, [c, d]: Piece) => {
  const side = (p: Flat, q: Flat, r: Flat) =>
    (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
};
export function meets([a, b]: Piece, [l, t, r, m]: Box, room = 0) {
  const box: Box = [l - room, t - room, r + room, m + room];
  const inside = ([x, y]: Flat) =>
    x > box[0] && x < box[2] && y > box[1] && y < box[3];
  if (inside(a) || inside(b)) return true;
  const corners: Flat[] = [
    [box[0], box[1]],
    [box[2], box[1]],
    [box[2], box[3]],
    [box[0], box[3]],
  ];
  return corners.some((c, i) => crossing([a, b], [c, corners[(i + 1) % 4]]));
}
