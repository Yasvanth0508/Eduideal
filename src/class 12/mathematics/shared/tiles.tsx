"use client";

import React, { type ReactNode } from "react";
import { px } from "./frames";
import { show, type Matrix } from "./matrix";
import type { Spot } from "./people";

/* Number tiles on a blackboard, with chalk brackets around them. */

export const CHALK = "#F8FAFC";
export const ROW = "#38BDF8";
export const COLUMN = "#F472B6";
export const DONE = "#4ADE80";
export const GOLD = "#FACC15";
export const cap = (v: number) => Math.min(1, Math.max(0, v));

export interface Labels {
  rows?: string[];
  cols?: string[];
}
export interface Look {
  /** Colour of a tile. */
  paint?: (i: number, j: number) => string | undefined;
  /** 0: hidden, 1: visible. */
  seen?: (i: number, j: number) => number;
  labels?: Labels;
}
/** One matrix made of tiles, with chalk brackets. */
export function Tiles({
  m,
  at: [x, y],
  cell: [w, h],
  name,
  phone,
  paint,
  seen,
  labels,
  bars = false,
}: {
  m: Matrix;
  at: Spot;
  cell: [number, number];
  name?: ReactNode;
  phone: boolean;
  /** Straight lines as for a determinant instead of brackets. */
  bars?: boolean;
} & Look) {
  const [rows, cols] = [m.length, m[0].length];
  const [W, H] = [cols * w, rows * h];
  const bracket = (left: number, s: 1 | -1) =>
    bars
      ? `M${px(left)} ${px(y - 3)}V${px(y + H + 3)}`
      : `M${px(left + s * 7)} ${px(y - 3)}H${px(left)}V${px(y + H + 3)}H${px(left + s * 7)}`;
  return (
    <g>
      <g fill="none" stroke={CHALK} strokeWidth="2.6" strokeLinejoin="round">
        <path d={bracket(x - 5, 1)} />
        <path d={bracket(x + W + 5, -1)} />
      </g>
      {m.map((row, i) =>
        row.map((entry, j) => {
          const color = paint?.(i, j);
          const share = seen?.(i, j) ?? 1;
          const text = show(entry);
          const size = Math.min(
            h * 0.44,
            25,
            (w - 10) / (Math.max(1, text.length) * 0.6),
          );
          const [cx, cy] = [x + (j + 0.5) * w, y + (i + 0.5) * h];
          return (
            <g key={`${i}-${j}`}>
              <rect
                x={px(cx - w / 2 + 2)}
                y={px(cy - h / 2 + 2)}
                width={px(w - 4)}
                height={px(h - 4)}
                rx={px(Math.min(9, h * 0.2))}
                fill={share > 0 ? (color ?? "#FFFFFF") : "#0F3D2E"}
                fillOpacity={share > 0 ? 1 : 0.55}
                stroke={share > 0 ? "#0F172A" : "#6EE7B7"}
                strokeOpacity={share > 0 ? 0.25 : 0.5}
                strokeDasharray={share > 0 ? undefined : "4 4"}
              />
              {share > 0 && (
                <text
                  x={px(cx)}
                  y={px(cy + size * 0.36)}
                  textAnchor="middle"
                  fontSize={px(size * Math.min(1, 0.4 + share * 0.6))}
                  fontWeight="800"
                  fill="#0F172A"
                >
                  {text}
                </text>
              )}
            </g>
          );
        }),
      )}
      {name}
      {labels?.rows?.map((text, i) => (
        <text
          key={text}
          x={px(x - 13)}
          y={px(y + (i + 0.5) * h + 4.5)}
          textAnchor="end"
          fontSize={phone ? 11 : 13}
          fontWeight="700"
          fill="#FEF3C7"
        >
          {text}
        </text>
      ))}
      {labels?.cols?.map((text, j) => (
        <text
          key={text}
          x={px(x + (j + 0.5) * w)}
          y={px(y - 10)}
          textAnchor="middle"
          fontSize={phone ? 10.5 : 13}
          fontWeight="700"
          fill="#FEF3C7"
        >
          {text}
        </text>
      ))}
    </g>
  );
}
export const Name = ({
  at: [x, y],
  children,
  size = 19,
}: {
  at: Spot;
  children: string;
  size?: number;
}) => (
  <text
    x={px(x)}
    y={px(y)}
    textAnchor="middle"
    fontSize={size}
    fontWeight="800"
    fill={GOLD}
    fontStyle="italic"
  >
    {children}
  </text>
);
