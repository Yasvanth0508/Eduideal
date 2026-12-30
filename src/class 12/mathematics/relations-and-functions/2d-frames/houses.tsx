"use client";

import React, { useId } from "react";
import { useLook } from "../../shared/device";
import { px, type Story } from "../../shared/frames";
import {
  Checks,
  House,
  Kid,
  Lawn,
  Link,
  LINK,
  Mark,
  SECOND,
  type Spot,
} from "../../shared/people";

/* A function sends every child to exactly one house. */

export interface HousesSpec {
  title: string;
  /** Names of the children and of the houses. */
  from: string[];
  to: string[];
  /** Number of the house of each child. */
  map: number[];
  /** The sets go on without end. */
  more?: { from?: "right" | "both"; to?: "right" | "both" };
  /** Says why the last test ends like this. */
  notes?: { one?: string; onto?: string };
  /** The set has more elements than the picture. The tests know them. */
  known?: { one: boolean; onto: boolean };
  /** 0: only the walk. 1: also one-one. 2: one-one and onto. */
  tests?: 0 | 1 | 2;
}
const part = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));
const easy = (t: number) => t * t * (3 - 2 * t);

const testsOf = ({ to, map, known }: HousesSpec) => {
  const guests = to.map((_, h) => map.flatMap((m, i) => (m === h ? [i] : [])));
  const double = guests.findIndex((list) => list.length > 1);
  const empty = guests.findIndex((list) => !list.length);
  return {
    guests,
    double,
    empty,
    one: known?.one ?? double < 0,
    onto: known?.onto ?? empty < 0,
  };
};

function places(n: number, W: number, y: number, room = 0): Spot[] {
  const step = Math.min(108, (W - 20 - room) / n);
  return Array.from({ length: n }, (_, i) => [
    W / 2 + (i - (n - 1) / 2) * step,
    y,
  ]);
}
const Dots = ({ at: [x, y] }: { at: Spot }) => (
  <g fill="#475569">
    {[-9, 0, 9].map((d) => (
      <circle key={d} cx={px(x + d)} cy={px(y)} r="2.6" />
    ))}
  </g>
);

function Street({ spec, v }: { spec: HousesSpec; v: number }) {
  const { phone } = useLook();
  const id = useId().replaceAll(":", "");
  const [W, H] = phone ? [360, 380] : [640, 380];
  const { from, to, map, more = {}, tests = 2 } = spec;
  const { guests, one, onto } = testsOf(spec);
  const side = phone ? 26 : 34;
  const roomTo = more.to ? side * 2 : 0;
  const roomFrom = more.from ? side * 2 : 0;
  const home = places(to.length, W, 104, roomTo);
  const start = places(from.length, W, H - 40, roomFrom);
  const wideTo = to.length > 1 ? home[1][0] - home[0][0] : 100;
  const wideFrom = from.length > 1 ? start[1][0] - start[0][0] : 100;
  const roof = Math.min(1.18, wideTo / (phone ? 47 : 56));
  const most = Math.max(1, ...guests.map((list) => list.length));
  const size = Math.min(
    0.92,
    wideFrom / 50,
    (wideTo + 18) / (46 * most) + 0.12,
  );
  const goal = map.map((h, i): Spot => {
    const list = guests[h];
    const k = list.indexOf(i) - (list.length - 1) / 2;
    return [
      home[h][0] + k * Math.min(44 * size, (wideTo + 14) / list.length),
      home[h][1] + 20 * roof + 34 * size + 4,
    ];
  });
  const walk = from.map((_, i) =>
    easy(part(v, (i / from.length) * 0.72, (i / from.length) * 0.72 + 0.26)),
  );
  const at = start.map(([x, y], i): Spot => [
    x + (goal[i][0] - x) * walk[i],
    y + (goal[i][1] - y) * walk[i],
  ]);
  const state = (h: number) => {
    const list = guests[h];
    if (v > 1 && v <= 2 && list.length > 1) return "double" as const;
    if (v > 2 && !list.length) return "empty" as const;
    if (v > 2) return "full" as const;
    return undefined;
  };
  return (
    <>
      <Lawn
        id={id}
        wide={W}
        high={H}
        ground={phone ? 118 : 120}
        trees={to.length < 5}
      />
      <rect y={H - 74} width={W} height="74" fill="#E2E8F0" opacity="0.65" />
      <path
        d={`M0 ${H - 74}H${W}`}
        stroke="#94A3B8"
        strokeWidth="1.5"
        strokeDasharray="9 7"
      />
      {start.map((p, i) => (
        <path
          key={i}
          d={`M${px(p[0])} ${px(p[1] - 24)}L${px(goal[i][0])} ${px(goal[i][1] + 32 * size)}`}
          stroke={LINK}
          strokeWidth="2"
          strokeDasharray="1 6"
          strokeLinecap="round"
          opacity={walk[i] > 0.02 ? 0.75 : 0.28}
        />
      ))}
      {to.map((name, h) => (
        <House
          key={name}
          at={home[h]}
          name={name}
          i={h}
          size={roof}
          state={state(h)}
        />
      ))}
      {v > 1 &&
        v <= 2 &&
        guests.map((list, h) =>
          list.length > 1 ? (
            <Mark
              key={h}
              at={[home[h][0], home[h][1] - 32 * roof]}
              ok={false}
              size={0.9}
            />
          ) : null,
        )}
      {v > 2 &&
        guests.map((list, h) =>
          h / to.length < v - 2 ? (
            <Mark
              key={h}
              at={[home[h][0], home[h][1] - 32 * roof]}
              ok={list.length > 0}
              size={Math.min(0.9, roof)}
            />
          ) : null,
        )}
      {start.map(([x, y], i) => (
        <g key={i} opacity={px(walk[i])}>
          <circle
            cx={px(x)}
            cy={px(y)}
            r={px(Math.min(17, wideFrom * 0.36))}
            fill="#fff"
            stroke="#94A3B8"
            strokeWidth="1.6"
          />
          <text
            x={px(x)}
            y={px(y + 5)}
            textAnchor="middle"
            fontSize={px(
              Math.min(14, wideFrom / (from[i].length * 0.75 + 0.8)),
            )}
            fontWeight="700"
            fill="#334155"
          >
            {from[i]}
          </text>
        </g>
      ))}
      {from.map((name, i) => (
        <Kid
          key={name}
          at={at[i]}
          name={name}
          i={i}
          size={size}
          mood={v > 1 && v <= 2 && guests[map[i]].length > 1 ? "sad" : "happy"}
        />
      ))}
      {more.to && <Dots at={[W - side * 0.7, 108]} />}
      {more.to === "both" && <Dots at={[side * 0.7, 108]} />}
      {more.from && <Dots at={[W - side * 0.7, H - 38]} />}
      {more.from === "both" && <Dots at={[side * 0.7, H - 38]} />}
      <Checks
        names={["Everybody goes", "One-one", "Onto"]
          .slice(0, tests + 1)
          .map((n) => (phone && tests && n[0] === "E" ? "Rule" : n))}
        results={[null, one, onto].slice(0, tests + 1)}
        now={v}
        wide={W}
      />
    </>
  );
}

export function houses(spec: HousesSpec): Story {
  const { from, to, map, notes = {}, tests = 2 } = spec;
  const { guests, double, empty, one, onto } = testsOf(spec);
  const oneText =
    notes.one ??
    (one
      ? "No house has two children. Different children go to different houses: one-one."
      : `${guests[double].map((i) => from[i]).join(" and ")} go to the same house ${to[double]}: not one-one.`);
  const ontoText =
    notes.onto ??
    (onto
      ? "No house is empty: onto."
      : `Nobody goes to house ${to[empty]}: not onto.`);
  const set = (names: string[]) => `{${names.join(", ")}}`;
  return {
    title: spec.title,
    control: {
      id: "walk",
      label: tests ? "Walk home, then test" : "Walk home",
      min: 0,
      max: tests + 1,
      step: 0.02,
      initial: 0,
      display: (v) =>
        v <= 0.02 ? "Start" : v <= 1 ? "Walk" : v <= 2 ? "One-one?" : "Onto?",
    },
    readouts: (v) =>
      tests
        ? [
            ["One-one (injective)", one, 1.98] as const,
            ["Onto (surjective)", onto, 2.98] as const,
          ]
            .slice(0, tests)
            .map(([name, yes, end]) => [
              name,
              v < end ? "not tested yet" : yes ? "Yes" : "No",
            ])
        : [
            ["Domain: all children", set(from)],
            ["Codomain: all houses", set(to)],
            [
              "Range: houses with a child",
              v < 0.98
                ? "wait for the walk"
                : set(to.filter((_, h) => guests[h].length)),
            ],
          ],
    phone: { view: [0, 0, 360, 380] },
    scene: function Houses({ v }) {
      return <Street spec={spec} v={v} />;
    },
    caption: (v) => {
      if (v <= 0.02) return "Each child is an x. Its house is f(x).";
      if (!tests && v > 0.98)
        return "Every child has exactly one house. So this is a function.";
      if (v <= 1) {
        const i = Math.min(
          from.length - 1,
          Math.floor((v / 0.98) * from.length),
        );
        return `Child ${from[i]} goes to house ${to[map[i]]}, because f(${from[i].replace(/^\((.*)\)$/, "$1")}) = ${to[map[i]]}.`;
      }
      return v <= 2 ? oneText : ontoText;
    },
  };
}

/** Two rules on the same children: do the arrows end in the same house? */
export function twoRules(spec: {
  title: string;
  from: string[];
  to: string[];
  f: number[];
  g: number[];
}): Story {
  const { from, to, f, g } = spec;
  return {
    title: spec.title,
    control: {
      id: "rules",
      label: "Draw f, then g, then compare",
      min: 0,
      max: 3,
      step: 0.02,
      initial: 0,
      display: (v) =>
        v <= 0.02 ? "Start" : v <= 1 ? "Rule f" : v <= 2 ? "Rule g" : "Compare",
    },
    readouts: (v) => {
      const show = (map: number[], ready: boolean) =>
        ready ? map.map((h) => to[h]).join(", ") : "not drawn yet";
      return [
        ["Values of f", show(f, v >= 0.98)],
        ["Values of g", show(g, v >= 1.98)],
      ];
    },
    phone: { view: [0, 0, 360, 380] },
    scene: function Rules({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 380] : [640, 380];
      const home = places(to.length, W, 122);
      const kids = places(from.length, W, H - 46);
      const lines = (map: number[], color: string, shift: number, t: number) =>
        map.map((h, i) => (
          <Link
            key={i}
            from={[kids[i][0] + shift, kids[i][1] - 34]}
            to={[home[h][0] + shift, home[h][1] + 28]}
            color={color}
            thick={3.6}
            trim={2}
            grow={part(t, i / from.length, (i + 1) / from.length)}
          />
        ));
      return (
        <>
          <Lawn id={id} wide={W} high={H} ground={138} />
          {to.map((name, h) => (
            <House
              key={name}
              at={home[h]}
              name={name}
              i={h}
              size={phone ? 1.05 : 1.25}
              state={v > 2 && f.includes(h) ? "full" : undefined}
            />
          ))}
          {lines(f, LINK, -5, v)}
          {lines(g, SECOND, 5, v - 1)}
          {from.map((name, i) => (
            <Kid key={name} at={kids[i]} name={name} i={i} size={0.98} />
          ))}
          {from.map((name, i) =>
            v - 2 > (i + 0.5) / from.length ? (
              <Mark
                key={name}
                at={[kids[i][0] + 26, kids[i][1] - 26]}
                ok={f[i] === g[i]}
              />
            ) : null,
          )}
          <Checks
            names={["f", "g", "Equal"]}
            results={[null, null, f.every((h, i) => h === g[i])]}
            now={v}
            wide={W}
          />
        </>
      );
    },
    caption: (v) => {
      if (v <= 0.02)
        return "Four children, four houses, and two rules f and g.";
      const at = (t: number) =>
        Math.min(from.length - 1, Math.floor(t * from.length));
      if (v <= 1) return `Blue: f(${from[at(v)]}) = ${to[f[at(v)]]}.`;
      if (v <= 2) return `Violet: g(${from[at(v - 1)]}) = ${to[g[at(v - 1)]]}.`;
      return "For every child both arrows end at the same house. So f = g.";
    },
  };
}

/* ---------- The frames of the exercises ---------- */

export const naturalSquare = houses({
  title: "f: N → N, f(x) = x²",
  from: ["1", "2", "3"],
  to: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  map: [0, 3, 8],
  more: { from: "right", to: "right" },
});
export const integerSquare = houses({
  title: "f: Z → Z, f(x) = x²",
  from: ["−2", "−1", "0", "1", "2"],
  to: ["−1", "0", "1", "2", "3", "4"],
  map: [5, 2, 1, 2, 5],
  more: { from: "both", to: "both" },
  notes: { one: "−1 and 1 go to the same house 1: not one-one." },
});
export const naturalCube = houses({
  title: "f: N → N, f(x) = x³",
  from: ["1", "2"],
  to: ["1", "2", "3", "4", "5", "6", "7", "8"],
  map: [0, 7],
  more: { from: "right", to: "right" },
});
export const integerCube = houses({
  title: "f: Z → Z, f(x) = x³",
  from: ["−2", "−1", "0", "1", "2"],
  to: ["−8", "−2", "−1", "0", "1", "2", "8"],
  map: [0, 2, 3, 4, 6],
  more: { from: "both", to: "both" },
  notes: {
    onto: "Nobody goes to house 2, because no integer has the cube 2: not onto.",
  },
});
export const threeToFour = houses({
  title: "f = {(1, 4), (2, 5), (3, 6)}",
  from: ["1", "2", "3"],
  to: ["4", "5", "6", "7"],
  map: [0, 1, 2],
});
export const swap = houses({
  title: "f(a, b) = (b, a)",
  from: ["(1, x)", "(1, y)", "(1, z)", "(2, x)", "(2, y)", "(2, z)"],
  to: ["(x, 1)", "(x, 2)", "(y, 1)", "(y, 2)", "(z, 1)", "(z, 2)"],
  map: [0, 2, 4, 1, 3, 5],
});
export const halves = houses({
  title: "f(n) = (n + 1)/2 for odd n and n/2 for even n",
  from: ["1", "2", "3", "4", "5", "6", "7", "8"],
  to: ["1", "2", "3", "4"],
  map: [0, 0, 1, 1, 2, 2, 3, 3],
  more: { from: "right", to: "right" },
});
export const equalRules = twoRules({
  title: "f(x) = x² − x and g(x) = 2|x − 1/2| − 1",
  from: ["−1", "0", "1", "2"],
  to: ["−4", "−2", "0", "2"],
  f: [3, 2, 2, 3],
  g: [3, 2, 2, 3],
});
/* Pictures for the lesson. */
export const goingHome = houses({
  title: "A function: every child goes to exactly one house",
  from: ["1", "2", "3", "4"],
  to: ["a", "b", "c", "d"],
  map: [1, 1, 0, 3],
  tests: 0,
});
export const oneOnly = houses({
  title: "One-one: no house has two children",
  tests: 1,
  from: ["1", "2", "3"],
  to: ["a", "b", "c", "d"],
  map: [1, 0, 3],
});
export const bothKinds = houses({
  title: "One-one and onto",
  from: ["1", "2", "3", "4"],
  to: ["a", "b", "c", "d"],
  map: [1, 0, 3, 2],
});
