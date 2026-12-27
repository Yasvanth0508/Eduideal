"use client";

import React, { useId, useRef, useState, type ReactNode } from "react";
import { Card } from "./cards";
import { px, type Story } from "./frames";
import { scale, steps, Words } from "./graph-math";
import type { PlainProps } from "./plain-frame";

type Pair = [low: number, high: number];
type Mark = [at: number, name: string, red?: boolean];
/** What a drawing gets: places, sizes and small helpers. */
export interface Pen {
  X: (x: number) => number;
  Y: (y: number) => number;
  font: number;
  thick: number;
  plot: { left: number; top: number; right: number; floor: number };
  /** Label with a vertical or horizontal arrow to a place of the graph. */
  pin: (spot: {
    x: number;
    y: number;
    text: string;
    color: string;
    /** Side of the place where the label stands. */
    side: "up" | "down" | "right" | "left";
    /** Moves the label along the edge: −1 to the left, 1 to the right. */
    lean?: number;
    far?: number;
  }) => ReactNode;
}
export interface ChartCard {
  color: string;
  name: string;
  tex?: string;
  text?: string;
}
export interface ChartSpec {
  title: string;
  x: Pair;
  y: Pair;
  /** Numbers on the axes. Red ones belong to the question. */
  xMarks?: Mark[] | ((v: number) => Mark[]);
  yMarks?: Mark[];
  /** One unit has the same length on both axes. */
  round?: boolean;
  draw: (v: number, pen: Pen) => ReactNode;
  cards: (v: number) => ChartCard[];
  caption: (v: number) => string;
  control: Story["control"];
  readouts: Story["readouts"];
  /** Value of the slider for a place in the graph, for pulling with a finger. */
  grab?: (x: number, y: number) => number;
}

const SIZES = {
  desktop: { width: 860, height: 470, plot: [62, 84, 780, 352], font: 15.5 },
  phone: { width: 360, height: 430, plot: [38, 66, 312, 334], font: 12.5 },
} as const;

function Chart({
  spec,
  device,
  v,
  onMove,
  full,
  className,
}: PlainProps & {
  spec: ChartSpec;
  device: keyof typeof SIZES;
  className: string;
}) {
  const id = useId().replaceAll(":", "");
  const drawing = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState(false);
  const { width, height, font } = SIZES[device];
  const cards = spec.cards(v);
  const small = device === "phone";
  // On a phone the third card gets a line of its own.
  const lines = small ? Math.ceil(cards.length / 2) : 1;
  const tall = height + (lines - 1) * 54;
  const [left0, top0, wide0, high] = SIZES[device].plot;
  // Long names on the upright axis need more room.
  const names = (spec.yMarks ?? []).map(([, name]) => name.length);
  const left = Math.max(left0, Math.max(0, ...names) * font * 0.62 + 12);
  const wide = wide0 - (left - left0);
  const top = top0 + (lines - 1) * 54;
  let { x, y } = spec;
  if (spec.round) {
    const unit = Math.min(wide / (x[1] - x[0]), high / (y[1] - y[0]));
    const grow = ([a, b]: Pair, long: number): Pair => {
      const more = (long / unit - (b - a)) / 2;
      return [a - more, b + more];
    };
    [x, y] = [grow(x, wide), grow(y, high)];
  }
  const { X, Y } = scale(x, y, [left, top, wide, high]);
  const floor = top + high;
  const xMarks: Mark[] =
    (typeof spec.xMarks === "function" ? spec.xMarks(v) : spec.xMarks) ??
    steps(x, small ? 5 : 8);
  const yMarks: Mark[] = spec.yMarks ?? steps(y, 6);
  const pen: Pen = {
    X,
    Y,
    font,
    thick: small ? 4 : 5,
    plot: { left, top, right: left + wide, floor },
    pin: ({ x: px0, y: py0, text, color, side, lean = 0, far = 30 }) => {
      const long = text.length * font * 0.53 + font * 1.2;
      const deep = font * 1.75;
      const upright = side === "up" || side === "down";
      const s = side === "up" || side === "left" ? -1 : 1;
      const [cx, cy] = [X(px0), Y(py0)];
      let mx = upright
        ? cx + (lean * (long - font * 1.6)) / 2
        : cx + s * (far + long / 2);
      mx = Math.min(
        left + wide - long / 2 - 2,
        Math.max(left + long / 2 + 2, mx),
      );
      const my = upright
        ? Math.min(
            floor - deep / 2 - 2,
            Math.max(top + deep / 2 + 2, cy + s * (far + deep / 2)),
          )
        : cy;
      const [ex, ey] = upright ? [cx, cy + s * 7] : [cx + s * 7, cy];
      const start = upright ? my - (s * deep) / 2 : mx - (s * long) / 2;
      return (
        <g key={text + side}>
          {upright ? (
            <>
              <path
                d={`M${px(ex)} ${px(start)}V${px(ey + s * 7)}`}
                stroke="#0F172A"
                strokeWidth="1.4"
              />
              <path d={`M${px(ex)} ${px(ey)}l-4 ${s * 9}h8Z`} fill="#0F172A" />
            </>
          ) : (
            <>
              <path
                d={`M${px(start)} ${px(ey)}H${px(ex + s * 7)}`}
                stroke="#0F172A"
                strokeWidth="1.4"
              />
              <path d={`M${px(ex)} ${px(ey)}l${s * 9} -4v8Z`} fill="#0F172A" />
            </>
          )}
          <rect
            x={px(mx - long / 2)}
            y={px(my - deep / 2)}
            width={px(long)}
            height={px(deep)}
            rx={px(deep / 2)}
            fill="#fff"
            stroke={color}
            strokeWidth="1.6"
          />
          <Words
            x={mx}
            y={my + font * 0.35}
            size={font * 0.95}
            color={color}
            halo={false}
          >
            {text}
          </Words>
        </g>
      );
    },
  };
  const pull = (event: React.PointerEvent) => {
    const matrix = drawing.current?.getScreenCTM();
    if (!matrix || !spec.grab) return;
    const mouse = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    const { min, max, step } = spec.control;
    const goal = spec.grab(
      x[0] + ((mouse.x - left) / wide) * (x[1] - x[0]),
      y[1] - ((mouse.y - top) / high) * (y[1] - y[0]),
    );
    onMove(
      Math.min(
        max,
        Math.max(min, min + Math.round((goal - min) / step) * step),
      ),
    );
  };
  const gap = small ? 6 : 12;
  const cardPlaces = cards.map((_, i): [number, number, number, number] => {
    if (!small) {
      const each = (width - 28 - gap * (cards.length - 1)) / cards.length;
      return [14 + i * (each + gap), 12, each, 58];
    }
    const alone = cards.length % 2 === 1 && i === cards.length - 1;
    const each = alone ? width - 12 : (width - 12 - gap) / 2;
    return [
      6 + (alone ? 0 : (i % 2) * (each + gap)),
      6 + Math.floor(i / 2) * 54,
      each,
      48,
    ];
  });
  return (
    <div
      className={`relative mx-auto [container-type:inline-size] ${className}`}
      style={{
        aspectRatio: `${width} / ${tall}`,
        width: full
          ? `min(100cqw, calc((100cqh - 76px) * ${(width / tall).toFixed(4)}))`
          : "100%",
      }}
    >
      <svg
        ref={drawing}
        viewBox={`0 0 ${width} ${tall}`}
        className="block h-full w-full select-none"
        role="img"
        aria-label={spec.title}
        fontFamily="inherit"
      >
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EAF4FF" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <rect x={left} y={top} width={wide} height={high} />
          </clipPath>
        </defs>
        <rect width={width} height={tall} fill="#F5F9FE" />
        <rect
          x={left}
          y={top}
          width={wide}
          height={high}
          rx="6"
          fill={`url(#${id}-sky)`}
          stroke="#D3E1EF"
        />
        <g stroke="#DCE8F3">
          {xMarks.map(([at]) => (
            <line key={at} x1={X(at)} x2={X(at)} y1={top} y2={floor} />
          ))}
          {yMarks.map(([at]) => (
            <line key={at} x1={left} x2={left + wide} y1={Y(at)} y2={Y(at)} />
          ))}
        </g>
        <g stroke="#1E293B" strokeWidth="1.8">
          {y[0] <= 0 && y[1] >= 0 && (
            <line x1={left} x2={left + wide} y1={Y(0)} y2={Y(0)} />
          )}
          {x[0] <= 0 && x[1] >= 0 && (
            <line x1={X(0)} x2={X(0)} y1={top} y2={floor} />
          )}
        </g>
        {xMarks.map(([at, name, red]) => (
          <Words
            key={at}
            x={X(at)}
            y={floor + font * 1.25}
            size={red ? font : font * 0.86}
            weight={red ? 800 : 600}
            color={red ? "#C0222E" : "#475569"}
            halo={false}
          >
            {name}
          </Words>
        ))}
        {yMarks.map(([at, name, red]) => (
          <Words
            key={at}
            x={left - 7}
            y={Y(at) + font * 0.3}
            size={red ? font : font * 0.86}
            weight={red ? 800 : 600}
            color={red ? "#C0222E" : "#475569"}
            anchor="end"
            halo={false}
          >
            {name}
          </Words>
        ))}
        <g clipPath={`url(#${id}-clip)`}>{spec.draw(v, pen)}</g>
        {spec.grab && (
          <rect
            x={left}
            y={top}
            width={wide}
            height={high}
            fill="transparent"
            className="cursor-grab active:cursor-grabbing"
            style={{ touchAction: "pan-y" }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
              pull(event);
            }}
            onPointerMove={(event) => dragging && pull(event)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          />
        )}
      </svg>
      {cards.map((card, i) => (
        <Card
          key={card.name + i}
          place={cardPlaces[i]}
          frame={[width, tall]}
          font={font}
          {...card}
        />
      ))}
    </div>
  );
}

/** A graph with cards above it and numbers outside, for every screen. */
export function chartStory(spec: ChartSpec): Story {
  return {
    title: spec.title,
    control: spec.control,
    readouts: spec.readouts,
    plain: function ChartFrame(props: PlainProps) {
      return (
        <div className={props.full ? "w-full" : "@container"}>
          <Chart
            {...props}
            spec={spec}
            device="phone"
            className={props.full ? "sm:hidden" : "@min-[600px]:hidden"}
          />
          <Chart
            {...props}
            spec={spec}
            device="desktop"
            className={
              props.full ? "max-sm:hidden" : "hidden @min-[600px]:block"
            }
          />
          <p className="border-t border-[#E5E5E5] bg-white px-4 py-3 text-center text-[15px] font-semibold leading-6 text-neutral-900">
            {spec.caption(props.v)}
          </p>
        </div>
      );
    },
  };
}
