"use client";

import React from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import type { Fact } from "../../shared/facts";
import { px, type Story } from "../../shared/frames";
import { stage, type Scene } from "../../shared/stage";

/* A group of children. A red shirt means event A, a balloon means event B.
   "Given B" means: look only at the children with a balloon. */

export const RED = "#C0222E";
export const BLUE = "#1D4ED8";
const GREY = "#94A3B8";
type Look = "all" | "a" | "b";
type Part = "both" | "a" | "b" | "union" | "neither" | "onlyA" | "onlyB";
export interface CrowdSpec {
  title: string;
  /** Children with A, with B and with both. */
  a: number;
  b: number;
  both: number;
  total: number;
  names: [a: string, b: string];
  /** Part of the group that is given. */
  given: Look;
  /** Children that we count. */
  ask: Part;
  /** Cards for the end: size of the group, counted children, result. */
  words: [group: string, counted: string];
  result: string;
  note: string;
  /** Sentence for the end. */
  end: string;
  tests?: [string, () => number, () => number][];
  /** More cards. */
  cards?: Fact[];
}
interface Child {
  a: boolean;
  b: boolean;
}
const Mini = ({
  at: [x, y],
  s,
  child: { a, b },
  i,
  fade,
  lit,
}: {
  at: [number, number];
  s: number;
  child: Child;
  i: number;
  fade: number;
  lit: boolean;
}) => {
  const skin = ["#E8B48A", "#C98A5B", "#8D5B3A", "#F2C9A5"][i % 4];
  const hair = ["#3B2314", "#1F2937", "#6B3F1D"][i % 3];
  return (
    <g
      transform={`translate(${px(x)} ${px(y)}) scale(${px(s)})`}
      opacity={fade}
    >
      {lit && (
        <rect x="-18" y="-21" width="36" height="42" rx="9" fill="#BBF7D0" />
      )}
      {b && (
        <>
          <path
            d="M8 6Q13 0 11.5 -5"
            fill="none"
            stroke="#64748B"
            strokeWidth="1"
          />
          <ellipse cx="11.5" cy="-11.5" rx="5.6" ry="7" fill={BLUE} />
          <ellipse
            cx="9.8"
            cy="-14"
            rx="1.4"
            ry="2"
            fill="#fff"
            opacity="0.6"
          />
        </>
      )}
      <path d="M-11 18Q-11 3 -1 3Q9 3 9 18Z" fill={a ? RED : GREY} />
      <circle cx="-1" cy="-5" r="7.4" fill={skin} />
      <path
        d="M-9 -5Q-10 -14 -1 -14Q8 -14 7 -5Q3 -10 -1 -10Q-5 -10 -9 -5Z"
        fill={hair}
      />
      <circle cx="-3.6" cy="-5" r="1" fill="#1E293B" />
      <circle cx="1.6" cy="-5" r="1" fill="#1E293B" />
      <path
        d="M-3.4 -1.8Q-1 0.4 1.4 -1.8"
        fill="none"
        stroke="#8A3B2A"
        strokeWidth="1"
      />
    </g>
  );
};
const share = (v: number) => Math.min(1, Math.max(0, v));

export function crowd(spec: CrowdSpec): Story {
  const { a, b, both, total, names, given, ask } = spec;
  const list: Child[] = [
    ...Array.from({ length: a - both }, () => ({ a: true, b: false })),
    ...Array.from({ length: both }, () => ({ a: true, b: true })),
    ...Array.from({ length: b - both }, () => ({ a: false, b: true })),
    ...Array.from({ length: total - a - b + both }, () => ({
      a: false,
      b: false,
    })),
  ];
  const inside = (child: Child) =>
    given === "all" || (given === "a" ? child.a : child.b);
  const wanted = ({ a: p, b: q }: Child) =>
    ({
      both: p && q,
      a: p,
      b: q,
      union: p || q,
      neither: !p && !q,
      onlyA: p && !q,
      onlyB: q && !p,
    })[ask];
  const group = list.filter(inside);
  const hits = group.filter(wanted).length;
  const Draw = ({ v, W, H, phone }: Scene) => {
    const top = phone ? 38 : 46;
    const [w, h] = [W - 16, H - top - 10];
    // The best number of columns for square places.
    let cols = 1;
    let cell = 0;
    for (let c = 1; c <= total; c++) {
      const rows = Math.ceil(total / c);
      const size = Math.min(w / c, h / rows / 1.12);
      if (size > cell) [cell, cols] = [size, c];
    }
    cell = Math.min(cell, phone ? 84 : 104);
    const rows = Math.ceil(total / cols);
    const left = (W - cols * cell) / 2;
    const up = top + (h - rows * cell * 1.12) / 2;
    const focus = share(v - 1);
    const count = v > 1.98;
    const font = phone ? 12.5 : 14;
    return (
      <>
        <Pill
          at={[W * 0.27, phone ? 18 : 22]}
          text={`red shirt: ${names[0]}`}
          color={RED}
          fill={RED}
          size={Math.min(font, (W * 0.46) / ((names[0].length + 13) * 0.56))}
        />
        <Pill
          at={[W * 0.75, phone ? 18 : 22]}
          text={`balloon: ${names[1]}`}
          color={BLUE}
          fill={BLUE}
          size={Math.min(font, (W * 0.44) / ((names[1].length + 11) * 0.56))}
        />
        {list.map((child, i) => (
          <Mini
            key={i}
            at={[
              left + ((i % cols) + 0.5) * cell,
              up + (Math.floor(i / cols) + 0.5) * cell * 1.12,
            ]}
            s={cell / 40}
            child={child}
            i={i}
            fade={inside(child) ? 1 : 1 - 0.86 * focus}
            lit={count && inside(child) && wanted(child)}
          />
        ))}
      </>
    );
  };
  const [groupName, countName] = spec.words;
  return stage({
    title: spec.title,
    control: {
      label: "Look closer",
      min: 0,
      max: 3,
      initial: 2.4,
      display: (v) =>
        v < 1 ? "everybody" : v < 1.98 ? "only the given ones" : "count",
    },
    cards: (v) => [
      {
        name: v < 1 ? "everybody" : groupName,
        value: String(v < 1 ? total : group.length),
        color:
          v < 1
            ? "#334155"
            : given === "a"
              ? RED
              : given === "b"
                ? BLUE
                : "#334155",
      },
      {
        name: countName,
        value: v > 1.98 ? String(hits) : "…",
        color: "#15803D",
      },
      ...(spec.cards ?? []),
      {
        name: "probability",
        value: v > 2.2 ? spec.result : "…",
        color: "#0F172A",
        ok: v > 2.2,
      },
    ],
    caption: (v) =>
      v < 1
        ? spec.note
        : v < 1.98
          ? given === "all"
            ? "Nobody is taken away: we look at the whole group."
            : `Now look only at the children with ${given === "a" ? "a red shirt" : "a balloon"}. The others do not count any more.`
          : spec.end,
    Draw,
    ground: "#ECFDF3",
    tests: [
      ["parts fit", () => list.length, () => total],
      ...(spec.tests ?? []),
    ],
  });
}
/** Counted children divided by the group. */
export const ratio = ({
  a,
  b,
  both,
  total,
  given,
  ask,
}: Pick<CrowdSpec, "a" | "b" | "both" | "total" | "given" | "ask">) => {
  const group = given === "all" ? total : given === "a" ? a : b;
  const hit = {
    both,
    a: given === "b" ? both : a,
    b: given === "a" ? both : b,
    union: a + b - both,
    neither: total - a - b + both,
    onlyA: a - both,
    onlyB: b - both,
  }[ask];
  return hit / group;
};
