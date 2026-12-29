"use client";

import React, { useId } from "react";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import {
  Card,
  Field,
  Flag,
  Ground,
  plan,
  polygon,
  Post,
  type Plan,
  type Side,
} from "../../shared/map";
import { BAD, GOOD, Kid, LINK, SECOND, type Spot } from "../../shared/people";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";

/* Fields on a map: areas of triangles with determinants. */

const cap = (v: number) => Math.min(1, Math.max(0, v));
/** Twice the area with its sign: the determinant of the three points. */
export const twice = ([[a, b], [c, d], [e, f]]: Spot[]) =>
  a * (d - f) - b * (c - e) + (c * f - e * d);
const centre = (list: Spot[]): Spot => [
  list.reduce((sum, [x]) => sum + x, 0) / list.length,
  list.reduce((sum, [, y]) => sum + y, 0) / list.length,
];
const pair = ([x, y]: Spot) => `(${num(x)}, ${num(y)})`;
type Range = [number, number];
const SIZE = { desk: [640, 380], hand: [360, 400] } as const;

interface Lot {
  title: string;
  points: Spot[];
  sides: [Side, Side, Side];
  /** Sides on a phone, if there is less room. */
  small?: [Side, Side, Side];
  range: { x: Range; y: Range };
  /** Parts of the box beside the field. */
  cut: { spots: Spot[]; work: string; name: string }[];
}
/** The box around a field, minus the corners. */
export function boxed({ title, points, sides, small, range, cut }: Lot): Story {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [x0, x1, y0, y1] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const box = (x1 - x0) * (y1 - y0);
  const areaOf = (list: Spot[]) =>
    Math.abs(
      list.reduce((sum, [x, y], i) => {
        const [p, q] = list[(i + 1) % list.length];
        return sum + x * q - p * y;
      }, 0),
    ) / 2;
  const area = Math.abs(twice(points)) / 2;
  const last = 2 + cut.length;
  const gone = (v: number) =>
    cut.reduce(
      (sum, { spots }, i) => sum + (v >= i + 3 ? areaOf(spots) : 0),
      0,
    );
  return {
    title,
    control: {
      id: "steps",
      label: "Build the fence, put a box around it, cut the corners",
      min: 0,
      max: last,
      step: 0.05,
      initial: 0,
      display: (v) =>
        v <= 1 ? "Fence" : v <= 2 ? "Box" : `Cut ${Math.ceil(v - 2 - 1e-6)}`,
    },
    readouts: (v) => [
      ["Box", v >= 2 ? `${num(x1 - x0)} × ${num(y1 - y0)} = ${num(box)}` : "–"],
      ["Cut away", v >= 3 ? num(gone(v)) : "–"],
      [
        "Field",
        v >= last ? `${num(box)} − ${num(gone(v))} = ${num(area)}` : "–",
      ],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Boxed({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? SIZE.hand : SIZE.desk;
      const map = plan(range.x, range.y, [0, 0, W, H]);
      const spots = points.map(([x, y]) => map.to(x, y));
      const frame: Spot[] = [
        map.to(x0, y0),
        map.to(x1, y0),
        map.to(x1, y1),
        map.to(x0, y1),
      ];
      const font = phone ? 13 : 15;
      return (
        <>
          <Ground
            map={map}
            size={phone ? 11 : 12.5}
            numbers={map.s < 24 ? 2 : 1}
          />
          {v > 1 && (
            <path
              d={polygon(frame)}
              fill="#BFDBFE"
              fillOpacity="0.45"
              stroke={LINK}
              strokeWidth="3"
              opacity={px(cap(v - 1))}
            />
          )}
          <Field spots={spots} id={id} fence={cap(v)} />
          {cut.map(({ spots: list, work }, i) => {
            const t = cap(v - i - 2);
            if (t <= 0) return null;
            const at = centre(list.map(([x, y]) => map.to(x, y)));
            const away = 1 - 0.12 * t;
            return (
              <g key={work}>
                <path
                  d={polygon(
                    list.map(([x, y]): Spot => {
                      const [a, b] = map.to(x, y);
                      return [
                        at[0] + (a - at[0]) * away,
                        at[1] + (b - at[1]) * away,
                      ];
                    }),
                  )}
                  fill={["#FB923C", "#F472B6", "#A78BFA", "#38BDF8"][i % 4]}
                  fillOpacity={px(0.9 * t)}
                />
                {t > 0.5 && areaOf(list) * map.s ** 2 > 1500 && (
                  <text
                    x={px(at[0])}
                    y={px(at[1] + 5)}
                    textAnchor="middle"
                    fontSize={font}
                    fontWeight="800"
                    fill="#0F172A"
                  >
                    {num(areaOf(list))}
                  </text>
                )}
              </g>
            );
          })}
          {spots.map((at, i) => (
            <g key={i}>
              <Post at={at} />
              <Card
                at={at}
                text={pair(points[i])}
                side={(phone && small ? small : sides)[i]}
                far={24}
                size={font}
              />
            </g>
          ))}
          {v >= last - 0.02 && (
            <Pill
              at={centre(spots)}
              text={`Area ${num(area)}`}
              color={GOOD}
              fill={GOOD}
              size={font + 1}
            />
          )}
        </>
      );
    },
    caption: (v) => {
      if (v < 0.1) return "Three posts stand at the three points.";
      if (v <= 1) return "The fence goes around the field.";
      if (v <= 2)
        return `A box around the field: ${num(x1 - x0)} × ${num(y1 - y0)} = ${num(box)} square units.`;
      const n = Math.min(cut.length, Math.ceil(v - 2 - 1e-6)) - 1;
      return v >= last - 0.02
        ? `What is left is the field: ${num(box)} − ${num(gone(last))} = ${num(area)} square units.`
        : `Cut away the ${cut[n].name}: ${cut[n].work}.`;
    },
  };
}
export const field1i = boxed({
  title: "The triangle field with the corners (1, 0), (6, 0), (4, 3)",
  points: [
    [1, 0],
    [6, 0],
    [4, 3],
  ],
  sides: ["left", "right", "up"],
  small: ["down", "down", "up"],
  range: { x: [-1.5, 8.5], y: [-1.6, 4.6] },
  cut: [
    {
      name: "left corner",
      work: "½ × 3 × 3 = 4.5",
      spots: [
        [1, 0],
        [4, 3],
        [1, 3],
      ],
    },
    {
      name: "right corner",
      work: "½ × 2 × 3 = 3",
      spots: [
        [6, 0],
        [6, 3],
        [4, 3],
      ],
    },
  ],
});
export const field1ii = boxed({
  title: "The triangle field with the corners (2, 7), (1, 1), (10, 8)",
  points: [
    [2, 7],
    [1, 1],
    [10, 8],
  ],
  sides: ["left", "left", "right"],
  small: ["left", "down", "up"],
  range: { x: [-1.4, 12.4], y: [-1, 9.6] },
  cut: [
    {
      name: "large triangle below",
      work: "½ × 9 × 7 = 31.5",
      spots: [
        [1, 1],
        [10, 1],
        [10, 8],
      ],
    },
    {
      name: "thin triangle on the left",
      work: "½ × 1 × 6 = 3",
      spots: [
        [1, 1],
        [2, 7],
        [1, 7],
      ],
    },
    {
      name: "thin triangle on top",
      work: "½ × 8 × 1 = 4",
      spots: [
        [2, 7],
        [10, 8],
        [2, 8],
      ],
    },
    {
      name: "small square",
      work: "1 × 1 = 1",
      spots: [
        [1, 7],
        [2, 7],
        [2, 8],
        [1, 8],
      ],
    },
  ],
});
export const field1iii = boxed({
  title: "The triangle field with the corners (−2, −3), (3, 2), (−1, −8)",
  points: [
    [-2, -3],
    [3, 2],
    [-1, -8],
  ],
  sides: ["left", "right", "left"],
  small: ["left", "up", "down"],
  range: { x: [-6, 7], y: [-9.6, 3.6] },
  cut: [
    {
      name: "upper corner",
      work: "½ × 5 × 5 = 12.5",
      spots: [
        [-2, -3],
        [3, 2],
        [-2, 2],
      ],
    },
    {
      name: "right corner",
      work: "½ × 4 × 10 = 20",
      spots: [
        [-1, -8],
        [3, -8],
        [3, 2],
      ],
    },
    {
      name: "thin corner on the left",
      work: "½ × 1 × 5 = 2.5",
      spots: [
        [-2, -3],
        [-1, -8],
        [-2, -8],
      ],
    },
  ],
});

/* ---------- One corner moves ---------- */

interface Moving {
  title: string;
  still: [Spot, Spot];
  /** The moving corner. */
  move: (k: number) => Spot;
  names: [string, string, string];
  sides: [Side, Side, Side];
  /** Sides on a phone. */
  small?: [Side, Side, Side];
  label: string;
  letter: string;
  k: [min: number, max: number, first: number, step?: number];
  goal: number;
  /** Values of k that solve the question. */
  found: number[];
  range: { x: Range; y: Range };
  tall?: { x: Range; y: Range };
}
export function moving(spec: Moving): Story {
  const { still, move, goal, found, letter } = spec;
  const areaAt = (k: number) =>
    Math.abs(twice([...still, move(k)] as Spot[])) / 2;
  const hit = (k: number) => Math.abs(areaAt(k) - goal) < 0.06;
  return {
    title: spec.title,
    control: {
      id: "k",
      label: spec.label,
      min: spec.k[0],
      max: spec.k[1],
      step: spec.k[3] ?? 0.1,
      initial: spec.k[2],
      display: (k) => `${letter} = ${num(k, 1)}`,
    },
    readouts: (k) => [
      ["Area now", `${num(areaAt(k))} square units`],
      ["We want", goal ? `${goal} square units` : "0: all on one line"],
      [
        "",
        hit(k)
          ? "Yes, this fits!"
          : areaAt(k) > goal
            ? "too large"
            : "too small",
      ],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Moving({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? SIZE.hand : SIZE.desk;
      const view = phone ? (spec.tall ?? spec.range) : spec.range;
      const map = plan(view.x, view.y, [0, 0, W, H]);
      const spots = [...still, move(v)].map(([x, y]) => map.to(x, y));
      const good = hit(v);
      const font = phone ? 13 : 15;
      const [from, to] = [move(spec.k[0]), move(spec.k[1])].map(([x, y]) =>
        map.to(x, y),
      );
      const size = phone ? 0.62 : 0.78;
      const sides = phone ? (spec.small ?? spec.sides) : spec.sides;
      // The child covers a post while it stands there.
      const covered = (i: number) =>
        sides[i] === sides[2] &&
        Math.abs(spots[i][0] - spots[2][0]) < (phone ? 74 : 86);
      return (
        <>
          <Ground
            map={map}
            size={phone ? 11 : 12.5}
            numbers={map.s < 16 ? 4 : map.s < 26 ? 2 : 1}
          />
          <path
            d={`M${from.map(px).join(" ")}L${to.map(px).join(" ")}`}
            stroke="#fff"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d={`M${from.map(px).join(" ")}L${to.map(px).join(" ")}`}
            stroke="#94A3B8"
            strokeWidth="2.4"
            strokeDasharray="7 7"
          />
          <Field
            spots={spots}
            id={id}
            tone={good ? ["#BBF7D0", "#16A34A"] : ["#FDE68A", "#EAB308"]}
            edge={good ? GOOD : "#92400E"}
          />
          {found.map((k) => (
            <Flag key={k} at={map.to(...move(k))} color={GOOD} size={0.9} />
          ))}
          {still.map((point, i) => (
            <g key={i}>
              <Post at={spots[i]} />
              {!covered(i) && (
                <Card
                  at={spots[i]}
                  text={`${spec.names[i]} ${pair(point)}`.trim()}
                  side={sides[i]}
                  far={24}
                  size={font}
                />
              )}
            </g>
          ))}
          <Kid
            at={[spots[2][0], spots[2][1] - 27 * size]}
            name={letter}
            i={1}
            size={size}
            lit={good ? GOOD : undefined}
          />
          <Card
            at={spots[2]}
            text={`${spec.names[2]} ${pair(move(v))}`.trim()}
            side={sides[2]}
            far={
              { down: 24, right: 34, left: 34, up: 60 * size + 16 }[sides[2]]
            }
            near={{ down: 7, right: 20, left: 20, up: 60 * size }[sides[2]]}
            color={good ? GOOD : BAD}
            size={font}
            keep={[0, W]}
          />
          <Pill
            at={[phone ? 70 : 100, 24]}
            text={`Area ${num(areaAt(v))}${good ? " ✓" : ""}`}
            color={good ? GOOD : "#92400E"}
            fill={good ? GOOD : "#fff"}
            size={phone ? 15 : 17}
          />
        </>
      );
    },
    caption: (k) =>
      hit(k)
        ? `${letter} = ${num(k, 1)}: the area is ${goal}. This is ${found.length > 1 ? "one of the two answers" : "the answer"}.`
        : `The child walks on the path. The area is ${num(areaAt(k))}, but we want ${goal}.`,
  };
}
export const field3i = moving({
  title: "Where must the child stand so that the area is 4?",
  still: [
    [4, 0],
    [0, 2],
  ],
  move: (k) => [k, 0],
  names: ["", "", ""],
  sides: ["down", "left", "down"],
  small: ["down", "up", "down"],
  label: "Walk on the x-axis",
  letter: "k",
  k: [-1, 9, 2],
  goal: 4,
  found: [0, 8],
  range: { x: [-2.4, 10.4], y: [-2.4, 5] },
});
export const field3ii = moving({
  title: "Where must the child stand so that the area is 4?",
  still: [
    [-2, 0],
    [0, 4],
  ],
  move: (k) => [0, k],
  names: ["", "", ""],
  sides: ["down", "left", "right"],
  label: "Walk on the y-axis",
  letter: "k",
  k: [-1, 9, 2],
  goal: 4,
  found: [0, 8],
  range: { x: [-8, 8], y: [-1.8, 10.8] },
  tall: { x: [-5.4, 5.4], y: [-1.8, 10.8] },
});
export const field5 = moving({
  title: "Two places give the area 35",
  still: [
    [2, -6],
    [5, 4],
  ],
  move: (k) => [k, 4],
  names: ["", "", ""],
  sides: ["left", "down", "up"],
  label: "Walk along the line y = 4",
  letter: "k",
  k: [-4, 14, 3, 0.2],
  goal: 35,
  found: [-2, 12],
  range: { x: [-6, 16], y: [-7.4, 9.4] },
  tall: { x: [-5.6, 15.6], y: [-8.5, 11] },
});

/* ---------- Question 4: the drone and the straight line ---------- */

interface Drone {
  title: string;
  a: Spot;
  b: Spot;
  /** The drone flies up over this x. */
  x: number;
  heights: [low: number, high: number, first: number];
  hit: number;
  sides: [Side, Side, Side];
  line: string;
  range: { x: Range; y: Range };
  tall?: { x: Range; y: Range };
}
const across = (map: Plan, a: Spot, b: Spot): [Spot, Spot] => {
  const m = (b[1] - a[1]) / (b[0] - a[0]);
  const at = (x: number): Spot => map.to(x, a[1] + m * (x - a[0]));
  return [at(map.x[0]), at(map.x[1])];
};
export function drone(spec: Drone): Story {
  const { a, b, x, hit } = spec;
  const area = (y: number) => Math.abs(twice([a, b, [x, y]])) / 2;
  const good = (y: number) => Math.abs(y - hit) < 0.06;
  return {
    title: spec.title,
    control: {
      id: "y",
      label: "Height y of the drone",
      min: spec.heights[0],
      max: spec.heights[1],
      step: 0.1,
      initial: spec.heights[2],
      display: (y) => num(y, 1),
    },
    readouts: (y) => [
      ["Drone P", `(${x}, ${num(y, 1)})`],
      ["Area of ABP", num(area(y))],
      ["On the line?", good(y) ? "Yes, area 0" : "No"],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Flight({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? SIZE.hand : SIZE.desk;
      const view = phone ? (spec.tall ?? spec.range) : spec.range;
      const map = plan(view.x, view.y, [0, 0, W, H]);
      const [A, B, P] = [a, b, [x, v] as Spot].map(([p, q]) => map.to(p, q));
      const ok = good(v);
      const [p, q] = across(map, a, b);
      const font = phone ? 13 : 15;
      const [low, high] = [
        map.to(x, spec.heights[0])[1],
        map.to(x, spec.heights[1])[1],
      ];
      return (
        <>
          <Ground map={map} tone="#E0F2FE" size={phone ? 11 : 12.5} />
          <path
            d={`M${px(P[0])} ${px(low)}V${px(high)}`}
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
          <Field
            spots={[A, B, P]}
            id={id}
            tone={["#FBCFE8", "#DB2777"]}
            edge="#BE185D"
          />
          <path
            d={`M${p.map(px).join(" ")}L${q.map(px).join(" ")}`}
            stroke={ok ? GOOD : LINK}
            strokeWidth="4"
          />
          {[A, B].map((at, i) => (
            <g key={i}>
              <Post at={at} color={LINK} />
              <Card
                at={at}
                text={`${"AB"[i]} ${pair([a, b][i])}`}
                side={spec.sides[i]}
                far={28}
                color={LINK}
                size={font}
              />
            </g>
          ))}
          <g
            transform={`translate(${px(P[0])} ${px(P[1])}) scale(${phone ? 0.8 : 1})`}
          >
            <path
              d="M-19 -5H19"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M-30 -10h22M8 -10h22"
              stroke="#64748B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect
              x="-10"
              y="-8"
              width="20"
              height="13"
              rx="5"
              fill={ok ? GOOD : BAD}
            />
            <circle cy="0" r="3.6" fill="#fff" />
          </g>
          <Card
            at={P}
            text={`P (${x}, ${num(v, 1)})`}
            side={spec.sides[2] === "up" && v < hit ? "down" : spec.sides[2]}
            far={spec.sides[2] === "up" ? 30 : phone ? 40 : 52}
            near={spec.sides[2] === "up" ? 15 : phone ? 27 : 33}
            color={ok ? GOOD : BAD}
            size={font}
          />
          <Pill
            at={[phone ? W / 2 : 130, 24]}
            text={ok ? `${spec.line} ✓` : `Area ${num(area(v))}`}
            color={ok ? GOOD : "#BE185D"}
            fill={ok ? GOOD : "#fff"}
            size={phone ? 14 : 16}
          />
        </>
      );
    },
    caption: (y) =>
      good(y)
        ? `The triangle is flat: area 0. A, B and P stand on one line: ${spec.line}.`
        : "The drone is beside the line, so the triangle has an area.",
  };
}
export const line4i = drone({
  title: "When is the drone P in one line with A and B?",
  a: [1, 2],
  b: [3, 6],
  x: 5,
  heights: [2, 12, 4],
  hit: 10,
  sides: ["left", "left", "right"],
  line: "y = 2x",
  range: { x: [-6, 14], y: [-0.8, 13] },
  tall: { x: [-2.6, 9], y: [-0.6, 13] },
});
export const line4ii = drone({
  title: "When is the drone P in one line with A and B?",
  a: [3, 1],
  b: [9, 3],
  x: 6,
  heights: [0, 5, 4.5],
  hit: 2,
  sides: ["down", "down", "up"],
  line: "x − 3y = 0",
  range: { x: [-0.6, 12], y: [-0.9, 6.9] },
  tall: { x: [-0.6, 11.4], y: [-3, 9.6] },
});

/* ---------- Question 2: three children on one straight path ---------- */

export const path2: Story = {
  title: "A (a, b + c), B (b, c + a) and C (c, a + b) for b = 1 and c = 4",
  control: {
    id: "a",
    label: "Change the number a",
    min: 0,
    max: 6,
    step: 0.1,
    initial: 5.5,
    display: (a) => num(a, 1),
  },
  readouts: (a) => [
    ["x + y for each child", `a + b + c = ${num(a + 5, 1)}`],
    ["Area of ABC", "0"],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Path({ v }) {
    const { phone } = useLook();
    const [W, H] = phone ? SIZE.hand : SIZE.desk;
    const map = plan(
      phone ? [-1, 10] : [-3.4, 14.4],
      phone ? [-0.8, 12] : [-0.6, 10],
      [0, 0, W, H],
    );
    const sum = v + 5;
    const list: [string, Spot, string][] = [
      ["A", [v, 5], BAD],
      ["B", [1, 4 + v], LINK],
      ["C", [4, v + 1], GOOD],
    ];
    const [p, q] = [map.to(-9, sum + 9), map.to(sum + 9, -9)];
    const size = phone ? 0.6 : 0.72;
    // A and B meet for a = 1.
    const close = Math.abs(v - 1) < 0.8;
    return (
      <>
        <Ground map={map} size={phone ? 11 : 12.5} />
        <path
          d={`M${p.map(px).join(" ")}L${q.map(px).join(" ")}`}
          stroke="#E7C99B"
          strokeWidth="26"
        />
        <path
          d={`M${p.map(px).join(" ")}L${q.map(px).join(" ")}`}
          stroke="#B45309"
          strokeWidth="2.4"
          strokeDasharray="9 8"
        />
        {list.map(([name, [x, y], color], i) => {
          const at = map.to(x, y);
          return (
            <Kid
              key={name}
              at={[at[0], at[1] - 34 * size]}
              name={name}
              i={i + 1}
              shirt={color}
              size={size}
            />
          );
        })}
        {list.map(([name, [x, y], color]) => {
          const at = map.to(x, y);
          return (
            <g key={name}>
              <Post at={at} color={color} />
              {!(name === "B" && close) && (
                <Card
                  at={at}
                  text={`${phone ? "" : `${name} `}${pair([x, y])}`}
                  side={name === "C" ? "left" : "right"}
                  far={phone ? 32 : 40}
                  near={phone ? 16 : 20}
                  color={color}
                  size={phone ? 12.5 : 14}
                />
              )}
            </g>
          );
        })}
      </>
    );
  },
  caption: (a) =>
    `For all three children x + y = ${num(a + 5, 1)}. So they always stand on one straight path.`,
};

/* ---------- Miscellaneous 6: a right triangle ---------- */

export const right6: Story = {
  title: "The rows are the points (x, y), (x + y, y) and (x, x + y)",
  control: {
    id: "x",
    label: "Change x (here y = 3)",
    min: 1,
    max: 5,
    step: 0.1,
    initial: 4,
    display: (x) => num(x, 1),
  },
  readouts: (x) => [
    ["Legs", `y = 3 and x = ${num(x, 1)}`],
    ["Area", `½ × 3 × ${num(x, 1)} = ${num(1.5 * x)}`],
    ["Determinant = 2 × area", `xy = ${num(3 * x)}`],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Right({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? SIZE.hand : SIZE.desk;
    const map = plan(
      phone ? [-0.8, 12.8] : [-3, 14],
      phone ? [-0.6, 12] : [-0.6, 10],
      [0, 0, W, H],
    );
    const points: Spot[] = [
      [v, 3],
      [v + 3, 3],
      [v, v + 3],
    ];
    const spots = points.map(([x, y]) => map.to(x, y));
    const font = phone ? 13 : 15;
    return (
      <>
        <Ground map={map} size={phone ? 11 : 12.5} />
        <Field spots={spots} id={id} />
        <path
          d={`M${px(spots[0][0] + 14)} ${px(spots[0][1])}v-14h-14`}
          fill="none"
          stroke="#92400E"
          strokeWidth="2.4"
        />
        <Card at={spots[0]} text="(x, y)" side="down" far={26} size={font} />
        <Card
          at={spots[1]}
          text="(x + y, y)"
          side="right"
          far={24}
          size={font}
        />
        <Card at={spots[2]} text="(x, x + y)" side="up" far={20} size={font} />
        <Card
          at={[spots[0][0], (spots[0][1] + spots[2][1]) / 2]}
          text="x"
          side="left"
          far={22}
          near={4}
          color={SECOND}
          size={font}
        />
        <Pill
          at={[(spots[0][0] + spots[1][0]) / 2, spots[0][1] - 14]}
          text="y"
          color={SECOND}
          size={font - 1}
        />
      </>
    );
  },
  caption: () =>
    "The field has a right angle. Its legs are x and y, so its area is ½xy. The determinant is two times this area: xy.",
};
