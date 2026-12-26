"use client";

import React, { useMemo, useState } from "react";
import { fn, show as write } from "../lib/expr";
import type { Picture, Show } from "../lib/types";
import { INK, MATHS, neat, Slide, useGlide, WORDS } from "./kit";

export type GraphSpec = Omit<Extract<Picture, { kind: "graph" }>, "kind">;
const W = 520;
const H = 380;
const PAD = { left: 34, right: 26, top: 32, bottom: 24 };

/** Whole numbers, or the listed ones, that the domain allows. */
export function inputs({ domain, list, x }: GraphSpec) {
  if (list) return list;
  const all: number[] = [];
  for (let v = Math.ceil(x[0]); v <= x[1]; v++)
    if (domain !== "N" || v >= 1) all.push(v);
  return all;
}

/** Where a horizontal line meets the graph, inside the picture. */
export function meetings(spec: GraphSpec, level: number) {
  const f = fn(spec.f);
  if (spec.domain === "N" || spec.domain === "Z" || spec.list)
    return {
      at: inputs(spec).filter((v) => Math.abs(f(v) - level) < 1e-6),
      flat: false,
    };
  const at: number[] = [];
  let flat = 0;
  const steps = 1600;
  const [low, high] = spec.x;
  // An uneven start avoids hitting special values like 0 exactly.
  const place = (i: number) => low + ((high - low) * (i + 0.137)) / steps;
  for (let i = 0; i < steps - 1; i++) {
    const [p, q] = [place(i), place(i + 1)];
    const [u, v] = [f(p) - level, f(q) - level];
    if (!Number.isFinite(u) || !Number.isFinite(v)) continue;
    if (Math.abs(u) < 1e-9 && Math.abs(v) < 1e-9) {
      flat++;
      continue;
    }
    if (u * v > 0) continue;
    let [a, b] = [p, q];
    for (let k = 0; k < 40; k++) {
      const middle = (a + b) / 2;
      if ((f(middle) - level) * u > 0) a = middle;
      else b = middle;
    }
    const x = (a + b) / 2;
    // A jump crosses the line without meeting it.
    if (Math.abs(f(x) - level) < 0.02) at.push(x);
  }
  // Turning points touch the line without crossing it.
  for (let i = 1; i < steps - 1; i++) {
    const x = place(i);
    const v = Math.abs(f(x) - level);
    if (
      v < 1e-4 &&
      v <= Math.abs(f(place(i - 1)) - level) &&
      v <= Math.abs(f(place(i + 1)) - level) &&
      !at.some((known) => Math.abs(known - x) < 0.05)
    )
      at.push(x);
  }
  for (const { x, y, open } of spec.dots ?? [])
    if (
      !open &&
      Math.abs(y - level) < 1e-6 &&
      !at.some((v) => Math.abs(v - x) < 0.02)
    )
      at.push(x);
  if (spec.domain === "R*")
    return { at: at.filter((v) => Math.abs(v) > 1e-6), flat: flat > 3 };
  // On a flat piece single points mean nothing.
  return flat > 3 ? { at: [], flat: true } : { at, flat: false };
}

export function GraphPicture({
  spec,
  show = {},
  controls = true,
}: {
  spec: GraphSpec;
  show?: Show;
  controls?: boolean;
}) {
  const { x, y } = spec;
  const f = useMemo(() => fn(spec.f), [spec.f]);
  const g = useMemo(() => (spec.g ? fn(spec.g) : null), [spec.g]);
  const discrete = spec.domain === "N" || spec.domain === "Z" || !!spec.list;
  const stepKey = JSON.stringify([show, spec.f]);
  const start = show.level ?? null;
  const [own, setOwn] = useState<{ level: number; by: string } | null>(null);
  const level = own?.by === stepKey ? own.level : start;
  const fine = discrete ? 1 : 0.25;
  const px = (v: number) =>
    neat(PAD.left + ((v - x[0]) / (x[1] - x[0])) * (W - PAD.left - PAD.right));
  const py = (v: number) =>
    neat(
      H -
        PAD.bottom -
        ((v - y[0]) / (y[1] - y[0])) * (H - PAD.top - PAD.bottom),
    );
  const [shownLevel] = useGlide([level ?? (y[0] + y[1]) / 2], 350);

  const draw = useMemo(() => {
    const path = (h: (v: number) => number) => {
      let text = "";
      let last: number | null = null;
      const steps = 900;
      for (let i = 0; i <= steps; i++) {
        const v = x[0] + ((x[1] - x[0]) * i) / steps;
        if (spec.domain === "N" && v < 0) continue;
        const w = h(v);
        const out =
          !Number.isFinite(w) ||
          w > y[1] + 1.2 * (y[1] - y[0]) ||
          w < y[0] - 1.2 * (y[1] - y[0]);
        // A new piece starts after every jump.
        const jump =
          last !== null &&
          Math.abs(w - last) > (y[1] - y[0]) * 0.09 &&
          Math.abs(w - last) > 0.8;
        if (out) {
          last = null;
          continue;
        }
        text += `${last === null || jump ? "M" : "L"}${px(v).toFixed(1)} ${py(w).toFixed(1)}`;
        last = w;
      }
      return text;
    };
    return { f: path(f), g: g ? path(g) : "" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, g, x[0], x[1], y[0], y[1], spec.domain]);

  const met = level === null ? null : meetings(spec, level);
  const count = met?.at.length ?? 0;
  const banned =
    level !== null && spec.floor !== undefined && level < spec.floor;
  const never = level !== null && !met!.flat && count === 0 && !banned;
  const line = never ? INK.red : count > 1 || met?.flat ? INK.amber : INK.green;
  const ticks = (low: number, high: number) => {
    const size = high - low > 24 ? 10 : high - low > 13 ? 2 : 1;
    const list: number[] = [];
    for (let v = Math.ceil(low / size) * size; v <= high; v += size)
      list.push(v);
    return list;
  };
  const pairs = (h: (v: number) => number) =>
    inputs(spec).map((v): [number, number] => [v, h(v)]);
  const [lowRange, highRange] = show.range ?? [undefined, undefined];
  const inRange = show.range ? [lowRange ?? y[0], highRange ?? y[1]] : null;

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full select-none"
        role="img"
        aria-label={`Graph of ${spec.name}`}
      >
        <clipPath id="mx-graph">
          <rect
            x={PAD.left - 8}
            y={PAD.top - 8}
            width={W - PAD.left - PAD.right + 16}
            height={H - PAD.top - PAD.bottom + 16}
          />
        </clipPath>
        <g stroke={INK.faint} strokeWidth="0.5">
          {ticks(...x).map((v) => (
            <line
              key={v}
              x1={px(v)}
              x2={px(v)}
              y1={PAD.top}
              y2={H - PAD.bottom}
            />
          ))}
          {ticks(...y).map((v) => (
            <line
              key={v}
              y1={py(v)}
              y2={py(v)}
              x1={PAD.left}
              x2={W - PAD.right}
            />
          ))}
        </g>
        {inRange && (
          <g className="mx-rise">
            <rect
              x={px(0) - 6}
              width="12"
              y={py(inRange[1])}
              height={Math.max(2, py(inRange[0]) - py(inRange[1]))}
              rx="6"
              fill={INK.green}
              fillOpacity="0.32"
            />
            <text
              x={px(0) + 12}
              y={py(inRange[1]) + 14}
              fontFamily={WORDS}
              fontSize="12"
              fontWeight="600"
              fill={INK.green}
              stroke="#fff"
              strokeWidth="4"
              paintOrder="stroke"
            >
              range
            </text>
          </g>
        )}
        <g stroke={INK.ink} strokeWidth="1.5">
          {y[0] <= 0 && y[1] >= 0 && (
            <line
              x1={PAD.left - 6}
              x2={W - PAD.right + 8}
              y1={py(0)}
              y2={py(0)}
            />
          )}
          {x[0] <= 0 && x[1] >= 0 && (
            <line
              y1={PAD.top - 10}
              y2={H - PAD.bottom + 6}
              x1={px(0)}
              x2={px(0)}
            />
          )}
        </g>
        <g fontFamily={MATHS} fontSize="12.5" fill={INK.soft}>
          {(
            spec.marks ??
            ticks(...x).map((v): [number, string] => [v, write(v)])
          )
            .filter(([v]) => v)
            .map(([v, name]) => (
              <text
                key={v}
                x={px(v)}
                y={Math.min(H - 6, py(Math.max(0, y[0])) + 15)}
                textAnchor="middle"
              >
                {name}
              </text>
            ))}
          {ticks(...y)
            .filter((v) => v)
            .map((v) => (
              <text
                key={v}
                x={Math.max(PAD.left - 8, px(Math.max(0, x[0])) - 7)}
                y={py(v) + 4}
                textAnchor="end"
              >
                {write(v)}
              </text>
            ))}
          <text
            x={W - PAD.right + 12}
            y={py(Math.max(0, y[0])) + 5}
            fontSize="17"
            fontStyle="italic"
            fill={INK.ink}
          >
            x
          </text>
          <text
            x={px(Math.max(0, x[0]))}
            y={PAD.top - 16}
            fontSize="17"
            fontStyle="italic"
            fill={INK.ink}
            textAnchor="middle"
          >
            y
          </text>
        </g>
        <g clipPath="url(#mx-graph)">
          {spec.guides?.map((guide, i) => (
            <line
              key={i}
              x1={guide.x === undefined ? PAD.left : px(guide.x)}
              x2={guide.x === undefined ? W - PAD.right : px(guide.x)}
              y1={guide.y === undefined ? PAD.top : py(guide.y)}
              y2={guide.y === undefined ? H - PAD.bottom : py(guide.y)}
              stroke={INK.red}
              strokeOpacity="0.55"
              strokeWidth="1.8"
              strokeDasharray="6 6"
            />
          ))}
          {g && !discrete && (
            <path d={draw.g} fill="none" stroke={INK.amber} strokeWidth="3" />
          )}
          <path
            d={draw.f}
            fill="none"
            stroke={INK.blue}
            strokeWidth={discrete ? 1.4 : 3.2}
            strokeOpacity={discrete ? 0.22 : 1}
            strokeLinejoin="round"
          />
          {level !== null && (
            <line
              x1={PAD.left - 8}
              x2={W - PAD.right + 8}
              y1={py(shownLevel)}
              y2={py(shownLevel)}
              stroke={banned ? INK.soft : line}
              strokeWidth="2.6"
            />
          )}
          {show.trace !== undefined && (
            <g
              className="mx-rise"
              stroke={INK.green}
              strokeWidth="2.4"
              strokeDasharray="5 5"
            >
              <line
                x1={px(show.trace)}
                x2={px(show.trace)}
                y1={py(0)}
                y2={py(f(show.trace))}
              />
              <line
                x1={px(0)}
                x2={px(show.trace)}
                y1={py(f(show.trace))}
                y2={py(f(show.trace))}
              />
            </g>
          )}
          {show.same?.map((v, i) => (
            <g key={i} className="mx-rise">
              <line
                x1={px(v)}
                x2={px(v)}
                y1={py(0)}
                y2={py(f(v))}
                stroke={INK.amber}
                strokeWidth="2.4"
                strokeDasharray="5 5"
              />
              <circle cx={px(v)} cy={py(f(v))} r="6.5" fill={INK.amber} />
            </g>
          ))}
        </g>
        {discrete && (
          <g>
            {pairs(f)
              .filter(([, w]) => w >= y[0] && w <= y[1])
              .map(([v, w]) => (
                <circle key={v} cx={px(v)} cy={py(w)} r="6" fill={INK.blue} />
              ))}
            {g &&
              pairs(g).map(([v, w]) => (
                <circle
                  key={v}
                  cx={px(v)}
                  cy={py(w)}
                  r="11"
                  fill="none"
                  stroke={INK.amber}
                  strokeWidth="3"
                />
              ))}
          </g>
        )}
        {spec.dots?.map(({ x: v, y: w, open }, i) => (
          <circle
            key={i}
            cx={px(v)}
            cy={py(w)}
            r="5"
            fill={open ? "#fff" : INK.blue}
            stroke={INK.blue}
            strokeWidth="2.4"
          />
        ))}
        {met?.at
          .filter((v) => v >= x[0] && v <= x[1])
          .map((v) => (
            <circle
              key={v.toFixed(3)}
              cx={px(v)}
              cy={py(shownLevel)}
              r="7"
              fill="#fff"
              stroke={line}
              strokeWidth="3.4"
            />
          ))}
        {show.trace !== undefined && (
          <circle
            cx={px(show.trace)}
            cy={py(f(show.trace))}
            r="7"
            fill={INK.green}
          />
        )}
      </svg>
      {controls && (!g || level !== null) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-4 pb-3">
          <Slide
            label={
              <>
                Line <i className="font-serif !italic">y</i>
              </>
            }
            min={y[0]}
            max={y[1]}
            step={fine}
            value={level ?? 0}
            onChange={(next) => setOwn({ level: next, by: stepKey })}
            shown={level === null ? "off" : write(level)}
          />
          <p
            aria-live="polite"
            className="min-w-52 text-[13.5px] font-semibold"
            style={{
              color: level === null ? INK.soft : banned ? INK.soft : line,
            }}
          >
            {level === null
              ? "Slide the line over the graph."
              : banned
                ? `${write(level)} is not in the co-domain`
                : met!.flat
                  ? "Meets the graph at endless points"
                  : count === 0
                    ? `Nobody has the image ${write(level)}`
                    : count === 1
                      ? "Meets the graph once"
                      : `Meets the graph ${count} times`}
          </p>
        </div>
      )}
    </div>
  );
}
