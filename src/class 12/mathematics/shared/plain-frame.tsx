"use client";

import React, { useRef, useState } from "react";
import { typeset } from "./callouts";
import { px } from "./frames";
import { Words } from "./graph";
import { add, camera, dot, type Vec } from "./space";

/* A calm picture of lines in space. The eye stands where no line hides another.
   Every line has a card, and a horizontal or vertical arrow leads to it. */

type Flat = [x: number, y: number];

export interface PlainLine {
  id: string;
  from: Vec;
  to: Vec;
  color: string;
  /** A line goes on at both ends. An arrow has one tip. */
  kind: "line" | "arrow";
  name: string;
  tex: string;
  /** What it is, in a few easy words. */
  about: string;
}
export interface PlainPoint {
  name: string;
  at: Vec;
  color: string;
  text: string;
}
/** Place of a card, and the arrow that leaves it. */
interface Card {
  left: number;
  top: number;
  width: number;
  /** Side where the arrow starts, and its place along the picture. */
  arrow: ["right" | "left" | "down" | "up", number];
  /** Smaller formula, if it is long. */
  tex?: number;
}
export interface PlainLayout {
  width: number;
  height: number;
  /** Place of the origin and size of one unit. */
  origin: Flat;
  unit: number;
  /** Size of the formulas in the cards. */
  font: number;
  cards: Record<string, Card>;
}
export interface PlainSpec {
  title: string;
  eye: Vec;
  axes: number;
  lines: (v: number) => PlainLine[];
  /** The fixed point. */
  start: PlainPoint;
  /** The point that the student moves. */
  mover: (v: number) => PlainPoint;
  range: [number, number];
  /** One sentence that tells what happens now. */
  caption: (v: number) => string;
  /** Picture for a computer and picture for a phone. */
  desktop: PlainLayout;
  phone: PlainLayout;
}
export interface PlainProps {
  v: number;
  onMove: (v: number) => void;
  /** Fills the screen. */
  full: boolean;
}

const CARD = 74;

export function plainFrame(spec: PlainSpec) {
  const [right, up] = camera(spec.eye);

  function Picture({
    layout,
    v,
    onMove,
    full,
    className,
  }: PlainProps & { layout: PlainLayout; className: string }) {
    const { width, height, origin, unit, font, cards } = layout;
    const [hover, setHover] = useState<string | null>(null);
    const [pinned, setPinned] = useState<string | null>(null);
    const hot = hover ?? pinned;
    const [dragging, setDragging] = useState(false);
    const drawing = useRef<SVGSVGElement>(null);
    const P = (p: Vec): Flat => [
      origin[0] + dot(p, right) * unit,
      origin[1] - dot(p, up) * unit,
    ];
    const lines = spec.lines(v);
    const mover = spec.mover(v);
    const pointAt = P(mover.at);
    const startAt = P(spec.start.at);
    /** Text size in units of the picture. */
    const size = (n: number) => `${((n / width) * 100).toFixed(3)}cqw`;
    const fade = (id: string) => (hot && hot !== id ? 0.16 : 1);

    const drag = (event: React.PointerEvent) => {
      const svg = drawing.current;
      const matrix = svg?.getScreenCTM();
      if (!svg || !matrix) return;
      const mouse = new DOMPoint(event.clientX, event.clientY).matrixTransform(
        matrix.inverse(),
      );
      const [low, high] = spec.range;
      const [a, b] = [P(spec.mover(low).at), P(spec.mover(high).at)];
      const way: Flat = [b[0] - a[0], b[1] - a[1]];
      const share =
        ((mouse.x - a[0]) * way[0] + (mouse.y - a[1]) * way[1]) /
        (way[0] ** 2 + way[1] ** 2);
      const to = low + (high - low) * Math.min(1, Math.max(0, share));
      onMove(Math.round(to * 10) / 10);
    };

    const stroke = (
      [x0, y0]: Flat,
      [x1, y1]: Flat,
      color: string,
      thick: number,
      both: boolean,
    ) => {
      const far = Math.hypot(x1 - x0, y1 - y0) || 1;
      const [ux, uy] = [(x1 - x0) / far, (y1 - y0) / far];
      const head = thick * 3.4;
      const wide = thick * 1.65;
      const tip = (x: number, y: number, s: 1 | -1) =>
        `M${px(x)} ${px(y)}L${px(x - s * ux * head - uy * wide)} ${px(y - s * uy * head + ux * wide)}L${px(x - s * ux * head + uy * wide)} ${px(y - s * uy * head - ux * wide)}Z`;
      const cut = head * 0.8;
      return (
        <>
          <line
            x1={px(x0 + (both ? ux * cut : 0))}
            y1={px(y0 + (both ? uy * cut : 0))}
            x2={px(x1 - ux * cut)}
            y2={px(y1 - uy * cut)}
            stroke={color}
            strokeWidth={thick}
          />
          <path d={tip(x1, y1, 1)} fill={color} />
          {both && <path d={tip(x0, y0, -1)} fill={color} />}
        </>
      );
    };

    /** Straight arrow from the card to its line: horizontal or vertical. */
    const leader = (
      { left, top, width: wide, arrow }: Card,
      line: PlainLine,
    ) => {
      const [side, place] = arrow;
      const [[x0, y0], [x1, y1]] = [P(line.from), P(line.to)];
      const flat = side === "left" || side === "right";
      const t = flat ? (place - y0) / (y1 - y0) : (place - x0) / (x1 - x0);
      const goal: Flat = flat
        ? [x0 + (x1 - x0) * t, place]
        : [place, y0 + (y1 - y0) * t];
      const from: Flat =
        side === "right"
          ? [left + wide, place]
          : side === "left"
            ? [left, place]
            : [place, side === "down" ? top + CARD : top];
      const [ux, uy] = {
        right: [1, 0],
        left: [-1, 0],
        down: [0, 1],
        up: [0, -1],
      }[side];
      const [x, y] = [goal[0] - ux * 5, goal[1] - uy * 5];
      return (
        <g key={line.id} opacity={fade(line.id)} stroke="#0F172A">
          <line
            x1={px(from[0])}
            y1={px(from[1])}
            x2={px(x - ux * 8)}
            y2={px(y - uy * 8)}
            strokeWidth="1.4"
          />
          <path
            d={`M${px(x)} ${px(y)}L${px(x - ux * 10 - uy * 4)} ${px(y - uy * 10 + ux * 4)}L${px(x - ux * 10 + uy * 4)} ${px(y - uy * 10 - ux * 4)}Z`}
            fill="#0F172A"
            strokeWidth="0.4"
          />
        </g>
      );
    };

    // Names of the points stand left of the line. They never touch each other.
    const tagHeight = font * 1.75;
    const low = Math.abs(pointAt[1] - startAt[1]) < tagHeight + 6;
    const below = pointAt[1] >= startAt[1];
    const tagAt = low
      ? startAt[1] + (below ? 1 : -1) * (tagHeight + 6)
      : pointAt[1];
    const tag = (
      { name, text, color }: PlainPoint,
      [x, y]: Flat,
      strong: boolean,
    ) => {
      const wide = (name.length + text.length + 1) * font * 0.5 + font * 1.3;
      return (
        <g transform={`translate(${px(Math.max(3, x - 20 - wide))} ${px(y)})`}>
          <rect
            y={px(-tagHeight / 2)}
            width={px(wide)}
            height={px(tagHeight)}
            rx={px(tagHeight / 2)}
            fill={strong ? color : "#fff"}
            stroke={color}
            strokeWidth="1.6"
          />
          <text
            x={px(wide / 2)}
            y={px(font * 0.35)}
            textAnchor="middle"
            fontSize={font}
            fontWeight="700"
            fill={strong ? "#fff" : color}
          >
            {name} {text}
          </text>
        </g>
      );
    };
    const zero: Vec = [0, 0, 0];
    const axes: [Vec, string, string][] = [
      [[1, 0, 0], "x", "#DC2626"],
      [[0, 1, 0], "y", "#16A34A"],
      [[0, 0, 1], "z", "#2563EB"],
    ];

    return (
      <div
        className={`relative mx-auto [container-type:inline-size] ${className}`}
        style={{
          aspectRatio: `${width} / ${height}`,
          width: full
            ? // The sentence below the picture needs some room too.
              `min(100cqw, calc((100cqh - 76px) * ${(width / height).toFixed(4)}))`
            : "100%",
        }}
      >
        <svg
          ref={drawing}
          viewBox={`0 0 ${width} ${height}`}
          className="block h-full w-full select-none"
          role="img"
          aria-label={spec.title}
          fontFamily="inherit"
        >
          <rect width={width} height={height} fill="#F5F9FE" />
          {axes.map(([d, letter, color]) => {
            const end = P(add(zero, d, spec.axes));
            const far = Math.hypot(end[0] - origin[0], end[1] - origin[1]) || 1;
            return (
              <g key={letter} opacity={hot ? 0.3 : 0.75}>
                {stroke(origin, end, color, 2, false)}
                <Words
                  x={end[0] + ((end[0] - origin[0]) / far) * 13}
                  y={end[1] + ((end[1] - origin[1]) / far) * 13 + 5}
                  size={font}
                  color={color}
                >
                  {letter}
                </Words>
              </g>
            );
          })}
          {lines.map((line) => (
            <g key={line.id} opacity={fade(line.id)}>
              {stroke(
                P(line.from),
                P(line.to),
                line.color,
                4.5,
                line.kind === "line",
              )}
            </g>
          ))}
          {lines.map((line) => leader(cards[line.id], line))}
          <circle cx={origin[0]} cy={origin[1]} r="5" fill="#0F172A" />
          <Words
            x={origin[0] + 10}
            y={origin[1] - 7}
            size={font}
            color="#0F172A"
            anchor="start"
          >
            O
          </Words>
          <circle
            cx={px(startAt[0])}
            cy={px(startAt[1])}
            r="7.5"
            fill={spec.start.color}
            stroke="#fff"
            strokeWidth="2"
          />
          {tag(spec.start, startAt, false)}
          {tag(mover, [pointAt[0], tagAt], true)}
          {/* The point can be moved with the finger or the mouse. */}
          <g
            className="cursor-grab active:cursor-grabbing"
            style={{ touchAction: "none" }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
            }}
            onPointerMove={(event) => dragging && drag(event)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            <circle
              cx={px(pointAt[0])}
              cy={px(pointAt[1])}
              r="26"
              fill="transparent"
            />
            <circle
              cx={px(pointAt[0])}
              cy={px(pointAt[1])}
              r="14"
              fill={mover.color}
              opacity="0.22"
            />
            <circle
              cx={px(pointAt[0])}
              cy={px(pointAt[1])}
              r="8.5"
              fill={mover.color}
              stroke="#fff"
              strokeWidth="2.2"
            />
          </g>
        </svg>
        {lines.map(({ id, name, tex, about, color }) => {
          const { left, top, width: wide, tex: small } = cards[id];
          return (
            <button
              key={id}
              type="button"
              aria-pressed={pinned === id}
              onClick={() => setPinned(pinned === id ? null : id)}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && setHover(id)
              }
              onPointerLeave={(event) =>
                event.pointerType === "mouse" && setHover(null)
              }
              className="absolute flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white text-center leading-tight text-slate-900"
              style={{
                left: `${(left / width) * 100}%`,
                top: `${(top / height) * 100}%`,
                width: `${(wide / width) * 100}%`,
                height: `${(CARD / height) * 100}%`,
                borderRadius: size(9),
                boxShadow: `inset 0 ${size(4.5)} 0 ${color}, inset 0 0 0 1px ${hot === id ? color : "#CBD5E1"}`,
                paddingTop: size(4),
              }}
            >
              <span
                className="font-bold"
                style={{ fontSize: size(font * 0.92), color }}
              >
                {name}
              </span>
              <span
                className="whitespace-nowrap [&_.katex]:!text-[1em]"
                style={{ fontSize: size(small ?? font * 1.12) }}
                dangerouslySetInnerHTML={{ __html: typeset(tex) }}
              />
              <span
                className="text-slate-600"
                style={{ fontSize: size(font * 0.8) }}
              >
                {about}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return function PlainFrame(props: PlainProps) {
    return (
      <div className={props.full ? "w-full" : "@container"}>
        <Picture
          {...props}
          layout={spec.phone}
          className={props.full ? "sm:hidden" : "@min-[600px]:hidden"}
        />
        <Picture
          {...props}
          layout={spec.desktop}
          className={props.full ? "max-sm:hidden" : "hidden @min-[600px]:block"}
        />
        <p className="border-t border-[#E5E5E5] bg-white px-4 py-3 text-center text-[15px] font-semibold leading-6 text-neutral-900">
          {spec.caption(props.v)}
        </p>
      </div>
    );
  };
}
