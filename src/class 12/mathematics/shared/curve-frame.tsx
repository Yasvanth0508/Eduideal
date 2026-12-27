"use client";

import React, { useId, useRef, useState } from "react";
import { num, Person, px } from "./frames";
import { Card } from "./cards";
import { steps, trace, Words } from "./graph-math";
import type { PlainProps } from "./plain-frame";
import { unicodeTex } from "./plain-text";

type Pair = [low: number, high: number];
type Fn = (x: number) => number;

export const GREEN = "#15803D";
export const RED = "#DC2626";
const BLUE = "#2563EB";
const INK = "#1E293B";
const FLAT = "#7C3AED";

export interface Turn {
  x: number;
  /** Written under the number line, for example "−2" or "π/4". */
  name: string;
  /** hole: the function has no value here. */
  kind?: "max" | "min" | "flat" | "hole";
  /** Text of the label. */
  tag?: string;
}
export interface Part {
  from: number;
  to: number;
  rises: boolean;
}
export interface CurveView {
  title: string;
  name: string;
  letter: string;
  f: Fn;
  d: Fn;
  x: Pair;
  y: Pair;
  /** The question looks only at this part. The rest is grey. */
  only: Pair;
  cut: boolean;
  ends?: [boolean, boolean];
  endNames: [string, string];
  turns: Turn[];
  parts: Part[];
  marks: [at: number, name: string][];
  step: number;
  write: (x: number) => string;
  /** Hides the walker, for a curve that is too steep. */
  calm?: boolean;
}

interface Size {
  width: number;
  height: number;
  plot: [left: number, top: number, width: number, height: number];
  font: number;
  walker: number;
  strip: number;
  cards: [
    formula: [number, number, number, number],
    slope: [number, number, number, number],
  ];
}
const SIZES: Record<"desktop" | "phone", Size> = {
  desktop: {
    width: 860,
    height: 480,
    plot: [60, 84, 784, 290],
    font: 15.5,
    walker: 0.36,
    strip: 428,
    cards: [
      [14, 12, 480, 56],
      [506, 12, 340, 56],
    ],
  },
  phone: {
    width: 360,
    height: 452,
    plot: [36, 116, 316, 232],
    font: 12.5,
    walker: 0.27,
    strip: 398,
    cards: [
      [6, 6, 348, 50],
      [6, 60, 348, 44],
    ],
  },
};

function Graph({
  view,
  size,
  v,
  onMove,
  full,
  className,
}: PlainProps & { view: CurveView; size: Size; className: string }) {
  const id = useId().replaceAll(":", "");
  const drawing = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState(false);
  const { width, height, font, walker, strip, cards } = size;
  const [left, top, wide, high] = size.plot;
  const { f, d, x: across, only, turns, parts, marks, ends } = view;
  const X = (x: number) =>
    px(left + ((x - across[0]) / (across[1] - across[0])) * wide);

  /* The labels of the highest and lowest points need room above and below. */
  const pill = font * 1.75;
  const over = 142 * walker + pill + 8;
  const under = pill + 24;
  let up = view.y;
  for (let i = 0; i < 8; i++) {
    const at = (y: number) => ((up[1] - y) / (up[1] - up[0])) * high;
    let [more, less] = [0, 0];
    for (const { x, kind, tag } of turns) {
      if (!tag) continue;
      const place = at(f(x));
      if (kind === "max") more = Math.max(more, over - place);
      if (kind === "min") less = Math.max(less, place + under - high);
    }
    if (more < 0.5 && less < 0.5) break;
    const unit = (up[1] - up[0]) / high;
    up = [up[0] - less * unit, up[1] + more * unit];
  }
  const Y = (y: number) => px(top + ((up[1] - y) / (up[1] - up[0])) * high);
  const floor = top + high;
  const zeroY = up[0] <= 0 && up[1] >= 0 ? Y(0) : null;
  const zeroX = across[0] <= 0 && across[1] >= 0 ? X(0) : null;
  const base = zeroY ?? floor;

  const y = f(v);
  const s = d(v);
  const fine = Number.isFinite(y);
  const smooth = Number.isFinite(s);
  const flat =
    !smooth ||
    Math.abs(s) < 0.02 * ((view.y[1] - view.y[0]) / (across[1] - across[0]));
  const tone = flat ? FLAT : s > 0 ? GREEN : RED;
  const at = X(v);
  const seen = fine && y <= up[1] && y >= up[0];
  // Tangent of a fixed length on the screen.
  const run = X(across[0] + 1) - X(across[0]);
  const rise = (Y(1) - Y(0)) * s;
  const far = Math.hypot(run, rise) || 1;
  const reach = wide * 0.085;
  const [tx, ty] = [(run / far) * reach, (rise / far) * reach];
  const slope = !fine
    ? "no value here"
    : !smooth
      ? "a corner: no slope here"
      : Math.abs(s) > 1e4
        ? "very steep"
        : flat
          ? "= 0: the curve is flat"
          : `= ${s > 0 ? "+" : ""}${num(s)}: the curve goes ${s > 0 ? "up" : "down"}`;

  const drag = (event: React.PointerEvent) => {
    const matrix = drawing.current?.getScreenCTM();
    if (!matrix) return;
    const mouse = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    const x = across[0] + ((mouse.x - left) / wide) * (across[1] - across[0]);
    const close = Math.min(only[1], Math.max(only[0], x));
    onMove(
      Math.min(
        only[1],
        only[0] + Math.round((close - only[0]) / view.step) * view.step,
      ),
    );
  };
  const near = (x: number, room: number) =>
    turns.some((t) => Math.abs(X(t.x) - X(x)) < room);

  return (
    <div
      className={`relative mx-auto [container-type:inline-size] ${className}`}
      style={{
        aspectRatio: `${width} / ${height}`,
        width: full
          ? `min(100cqw, calc((100cqh - 76px) * ${(width / height).toFixed(4)}))`
          : "100%",
      }}
    >
      <svg
        ref={drawing}
        viewBox={`0 0 ${width} ${height}`}
        className="block h-full w-full select-none"
        role="img"
        aria-label={view.title}
        fontFamily="inherit"
      >
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#DDF0FF" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <rect x={left} y={top} width={wide} height={high} />
          </clipPath>
        </defs>
        <rect width={width} height={height} fill="#F5F9FE" />
        <rect
          x={left}
          y={top}
          width={wide}
          height={high}
          rx="6"
          fill={`url(#${id}-sky)`}
          stroke="#D3E1EF"
        />
        <g stroke="#D6E6F4">
          {marks.map(([x]) => (
            <line key={x} x1={X(x)} x2={X(x)} y1={top} y2={floor} />
          ))}
          {steps(up, 5).map(([v0]) => (
            <line key={v0} x1={left} x2={left + wide} y1={Y(v0)} y2={Y(v0)} />
          ))}
        </g>
        <g clipPath={`url(#${id}-clip)`}>
          {parts.map(({ from, to, rises }) => (
            <path
              key={from}
              d={`${trace(f, [from + 1e-9, to - 1e-9], X, Y, up)}L${X(to)} ${base}L${X(from)} ${base}Z`}
              fill={rises ? "#22C55E" : "#F87171"}
              opacity="0.15"
            />
          ))}
        </g>
        {view.cut && (
          <g fill="#64748B" opacity="0.1">
            <rect x={left} y={top} width={X(only[0]) - left} height={high} />
            <rect
              x={X(only[1])}
              y={top}
              width={left + wide - X(only[1])}
              height={high}
            />
          </g>
        )}
        {/* Axes. Their numbers stand outside the graph. */}
        <g stroke={INK} strokeWidth="1.8">
          {zeroY !== null && (
            <line x1={left} x2={left + wide} y1={zeroY} y2={zeroY} />
          )}
          {zeroX !== null && <line x1={zeroX} x2={zeroX} y1={top} y2={floor} />}
        </g>
        {marks.map(([x, name]) =>
          near(x, font * 1.9) ||
          X(x) < left + 4 ||
          X(x) > left + wide - 4 ? null : (
            <Words
              key={x}
              x={X(x)}
              y={floor + font * 1.15}
              size={font * 0.86}
              weight={600}
              color="#475569"
              halo={false}
            >
              {name}
            </Words>
          ),
        )}
        {steps(up, 5).map(([v0, name]) =>
          Y(v0) < top + 5 || Y(v0) > floor - 3 ? null : (
            <Words
              key={v0}
              x={left - 7}
              y={Y(v0) + font * 0.3}
              size={font * 0.86}
              weight={600}
              color="#475569"
              anchor="end"
              halo={false}
            >
              {name}
            </Words>
          ),
        )}
        {/* Turning points, joined with the number line below */}
        {turns.map((t) => (
          <line
            key={t.x}
            x1={X(t.x)}
            x2={X(t.x)}
            y1={t.kind === "hole" ? top : Y(f(t.x))}
            y2={strip}
            stroke={t.kind === "hole" ? FLAT : "#64748B"}
            strokeWidth="1.6"
            strokeDasharray="5 5"
          />
        ))}
        <g clipPath={`url(#${id}-clip)`} fill="none" strokeLinecap="round">
          <path
            d={trace(f, across, X, Y, up, 400)}
            stroke="#94A3B8"
            strokeWidth="2.6"
            strokeDasharray={view.cut ? "2 8" : undefined}
          />
          {parts.map(({ from, to, rises }) => (
            <path
              key={from}
              d={trace(f, [from + 1e-9, to - 1e-9], X, Y, up)}
              stroke={rises ? GREEN : RED}
              strokeWidth={font > 14 ? 5 : 4}
            />
          ))}
        </g>
        {ends &&
          only.map((x, i) =>
            Number.isFinite(f(x)) ? (
              <circle
                key={x}
                cx={X(x)}
                cy={Y(f(x))}
                r="6"
                fill={ends[i] ? INK : "#fff"}
                stroke={INK}
                strokeWidth="2.6"
              />
            ) : null,
          )}
        {turns.map((t) =>
          t.kind === "flat" ? (
            <circle
              key={t.x}
              cx={X(t.x)}
              cy={Y(f(t.x))}
              r="5"
              fill={FLAT}
              stroke="#fff"
              strokeWidth="2"
            />
          ) : null,
        )}
        {/* The walker and the slope below his feet */}
        {seen && (
          <g>
            {smooth && (
              <line
                x1={px(at - tx)}
                y1={px(Y(y) - ty)}
                x2={px(at + tx)}
                y2={px(Y(y) + ty)}
                stroke={INK}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
            {!view.calm && (
              <Person
                x={at}
                y={Y(y)}
                size={walker}
                shirt="#F59E0B"
                left={s > 0 ? 50 : 20}
                right={s > 0 ? 50 : 20}
              />
            )}
            <circle
              cx={at}
              cy={Y(y)}
              r="7"
              fill={tone}
              stroke="#fff"
              strokeWidth="2.4"
            />
          </g>
        )}
        {fine && y > up[1] && (
          <g>
            <path
              d={`M${at} ${top + 6}l-8 13h16Z`}
              fill={GREEN}
              stroke="#fff"
            />
            <Words
              x={Math.max(
                left + font * 6,
                Math.min(left + wide - font * 6, at),
              )}
              y={top + font * 2.6}
              size={font * 0.9}
              color={GREEN}
            >
              far above the picture
            </Words>
          </g>
        )}
        {/* Highest and lowest points: label and vertical arrow */}
        {turns.map((t) => {
          if (!t.tag || (t.kind !== "max" && t.kind !== "min")) return null;
          const color = t.kind === "max" ? "#C0222E" : BLUE;
          const [cx, cy] = [X(t.x), Y(f(t.x))];
          const long = t.tag.length * font * 0.55 + font;
          const middle = Math.min(
            left + wide - long / 2 - 2,
            Math.max(left + long / 2 + 2, cx),
          );
          const s0 = t.kind === "max" ? -1 : 1;
          const inner = cy + s0 * (t.kind === "max" ? over - pill - 6 : 18);
          const tip = cy + s0 * 9;
          return (
            <g key={t.x}>
              <path
                d={`M${cx} ${px(inner)}V${px(tip + s0 * 8)}`}
                stroke={color}
                strokeWidth="1.6"
              />
              <path d={`M${cx} ${px(tip)}l-4.5 ${s0 * 9}h9Z`} fill={color} />
              <rect
                x={px(middle - long / 2)}
                y={px(s0 < 0 ? inner - pill : inner)}
                width={px(long)}
                height={px(pill)}
                rx={px(pill / 2)}
                fill={color}
              />
              <Words
                x={middle}
                y={(s0 < 0 ? inner - pill : inner) + pill / 2 + font * 0.34}
                size={font * 0.95}
                color="#fff"
                halo={false}
              >
                {t.tag}
              </Words>
              <circle
                cx={cx}
                cy={cy}
                r="6"
                fill={color}
                stroke="#fff"
                strokeWidth="2"
              />
            </g>
          );
        })}
        {/* Sign of the derivative */}
        {parts.map(({ from, to, rises }) => {
          const [a, b] = [X(from), X(to)];
          const room = b - a;
          const long = rises ? "f′ > 0, increasing" : "f′ < 0, decreasing";
          const words =
            room > long.length * font * 0.52
              ? long
              : room > font * 3.6
                ? long.slice(0, 6)
                : rises
                  ? "+"
                  : "−";
          return (
            <g key={from}>
              <line
                x1={a}
                x2={b}
                y1={strip}
                y2={strip}
                stroke={rises ? GREEN : RED}
                strokeWidth="6"
              />
              <Words
                x={(a + b) / 2}
                y={strip - font * 0.62}
                size={font * 0.92}
                color={rises ? GREEN : "#B91C1C"}
              >
                {words}
              </Words>
            </g>
          );
        })}
        {[
          ...turns.map(({ x, name, kind }) => ({
            x,
            name,
            open: kind === "hole",
          })),
          ...(ends ? only : [])
            .map((x, i) => ({
              x,
              name: view.endNames[i],
              open: !ends![i],
            }))
            .filter(({ x }) => !near(x, 14)),
        ].map(({ x, name, open }) => (
          <g key={x}>
            <circle
              cx={X(x)}
              cy={strip}
              r="5.5"
              fill={open ? "#fff" : INK}
              stroke={INK}
              strokeWidth="2.4"
            />
            <Words
              x={Math.min(width - 16, Math.max(16, X(x)))}
              y={strip + font * 2.05}
              size={font}
            >
              {name}
            </Words>
          </g>
        ))}
        <path
          d={`M${at} ${strip + 6}l-6 9h12Z`}
          fill="#F59E0B"
          stroke="#fff"
          strokeWidth="1.5"
        />
        {/* A finger or the mouse moves the walker. */}
        <rect
          x={left}
          y={top}
          width={wide}
          height={high}
          fill="transparent"
          className="cursor-ew-resize"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            setDragging(true);
            drag(event);
          }}
          onPointerMove={(event) => dragging && drag(event)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        />
      </svg>
      <Card
        place={cards[0]}
        frame={[width, height]}
        font={font}
        color="#1D4ED8"
        name="The function"
        tex={unicodeTex(view.name)}
      />
      <Card
        place={cards[1]}
        frame={[width, height]}
        font={font}
        color={tone}
        name={`Slope at ${view.letter} = ${view.write(v)}`}
        text={`f′ ${slope}`}
      />
    </div>
  );
}

/** Exact graph of a function with a walker on it, for computers and phones. */
export function curveFrame(view: CurveView, caption: (x: number) => string) {
  return function CurveFrame(props: PlainProps) {
    return (
      <div className={props.full ? "w-full" : "@container"}>
        <Graph
          {...props}
          view={view}
          size={SIZES.phone}
          className={props.full ? "sm:hidden" : "@min-[600px]:hidden"}
        />
        <Graph
          {...props}
          view={view}
          size={SIZES.desktop}
          className={props.full ? "max-sm:hidden" : "hidden @min-[600px]:block"}
        />
        <p className="border-t border-[#E5E5E5] bg-white px-4 py-3 text-center text-[15px] font-semibold leading-6 text-neutral-900">
          {caption(props.v)}
        </p>
      </div>
    );
  };
}
