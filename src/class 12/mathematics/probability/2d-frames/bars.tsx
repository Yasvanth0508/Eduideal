"use client";

import React from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import type { Fact } from "../../shared/facts";
import { num, px, type Story } from "../../shared/frames";
import { GOOD } from "../../shared/people";
import { stage, type Scene } from "../../shared/stage";

const RED = "#C0222E";
const BLUE = "#1D4ED8";
const choose = (n: number, k: number) => {
  let c = 1;
  for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1);
  return c;
};
export const binomial = (n: number, k: number, p: number) =>
  choose(n, k) * p ** k * (1 - p) ** (n - k);

/** Ten people hold up one hand. The bars show how often each number comes. */
export function hands({
  title,
  n,
  p,
  most,
  note,
  end,
}: {
  title: string;
  n: number;
  p: number;
  /** "at most" this number. */
  most: number;
  note: string;
  end: string;
}): Story {
  const chance = Array.from({ length: n + 1 }, (_, k) => binomial(n, k, p));
  const upTo = (k: number) => chance.slice(0, k + 1).reduce((a, b) => a + b, 0);
  const Draw = ({ v, W, H, phone }: Scene) => {
    const k = Math.round(v);
    const each = (W - 20) / n;
    const s = Math.min(each / 40, phone ? 0.86 : 1.1);
    const top = phone ? 108 : 138;
    const base = H - (phone ? 30 : 36);
    const wide = (W - 30) / (n + 1);
    const high = Math.max(...chance);
    return (
      <>
        <Pill
          at={[W / 2, phone ? 17 : 21]}
          text={`${k} of ${n} are right-handed`}
          color={BLUE}
          fill={BLUE}
          size={phone ? 13 : 15}
        />
        {Array.from({ length: n }, (_, i) => {
          const right = i < k;
          const color = right ? BLUE : "#F97316";
          const w = right ? 1 : -1;
          return (
            <g
              key={i}
              transform={`translate(${px(10 + (i + 0.5) * each)} ${phone ? 70 : 90}) scale(${px(s)})`}
            >
              <path d="M-11 20Q-11 4 0 4Q11 4 11 20Z" fill={color} />
              <circle
                cy="-4"
                r="8.4"
                fill={["#E8B48A", "#C98A5B", "#8D5B3A"][i % 3]}
              />
              <path
                d="M-9 -4Q-10 -14 0 -14Q10 -14 9 -4Q5 -9 0 -9Q-5 -9 -9 -4Z"
                fill="#3B2314"
              />
              <path
                d={`M${8 * w} 8L${15 * w} -9`}
                stroke={color}
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <circle cx={15.4 * w} cy="-11.4" r="3.4" fill="#E8B48A" />
            </g>
          );
        })}
        {chance.map((c, i) => {
          const h = Math.max(1.5, (c / high) * (base - top - 20));
          const small = i <= most;
          return (
            <g key={i}>
              <rect
                x={px(15 + i * wide + wide * 0.12)}
                y={px(base - h)}
                width={px(wide * 0.76)}
                height={px(h)}
                rx="3"
                fill={small ? RED : "#93C5FD"}
                stroke={i === k ? "#0F172A" : "none"}
                strokeWidth="2.4"
              />
              <text
                x={px(15 + (i + 0.5) * wide)}
                y={base + (phone ? 15 : 18)}
                textAnchor="middle"
                fontSize={phone ? 12 : 14}
                fontWeight={i === k ? 800 : 600}
                fill={i === k ? "#0F172A" : "#64748B"}
              >
                {i}
              </text>
            </g>
          );
        })}
        <path d={`M12 ${base}H${W - 12}`} stroke="#475569" strokeWidth="2" />
        <Pill
          at={[15 + (most + 1) * wide * 0.5, base - (phone ? 30 : 40)]}
          text={`at most ${most}: ${num(upTo(most), 4)}`}
          color={RED}
          size={phone ? 12 : 14}
        />
      </>
    );
  };
  return stage({
    title,
    control: {
      label: "Number of right-handed people",
      min: 0,
      max: n,
      step: 1,
      initial: most,
      display: (v) => `${Math.round(v)} of ${n}`,
    },
    cards: (v) => {
      const k = Math.round(v);
      return [
        { name: `exactly ${k}`, value: num(chance[k], 4), color: BLUE },
        {
          name: `at most ${k}`,
          value: num(upTo(k), 4),
          color: RED,
          ok: k === most,
        },
        {
          name: `${most + 1} or more`,
          value: num(1 - upTo(most), 4),
          color: "#334155",
        },
      ];
    },
    caption: (v) => (Math.round(v) === most ? end : note),
    Draw,
    tests: [["all together", () => upTo(n), () => 1]],
  });
}

/** A square garden: the width is P(A), the height is P(B). */
export function garden({
  title,
  b,
  goal,
  note,
}: {
  title: string;
  b: number;
  goal?: number;
  note: string;
}): Story {
  const Draw = ({ v, W, H, phone }: Scene) => {
    const size = Math.min(W - 110, H - 84);
    const [x, y] = [(W - size) / 2 + 16, phone ? 40 : 48];
    const w = size * v;
    const h = size * b;
    const font = phone ? 11.5 : 13.5;
    const fields = [
      { x: 0, y: size - h, w, h, fill: "#A78BFA", text: "A and B" },
      { x: 0, y: 0, w, h: size - h, fill: "#FCA5A5", text: "only A" },
      { x: w, y: size - h, w: size - w, h, fill: "#93C5FD", text: "only B" },
      {
        x: w,
        y: 0,
        w: size - w,
        h: size - h,
        fill: "#86EFAC",
        text: "neither",
      },
    ];
    return (
      <g transform={`translate(${px(x)} ${y})`}>
        {fields.map((f) => (
          <g key={f.text}>
            <rect
              x={px(f.x)}
              y={px(f.y)}
              width={px(f.w)}
              height={px(f.h)}
              fill={f.fill}
              stroke={f.text === "neither" ? GOOD : "#fff"}
              strokeWidth={f.text === "neither" ? 3.4 : 2}
            />
            {f.w > 62 && f.h > 24 && (
              <text
                x={px(f.x + f.w / 2)}
                y={px(f.y + f.h / 2 + font * 0.36)}
                textAnchor="middle"
                fontSize={font}
                fontWeight="800"
                fill="#1E293B"
              >
                {f.text}
              </text>
            )}
          </g>
        ))}
        <Pill
          at={[w / 2, size + 20]}
          text={`P(A) = ${num(v)}`}
          color={RED}
          size={font}
        />
        <Pill at={[-36, size - h / 2]} text={`P(B)`} color={BLUE} size={font} />
      </g>
    );
  };
  return stage({
    title,
    control: {
      label: "Change P(A)",
      min: 0.1,
      max: 0.9,
      initial: goal ?? 0.6,
      display: (v) => `P(A) = ${num(v)}`,
    },
    cards: (v) => [
      { name: "width not A", value: num(1 - v), color: RED },
      { name: "height not B", value: num(1 - b), color: BLUE },
      { name: "green: neither", value: num((1 - v) * (1 - b)), ok: true },
    ],
    caption: () => note,
    Draw,
    tests: [
      [
        "four fields",
        (v) => v * b + v * (1 - b) + (1 - v) * b + (1 - v) * (1 - b),
        () => 1,
      ],
    ],
  });
}

/** Two numbers side by side: are they equal? */
export function compare({
  title,
  rows,
  cards,
  note,
  end,
  tests,
}: {
  title: string;
  rows: { name: string; show: string; value: number; color: string }[];
  cards: Fact[];
  note: string;
  end: string;
  tests: [string, () => number, () => number][];
}): Story {
  const Draw = ({ v, W, H, phone }: Scene) => {
    const each = (H - 40) / rows.length;
    const wide = W - 40;
    const font = phone ? 13 : 15.5;
    return (
      <>
        {rows.map(({ name, show, value, color }, i) => {
          const y = 20 + i * each;
          const now = Math.min(1, Math.max(0, v - i));
          return (
            <g key={name}>
              <text
                x="20"
                y={px(y + each * 0.24)}
                fontSize={font}
                fontWeight="700"
                fill="#334155"
              >
                {name}
              </text>
              <rect
                x="20"
                y={px(y + each * 0.36)}
                width={px(wide)}
                height={px(each * 0.36)}
                rx="8"
                fill="#E2E8F0"
              />
              <rect
                x="20"
                y={px(y + each * 0.36)}
                width={px(Math.max(1, wide * value * now))}
                height={px(each * 0.36)}
                rx="8"
                fill={color}
              />
              {now > 0.9 && (
                <Pill
                  at={[20 + Math.max(34, wide * value * 0.5), y + each * 0.54]}
                  text={show}
                  color={color}
                  size={font}
                />
              )}
            </g>
          );
        })}
      </>
    );
  };
  return stage({
    title,
    control: {
      label: "Draw the bars",
      min: 0,
      max: rows.length,
      initial: rows.length,
      display: (v) => `${Math.floor(v + 1e-6)} of ${rows.length}`,
    },
    cards: () => cards,
    caption: (v) => (v > rows.length - 0.1 ? end : note),
    Draw,
    tests,
  });
}
