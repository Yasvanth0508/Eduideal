"use client";
/* eslint-disable react/display-name -- these functions only return drawings */

import React from "react";
import { px, type Story } from "../../shared/frames";
import type { Spot } from "../../shared/people";
import { pairsOf, type Pair } from "../study";
import { pairsStory, relation, type Member } from "./relation";

const minus = (n: number | string) => String(n).replace("-", "−");
const count = (from: number, to: number): Member[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ name: minus(from + i) }));
const named = (...names: string[]): Member[] => names.map((name) => ({ name }));

/* Exercise 1.1, question 1 (i) to (iv). */
export const triple = relation({
  title: "R on 1, 2, …, 14: 3x − y = 0",
  members: count(1, 14),
  pairs: pairsOf(14, (a, b) => 3 * (a + 1) === b + 1),
  show: { back: [[0, 2]], chain: [[0, 8]] },
});
export const plusFive = relation({
  title: "R on the natural numbers: y = x + 5 and x < 4",
  members: count(1, 8),
  pairs: pairsOf(8, (a, b) => b + 1 === a + 6 && a + 1 < 4),
});
const isDivisible = (a: number, b: number, yes: boolean) =>
  `${b + 1} is ${yes ? "" : "not "}divisible by ${a + 1}`;
const divisiblePairs = pairsOf(6, (a, b) => (b + 1) % (a + 1) === 0);
/** Picture of the first lesson section: only the arrows, no tests. */
export const pairsOfDivides = pairsStory({
  title: "The arrows of R on 1, 2, …, 6: b is divisible by a",
  members: count(1, 6),
  pairs: divisiblePairs,
  miss: [2, 3],
  say: isDivisible,
});
export const divides = relation({
  title: "R on 1, 2, …, 6: y is divisible by x",
  members: count(1, 6),
  pairs: divisiblePairs,
  show: { back: [[1, 0]], chain: [[0, 3]] },
  say: isDivisible,
});
export const integers = relation({
  title: "R on the integers: x − y is an integer",
  members: count(-1, 2),
  pairs: pairsOf(4, () => true),
  say: (a, b) =>
    `${minus(a - 1)} − ${b ? b - 1 : "(−1)"} = ${minus(a - b)} is an integer`,
});

/** a ≤ bⁿ for some real numbers. */
const power = (names: string[], values: number[], n: number) => {
  const [up, word] = n === 1 ? ["", ""] : n === 2 ? ["²", "²"] : ["³", "³"];
  const show = (i: number) =>
    /\//.test(names[i]) ? `(${names[i]})` : names[i];
  const short = (x: number) => minus(Number(x.toFixed(3)));
  return {
    pairs: pairsOf(names.length, (a, b) => values[a] <= values[b] ** n + 1e-9),
    say: (a: number, b: number, yes: boolean) =>
      n === 1
        ? `${names[a]} ≤ ${names[b]} is ${yes ? "true" : "false"}`
        : `${names[a]} ≤ ${show(b)}${up} = ${short(values[b] ** n)} is ${yes ? "true" : "false"}`,
    word,
  };
};
export const squareRule = relation({
  title: "R on the real numbers: a ≤ b²",
  members: named("1/2", "1", "3/2", "2", "3", "4"),
  ...power(["1/2", "1", "3/2", "2", "3", "4"], [0.5, 1, 1.5, 2, 3, 4], 2),
  show: { loops: [[0, 0]], back: [[5, 1]], chain: [[4, 2]] },
  quiet: true,
});
export const cubeRule = relation({
  title: "R on the real numbers: a ≤ b³",
  members: named("1/2", "1", "6/5", "3/2", "2", "3"),
  ...power(["1/2", "1", "6/5", "3/2", "2", "3"], [0.5, 1, 1.2, 1.5, 2, 3], 3),
  show: { loops: [[0, 0]], back: [[4, 1]], chain: [[5, 2]] },
  quiet: true,
});
/** Children stand on a number line. */
const NumberLine = (x: (i: number) => number, floor: number) => {
  const step = x(1) - x(0);
  const last = Math.round((640 / step) * 2);
  return (
    <g stroke="#334155" strokeWidth="2.5">
      <path
        d={`M${px(x(0) - step * 0.45)} ${px(floor + 6)}h${px(step * 5.9)}`}
      />
      {Array.from({ length: Math.min(last, 6) }, (_, i) => (
        <path key={i} d={`M${px(x(i))} ${px(floor + 1)}v10`} />
      ))}
    </g>
  );
};
export const lessEqual = relation({
  title: "R on the real numbers: a ≤ b",
  members: named("−2", "−1", "0", "1/2", "2", "3"),
  ...power(["−2", "−1", "0", "1/2", "2", "3"], [-2, -1, 0, 0.5, 2, 3], 1),
  show: {
    loops: [
      [0, 0],
      [3, 3],
      [5, 5],
    ],
    back: [[4, 3]],
    chain: [[1, 4]],
  },
  place: "row",
  behind: (x, floor) => NumberLine(x, floor),
  quiet: true,
});
export const next = relation({
  title: "R on 1, 2, …, 6: b = a + 1",
  members: count(1, 6),
  pairs: pairsOf(6, (a, b) => b === a + 1),
  show: { back: [[1, 0]], chain: [[0, 2]] },
});
export const onlyTwo = relation({
  title: "R = {(1, 2), (2, 1)} on {1, 2, 3}",
  members: count(1, 3),
  pairs: [
    [0, 1],
    [1, 0],
  ],
});

/** A book with its number of pages. */
const book =
  (pages: string, color: string) =>
  ([x, y]: Spot, size: number, lit?: string) => (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
      {lit && (
        <circle
          r="37"
          fill={lit}
          fillOpacity="0.2"
          stroke={lit}
          strokeWidth="2.5"
        />
      )}
      <rect
        x="-19"
        y="-27"
        width="40"
        height="54"
        rx="3"
        fill="#F8FAFC"
        stroke="#94A3B8"
      />
      <rect x="-22" y="-28" width="40" height="54" rx="3" fill={color} />
      <rect
        x="-22"
        y="-28"
        width="7"
        height="54"
        rx="3"
        fill="#0F172A"
        opacity="0.25"
      />
      <text
        x="2"
        y="-2"
        textAnchor="middle"
        fontSize="15"
        fontWeight="800"
        fill="#fff"
      >
        {pages}
      </text>
      <text
        x="2"
        y="13"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="#fff"
      >
        pages
      </text>
    </g>
  );
const PAGES = [120, 200, 120, 350, 200, 120];
const TITLES = ["A", "B", "C", "D", "E", "F"];
export const books = relation({
  title: "Books with the same number of pages",
  members: PAGES.map((pages, i) => ({
    name: TITLES[i],
    draw: book(
      String(pages),
      ["#2563EB", "#B45309", "#15803D", "#7C3AED", "#BE185D", "#0E7490"][i],
    ),
  })),
  pairs: pairsOf(6, (a, b) => PAGES[a] === PAGES[b]),
  all: "book",
  say: (a, b) =>
    a === b
      ? `A book with ${PAGES[a]} pages has as many pages as itself`
      : `both books have ${PAGES[a]} pages`,
  groups: [120, 200, 350].map((pages) => ({
    name: `${pages} pages`,
    members: PAGES.flatMap((p, i) => (p === pages ? [i] : [])),
  })),
  grouped:
    "Books with equal pages stand on one shelf. Each shelf is one class.",
});
export const evenGap = relation({
  title: "R on 1, 2, …, 5: |a − b| is even",
  members: count(1, 5),
  pairs: pairsOf(5, (a, b) => (a - b) % 2 === 0),
  say: (a, b) => `|${a + 1} − ${b + 1}| = ${Math.abs(a - b)} is even`,
  show: { chain: [[0, 4]] },
  groups: [
    { name: "odd: {1, 3, 5}", members: [0, 2, 4] },
    { name: "even: {2, 4}", members: [1, 3] },
  ],
  grouped:
    "Two groups. Inside a group all are related. No arrow goes from one group to the other.",
});
export const fours = relation({
  title: "R on 0, 1, …, 12: |a − b| is a multiple of 4",
  members: count(0, 12),
  pairs: pairsOf(13, (a, b) => (a - b) % 4 === 0),
  say: (a, b) => `|${a} − ${b}| = ${Math.abs(a - b)} is a multiple of 4`,
  show: {
    loops: [
      [1, 1],
      [5, 5],
    ],
    back: [[5, 1]],
    chain: [[1, 9]],
  },
  quiet: true,
  groups: [0, 1, 2, 3].map((r) => ({
    name: `like ${r}`,
    members: Array.from({ length: 13 }, (_, i) => i).filter((i) => i % 4 === r),
  })),
  grouped: "The group of 1 is {1, 5, 9}. These are all elements related to 1.",
});
export const same = relation({
  title: "R on 0, 1, …, 12: a = b",
  members: count(0, 12),
  pairs: pairsOf(13, (a, b) => a === b),
  say: (a) => `${a} = ${a} is true`,
  show: {
    loops: [
      [1, 1],
      [5, 5],
      [9, 9],
    ],
  },
  groups: Array.from({ length: 13 }, (_, i) => ({
    name: `{${i}}`,
    members: [i],
  })),
  grouped:
    "Everybody is alone. The only element related to 1 is 1 itself: {1}.",
});

/* Question 10: one small example for each kind. */
const small = (
  title: string,
  pairs: Pair[],
  show?: { chain?: Pair[]; back?: Pair[] },
) => relation({ title, members: count(1, 3), pairs, show });
const loops: Pair[] = [
  [0, 0],
  [1, 1],
  [2, 2],
];
export const kinds: Record<"i" | "ii" | "iii" | "iv" | "v", Story> = {
  i: small("Symmetric only", [
    [0, 1],
    [1, 0],
  ]),
  ii: small("Transitive only", [
    [0, 1],
    [1, 2],
    [0, 2],
  ]),
  iii: small(
    "Reflexive and symmetric",
    [...loops, [0, 1], [1, 0], [1, 2], [2, 1]],
    { chain: [[0, 2]] },
  ),
  iv: small("Reflexive and transitive", [...loops, [0, 1], [1, 2], [0, 2]]),
  v: small("Symmetric and transitive", [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ]),
};

/** Drawn shapes with 3, 4 and 5 sides. */
const shape =
  (points: Spot[], color: string, text: string) =>
  ([x, y]: Spot, size: number, lit?: string) => (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
      {lit && (
        <circle
          r="38"
          fill={lit}
          fillOpacity="0.2"
          stroke={lit}
          strokeWidth="2.5"
        />
      )}
      <path
        d={`M${points.map((p) => p.join(" ")).join("L")}Z`}
        fill={color}
        stroke="#0F172A"
        strokeOpacity="0.5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <text
        y="8"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="#fff"
      >
        {text}
      </text>
    </g>
  );
const SIDES = [3, 4, 3, 5, 4, 3];
export const polygons = relation({
  title: "Polygons with the same number of sides",
  members: [
    shape(
      [
        [-20, 24],
        [-20, -28],
        [24, 24],
      ],
      "#C0222E",
      "",
    ),
    shape(
      [
        [-23, -20],
        [23, -20],
        [23, 24],
        [-23, 24],
      ],
      "#2563EB",
      "",
    ),
    shape(
      [
        [0, -27],
        [26, 22],
        [-26, 22],
      ],
      "#15803D",
      "",
    ),
    shape(
      [
        [0, -27],
        [26, -7],
        [16, 24],
        [-16, 24],
        [-26, -7],
      ],
      "#7C3AED",
      "",
    ),
    shape(
      [
        [-15, -20],
        [27, -20],
        [15, 22],
        [-27, 22],
      ],
      "#B45309",
      "",
    ),
    shape(
      [
        [-28, 16],
        [28, 22],
        [6, -22],
      ],
      "#0E7490",
      "",
    ),
  ].map((draw, i) => ({ name: `P${i + 1}`, draw })),
  pairs: pairsOf(6, (a, b) => SIDES[a] === SIDES[b]),
  all: "polygon",
  say: (a, b) =>
    a === b
      ? "A polygon has as many sides as itself"
      : `both polygons have ${SIDES[a]} sides`,
  groups: [3, 4, 5].map((n) => ({
    name: `${n} sides`,
    members: SIDES.flatMap((s, i) => (s === n ? [i] : [])),
  })),
  grouped:
    "The red right triangle stands with all other triangles. The class of T is: all triangles.",
});
export const seven = relation({
  title: "R on {1, 2, 3, 4} from question 15",
  members: count(1, 4),
  pairs: [
    [0, 1],
    [1, 1],
    [0, 0],
    [3, 3],
    [0, 2],
    [2, 2],
    [2, 1],
  ],
  show: { back: [[1, 0]], chain: [[0, 1]] },
});

/* Miscellaneous exercise. */
/** A box with a set inside. */
const box =
  (text: string, color: string) =>
  ([x, y]: Spot, size: number, lit?: string) => (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${size})`}>
      {lit && (
        <circle
          r="38"
          fill={lit}
          fillOpacity="0.2"
          stroke={lit}
          strokeWidth="2.5"
        />
      )}
      <path d="M-29 -14H29L24 22H-24Z" fill={color} />
      <path
        d="M-32 -20H32V-11H-32Z"
        fill={color}
        stroke="#0F172A"
        strokeOpacity="0.25"
      />
      <text
        y="9"
        textAnchor="middle"
        fontSize="14.5"
        fontWeight="800"
        fill="#fff"
      >
        {text}
      </text>
    </g>
  );
const SETS = ["{ }", "{1}", "{2}", "{1, 2}"];
export const subsets = relation({
  title: "Subsets of X = {1, 2}: A ⊂ B",
  members: SETS.map((text, i) => ({
    name: text,
    draw: box(text, ["#64748B", "#2563EB", "#B45309", "#7C3AED"][i]),
  })),
  pairs: pairsOf(4, (a, b) => (a & b) === a),
  all: "set",
  say: (a, b, yes) =>
    `${SETS[a]} is ${yes ? "" : "not "}a subset of ${a === b ? "itself" : SETS[b]}`,
  show: { back: [[3, 1]], chain: [[0, 3]] },
});
export const fromMiddle = relation({
  title: "Reflexive and symmetric, with (1, 2) and (1, 3)",
  members: count(1, 3),
  pairs: [...loops, [0, 1], [1, 0], [0, 2], [2, 0]],
  show: { chain: [[2, 1]] },
});
