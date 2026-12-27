"use client";

import React, { useId } from "react";
import { Pill } from "../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "./device";
import { px, type Story } from "./frames";
import {
  Card,
  Field,
  Flag,
  Ground,
  plan,
  polygon,
  Post,
  type Side,
} from "./map";
import { GOOD, Kid, type Spot } from "./people";

/* A board for vectors. A question tells what stands on the board for every
   slider value: arrows, fields, children … The board draws it on a map or in
   a room with three axes, and puts the numbers on cards beside it. */

export type P = readonly number[];
export const TONE = {
  a: "#1D4ED8",
  b: "#C2410C",
  c: "#7C3AED",
  sum: "#C0222E",
  dark: "#0F172A",
  i: "#C0222E",
  j: "#15803D",
  k: "#1D4ED8",
} as const;
type Tag = [text: string, side: Side, at?: number, far?: number];
export type Item =
  | {
      kind: "arrow";
      from: P;
      to: P;
      color: string;
      tag?: Tag;
      thick?: number;
      dash?: boolean;
      quiet?: number;
      /** Line without a head. */
      plain?: boolean;
    }
  | {
      kind: "area";
      points: P[];
      color: string;
      quiet?: number;
      edge?: string;
      dash?: boolean;
    }
  | { kind: "crop"; points: P[] }
  /** Angle in a flat picture, in degrees. */
  | {
      kind: "angle";
      at: P;
      from: number;
      to: number;
      name?: string;
      color: string;
      r?: number;
    }
  | { kind: "right"; at: P; a: P; b: P; color?: string }
  | { kind: "kid"; at: P; i: number; size?: number; sad?: boolean }
  | { kind: "flag"; at: P; tag?: Tag; color?: string }
  | { kind: "post"; at: P; tag?: Tag; color?: string; r?: number }
  | { kind: "circle"; at: P; r: number; color: string }
  | { kind: "drone"; at: P }
  | { kind: "cart"; at: P }
  | { kind: "text"; at: P; text: string; color: string; move?: Spot };
export interface Fact {
  name: string;
  value: string;
  color?: string;
  /** The value that we look for. */
  ok?: boolean;
}
export interface BoardSpec {
  title: string;
  control: Omit<Story["control"], "id" | "step"> & { step?: number };
  /** Flat map, or a room with three axes that shows all points of `fit`. */
  view:
    | {
        x: [number, number];
        y: [number, number];
        step?: number;
        numbers?: number;
      }
    | { fit: P[]; turn?: number | ((v: number) => number); axes?: P };
  ground?: string;
  items: (v: number) => Item[];
  cards: (v: number) => Fact[];
  caption: (v: number) => string;
  /** Pairs that must be equal, for the test. */
  tests?: NonNullable<Story["facts"]>["pairs"];
  readouts?: Story["readouts"];
  seconds?: number;
  /** A child that watches from the corner. */
  kid?: number;
}

/** Camera of the room: x comes to the front, y goes right, z goes up. */
function camera(
  points: P[],
  box: [number, number, number, number],
  turn: number,
) {
  const a = (turn * Math.PI) / 180;
  const b = 0.36;
  const flat = ([x, y, z = 0]: P): Spot => [
    -Math.sin(a) * x + Math.cos(a) * y,
    Math.sin(b) * (Math.cos(a) * x + Math.sin(a) * y) - Math.cos(b) * z,
  ];
  const spots = points.map(flat);
  const [xs, ys] = [spots.map((s) => s[0]), spots.map((s) => s[1])];
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  const [y0, y1] = [Math.min(...ys), Math.max(...ys)];
  const [left, top, wide, high] = box;
  const s = Math.min(wide / (x1 - x0 || 1), high / (y1 - y0 || 1));
  return (p: P): Spot => {
    const [x, y] = flat(p);
    return [
      left + wide / 2 + (x - (x0 + x1) / 2) * s,
      top + high / 2 + (y - (y0 + y1) / 2) * s,
    ];
  };
}
const mix = (a: Spot, b: Spot, t: number): Spot => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

const Arrow = ({
  from,
  to,
  color,
  thick = 5,
  dash,
  quiet = 1,
  plain,
}: {
  from: Spot;
  to: Spot;
  color: string;
  thick?: number;
  dash?: boolean;
  quiet?: number;
  plain?: boolean;
}) => {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const long = Math.hypot(dx, dy);
  if (long < 1.5) return null;
  const [ux, uy] = [dx / long, dy / long];
  const head = plain ? 0 : Math.min(long * 0.6, thick * 1.6 + 6);
  const half = head * 0.52;
  const [ex, ey] = [to[0] - ux * head * 0.8, to[1] - uy * head * 0.8];
  const [bx, by] = [to[0] - ux * head, to[1] - uy * head];
  return (
    <g opacity={quiet}>
      <path
        d={`M${px(from[0])} ${px(from[1])}L${px(plain ? to[0] : ex)} ${px(plain ? to[1] : ey)}`}
        stroke={color}
        strokeWidth={thick}
        strokeDasharray={dash ? "7 6" : undefined}
        strokeLinecap={dash ? "butt" : "round"}
      />
      {!plain && (
        <path
          d={`M${px(to[0])} ${px(to[1])}L${px(bx - uy * half)} ${px(by + ux * half)}L${px(bx + uy * half)} ${px(by - ux * half)}Z`}
          fill={color}
        />
      )}
    </g>
  );
};
const Drone = ({ at: [x, y], size }: { at: Spot; size: number }) => (
  <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
    <path d="M-20 -7L20 7M-20 7L20 -7" stroke="#334155" strokeWidth="3.4" />
    {[
      [-20, -8],
      [20, -8],
      [-20, 6],
      [20, 6],
    ].map(([a, b]) => (
      <ellipse
        key={`${a}${b}`}
        cx={a}
        cy={b - 3}
        rx="11"
        ry="3.4"
        fill="#93C5FD"
        stroke="#1D4ED8"
        strokeWidth="1.2"
        opacity="0.9"
      />
    ))}
    <rect
      x="-9"
      y="-6"
      width="18"
      height="11"
      rx="5"
      fill="#C0222E"
      stroke="#fff"
      strokeWidth="1.6"
    />
    <circle cy="1" r="2.6" fill="#fff" />
  </g>
);
const Cart = ({ at: [x, y], size }: { at: Spot; size: number }) => (
  <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
    <path
      d="M-52 -34H-4L-9 -10H-47Z"
      fill="#F59E0B"
      stroke="#92400E"
      strokeWidth="2.4"
    />
    <path
      d="M-45 -34v-13h13v13M-29 -34v-19h14v19"
      fill="#FDE68A"
      stroke="#92400E"
      strokeWidth="2"
    />
    {[-40, -15].map((a) => (
      <g key={a}>
        <circle cx={a} cy="-6" r="7" fill="#334155" />
        <circle cx={a} cy="-6" r="2.6" fill="#fff" />
      </g>
    ))}
  </g>
);

export function board(spec: BoardSpec): Story {
  const { view, items, cards, tests } = spec;
  const { control } = spec;
  /** On a phone four cards stand in two rows. */
  const perRow = (n: number) => (n > 3 ? 2 : n);
  const count = cards(control.initial).length;
  const phoneHigh = 296 + 66 * Math.ceil(count / perRow(count)) + 10;
  return {
    title: spec.title,
    control: {
      id: "v",
      step: (control.max - control.min) / 200,
      ...control,
    },
    readouts:
      spec.readouts ??
      ((v) =>
        cards(v)
          .slice(0, 3)
          .map(({ name, value }) => [name, value])),
    phone: { view: [0, 0, 360, phoneHigh] },
    seconds: spec.seconds,
    facts: tests && { range: [control.min, control.max], pairs: tests },
    caption: spec.caption,
    scene: function Board({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const side = phone ? 0 : 184;
      const [W, H] = phone ? [360, 296] : [640 - side, 380];
      const flat = "x" in view;
      const map = flat ? plan(view.x, view.y, [side, 0, W, H]) : undefined;
      const room = flat
        ? undefined
        : camera(
            view.fit,
            [side + 44, phone ? 34 : 42, W - 88, H - (phone ? 66 : 82)],
            typeof view.turn === "function" ? view.turn(v) : (view.turn ?? 32),
          );
      const to = (p: P): Spot => (map ? map.to(p[0], p[1]) : room!(p));
      const font = phone ? 12.5 : 14;
      const keep: [number, number] = [side + 4, side + W - 4];
      const list = items(v);
      /** A card that would leave the picture goes to the other side. */
      const free = ([x, y]: Spot, [text, side_, , away = 30]: Tag): Side => {
        const far = away * (phone ? 0.8 : 1);
        const wide = text.length * font * 0.56 + font * 1.1 + far;
        const high = far + font * 1.9;
        if (side_ === "left") return x - wide < side + 2 ? "right" : "left";
        if (side_ === "right")
          return x + wide > side + W - 2 ? "left" : "right";
        if (side_ === "up") return y - high < 0 ? "down" : "up";
        return y + high > H ? "up" : "down";
      };
      const tag = (
        at: Spot,
        one: Tag | undefined,
        color: string,
        key: string,
      ) =>
        one && (
          <Card
            key={key}
            at={at}
            text={one[0]}
            side={free(at, one)}
            far={(one[3] ?? 30) * (phone ? 0.8 : 1)}
            color={color}
            size={font}
            keep={keep}
          />
        );
      const all = cards(v);
      const row = perRow(all.length);
      const [cw, ch] = phone
        ? [(360 - 8 * (row + 1)) / row, 58]
        : [side - 18, Math.min(92, (380 - 10 * (all.length + 1)) / all.length)];
      const axes = !flat ? view.axes : undefined;
      return (
        <>
          <rect
            width={phone ? 360 : 640}
            height={phone ? phoneHigh : 380}
            fill="#F8FAFC"
          />
          <defs>
            <clipPath id={`${id}-c`}>
              <rect x={side} width={W} height={H} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id}-c)`}>
            {map && flat ? (
              <Ground
                map={map}
                step={view.step ?? 1}
                numbers={view.numbers ?? view.step ?? 1}
                size={phone ? 11 : 12}
                tone={spec.ground}
                lines={view.numbers !== 0}
              />
            ) : (
              <Room id={id} box={[side, 0, W, H]} />
            )}
            {axes &&
              (["x", "y", "z"] as const).map((name, i) => {
                const far = [0, 0, 0];
                far[i] = axes[i];
                if (!axes[i]) return null;
                const [from, tip] = [to([0, 0, 0]), to(far)];
                const long =
                  Math.hypot(tip[0] - from[0], tip[1] - from[1]) || 1;
                const shift = 13;
                return (
                  <g key={name}>
                    <Arrow from={from} to={tip} color="#64748B" thick={2} />
                    <text
                      x={px(tip[0] + ((tip[0] - from[0]) / long) * shift)}
                      y={px(tip[1] + ((tip[1] - from[1]) / long) * shift + 5)}
                      textAnchor="middle"
                      fontSize={font + 1}
                      fontWeight="800"
                      fill="#475569"
                    >
                      {name}
                    </text>
                  </g>
                );
              })}
            {list.map((item, i) => {
              const key = `${item.kind}${i}`;
              switch (item.kind) {
                case "arrow":
                  return (
                    <Arrow
                      key={key}
                      from={to(item.from)}
                      to={to(item.to)}
                      color={item.color}
                      thick={(item.thick ?? 5) * (phone ? 0.85 : 1)}
                      dash={item.dash}
                      quiet={item.quiet}
                      plain={item.plain}
                    />
                  );
                case "area":
                  return (
                    <path
                      key={key}
                      d={polygon(item.points.map(to))}
                      fill={item.color}
                      fillOpacity={item.quiet ?? 0.3}
                      stroke={item.edge ?? item.color}
                      strokeWidth="2"
                      strokeDasharray={item.dash ? "6 5" : undefined}
                      strokeLinejoin="round"
                    />
                  );
                case "crop":
                  return (
                    <Field
                      key={key}
                      spots={item.points.map(to)}
                      id={`${id}${i}`}
                    />
                  );
                case "angle": {
                  const [x, y] = to(item.at);
                  const r = (item.r ?? 42) * (phone ? 0.8 : 1);
                  const [p, q] = [item.from, item.to].map(
                    (d) => (d * Math.PI) / 180,
                  );
                  if (Math.abs(q - p) < 0.01) return null;
                  const mid = (p + q) / 2;
                  const edge = (w: number) =>
                    `${px(x + Math.cos(w) * r)} ${px(y - Math.sin(w) * r)}`;
                  const far = r + font * 1.7;
                  return (
                    <g key={key}>
                      <path
                        d={`M${px(x)} ${px(y)}L${edge(p)}A${r} ${r} 0 ${Math.abs(q - p) > Math.PI ? 1 : 0} ${q > p ? 0 : 1} ${edge(q)}Z`}
                        fill={item.color}
                        fillOpacity="0.3"
                        stroke={item.color}
                        strokeWidth="2"
                      />
                      {item.name && (
                        <Pill
                          at={[
                            x + Math.cos(mid) * far,
                            y - Math.sin(mid) * far,
                          ]}
                          text={item.name}
                          color={item.color}
                          size={font - 1}
                        />
                      )}
                    </g>
                  );
                }
                case "right": {
                  const o = to(item.at);
                  const leg = (p: P): Spot => {
                    const tip = to(item.at.map((n, k) => n + (p[k] ?? 0)));
                    const long = Math.hypot(tip[0] - o[0], tip[1] - o[1]) || 1;
                    const t = Math.min(1, 15 / long);
                    return [(tip[0] - o[0]) * t, (tip[1] - o[1]) * t];
                  };
                  const [a, b] = [leg(item.a), leg(item.b)];
                  return (
                    <path
                      key={key}
                      d={`M${px(o[0] + a[0])} ${px(o[1] + a[1])}l${px(b[0])} ${px(b[1])}L${px(o[0] + b[0])} ${px(o[1] + b[1])}`}
                      fill="none"
                      stroke={item.color ?? GOOD}
                      strokeWidth="2.8"
                    />
                  );
                }
                case "kid": {
                  const [x, y] = to(item.at);
                  const size = (item.size ?? 0.8) * (phone ? 0.85 : 1);
                  return (
                    <Kid
                      key={key}
                      at={[x, y - 29 * size]}
                      name=""
                      i={item.i}
                      size={size}
                      mood={item.sad ? "sad" : "happy"}
                    />
                  );
                }
                case "flag":
                  return (
                    <Flag
                      key={key}
                      at={to(item.at)}
                      color={item.color}
                      size={phone ? 0.85 : 1}
                    />
                  );
                case "post":
                  return (
                    <Post
                      key={key}
                      at={to(item.at)}
                      color={item.color}
                      r={item.r}
                    />
                  );
                case "circle": {
                  const [x, y] = to(item.at);
                  return (
                    <circle
                      key={key}
                      cx={px(x)}
                      cy={px(y)}
                      r={px(item.r * (map?.s ?? 1))}
                      fill="none"
                      stroke={item.color}
                      strokeWidth="2.2"
                      strokeDasharray="6 5"
                    />
                  );
                }
                case "drone":
                  return (
                    <Drone key={key} at={to(item.at)} size={phone ? 0.85 : 1} />
                  );
                case "cart":
                  return (
                    <Cart key={key} at={to(item.at)} size={phone ? 0.8 : 1} />
                  );
                case "text": {
                  const [x, y] = to(item.at);
                  const [a, b] = item.move ?? [0, 0];
                  return (
                    <Pill
                      key={key}
                      at={[x + a, y + b]}
                      text={item.text}
                      color={item.color}
                      size={font}
                    />
                  );
                }
              }
            })}
          </g>
          {spec.kid !== undefined && (
            <Kid
              at={[side + (phone ? 20 : 27), H - (phone ? 21 : 28)]}
              name=""
              i={spec.kid}
              size={phone ? 0.66 : 0.88}
            />
          )}
          {/* Names are drawn last, so that nothing hides them. */}
          {list.map((item, i) => {
            const key = `t${i}`;
            if (item.kind === "arrow" && item.tag)
              return tag(
                mix(to(item.from), to(item.to), item.tag[2] ?? 0.5),
                item.tag,
                item.color,
                key,
              );
            if (item.kind === "flag" || item.kind === "post")
              return tag(
                to(item.at),
                item.tag,
                item.color ?? (item.kind === "flag" ? GOOD : TONE.dark),
                key,
              );
            return null;
          })}
          {all.map(({ name, value, color = "#334155", ok }, i) => {
            const [cx, cy] = phone
              ? [
                  8 + (i % row) * (cw + 8),
                  H + 8 + Math.floor(i / row) * (ch + 8),
                ]
              : [9, 10 + i * (ch + 10)];
            const tone = ok ? GOOD : color;
            const text = ok ? `${value} ✓` : value;
            return (
              <g key={i}>
                <rect
                  x={px(cx)}
                  y={px(cy)}
                  width={px(cw)}
                  height={px(ch)}
                  rx="10"
                  fill={ok ? "#ECFDF5" : "#fff"}
                  stroke={tone}
                  strokeWidth="2"
                />
                <text
                  x={px(cx + cw / 2)}
                  y={px(cy + ch * 0.34)}
                  textAnchor="middle"
                  fontSize={px(
                    Math.min(
                      phone ? 11.5 : 13.5,
                      (cw - 10) / (name.length * 0.55),
                    ),
                  )}
                  fontWeight="600"
                  fill="#475569"
                >
                  {name}
                </text>
                <text
                  x={px(cx + cw / 2)}
                  y={px(cy + ch * 0.76)}
                  textAnchor="middle"
                  fontSize={px(
                    Math.min(phone ? 16 : 20, (cw - 12) / (text.length * 0.58)),
                  )}
                  fontWeight="800"
                  fill={tone}
                >
                  {text}
                </text>
              </g>
            );
          })}
        </>
      );
    },
  };
}
/** Light room behind the three axes. */
const Room = ({
  id,
  box: [left, top, wide, high],
}: {
  id: string;
  box: [number, number, number, number];
}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-r`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#DBEAFE" />
        <stop offset="0.72" stopColor="#F0F9FF" />
        <stop offset="1" stopColor="#E2E8F0" />
      </linearGradient>
    </defs>
    <rect x={left} y={top} width={wide} height={high} fill={`url(#${id}-r)`} />
  </g>
);
