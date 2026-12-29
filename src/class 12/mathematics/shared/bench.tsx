import React, { type ReactNode } from "react";
import { px } from "./frames";
import { useLook } from "./device";
import { MiniGraph, Panel, Words } from "./graph";

/** What a phone shows of a bench: drawing, graph and working in one column. */
export const BENCH = {
  view: [0, 0, 384, 722] as [number, number, number, number],
};

/** Drawing on the left, graph and live working on the right. */
export function Bench({
  id,
  tint,
  graph,
  lines,
  children,
}: {
  id: string;
  tint: [top: string, bottom: string];
  graph: Omit<React.ComponentProps<typeof MiniGraph>, "box">;
  /** Up to four lines with the numbers of this moment. */
  lines: string[];
  children: ReactNode;
}) {
  const { phone } = useLook();
  const high = lines.length * 24 + 40;
  const [left, wide] = phone ? [10, 364] : [392, 238];
  const top = phone ? 714 - high : 370 - high;
  const graphTop = phone ? 390 : 10;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tint[0]} />
          <stop offset="1" stopColor={tint[1]} />
        </linearGradient>
        <clipPath id={`${id}-art`}>
          <rect width="384" height="380" />
        </clipPath>
      </defs>
      <rect width="640" height="730" fill="#F5F9FE" />
      <rect width="384" height="380" fill={`url(#${id}-back)`} />
      <g clipPath={`url(#${id}-art)`}>{children}</g>
      <MiniGraph {...graph} box={[left, graphTop, wide, top - graphTop - 10]} />
      <Panel box={[left, top, wide, high]} color="#C0222E" />
      <Words
        x={left + wide / 2}
        y={top + 22}
        size={13}
        color="#C0222E"
        halo={false}
      >
        Right now
      </Words>
      {lines.map((line, i) => (
        <Words
          key={i}
          x={left + wide / 2}
          y={top + 44 + i * 24}
          size={Math.min(15.5, (wide - 16) / (line.length * 0.52))}
          halo={false}
        >
          {line}
        </Words>
      ))}
    </>
  );
}

/** Length arrow with a name. It works in any direction. */
export function Measure({
  from,
  to,
  children,
  color = "#C0222E",
  away = 16,
  size = 16,
}: {
  from: [number, number];
  to: [number, number];
  children: string;
  color?: string;
  /** Distance of the name from the line. */
  away?: number;
  size?: number;
}) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const far = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / far, dy / far];
  const tip = Math.min(9, far * 0.35);
  const head = ([x, y]: [number, number], s: 1 | -1) =>
    `M${px(x + s * ux * tip - uy * tip * 0.55)} ${px(y + s * uy * tip + ux * tip * 0.55)}L${px(x)} ${px(y)}L${px(x + s * ux * tip + uy * tip * 0.55)} ${px(y + s * uy * tip - ux * tip * 0.55)}`;
  const upright = Math.abs(uy) > 0.7;
  // A name that stands on the line gets its own gap.
  const room = Math.abs(away) < 4 ? children.length * size * 0.3 + 5 : 0;
  const gap = far > 2 * room + 16 ? room : 0;
  const [mx, my] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  const line = gap
    ? `M${px(from[0])} ${px(from[1])}L${px(mx - ux * gap)} ${px(my - uy * gap)}M${px(mx + ux * gap)} ${px(my + uy * gap)}L${px(to[0])} ${px(to[1])}`
    : `M${px(from[0])} ${px(from[1])}L${px(to[0])} ${px(to[1])}`;
  return (
    <g>
      <path
        d={`${line}${head(from, 1)}${head(to, -1)}`}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Words
        x={(from[0] + to[0]) / 2 - uy * away}
        y={(from[1] + to[1]) / 2 + ux * away + 5}
        size={size}
        color={color}
        anchor={upright ? (-uy * away > 0 ? "start" : "end") : "middle"}
      >
        {children}
      </Words>
    </g>
  );
}

/** Shaded round solid that stands on (cx, base). */
export function Can({
  cx,
  base,
  r,
  h,
  fill = "#F87171",
  edge = "#991B1B",
  top = "#FECACA",
  id,
  opacity = 1,
  tilt = 0.26,
  back = false,
}: {
  cx: number;
  base: number;
  r: number;
  h: number;
  fill?: string;
  edge?: string;
  top?: string;
  id: string;
  opacity?: number;
  tilt?: number;
  /** Shows the hidden edge at the back. */
  back?: boolean;
}) {
  const [R, H, e] = [px(r), px(h), px(r * tilt)];
  return (
    <g transform={`translate(${px(cx)} ${px(base)})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${id}-side`}>
          <stop offset="0" stopColor={edge} stopOpacity="0.75" />
          <stop offset="0.25" stopColor={fill} />
          <stop offset="0.45" stopColor={top} />
          <stop offset="0.7" stopColor={fill} />
          <stop offset="1" stopColor={edge} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path
        d={`M${-R} ${-H}V0A${R} ${e} 0 0 0 ${R} 0V${-H}Z`}
        fill={`url(#${id}-side)`}
        stroke={edge}
        strokeWidth="2"
      />
      {back && (
        <path
          d={`M${-R} 0A${R} ${e} 0 0 1 ${R} 0`}
          fill="none"
          stroke={edge}
          strokeWidth="1.6"
          strokeDasharray="5 5"
        />
      )}
      <ellipse cy={-H} rx={R} ry={e} fill={top} stroke={edge} strokeWidth="2" />
    </g>
  );
}

/** Shaded cone that stands on (cx, base). */
export function Cone({
  cx,
  base,
  r,
  h,
  fill = "#FBBF24",
  edge = "#92400E",
  light = "#FEF3C7",
  id,
  opacity = 1,
  tilt = 0.26,
}: {
  cx: number;
  base: number;
  r: number;
  h: number;
  fill?: string;
  edge?: string;
  light?: string;
  id: string;
  opacity?: number;
  tilt?: number;
}) {
  const [R, H, e] = [px(r), px(h), px(r * tilt)];
  return (
    <g transform={`translate(${px(cx)} ${px(base)})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${id}-side`}>
          <stop offset="0" stopColor={edge} stopOpacity="0.7" />
          <stop offset="0.3" stopColor={fill} />
          <stop offset="0.48" stopColor={light} />
          <stop offset="0.72" stopColor={fill} />
          <stop offset="1" stopColor={edge} stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <path
        d={`M${-R} 0A${R} ${e} 0 0 0 ${R} 0L0 ${-H}Z`}
        fill={`url(#${id}-side)`}
        stroke={edge}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d={`M${-R} 0A${R} ${e} 0 0 1 ${R} 0`}
        fill="none"
        stroke={edge}
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
    </g>
  );
}
