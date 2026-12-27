import React, { useId, type ReactNode } from "react";
import { num, px, type Story } from "./frames";
import { BOX, type Callout, type Note } from "./callouts";
import { Words } from "./graph";

export type Vec = [x: number, y: number, z: number];

export const add = (a: Vec, b: Vec, t = 1): Vec => [
  a[0] + t * b[0],
  a[1] + t * b[1],
  a[2] + t * b[2],
];
export const less = (a: Vec, b: Vec) => add(a, b, -1);
export const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const size = (a: Vec) => Math.sqrt(dot(a, a));
export const unit = (a: Vec): Vec => {
  const l = size(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
/** Angle between two directions in degrees. */
export const angle = (a: Vec, b: Vec) =>
  (Math.acos(Math.min(1, Math.max(-1, dot(a, b) / (size(a) * size(b) || 1)))) *
    180) /
  Math.PI;
/** Ends of the shortest way between two lines. */
export function feet(p: Vec, b: Vec, q: Vec, c: Vec): [Vec, Vec] {
  const w = less(p, q);
  const [bb, bc, cc] = [dot(b, b), dot(b, c), dot(c, c)];
  const below = bb * cc - bc * bc;
  const s = (bc * dot(c, w) - cc * dot(b, w)) / below;
  const t = (bb * dot(c, w) - bc * dot(b, w)) / below;
  return [add(p, b, s), add(q, c, t)];
}

/* ---------- Camera ---------- */

type Turn = [w: number, x: number, y: number, z: number];
/** Camera that looks from `eye`. The z-axis points upwards if it can. */
export function camera(eye: Vec, up: Vec = [0, 0, 1]): [Vec, Vec, Vec] {
  const d = unit(eye);
  const flat = add(up, d, -dot(up, d));
  const u = size(flat) > 0.05 ? unit(flat) : unit(add([0, 1, 0], d, -d[1]));
  return [cross(u, d), u, d];
}
function quaternion([r, u, d]: [Vec, Vec, Vec]): Turn {
  const m = [r, u, d];
  const trace = m[0][0] + m[1][1] + m[2][2];
  if (trace > -0.5) {
    const w = Math.sqrt(1 + trace) / 2;
    return [
      w,
      (m[2][1] - m[1][2]) / (4 * w),
      (m[0][2] - m[2][0]) / (4 * w),
      (m[1][0] - m[0][1]) / (4 * w),
    ];
  }
  const i = [0, 1, 2].reduce((a, b) => (m[b][b] > m[a][a] ? b : a));
  const [j, k] = [(i + 1) % 3, (i + 2) % 3];
  const s = Math.sqrt(Math.max(1e-12, 1 + m[i][i] - m[j][j] - m[k][k])) / 2;
  const q: Turn = [(m[k][j] - m[j][k]) / (4 * s), 0, 0, 0];
  q[i + 1] = s;
  q[j + 1] = (m[j][i] + m[i][j]) / (4 * s);
  q[k + 1] = (m[k][i] + m[i][k]) / (4 * s);
  return q;
}
function matrix([w, x, y, z]: Turn): [Vec, Vec, Vec] {
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
  ];
}
function between(a: Turn, b: Turn, t: number): Turn {
  let far = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const to = far < 0 ? (b.map((n) => -n) as Turn) : b;
  far = Math.min(1, Math.abs(far));
  const half = Math.acos(far);
  const [f, g] =
    half < 1e-4
      ? [1 - t, t]
      : [
          Math.sin((1 - t) * half) / Math.sin(half),
          Math.sin(t * half) / Math.sin(half),
        ];
  const q = a.map((n, i) => f * n + g * to[i]) as Turn;
  const l = Math.hypot(...q);
  return q.map((n) => n / l) as Turn;
}

/* ---------- Things in space ---------- */

type Thing =
  | {
      kind: "line";
      at: Vec;
      to: Vec;
      /** Part of the line that is drawn, in steps of its direction. */
      span: [number, number];
      color: string;
      note?: Note;
    }
  | { kind: "arrow"; from: Vec; to: Vec; color: string; note?: Note }
  | {
      kind: "segment";
      from: Vec;
      to: Vec;
      color: string;
      note?: Note;
      thin?: boolean;
    }
  | {
      kind: "point";
      at: Vec;
      color: string;
      name: string;
      /** Shows the way along the axes to this point. */
      steps?: boolean;
      /** Place of the name around the point. */
      side?: [number, number];
    }
  | {
      kind: "arc";
      at: Vec;
      a: Vec;
      b: Vec;
      color: string;
      name: string;
      /** Radius in units of the drawing. */
      r: number;
    }
  | { kind: "face"; points: Vec[]; color: string };

export interface SpaceSpec {
  title: string;
  /** Things to draw. They may depend on the slider. */
  things: Thing[] | ((v: number) => Thing[]);
  /** First view and last view: the place of the eye. */
  eye?: Vec;
  look?: Vec | ((v: number) => Vec);
  /** Direction that points upwards in the last view. */
  up?: Vec;
  /** About the size of the drawing. It sets the length of the axes. */
  reach: number;
  /** Length of the axes. */
  axes?: number;
  /** One short line below the picture. */
  strip: string | ((v: number) => string);
  /** What the last view shows. */
  hint?: string;
  /** Own slider. Without it the slider turns the picture. */
  control?: Omit<Story["control"], "id">;
  readouts: (v: number) => [string, string][];
}
const FIRST: Vec = [1, 0.62, 0.52];
/** Every line and every vector has the same width. */
const LINE = 4;

export function spaceStory(spec: SpaceSpec): Story {
  const { reach, eye = FIRST } = spec;
  const start = quaternion(camera(eye));
  const turning = !spec.control;
  const axes = spec.axes ?? reach * 0.8;
  const { min = 0, max = 1 } = spec.control ?? {};
  const thingsAt = (v: number) =>
    typeof spec.things === "function" ? spec.things(v) : spec.things;
  const viewAt = (v: number) => {
    const goal = typeof spec.look === "function" ? spec.look(v) : spec.look;
    if (!goal) return camera(eye);
    const last = camera(goal, spec.up);
    return turning ? matrix(between(start, quaternion(last), v)) : last;
  };
  /** Everything that must be inside the picture. */
  const corners = (v: number): Vec[] => [
    ...([0, 1, 2] as const).map((i) => {
      const end: Vec = [0, 0, 0];
      end[i] = axes;
      return end;
    }),
    [0, 0, 0],
    ...thingsAt(v).flatMap((thing): Vec[] => {
      switch (thing.kind) {
        case "line":
          return thing.span.map((t) => add(thing.at, thing.to, t));
        case "arrow":
        case "segment":
          return [thing.from, thing.to];
        case "point":
          return [thing.at];
        case "face":
          return thing.points;
        default:
          return [];
      }
    }),
  ];
  const samples = Array.from(
    { length: 9 },
    (_, i) => min + ((max - min) * i) / 8,
  );
  const boundsOf = (v: number, points: Vec[]) => {
    const [right, up] = viewAt(v);
    const xs = points.map((p) => dot(p, right));
    const ys = points.map((p) => dot(p, up));
    return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  };
  // The view stands still when only a point moves. Then one frame fits all.
  const still = !spec.look;
  const all = still ? samples.flatMap(corners) : [];
  const bounds = (v: number) => boundsOf(v, still ? all : corners(v));
  /** Lines whose equation stands in a box. Its ends at one moment. */
  const noted = (v: number) =>
    thingsAt(v).flatMap((thing) => {
      if (thing.kind === "line" && thing.note) {
        const [from, to] = thing.span.map((t) => add(thing.at, thing.to, t));
        return [{ from, to, color: thing.color, note: thing.note }];
      }
      if ((thing.kind === "arrow" || thing.kind === "segment") && thing.note)
        return [
          {
            from: thing.from,
            to: thing.to,
            color: thing.color,
            note: thing.note,
          },
        ];
      return [];
    });
  const count = noted(min).length;
  const height = count > 2 ? 506 : 446;
  const [roof, floor] = [94, count > 2 ? 376 : 396];
  const k = Math.min(
    ...samples.map((v) => {
      const [x0, x1, y0, y1] = bounds(v);
      return Math.min(520 / (x1 - x0), (floor - roof - 26) / (y1 - y0));
    }),
  );
  const place = (v: number): [number, number] => {
    const [x0, x1, y0, y1] = bounds(v);
    return [(x0 + x1) / 2, (y0 + y1) / 2];
  };
  const screen = (v: number) => {
    const [right, up] = viewAt(v);
    const [mx, my] = place(v);
    return (p: Vec): [number, number] => [
      px(320 + (dot(p, right) - mx) * k),
      px((roof + floor) / 2 - (dot(p, up) - my) * k),
    ];
  };
  const [first, second, third, fourth] = [
    { left: 10, top: 10 },
    { left: 630 - BOX.width, top: 10 },
    { left: count === 3 ? 320 - BOX.width / 2 : 10, top: 388 },
    { left: 630 - BOX.width, top: 388 },
  ];
  const slots =
    count === 1
      ? [{ left: 320 - BOX.width / 2, top: 10 }]
      : [first, second, third, fourth].slice(0, count);
  type Place = { slot: number; t: number };
  /** Straight way from a box to a point of the line. */
  const leader = (
    { slot, t }: Place,
    ends: [[number, number], [number, number]],
  ) => {
    const { left, top } = slots[slot];
    const [[x0, y0], [x1, y1]] = ends;
    const [x, y] = [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    const above = top < 200;
    return {
      from: [
        Math.min(left + BOX.width - 24, Math.max(left + 24, x)),
        above ? top + BOX.height : top,
      ] as [number, number],
      to: [x, y] as [number, number],
    };
  };
  let chosen: Place[] | undefined;
  /** Boxes stay where they are. Only the tips of the arrows move. */
  const layout = () => {
    if (chosen) return chosen;
    const views = samples
      .filter((_, i) => i % 2 === 0)
      .map((v) => {
        const at = screen(v);
        type Piece = [[number, number], [number, number]];
        const zero = at([0, 0, 0]);
        return {
          ends: noted(v).map(({ from, to }): Piece => [at(from), at(to)]),
          axes: ([0, 1, 2] as const).map((i): Piece => {
            const end: Vec = [0, 0, 0];
            end[i] = axes;
            return [zero, at(end)];
          }),
          points: thingsAt(v).flatMap((thing) =>
            thing.kind === "point" ? [at(thing.at)] : [],
          ),
        };
      });
    /** Distance of a point from a piece of a line. */
    const away = (
      [x, y]: [number, number],
      [[x0, y0], [x1, y1]]: [[number, number], [number, number]],
    ) => {
      const [dx, dy] = [x1 - x0, y1 - y0];
      const t = ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1);
      const s = Math.min(1, Math.max(0, t));
      return Math.hypot(x - x0 - s * dx, y - y0 - s * dy);
    };
    const orders = (left: number[]): number[][] =>
      left.length
        ? left.flatMap((n) =>
            orders(left.filter((m) => m !== n)).map((rest) => [n, ...rest]),
          )
        : [[]];
    const side = (
      a: [number, number],
      b: [number, number],
      c: [number, number],
    ) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const cross2 = (
      a: [number, number],
      b: [number, number],
      c: [number, number],
      d: [number, number],
    ) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
    let best = Infinity;
    const parts = [0.14, 0.3, 0.5, 0.7, 0.86];
    for (const order of orders(slots.map((_, i) => i)))
      for (let code = 0; code < parts.length ** count; code++) {
        const trial = order.map((slot, i) => ({
          slot,
          t: parts[Math.floor(code / parts.length ** i) % parts.length],
        }));
        // Line 1 stands before line 2 if this costs no crossing.
        let cost =
          2500 *
          order.filter((slot, i) => order.slice(i + 1).some((s) => s < slot))
            .length;
        for (const { ends, axes: beams, points } of views) {
          const ways = trial.map((one, i) => leader(one, ends[i]));
          for (let i = 0; i < count && cost < best; i++) {
            const { from, to } = ways[i];
            cost += Math.hypot(to[0] - from[0], to[1] - from[1]);
            // The tip must point at one line only, away from other things.
            for (const beam of beams) {
              if (cross2(from, to, beam[0], beam[1])) cost += 90;
              if (away(to, beam) < 14) cost += 110;
            }
            for (const [x, y] of points)
              if (Math.hypot(to[0] - x, to[1] - y) < 18) cost += 90;
            for (let j = 0; j < count; j++) {
              if (j === i) continue;
              if (cross2(from, to, ends[j][0], ends[j][1])) cost += 260;
              if (away(to, ends[j]) < 16) cost += 220;
              if (j > i && cross2(from, to, ways[j].from, ways[j].to))
                cost += 500;
            }
          }
          if (cost >= best) break;
        }
        if (cost < best) {
          best = cost;
          chosen = trial;
        }
      }
    return chosen!;
  };
  const labels = (v: number): Callout[] =>
    noted(v).map(({ note, color }, i) => ({
      ...note,
      color,
      ...slots[layout()[i].slot],
    }));

  function Scene({ v }: { v: number }) {
    const id = useId().replaceAll(":", "");
    const done = turning && v > 0.985 && spec.hint;
    const things = thingsAt(v);
    const depth = viewAt(v)[2];
    const P = screen(v);
    const D = (p: Vec) => dot(p, depth);
    /** Tips and points stay in front of their own line. */
    const front = 34 / k;
    const path = (points: Vec[]) =>
      `M${points.map((p) => P(p).join(" ")).join("L")}`;
    const drawn: [depth: number, node: ReactNode][] = [];
    const names: ReactNode[] = [];
    const put = (at: number, node: ReactNode) => drawn.push([at, node]);
    const name = (
      key: string,
      [x, y]: [number, number],
      text: string,
      color: string,
      [dx, dy]: [number, number] = [0, -12],
    ) =>
      names.push(
        <Words
          key={key}
          x={Math.min(606, Math.max(34, x + dx))}
          y={Math.min(floor + 2, Math.max(roof + 6, y + dy))}
          size={15.5}
          color={color}
          anchor={dx > 4 ? "start" : dx < -4 ? "end" : "middle"}
        >
          {text}
        </Words>,
      );
    const stroke = (
      key: string,
      from: Vec,
      to: Vec,
      color: string,
      width: number,
      dash?: string,
    ) => {
      // Cut into short pieces, so that near parts cover far parts.
      const n = dash ? 1 : 12;
      for (let i = 0; i < n; i++) {
        const a = add(from, less(to, from), i / n);
        const b = add(from, less(to, from), (i + 1) / n);
        put(
          (D(a) + D(b)) / 2,
          <g key={`${key}-${i}`}>
            {!dash && (
              <path
                d={path([a, b])}
                stroke="#fff"
                strokeWidth={width + 4}
                fill="none"
              />
            )}
            <path
              d={path([a, b])}
              stroke={color}
              strokeWidth={width}
              strokeDasharray={dash}
              strokeLinecap="round"
              fill="none"
            />
          </g>,
        );
      }
    };
    const tip = (
      key: string,
      from: Vec,
      to: Vec,
      color: string,
      wide = 7.5,
    ) => {
      const [[x0, y0], [x1, y1]] = [P(from), P(to)];
      const far = Math.hypot(x1 - x0, y1 - y0);
      if (far < 3) {
        put(
          D(to) + front,
          <circle
            key={key}
            cx={x1}
            cy={y1}
            r={wide}
            fill={color}
            stroke="#fff"
            strokeWidth="2"
          />,
        );
        return;
      }
      const [ux, uy] = [(x1 - x0) / far, (y1 - y0) / far];
      const long = Math.min(wide * 2.1, far * 0.8);
      const [bx, by] = [x1 - ux * long, y1 - uy * long];
      put(
        D(to) + front,
        <path
          key={key}
          d={`M${x1} ${y1}L${px(bx - uy * wide)} ${px(by + ux * wide)}L${px(bx + uy * wide)} ${px(by - ux * wide)}Z`}
          fill={color}
          stroke="#fff"
          strokeWidth="1"
        />,
      );
    };

    /** The line ends a little before its tip, so that the tip stays sharp. */
    const inside = (from: Vec, to: Vec) => {
      const way = less(to, from);
      const long = size(way) || 1;
      return add(to, way, -Math.min(0.5, 9 / k / long));
    };
    const zero: Vec = [0, 0, 0];
    (
      [
        [[1, 0, 0], "x", "#DC2626"],
        [[0, 1, 0], "y", "#16A34A"],
        [[0, 0, 1], "z", "#2563EB"],
      ] as [Vec, string, string][]
    ).forEach(([d, letter, color]) => {
      const end = add(zero, d, axes);
      const [[x0, y0], [x1, y1]] = [P(zero), P(end)];
      stroke(`axis-${letter}`, zero, end, color, 2.4);
      stroke(
        `back-${letter}`,
        zero,
        add(zero, d, -axes * 0.8),
        color,
        1.3,
        "4 6",
      );
      tip(`tip-${letter}`, zero, end, color, 5);
      const far = Math.hypot(x1 - x0, y1 - y0) || 1;
      name(
        `name-${letter}`,
        [x1, y1],
        letter,
        color,
        far < 6
          ? [10, -8]
          : [((x1 - x0) / far) * 13, ((y1 - y0) / far) * 13 + 5],
      );
    });

    things.forEach((thing, i) => {
      const key = `thing-${i}`;
      switch (thing.kind) {
        case "line": {
          const [a, b] = thing.span.map((t) => add(thing.at, thing.to, t));
          stroke(key, inside(b, a), inside(a, b), thing.color, LINE);
          tip(`${key}-tip`, a, b, thing.color);
          tip(`${key}-end`, b, a, thing.color);
          break;
        }
        case "arrow": {
          stroke(
            key,
            thing.from,
            inside(thing.from, thing.to),
            thing.color,
            LINE,
          );
          tip(`${key}-tip`, thing.from, thing.to, thing.color);
          break;
        }
        case "segment": {
          stroke(
            key,
            thing.from,
            thing.to,
            thing.color,
            thing.thin ? 1.8 : LINE,
            thing.thin ? "6 5" : undefined,
          );
          break;
        }
        case "point": {
          const [x, y, z] = thing.at;
          if (thing.steps)
            put(
              -1e6,
              <path
                key={`${key}-steps`}
                d={path([zero, [x, 0, 0], [x, y, 0], [x, y, z]])}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeDasharray="5 5"
              />,
            );
          const [sx, sy] = P(thing.at);
          put(
            D(thing.at) + front * 1.2,
            <circle
              key={key}
              cx={sx}
              cy={sy}
              r="7"
              fill={thing.color}
              stroke="#fff"
              strokeWidth="2.2"
            />,
          );
          name(key, [sx, sy], thing.name, thing.color, thing.side ?? [11, -10]);
          break;
        }
        case "arc": {
          const [a, b] = [unit(thing.a), unit(thing.b)];
          const w = unit(add(b, a, -dot(a, b)));
          const whole = (angle(a, b) * Math.PI) / 180;
          const points = Array.from({ length: 31 }, (_, n) => {
            const t = (whole * n) / 30;
            return add(
              add(thing.at, a, thing.r * Math.cos(t)),
              w,
              thing.r * Math.sin(t),
            );
          });
          const square = Math.abs(whole - Math.PI / 2) < 1e-6;
          const corner = [
            add(thing.at, a, thing.r * 0.6),
            add(add(thing.at, a, thing.r * 0.6), w, thing.r * 0.6),
            add(thing.at, w, thing.r * 0.6),
          ];
          put(
            D(thing.at) - front,
            <g key={key}>
              <path
                d={`${path([thing.at, ...(square ? corner : points)])}Z`}
                fill={thing.color}
                opacity="0.22"
              />
              <path
                d={path(square ? corner : points)}
                fill="none"
                stroke={thing.color}
                strokeWidth="3"
              />
            </g>,
          );
          const mid = add(
            add(thing.at, a, thing.r * 1.45 * Math.cos(whole / 2)),
            w,
            thing.r * 1.45 * Math.sin(whole / 2),
          );
          name(key, P(mid), thing.name, thing.color, [0, 5]);
          break;
        }
        case "face":
          put(
            -1e5 + i,
            <path
              key={key}
              d={`${path(thing.points)}Z`}
              fill={thing.color}
              fillOpacity="0.26"
              stroke={thing.color}
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />,
          );
      }
    });
    drawn.sort(([a], [b]) => a - b);
    const text = done
      ? spec.hint!
      : typeof spec.strip === "function"
        ? spec.strip(v)
        : spec.strip;
    const wide = Math.min(620, text.length * 8.1 + 34);
    return (
      <>
        <defs>
          <radialGradient id={`${id}-room`} cx="0.5" cy="0.45" r="0.75">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#DCE9F7" />
          </radialGradient>
        </defs>
        <rect width="640" height={height} fill={`url(#${id}-room)`} />
        {drawn.map(([, node]) => node)}
        {/* Thin straight arrows from the equations to their lines */}
        {noted(v).map(({ from, to }, i) => {
          const way = leader(layout()[i], [P(from), P(to)]);
          const [x0, y0] = way.from;
          const far = Math.hypot(way.to[0] - x0, way.to[1] - y0) || 1;
          const [ux, uy] = [(way.to[0] - x0) / far, (way.to[1] - y0) / far];
          const [x, y] = [way.to[0] - ux * 4, way.to[1] - uy * 4];
          const [bx, by] = [x - ux * 9, y - uy * 9];
          return (
            <g key={i} stroke="#0F172A" fill="#0F172A">
              <line
                x1={px(x0)}
                y1={px(y0)}
                x2={px(bx)}
                y2={px(by)}
                strokeWidth="1.4"
              />
              <path
                d={`M${px(x)} ${px(y)}L${px(bx - uy * 3.6)} ${px(by + ux * 3.6)}L${px(bx + uy * 3.6)} ${px(by - ux * 3.6)}Z`}
                strokeWidth="0.5"
              />
            </g>
          );
        })}
        {names}
        <rect
          x={320 - wide / 2}
          y={height - 42}
          width={wide}
          height="32"
          rx="10"
          fill={done ? "#DCFCE7" : "#fff"}
          stroke={done ? "#16A34A" : "#CBD5E1"}
          strokeWidth="1.3"
        />
        <Words
          x={320}
          y={height - 21}
          size={15}
          color={done ? "#166534" : "#1E293B"}
          halo={false}
        >
          {text}
        </Words>
      </>
    );
  }
  return {
    title: spec.title,
    control: spec.control
      ? { id: "v", ...spec.control }
      : {
          id: "v",
          label: "Turn the picture",
          min: 0,
          max: 1,
          step: 0.01,
          initial: 0,
          display: (v) => `${num(v * 100, 0)} %`,
        },
    readouts: spec.readouts,
    scene: Scene,
    height,
    labels,
  };
}

/** How long a length, or how wide an angle, looks while the picture turns. */
export function seen(look: Vec, v: number, up?: Vec, eye: Vec = FIRST) {
  const [right, high] = matrix(
    between(quaternion(camera(eye)), quaternion(camera(look, up)), v),
  );
  const flat = (a: Vec): Vec => [dot(a, right), dot(a, high), 0];
  return {
    length: (a: Vec) => size(flat(a)),
    angle: (a: Vec, b: Vec) => angle(flat(a), flat(b)),
  };
}
