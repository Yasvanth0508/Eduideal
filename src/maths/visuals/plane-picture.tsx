"use client";

import React, { useMemo, useState } from "react";
import { gap, rule, show as write } from "../lib/expr";
import type { Show } from "../lib/types";
import { INK, MATHS, pointer, WORDS } from "./kit";

const SIZE = 430;
const PAD = 26;

/** All pairs (a, b) of real numbers: the coloured part belongs to the relation. */
export function PlanePicture({
  rule: source,
  say,
  reach = 5,
  show = {},
}: {
  rule: string;
  say: string;
  reach?: number;
  show?: Show;
}) {
  const test = useMemo(() => rule(source), [source]);
  const [free, setFree] = useState<[number, number]>([1, 2]);
  const [held, setHeld] = useState(false);
  const scale = (SIZE - 2 * PAD) / (2 * reach);
  const px = (a: number) => PAD + (a + reach) * scale;
  const py = (b: number) => SIZE - PAD - (b + reach) * scale;

  // The region as many thin columns with exact upper and lower ends.
  const region = useMemo(() => {
    const parts: string[] = [];
    const columns = 210;
    const wide = (2 * reach) / columns;
    const edge = (a: number, inside: number, outside: number) => {
      let [p, q] = [inside, outside];
      for (let i = 0; i < 14; i++) {
        const middle = (p + q) / 2;
        if (test(a, middle)) p = middle;
        else q = middle;
      }
      return p;
    };
    // An equation gives lines, not an area.
    const equation = /^[^<>]*=[^<>]*$/.test(source) ? gap(source) : null;
    for (let i = 0; i < columns; i++) {
      const a = -reach + (i + 0.5) * wide;
      if (equation) {
        const step = 0.02;
        for (let b = -reach - step / 3; b < reach; b += step)
          if (equation(a, b) * equation(a, b + step) <= 0)
            parts.push(
              `M${px(a - wide / 2)} ${py(b) - 3}h${px(wide) - px(0) + 0.3}v6h${px(0) - px(wide) - 0.3}Z`,
            );
        continue;
      }
      let start: number | null = null;
      const step = 0.05;
      for (let b = -reach; b <= reach + 1e-9; b += step) {
        const inside = test(a, b);
        if (inside && start === null)
          start = b === -reach ? b : edge(a, b, b - step);
        if (start !== null && (!inside || b + step > reach + 1e-9)) {
          const end = inside ? reach : edge(a, b - step, b);
          parts.push(
            `M${px(a - wide / 2) - 0.2} ${py(start)}H${px(a + wide / 2) + 0.2}V${py(end)}H${px(a - wide / 2) - 0.2}Z`,
          );
          start = null;
        }
      }
    }
    return parts.join("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [test, reach, source]);

  const round = (v: number) =>
    Math.max(-reach, Math.min(reach, Math.round(v * 4) / 4));
  const move = (event: React.PointerEvent<SVGSVGElement>) => {
    const [x, y] = pointer(event);
    setFree([
      round((x - PAD) / scale - reach),
      round((SIZE - PAD - y) / scale - reach),
    ]);
  };
  const [a, b] = free;
  const points = show.points ?? [];
  const words = (p: number, q: number) =>
    say.replaceAll("{a}", write(p)).replaceAll("{b}", write(q));
  const lines = [
    { p: a, q: b, ok: test(a, b) },
    { p: b, q: a, ok: test(b, a) },
  ];
  const own = !points.length;
  return (
    <div>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className={`mx-auto block w-full max-w-[470px] select-none ${own ? "cursor-crosshair touch-none" : ""}`}
        role="img"
        aria-label={`Plane of all pairs a, b. Coloured where ${source}.`}
        onPointerDown={(event) => {
          if (!own) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setHeld(true);
          move(event);
        }}
        onPointerMove={(event) => held && move(event)}
        onPointerUp={() => setHeld(false)}
      >
        <path
          d={region}
          fill={INK.blue}
          fillOpacity={/[<>]/.test(source) ? 0.17 : 0.75}
        />
        {Array.from({ length: 2 * reach + 1 }, (_, i) => {
          const v = i - reach;
          return (
            <g key={v}>
              <line
                x1={px(v)}
                x2={px(v)}
                y1={py(-reach)}
                y2={py(reach)}
                stroke={INK.faint}
                strokeWidth={v ? 0.5 : 0}
              />
              <line
                y1={py(v)}
                y2={py(v)}
                x1={px(-reach)}
                x2={px(reach)}
                stroke={INK.faint}
                strokeWidth={v ? 0.5 : 0}
              />
              {v !== 0 && (
                <g fontFamily={MATHS} fontSize="12.5" fill={INK.soft}>
                  <text x={px(v)} y={py(0) + 15} textAnchor="middle">
                    {write(v)}
                  </text>
                  <text x={px(0) - 7} y={py(v) + 4} textAnchor="end">
                    {write(v)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <g stroke={INK.ink} strokeWidth="1.6">
          <line x1={px(-reach)} x2={px(reach)} y1={py(0)} y2={py(0)} />
          <line y1={py(-reach)} y2={py(reach)} x1={px(0)} x2={px(0)} />
        </g>
        <g fontFamily={MATHS} fontSize="18" fontStyle="italic" fill={INK.ink}>
          <text x={px(reach) + 7} y={py(0) + 5}>
            a
          </text>
          <text x={px(0)} y={py(reach) - 8} textAnchor="middle">
            b
          </text>
        </g>
        {(show.diagonal || show.mirror) && (
          <g>
            <line
              x1={px(-reach)}
              y1={py(-reach)}
              x2={px(reach)}
              y2={py(reach)}
              stroke={INK.amber}
              strokeWidth="2.6"
              strokeDasharray={show.mirror ? "8 6" : undefined}
              pathLength={show.mirror ? undefined : 1}
              className={show.mirror ? undefined : "mx-draw"}
            />
            <text
              x={px(-0.72 * reach)}
              y={py(-0.88 * reach)}
              fontFamily={WORDS}
              fontSize="12"
              fontWeight="600"
              fill="#9a6200"
            >
              {show.mirror ? "mirror line b = a" : "all pairs (a, a)"}
            </text>
          </g>
        )}
        {points.map(({ a: p, b: q, ok }, i) => {
          const color = ok ? INK.green : INK.red;
          // The three points of a chain get their labels on three sides.
          const right = px(p) < 120 || (i % 3 !== 1 && px(p) < SIZE - 90);
          return (
            <g key={`${p},${q},${i}`} className="mx-rise">
              <circle
                cx={px(p)}
                cy={py(q)}
                r="7"
                fill={ok ? color : "#fff"}
                stroke={color}
                strokeWidth="3"
              />
              <text
                x={px(p) + (right ? 13 : -13)}
                y={py(q) + (i % 3 ? 19 : -9)}
                textAnchor={right ? "start" : "end"}
                fontFamily={MATHS}
                fontSize="17"
                fontWeight="700"
                fill={color}
                stroke="#fff"
                strokeWidth="4"
                paintOrder="stroke"
              >
                ({write(p)}, {write(q)}) {ok ? "✓" : "✗"}
              </text>
            </g>
          );
        })}
        {own &&
          lines.map(({ p, q, ok }, i) => (
            <g key={i}>
              <circle
                cx={px(p)}
                cy={py(q)}
                r={i ? 6 : 8.5}
                fill={ok ? INK.green : "#fff"}
                stroke={ok ? INK.green : INK.red}
                strokeWidth="3"
              />
              <text
                x={px(p) + 12}
                y={py(q) - 9}
                fontFamily={MATHS}
                fontSize="15"
                fill={INK.ink}
                stroke="#fff"
                strokeWidth="4"
                paintOrder="stroke"
              >
                {i ? "(b, a)" : "(a, b)"}
              </text>
            </g>
          ))}
      </svg>
      <div className="grid grid-cols-1 gap-1 px-4 pb-3 text-[13.5px] sm:grid-cols-2">
        {(own ? lines : points.map(({ a: p, b: q, ok }) => ({ p, q, ok }))).map(
          ({ p, q, ok }, i) => (
            <p key={i} className="flex items-baseline gap-2">
              <span
                className="font-bold"
                style={{ color: ok ? INK.green : INK.red }}
              >
                {ok ? "✓" : "✗"}
              </span>
              <span className="tabular-nums">
                ({write(p)}, {write(q)}): is {words(p, q)}? {ok ? "Yes" : "No"}
              </span>
            </p>
          ),
        )}
        {own && (
          <p className="text-[12.5px] text-[var(--soft)] sm:col-span-2">
            Drag the point. The coloured part is the relation.
          </p>
        )}
      </div>
    </div>
  );
}
