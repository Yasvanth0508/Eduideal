import React from "react";
import { num, px } from "./frames";
import { GOOD, type Spot } from "./people";
import { Pill } from "../inverse-trigonometric-functions/2d-frames/fair";

/* A green map with squares of 1 unit, for fields, roads and drones. */

type Range = [low: number, high: number];
export interface Plan {
  /** Place of a point of the map in the picture. */
  to: (x: number, y: number) => Spot;
  /** Size of one unit. */
  s: number;
  x: Range;
  y: Range;
  box: [left: number, top: number, wide: number, high: number];
}
/** Puts a part of the plane into a box. One unit is equal in both directions. */
export function plan(
  x: Range,
  y: Range,
  [left, top, wide, high]: Plan["box"],
): Plan {
  const s = Math.min(wide / (x[1] - x[0]), high / (y[1] - y[0]));
  // The map fills the whole box.
  const moreX = (wide / s - (x[1] - x[0])) / 2;
  const moreY = (high / s - (y[1] - y[0])) / 2;
  const [x0, y1] = [x[0] - moreX, y[1] + moreY];
  return {
    to: (a, b) => [left + (a - x0) * s, top + (y1 - b) * s],
    s,
    x: [x0, x[1] + moreX],
    y: [y[0] - moreY, y1],
    box: [left, top, wide, high],
  };
}
const whole = ([low, high]: Range, step: number) => {
  const list: number[] = [];
  for (let i = Math.ceil(low / step - 1e-9); i * step <= high + 1e-9; i++)
    list.push(i * step);
  return list;
};
/** Lawn, squares and the two axes with their numbers. */
export function Ground({
  map: { to, s, x, y, box },
  step = 1,
  numbers = step,
  size = 12,
  tone = "#DDF3CF",
  lines: withAxes = true,
}: {
  map: Plan;
  /** Draw both axes. */
  lines?: boolean;
  step?: number;
  /** Distance of the numbers. 0: no numbers. */
  numbers?: number;
  size?: number;
  tone?: string;
}) {
  const [left, top, wide, high] = box;
  const [ox, oy] = to(0, 0);
  const inX = ox >= left && ox <= left + wide;
  const inY = oy >= top && oy <= top + high;
  const lines = [
    ...whole(x, step).map((a) => `M${px(to(a, 0)[0])} ${top}v${high}`),
    ...whole(y, step).map((b) => `M${left} ${px(to(0, b)[1])}h${wide}`),
  ].join("");
  const axes = `${inY ? `M${left} ${px(oy)}h${wide}` : ""}${inX ? `M${px(ox)} ${top}v${high}` : ""}`;
  const clear = 0.4 * size;
  return (
    <g>
      <rect x={left} y={top} width={wide} height={high} fill={tone} />
      <path d={lines} stroke="#fff" strokeWidth={s > 12 ? 1.6 : 1} />
      {withAxes && <path d={axes} stroke="#475569" strokeWidth="1.6" />}
      <g
        fontSize={size}
        fontWeight="600"
        fill="#475569"
        stroke={tone}
        strokeWidth="3"
        paintOrder="stroke"
      >
        {numbers > 0 &&
          inY &&
          whole(x, numbers).map((a) => {
            const at = to(a, 0)[0];
            if (
              Math.abs(a) < 1e-9 ||
              at < left + size ||
              at > left + wide - size
            )
              return null;
            return (
              <text
                key={a}
                x={px(at)}
                y={px(oy + size + 3)}
                textAnchor="middle"
              >
                {num(a)}
              </text>
            );
          })}
        {numbers > 0 &&
          inX &&
          whole(y, numbers).map((b) => {
            const at = to(0, b)[1];
            if (Math.abs(b) < 1e-9 || at < top + size || at > top + high - size)
              return null;
            return (
              <text key={b} x={px(ox - 6)} y={px(at + clear)} textAnchor="end">
                {num(b)}
              </text>
            );
          })}
      </g>
    </g>
  );
}

export type Side = "up" | "down" | "left" | "right";
/** Card with a straight thin arrow to a place. */
export function Card({
  at: [x, y],
  text,
  side,
  far = 30,
  near = 7,
  color = "#0F172A",
  size = 14,
  keep,
}: {
  at: Spot;
  text: string;
  side: Side;
  /** The card stays between these two places from left to right. */
  keep?: [number, number];
  /** Distance from the place to the card. */
  far?: number;
  /** Free room between the tip and the place. */
  near?: number;
  color?: string;
  size?: number;
}) {
  const [ux, uy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[
    side
  ];
  const flat = uy === 0;
  const half = (text.length * size * 0.56 + size * 1.1) / 2 + 3;
  const middle: Spot = [
    keep && !flat
      ? Math.min(keep[1] - half, Math.max(keep[0] + half, x))
      : x + ux * far,
    y + uy * (far + (flat ? 0 : size * 0.9)),
  ];
  const tip: Spot = [x + ux * near, y + uy * near];
  return (
    <g>
      <path
        d={`M${px(x + ux * far)} ${px(y + uy * far)}L${px(tip[0] + ux * 6)} ${px(tip[1] + uy * 6)}`}
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d={`M${px(tip[0])} ${px(tip[1])}L${px(tip[0] + ux * 8 - uy * 4)} ${px(tip[1] + uy * 8 + ux * 4)}L${px(tip[0] + ux * 8 + uy * 4)} ${px(tip[1] + uy * 8 - ux * 4)}Z`}
        fill={color}
      />
      <Pill
        at={middle}
        text={text}
        color={color}
        size={size}
        anchor={side === "left" ? "end" : side === "right" ? "start" : "middle"}
      />
    </g>
  );
}

export const polygon = (spots: Spot[]) =>
  `M${spots.map((p) => p.map(px).join(" ")).join("L")}Z`;
/** A field with rows of plants and a fence. `fence` grows from 0 to 1. */
export function Field({
  spots,
  id,
  fence = 1,
  tone = ["#FDE68A", "#EAB308"],
  edge = "#92400E",
}: {
  spots: Spot[];
  id: string;
  fence?: number;
  /** Colour of the ground and of the plants. */
  tone?: [string, string];
  edge?: string;
}) {
  const round = [...spots, spots[0]];
  const long = round
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - round[i][0], y - round[i][1]));
  const total = long.reduce((a, b) => a + b, 0);
  return (
    <g>
      <defs>
        <pattern
          id={`${id}-crop`}
          width="13"
          height="13"
          patternUnits="userSpaceOnUse"
        >
          <rect width="13" height="13" fill={tone[0]} />
          <path
            d="M3 11V6M3 8L0.8 5.5M3 8L5.2 5.5M9.5 5V0.8M9.5 3L7.6 0.8M9.5 3L11.4 0.8"
            stroke={tone[1]}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <path
        d={polygon(spots)}
        fill={`url(#${id}-crop)`}
        fillOpacity={px(0.25 + 0.7 * fence)}
      />
      <path
        d={polygon(spots)}
        fill="none"
        stroke={edge}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeDasharray={`${px(total * fence)} ${px(total + 9)}`}
      />
    </g>
  );
}
/** Small flag at a place. */
export const Flag = ({
  at: [x, y],
  color = GOOD,
  size = 1,
}: {
  at: Spot;
  color?: string;
  size?: number;
}) => (
  <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
    <ellipse rx="6" ry="2.4" fill="#0F172A" opacity="0.3" />
    <path d="M0 0V-30" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
    <path d="M1.5 -30L20 -23L1.5 -16Z" fill={color} />
  </g>
);
/** Round post at a point. */
export const Post = ({
  at: [x, y],
  color = "#0F172A",
  r = 5.5,
}: {
  at: Spot;
  color?: string;
  r?: number;
}) => (
  <circle
    cx={px(x)}
    cy={px(y)}
    r={r}
    fill={color}
    stroke="#fff"
    strokeWidth="2"
  />
);
