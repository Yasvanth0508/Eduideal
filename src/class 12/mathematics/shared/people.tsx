import React, { type ReactNode } from "react";
import { px } from "./frames";

/* Children, houses and small signs for the pictures of sets, relations and
   functions. Every part is drawn around its own middle. */

export type Spot = [x: number, y: number];
export const GOOD = "#15803D";
export const BAD = "#C0222E";
export const LINK = "#2563EB";
export const SECOND = "#7C3AED";
export const SHIRTS = [
  "#2563EB",
  "#C0222E",
  "#15803D",
  "#B45309",
  "#7C3AED",
  "#0E7490",
  "#BE185D",
  "#4D7C0F",
];
const SKINS = ["#E8B48A", "#D79A6B", "#C68656", "#F0C6A0"];
const HAIRS = ["#2B211C", "#1F2937", "#4A2C1D", "#3B2414"];

/** Head and shoulders of a child with a number on the shirt. */
export function Kid({
  at: [x, y],
  name,
  i = 0,
  size = 1,
  shirt = SHIRTS[i % SHIRTS.length],
  mood = "happy",
  lit,
}: {
  at: Spot;
  name: string;
  /** Chooses hair, skin and shirt. */
  i?: number;
  size?: number;
  shirt?: string;
  mood?: "happy" | "sad";
  /** Colour of the light around a child that is tested now. */
  lit?: string;
}) {
  const skin = SKINS[i % 4];
  const hair = HAIRS[(i * 3 + 1) % 4];
  const kind = i % 5;
  const letters = Math.min(15, 31 / (name.length * 0.62)) / size ** 0.5;
  return (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
      {lit && (
        <circle
          r="36"
          fill={lit}
          fillOpacity="0.2"
          stroke={lit}
          strokeWidth="2.5"
        />
      )}
      <ellipse cy="29" rx="21" ry="4" fill="#0F172A" opacity="0.18" />
      {kind === 1 && (
        <path d="M-15 -14Q-19 8 -13 12H13Q19 8 15 -14Z" fill={hair} />
      )}
      {kind === 3 && (
        <g fill={hair}>
          <circle cx="-15" cy="-4" r="5.5" />
          <circle cx="15" cy="-4" r="5.5" />
        </g>
      )}
      <path d="M-20 28Q-20 5 0 5Q20 5 20 28Z" fill={shirt} />
      <rect x="-4" y="-2" width="8" height="10" rx="3" fill={skin} />
      <circle cy="-11" r="13" fill={skin} />
      {kind === 4 ? (
        <path
          d="M-14 -12Q-15 -28 0 -29Q15 -28 14 -12Q8 -20 0 -20Q-8 -20 -14 -12ZM-3 -29a3.5 3.5 0 1 1 6 0Z"
          fill={shirt}
        />
      ) : kind === 2 ? (
        <g fill={hair}>
          <circle cx="-10" cy="-19" r="5.5" />
          <circle cx="-3" cy="-23" r="6" />
          <circle cx="5" cy="-23" r="6" />
          <circle cx="11" cy="-18" r="5" />
        </g>
      ) : (
        <path
          d="M-14 -11Q-16 -26 0 -26Q16 -26 14 -11Q9 -19 2 -19Q-7 -19 -14 -11Z"
          fill={hair}
        />
      )}
      <circle cx="-4.6" cy="-11" r="1.7" fill="#1E293B" />
      <circle cx="4.6" cy="-11" r="1.7" fill="#1E293B" />
      <path
        d={mood === "happy" ? "M-4.5 -6Q0 -1.5 4.5 -6" : "M-4 -3Q0 -7 4 -3"}
        fill="none"
        stroke="#8A3B2A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <text
        y={18 + letters * 0.36}
        textAnchor="middle"
        fontSize={px(letters)}
        fontWeight="800"
        fill="#fff"
      >
        {name}
      </text>
    </g>
  );
}

/** Small house with a number plate. */
export function House({
  at: [x, y],
  name,
  i = 0,
  size = 1,
  state,
}: {
  at: Spot;
  name: string;
  i?: number;
  size?: number;
  /** "full": somebody came. "empty": nobody came. "double": two came. */
  state?: "full" | "empty" | "double";
}) {
  const wall = ["#FEF3C7", "#DBEAFE", "#FCE7F3", "#DCFCE7"][i % 4];
  const roof = ["#B45309", "#1D4ED8", "#BE185D", "#15803D"][i % 4];
  const mark = state === "full" ? GOOD : state === "empty" ? "#64748B" : BAD;
  const letters = Math.min(15, 34 / (name.length * 0.62));
  return (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
      <ellipse cy="19" rx="27" ry="3.5" fill="#0F172A" opacity="0.16" />
      <rect
        x="-21"
        y="-7"
        width="42"
        height="26"
        fill={wall}
        stroke={state ? mark : "#94A3B8"}
        strokeWidth={state ? 2.4 : 1.2}
      />
      <path d="M-27 -6L0 -23L27 -6Z" fill={roof} />
      <text
        y={6 + letters * 0.36}
        textAnchor="middle"
        fontSize={px(letters)}
        fontWeight="800"
        fill="#111827"
      >
        {name}
      </text>
    </g>
  );
}

/** Tick or cross on a round sign. */
export function Mark({
  at: [x, y],
  ok,
  size = 1,
}: {
  at: Spot;
  ok: boolean;
  size?: number;
}) {
  return (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
      <circle r="10" fill={ok ? GOOD : BAD} stroke="#fff" strokeWidth="2" />
      <path
        d={
          ok
            ? "M-4.5 0.5L-1.2 4L5 -3.6"
            : "M-3.8 -3.8L3.8 3.8M3.8 -3.8L-3.8 3.8"
        }
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Row of tests on top of a picture. Test i runs from i to i + 1. */
export function Checks({
  names,
  results,
  now,
  wide,
}: {
  names: string[];
  results: (boolean | null)[];
  now: number;
  wide: number;
}) {
  const gap = 8;
  const each = (wide - 20 - gap * (names.length - 1)) / names.length;
  const font = wide > 400 ? 15 : names.length > 3 ? 11 : 12.5;
  return (
    <g>
      {names.map((name, i) => {
        const left = 10 + i * (each + gap);
        const done = now >= i + 1 - 1e-6;
        const live = !done && now > i;
        const ok = results[i];
        const tone = done ? (ok === false ? BAD : GOOD) : LINK;
        return (
          <g key={name} transform={`translate(${px(left)} 10)`}>
            <rect
              width={px(each)}
              height="38"
              rx="11"
              fill={done ? (ok === false ? "#FEF2F2" : "#F0FDF4") : "#fff"}
              stroke={done || live ? tone : "#CBD5E1"}
              strokeWidth={live ? 2.4 : 1.6}
            />
            {live && (
              <rect
                x="10"
                y="31"
                width={px((each - 20) * (now - i))}
                height="3"
                rx="1.5"
                fill={LINK}
              />
            )}
            <text
              x={px(each / 2 - (done ? 11 : 0))}
              y={19 + font * 0.36}
              textAnchor="middle"
              fontSize={font}
              fontWeight="700"
              fill={done ? tone : "#334155"}
            >
              {name}
            </text>
            {done && (
              <Mark
                at={[px(each / 2 + name.length * font * 0.29 + 3), 19]}
                ok={ok !== false}
                size={wide > 400 ? 0.9 : 0.78}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Arrow that grows from one place to another. It may bend to its left. */
export function Link({
  from,
  to,
  color = LINK,
  thick = 3,
  bend = 0,
  trim = 34,
  grow = 1,
  missing = false,
  quiet = 1,
}: {
  from: Spot;
  to: Spot;
  color?: string;
  thick?: number;
  /** Height of the bow. */
  bend?: number;
  /** Free room around both ends. */
  trim?: number | [start: number, end: number];
  /** From 0 to 1. */
  grow?: number;
  /** Dashed with a cross: this arrow should be there, but it is not. */
  missing?: boolean;
  quiet?: number;
}) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const far = Math.hypot(dx, dy) || 1;
  const mid: Spot = [
    (from[0] + to[0]) / 2 + (dy / far) * bend * 2,
    (from[1] + to[1]) / 2 - (dx / far) * bend * 2,
  ];
  const at = (t: number): Spot => [
    (1 - t) ** 2 * from[0] + 2 * t * (1 - t) * mid[0] + t * t * to[0],
    (1 - t) ** 2 * from[1] + 2 * t * (1 - t) * mid[1] + t * t * to[1],
  ];
  const [first, last] = typeof trim === "number" ? [trim, trim] : trim;
  const t0 = Math.min(0.45, first / (far + Math.abs(bend)));
  const t1 = Math.max(0.55, 1 - last / (far + Math.abs(bend)));
  const end = t0 + (t1 - t0) * Math.min(1, Math.max(0, grow));
  if (end - t0 < 0.02) return null;
  const spots = Array.from({ length: 19 }, (_, i) =>
    at(t0 + ((end - t0) * i) / 18),
  );
  const tip = spots[18];
  const back = at(Math.max(t0, end - 0.04));
  const turn = Math.hypot(tip[0] - back[0], tip[1] - back[1]) || 1;
  const [ux, uy] = [(tip[0] - back[0]) / turn, (tip[1] - back[1]) / turn];
  const head = thick * 2.2 + 4;
  const neck: Spot = [tip[0] - ux * head, tip[1] - uy * head];
  const line = [
    ...spots
      .slice(0, -1)
      .filter(([x, y]) => Math.hypot(x - tip[0], y - tip[1]) > head),
    neck,
  ];
  const place = at((t0 + t1) / 2);
  return (
    <g opacity={quiet}>
      <path
        d={`M${line.map(([x, y]) => `${px(x)} ${px(y)}`).join("L")}`}
        fill="none"
        stroke={color}
        strokeWidth={thick}
        strokeLinecap="round"
        strokeDasharray={missing ? `${thick * 2.2} ${thick * 2.4}` : undefined}
      />
      <path
        d={`M${px(tip[0])} ${px(tip[1])}L${px(neck[0] - uy * head * 0.5)} ${px(neck[1] + ux * head * 0.5)}L${px(neck[0] + uy * head * 0.5)} ${px(neck[1] - ux * head * 0.5)}Z`}
        fill={color}
      />
      {missing && grow > 0.6 && <Mark at={place} ok={false} />}
    </g>
  );
}

/** Arrow from a place to itself. `way` tells on which side it stands. */
export function Loop({
  at: [x, y],
  way: [wx, wy],
  color = LINK,
  thick = 3,
  size = 1,
  grow = 1,
  missing = false,
  quiet = 1,
}: {
  at: Spot;
  way: Spot;
  color?: string;
  thick?: number;
  size?: number;
  grow?: number;
  missing?: boolean;
  quiet?: number;
}) {
  if (grow < 0.04) return null;
  const far = Math.hypot(wx, wy) || 1;
  const [ux, uy] = [wx / far, wy / far];
  const r = 13 * size;
  const [cx, cy] = [x + ux * 37 * size, y + uy * 37 * size];
  const base = Math.atan2(-uy, -ux);
  const [from, to] = [base + 0.75, base + 0.75 + (2 * Math.PI - 1.5) * grow];
  const spot = (a: number): Spot => [
    cx + r * Math.cos(a),
    cy + r * Math.sin(a),
  ];
  const points = Array.from({ length: 25 }, (_, i) =>
    spot(from + ((to - from) * i) / 24),
  );
  const tip = points[24];
  const [tx, ty] = [-Math.sin(to), Math.cos(to)];
  const head = 3 + thick * 1.8;
  return (
    <g opacity={quiet}>
      <path
        d={`M${points.map(([a, b]) => `${px(a)} ${px(b)}`).join("L")}`}
        fill="none"
        stroke={color}
        strokeWidth={thick}
        strokeLinecap="round"
        strokeDasharray={missing ? "5 5" : undefined}
      />
      <path
        d={`M${px(tip[0] + tx * head)} ${px(tip[1] + ty * head)}L${px(tip[0] - ty * head * 0.6)} ${px(tip[1] + tx * head * 0.6)}L${px(tip[0] + ty * head * 0.6)} ${px(tip[1] - tx * head * 0.6)}Z`}
        fill={color}
      />
      {missing && grow > 0.6 && (
        <Mark at={[cx + ux * r, cy + uy * r]} ok={false} size={0.9} />
      )}
    </g>
  );
}

/** Sky, trees and a lawn. The lawn begins at `ground`. */
export function Lawn({
  id,
  wide,
  high,
  ground,
  trees = true,
  children,
}: {
  id: string;
  trees?: boolean;
  wide: number;
  high: number;
  ground: number;
  children?: ReactNode;
}) {
  const tree = (x: number, s: number) => (
    <g transform={`translate(${x} ${ground + 3}) scale(${s})`}>
      <rect x="-3" y="-20" width="6" height="21" fill="#8B5E34" />
      <circle cy="-32" r="17" fill="#4EA64B" />
      <circle cx="-11" cy="-24" r="11" fill="#5DB85A" />
      <circle cx="11" cy="-25" r="12" fill="#3F9142" />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-air`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE3FF" />
          <stop offset="1" stopColor="#F0F9FF" />
        </linearGradient>
        <linearGradient id={`${id}-lawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CDEEB8" />
          <stop offset="1" stopColor="#A5DA8C" />
        </linearGradient>
      </defs>
      <rect width={wide} height={high} fill={`url(#${id}-air)`} />
      <path
        d={`M0 ${ground - 8}Q${wide * 0.22} ${ground - 34} ${wide * 0.45} ${ground - 8}T${wide} ${ground - 14}V${ground + 8}H0Z`}
        fill="#BCE5AC"
      />
      {trees && tree(wide * 0.06, 0.8)}
      {trees && tree(wide * 0.94, 0.95)}
      <rect
        y={ground}
        width={wide}
        height={high - ground}
        fill={`url(#${id}-lawn)`}
      />
      {children}
    </g>
  );
}
