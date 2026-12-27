"use client";

import React from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import { num, px, type Story } from "../../shared/frames";
import { GOOD, Kid } from "../../shared/people";
import { stage, type Scene } from "../../shared/stage";

/* Take things out of a box, one after the other. The box gets emptier, so the
   next fraction changes. */

export interface PickSpec {
  title: string;
  kind: "orange" | "card" | "ball";
  /** Things that we want, and all things in the box. */
  good: number;
  total: number;
  /** How many are taken. */
  draws: number;
  /** Put it back every time. */
  back?: boolean;
  words: [good: string, bad: string];
  fractions: string[];
  result: [show: string, value: number];
  note: string;
  end: string;
  kid?: number;
}
const Thing = ({
  kind,
  at: [x, y],
  size,
  good,
}: {
  kind: PickSpec["kind"];
  at: [number, number];
  size: number;
  good: boolean;
}) => (
  <g transform={`translate(${px(x)} ${px(y)}) scale(${px(size / 20)})`}>
    {kind === "orange" && (
      <>
        <circle r="9" fill={good ? "#F97316" : "#92704F"} />
        <path
          d="M0 -9Q4 -14 8 -11Q5 -7 0 -9Z"
          fill={good ? "#16A34A" : "#57534E"}
        />
        {!good && (
          <path d="M-4 -3l7 7M3 -3l-7 7" stroke="#292524" strokeWidth="1.8" />
        )}
      </>
    )}
    {kind === "card" && (
      <>
        <rect
          x="-6.6"
          y="-9.4"
          width="13.2"
          height="18.8"
          rx="2"
          fill="#fff"
          stroke="#94A3B8"
        />
        <text
          y="4.6"
          textAnchor="middle"
          fontSize="12"
          fill={good ? "#0F172A" : "#C0222E"}
        >
          {good ? "♠" : "♥"}
        </text>
      </>
    )}
    {kind === "ball" && (
      <>
        <circle r="9" fill={good ? "#DC2626" : "#1E293B"} />
        <circle cx="-3" cy="-3.4" r="2.2" fill="#fff" opacity="0.5" />
      </>
    )}
  </g>
);
export function picks(spec: PickSpec): Story {
  const { good, total, draws, back, fractions, result, kind } = spec;
  const p = Array.from({ length: draws }, (_, i) =>
    back ? good / total : (good - i) / (total - i),
  );
  const product = p.reduce((a, b) => a * b, 1);
  const Draw = ({ v, W, H, phone }: Scene) => {
    const taken = Math.min(draws, Math.floor(v + 1e-6));
    const move = v - taken;
    const [bw, bh] = phone ? [W * 0.6, H - 58] : [W * 0.62, H - 74];
    const [bx, by] = [12, phone ? 42 : 52];
    let cols = 1;
    let cell = 0;
    for (let c = 1; c <= total; c++) {
      const size = Math.min((bw - 16) / c, (bh - 14) / Math.ceil(total / c));
      if (size > cell) [cell, cols] = [size, c];
    }
    cell = Math.min(cell, 58);
    const rows = Math.ceil(total / cols);
    const place = (i: number): [number, number] => [
      bx + bw / 2 + ((i % cols) - (cols - 1) / 2) * cell,
      by + bh / 2 + (Math.floor(i / cols) - (rows - 1) / 2) * cell,
    ];
    const shelf = (k: number): [number, number] => [
      W * (phone ? 0.75 : 0.76),
      (phone ? 74 : 90) + k * ((H - (phone ? 130 : 160)) / draws),
    ];
    const font = phone ? 12 : 14;
    const items = Array.from({ length: total }, (_, i) => i);
    return (
      <>
        <Pill
          at={[bx + bw / 2, phone ? 20 : 25]}
          text={`${good - (back ? 0 : taken)} ${spec.words[0]}, ${total - good} ${spec.words[1]}`}
          color="#334155"
          size={font}
        />
        <rect
          x={bx}
          y={by}
          width={px(bw)}
          height={px(bh)}
          rx="12"
          fill="#FEF3C7"
          stroke="#B45309"
          strokeWidth="4"
        />
        {items.map((i) => {
          // The last good things go out first.
          const k = good - 1 - i;
          const out = k >= 0 && k < taken && !back;
          const going = k === taken && taken < draws && move > 0.02;
          if (out) return null;
          const [x, y] = place(i);
          const [sx, sy] = shelf(taken);
          const t = going ? move : 0;
          return (
            <Thing
              key={i}
              kind={kind}
              at={[x + (sx - x) * t, y + (sy - y) * t]}
              size={cell * 0.86}
              good={i < good}
            />
          );
        })}
        {Array.from({ length: taken }, (_, k) => {
          const [x, y] = shelf(k);
          return (
            <g key={`s${k}`}>
              <Thing
                kind={kind}
                at={[x, y]}
                size={Math.min(44, cell * 1.3)}
                good
              />
              <Pill
                at={[x + (phone ? 20 : 30), y]}
                text={fractions[k]}
                color={GOOD}
                size={font}
                anchor="start"
              />
            </g>
          );
        })}
        <Kid
          at={[W * (phone ? 0.86 : 0.85), H - (phone ? 26 : 32)]}
          name=""
          i={spec.kid ?? 1}
          size={phone ? 0.72 : 0.92}
        />
      </>
    );
  };
  return stage({
    title: spec.title,
    control: {
      label: "Take one after the other",
      min: 0,
      max: draws,
      initial: Math.max(1, draws - 0.6),
      display: (v) => `${Math.floor(v + 1e-6)} taken`,
    },
    cards: (v) => {
      const taken = Math.min(draws, Math.floor(v + 1e-6));
      const done = taken === draws;
      return [
        {
          name: "still in the box",
          value: String(back ? total : total - taken),
          color: "#334155",
        },
        {
          name: done ? "all together" : "chance for the next one",
          value: done
            ? num(product, 4)
            : `${back ? good : good - taken}/${back ? total : total - taken}`,
          color: "#B45309",
        },
        {
          name: "multiply",
          value: done ? result[0] : "…",
          color: "#0F172A",
          ok: done,
        },
      ];
    },
    caption: (v) => (v >= draws - 0.01 ? spec.end : spec.note),
    Draw,
    ground: "#ECFDF3",
    tests: [["product", () => product, () => result[1]]],
  });
}
