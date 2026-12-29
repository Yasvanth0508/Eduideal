"use client";

import React, { useId } from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { steps, Words } from "../../shared/graph-math";
import { short } from "../../shared/hill";
import { GOOD, type Spot } from "../../shared/people";
import { formula } from "../../shared/tex-function";

/* A differential equation as a lake: at every place the water shows a slope.
   A boat that follows the water sails along a solution. */

const [PATH, RAY] = ["#FACC15", "#F97316"];
export interface SailSpec {
  title: string;
  /** Direction of the water. dy/dx is the second one divided by the first. */
  flow: [dx: string, dy: string];
  /** A place on the path. */
  start: Spot;
  /** Part of the plane that the picture shows. */
  view: [x0: number, x1: number, y0: number, y1: number];
  /** Solution "left = right" with C, and C as a formula of x and y. */
  equation: string;
  constant?: string;
  rest?: Record<string, number>;
  /** Places on other paths. */
  others?: Spot[];
  /** Name of the start, if the question gives one. */
  flag?: string;
  /** The path is closed. */
  round?: boolean;
  /** Line from the origin: all slopes on it are equal. */
  ray?: boolean;
  /** A fixed place that is joined with the boat. */
  pole?: Spot;
  /** More cards: name and formula of x, y and m (slope). */
  cards?: [name: string, tex: string][];
  /** Two of these cards that are always equal. */
  same?: [number, number];
  /** Name of the constant. */
  letter?: string;
  note?: string;
}
type Values = Record<string, number>;
const COUNT = 420;

/** Follows the water in tiny steps (Runge-Kutta), in both directions. */
function follow(spec: SailSpec, start: Spot, length = COUNT): Spot[] {
  const [x0, x1, y0, y1] = spec.view;
  const [wide, high] = [x1 - x0, y1 - y0];
  const [fx, fy] = spec.flow.map(formula);
  const h = 1 / 260;
  const way = ([x, y]: Spot): Spot | null => {
    const at = { ...spec.rest, x, y };
    const [a, b] = [fx(at) / wide, fy(at) / high];
    const size = Math.hypot(a, b);
    return Number.isFinite(size) && size > 1e-9
      ? [(a / size) * wide, (b / size) * high]
      : null;
  };
  const add = ([x, y]: Spot, [a, b]: Spot, by: number): Spot => [
    x + a * by,
    y + b * by,
  ];
  const go = (sign: number) => {
    const list: Spot[] = [];
    let p = start;
    for (let i = 0; i < length; i++) {
      const s = sign * h;
      const a = way(p);
      const b = a && way(add(p, a, s / 2));
      const c = b && way(add(p, b, s / 2));
      const d = c && way(add(p, c, s));
      if (!a || !b || !c || !d) break;
      // A sudden turn: the water has no direction here.
      if ((a[0] * d[0]) / wide ** 2 + (a[1] * d[1]) / high ** 2 < 0.6) break;
      const next: Spot = [
        p[0] + (s / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]),
        p[1] + (s / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1]),
      ];
      if (next[0] < x0 || next[0] > x1 || next[1] < y0 || next[1] > y1) break;
      p = next;
      list.push(p);
      if (
        i > 8 &&
        Math.hypot((p[0] - start[0]) / wide, (p[1] - start[1]) / high) < h
      )
        return { list, round: true };
    }
    return { list, round: false };
  };
  const there = go(1);
  if (there.round) return [start, ...there.list];
  const back = go(-1).list.reverse();
  const all = [...back, start, ...there.list];
  return all[0][0] > all[all.length - 1][0] ? all.reverse() : all;
}
const show = (value: number) => (Math.abs(value) > 50 ? "steep" : short(value));

export function sail(spec: SailSpec): Story {
  const { view, rest = {}, letter = "C", start, cards = [], same } = spec;
  const [x0, x1, y0, y1] = view;
  let found: { main: Spot[]; others: Spot[][] } | undefined;
  /** Paths are calculated only when they are needed. */
  const paths = () =>
    (found ??= {
      main: follow(spec, start),
      others: (spec.others ?? []).map((one) => follow(spec, one)),
    });
  /** Position in the list. The boat stops a little before the border. */
  const along = (v: number) => {
    const last = paths().main.length - 1;
    const free = last > 90 && spec.round !== true ? 13 : 0;
    return free + Math.min(1, Math.max(0, v)) * (last - 2 * free);
  };
  const place = (v: number, exact = false): Spot => {
    const { main } = paths();
    const at = along(v);
    const i = Math.min(
      main.length - 1,
      exact ? Math.round(at) : Math.floor(at),
    );
    const [a, b] = [main[i], main[Math.min(main.length - 1, i + 1)]];
    const t = exact ? 0 : at - i;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const [fx, fy] = spec.flow.map(formula);
  const slopeAt = ([x, y]: Spot) => {
    const at: Values = { ...rest, x, y };
    return fy(at) / fx(at);
  };
  const valueOf = (tex: string, spot: Spot, more: Values = {}) =>
    formula(tex)({ ...rest, x: spot[0], y: spot[1], ...more });
  const constant = spec.constant
    ? valueOf(spec.constant, start)
    : (rest.C ?? 0);
  const [left, right] = spec.equation.split("=");
  const facts: NonNullable<Story["facts"]>["pairs"] = [
    [
      "the solution is right on the whole path",
      (v) => valueOf(left, place(v, true), { C: constant }),
      (v) => valueOf(right, place(v, true), { C: constant }),
    ],
  ];
  if (spec.constant)
    facts.push([
      "the constant stays the same",
      (v) => valueOf(spec.constant!, place(v, true)),
      () => constant,
    ]);
  if (same)
    facts.push([
      "two cards are equal",
      ...(same.map(
        (k) => (v: number) =>
          valueOf(cards[k][1], place(v, true), { m: slopeAt(place(v, true)) }),
      ) as [(v: number) => number, (v: number) => number]),
    ]);
  const list = (v: number): [string, string, "slope" | "same" | ""][] => {
    const spot = place(v);
    const m = slopeAt(spot);
    return [
      ["slope dy/dx", show(m), "slope"],
      ...cards.map(([name, tex], i): [string, string, "same" | ""] => [
        name,
        show(valueOf(tex, spot, { m })),
        same?.includes(i) ? "same" : "",
      ]),
      ...(spec.constant
        ? [
            [`${letter} on this path`, short(constant), "same"] as [
              string,
              string,
              "same",
            ],
          ]
        : []),
    ];
  };
  return {
    title: spec.title,
    control: {
      id: "s",
      label: "Sail along the path",
      min: 0,
      max: 1,
      step: 0.005,
      initial: 0.62,
      display: (v) => {
        const [x, y] = place(v);
        return `(${num(x, 1)}, ${num(y, 1)})`;
      },
    },
    readouts: (v) => {
      const [x, y] = place(v);
      return [
        ["Place of the boat", `x = ${num(x)}, y = ${num(y)}`],
        ["Slope of the water", show(slopeAt([x, y]))],
        spec.constant
          ? [`${letter} on this path`, short(constant)]
          : ["Height y", num(y)],
      ];
    },
    phone: { view: [0, 0, 360, 380] },
    facts: { range: [0, 1], pairs: facts },
    seconds: 9,
    scene: function Lake({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const side = phone ? 0 : 190;
      const [W, H] = phone ? [360, 290] : [450, 380];
      const [edge, foot] = phone ? [28, 20] : [32, 24];
      const X = (x: number) =>
        side + edge + ((x - x0) / (x1 - x0)) * (W - edge);
      const Y = (y: number) => ((y1 - y) / (y1 - y0)) * (H - foot);
      const kx = (W - edge) / (x1 - x0);
      const ky = (H - foot) / (y1 - y0);
      const { main, others } = paths();
      const line = (spots: Spot[]) =>
        `M${spots
          .filter((_, i) => i % 3 === 0 || i === spots.length - 1)
          .map(([x, y]) => `${px(X(x))} ${px(Y(y))}`)
          .join("L")}`;
      const at = along(v);
      const spot = place(v);
      const seen = [...main.slice(0, Math.floor(at) + 1), spot];
      const [bx, by] = [X(spot[0]), Y(spot[1])];
      const next = main[Math.min(main.length - 1, Math.floor(at) + 2)];
      const last = main[Math.max(0, Math.floor(at) - 2)];
      const heading =
        (Math.atan2(-(next[1] - last[1]) * ky, (next[0] - last[0]) * kx) *
          180) /
        Math.PI;
      const gap = phone ? 30 : 36;
      const half = phone ? 8.5 : 10.5;
      const mark = (x: number, y: number, size = half) => {
        const values: Values = { ...rest, x, y };
        const [a, b] = [fx(values) * kx, fy(values) * ky];
        const long = Math.hypot(a, b);
        if (!Number.isFinite(long) || long < 1e-9) return "";
        const [dx, dy] = [(a / long) * size, (-b / long) * size];
        return `M${px(X(x) - dx)} ${px(Y(y) - dy)}L${px(X(x) + dx)} ${px(Y(y) + dy)}`;
      };
      const across = Math.floor((W - edge) / gap);
      const down = Math.floor((H - foot) / gap);
      const marks: string[] = [];
      for (let i = 0; i < across; i++)
        for (let j = 0; j < down; j++)
          marks.push(
            mark(
              x0 + ((i + 0.5) / across) * (x1 - x0),
              y0 + ((j + 0.5) / down) * (y1 - y0),
            ),
          );
      const font = phone ? 11.5 : 12.5;
      const ray = spec.ray && Math.hypot(...spot) > 1e-6;
      const far = ray
        ? Math.max(
            ...[
              [x0, y0],
              [x0, y1],
              [x1, y0],
              [x1, y1],
            ].map(([x, y]) => Math.hypot(x, y)),
          ) / Math.hypot(...spot)
        : 0;
      const all = list(v);
      const [cw, ch] = phone
        ? [(360 - 8 * (all.length + 1)) / all.length, 74]
        : [side - 20, Math.min(98, (380 - 10 * (all.length + 1)) / all.length)];
      const tag = spec.flag;
      const [sx, sy] = [X(start[0]), Y(start[1])];
      return (
        <>
          <defs>
            <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#38BDF8" />
              <stop offset="1" stopColor="#0369A1" />
            </linearGradient>
            <clipPath id={`${id}-c`}>
              <rect x={side + edge} width={W - edge} height={H - foot} />
            </clipPath>
          </defs>
          <rect
            width={phone ? 360 : 640}
            height={phone ? 380 : 380}
            fill="#F8FAFC"
          />
          {/* Beach with the numbers of the map. */}
          <rect x={side} width={W} height={H} fill="#FDE9C3" />
          <rect
            x={side + edge}
            width={W - edge}
            height={H - foot}
            fill={`url(#${id}-w)`}
          />
          {steps([x0, x1], 6)
            .filter(([x]) => X(x) > side + edge + 8 && X(x) < side + W - 8)
            .map(([x, name]) => (
              <Words
                key={`x${name}`}
                x={X(x)}
                y={H - foot / 2 + 4}
                size={font}
                color="#78350F"
                halo={false}
              >
                {name.replace("-", "−")}
              </Words>
            ))}
          {steps([y0, y1], 5)
            .filter(([y]) => Y(y) > 9 && Y(y) < H - foot - 7)
            .map(([y, name]) => (
              <Words
                key={`y${name}`}
                x={side + edge / 2}
                y={Y(y) + 4}
                size={font}
                color="#78350F"
                halo={false}
              >
                {name.replace("-", "−")}
              </Words>
            ))}
          <g clipPath={`url(#${id}-c)`}>
            {x0 < 0 && x1 > 0 && (
              <path
                d={`M${px(X(0))} 0V${H}`}
                stroke="#fff"
                strokeWidth="1.3"
                opacity="0.55"
              />
            )}
            {y0 < 0 && y1 > 0 && (
              <path
                d={`M${side} ${px(Y(0))}h${W}`}
                stroke="#fff"
                strokeWidth="1.3"
                opacity="0.55"
              />
            )}
            <path
              d={marks.join("")}
              stroke="#E0F2FE"
              strokeWidth={phone ? 2 : 2.4}
              strokeLinecap="round"
              opacity="0.75"
            />
            {others.map((one, i) => (
              <path
                key={i}
                d={line(one)}
                fill="none"
                stroke="#fff"
                strokeWidth="1.8"
                strokeDasharray="2 6"
                strokeLinecap="round"
              />
            ))}
            {ray && (
              <>
                <path
                  d={`M${px(X(-spot[0] * far))} ${px(Y(-spot[1] * far))}L${px(X(spot[0] * far))} ${px(Y(spot[1] * far))}`}
                  stroke={RAY}
                  strokeWidth="2.4"
                  strokeDasharray="7 5"
                />
                <path
                  d={Array.from(
                    { length: 25 },
                    (_, i) =>
                      ((i - 12) * (phone ? 40 : 48)) /
                      Math.hypot(spot[0] * kx, spot[1] * ky),
                  )
                    .filter((k) => Math.abs(k) > 1e-6)
                    .map((k) => mark(spot[0] * k, spot[1] * k, half + 4))
                    .join("")}
                  stroke={RAY}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </>
            )}
            {spec.pole && (
              <path
                d={`M${px(X(spec.pole[0]))} ${px(Y(spec.pole[1]))}L${px(bx)} ${px(by)}`}
                stroke={RAY}
                strokeWidth="3"
                strokeDasharray="8 5"
              />
            )}
            <path
              d={line(main)}
              fill="none"
              stroke={PATH}
              strokeWidth="2.4"
              strokeDasharray="7 6"
              opacity="0.9"
            />
            <path
              d={line(seen)}
              fill="none"
              stroke={PATH}
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
          {spec.pole && (
            <Buoy
              at={[X(spec.pole[0]), Y(spec.pole[1])]}
              text={`(${spec.pole.map((n) => num(n)).join(", ")})`}
              size={font}
              box={[side + edge, side + W]}
            />
          )}
          <Boat at={[bx, by]} turn={heading} size={phone ? 0.82 : 1} />
          {tag && (
            <Buoy
              at={[sx, sy]}
              text={tag}
              size={font}
              box={[side + edge, side + W]}
              flag
            />
          )}
          {all.map(([name, value, kind], i) => {
            const [cx, cy] = phone
              ? [8 + i * (cw + 8), H + 8]
              : [10, 10 + i * (ch + 10)];
            const color =
              kind === "slope" ? "#0369A1" : kind === "same" ? GOOD : "#334155";
            const size = Math.min(
              phone ? 11.5 : 13,
              (cw - 12) / (name.length * 0.54),
            );
            const large = Math.min(
              phone ? 16 : 20,
              (cw - (kind === "slope" ? (phone ? 44 : 64) : 14)) /
                (value.length * 0.56),
            );
            const angle = Math.atan2(
              -fy({ ...rest, x: spot[0], y: spot[1] }) * ky,
              fx({ ...rest, x: spot[0], y: spot[1] }) * kx,
            );
            const dial = phone ? 11 : 17;
            const mid =
              kind === "slope" ? cx + cw / 2 + (phone ? 14 : 22) : cx + cw / 2;
            const base = cy + ch * (phone ? 0.74 : 0.7);
            return (
              <g key={name}>
                <rect
                  x={px(cx)}
                  y={px(cy)}
                  width={px(cw)}
                  height={px(ch)}
                  rx="10"
                  fill="#fff"
                  stroke={color}
                  strokeWidth={kind ? 2 : 1.3}
                />
                <text
                  x={px(cx + cw / 2)}
                  y={px(cy + ch * 0.32)}
                  textAnchor="middle"
                  fontSize={px(size)}
                  fontWeight="600"
                  fill="#475569"
                >
                  {name}
                </text>
                <text
                  x={px(mid)}
                  y={px(base)}
                  textAnchor="middle"
                  fontSize={px(large)}
                  fontWeight="800"
                  fill={color}
                >
                  {kind === "same" && i === all.length - 1 && spec.constant
                    ? `${value} ✓`
                    : value}
                </text>
                {kind === "slope" && Number.isFinite(angle) && (
                  <g
                    transform={`translate(${px(cx + (phone ? 18 : 32))} ${px(base - large * 0.34)})`}
                  >
                    <circle r={dial} fill="#E0F2FE" />
                    <path
                      d={`M${px(-Math.cos(angle) * dial * 0.8)} ${px(-Math.sin(angle) * dial * 0.8)}L${px(Math.cos(angle) * dial * 0.8)} ${px(Math.sin(angle) * dial * 0.8)}`}
                      stroke={color}
                      strokeWidth={phone ? 3 : 4}
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </>
      );
    },
    caption: () =>
      spec.note ??
      (spec.ray
        ? "Orange line: y/x is the same number everywhere on it. So all orange slopes are parallel."
        : "Every white mark is a slope from the equation. The boat always follows them: its path is a solution."),
  };
}

/** Boat with a child, seen from above. It points to the right. */
export const Boat = ({
  at: [x, y],
  turn,
  size = 1,
}: {
  at: Spot;
  turn: number;
  size?: number;
}) => (
  <g
    transform={`translate(${px(x)} ${px(y)}) rotate(${px(turn)}) scale(${size})`}
  >
    <path
      d="M-26 -5Q-44 -2 -58 -12M-26 5Q-44 2 -58 12"
      fill="none"
      stroke="#fff"
      strokeWidth="2.4"
      opacity="0.8"
    />
    <path
      d="M-24 -10Q8 -15 30 0Q8 15 -24 10Q-28 0 -24 -10Z"
      fill="#C0222E"
      stroke="#fff"
      strokeWidth="2.4"
    />
    <path d="M-18 -6Q6 -9 20 0Q6 9 -18 6Z" fill="#FDE9C3" />
    <path d="M-2 -20L4 20" stroke="#92400E" strokeWidth="3" />
    <ellipse cx="0" cy="-22" rx="4" ry="6" fill="#92400E" />
    <ellipse cx="4.6" cy="22" rx="4" ry="6" fill="#92400E" />
    <ellipse cx="-3" cy="0" rx="6" ry="9.5" fill="#15803D" />
    <circle cx="-1" r="6.4" fill="#3B2314" />
    <path d="M2 -5.6a6.4 6.4 0 0 1 0 11.2Z" fill="#E8B48A" />
  </g>
);
/** A buoy or a start flag with its name. */
const Buoy = ({
  at: [x, y],
  text,
  size,
  box: [from, to],
  flag,
}: {
  at: Spot;
  text: string;
  size: number;
  box: [number, number];
  flag?: boolean;
}) => {
  const wide = text.length * size * 0.56 + size * 1.1;
  const high = y > 66 ? y - 38 : y + 40;
  return (
    <g>
      <circle
        cx={px(x)}
        cy={px(y)}
        r="7"
        fill={flag ? GOOD : "#F97316"}
        stroke="#fff"
        strokeWidth="2.6"
      />
      <Pill
        at={[
          Math.min(to - wide / 2 - 4, Math.max(from + wide / 2 + 4, x)),
          high,
        ]}
        text={text}
        color={flag ? GOOD : "#C2410C"}
        size={size}
      />
    </g>
  );
};
