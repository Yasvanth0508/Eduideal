"use client";

import React from "react";
import type { Fact } from "../../shared/facts";
import { px, type Story } from "../../shared/frames";
import { stage, type Scene } from "../../shared/stage";

/* All results of an experiment as small pictures. First all of them, then
   only the given ones, then we count. */

export type Face =
  | { kind: "coins"; show: string }
  | { kind: "dice"; show: number[]; tones?: string[] }
  | { kind: "family"; show: string }
  | { kind: "card"; rank: string; suit: string }
  | { kind: "matrix"; show: [number, number, number, number] }
  | { kind: "mixed"; die: number; next: number | "H" | "T" }
  | { kind: "text"; show: string; tone?: string };
export interface Level {
  /** Name of this step on the slider. */
  name: string;
  /** Results that stay visible. The others fade. */
  keep?: (i: number) => boolean;
  /** Results with a green frame. */
  mark?: (i: number) => boolean;
  tone?: string;
  caption: string;
}
export interface OutcomeSpec {
  title: string;
  faces: Face[];
  cols: number;
  /** Other number of columns on a phone. */
  phoneCols?: number;
  /** Width divided by height of a small picture. */
  shape?: number;
  levels: Level[];
  /** Cards for each level: "…" until the level is reached. */
  cards: (Fact & { from: number })[];
  tests?: [string, () => number, () => number][];
}
const INK = "#0F172A";
const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [
    [-1, -1],
    [1, 1],
  ],
  3: [
    [-1, -1],
    [0, 0],
    [1, 1],
  ],
  4: [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
  5: [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ],
  6: [
    [-1, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [1, 1],
  ],
};
export const Die = ({
  at: [x, y],
  size,
  n,
  tone = "#fff",
}: {
  at: [number, number];
  size: number;
  n: number;
  tone?: string;
}) => {
  const dark = tone !== "#fff";
  return (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${px(size / 24)})`}>
      <rect
        x="-11.5"
        y="-11.5"
        width="23"
        height="23"
        rx="5"
        fill={tone}
        stroke={dark ? "#0F172A" : "#64748B"}
        strokeWidth="1.2"
      />
      {(PIPS[n] ?? []).map(([a, b]) => (
        <circle
          key={`${a}${b}`}
          cx={a * 5.8}
          cy={b * 5.8}
          r="2.2"
          fill={dark ? "#fff" : "#1E293B"}
        />
      ))}
    </g>
  );
};
export const Coin = ({
  at: [x, y],
  size,
  side,
}: {
  at: [number, number];
  size: number;
  side: string;
}) => (
  <g transform={`translate(${px(x)} ${px(y)}) scale(${px(size / 24)})`}>
    <circle
      r="11.4"
      fill={side === "H" ? "#FBBF24" : "#CBD5E1"}
      stroke={side === "H" ? "#B45309" : "#64748B"}
      strokeWidth="1.6"
    />
    <text
      y="4.6"
      textAnchor="middle"
      fontSize="13"
      fontWeight="800"
      fill={side === "H" ? "#78350F" : "#334155"}
    >
      {side}
    </text>
  </g>
);
/** m: mother, f: father, s: son, b: boy, g: girl. */
const Person = ({
  at: [x, y],
  size,
  who,
}: {
  at: [number, number];
  size: number;
  who: string;
}) => {
  const shirt = {
    m: "#BE185D",
    f: "#1D4ED8",
    s: "#15803D",
    b: "#1D4ED8",
    g: "#DB2777",
  }[who];
  const long = who === "m" || who === "g";
  const s = (size / 40) * (who === "m" || who === "f" ? 1 : 0.86);
  return (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${px(s)})`}>
      {long && <path d="M-11 -8Q-13 9 -9 10H9Q13 9 11 -8Z" fill="#3B2314" />}
      <path d="M-14 20Q-14 3 0 3Q14 3 14 20Z" fill={shirt} />
      <circle cy="-7" r="9.4" fill="#D9A06B" />
      <path
        d="M-10 -7Q-11 -18 0 -18Q11 -18 10 -7Q6 -13 0 -13Q-6 -13 -10 -7Z"
        fill="#3B2314"
      />
      <circle cx="-3.4" cy="-7" r="1.2" fill="#1E293B" />
      <circle cx="3.4" cy="-7" r="1.2" fill="#1E293B" />
      <path
        d="M-3.2 -3Q0 0 3.2 -3"
        fill="none"
        stroke="#8A3B2A"
        strokeWidth="1.3"
      />
      <text
        y="16.5"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        fill="#fff"
      >
        {{ m: "M", f: "F", s: "S", b: "B", g: "G" }[who]}
      </text>
    </g>
  );
};
function Picture({ face, w, h }: { face: Face; w: number; h: number }) {
  switch (face.kind) {
    case "coins": {
      const n = face.show.length;
      const size = Math.min(h * 0.78, (w * 0.94) / n);
      return (
        <>
          {[...face.show].map((side, i) => (
            <Coin
              key={i}
              at={[(i - (n - 1) / 2) * size * 1.04, 0]}
              size={size * 0.94}
              side={side}
            />
          ))}
        </>
      );
    }
    case "dice": {
      const n = face.show.length;
      const size = Math.min(h * 0.8, (w * 0.94) / n);
      return (
        <>
          {face.show.map((value, i) => (
            <Die
              key={i}
              at={[(i - (n - 1) / 2) * size * 1.02, 0]}
              size={size * 0.93}
              n={value}
              tone={face.tones?.[i]}
            />
          ))}
        </>
      );
    }
    case "family": {
      const n = face.show.length;
      const size = Math.min(h * 0.96, (w * 1.16) / n);
      return (
        <>
          {[...face.show].map((who, i) => (
            <Person
              key={i}
              at={[(i - (n - 1) / 2) * size * 0.78, 0]}
              size={size}
              who={who}
            />
          ))}
        </>
      );
    }
    case "card": {
      const red = face.suit === "♥" || face.suit === "♦";
      return (
        <>
          <rect
            x={px(-w * 0.44)}
            y={px(-h * 0.46)}
            width={px(w * 0.88)}
            height={px(h * 0.92)}
            rx="3"
            fill="#fff"
            stroke="#94A3B8"
          />
          <text
            y={px(-h * 0.02)}
            textAnchor="middle"
            fontSize={px(h * 0.36)}
            fontWeight="800"
            fill={red ? "#C0222E" : INK}
          >
            {face.rank}
          </text>
          <text
            y={px(h * 0.36)}
            textAnchor="middle"
            fontSize={px(h * 0.36)}
            fill={red ? "#C0222E" : INK}
          >
            {face.suit}
          </text>
        </>
      );
    }
    case "matrix": {
      const [a, b, c, d] = face.show;
      const size = h * 0.36;
      return (
        <>
          <path
            d={`M${px(-w * 0.36)} ${px(-h * 0.4)}v${px(h * 0.8)}M${px(w * 0.36)} ${px(-h * 0.4)}v${px(h * 0.8)}`}
            stroke={INK}
            strokeWidth="1.8"
          />
          {[a, b, c, d].map((n, i) => (
            <text
              key={i}
              x={px((i % 2 ? 1 : -1) * w * 0.17)}
              y={px((i < 2 ? -1 : 1) * h * 0.19 + size * 0.35)}
              textAnchor="middle"
              fontSize={px(size)}
              fontWeight="700"
              fill={n ? "#C0222E" : "#475569"}
            >
              {n}
            </text>
          ))}
        </>
      );
    }
    case "mixed": {
      const size = Math.min(h * 0.8, w * 0.47);
      return (
        <>
          <Die at={[-size * 0.52, 0]} size={size * 0.93} n={face.die} />
          {typeof face.next === "number" ? (
            <Die
              at={[size * 0.52, 0]}
              size={size * 0.93}
              n={face.next}
              tone="#C0222E"
            />
          ) : (
            <Coin at={[size * 0.52, 0]} size={size * 0.9} side={face.next} />
          )}
        </>
      );
    }
    case "text":
      return (
        <text
          y={px(h * 0.12)}
          textAnchor="middle"
          fontSize={px(
            Math.min(h * 0.42, (w * 0.92) / (face.show.length * 0.56)),
          )}
          fontWeight="700"
          fill={face.tone ?? INK}
        >
          {face.show}
        </text>
      );
  }
}
export function outcomes(spec: OutcomeSpec): Story {
  const { faces, levels } = spec;
  const at = (v: number) => Math.min(levels.length - 1, Math.floor(v + 1e-6));
  const Draw = ({ v, W, H, phone }: Scene) => {
    const cols = phone ? (spec.phoneCols ?? spec.cols) : spec.cols;
    const rows = Math.ceil(faces.length / cols);
    const shape = spec.shape ?? 1.3;
    const w = Math.min((W - 16) / cols, ((H - 16) / rows) * shape, 130);
    const h = Math.min(w / shape, (H - 16) / rows);
    const [left, top] = [(W - cols * w) / 2, (H - rows * h) / 2];
    const now = at(v);
    const { keep, mark, tone = "#15803D" } = levels[now];
    return (
      <>
        {faces.map((face, i) => {
          const [x, y] = [
            left + ((i % cols) + 0.5) * w,
            top + (Math.floor(i / cols) + 0.5) * h,
          ];
          const seen = !keep || keep(i);
          const marked = !!mark?.(i);
          return (
            <g
              key={i}
              transform={`translate(${px(x)} ${px(y)})`}
              opacity={seen ? 1 : 0.16}
            >
              <rect
                x={px(-w * 0.47)}
                y={px(-h * 0.46)}
                width={px(w * 0.94)}
                height={px(h * 0.92)}
                rx={px(Math.min(9, h * 0.16))}
                fill={marked ? "#BBF7D0" : seen && keep ? "#FEF3C7" : "#fff"}
                stroke={marked ? tone : seen && keep ? "#D97706" : "#CBD5E1"}
                strokeWidth={marked ? 2.6 : 1.4}
              />
              <Picture face={face} w={w * 0.9} h={h * 0.86} />
            </g>
          );
        })}
      </>
    );
  };
  return stage({
    title: spec.title,
    control: {
      label: "Next step",
      min: 0,
      max: levels.length,
      initial: levels.length - 0.5,
      display: (v) => levels[at(v)].name,
    },
    cards: (v) =>
      spec.cards.map(({ from, ...card }) => ({
        ...card,
        value: at(v) >= from ? card.value : "…",
        ok: card.ok && at(v) >= from,
      })),
    caption: (v) => levels[at(v)].caption,
    Draw,
    tests: spec.tests,
  });
}
/** Counts the results that fit. */
export const count = (faces: Face[], test: (i: number) => boolean) =>
  faces.filter((_, i) => test(i)).length;
