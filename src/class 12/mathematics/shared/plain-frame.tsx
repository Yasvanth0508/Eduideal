"use client";

import React, { useId, useRef, useState } from "react";
import { px, type Story } from "./frames";
import { Words } from "./graph-math";
import {
  arcPath,
  cardHeight,
  DEVICES,
  labelsOf,
  leaderOf,
  placeTags,
  project,
  tagText,
  hit,
  type Box,
  type Device,
  type Flat,
  type PlainGrid,
  type PlainLayout,
  type PlainScene,
} from "./plain-math";
import { texWidth, typeset } from "./plain-text";
import { add, dot, type Vec } from "./space";

/* A calm picture of lines in space. The eye stands where no line hides another.
   Every line has a card, and a horizontal or vertical arrow leads to it. */

export interface PlainSpec {
  title: string;
  /** Length of the axes. Without it only small axes stand in a corner. */
  axes?: number;
  /** A flat drawing has no axes at all. */
  flat?: boolean;
  /** A graph with numbers on its axes. It is never turned. */
  grid?: PlainGrid;
  scene: (v: number) => PlainScene;
  /** The point that the student can move, for each value of the slider. */
  grab?: (v: number) => Vec;
  /** One sentence that tells what happens now. */
  caption: (v: number) => string;
  /** Something below the picture, for example a table. */
  aside?: (v: number) => React.ReactNode;
  control: Story["control"];
  readouts: Story["readouts"];
}
export type PlainLayouts = Record<Device, PlainLayout>;
export interface PlainProps {
  v: number;
  onMove: (v: number) => void;
  /** Fills the screen. */
  full: boolean;
}

const AXES: [Vec, string, string][] = [
  [[1, 0, 0], "x", "#DC2626"],
  [[0, 1, 0], "y", "#16A34A"],
  [[0, 0, 1], "z", "#2563EB"],
];
const ZERO: Vec = [0, 0, 0];

/** Straight line with sharp tips. */
function Stroke({
  from: [x0, y0],
  to: [x1, y1],
  color,
  thick,
  tips = 1,
}: {
  from: Flat;
  to: Flat;
  color: string;
  thick: number;
  tips?: 0 | 1 | 2;
}) {
  const far = Math.hypot(x1 - x0, y1 - y0);
  if (far < 1.5) return null;
  const [ux, uy] = [(x1 - x0) / far, (y1 - y0) / far];
  const head = Math.min(thick * 3.4, far * 0.9);
  const wide = head * 0.48;
  const tip = (x: number, y: number, s: 1 | -1) =>
    `M${px(x)} ${px(y)}L${px(x - s * ux * head - uy * wide)} ${px(y - s * uy * head + ux * wide)}L${px(x - s * ux * head + uy * wide)} ${px(y - s * uy * head - ux * wide)}Z`;
  const cut = head * 0.8;
  const [start, end] = [tips === 2 ? cut : 0, tips ? cut : 0];
  return (
    <>
      <line
        x1={px(x0 + ux * start)}
        y1={px(y0 + uy * start)}
        x2={px(x1 - ux * end)}
        y2={px(y1 - uy * end)}
        stroke={color}
        strokeWidth={thick}
        strokeLinecap={tips ? "butt" : "round"}
      />
      {tips > 0 && <path d={tip(x1, y1, 1)} fill={color} />}
      {tips === 2 && <path d={tip(x0, y0, -1)} fill={color} />}
    </>
  );
}
/** Thin dark arrow that leads from a card to its line. */
export function Leader({ from, to }: { from: Flat; to: Flat }) {
  const far = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const [ux, uy] = [(to[0] - from[0]) / far, (to[1] - from[1]) / far];
  const [x, y] = [to[0] - ux * 4, to[1] - uy * 4];
  return (
    <g stroke="#0F172A" fill="#0F172A">
      <line
        x1={px(from[0])}
        y1={px(from[1])}
        x2={px(x - ux * 8)}
        y2={px(y - uy * 8)}
        strokeWidth="1.4"
      />
      <path
        d={`M${px(x)} ${px(y)}L${px(x - ux * 10 - uy * 4)} ${px(y - uy * 10 + ux * 4)}L${px(x - ux * 10 + uy * 4)} ${px(y - uy * 10 - ux * 4)}Z`}
        strokeWidth="0.4"
      />
    </g>
  );
}

function Picture({
  spec,
  device,
  layout,
  v,
  onMove,
  full,
  className,
}: PlainProps & {
  spec: PlainSpec;
  device: Device;
  layout: PlainLayout;
  className: string;
}) {
  const id = useId().replaceAll(":", "");
  const { width, height, origin, cards, corner } = layout;
  const { font } = DEVICES[device];
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const hot = hover ?? pinned;
  const [dragging, setDragging] = useState(false);
  const drawing = useRef<SVGSVGElement>(null);
  const P = project(layout);
  const scene = spec.scene(v);
  const { lines, points = [], arcs = [], faces = [], focus } = scene;
  /** Text size in units of the picture. */
  const size = (n: number) => `${((n / width) * 100).toFixed(3)}cqw`;
  const fade = (key: string) =>
    hot ? (hot === key ? 1 : 0.16) : focus && !focus.includes(key) ? 0.28 : 1;
  const path = (list: Vec[]) =>
    list
      .map((p) => {
        const [x, y] = P(p);
        return `${px(x)} ${px(y)}`;
      })
      .join("L");

  const { min: low, max: high, step } = spec.control;
  const drag = (event: React.PointerEvent) => {
    const matrix = drawing.current?.getScreenCTM();
    if (!matrix || !spec.grab) return;
    const mouse = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    // The nearest place on the way of the point.
    let best = Infinity;
    let goal = v;
    for (let i = 0; i <= 120; i++) {
      const t = low + ((high - low) * i) / 120;
      const [x, y] = P(spec.grab(t));
      const far = Math.hypot(x - mouse.x, y - mouse.y);
      if (far < best) [best, goal] = [far, t];
    }
    onMove(Number((Math.round(goal / step) * step).toFixed(4)));
  };
  const labels = labelsOf(scene);
  const boxes = placeTags(labels, layout, font);
  const handle = spec.grab && P(spec.grab(v));
  /** A number on an axis makes room for the label of a corner. */
  const free = (at: Vec) => {
    const [x, y] = P(at);
    const box: Box = at[0]
      ? [x - font, y + 8, x + font, y + font * 1.5]
      : [x - font * 2.4, y - font * 0.6, x - 10, y + font * 0.6];
    return !labels.some(({ side }, i) => side && hit(boxes[i], box, 2));
  };

  const axisSet = (at: Flat, long: (d: Vec) => Flat, quiet: number) =>
    AXES.map(([d, letter, color]) => {
      const end = long(d);
      const far = Math.hypot(end[0] - at[0], end[1] - at[1]) || 1;
      return (
        <g key={letter} opacity={hot ? 0.3 : quiet}>
          <Stroke from={at} to={end} color={color} thick={2} />
          <Words
            x={end[0] + ((end[0] - at[0]) / far) * font * 0.8}
            y={end[1] + ((end[1] - at[1]) / far) * font * 0.8 + font * 0.33}
            size={font * 0.95}
            color={color}
          >
            {letter}
          </Words>
        </g>
      );
    });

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
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#E8F1FB" />
          </linearGradient>
        </defs>
        <rect width={width} height={height} fill={`url(#${id}-sky)`} />
        {spec.grid && (
          <g stroke="#DCE8F3">
            {spec.grid.x.map(([at]) => {
              const [x] = P([at, 0, 0]);
              return (
                <line
                  key={at}
                  x1={px(x)}
                  x2={px(x)}
                  y1={px(P([0, spec.grid!.high, 0])[1])}
                  y2={px(origin[1])}
                />
              );
            })}
            {spec.grid.y.map(([at]) => {
              const [, y] = P([0, at, 0]);
              return (
                <line
                  key={at}
                  x1={px(origin[0])}
                  x2={px(P([spec.grid!.wide, 0, 0])[0])}
                  y1={px(y)}
                  y2={px(y)}
                />
              );
            })}
          </g>
        )}
        {faces.map(({ points: list, color }, i) => (
          <path
            key={i}
            d={`M${path(list)}Z`}
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeOpacity="0.35"
          />
        ))}
        {spec.grid && (
          <g>
            <Stroke
              from={origin}
              to={P([spec.grid.wide, 0, 0])}
              color="#1E293B"
              thick={2}
            />
            <Stroke
              from={origin}
              to={P([0, spec.grid.high, 0])}
              color="#1E293B"
              thick={2}
            />
            {[
              ...spec.grid.x
                .filter(([at]) => free([at, 0, 0]))
                .map(([at, name]) => {
                  const [x, y] = P([at, 0, 0]);
                  return [name, x, y + font * 1.35, "middle"] as const;
                }),
              ...spec.grid.y
                .filter(([at]) => free([0, at, 0]))
                .map(([at, name]) => {
                  const [x, y] = P([0, at, 0]);
                  return [name, x - 11, y + font * 0.3, "end"] as const;
                }),
              [
                "x",
                P([spec.grid.wide, 0, 0])[0] + font * 0.7,
                origin[1] + font * 0.3,
                "middle",
              ] as const,
              [
                "y",
                origin[0],
                P([0, spec.grid.high, 0])[1] - font * 0.5,
                "middle",
              ] as const,
            ].map(([name, x, y, anchor]) => (
              <Words
                key={name + anchor}
                x={x}
                y={y}
                size={font * 0.88}
                weight={600}
                color="#475569"
                anchor={anchor}
              >
                {name}
              </Words>
            ))}
          </g>
        )}
        {spec.axes && axisSet(origin, (d) => P(add(ZERO, d, spec.axes)), 0.75)}
        {corner &&
          axisSet(
            corner,
            ([x, y, z]) => [
              corner[0] +
                dot([x, y, z], layout.right) * (device === "phone" ? 22 : 34),
              corner[1] -
                dot([x, y, z], layout.up) * (device === "phone" ? 22 : 34),
            ],
            0.65,
          )}
        {arcs.map((arc, i) => (
          <g key={i} opacity={hot ? 0.3 : 1}>
            <path
              d={`M${path([arc.at, ...arcPath(arc)])}Z`}
              fill={arc.color}
              fillOpacity="0.2"
            />
            <path
              d={`M${path(arcPath(arc))}`}
              fill="none"
              stroke={arc.color}
              strokeWidth="2.6"
            />
          </g>
        ))}
        {lines.map(({ id: key, from, to, color, kind, thin }) => (
          <g key={key} opacity={fade(key)}>
            {thin ? (
              <path
                d={`M${path([from, to])}`}
                stroke={color}
                strokeWidth="1.8"
                strokeDasharray="6 5"
              />
            ) : (
              <Stroke
                from={P(from)}
                to={P(to)}
                color={color}
                thick={device === "phone" ? 3.8 : 4.5}
                tips={kind === "line" ? 2 : kind === "arrow" ? 1 : 0}
              />
            )}
          </g>
        ))}
        {lines.map(({ id: key, from, to, tex }) => {
          if (!cards[key]) return null;
          const way = leaderOf(cards[key], cardHeight(device, tex), [
            P(from),
            P(to),
          ]);
          return (
            way && (
              <g key={key} opacity={fade(key)}>
                <Leader from={way[0]} to={way[1]} />
              </g>
            )
          );
        })}
        {spec.axes && (
          <circle cx={origin[0]} cy={origin[1]} r="4.5" fill="#0F172A" />
        )}
        {points
          .filter(({ bare }) => !bare)
          .map(({ name, at, color, strong }) => {
            const [x, y] = P(at);
            return (
              <circle
                key={name}
                cx={px(x)}
                cy={px(y)}
                r={strong ? 8 : 7}
                fill={color}
                stroke="#fff"
                strokeWidth="2"
              />
            );
          })}
        {labels.map((label, i) => {
          const [l, t, r, b] = boxes[i];
          const { color, strong } = label;
          return (
            <g key={label.name + i} opacity={hot ? 0.35 : 1}>
              <rect
                x={px(l)}
                y={px(t)}
                width={px(r - l)}
                height={px(b - t)}
                rx={px((b - t) / 2)}
                fill={strong ? color : "#fff"}
                fillOpacity={strong ? 1 : 0.94}
                stroke={color}
                strokeWidth="1.6"
              />
              <text
                x={px((l + r) / 2)}
                y={px((t + b) / 2 + font * 0.35)}
                textAnchor="middle"
                fontSize={font}
                fontWeight="700"
                fill={strong ? "#fff" : color}
              >
                {tagText(label)}
              </text>
            </g>
          );
        })}
        {handle && (
          // The point can be moved with the finger or the mouse.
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
              cx={px(handle[0])}
              cy={px(handle[1])}
              r="26"
              fill="transparent"
            />
            <circle
              cx={px(handle[0])}
              cy={px(handle[1])}
              r="14"
              fill="#16A34A"
              opacity="0.24"
            />
          </g>
        )}
      </svg>
      {lines.map(({ id: key, name, tex = "", about, color }) => {
        const card = cards[key];
        if (!card || !name) return null;
        const small = Math.min(
          font * 1.12,
          (card.width - 14) / (texWidth(tex) + 0.01),
        );
        return (
          <button
            key={key}
            type="button"
            aria-pressed={pinned === key}
            onClick={() => setPinned(pinned === key ? null : key)}
            onPointerEnter={(event) =>
              event.pointerType === "mouse" && setHover(key)
            }
            onPointerLeave={(event) =>
              event.pointerType === "mouse" && setHover(null)
            }
            className="absolute flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white text-center leading-tight text-slate-900 transition-opacity"
            style={{
              left: `${(card.left / width) * 100}%`,
              top: `${(card.top / height) * 100}%`,
              width: `${(card.width / width) * 100}%`,
              height: `${(cardHeight(device, tex) / height) * 100}%`,
              opacity: focus && !hot && !focus.includes(key) ? 0.5 : 1,
              borderRadius: size(9),
              boxShadow: `inset 0 ${size(4)} 0 ${color}, inset 0 0 0 1px ${hot === key ? color : "#CBD5E1"}`,
              paddingTop: size(3),
            }}
          >
            <span
              className="font-bold"
              style={{ fontSize: size(font * 0.92), color }}
            >
              {name}
            </span>
            {tex && (
              <span
                className="whitespace-nowrap [&_.katex]:!text-[1em]"
                style={{ fontSize: size(small) }}
                dangerouslySetInnerHTML={{ __html: typeset(tex) }}
              />
            )}
            {about && (
              <span
                className="whitespace-nowrap text-slate-600"
                style={{ fontSize: size(font * 0.8) }}
              >
                {about}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Turns a spec and its layouts into the picture of a question. */
export function plainStory(spec: PlainSpec, layouts: PlainLayouts): Story {
  return {
    title: spec.title,
    control: spec.control,
    readouts: spec.readouts,
    spec,
    layouts,
    plain: function PlainFrame(props: PlainProps) {
      return (
        <div className={props.full ? "w-full" : "@container"}>
          <Picture
            {...props}
            spec={spec}
            device="phone"
            layout={layouts.phone}
            className={props.full ? "sm:hidden" : "@min-[600px]:hidden"}
          />
          <Picture
            {...props}
            spec={spec}
            device="desktop"
            layout={layouts.desktop}
            className={
              props.full ? "max-sm:hidden" : "hidden @min-[600px]:block"
            }
          />
          <p className="border-t border-[#E5E5E5] bg-white px-4 py-3 text-center text-[15px] font-semibold leading-6 text-neutral-900">
            {spec.caption(props.v)}
          </p>
          {spec.aside?.(props.v)}
        </div>
      );
    },
  };
}
