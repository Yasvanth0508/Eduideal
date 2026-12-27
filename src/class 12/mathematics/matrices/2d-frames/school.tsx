"use client";

import React, { useId } from "react";
import { around, bow } from "../../shared/angle";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { Words } from "../../shared/graph-math";
import { show, type Matrix } from "../../shared/matrix";
import {
  BAD,
  GOOD,
  Kid,
  Lawn,
  LINK,
  Mark,
  SECOND,
  type Spot,
} from "../../shared/people";
import {
  Pill,
  search,
  Slice,
} from "../../inverse-trigonometric-functions/2d-frames/fair";

const part = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));
const easy = (t: number) => t * t * (3 - 2 * t);
const list = (n: number) => Array.from({ length: n }, (_, i) => i);
const rupees = (n: number) => `₹ ${Math.round(n).toLocaleString("en-IN")}`;

/* ---------- Exercise 3.1, question 1: find a seat ---------- */

const CLASS: Matrix = [
  [2, 5, 19, -7],
  [35, -2, "5/2", 12],
  ["√3", 1, -5, 17],
];
const WANTED: [number, number][] = [
  [1, 3],
  [2, 1],
  [3, 3],
  [2, 4],
  [2, 3],
];
export const seats: Story = {
  title: "The seat in row i and column j",
  control: {
    id: "seat",
    label: "Count rows, columns and seats, then find five seats",
    min: 0,
    max: 7,
    step: 0.05,
    initial: 0,
    display: (v) =>
      v <= 1
        ? "Rows"
        : v <= 2
          ? "Columns"
          : `a${WANTED[Math.min(4, Math.ceil(v - 1e-6) - 3)].join("")}`,
  },
  readouts: () => [
    ["Order", "3 × 4"],
    ["Number of seats", "3 × 4 = 12"],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Seats({ v }) {
    const { phone } = useLook();
    const [W, H] = phone ? [360, 400] : [640, 380];
    const [w, h] = phone ? [74, 98] : [118, 92];
    const [x0, y0] = phone ? [50, 66] : [118, 70];
    const now = Math.min(6, Math.max(0, Math.ceil(v - 1e-6) - 1));
    const t = v <= 0 ? 0 : v - now;
    const [i, j] = now > 1 ? WANTED[now - 2] : [0, 0];
    const [cx, cy] = [x0 + (j - 0.5) * w, y0 + (i - 0.5) * h];
    return (
      <>
        <rect width={W} height={H} fill="#EFF6FF" />
        <rect y={y0 + 3 * h + 4} width={W} height={H} fill="#D6C2A5" />
        {now === 0 && v > 0 && (
          <rect
            x={x0}
            y={px(y0 + Math.min(2, Math.floor(t * 3)) * h)}
            width={4 * w}
            height={h}
            fill={LINK}
            opacity="0.2"
          />
        )}
        {now === 1 && (
          <rect
            x={px(x0 + Math.min(3, Math.floor(t * 4)) * w)}
            y={y0}
            width={w}
            height={3 * h}
            fill="#DB2777"
            opacity="0.18"
          />
        )}
        {now > 1 && (
          <g>
            <rect
              x={x0}
              y={y0 + (i - 1) * h}
              width={px((j - 0.1) * w)}
              height={h}
              fill={LINK}
              opacity="0.2"
            />
            <rect
              x={x0 + (j - 1) * w}
              y={y0}
              width={w}
              height={px((i - 0.1) * h)}
              fill="#DB2777"
              opacity="0.18"
            />
          </g>
        )}
        {CLASS.map((row, r) => (
          <g key={r}>
            <Words
              x={x0 - (phone ? 25 : 40)}
              y={y0 + (r + 0.5) * h + 5}
              size={phone ? 12.5 : 15}
              color={r + 1 === i ? LINK : "#475569"}
            >
              {phone ? String(r + 1) : `row ${r + 1}`}
            </Words>
            {row.map((entry, c) => {
              const lit = now > 1 && r + 1 === i && c + 1 === j;
              const [x, y] = [x0 + (c + 0.5) * w, y0 + (r + 0.5) * h];
              return (
                <g key={c}>
                  <Kid
                    at={[x, y - (phone ? 14 : 10)]}
                    name={show(entry)}
                    i={r * 4 + c}
                    size={phone ? 0.94 : 0.98}
                    lit={lit ? GOOD : undefined}
                  />
                  <path
                    d={`M${px(x - 27)} ${px(y + (phone ? 16 : 20))}h54v7h-54Z`}
                    fill="#B45309"
                  />
                </g>
              );
            })}
          </g>
        ))}
        {list(4).map((c) => (
          <Words
            key={c}
            x={x0 + (c + 0.5) * w}
            y={y0 - 14}
            size={phone ? 12.5 : 15}
            color={c + 1 === j ? "#DB2777" : "#475569"}
          >
            {phone ? String(c + 1) : `column ${c + 1}`}
          </Words>
        ))}
        {phone && (
          <Words x={W / 2} y={22} size={12.5} color="#475569">
            column →
          </Words>
        )}
        {now > 1 && t > 0.5 && (
          <Pill
            at={[cx, cy + (phone ? 36 : 36)]}
            text={`a${i}${j} = ${show(CLASS[i - 1][j - 1])}`}
            color={GOOD}
            fill={GOOD}
            size={phone ? 11.5 : 14}
          />
        )}
      </>
    );
  },
  caption: (v) => {
    if (v <= 0.02) return "Twelve children sit in a class. Each has a number.";
    if (v <= 1) return "Count the rows from the top: 1, 2, 3.";
    if (v <= 2)
      return "Count the columns from the left: 1, 2, 3, 4. The order is 3 × 4.";
    const [i, j] = WANTED[Math.min(4, Math.ceil(v - 1e-6) - 3)];
    return `a${i}${j}: first go down to row ${i}, then right to column ${j}. There stands ${show(CLASS[i - 1][j - 1])}.`;
  },
};

/* ---------- Questions 2 and 3: chairs in rows ---------- */

const divisors = (n: number) =>
  list(n)
    .map((i) => i + 1)
    .filter((d) => n % d === 0);
export function chairsIn(first: number, second: number): Story {
  const ways = [
    ...divisors(first).map((m): [number, number, number] => [
      first,
      m,
      first / m,
    ]),
    ...divisors(second).map((m): [number, number, number] => [
      second,
      m,
      second / m,
    ]),
  ];
  return {
    title: `${first} chairs, and then ${second} chairs`,
    control: {
      id: "way",
      label: "Try all ways to make full rows",
      min: 1,
      max: ways.length,
      step: 1,
      initial: 1,
      display: (v) => {
        const [, m, n] = ways[Math.round(v) - 1];
        return `${m} × ${n}`;
      },
    },
    readouts: (v) => {
      const [all, m, n] = ways[Math.round(v) - 1];
      return [
        ["Chairs", String(all)],
        ["Order", `${m} × ${n}`],
        [`Ways for ${all}`, String(divisors(all).length)],
      ];
    },
    phone: { view: [0, 0, 360, 380] },
    scene: function Chairs({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 380] : [640, 380];
      const [all, m, n] =
        ways[Math.min(ways.length, Math.max(1, Math.round(v))) - 1];
      const [left, top, wide, high] = phone
        ? [40, 66, 306, 296]
        : [70, 66, 540, 296];
      const size = Math.min(wide / n, high / m, 62);
      const x0 = left + (wide - n * size) / 2;
      const y0 = top + (high - m * size) / 2;
      return (
        <>
          <Lawn id={id} wide={W} high={H} ground={40} trees={false} />
          <Pill
            at={[W / 2, 28]}
            text={`${all} chairs: ${m} ${m === 1 ? "row" : "rows"} with ${n}`}
            color={all === first ? LINK : SECOND}
            size={phone ? 14 : 16}
          />
          {list(m).map((r) =>
            list(n).map((c) => {
              const s = size / 44;
              return (
                <g
                  key={`${r}-${c}`}
                  transform={`translate(${px(x0 + (c + 0.5) * size)} ${px(y0 + (r + 0.5) * size)}) scale(${px(s)})`}
                >
                  <path
                    d="M-13 -17h26v18h-26Z"
                    fill={all === first ? "#60A5FA" : "#A78BFA"}
                    stroke="#1E293B"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M-15 1h30v7h-30Z"
                    fill={all === first ? "#2563EB" : "#7C3AED"}
                  />
                  <path d="M-12 8v9M12 8v9" stroke="#1E293B" strokeWidth="3" />
                </g>
              );
            }),
          )}
          <Kid
            at={[phone ? 22 : 34, H - 32]}
            name={String(m)}
            i={0}
            size={phone ? 0.6 : 0.86}
          />
        </>
      );
    },
    caption: (v) => {
      const [all, m, n] =
        ways[Math.min(ways.length, Math.max(1, Math.round(v))) - 1];
      return divisors(all).length === 2
        ? `${all} is a prime number. Only one row or one column is possible: ${m} × ${n}.`
        : `${m} × ${n} = ${all}. All rows are full, so ${m} × ${n} is a possible order.`;
    },
  };
}
export const chairs24 = chairsIn(24, 13);
export const chairs18 = chairsIn(18, 5);

/* ---------- Question 8: a square photo ---------- */

export const photo: Story = {
  title: "When is the group a square?",
  control: {
    id: "n",
    label: "Children in each row (n)",
    min: 1,
    max: 6,
    step: 1,
    initial: 2,
  },
  readouts: (v) => [
    ["Rows m", "4"],
    ["Columns n", String(Math.round(v))],
    ["Square?", Math.round(v) === 4 ? "Yes, m = n" : "No"],
  ],
  phone: { view: [0, 0, 360, 380] },
  scene: function Photo({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 380] : [640, 380];
    const n = Math.round(v);
    const s = phone ? 54 : 68;
    const [x0, y0] = [W / 2 - (n * s) / 2, 76];
    const good = n === 4;
    return (
      <>
        <Lawn id={id} wide={W} high={H} ground={90} trees={!phone} />
        <rect
          x={px(x0 - 12)}
          y={y0 - 14}
          width={px(n * s + 24)}
          height={4 * s + 24}
          rx="8"
          fill="#fff"
          fillOpacity="0.55"
          stroke={good ? GOOD : "#B45309"}
          strokeWidth="8"
        />
        {list(4).map((r) =>
          list(n).map((c) => (
            <Kid
              key={`${r}-${c}`}
              at={[x0 + (c + 0.5) * s, y0 + (r + 0.5) * s]}
              name={`${r + 1}${c + 1}`}
              i={r * 2 + c}
              size={phone ? 0.74 : 0.92}
            />
          )),
        )}
        <Pill
          at={[W / 2, 32]}
          text={good ? "m = n = 4: square" : `m = 4, n = ${n}`}
          color={good ? GOOD : "#B45309"}
          fill={good ? GOOD : "#fff"}
          size={16}
        />
      </>
    );
  },
  caption: (v) =>
    Math.round(v) === 4
      ? "4 rows and 4 columns: a square matrix."
      : Math.round(v) < 4
        ? "More rows than columns: m > n. This is not a square."
        : "Fewer rows than columns: m < n. This is not a square.",
};

/* ---------- Question 10: nine lamps ---------- */

export const lamps: Story = {
  title: "Nine lamps, each on or off",
  control: {
    id: "lamps",
    label: "Number of lamps that we decide",
    min: 0,
    max: 9,
    step: 1,
    initial: 0,
  },
  readouts: (v) => [
    ["Lamps", String(Math.round(v))],
    [
      "Different pictures",
      `2${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.round(v)]} = ${2 ** Math.round(v)}`,
    ],
  ],
  phone: { view: [0, 0, 360, 380] },
  scene: function Lamps({ v }) {
    const { phone } = useLook();
    const [W, H] = phone ? [360, 380] : [640, 380];
    const k = Math.round(v);
    const s = phone ? 84 : 98;
    const [x0, y0] = [phone ? 54 : 56, phone ? 22 : 42];
    const on = [1, 0, 1, 1, 0, 0, 1, 1, 0];
    return (
      <>
        <rect width={W} height={H} fill="#172554" />
        {list(9).map((i) => {
          const [x, y] = [
            x0 + ((i % 3) + 0.5) * s,
            y0 + (Math.floor(i / 3) + 0.5) * s,
          ];
          const seen = i < k;
          const lit = seen && on[i] === 1;
          return (
            <g key={i}>
              <rect
                x={px(x - s / 2 + 4)}
                y={px(y - s / 2 + 4)}
                width={s - 8}
                height={s - 8}
                rx="13"
                fill={seen ? "#1E3A8A" : "#0F1B42"}
                stroke={seen ? "#93C5FD" : "#334155"}
                strokeWidth="2"
                strokeDasharray={seen ? undefined : "5 5"}
              />
              {lit && (
                <circle
                  cx={px(x)}
                  cy={px(y - 6)}
                  r="33"
                  fill="#FDE047"
                  opacity="0.28"
                />
              )}
              {seen && (
                <g transform={`translate(${px(x)} ${px(y - 6)})`}>
                  <path
                    d="M0 -23a17 17 0 0 1 9 31v6h-18v-6a17 17 0 0 1 9 -31Z"
                    fill={lit ? "#FDE047" : "#CBD5E1"}
                    stroke="#0F172A"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M-8 18h16M-6 23h12"
                    stroke="#94A3B8"
                    strokeWidth="3"
                  />
                </g>
              )}
              <text
                x={px(x)}
                y={px(y + s / 2 - 12)}
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill={seen ? "#fff" : "#475569"}
              >
                {seen ? on[i] : "?"}
              </text>
            </g>
          );
        })}
        {phone ? (
          <text
            x={W / 2}
            y={H - 50}
            textAnchor="middle"
            fontSize="20"
            fontWeight="800"
            fill="#FDE047"
          >
            {`${
              k
                ? list(k)
                    .map(() => "2")
                    .join("·")
                : "1"
            } = ${2 ** k}`}
          </text>
        ) : (
          <g>
            {list(9).map((i) => (
              <g key={i} opacity={i < k ? 1 : 0.25}>
                <rect
                  x={px(380 + i * 26)}
                  y={px(286 - i * 20)}
                  width="22"
                  height={px(24 + i * 20)}
                  rx="4"
                  fill="#38BDF8"
                />
              </g>
            ))}
            <text
              x={496}
              y={84}
              textAnchor="middle"
              fontSize="42"
              fontWeight="800"
              fill="#FDE047"
            >
              {2 ** k}
            </text>
            <text
              x={496}
              y={114}
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fill="#E2E8F0"
            >
              different pictures
            </text>
            <text
              x={496}
              y={344}
              textAnchor="middle"
              fontSize="17"
              fontWeight="700"
              fill="#E2E8F0"
            >
              {k
                ? list(k)
                    .map(() => "2")
                    .join(" × ")
                : "no lamp yet"}
            </text>
          </g>
        )}
      </>
    );
  },
  caption: (v) => {
    const k = Math.round(v);
    return k === 0
      ? "Each place of the 3 × 3 matrix is a lamp: 1 is on, 0 is off."
      : k === 9
        ? "Nine lamps, two choices each: 2 multiplied nine times is 512."
        : `Every new lamp doubles the number of pictures: now ${2 ** k}.`;
  },
};

/* ---------- Exercise 3.2, question 13 and 18: turning ---------- */

export const twoTurns: Story = {
  title: "F(x) F(y) = F(x + y): turn by y, then by x",
  control: {
    id: "turn",
    label: "Turn the windmill twice",
    min: 0,
    max: 2,
    step: 0.02,
    initial: 0,
    display: (v) => (v <= 0.02 ? "Start" : v <= 1 ? "F(y)" : "F(x)"),
  },
  readouts: (v) => [
    ["First turn y", "40°"],
    ["Second turn x", "65°"],
    [
      "Turned so far",
      `${num(40 * part(v, 0, 0.95) + 65 * part(v, 1, 1.95), 0)}°`,
    ],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Turning({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 400] : [640, 380];
    const hub: Spot = phone ? [180, 188] : [250, 188];
    const R = phone ? 118 : 132;
    const one = 40 * easy(part(v, 0, 0.95));
    const two = 65 * easy(part(v, 1, 1.95));
    const now = one + two;
    const font = phone ? 14 : 16;
    const arrow = (deg: number, color: string, wide: number, ghost = false) => {
      const tip = around(hub, R, deg);
      const [a, b] = [
        around(hub, R - 20, deg + 5),
        around(hub, R - 20, deg - 5),
      ];
      return (
        <g opacity={ghost ? 0.35 : 1}>
          <path
            d={`M${hub.join(" ")}L${around(hub, R - 16, deg)
              .map(px)
              .join(" ")}`}
            stroke={color}
            strokeWidth={wide}
            strokeLinecap="round"
          />
          <path
            d={`M${tip.map(px).join(" ")}L${a.map(px).join(" ")}L${b.map(px).join(" ")}Z`}
            fill={color}
          />
        </g>
      );
    };
    return (
      <>
        <Lawn
          id={id}
          wide={W}
          high={H}
          ground={hub[1] + R + 8}
          trees={!phone}
        />
        <path
          d={`M${hub[0] - 26} ${hub[1] + R + 24}L${hub[0] - 11} ${hub[1]}h22L${hub[0] + 26} ${hub[1] + R + 24}Z`}
          fill="#F1F5F9"
          stroke="#94A3B8"
          strokeWidth="2"
        />
        {list(4).map((i) => {
          const a = now + i * 90;
          const [p, q, r] = [
            around(hub, 16, a),
            around(hub, R - 22, a - 9),
            around(hub, R - 22, a + 9),
          ];
          return (
            <path
              key={i}
              d={`M${p.map(px).join(" ")}L${q.map(px).join(" ")}L${r.map(px).join(" ")}Z`}
              fill={i ? "#E2E8F0" : "#FCA5A5"}
              stroke="#64748B"
              strokeWidth="1.6"
            />
          );
        })}
        <circle
          cx={hub[0]}
          cy={hub[1]}
          r={R}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.8"
          strokeDasharray="4 7"
        />
        {arrow(0, "#475569", 3.4, true)}
        {one > 0.5 && arrow(one, LINK, 4)}
        {two > 0.5 && arrow(now, SECOND, 4)}
        <Slice
          at={hub}
          r={58}
          to={one}
          color={LINK}
          name={one > 20 ? "y" : undefined}
          size={font}
        />
        <Slice
          at={hub}
          r={78}
          from={one}
          to={now}
          color={SECOND}
          name={two > 20 ? "x" : undefined}
          size={font}
        />
        {v > 1.96 && (
          <path
            d={bow(hub, R + 12, 0, 105)}
            fill="none"
            stroke={GOOD}
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}
        <circle
          cx={hub[0]}
          cy={hub[1]}
          r="9"
          fill="#C0222E"
          stroke="#fff"
          strokeWidth="2.4"
        />
        {(
          [
            ["F(y): turn by y", LINK, v > 0.02],
            ["F(x): turn by x", SECOND, v > 1.02],
            ["together F(x + y)", GOOD, v > 1.96],
          ] as [string, string, boolean][]
        ).map(([text, color, on], i) => (
          <g key={text} opacity={on ? 1 : 0.35}>
            {phone ? (
              i < 2 ? (
                <Pill
                  at={[i ? 268 : 92, 24]}
                  text={text}
                  color={color}
                  size={13}
                />
              ) : (
                <Pill
                  at={[W / 2, H - 22]}
                  text={text}
                  color={color}
                  fill={color}
                  size={14}
                />
              )
            ) : (
              <Pill
                at={[524, 108 + i * 54]}
                text={text}
                color={color}
                fill={i === 2 ? color : "#fff"}
                size={16}
              />
            )}
          </g>
        ))}
      </>
    );
  },
  caption: (v) =>
    v <= 0.02
      ? "The matrix F(x) turns every arrow by the angle x."
      : v <= 1
        ? "First F(y): the windmill turns by y."
        : v < 1.96
          ? "Then F(x): it turns further by x."
          : "Together it has turned by x + y. This is exactly F(x + y).",
};
export const halfTurn: Story = {
  title: "I + A = (I − A) times a turn by α",
  control: {
    id: "alpha",
    label: "Angle α",
    min: 10,
    max: 90,
    step: 5,
    initial: 60,
    unit: "°",
  },
  readouts: (v) => {
    const t = Math.tan((v * Math.PI) / 360);
    return [
      ["t = tan(α/2)", num(t, 3)],
      ["I − A", `[1, ${num(t)}; −${num(t)}, 1]`],
      ["I + A", `[1, −${num(t)}; ${num(t)}, 1]`],
    ];
  },
  phone: { view: [0, 0, 360, 380] },
  scene: function HalfTurn({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 380] : [640, 380];
    const t = Math.tan((v * Math.PI) / 360);
    const u = phone ? 128 : 146;
    const hub: Spot = phone ? [116, 200] : [210, 200];
    const [cx, cy] = hub;
    const font = phone ? 13 : 15.5;
    const start: Spot = [cx + u, cy + t * u];
    const goal: Spot = [cx + u, cy - t * u];
    const long = Math.hypot(u, t * u);
    const line = (to: Spot, color: string) => (
      <g>
        <path
          d={`M${cx} ${cy}L${to.map(px).join(" ")}`}
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle
          cx={px(to[0])}
          cy={px(to[1])}
          r="8"
          fill={color}
          stroke="#fff"
          strokeWidth="2.4"
        />
      </g>
    );
    const wide = phone ? 8 : 12;
    return (
      <>
        <defs>
          <clipPath id={id}>
            <rect width={W} height={H} />
          </clipPath>
        </defs>
        <rect width={W} height={H} fill="#F0F7FF" />
        <g stroke="#D7E5F4" clipPath={`url(#${id})`}>
          {list(17).map((i) => (
            <React.Fragment key={i}>
              <path d={`M${px(cx + (i - 6) * (u / 4))} 0V${H}`} />
              <path d={`M0 ${px(cy + (i - 8) * (u / 4))}H${W}`} />
            </React.Fragment>
          ))}
        </g>
        <path
          d={`M16 ${cy}H${W - 16}M${cx} 16V${H - 16}`}
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        <path
          d={`M${cx + u} ${px(start[1])}V${px(goal[1])}`}
          stroke="#94A3B8"
          strokeWidth="2.4"
          strokeDasharray="6 5"
        />
        <path
          d={bow(hub, long, -v / 2, v / 2)}
          fill="none"
          stroke={GOOD}
          strokeWidth="3.6"
        />
        <Slice
          at={hub}
          r={phone ? 42 : 54}
          from={-v / 2}
          to={0}
          color={LINK}
          name="α/2"
          size={font}
          out={20}
        />
        <Slice
          at={hub}
          r={phone ? 42 : 54}
          to={v / 2}
          color={SECOND}
          name="α/2"
          size={font}
          out={20}
        />
        {line(start, LINK)}
        {line(goal, SECOND)}
        <Pill
          at={[start[0] + wide + 8, start[1] + 14]}
          text={phone ? "I − A" : "I − A: (1, −t)"}
          color={LINK}
          size={font}
          anchor="start"
        />
        <Pill
          at={[goal[0] + wide + 8, goal[1] - 14]}
          text={phone ? "I + A" : "I + A: (1, t)"}
          color={SECOND}
          size={font}
          anchor="start"
        />
        <Words
          x={cx + u / 2}
          y={cy + (phone ? 17 : 19)}
          size={font}
          color="#334155"
        >
          1
        </Words>
      </>
    );
  },
  caption: (v) =>
    `The first column of I − A is the blue arrow. The turn by α = ${num(v, 0)}° brings it exactly to the first column of I + A.`,
};

/* ---------- Question 19: two savings bonds ---------- */

export function bonds(goal: number): Story {
  const answer = (30000 * 7 - goal * 100) / 2;
  return {
    title: `Interest of ${rupees(goal)} in a year`,
    control: {
      id: "x",
      label: "Money in the first bond (5 %)",
      min: 0,
      max: 30000,
      step: 1000,
      initial: 24000,
      display: rupees,
    },
    readouts: (x) => [
      ["First bond: 5 %", rupees(x * 0.05)],
      ["Second bond: 7 %", rupees((30000 - x) * 0.07)],
      ["Interest together", rupees(x * 0.05 + (30000 - x) * 0.07)],
    ],
    phone: { view: [0, 0, 360, 420] },
    scene: function Bonds({ v: x }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 420] : [640, 380];
      const y = 30000 - x;
      const total = x * 0.05 + y * 0.07;
      const good = Math.abs(total - goal) < 1;
      const floor = phone ? 296 : 282;
      const pile = (
        cx: number,
        money: number,
        color: string,
        rate: string,
        kid: number,
      ) => {
        const coins = Math.round(money / 1000);
        const cols = phone ? 3 : 4;
        const step = phone ? 27 : 30;
        return (
          <g key={rate}>
            {list(coins).map((i) => (
              <g
                key={i}
                transform={`translate(${px(cx + ((i % cols) - (cols - 1) / 2) * step)} ${px(floor - 8 - Math.floor(i / cols) * (phone ? 13.5 : 15))})`}
              >
                <ellipse rx={step * 0.47} ry="6.4" cy="3.4" fill="#B45309" />
                <ellipse
                  rx={step * 0.47}
                  ry="6.4"
                  fill="#FBBF24"
                  stroke="#B45309"
                  strokeWidth="1.2"
                />
              </g>
            ))}
            <Kid
              at={[cx + (phone ? -72 : -96), floor - 24]}
              name={rate}
              i={kid}
              size={phone ? 0.72 : 1}
              shirt={color}
            />
            <Words x={cx} y={floor + 27} size={phone ? 14 : 17} color={color}>
              {rupees(money)}
            </Words>
          </g>
        );
      };
      const [left, wide, top] = phone ? [20, 320, 362] : [120, 400, 326];
      const place = (n: number) => left + ((n - 1500) / 600) * wide;
      return (
        <>
          <Lawn id={id} wide={W} high={H} ground={floor - 10} trees={false} />
          <rect
            y={floor + 8}
            width={W}
            height={H}
            fill="#F8FAFC"
            opacity="0.7"
          />
          {pile(phone ? 112 : 196, x, LINK, "5%", 0)}
          {pile(phone ? 290 : 476, y, SECOND, "7%", 1)}
          <rect
            x={left}
            y={top}
            width={wide}
            height={13}
            rx="6.5"
            fill="#E2E8F0"
            stroke="#94A3B8"
          />
          <rect
            x={left}
            y={top}
            width={px(Math.max(8, place(total) - left))}
            height={13}
            rx="6.5"
            fill={good ? "#22C55E" : "#FBBF24"}
          />
          <path
            d={`M${px(place(goal))} ${top - 7}v27`}
            stroke={BAD}
            strokeWidth="3.4"
          />
          <Words
            x={place(goal)}
            y={top + 35}
            size={phone ? 12.5 : 14}
            color={BAD}
          >
            {`goal ${rupees(goal)}`}
          </Words>
          <Pill
            at={[W / 2, phone ? 26 : 28]}
            text={`interest now: ${rupees(total)}`}
            color={good ? GOOD : "#B45309"}
            fill={good ? GOOD : "#fff"}
            size={phone ? 14.5 : 17}
          />
        </>
      );
    },
    caption: (x) => {
      const total = x * 0.05 + (30000 - x) * 0.07;
      return Math.abs(total - goal) < 1
        ? `${rupees(answer)} at 5 % and ${rupees(30000 - answer)} at 7 % bring exactly ${rupees(goal)}.`
        : total > goal
          ? "Too much interest. Put more money into the first bond."
          : "Not enough interest. Put more money into the second bond.";
    },
  };
}
export const bonds1800 = bonds(1800);
export const bonds2000 = bonds(2000);

/* ---------- Questions 21 and 22: which orders fit? ---------- */

interface Wagon {
  name: string;
  /** Rows on the left end, columns on the right end. */
  order: [string, string];
}
export interface Trip {
  /** Name of the case for the slider. */
  name: string;
  trains: { wagons: Wagon[]; out?: string }[];
  ok: boolean;
  say: string;
}
export function trains(title: string, trips: Trip[]): Story {
  return {
    title,
    control: {
      id: "case",
      label: "Try the options",
      min: 1,
      max: trips.length,
      step: 1,
      initial: 1,
      display: (v) => trips[Math.round(v) - 1].name,
    },
    readouts: (v) => {
      const trip = trips[Math.round(v) - 1];
      return [
        ["Option", trip.name],
        ["Does everything fit?", trip.ok ? "Yes" : "No"],
      ];
    },
    phone: { view: [0, 0, 360, 380] },
    scene: function Trains({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 380] : [640, 380];
      const trip =
        trips[Math.min(trips.length, Math.max(1, Math.round(v))) - 1];
      const s = phone ? 0.66 : 1;
      return (
        <>
          <Lawn id={id} wide={W} high={H} ground={66} trees={false} />
          <Pill
            at={[W / 2, 32]}
            text={trip.name}
            color={trip.ok ? GOOD : BAD}
            fill={trip.ok ? GOOD : BAD}
            size={phone ? 14 : 17}
          />
          {trip.trains.map(({ wagons, out }, row) => {
            const y = 160 + row * 128;
            const gap = 212 * s;
            const x0 =
              W / 2 -
              ((wagons.length - 1) * gap) / 2 -
              (out ? (phone ? 24 : 40) : 0);
            return (
              <g key={row}>
                <path
                  d={`M8 ${y + 47 * s}H${W - 8}`}
                  stroke="#78716C"
                  strokeWidth="5"
                />
                {wagons.map(({ name, order }, i) => {
                  const x = x0 + i * gap;
                  const next = wagons[i + 1];
                  const fits = next && next.order[0] === order[1];
                  return (
                    <g key={i}>
                      {next && (
                        <g>
                          <path
                            d={`M${px(x + 78 * s)} ${px(y + 12 * s)}h${px(56 * s)}`}
                            stroke={fits ? GOOD : BAD}
                            strokeWidth="6"
                            strokeDasharray={fits ? undefined : "7 7"}
                          />
                          <Mark
                            at={[x + gap / 2, y - 18 * s]}
                            ok={fits}
                            size={phone ? 0.9 : 1.2}
                          />
                        </g>
                      )}
                      <rect
                        x={px(x - 78 * s)}
                        y={px(y - 38 * s)}
                        width={px(156 * s)}
                        height={px(70 * s)}
                        rx={px(12 * s)}
                        fill={["#2563EB", "#7C3AED"][i % 2]}
                        stroke="#0F172A"
                        strokeOpacity="0.4"
                      />
                      {[-46, 46].map((d) => (
                        <circle
                          key={d}
                          cx={px(x + d * s)}
                          cy={px(y + 36 * s)}
                          r={px(12 * s)}
                          fill="#1E293B"
                          stroke="#CBD5E1"
                          strokeWidth="3"
                        />
                      ))}
                      <text
                        x={px(x)}
                        y={px(y + 7 * s)}
                        textAnchor="middle"
                        fontSize={px(27 * s)}
                        fontWeight="800"
                        fill="#fff"
                      >
                        {name}
                      </text>
                      {order.map((n, k) => (
                        <g key={k}>
                          <circle
                            cx={px(x + (k ? 56 : -56) * s)}
                            cy={px(y - 3 * s)}
                            r={px(17 * s)}
                            fill="#fff"
                          />
                          <text
                            x={px(x + (k ? 56 : -56) * s)}
                            y={px(y + 4 * s)}
                            textAnchor="middle"
                            fontSize={px(20 * s)}
                            fontWeight="800"
                            fill="#0F172A"
                          >
                            {n}
                          </text>
                        </g>
                      ))}
                    </g>
                  );
                })}
                {out && (
                  <Words
                    x={W - (phone ? 34 : 62)}
                    y={y + 6}
                    size={phone ? 14 : 19}
                    color={GOOD}
                  >
                    {out}
                  </Words>
                )}
              </g>
            );
          })}
        </>
      );
    },
    caption: (v) =>
      trips[Math.min(trips.length, Math.max(1, Math.round(v))) - 1].say,
  };
}
const PY = (p: string, k: string, n: string): Trip["trains"] => [
  {
    wagons: [
      { name: "P", order: [p, k] },
      { name: "Y", order: ["3", k] },
    ],
    out: `${p}×${k}`,
  },
  {
    wagons: [
      { name: "W", order: [n, "3"] },
      { name: "Y", order: ["3", k] },
    ],
    out: `${n}×${k}`,
  },
];
export const trains21 = trains("When is PY + WY defined?", [
  {
    name: "(A) k = 3, p = n",
    trains: PY("n", "3", "n"),
    ok: true,
    say: "Both couplings fit: 3 and 3. Both results have the order n × k, so we can add them.",
  },
  {
    name: "(B) k arbitrary, p = 2",
    trains: PY("2", "k", "n"),
    ok: false,
    say: "P ends with k, but Y begins with 3. If k is not 3, PY does not exist.",
  },
  {
    name: "(C) p arbitrary, k = 3",
    trains: PY("p", "3", "n"),
    ok: false,
    say: "Both products exist, but their orders p × 3 and n × 3 may be different. Then we cannot add.",
  },
  {
    name: "(D) k = 2, p = 3",
    trains: PY("3", "2", "n"),
    ok: false,
    say: "P ends with 2, but Y begins with 3. PY does not exist.",
  },
]);
export const trains22 = trains("The order of 7X − 5Z", [
  {
    name: "n and p are different",
    trains: [
      { wagons: [{ name: "X", order: ["2", "n"] }] },
      { wagons: [{ name: "Z", order: ["2", "p"] }] },
    ],
    ok: false,
    say: "X has the order 2 × n and Z has the order 2 × p. We can subtract only equal orders.",
  },
  {
    name: "n = p",
    trains: [
      { wagons: [{ name: "X", order: ["2", "n"] }], out: "2×n" },
      { wagons: [{ name: "Z", order: ["2", "n"] }], out: "2×n" },
    ],
    ok: true,
    say: "With n = p both have the order 2 × n. Numbers like 7 and 5 do not change the order.",
  },
]);

/* ---------- Exercise 3.3, question 12, and miscellaneous 10 ---------- */

export const alpha12 = search({
  title: "2 cos α = 1",
  fn: "cos",
  target: 0.5,
  answer: 60,
  range: [0, 180],
  start: 30,
});
export const zeroOnly: Story = {
  title: "A number that is equal to its opposite",
  control: {
    id: "x",
    label: "Value of the entry x",
    min: -4,
    max: 4,
    step: 0.5,
    initial: 3,
  },
  readouts: (x) => [
    ["Symmetric: other side", num(x)],
    ["Skew symmetric: other side", num(-x)],
    ["Both at once?", Math.abs(x) < 0.05 ? "Yes" : "No"],
  ],
  phone: { view: [0, 0, 360, 320] },
  scene: function ZeroOnly({ v: x }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 320] : [640, 380];
    const u = phone ? 38 : 68;
    const y = phone ? 196 : 232;
    const X = (n: number) => W / 2 + n * u;
    const same = Math.abs(x) < 0.05;
    return (
      <>
        <Lawn id={id} wide={W} high={H} ground={y + 14} trees={!phone} />
        <path
          d={`M${X(-4.4)} ${y + 34}H${X(4.4)}`}
          stroke="#1E293B"
          strokeWidth="3"
        />
        {list(9).map((i) => (
          <g key={i}>
            <path
              d={`M${X(i - 4)} ${y + 28}v12`}
              stroke="#1E293B"
              strokeWidth="2.4"
            />
            <Words x={X(i - 4)} y={y + 60} size={phone ? 13 : 16}>
              {num(i - 4)}
            </Words>
          </g>
        ))}
        <path
          d={`M${W / 2} ${phone ? 60 : 70}V${y + 26}`}
          stroke="#B45309"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
        <Kid
          at={[X(x), y]}
          name="x"
          i={0}
          size={phone ? 1 : 1.25}
          lit={same ? GOOD : undefined}
        />
        {!same && (
          <Kid at={[X(-x), y]} name="−x" i={1} size={phone ? 1 : 1.25} />
        )}
        <Pill
          at={[W / 2, 32]}
          text={same ? "x = −x = 0" : `x = ${num(x)},  −x = ${num(-x)}`}
          color={same ? GOOD : BAD}
          fill={same ? GOOD : "#fff"}
          size={phone ? 15 : 18}
        />
      </>
    );
  },
  caption: (x) =>
    Math.abs(x) < 0.05
      ? "Only at 0 both children stand at the same place. So every entry is 0."
      : "Symmetric wants x on the other side, skew symmetric wants −x. These are two different places.",
};
