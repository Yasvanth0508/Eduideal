import React from "react";
import css from "./kit.module.css";

/* Parts that the drawings of all flash cards share. `on` moves a drawing from
   the question to its answer. */

export { css as motion };
export const GLASS = "rgb(255 255 255 / 0.2)";
export const EDGE = "rgb(255 255 255 / 0.92)";
export const DARK = "#1B1B24";

export type Props = { on: boolean };
/** Moves a part when the card opens. It waits until the cover has turned. */
export const move = (on: boolean, from: string, to: string, wait = 0.5) =>
  ({
    transform: on ? to : from,
    transition: `transform 1.1s cubic-bezier(.3,.7,.2,1) ${on ? wait : 0}s`,
  }) as const;
export const show = (on: boolean, wait = 0.9) =>
  ({
    opacity: on ? 1 : 0,
    transition: `opacity .5s ease ${on ? wait : 0}s`,
  }) as const;

export function Scene({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 360 300"
      className="block h-full w-full overflow-visible"
      role="img"
      aria-label={label}
      fontFamily="inherit"
    >
      {children}
    </svg>
  );
}
/** Short word on a pill. */
export function Tag({
  x,
  y,
  children,
  wide = 88,
  dark = false,
}: {
  x: number;
  y: number;
  children: string;
  wide?: number;
  dark?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-wide / 2}
        y={-17}
        width={wide}
        height={34}
        rx={17}
        fill={dark ? DARK : "#fff"}
      />
      <text
        y={7}
        textAnchor="middle"
        fontSize={19}
        fontWeight={800}
        fill={dark ? "#fff" : DARK}
      >
        {children}
      </text>
    </g>
  );
}
export function Flame({
  x,
  y,
  size = 1,
}: {
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        className={css.flame}
        d="M0 0C-20 0-24-17-14-29C-13-20-8-20-7-27C-5-40 4-46 5-54C16-42 25-27 21-13C18-4 10 0 0 0Z"
        fill="#FFB31A"
      />
      <path
        className={css.flame}
        d="M1 0C-9 0-11-9-5-16C-2-20 1-22 2-28C9-20 13-13 11-7C9-2 6 0 1 0Z"
        fill="#FFF0B8"
        style={{ animationDelay: "-.2s" }}
      />
    </g>
  );
}
/** Straight glass with a liquid of any level. */
export function Beaker({
  x,
  y,
  w,
  h,
  liquid,
  level,
  edge = EDGE,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  liquid: string;
  /** Height of the liquid. */
  level: number;
  /** Colour of the glass. A light card needs a dark one. */
  edge?: string;
  children?: React.ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={GLASS} />
      <path
        d={`M${x + 5} ${y + h - level}H${x + w - 5}V${y + h - 16}Q${x + w - 5} ${y + h - 5} ${x + w - 16} ${y + h - 5}H${x + 16}Q${x + 5} ${y + h - 5} ${x + 5} ${y + h - 16}Z`}
        fill={liquid}
      />
      {children}
      <path
        d={`M${x - 7} ${y}H${x}V${y + h - 16}Q${x} ${y + h} ${x + 16} ${y + h}H${x + w - 16}Q${x + w} ${y + h} ${x + w} ${y + h - 16}V${y}H${x + w + 7}`}
        fill="none"
        stroke={edge}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Ball with a sign or a symbol. */
export function Ball({
  x = 0,
  y = 0,
  r = 14,
  fill,
  ink = "#fff",
  children = "",
  style,
  className,
}: {
  x?: number;
  y?: number;
  r?: number;
  fill: string;
  ink?: string;
  children?: string;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <g style={style}>
      <g className={className}>
        <circle cx={x} cy={y} r={r} fill={fill} />
        {children && (
          <text
            x={x}
            y={y + r * 0.36}
            textAnchor="middle"
            fontSize={r * (children.length > 2 ? 0.82 : 1)}
            fontWeight={800}
            fill={ink}
          >
            {children}
          </text>
        )}
      </g>
    </g>
  );
}
/** Plain words inside a drawing. */
export function Word({
  x,
  y,
  size = 19,
  fill = "#fff",
  style,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  style?: React.CSSProperties;
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight={800}
      fill={fill}
      style={style}
    >
      {children}
    </text>
  );
}
/** Arrow made of one line. */
export function Arrow({
  from,
  to,
  color = "#fff",
  size = 6,
}: {
  from: [number, number];
  to: [number, number];
  color?: string;
  size?: number;
}) {
  const turn = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (side: number) =>
    `${(to[0] - Math.cos(turn + side) * size * 2.4).toFixed(1)} ${(to[1] - Math.sin(turn + side) * size * 2.4).toFixed(1)}`;
  return (
    <path
      d={`M${from.join(" ")}L${to.join(" ")}M${wing(0.6)}L${to.join(" ")}L${wing(-0.6)}`}
      fill="none"
      stroke={color}
      strokeWidth={size}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
/** Wire. Electrons walk along it while `on`. */
export function Wire({
  d,
  on,
  color = "#fff",
  dot = "#FFD23F",
}: {
  d: string;
  on: boolean;
  color?: string;
  dot?: string;
}) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g style={show(on, 0.5)}>
        <path
          d={d}
          fill="none"
          stroke={dot}
          strokeWidth={12}
          strokeLinejoin="round"
          className={css.flow}
        />
      </g>
    </>
  );
}
/** Light bulb. `light` is how bright it gets, from 0 to 1. */
export function Bulb({
  x,
  y,
  on,
  light = 1,
  size = 1,
}: {
  x: number;
  y: number;
  on: boolean;
  light?: number;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g style={show(on, 0.8)}>
        <g opacity={light}>
          <circle
            cy={-26}
            r={50}
            fill="#FFE27A"
            opacity={0.45}
            className={css.glow}
          />
          <circle cy={-26} r={37} fill="#FFE27A" opacity={0.6} />
        </g>
      </g>
      <path
        d="M-12 0C-12-10-25-15-25-30A25 25 0 0 1 25-30C25-15 12-10 12 0Z"
        fill="#F3F4F8"
      />
      <path
        d="M-12 0C-12-10-25-15-25-30A25 25 0 0 1 25-30C25-15 12-10 12 0Z"
        fill="#FFC21F"
        style={{
          opacity: on ? light : 0,
          transition: `opacity .5s ease ${on ? 0.8 : 0}s`,
        }}
      />
      <path
        d="M-7 0V-18L0-26L7-18V0"
        fill="none"
        stroke="#1B1B24"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d="M-11 4H11M-9 11H9"
        stroke="#9AA1B2"
        strokeWidth={6}
        strokeLinecap="round"
      />
    </g>
  );
}
/** Round meter with a needle. The angles are in degrees from the middle. */
export function Meter({
  x,
  y,
  on,
  from,
  to,
  text = "V",
}: {
  x: number;
  y: number;
  on: boolean;
  from: number;
  to: number;
  text?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={36} fill="#fff" />
      <path
        d="M-24 2A24 24 0 0 1 24 2"
        fill="none"
        stroke="#C9CEDA"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <g style={move(on, `rotate(${from}deg)`, `rotate(${to}deg)`, 0.7)}>
        <path
          d="M0 4V-23"
          stroke="#E0262F"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>
      <circle cy={3} r={6} fill="#1B1B24" />
      <text
        y={26}
        textAnchor="middle"
        fontSize={16}
        fontWeight={800}
        fill="#1B1B24"
      >
        {text}
      </text>
    </g>
  );
}
/** Line that draws itself when the card opens. */
export const draw = (on: boolean, length: number, wait: number) =>
  ({
    strokeDasharray: length,
    strokeDashoffset: on ? 0 : length,
    transition: `stroke-dashoffset 1.1s ease ${on ? wait : 0}s`,
  }) as const;
