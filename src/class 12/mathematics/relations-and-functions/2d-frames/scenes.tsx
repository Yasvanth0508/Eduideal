"use client";

import React, { useId } from "react";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { Words } from "../../shared/graph-math";
import {
  BAD,
  Checks,
  GOOD,
  Kid,
  Lawn,
  LINK,
  Mark,
  SECOND,
  type Spot,
} from "../../shared/people";

const part = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));
const easy = (t: number) => t * t * (3 - 2 * t);
const TESTS = ["Reflexive", "Symmetric", "Transitive"];

/* ---------- Question 11: points at the same distance from the origin ---------- */

export const fountain: Story = {
  title: "Points with the same distance from the origin",
  control: {
    id: "rope",
    label: "Test the ropes, then walk with a tight rope",
    min: 0,
    max: 4,
    step: 0.02,
    initial: 0,
    display: (v) =>
      v <= 0.02 ? "Start" : (TESTS[Math.ceil(v - 1e-6) - 1] ?? "All points"),
  },
  readouts: () => [
    ["OP", "5 m"],
    ["OQ", "5 m"],
    ["OS", "5 m"],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Fountain({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 400] : [640, 380];
    const [cx, cy, r] = phone ? [180, 232, 132] : [320, 218, 132];
    const at = (deg: number, far = r): Spot => {
      const a = (deg * Math.PI) / 180;
      return [cx + far * Math.cos(a), cy - far * Math.sin(a)];
    };
    const walk = v > 3 ? 360 * easy(v - 3) : 0;
    const P = at(35);
    const Q = at(150 + walk);
    const S = at(270);
    const rope = (to: Spot, color: string, on: boolean) => (
      <path
        d={`M${cx} ${cy}L${px(to[0])} ${px(to[1])}`}
        stroke={color}
        strokeWidth={on ? 5 : 2.6}
        opacity={on ? 1 : 0.5}
      />
    );
    const stage = Math.min(3, Math.max(0, Math.ceil(v - 1e-6) - 1));
    const name = (to: Spot, text: string, color: string) => (
      <Words
        x={(cx + to[0]) / 2 + (to[1] > cy + 60 ? 28 : 0)}
        y={(cy + to[1]) / 2 - (to[1] > cy + 60 ? 0 : 9)}
        size={phone ? 12.5 : 14}
        color={color}
      >
        {text}
      </Words>
    );
    const sweep = Array.from({ length: 61 }, (_, i) =>
      at(150 + (walk * i) / 60),
    );
    return (
      <>
        <Lawn id={id} wide={W} high={H} ground={78} trees={!phone} />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#fff"
          fillOpacity="0.4"
          stroke="#64748B"
          strokeWidth="1.6"
          strokeDasharray="5 7"
        />
        {walk > 1 && (
          <path
            d={`M${sweep.map(([a, b]) => `${px(a)} ${px(b)}`).join("L")}`}
            fill="none"
            stroke={GOOD}
            strokeWidth="6"
          />
        )}
        {rope(P, LINK, stage < 3)}
        {rope(Q, SECOND, stage > 0)}
        {rope(S, "#B45309", stage === 2)}
        {name(P, "5 m", LINK)}
        {stage < 3 && name(Q, "5 m", SECOND)}
        {name(S, "5 m", "#B45309")}
        <circle
          cx={cx}
          cy={cy}
          r="17"
          fill="#CBD5E1"
          stroke="#64748B"
          strokeWidth="2"
        />
        <circle cx={cx} cy={cy} r="10" fill="#7DD3FC" />
        <Words x={cx + 24} y={cy + 22} size={15}>
          O
        </Words>
        <Kid
          at={P}
          name="P"
          i={0}
          size={0.86}
          lit={v > 0.02 && stage < 3 ? LINK : undefined}
        />
        <Kid
          at={S}
          name="S"
          i={3}
          size={0.86}
          lit={stage === 2 ? LINK : undefined}
        />
        <Kid
          at={Q}
          name="Q"
          i={4}
          size={0.86}
          lit={
            stage === 1 || stage === 2 ? LINK : stage === 3 ? GOOD : undefined
          }
        />
        <Checks names={TESTS} results={[true, true, true]} now={v} wide={W} />
      </>
    );
  },
  caption: (v) =>
    v <= 0.02
      ? "Three children hold ropes that begin at the fountain O. All ropes are 5 m long."
      : v <= 1
        ? "OP = OP. P has the same distance as itself: reflexive."
        : v <= 2
          ? "If OP = OQ, then OQ = OP: symmetric."
          : v <= 3
            ? "If OP = OQ and OQ = OS, then OP = OS: transitive."
            : "Q walks with a tight rope. All points related to P make the circle through P around O.",
};

/* ---------- Question 12: similar triangles ---------- */

export const similar: Story = {
  title: "Which triangles are similar?",
  control: {
    id: "zoom",
    label: "Enlarge the triangle T₁",
    min: 1,
    max: 2.4,
    step: 0.02,
    initial: 1,
    display: (v) => `${num(v)} times`,
  },
  readouts: (v) => [
    ["Sides of T₁ now", `${num(3 * v)}, ${num(4 * v)}, ${num(5 * v)}`],
    ["T₃ ÷ T₁ for each side", "6/3 = 2, 8/4 = 2, 10/5 = 2"],
    ["T₂ ÷ T₁ for each side", "5/3, 12/4, 13/5: different"],
  ],
  phone: { view: [0, 0, 360, 470] },
  scene: function Similar({ v }) {
    const { phone } = useLook();
    const panel = (
      left: number,
      top: number,
      wide: number,
      high: number,
      name: string,
      legs: [across: number, up: number, long: number],
      unit: number,
      color: string,
    ) => {
      const [across, up, long] = legs;
      const [x, y] = [left + (wide - across * unit) / 2, top + high - 38];
      const fits = Math.abs(v - 2) < 0.015 && across === 8;
      const tri = (a: number, b: number) =>
        `M${px(x)} ${px(y)}h${px(a * unit)}L${px(x)} ${px(y - b * unit)}Z`;
      const font = phone ? 13 : 15;
      return (
        <g key={name}>
          <rect
            x={left}
            y={top}
            width={wide}
            height={high}
            rx="14"
            fill="#fff"
            stroke={fits ? GOOD : "#CBD5E1"}
            strokeWidth={fits ? 3 : 1.5}
          />
          <Words
            x={left + 14}
            y={top + 24}
            anchor="start"
            size={font}
            color={color}
          >
            {name}
          </Words>
          <path
            d={tri(across, up)}
            fill={color}
            fillOpacity="0.14"
            stroke={color}
            strokeWidth="3"
            strokeDasharray="8 6"
            strokeLinejoin="round"
          />
          <path
            d={tri(4 * v, 3 * v)}
            fill={fits ? "#22C55E" : "#F59E0B"}
            fillOpacity="0.72"
            stroke={fits ? GOOD : "#B45309"}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d={`M${px(x)} ${px(y - 13)}h13v13`}
            fill="none"
            stroke="#0F172A"
            strokeWidth="1.8"
          />
          <Words
            x={x + (across * unit) / 2}
            y={y + 22}
            size={font}
            color={color}
          >
            {String(across)}
          </Words>
          <Words
            x={x - 9}
            y={y - (up * unit) / 2 + 5}
            size={font}
            anchor="end"
            color={color}
          >
            {String(up)}
          </Words>
          <Words
            x={x + (across * unit) / 2 + 14}
            y={y - (up * unit) / 2 - 8}
            size={font}
            anchor="start"
            color={color}
          >
            {String(long)}
          </Words>
          {fits && <Mark at={[left + wide - 22, top + 22]} ok />}
        </g>
      );
    };
    return (
      <>
        <rect width="640" height="480" fill="#EAF3FC" />
        {phone ? (
          <>
            {panel(10, 10, 340, 232, "T₃: 6, 8, 10", [8, 6, 10], 23, "#1D4ED8")}
            {panel(
              10,
              252,
              340,
              208,
              "T₂: 5, 12, 13",
              [12, 5, 13],
              20,
              "#7C3AED",
            )}
          </>
        ) : (
          <>
            {panel(12, 14, 300, 352, "T₃: 6, 8, 10", [8, 6, 10], 25, "#1D4ED8")}
            {panel(
              324,
              14,
              304,
              352,
              "T₂: 5, 12, 13",
              [12, 5, 13],
              20,
              "#7C3AED",
            )}
          </>
        )}
      </>
    );
  },
  caption: (v) =>
    v < 1.02
      ? "The orange triangle is T₁ with the sides 3, 4 and 5. Enlarge it and try to cover the others."
      : Math.abs(v - 2) < 0.015
        ? "Two times larger, T₁ is exactly T₃. So T₁ and T₃ are similar: they are related."
        : v < 2
          ? "T₁ gets larger, but keeps its shape."
          : "T₁ is too high for T₂ and still too short. It never fits: T₂ has another shape.",
};

/* ---------- Question 14: parallel lines ---------- */

export const roads: Story = {
  title: "Lines parallel to y = 2x + 4",
  control: {
    id: "c",
    label: "Move the blue road y = 2x + c",
    min: -8,
    max: 8,
    step: 0.5,
    initial: -4,
    display: (v) => `c = ${num(v)}`,
  },
  readouts: (v) => [
    ["Red road", "y = 2x + 4"],
    ["Blue road", `y = 2x ${v < 0 ? "−" : "+"} ${num(Math.abs(v))}`],
    ["Slope of both", "2"],
  ],
  phone: { view: [0, 0, 360, 400] },
  scene: function Roads({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 400] : [640, 380];
    const u = phone ? 17 : 19;
    const [ox, oy] = [W / 2, H / 2 + 8];
    const at = (x: number, y: number): Spot => [ox + x * u, oy - y * u];
    const road = (c: number, color: string) => {
      const [a, b] = [at(-20, -40 + c), at(20, 40 + c)];
      const d = `M${px(a[0])} ${px(a[1])}L${px(b[0])} ${px(b[1])}`;
      return (
        <g>
          <path d={d} stroke={color} strokeWidth="17" />
          <path d={d} stroke="#fff" strokeWidth="2" strokeDasharray="9 9" />
        </g>
      );
    };
    /** One step to the right and two steps up. */
    const stairs = (x: number, c: number, color: string) => {
      const [a, b] = at(x, 2 * x + c);
      return (
        <g>
          <path
            d={`M${px(a)} ${px(b)}h${u}v${-2 * u}`}
            fill="none"
            stroke={color}
            strokeWidth="3"
          />
          <Words x={a + u / 2} y={b + 16} size={13} color={color}>
            1
          </Words>
          <Words x={a + u + 11} y={b - u + 5} size={13} color={color}>
            2
          </Words>
        </g>
      );
    };
    const same = Math.abs(v - 4) < 0.02;
    const car = at(1.2, 2.4 + v);
    const sign = (x: number, y: number, text: string, color: string) => {
      const wide = text.length * 8.4 + 18;
      return (
        <g>
          <rect
            x={px(x - wide / 2)}
            y={px(y - 14)}
            width={px(wide)}
            height="28"
            rx="8"
            fill="#fff"
            stroke={color}
            strokeWidth="2"
          />
          <Words x={x} y={y + 5} size={14} color={color} halo={false}>
            {text}
          </Words>
        </g>
      );
    };
    return (
      <>
        <defs>
          <clipPath id={`${id}-map`}>
            <rect width={W} height={H} />
          </clipPath>
        </defs>
        <rect width={W} height={H} fill="#CDEBB9" />
        <g stroke="#B5DDA0" strokeWidth="1">
          {Array.from({ length: 41 }, (_, i) => i - 20).map((n) => (
            <React.Fragment key={n}>
              <path d={`M${px(ox + n * u)} 0V${H}`} />
              <path d={`M0 ${px(oy + n * u)}H${W}`} />
            </React.Fragment>
          ))}
        </g>
        <g stroke="#1E293B" strokeWidth="2">
          <path d={`M0 ${oy}H${W}M${ox} 0V${H}`} />
        </g>
        <Words x={W - 12} y={oy - 9} size={14}>
          x
        </Words>
        <Words x={ox + 13} y={16} size={14}>
          y
        </Words>
        <g clipPath={`url(#${id}-map)`}>
          {road(4, "#C0222E")}
          {road(v, same ? GOOD : "#2563EB")}
          <g transform={`translate(${px(car[0])} ${px(car[1])}) rotate(-63.4)`}>
            <rect
              x="-14"
              y="-6.5"
              width="28"
              height="13"
              rx="4.5"
              fill="#FACC15"
              stroke="#92400E"
              strokeWidth="1.4"
            />
            <rect
              x="1"
              y="-4.8"
              width="6"
              height="9.6"
              rx="1.6"
              fill="#1E293B"
              opacity="0.7"
            />
          </g>
          {stairs(-3.4, 4, "#7F1D1D")}
          {!same && stairs((2 - v) / 2, v, "#1E3A8A")}
        </g>
        {sign(phone ? 66 : 92, 24, "y = 2x + 4", "#C0222E")}
        {sign(
          phone ? W - 72 : W - 98,
          H - 26,
          `y = 2x ${v < 0 ? "−" : "+"} ${num(Math.abs(v), 1)}`,
          same ? GOOD : "#2563EB",
        )}
      </>
    );
  },
  caption: (v) =>
    Math.abs(v - 4) < 0.02
      ? "Now both are the same road. Every line is related to itself: reflexive."
      : "One step to the right, two steps up: both roads are equally steep. So they never meet: parallel.",
};

/* ---------- Question 16: which pair is in R? ---------- */

const PAIRS: [number, number][] = [
  [2, 4],
  [3, 8],
  [6, 8],
  [8, 7],
];
const fits = ([a, b]: [number, number]) => [b > 6, a === b - 2];
export const gate: Story = {
  title: "Two rules at the gate: b > 6 and a = b − 2",
  control: {
    id: "pair",
    label: "Send the four pairs through the gate",
    min: 0,
    max: 4,
    step: 0.02,
    initial: 0,
    display: (v) =>
      v <= 0.02
        ? "Start"
        : `(${PAIRS[Math.min(3, Math.ceil(v - 1e-6) - 1)].join(", ")})`,
  },
  readouts: (v) => {
    const at = Math.min(3, Math.max(0, Math.ceil(v - 1e-6) - 1));
    const [a, b] = PAIRS[at];
    return [
      ["Rule 1: b > 6", `${b} > 6 is ${b > 6 ? "true" : "false"}`],
      [
        "Rule 2: a = b − 2",
        `${a} = ${b - 2} is ${a === b - 2 ? "true" : "false"}`,
      ],
    ];
  },
  phone: { view: [0, 0, 360, 400] },
  scene: function Gate({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 400] : [640, 380];
    const now = Math.min(3, Math.max(0, Math.ceil(v - 1e-6) - 1));
    const t = v <= 0 ? 0 : v - now;
    const pair = PAIRS[now];
    const [first, second] = fits(pair);
    const ground = phone ? 236 : 226;
    const base = H - (phone ? 66 : 62);
    const stops = phone ? [118, 262] : [236, 428];
    // The pair stops at the first rule that is false.
    const far = first
      ? second
        ? W - (phone ? 46 : 74)
        : stops[1] - (phone ? 56 : 74)
      : stops[0] - (phone ? 56 : 74);
    const start = phone ? 40 : 66;
    const x = start + (far - start) * easy(part(t, 0.05, 0.85));
    const post = (at: number, text: string, open: boolean, seen: boolean) => (
      <g key={text}>
        <rect
          x={at - 5}
          y={ground - 74}
          width="10"
          height={base - ground + 104}
          rx="4"
          fill="#78716C"
        />
        <rect
          x={at - (phone ? 54 : 66)}
          y={ground - 108}
          width={phone ? 108 : 132}
          height="36"
          rx="9"
          fill="#fff"
          stroke={seen ? (open ? GOOD : BAD) : "#94A3B8"}
          strokeWidth="2.4"
        />
        <Words
          x={at}
          y={ground - 84}
          size={phone ? 14 : 16}
          halo={false}
          color={seen ? (open ? GOOD : BAD) : "#334155"}
        >
          {text}
        </Words>
        <g
          transform={`translate(${at} ${base - 26}) rotate(${seen && open ? -68 : 0})`}
        >
          <rect
            x="0"
            y="-5"
            width={phone ? 44 : 62}
            height="10"
            rx="4"
            fill="#C0222E"
            stroke="#fff"
            strokeWidth="1.5"
          />
        </g>
        {seen && <Mark at={[at, ground - 120]} ok={open} />}
      </g>
    );
    const passed = (i: number) => x > stops[i] - (phone ? 62 : 82);
    return (
      <>
        <Lawn id={id} wide={W} high={H} ground={ground} trees={false} />
        <rect y={base + 8} width={W} height="26" fill="#CBD5E1" />
        {post(stops[0], "b > 6", first, passed(0) && t > 0.3)}
        {post(stops[1], "a = b − 2", second, first && passed(1) && t > 0.5)}
        <Kid
          at={[x - 17, base - 6]}
          name={String(pair[0])}
          i={0}
          size={phone ? 0.8 : 0.95}
          mood={t > 0.85 && !(first && second) ? "sad" : "happy"}
        />
        <Kid
          at={[x + 21, base - 6]}
          name={String(pair[1])}
          i={1}
          size={phone ? 0.8 : 0.95}
          mood={t > 0.85 && !(first && second) ? "sad" : "happy"}
        />
        <Checks
          names={PAIRS.map((p, i) => `(${"ABCD"[i]}) ${p.join(", ")}`)}
          results={PAIRS.map((p) => fits(p).every(Boolean))}
          now={v}
          wide={W}
        />
      </>
    );
  },
  caption: (v) => {
    if (v <= 0.02) return "A pair (a, b) may pass only if both rules are true.";
    const [a, b] = PAIRS[Math.min(3, Math.ceil(v - 1e-6) - 1)];
    if (b <= 6)
      return `(${a}, ${b}): b = ${b} is not larger than 6. The first gate stays closed.`;
    if (a !== b - 2)
      return `(${a}, ${b}): b − 2 = ${b - 2}, but a = ${a}. The second gate stays closed.`;
    return `(${a}, ${b}): ${b} > 6 and ${a} = ${b} − 2. Both gates open. The pair is in R.`;
  },
};

/* ---------- Miscellaneous 4: n! onto functions ---------- */

const N = 4;
export const chairs: Story = {
  title: "Four children choose four chairs",
  control: {
    id: "seat",
    label: "Children who have a chair",
    min: 0,
    max: N,
    step: 0.02,
    initial: 0,
    display: (v) => `${Math.floor(v + 0.01)} of ${N}`,
  },
  readouts: (v) => {
    const k = Math.floor(v + 0.01);
    const factors = Array.from({ length: k }, (_, i) => N - i);
    return [
      ["Free chairs now", String(N - k)],
      [
        "Ways so far",
        k
          ? `${factors.join(" × ")} = ${factors.reduce((a, b) => a * b, 1)}`
          : "1",
      ],
    ];
  },
  phone: { view: [0, 0, 360, 380] },
  scene: function Chairs({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 380] : [640, 380];
    const x = (i: number) => W / 2 + (i - (N - 1) / 2) * (phone ? 82 : 128);
    const seat = [2, 0, 3, 1];
    const top = phone ? 172 : 178;
    const low = H - 48;
    const done = Math.floor(v + 0.01);
    return (
      <>
        <Lawn
          id={id}
          wide={W}
          high={H}
          ground={phone ? 118 : 122}
          trees={false}
        />
        <Words x={W / 2} y={34} size={phone ? 16 : 19}>
          {done > 1
            ? `${Array.from({ length: done }, (_, i) => N - i).join(" × ")} = ${Array.from({ length: done }, (_, i) => N - i).reduce((a, b) => a * b, 1)} ways`
            : done
              ? "4 ways"
              : "Each child takes one chair"}
        </Words>
        {Array.from({ length: N }, (_, i) => {
          const taken = seat.indexOf(i) < done;
          const c = x(i);
          return (
            <g key={i}>
              <path
                d={`M${c - 27} ${top - 58}h54v52h-54Z`}
                fill={taken ? "#BBF7D0" : "#FDE68A"}
                stroke={taken ? GOOD : "#B45309"}
                strokeWidth="2.4"
              />
              <path
                d={`M${c - 32} ${top - 6}h64v13h-64Z`}
                fill={taken ? "#86EFAC" : "#FCD34D"}
                stroke={taken ? GOOD : "#B45309"}
                strokeWidth="2.4"
              />
              <path
                d={`M${c - 25} ${top + 7}v22M${c + 25} ${top + 7}v22`}
                stroke={taken ? GOOD : "#B45309"}
                strokeWidth="5"
              />
              <Words x={c} y={top - 40} size={16} halo={false}>
                {String(i + 1)}
              </Words>
            </g>
          );
        })}
        {seat.map((goal, i) => {
          const t = easy(part(v, i + 0.15, i + 0.95));
          const [a, b] = [x(i), low];
          const [c, d] = [x(goal), top - 24];
          return (
            <React.Fragment key={i}>
              {v > i && v < i + 0.98 && i < N && (
                <Words x={a} y={low - 46} size={phone ? 12.5 : 14} color={LINK}>
                  {`${N - i} ${N - i === 1 ? "choice" : "choices"}`}
                </Words>
              )}
              <Kid
                at={[a + (c - a) * t, b + (d - b) * t]}
                name={String(i + 1)}
                i={i}
                size={0.98}
              />
            </React.Fragment>
          );
        })}
      </>
    );
  },
  caption: (v) => {
    const k = Math.min(N - 1, Math.floor(v + 0.01));
    return v >= N - 0.02
      ? "4 × 3 × 2 × 1 = 24 = 4!. For n children and n chairs there are n! ways."
      : v <= 0.02
        ? "Onto means: no chair stays empty. With 4 children and 4 chairs each child needs its own chair."
        : `Child ${k + 1} can choose from ${N - k} free ${N - k === 1 ? "chair" : "chairs"}.`;
  },
};

/* ---------- Miscellaneous 7: ways to make groups ---------- */

const CARDS: number[][][] = [
  [[1], [2], [3]],
  [[1, 2], [3]],
  [[1, 3], [2]],
  [[2, 3], [1]],
  [[1, 2, 3]],
];
const goodCard = (groups: number[][]) =>
  groups.some((g) => g.includes(1) && g.includes(2));
const nameOf = (groups: number[][]) =>
  groups.map((g) => `{${g.join(", ")}}`).join(" ");
export const partitions: Story = {
  title: "All ways to put 1, 2, 3 into groups",
  control: {
    id: "card",
    label: "Look at the five ways, one after the other",
    min: 0,
    max: 5,
    step: 0.02,
    initial: 0,
    display: (v) =>
      v <= 0.02 ? "Start" : `Way ${Math.min(5, Math.ceil(v - 1e-6))}`,
  },
  readouts: (v) => {
    const seen = CARDS.slice(0, Math.floor(v + 0.02));
    return [
      ["Ways seen", `${seen.length} of 5`],
      ["With 1 and 2 together", String(seen.filter(goodCard).length)],
    ];
  },
  phone: { view: [0, 0, 360, 430] },
  scene: function Partitions({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 430] : [640, 380];
    const box = (i: number): [number, number, number, number] =>
      phone
        ? [
            i === 4 ? 96 : 10 + (i % 2) * 173,
            12 + Math.floor(i / 2) * 138,
            167,
            130,
          ]
        : [
            i < 3 ? 12 + i * 208 : 116 + (i - 3) * 208,
            i < 3 ? 14 : 196,
            200,
            172,
          ];
    return (
      <>
        <Lawn id={id} wide={W} high={H} ground={60} trees={false} />
        {CARDS.map((groups, i) => {
          const [l, t, w, h] = box(i);
          const seen = v >= i + 0.98;
          const live = !seen && v > i;
          const ok = goodCard(groups);
          const slots = groups.flat().length + (groups.length - 1) * 0.45;
          const step = Math.min(50, (w - 22) / slots);
          let x = l + (w - step * slots) / 2;
          return (
            <g key={i} opacity={live || seen ? 1 : 0.5}>
              <rect
                x={l}
                y={t}
                width={w}
                height={h}
                rx="13"
                fill="#fff"
                stroke={seen ? (ok ? GOOD : BAD) : live ? LINK : "#94A3B8"}
                strokeWidth="2.6"
              />
              {groups.map((g) => {
                const from = x;
                x += step * (g.length + 0.45);
                return (
                  <g key={g.join("")}>
                    <rect
                      x={px(from)}
                      y={t + h * 0.18}
                      width={px(step * g.length)}
                      height={h * 0.54}
                      rx="12"
                      fill="#DBEAFE"
                      stroke={LINK}
                      strokeWidth="1.8"
                    />
                    {g.map((n, k) => (
                      <Kid
                        key={n}
                        at={[from + step * (k + 0.5), t + h * 0.46]}
                        name={String(n)}
                        i={n - 1}
                        size={Math.min(0.98, step / 47)}
                      />
                    ))}
                  </g>
                );
              })}
              <Words x={l + w / 2} y={t + h - 13} size={phone ? 12 : 14}>
                {nameOf(groups)}
              </Words>
              {seen && <Mark at={[l + w - 16, t + 16]} ok={ok} />}
            </g>
          );
        })}
      </>
    );
  },
  caption: (v) => {
    if (v <= 0.02)
      return "An equivalence relation puts the elements into groups. 1 and 2 must be in one group.";
    if (v >= 4.98)
      return "Only two ways keep 1 and 2 together. So there are 2 equivalence relations.";
    const groups = CARDS[Math.min(4, Math.ceil(v - 1e-6) - 1)];
    return goodCard(groups)
      ? `${nameOf(groups)}: 1 and 2 are together. This relation counts.`
      : `${nameOf(groups)}: 1 and 2 are not together. This one does not count.`;
  },
};
