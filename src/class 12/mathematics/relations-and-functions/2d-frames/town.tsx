"use client";

import React from "react";
import { Person, px } from "../../shared/frames";
import type { Spot } from "../../shared/people";
import { pairsOf, type Pair } from "../study";
import { oneTest, relation, type Member, type RelationSpec } from "./relation";

interface Citizen {
  name: string;
  girl?: boolean;
  shirt: string;
  hair?: string;
  /** Height compared with the others. */
  tall?: number;
}
const Label = ({ at: [x, y], children }: { at: Spot; children: string }) => (
  <text
    x={px(x)}
    y={px(y)}
    textAnchor="middle"
    fontSize="13.5"
    fontWeight="700"
    fill="#1E293B"
    stroke="#fff"
    strokeWidth="3.5"
    paintOrder="stroke"
    strokeLinejoin="round"
  >
    {children}
  </text>
);
/** Somebody who stands in the street. */
const citizen = ({ name, girl, shirt, hair, tall = 1 }: Citizen): Member => ({
  name,
  tall,
  draw: ([x, y], size, lit) => (
    <g>
      {lit && (
        <ellipse
          cx={px(x)}
          cy={px(y + (30 - 54 * tall) * size)}
          rx={px(33 * size)}
          ry={px(56 * size * tall)}
          fill={lit}
          fillOpacity="0.2"
          stroke={lit}
          strokeWidth="2.5"
        />
      )}
      <Person
        x={x}
        y={y + 30 * size}
        size={0.77 * size * tall}
        girl={girl}
        shirt={shirt}
        hair={hair}
        left={14}
        right={-14}
      />
      <Label at={[x, y + 30 * size + 17]}>{name}</Label>
    </g>
  ),
});

const Windows = ({
  x,
  y,
  cols,
  rows,
  gap,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
  gap: number;
}) => (
  <g fill="#BAE0FD" stroke="#fff" strokeWidth="1.5" opacity="0.55">
    {Array.from({ length: cols * rows }, (_, i) => (
      <rect
        key={i}
        x={px(x + (i % cols) * gap)}
        y={px(y + Math.floor(i / cols) * 26)}
        width="16"
        height="15"
        rx="2"
      />
    ))}
  </g>
);
/** Large building with a name board. */
const Building = ({
  from,
  to,
  floor,
  high,
  name,
  wall,
  board,
}: {
  from: number;
  to: number;
  floor: number;
  high: number;
  name: string;
  wall: string;
  board: string;
}) => {
  const wide = to - from;
  const cols = Math.max(2, Math.floor((wide - 16) / 30));
  return (
    <g>
      <rect
        x={px(from)}
        y={px(floor - high)}
        width={px(wide)}
        height={px(high)}
        rx="6"
        fill={wall}
        stroke="#94A3B8"
        strokeWidth="1.2"
      />
      <Windows
        x={from + (wide - cols * 30 + 14) / 2}
        y={floor - high + 34}
        cols={cols}
        rows={Math.max(1, Math.floor((high - 60) / 26))}
        gap={30}
      />
      <rect
        x={px((from + to) / 2 - name.length * 4.3 - 9)}
        y={px(floor - high + 7)}
        width={px(name.length * 8.6 + 18)}
        height="21"
        rx="5"
        fill={board}
      />
      <text
        x={px((from + to) / 2)}
        y={px(floor - high + 22)}
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#fff"
      >
        {name}
      </text>
    </g>
  );
};

const people = {
  asha: { name: "Asha", girl: true, shirt: "#0E7490" },
  ravi: { name: "Ravi", shirt: "#2563EB" },
  meena: { name: "Meena", girl: true, shirt: "#BE185D" },
  kabir: { name: "Kabir", shirt: "#B45309" },
} satisfies Record<string, Citizen>;
const four = [people.asha, people.ravi, people.meena, people.kabir].map(
  citizen,
);
const names = ["Asha", "Ravi", "Meena", "Kabir"];
/** The first three belong together, the last one is alone. */
const together = pairsOf(4, (a, b) => a < 3 === b < 3);

/* Question 1 (v). */
export const work = relation({
  title: "x and y work at the same place",
  members: four,
  pairs: together,
  quiet: true,
  place: "row",
  all: "person",
  say: (a, b) =>
    a === b
      ? `${names[a]} works at the same place as ${a % 2 ? "himself" : "herself"}`
      : `${names[a]} works at the same place as ${names[b]}`,
  behind: (x, floor) => {
    const half = (x(1) - x(0)) / 2 - 4;
    const high = floor - 62;
    return (
      <g>
        <Building
          from={x(0) - half}
          to={x(2) + half}
          floor={floor - 6}
          high={high}
          name="Hospital"
          wall="#E0F2FE"
          board="#C0222E"
        />
        <Building
          from={x(3) - half}
          to={x(3) + half}
          floor={floor - 6}
          high={high}
          name="School"
          wall="#FEF3C7"
          board="#B45309"
        />
      </g>
    );
  },
});
export const locality = relation({
  title: "x and y live in the same locality",
  members: four,
  pairs: together,
  quiet: true,
  place: "row",
  all: "person",
  say: (a, b) =>
    a === b
      ? `${names[a]} lives in the same locality as ${a % 2 ? "himself" : "herself"}`
      : `${names[a]} lives in the same locality as ${names[b]}`,
  behind: (x, floor, phone) => {
    const s = phone ? 1.28 : 2.1;
    const home = (i: number, wall: string, roof: string) => (
      <g
        key={i}
        transform={`translate(${px(x(i))} ${px(floor - 8)}) scale(${s})`}
      >
        <rect
          x="-26"
          y="-52"
          width="52"
          height="52"
          fill={wall}
          stroke="#94A3B8"
          strokeWidth="0.8"
        />
        <path d="M-32 -51L0 -76L32 -51Z" fill={roof} />
        <rect x="-19" y="-42" width="11" height="11" fill="#BAE0FD" />
        <rect x="8" y="-42" width="11" height="11" fill="#BAE0FD" />
      </g>
    );
    const sign = (at: number, name: string, tone: string) => (
      <g key={name}>
        <rect
          x={px(at - name.length * 4.2 - 9)}
          y={phone ? 60 : 62}
          width={px(name.length * 8.4 + 18)}
          height="23"
          rx="6"
          fill={tone}
        />
        <text
          x={px(at)}
          y={phone ? 76 : 78}
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#fff"
        >
          {name}
        </text>
      </g>
    );
    return (
      <g>
        {[0, 1, 2].map((i) => home(i, "#ECFDF5", "#15803D"))}
        {home(3, "#EFF6FF", "#1D4ED8")}
        {sign(x(1), "Green Park", "#15803D")}
        {sign(x(3) - (phone ? 6 : 0), "Lake View", "#1D4ED8")}
      </g>
    );
  },
});

const tall = [164, 157, 150];
const kids = ["Dev", "Sara", "Tina"];
export const taller = relation({
  title: "x is exactly 7 cm taller than y",
  members: [
    { name: "Dev", shirt: "#2563EB", tall: 1.12 },
    { name: "Sara", girl: true, shirt: "#C0222E", tall: 1 },
    { name: "Tina", girl: true, shirt: "#7C3AED", tall: 0.88 },
  ].map(citizen),
  pairs: pairsOf(3, (a, b) => tall[a] - tall[b] === 7),
  place: "row",
  all: "person",
  say: (a, b, yes) =>
    yes
      ? `${kids[a]} is 7 cm taller than ${kids[b]}`
      : `${kids[a]} is not 7 cm taller than ${a === b ? "himself" : kids[b]}`,
  behind: (x, floor, phone) => (
    <g>
      <rect
        x="0"
        y={58}
        width="640"
        height={px(floor - 62)}
        fill="#FFF7ED"
        opacity="0.85"
      />
      {tall.map((cm, i) => {
        const y = floor - 104 * (phone ? 0.98 : 1.4) * (1.12 - 0.12 * i);
        const from = x(i) - (phone ? 58 : 92);
        return (
          <g key={cm}>
            <path
              d={`M${px(from)} ${px(y)}H${px(x(i) + 26)}`}
              stroke="#B45309"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
            <text
              x={px(from)}
              y={px(y + 17)}
              textAnchor="start"
              fontSize={phone ? 12 : 13.5}
              fontWeight="700"
              fill="#92400E"
            >
              {phone ? cm : `${cm} cm`}
            </text>
          </g>
        );
      })}
    </g>
  ),
});

const couple = ["Neha", "Arjun", "Mary", "John"];
export const wife = relation({
  title: "x is wife of y",
  members: [
    { name: "Neha", girl: true, shirt: "#C0222E" },
    { name: "Arjun", shirt: "#2563EB" },
    { name: "Mary", girl: true, shirt: "#7C3AED" },
    { name: "John", shirt: "#15803D" },
  ].map(citizen),
  pairs: [
    [0, 1],
    [2, 3],
  ] as Pair[],
  place: "row",
  all: "person",
  say: (a, b, yes) =>
    a === b
      ? `${couple[a]} is not her own wife`
      : `${couple[a]} is ${yes ? "" : "not "}the wife of ${couple[b]}`,
  behind: (x, floor, phone) => (
    <g>
      {[0, 2].map((i) => (
        <Building
          key={i}
          from={x(i) - (phone ? 36 : 62)}
          to={x(i + 1) + (phone ? 36 : 62)}
          floor={floor - 6}
          high={floor - 62}
          name={i ? "Family 2" : "Family 1"}
          wall={i ? "#F5F3FF" : "#FFF1F2"}
          board={i ? "#7C3AED" : "#BE185D"}
        />
      ))}
    </g>
  ),
});
const line = ["Mohan", "Vijay", "Rohan"];
export const father = relation({
  title: "x is father of y",
  members: [
    { name: "Mohan", shirt: "#B45309", hair: "#CBD5E1" },
    { name: "Vijay", shirt: "#2563EB" },
    { name: "Rohan", shirt: "#15803D", tall: 0.74 },
  ].map(citizen),
  pairs: [
    [0, 1],
    [1, 2],
  ] as Pair[],
  place: "row",
  all: "person",
  say: (a, b, yes) =>
    a === b
      ? `${line[a]} is not his own father`
      : `${line[a]} is ${yes ? "" : "not "}the father of ${line[b]}`,
  behind: (x, floor, phone) => (
    <Building
      from={x(0) - (phone ? 46 : 84)}
      to={x(2) + (phone ? 46 : 84)}
      floor={floor - 6}
      high={floor - 62}
      name="Family home"
      wall="#FFFBEB"
      board="#B45309"
    />
  ),
});

/* Pictures for the lesson: one test at a time. */
const trio: Citizen[] = [
  { ...people.asha, tall: 1.12 },
  people.ravi,
  { ...people.meena, tall: 0.88 },
];
const self = (a: number) => (trio[a].girl ? "herself" : "himself");
/** A rule between the three students in front of their school. */
const students = (
  title: string,
  pairs: Pair[],
  yes: string,
  no: string,
  more: Partial<RelationSpec> = {},
): RelationSpec => ({
  title,
  members: trio.map(citizen),
  pairs,
  place: "row",
  all: "student",
  say: (a, b, ok) =>
    `${names[a]} ${ok ? yes : no} ${a === b ? self(a) : names[b]}`,
  behind: (x, floor) => {
    const half = (x(1) - x(0)) / 2 - 4;
    return (
      <Building
        from={x(0) - half}
        to={x(2) + half}
        floor={floor - 6}
        high={floor - 62}
        name="School"
        wall="#FEF3C7"
        board="#B45309"
      />
    );
  },
  ...more,
});
const taking: Pair[] = [
  [0, 1],
  [1, 2],
  [0, 2],
];
const mutual: Pair[] = [
  [0, 1],
  [1, 0],
  [1, 2],
  [2, 1],
];
const isTaller = students(
  "is taller than",
  taking,
  "is taller than",
  "is not taller than",
);
export const reflexiveTest = oneTest(
  0,
  "Reflexive: does everybody have a loop?",
  "An arrow means: knows the name of. Look for a loop at every student.",
  students(
    "knows the name of",
    [...pairsOf(3, (a, b) => a === b), [0, 1], [1, 2]],
    "knows the name of",
    "does not know the name of",
    {
      say: (a, b) =>
        a === b
          ? `${names[a]} knows ${trio[a].girl ? "her" : "his"} own name: a loop`
          : `${names[a]} knows the name of ${names[b]}`,
      done: "Every student has a loop. Reflexive.",
    },
  ),
  isTaller,
);
export const symmetricTest = oneTest(
  1,
  "Symmetric: does every arrow have a way back?",
  "An arrow means: shakes hands with. Look for the way back.",
  students(
    "shakes hands with",
    mutual,
    "shakes hands with",
    "does not shake hands with",
  ),
  students("lent a pen to", [[0, 1]], "lent a pen to", "did not lend a pen to"),
);
export const transitiveTest = oneTest(
  2,
  "Transitive: does every chain have its short way?",
  "An arrow means: is taller than. Look for a chain of two arrows.",
  isTaller,
  students("is a friend of", mutual, "is a friend of", "is not a friend of", {
    show: { chain: [[0, 2]] },
  }),
);
