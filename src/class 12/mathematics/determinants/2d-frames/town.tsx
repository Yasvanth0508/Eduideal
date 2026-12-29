"use client";

import React, { useId } from "react";
import { rad } from "../../shared/angle";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { Words } from "../../shared/graph-math";
import {
  Card,
  Field,
  Flag,
  Ground,
  plan,
  polygon,
  Post,
  type Side,
} from "../../shared/map";
import { show, type Matrix } from "../../shared/matrix";
import {
  BAD,
  GOOD,
  Kid,
  LINK,
  Mark,
  SECOND,
  type Spot,
} from "../../shared/people";
import { Tiles } from "../../shared/tiles";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";

/* Carpets, scales, roads, a shop and other pictures for determinants. */

const cap = (v: number) => Math.min(1, Math.max(0, v));
const easy = (t: number) => t * t * (3 - 2 * t);
const PHONE = { view: [0, 0, 360, 400] as [number, number, number, number] };
const sizeOf = (phone: boolean): Spot => (phone ? [360, 400] : [640, 380]);

/* ---------- 4.1, question 2 (i): a carpet that turns ---------- */

export const carpet: Story = {
  title: "A carpet of 1 m × 1 m turns",
  control: {
    id: "theta",
    label: "Turn the carpet (θ)",
    unit: "°",
    min: 0,
    max: 90,
    step: 1,
    initial: 30,
  },
  readouts: (t) => [
    ["cos²θ", num(Math.cos(rad(t)) ** 2, 3)],
    ["sin²θ", num(Math.sin(rad(t)) ** 2, 3)],
    ["Determinant = area", "1"],
  ],
  phone: PHONE,
  scene: function Carpet({ v }) {
    const { phone } = useLook();
    const [W, H] = sizeOf(phone);
    const s = phone ? 128 : 150;
    const [ox, oy] = phone ? [150, 232] : [214, 236];
    const [c, d] = [Math.cos(rad(v)), Math.sin(rad(v))];
    const at = (x: number, y: number): Spot => [ox + x * s, oy - y * s];
    const spots = [at(0, 0), at(c, d), at(c - d, c + d), at(-d, c)];
    const inner = (k: number): Spot[] =>
      [
        [k, k],
        [1 - k, k],
        [1 - k, 1 - k],
        [k, 1 - k],
      ].map(([a, b]) => at(a * c - b * d, a * d + b * c));
    const [mx, my] = at((c - d) / 2, (c + d) / 2);
    const [x0, y0, wide, high] = phone
      ? [30, 312, 300, 34]
      : [452, 60, 60, 240];
    const one = c * c;
    return (
      <>
        <rect width={W} height={H} fill="#FEF7ED" />
        <path
          d={Array.from(
            { length: phone ? 5 : 6 },
            (_, i) => `M0 ${40 + i * 66}H${phone ? 360 : 410}`,
          ).join("")}
          stroke="#F3DFC1"
          strokeWidth="2"
        />
        <path
          d={polygon(spots)}
          fill="#C0222E"
          stroke="#7F1D1D"
          strokeWidth="3"
        />
        <path
          d={polygon(inner(0.1))}
          fill="none"
          stroke="#FDE68A"
          strokeWidth="4"
        />
        <path d={polygon(inner(0.2))} fill="#FDE68A" opacity="0.32" />
        <g stroke="#0F172A" strokeWidth="2" strokeDasharray="6 6" opacity="0.6">
          <path d={`M${ox} ${oy}h${s * 1.08}`} />
        </g>
        <path
          d={`M${px(ox + 38)} ${oy}A38 38 0 0 0 ${px(ox + 38 * c)} ${px(oy - 38 * d)}`}
          fill="none"
          stroke={LINK}
          strokeWidth="3.4"
        />
        <Kid at={[mx, my]} name="1 m²" i={1} size={phone ? 0.9 : 1.05} />
        <Post at={[ox, oy]} />
        <Words x={ox + 62} y={oy + 20} size={phone ? 13 : 15} color={LINK}>
          {`θ = ${num(v)}°`}
        </Words>
        {phone ? (
          <g>
            <rect
              x={x0}
              y={y0}
              width={px(wide * one)}
              height={high}
              fill={GOOD}
            />
            <rect
              x={px(x0 + wide * one)}
              y={y0}
              width={px(wide * (1 - one))}
              height={high}
              fill="#DB2777"
            />
            <rect
              x={x0}
              y={y0}
              width={wide}
              height={high}
              fill="none"
              stroke="#0F172A"
              strokeWidth="2"
            />
            <Words
              x={x0}
              y={y0 + high + 20}
              size={13}
              anchor="start"
              color={GOOD}
            >
              cos²θ
            </Words>
            <Words
              x={x0 + wide}
              y={y0 + high + 20}
              size={13}
              anchor="end"
              color="#DB2777"
            >
              sin²θ
            </Words>
            <Words x={x0 + wide / 2} y={y0 - 10} size={13.5}>
              together always 1
            </Words>
          </g>
        ) : (
          <g>
            <rect
              x={x0}
              y={px(y0 + high * (1 - one))}
              width={wide}
              height={px(high * one)}
              fill={GOOD}
            />
            <rect
              x={x0}
              y={y0}
              width={wide}
              height={px(high * (1 - one))}
              fill="#DB2777"
            />
            <rect
              x={x0}
              y={y0}
              width={wide}
              height={high}
              fill="none"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {one > 0.06 && (
              <Words
                x={x0 + wide + 14}
                y={y0 + high * (1 - one / 2) + 5}
                anchor="start"
                color={GOOD}
              >
                {`cos²θ = ${num(one)}`}
              </Words>
            )}
            {one < 0.94 && (
              <Words
                x={x0 + wide + 14}
                y={y0 + (high * (1 - one)) / 2 + 5}
                anchor="start"
                color="#DB2777"
              >
                {`sin²θ = ${num(1 - one)}`}
              </Words>
            )}
            <Words x={x0 + wide / 2} y={y0 - 14} size={15}>
              together: 1
            </Words>
          </g>
        )}
      </>
    );
  },
  caption: () =>
    "The carpet turns, but it does not grow. cos²θ and sin²θ together always give 1.",
};

/* ---------- 4.1, question 3: sides two times as long ---------- */

export const bigField: Story = {
  title: "|A| and |2A| as the areas of two fields",
  control: {
    id: "k",
    label: "Make both sides longer",
    min: 1,
    max: 2,
    step: 0.02,
    initial: 1,
    display: (k) => `${num(k)} times`,
  },
  readouts: (k) => [
    ["Sides", `(${num(k)}, ${num(2 * k)}) and (${num(4 * k)}, ${num(2 * k)})`],
    ["Area", num(6 * k * k)],
    ["Compared with |A|", `${num(k * k)} times`],
  ],
  phone: PHONE,
  scene: function Big({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = sizeOf(phone);
    const map = plan(
      phone ? [-1, 11.6] : [-2.4, 13.4],
      phone ? [-1.4, 12] : [-0.9, 9],
      [0, 0, W, H],
    );
    const corner = (k: number, i = 0, j = 0): Spot[] =>
      (
        [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ] as Spot[]
      ).map(([a, b]) =>
        map.to((4 * (a + i) + (b + j)) * k, (2 * (a + i) + 2 * (b + j)) * k),
      );
    const full = v > 1.97;
    return (
      <>
        <Ground map={map} size={phone ? 11 : 12.5} />
        <Field
          spots={corner(v)}
          id={id}
          tone={["#BBF7D0", "#16A34A"]}
          edge={GOOD}
        />
        {full &&
          [
            [1, 0],
            [0, 1],
            [1, 1],
          ].map(([i, j]) => (
            <path
              key={`${i}${j}`}
              d={polygon(corner(1, i, j))}
              fill={["#38BDF8", "#F472B6", "#FB923C"][i + 2 * j - 1]}
              fillOpacity="0.55"
              stroke="#0F172A"
              strokeWidth="2"
            />
          ))}
        <path
          d={polygon(corner(1))}
          fill="#FACC15"
          fillOpacity="0.75"
          stroke="#92400E"
          strokeWidth="3"
        />
        {(full ? [0, 1, 2, 3] : [0]).map((n) => {
          const [x, y] = map.to(
            2.5 + (n % 2) * 4 + (n > 1 ? 1 : 0),
            2 + (n % 2) * 2 + (n > 1 ? 2 : 0),
          );
          return (
            <Words key={n} x={x} y={y + 6} size={phone ? 15 : 18}>
              6
            </Words>
          );
        })}
        <Pill
          at={[phone ? 92 : 130, phone ? 26 : 30]}
          text={`Area ${num(6 * v * v)}`}
          color={GOOD}
          fill={full ? GOOD : "#fff"}
          size={phone ? 15 : 17}
        />
      </>
    );
  },
  caption: (k) =>
    k > 1.97
      ? "Both sides are 2 times as long. Now 4 small fields fit in: 4 × 6 = 24."
      : "The yellow field has the area 6. This is the size of |A| = −6.",
};

/* ---------- 4.1, questions 7 and 8: a scale ---------- */

interface Scale {
  title: string;
  left: (x: number) => Matrix;
  right: (x: number) => Matrix;
  x: [min: number, max: number, first: number, step?: number];
  found: number[];
  end: string;
}
const det = ([[a, b], [c, d]]: Matrix) =>
  Number(a) * Number(d) - Number(b) * Number(c);
function scale({ title, left, right, x, found, end }: Scale): Story {
  const near = (v: number) => found.some((f) => Math.abs(f - v) < 0.03);
  const name = (v: number) => num(v, 2);
  return {
    title,
    control: {
      id: "x",
      label: "Change x until the scale is balanced",
      min: x[0],
      max: x[1],
      step: x[3] ?? 0.05,
      initial: x[2],
      display: (v) => `x = ${name(v)}`,
    },
    readouts: (v) => [
      ["Left", num(det(left(v)))],
      ["Right", num(det(right(v)))],
      [
        "",
        near(v)
          ? "Balanced!"
          : det(left(v)) > det(right(v))
            ? "Left is larger"
            : "Right is larger",
      ],
    ],
    phone: PHONE,
    scene: function Pans({ v }) {
      const { phone } = useLook();
      const [W, H] = sizeOf(phone);
      const [a, b] = [left(v), right(v)];
      const [l, r] = [det(a), det(b)];
      const ok = near(v);
      const tilt = ok ? 0 : Math.atan((l - r) / 6) / 1.57;
      const reach = phone ? 88 : 158;
      const [cx, top] = [W / 2, phone ? 84 : 72];
      const drop = tilt * (phone ? 34 : 38);
      const [cw, ch] = phone ? [62, 44] : [84, 52];
      const pan = (s: 1 | -1, m: Matrix, value: number, tone: string) => {
        const x0 = cx + s * reach;
        const y0 = top + (s < 0 ? drop : -drop);
        const base = y0 + (phone ? 172 : 176);
        return (
          <g>
            <path
              d={`M${px(x0)} ${px(y0)}L${px(x0 - (phone ? 70 : 108))} ${px(base)}M${px(x0)} ${px(y0)}L${px(x0 + (phone ? 70 : 108))} ${px(base)}`}
              stroke="#64748B"
              strokeWidth="2.4"
            />
            <rect
              x={px(x0 - cw - 12)}
              y={px(base - 2 * ch - 20)}
              width={px(2 * cw + 24)}
              height={px(2 * ch + 14)}
              rx="10"
              fill="#14532D"
            />
            <Tiles
              m={m.map((row) =>
                row.map((e) =>
                  typeof e === "number" ? Number(e.toFixed(2)) : e,
                ),
              )}
              at={[x0 - cw, base - 2 * ch - 13]}
              cell={[cw, ch]}
              phone={phone}
              bars
            />
            <path
              d={`M${px(x0 - (phone ? 80 : 124))} ${px(base)}h${phone ? 160 : 248}q-14 22 -40 22h-${phone ? 80 : 168}q-26 0 -40 -22Z`}
              fill={tone}
            />
            <text
              x={px(x0)}
              y={px(base + 17)}
              textAnchor="middle"
              fontSize="15"
              fontWeight="800"
              fill="#fff"
            >
              {num(value)}
            </text>
          </g>
        );
      };
      return (
        <>
          <rect width={W} height={H} fill="#EFF6FF" />
          <rect y={H - 52} width={W} height="52" fill="#D6C2A5" />
          <path
            d={`M${cx - 6} ${top}h12v${H - top - 60}h-12Z`}
            fill="#475569"
          />
          <path d={`M${cx - 54} ${H - 50}q54 -34 108 0Z`} fill="#475569" />
          <path
            d={`M${px(cx - reach)} ${px(top + drop)}L${px(cx + reach)} ${px(top - drop)}`}
            stroke="#B45309"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={top} r="11" fill={ok ? GOOD : "#0F172A"} />
          {pan(-1, a, l, LINK)}
          {pan(1, b, r, SECOND)}
          <Pill
            at={[cx, 28]}
            text={ok ? `x = ${name(v)}: balanced ✓` : `x = ${name(v)}`}
            color={ok ? GOOD : "#0F172A"}
            fill={ok ? GOOD : "#fff"}
            size={phone ? 15 : 17}
          />
          <Kid
            at={[phone ? 34 : 44, H - 34]}
            name="x"
            i={2}
            size={phone ? 0.8 : 1}
            mood={ok ? "happy" : "sad"}
          />
        </>
      );
    },
    caption: (v) =>
      near(v)
        ? end
        : "Both determinants must be equal. The heavier side goes down.",
  };
}
export const scale7i = scale({
  title: "Balance both determinants",
  left: () => [
    [2, 4],
    [5, 1],
  ],
  right: (x) => [
    [2 * x, 4],
    [6, x],
  ],
  x: [-3, 3, 0.5, 0.01],
  found: [-Math.sqrt(3), Math.sqrt(3)],
  end: "Balanced: both sides are −18. x is √3 ≈ 1.73 or −√3 ≈ −1.73.",
});
export const scale7ii = scale({
  title: "Balance both determinants",
  left: () => [
    [2, 3],
    [4, 5],
  ],
  right: (x) => [
    [x, 3],
    [2 * x, 5],
  ],
  x: [-2, 6, 0],
  found: [2],
  end: "Balanced for x = 2: both sides are −2.",
});
export const scale8 = scale({
  title: "Balance both determinants",
  left: (x) => [
    [x, 2],
    [18, x],
  ],
  right: () => [
    [6, 2],
    [18, 6],
  ],
  x: [-8, 8, 3, 0.1],
  found: [-6, 6],
  end: "Balanced: both sides are 0. This happens for x = 6 and for x = −6.",
});

/* ---------- 4.3, question 5: which pairs belong together? ---------- */

const EXAMPLE = [
  [5, 3, 8],
  [2, 0, 1],
  [1, 2, 3],
];
const FACTORS = [
  [-2, -5, 4],
  [7, 7, -7],
  [3, 11, -6],
];
type Pair = [number, number];
const OPTIONS: { name: string; a: Pair[]; f: Pair[] }[] = [
  {
    name: "A",
    a: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
    f: [
      [2, 0],
      [2, 1],
      [2, 2],
    ],
  },
  {
    name: "B",
    a: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
    f: [
      [0, 0],
      [1, 0],
      [2, 0],
    ],
  },
  {
    name: "C",
    a: [
      [1, 0],
      [1, 1],
      [1, 2],
    ],
    f: [
      [0, 0],
      [0, 1],
      [0, 2],
    ],
  },
  {
    name: "D",
    a: [
      [0, 0],
      [1, 0],
      [2, 0],
    ],
    f: [
      [0, 0],
      [1, 0],
      [2, 0],
    ],
  },
];
const COLORS = ["#FACC15", "#38BDF8", "#F472B6"];
export const pairs5: Story = {
  title: "Test the four answers with numbers. Here Δ = 7",
  control: {
    id: "option",
    label: "Try the answers A, B, C and D",
    min: 1,
    max: 4,
    step: 1,
    initial: 1,
    display: (v) => OPTIONS[Math.round(v) - 1].name,
  },
  readouts: (v) => {
    const { a, f } = OPTIONS[Math.round(v) - 1];
    const sum = a.reduce(
      (all, [i, j], k) => all + EXAMPLE[i][j] * FACTORS[f[k][0]][f[k][1]],
      0,
    );
    return [
      ["Sum", num(sum)],
      ["Δ", "7"],
      ["Fits?", sum === 7 ? "Yes" : "No"],
    ];
  },
  phone: PHONE,
  scene: function Pairs({ v }) {
    const { phone } = useLook();
    const [W, H] = sizeOf(phone);
    const now = Math.min(4, Math.max(1, Math.round(v))) - 1;
    const { name, a, f } = OPTIONS[now];
    const [w, h] = phone ? [48, 48] : [78, 58];
    const A: Spot = phone ? [18, 66] : [54, 70];
    const F: Spot = phone ? [198, 66] : [352, 70];
    const work = a.map(([i, j], k) => [
      EXAMPLE[i][j],
      FACTORS[f[k][0]][f[k][1]],
    ]);
    const sum = work.reduce((all, [p, q]) => all + p * q, 0);
    const paint = (list: Pair[]) => (i: number, j: number) => {
      const k = list.findIndex(([p, q]) => p === i && q === j);
      return k < 0 ? undefined : COLORS[k];
    };
    const y = phone ? 262 : 296;
    const room = W - 40;
    const text = work
      .map(([p, q]) => `${p}×${q < 0 ? `(${show(q)})` : q}`)
      .join(" + ");
    return (
      <>
        <rect width={W} height={H} fill="#14532D" />
        <Tiles
          m={EXAMPLE}
          at={A}
          cell={[w, h]}
          phone={phone}
          bars
          paint={paint(a)}
          name={
            <Words
              x={A[0] + 1.5 * w}
              y={A[1] - 18}
              size={phone ? 14 : 17}
              color="#FEF3C7"
              halo={false}
            >
              numbers a
            </Words>
          }
        />
        <Tiles
          m={FACTORS}
          at={F}
          cell={[w, h]}
          phone={phone}
          paint={paint(f)}
          name={
            <Words
              x={F[0] + 1.5 * w}
              y={F[1] - 18}
              size={phone ? 14 : 17}
              color="#FEF3C7"
              halo={false}
            >
              cofactors A
            </Words>
          }
        />
        <Pill
          at={[W / 2, 22]}
          text={`Answer (${name})`}
          color="#C0222E"
          fill="#C0222E"
          size={phone ? 14 : 16}
        />
        <text
          x={W / 2}
          y={y}
          textAnchor="middle"
          fontSize={px(Math.min(20, room / (text.length * 0.54)))}
          fontWeight="700"
          fill="#fff"
        >
          {text}
        </text>
        <Pill
          at={[W / 2, y + (phone ? 38 : 40)]}
          text={sum === 7 ? "= 7 = Δ ✓" : `= ${num(sum)}, not 7`}
          color={sum === 7 ? GOOD : BAD}
          fill={sum === 7 ? GOOD : "#fff"}
          size={phone ? 17 : 18}
        />
        <Kid
          at={[phone ? 34 : 44, H - 34]}
          name={name}
          i={now}
          size={phone ? 0.9 : 0.95}
          mood={sum === 7 ? "happy" : "sad"}
        />
      </>
    );
  },
  caption: (v) =>
    [
      "Row 1 with the cofactors of row 3: the sum is 0.",
      "Row 1 with the cofactors of column 1: the places do not fit together.",
      "Row 2 with the cofactors of row 1: the sum is 0.",
      "Column 1 with its own cofactors: this gives Δ. Answer (D).",
    ][Math.min(4, Math.max(1, Math.round(v))) - 1],
};

/* ---------- 4.4, question 11: look into the mirror two times ---------- */

export const mirror11: Story = {
  title: "The matrix is a mirror: use it two times",
  control: {
    id: "times",
    label: "Look into the mirror (α = 60°)",
    min: 0,
    max: 2,
    step: 0.02,
    initial: 0,
    display: (v) => (v < 0.98 ? "start" : v < 1.98 ? "1 time" : "2 times"),
  },
  readouts: (v) => [
    ["Applied", v > 1.98 ? "A · A = I" : v > 0.98 ? "A" : "nothing"],
    [
      "The girl stands",
      v > 1.98 || v < 0.02 ? "at her old place" : "on the way",
    ],
  ],
  phone: PHONE,
  scene: function Mirror({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = sizeOf(phone);
    const map = plan(
      phone ? [-2.2, 3.4] : [-3.6, 5],
      phone ? [-1.6, 4] : [-1, 4],
      [0, 0, W, H],
    );
    const mid = 30;
    const [r, from] = [3, 5];
    const place = (deg: number): Spot =>
      map.to(r * Math.cos(rad(deg)), r * Math.sin(rad(deg)));
    // The way over the mirror is a straight line.
    const [p, q] = [place(from), place(2 * mid - from)];
    const t = v <= 1 ? easy(cap(v)) : 1 - easy(cap(v - 1));
    const at: Spot = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const [m0, m1] = [
      map.to(-9 * Math.cos(rad(mid)), -9 * Math.sin(rad(mid))),
      map.to(9 * Math.cos(rad(mid)), 9 * Math.sin(rad(mid))),
    ];
    const size = phone ? 0.95 : 1.05;
    return (
      <>
        <Ground map={map} size={phone ? 11 : 13} tone="#E0F2FE" numbers={0} />
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7DD3FC" />
            <stop offset="0.5" stopColor="#F0F9FF" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path
          d={`M${m0.map(px).join(" ")}L${m1.map(px).join(" ")}`}
          stroke="#0369A1"
          strokeWidth="13"
        />
        <path
          d={`M${m0.map(px).join(" ")}L${m1.map(px).join(" ")}`}
          stroke={`url(#${id})`}
          strokeWidth="8"
        />
        <path
          d={`M${p.map(px).join(" ")}L${q.map(px).join(" ")}`}
          stroke={SECOND}
          strokeWidth="2.6"
          strokeDasharray="6 6"
        />
        <g opacity="0.35">
          <Kid at={p} name="" i={1} size={size} />
          <Kid at={q} name="" i={1} size={size} />
        </g>
        <Kid at={at} name="P" i={1} size={size} />
        <Card
          at={map.to(-0.9, -0.9 * Math.tan(rad(mid)))}
          text="mirror"
          side={phone ? "up" : "left"}
          far={phone ? 44 : 40}
          near={10}
          color="#0369A1"
          size={phone ? 13 : 15}
        />
        <Card
          at={[p[0] + 24 * size, p[1]]}
          text="start"
          side="right"
          far={phone ? 16 : 34}
          near={5}
          color={LINK}
          size={phone ? 13 : 15}
        />
        <Card
          at={[q[0], q[1] - 32 * size]}
          text="mirror picture"
          side="up"
          far={16}
          near={4}
          color={SECOND}
          size={phone ? 13 : 15}
        />
      </>
    );
  },
  caption: (v) =>
    v < 0.98
      ? "A sends every point to its mirror picture."
      : v < 1.98
        ? "Now use A again. The mirror sends the picture back."
        : "After two times everything is as before: A · A = I. So A is its own inverse.",
};

/* ---------- 4.4, question 17: a cube made of slices ---------- */

export const cube17: Story = {
  title: "|A| · |adj A| = |A|³ as a cube",
  control: {
    id: "d",
    label: "Value of |A|",
    min: 2,
    max: 5,
    step: 1,
    initial: 3,
  },
  readouts: (v) => {
    const d = Math.round(v);
    return [
      ["All cubes = |A|³", String(d ** 3)],
      ["Slices = |A|", String(d)],
      ["One slice = |adj A|", `${d ** 3} ÷ ${d} = ${d * d}`],
    ];
  },
  phone: PHONE,
  scene: function Cube({ v }) {
    const { phone } = useLook();
    const [W, H] = sizeOf(phone);
    const d = Math.min(5, Math.max(2, Math.round(v)));
    const s = (phone ? 104 : 124) / d;
    const [cx, cy] = [phone ? 160 : 250, phone ? 170 : 170];
    // Front corner of the block, x to the right, y to the back, z up.
    const at = (x: number, y: number, z: number): Spot => [
      cx + (x - y) * s * 0.86,
      cy + (x + y) * s * 0.42 - z * s + s * d * 0.2,
    ];
    const slice = (
      z0: number,
      lift: number,
      tone: [string, string, string],
    ) => {
      const up = z0 + lift;
      const list = Array.from({ length: d }, (_, i) => i);
      return (
        <g key={z0} stroke="#0F172A" strokeWidth="1.1" strokeLinejoin="round">
          {list.flatMap((i) =>
            list.map((j) => (
              <path
                key={`t${i}${j}`}
                fill={tone[0]}
                d={polygon([
                  at(i, j, up + 1),
                  at(i + 1, j, up + 1),
                  at(i + 1, j + 1, up + 1),
                  at(i, j + 1, up + 1),
                ])}
              />
            )),
          )}
          {list.map((i) => (
            <g key={i}>
              <path
                fill={tone[1]}
                d={polygon([
                  at(i, d, up),
                  at(i + 1, d, up),
                  at(i + 1, d, up + 1),
                  at(i, d, up + 1),
                ])}
              />
              <path
                fill={tone[2]}
                d={polygon([
                  at(d, i, up),
                  at(d, i + 1, up),
                  at(d, i + 1, up + 1),
                  at(d, i, up + 1),
                ])}
              />
            </g>
          ))}
        </g>
      );
    };
    const top = phone ? at(0, 0, d + 0.75) : at(d, 0, d + 1);
    return (
      <>
        <rect width={W} height={H} fill="#EFF6FF" />
        <rect y={H - 60} width={W} height="60" fill="#D6C2A5" />
        {Array.from({ length: d }, (_, z) =>
          slice(
            z,
            z === d - 1 ? 0.75 : 0,
            z === d - 1
              ? ["#FDE047", "#FACC15", "#EAB308"]
              : ["#93C5FD", "#60A5FA", "#3B82F6"],
          ),
        )}
        <Card
          at={[top[0], top[1] + (phone ? 0 : s * 0.4)]}
          text={`one slice: ${d}² = ${d * d}`}
          side={phone ? "up" : "right"}
          far={phone ? 18 : 44}
          near={5}
          color="#A16207"
          size={phone ? 13.5 : 16}
          keep={[0, W]}
        />
        <Pill
          at={[phone ? W / 2 : 490, phone ? H - 84 : 236]}
          text={`${d}³ = ${d} × ${d * d} = ${d ** 3}`}
          color={LINK}
          size={phone ? 15 : 18}
        />
        <Kid
          at={[phone ? 34 : 60, H - 36]}
          name={String(d)}
          i={3}
          size={phone ? 0.9 : 1.1}
        />
      </>
    );
  },
  caption: (v) => {
    const d = Math.round(v);
    return `A · adj A = |A| I has the determinant ${d} · ${d} · ${d} = ${d ** 3}. It is made of |A| = ${d} slices. So one slice, |adj A|, is ${d}² = ${d * d}.`;
  },
};

/* ---------- 4.4, question 18: there and back ---------- */

const [P0, P1]: [Spot, Spot] = [
  [2, 0.5],
  [-1, 1.25],
];
export const undo18: Story = {
  title: "A makes the house larger. A⁻¹ brings it back",
  control: {
    id: "way",
    label: "First A, then A⁻¹",
    min: 0,
    max: 2,
    step: 0.02,
    initial: 0,
    display: (v) => (v <= 0 ? "start" : v <= 1 ? "A" : "A⁻¹"),
  },
  readouts: (v) => {
    const t = v <= 1 ? cap(v) : 1 - cap(v - 1);
    return [
      [
        "Area of the wall",
        num(v > 0.98 && v < 1.02 ? 3 : t < 0.02 ? 1 : areaAt(t)),
      ],
      ["det A", "3"],
      ["det A⁻¹", "1/3"],
    ];
  },
  phone: PHONE,
  scene: function Undo({ v }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = sizeOf(phone);
    const map = plan(
      phone ? [-1.7, 2.7] : [-3, 4.2],
      phone ? [-0.9, 3.6] : [-0.6, 3.5],
      [0, 0, W, H],
    );
    const t = v <= 1 ? easy(cap(v)) : 1 - easy(cap(v - 1));
    const [a, b] = turned(t);
    const at = (x: number, y: number): Spot =>
      map.to(a[0] * x + b[0] * y, a[1] * x + b[1] * y);
    const wall = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
    const font = phone ? 13.5 : 16;
    const big = t > 0.98;
    return (
      <>
        <Ground map={map} step={1} size={phone ? 12 : 13} />
        <defs>
          <pattern id={id} width="16" height="10" patternUnits="userSpaceOnUse">
            <rect width="16" height="10" fill="#FCA5A5" />
            <path
              d="M0 0H16M0 5H16M4 0V5M12 5V10"
              stroke="#B91C1C"
              strokeWidth="1"
              opacity="0.6"
            />
          </pattern>
        </defs>
        <path
          d={polygon([at(-0.12, 1), at(1.12, 1), at(0.5, 1.5)])}
          fill="#7F1D1D"
          stroke="#450A0A"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={polygon(wall)}
          fill={`url(#${id})`}
          stroke="#7F1D1D"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d={polygon([at(0.38, 0), at(0.62, 0), at(0.62, 0.5), at(0.38, 0.5)])}
          fill="#92400E"
        />
        <path
          d={polygon([
            at(0.1, 0.55),
            at(0.3, 0.55),
            at(0.3, 0.8),
            at(0.1, 0.8),
          ])}
          fill="#FEF9C3"
          stroke="#7F1D1D"
          strokeWidth="1.6"
        />
        <path
          d={polygon([
            at(0.7, 0.55),
            at(0.9, 0.55),
            at(0.9, 0.8),
            at(0.7, 0.8),
          ])}
          fill="#FEF9C3"
          stroke="#7F1D1D"
          strokeWidth="1.6"
        />
        <Pill
          at={[phone ? 90 : 120, 28]}
          text={
            v <= 0.02
              ? "area 1"
              : big
                ? "area 3"
                : v <= 1
                  ? "A: area × 3"
                  : v > 1.98
                    ? "area 1 again"
                    : "A⁻¹: area × 1/3"
          }
          color={v <= 1 ? BAD : GOOD}
          fill={v <= 1 ? BAD : GOOD}
          size={font}
        />
      </>
    );
  },
  caption: (v) =>
    v <= 0.02
      ? "The wall has the area 1."
      : v <= 1
        ? "A makes every area det A = 3 times as large."
        : v < 1.98
          ? "A⁻¹ must undo this. So it makes every area 1/3 as large."
          : "Back again: 3 × 1/3 = 1. So det(A⁻¹) = 1/det(A).",
};
function turned(t: number): [Spot, Spot] {
  return [
    [1 + (P0[0] - 1) * t, P0[1] * t],
    [P1[0] * t, 1 + (P1[1] - 1) * t],
  ];
}
function areaAt(t: number) {
  const [[a, b], [c, d]] = turned(t);
  return a * d - b * c;
}

/* ---------- 4.5: two roads ---------- */

interface Roads {
  title: string;
  /** ax + by = c */
  roads: [a: number, b: number, c: number][];
  names: [string, string];
  meet?: { at: Spot; text: [string, string, string] };
  view: { x: [number, number]; y: [number, number] };
  tall?: { x: [number, number]; y: [number, number] };
  /** x where each child starts, and where the names stand. */
  start: [number, number];
  cards: [x: number, side: Side][];
  small?: [x: number, side: Side][];
  det: string;
  step?: number;
}
function twoRoads(spec: Roads): Story {
  const { roads, meet, names, start } = spec;
  const y = (i: number, x: number) =>
    (roads[i][2] - roads[i][0] * x) / roads[i][1];
  return {
    title: spec.title,
    control: {
      id: "walk",
      label: meet
        ? "Let the children walk, then read x and y"
        : "Let the children walk",
      min: 0,
      max: meet ? 2 : 1,
      step: 0.02,
      initial: 0,
      display: (v) => (v <= 1 ? `${Math.round(v * 100)} %` : "read x and y"),
    },
    readouts: (v) => [
      ["|A|", spec.det],
      [
        "Solution",
        meet
          ? v >= 1
            ? `x = ${meet.text[1]}, y = ${meet.text[2]}`
            : "where they meet"
          : "none",
      ],
      ["System", meet ? "consistent" : "inconsistent"],
    ],
    phone: PHONE,
    scene: function Roads({ v }) {
      const { phone } = useLook();
      const [W, H] = sizeOf(phone);
      const view = phone ? (spec.tall ?? spec.view) : spec.view;
      const map = plan(view.x, view.y, [0, 0, W, H]);
      const t = easy(cap(v));
      const read = cap(v - 1);
      const size = phone ? 0.74 : 0.86;
      const font = phone ? 13 : 15.5;
      const tone = [LINK, BAD];
      const goal = meet?.at[0];
      const places = [0, 1].map((i) => {
        const end = goal ?? (i ? view.x[0] + 0.6 : view.x[1] - 0.6);
        const x = start[i] + (end - start[i]) * t;
        return map.to(x, y(i, x));
      });
      const target = meet && map.to(...meet.at);
      const cards = phone ? (spec.small ?? spec.cards) : spec.cards;
      return (
        <>
          <Ground map={map} step={spec.step ?? 1} size={phone ? 11 : 12.5} />
          {roads.map((_, i) => {
            const d = `M${map.to(map.x[0], y(i, map.x[0])).map(px).join(" ")}L${map.to(map.x[1], y(i, map.x[1])).map(px).join(" ")}`;
            return (
              <g key={i}>
                <path d={d} stroke="#64748B" strokeWidth={phone ? 16 : 20} />
                <path d={d} stroke={tone[i]} strokeWidth="3.4" />
              </g>
            );
          })}
          {roads.map((_, i) => {
            const [x, side] = cards[i];
            return (
              <Card
                key={i}
                at={map.to(x, y(i, x))}
                text={names[i]}
                side={side}
                far={phone ? 26 : 32}
                near={10}
                color={tone[i]}
                size={font}
                keep={[2, W - 2]}
              />
            );
          })}
          {target && read > 0 && (
            <g>
              <path
                d={`M${target.map(px).join(" ")}L${px(target[0])} ${px(target[1] + (map.to(0, 0)[1] - target[1]) * read)}M${target.map(px).join(" ")}L${px(target[0] + (map.to(0, 0)[0] - target[0]) * read)} ${px(target[1])}`}
                stroke={GOOD}
                strokeWidth="3"
                strokeDasharray="6 5"
              />
            </g>
          )}
          {places.map((at, i) => (
            <Kid
              key={i}
              at={[
                at[0] +
                  (t > 0.8 && meet
                    ? (i ? 1 : -1) * 22 * size * cap((t - 0.8) / 0.2)
                    : 0),
                at[1] - 27 * size,
              ]}
              name={String(i + 1)}
              i={i}
              shirt={tone[i]}
              size={size}
            />
          ))}
          {target && t > 0.97 && <Flag at={target} size={phone ? 1.4 : 1.7} />}
          {target && t > 0.97 && (
            <Pill
              at={[phone ? W / 2 : 120, 26]}
              text={`${meet.text[0]} ✓`}
              color={GOOD}
              fill={GOOD}
              size={phone ? 14.5 : 17}
            />
          )}
          {!meet && t > 0.97 && (
            <Pill
              at={[phone ? W / 2 : 130, 26]}
              text="They never meet"
              color={BAD}
              fill={BAD}
              size={phone ? 14.5 : 17}
            />
          )}
        </>
      );
    },
    caption: (v) =>
      meet
        ? v < 0.97
          ? "Every equation is a straight road. Where do both children meet?"
          : v < 1.6
            ? "They meet at one place. So the system has exactly one solution."
            : `Read it on the map: x = ${meet.text[1]} and y = ${meet.text[2]}.`
        : v < 0.97
          ? "Both roads have the same direction."
          : "The roads are parallel. No point is on both roads: no solution.",
  };
}
export const road1 = twoRoads({
  title: "Do the two roads meet?",
  roads: [
    [1, 2, 2],
    [2, 3, 3],
  ],
  names: ["x + 2y = 2", "2x + 3y = 3"],
  meet: { at: [0, 1], text: ["(0, 1)", "0", "1"] },
  view: { x: [-4, 4], y: [-1.6, 3.4] },
  tall: { x: [-2.6, 2.6], y: [-2, 4] },
  start: [2.4, -2.3],
  cards: [
    [2.8, "up"],
    [1.8, "down"],
  ],
  small: [
    [2, "up"],
    [1.7, "down"],
  ],
  det: "1·3 − 2·2 = −1",
});
export const road2 = twoRoads({
  title: "Do the two roads meet?",
  roads: [
    [2, -1, 5],
    [1, 1, 4],
  ],
  names: ["2x − y = 5", "x + y = 4"],
  meet: { at: [3, 1], text: ["(3, 1)", "3", "1"] },
  view: { x: [-1.6, 7.6], y: [-1.9, 4.2] },
  tall: { x: [-0.9, 5.4], y: [-2.6, 4.8] },
  start: [2, 0.6],
  cards: [
    [4, "right"],
    [1.4, "left"],
  ],
  small: [
    [2, "left"],
    [1.6, "up"],
  ],
  det: "2·1 − (−1)·1 = 3",
});
export const road3 = twoRoads({
  title: "Do the two roads meet?",
  roads: [
    [1, 3, 5],
    [2, 6, 8],
  ],
  names: ["x + 3y = 5", "2x + 6y = 8"],
  view: { x: [-0.3, 5.1], y: [-0.5, 2.7] },
  tall: { x: [-0.3, 3.6], y: [-0.9, 3.4] },
  start: [0.5, 4.3],
  cards: [
    [3.4, "up"],
    [1.6, "down"],
  ],
  small: [
    [2.4, "up"],
    [1.5, "down"],
  ],
  det: "1·6 − 3·2 = 0",
});
export const road8 = twoRoads({
  title: "Where do the two roads cross?",
  roads: [
    [2, -1, -2],
    [3, 4, 3],
  ],
  names: ["2x − y = −2", "3x + 4y = 3"],
  meet: { at: [-5 / 11, 12 / 11], text: ["(−5/11, 12/11)", "−5/11", "12/11"] },
  view: { x: [-3.4, 3.4], y: [-1, 3.2] },
  tall: { x: [-2.2, 2.2], y: [-1.3, 3.8] },
  start: [0.4, 2.2],
  cards: [
    [-1.2, "left"],
    [1.7, "up"],
  ],
  small: [
    [0.3, "right"],
    [1.4, "down"],
  ],
  det: "2·4 − (−1)·3 = 11",
});
export const road9 = twoRoads({
  title: "Where do the two roads cross?",
  roads: [
    [4, -3, 3],
    [3, -5, 7],
  ],
  names: ["4x − 3y = 3", "3x − 5y = 7"],
  meet: {
    at: [-6 / 11, -19 / 11],
    text: ["(−6/11, −19/11)", "−6/11", "−19/11"],
  },
  view: { x: [-4.2, 4.2], y: [-3.6, 1.6] },
  tall: { x: [-2.6, 2.6], y: [-4, 1.9] },
  start: [1.3, -2.2],
  cards: [
    [1.4, "right"],
    [2.4, "down"],
  ],
  small: [
    [1.2, "left"],
    [1.4, "down"],
  ],
  det: "4·(−5) − (−3)·3 = −11",
});

/* ---------- 4.5, question 16: the shop ---------- */

const BILLS = [
  [4, 3, 2, 60],
  [2, 4, 6, 90],
  [6, 2, 3, 70],
];
const PRICES = [5, 8, 8];
const GOODS = [
  ["Onion", "#B45309"],
  ["Wheat", "#CA8A04"],
  ["Rice", "#64748B"],
];
export const shop16: Story = {
  title: "Three bills, three prices",
  control: {
    id: "bill",
    label: "Read the bills, find the prices, test them",
    min: 0,
    max: 7,
    step: 0.05,
    initial: 0,
    display: (v) =>
      v <= 0
        ? "start"
        : v <= 3
          ? `bill ${Math.ceil(v)}`
          : v <= 4
            ? "prices"
            : `test bill ${Math.ceil(v - 4)}`,
  },
  readouts: (v) => [
    ["Onions", v >= 4 ? "₹ 5 per kg" : "x = ?"],
    ["Wheat", v >= 4 ? "₹ 8 per kg" : "y = ?"],
    ["Rice", v >= 4 ? "₹ 8 per kg" : "z = ?"],
  ],
  phone: { view: [0, 0, 360, 430] },
  scene: function Shop({ v }) {
    const { phone } = useLook();
    const [W, H] = phone ? [360, 430] : [640, 380];
    const known = v >= 3.5;
    const each = phone ? 112 : 176;
    const x0 = W / 2 - 1.5 * each;
    const shelf = phone ? 148 : 150;
    const sack = (k: number) => {
      const [name, tone] = GOODS[k];
      const x = x0 + (k + 0.5) * each;
      return (
        <g key={name}>
          <g
            transform={`translate(${px(x)} ${shelf}) scale(${phone ? 0.86 : 1})`}
          >
            <path
              d="M-34 0Q-44 -46 -26 -56H26Q44 -46 34 0Z"
              fill="#E7C99B"
              stroke="#92400E"
              strokeWidth="2"
            />
            {Array.from({ length: 9 }, (_, i) => (
              <circle
                key={i}
                cx={-22 + (i % 5) * 11 + (i > 4 ? 5 : 0)}
                cy={-57 - (i > 4 ? 8 : 0)}
                r={k ? 5 : 8.5}
                fill={tone}
                stroke="#fff"
                strokeOpacity="0.5"
              />
            ))}
            <text
              y="-22"
              textAnchor="middle"
              fontSize="15"
              fontWeight="800"
              fill="#451A03"
            >
              {name}
            </text>
          </g>
          <Pill
            at={[x, shelf + 20]}
            text={known ? `₹ ${PRICES[k]} / kg` : `${"xyz"[k]} = ?`}
            color={known ? GOOD : "#C0222E"}
            fill={known ? GOOD : "#fff"}
            size={phone ? 13.5 : 16}
          />
        </g>
      );
    };
    const top = shelf + 48;
    const high = (H - top - 8) / 3;
    return (
      <>
        <rect width={W} height={H} fill="#FFF7ED" />
        <path
          d={Array.from(
            { length: phone ? 9 : 16 },
            (_, i) => `M${i * 40} 0h40v26a20 12 0 0 1 -40 0Z`,
          )
            .filter((_, i) => i % 2 === 0)
            .join("")}
          fill="#C0222E"
        />
        <path
          d={Array.from(
            { length: phone ? 9 : 16 },
            (_, i) => `M${i * 40} 0h40v26a20 12 0 0 1 -40 0Z`,
          )
            .filter((_, i) => i % 2)
            .join("")}
          fill="#FECACA"
        />
        <rect x="0" y={shelf} width={W} height="7" fill="#92400E" />
        {[0, 1, 2].map(sack)}
        {BILLS.map(([a, b, c, sum], i) => {
          const seen = cap((v - i) / 0.4);
          const test = cap((v - 4 - i) / 0.6);
          const live = (v > i && v <= i + 1) || (v > 4 + i && v <= 5 + i);
          const y = top + i * high;
          const left = phone ? 52 : 92;
          const wide = W - left - (phone ? 8 : 60);
          const plain = `${a}x + ${b}y + ${c}z = ${sum}`;
          const work = `${a}×5 + ${b}×8 + ${c}×8 = ${sum}`;
          return (
            <g key={i} opacity={px(0.25 + 0.75 * seen)}>
              <Kid
                at={[phone ? 27 : 52, y + high / 2 - 4]}
                name={String(i + 1)}
                i={i}
                size={phone ? 0.78 : 0.82}
              />
              <rect
                x={left}
                y={px(y + 4)}
                width={wide}
                height={px(high - 9)}
                rx="11"
                fill={live ? "#FEF9C3" : "#fff"}
                stroke={test >= 1 ? GOOD : live ? "#CA8A04" : "#CBD5E1"}
                strokeWidth={live ? 2.4 : 1.5}
              />
              <text
                x={left + (phone ? 10 : 16)}
                y={px(y + high / 2 - (phone ? 6 : 5))}
                fontSize={phone ? 12 : 14.5}
                fontWeight="600"
                fill="#475569"
              >
                {`${a} kg onions, ${b} kg wheat, ${c} kg rice: ₹ ${sum}`}
              </text>
              <text
                x={left + (phone ? 10 : 16)}
                y={px(y + high / 2 + (phone ? 15 : 17))}
                fontSize={phone ? 15 : 17.5}
                fontWeight="800"
                fill={test > 0 ? GOOD : "#0F172A"}
              >
                {test > 0 ? work : plain}
              </text>
              {test >= 1 && (
                <Mark
                  at={[left + wide - 20, y + high / 2 + (phone ? 10 : 0)]}
                  ok
                  size={phone ? 0.9 : 1.1}
                />
              )}
            </g>
          );
        })}
      </>
    );
  },
  caption: (v) => {
    if (v <= 0.02)
      return "Three children bought onions, wheat and rice. What is the price of 1 kg?";
    if (v <= 3) return "Every bill is one equation: kilograms times price.";
    if (v <= 4) return "The matrix method gives the prices: ₹ 5, ₹ 8 and ₹ 8.";
    return "Test: put the prices into every bill. All three fit.";
  },
};

/* ---------- Miscellaneous 1 and 2: a glass that is always full ---------- */

interface Glass {
  title: string;
  names: [string, string];
  full: string;
  letter: string;
  extra?: [string, string];
  end: string;
}
function glass({ title, names, full, letter, extra, end }: Glass): Story {
  return {
    title,
    control: {
      id: "angle",
      label: `Turn the angle ${letter}`,
      unit: "°",
      min: 0,
      max: 90,
      step: 1,
      initial: 35,
    },
    readouts: (t) => [
      [`sin²${letter}`, num(Math.sin(rad(t)) ** 2, 3)],
      [`cos²${letter}`, num(Math.cos(rad(t)) ** 2, 3)],
      ["Together", "1"],
    ],
    phone: PHONE,
    scene: function Juice({ v }) {
      const { phone } = useLook();
      const [W, H] = sizeOf(phone);
      const s = Math.sin(rad(v)) ** 2;
      const [cx, top, wide, high] = phone
        ? [180, 78, 104, 190]
        : [320, 62, 128, 236];
      const base = top + high;
      const font = phone ? 13.5 : 16;
      const level = base - high * (1 - s);
      const bottle = (x: number, tone: string, name: string, share: number) => (
        <g transform={`translate(${x} ${base}) scale(${phone ? 0.72 : 1})`}>
          <path
            d="M-26 0V-88Q-26 -108 -11 -116V-146H11V-116Q26 -108 26 -88V0Z"
            fill="#fff"
            stroke="#475569"
            strokeWidth="3"
          />
          <path d={`M-23 -3V${px(-3 - 82 * (1 - share))}H23V-3Z`} fill={tone} />
          <rect x="-13" y="-156" width="26" height="12" rx="3" fill={tone} />
          <text
            y="24"
            textAnchor="middle"
            fontSize={phone ? 19 : 16}
            fontWeight="800"
            fill={tone}
          >
            {name}
          </text>
        </g>
      );
      return (
        <>
          <rect width={W} height={H} fill="#F0F9FF" />
          <rect y={base} width={W} height={H - base} fill="#E3C79C" />
          <rect
            x={cx - wide / 2}
            y={px(level)}
            width={wide}
            height={px(high * (1 - s))}
            fill="#F59E0B"
          />
          <rect
            x={cx - wide / 2}
            y={top}
            width={wide}
            height={px(high * s)}
            fill="#EC4899"
          />
          <path
            d={`M${cx - wide / 2 - 4} ${top - 16}V${base + 3}H${cx + wide / 2 + 4}V${top - 16}`}
            fill="none"
            stroke="#475569"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d={`M${cx - wide / 2 - 14} ${top}H${cx + wide / 2 + 14}`}
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeDasharray="7 5"
          />
          {s > 0.1 && (
            <text
              x={cx}
              y={px(top + (high * s) / 2 + 6)}
              textAnchor="middle"
              fontSize={font}
              fontWeight="800"
              fill="#fff"
            >
              {names[0]}
            </text>
          )}
          {s < 0.9 && (
            <text
              x={cx}
              y={px(base - (high * (1 - s)) / 2 + 6)}
              textAnchor="middle"
              fontSize={font}
              fontWeight="800"
              fill="#451A03"
            >
              {names[1]}
            </text>
          )}
          {bottle(
            phone ? 62 : 130,
            "#EC4899",
            phone ? `sin²${letter}` : `sin²${letter}`,
            s,
          )}
          {bottle(phone ? 298 : 510, "#F59E0B", `cos²${letter}`, 1 - s)}
          <Pill
            at={[cx, top - 36]}
            text={full}
            color={GOOD}
            fill={GOOD}
            size={phone ? 14 : 16.5}
          />
          {extra && (
            <g>
              <Pill
                at={[phone ? W / 2 : 180, H - (phone ? 62 : 34)]}
                text={extra[0]}
                color={LINK}
                size={phone ? 12.5 : 14}
              />
              <Pill
                at={[phone ? W / 2 : 460, H - (phone ? 30 : 34)]}
                text={extra[1]}
                color={BAD}
                size={phone ? 12.5 : 14}
              />
            </g>
          )}
        </>
      );
    },
    caption: () => end,
  };
}
export const glass1 = glass({
  title: "x sin²θ and x cos²θ always fill the glass up to x",
  names: ["x sin²θ", "x cos²θ"],
  full: "always full: x",
  letter: "θ",
  extra: ["+ sin θ cos θ and − sin θ cos θ: gone", "−x³ − x + x = −x³"],
  end: "Turn θ: one part grows, the other one shrinks. The sum is always x. So θ has no effect.",
});
export const glass2 = glass({
  title: "sin²α and cos²α always fill the glass up to 1",
  names: ["sin²α", "cos²α"],
  full: "always full: 1",
  letter: "α",
  end: "The determinant becomes sin²α + cos²α. The glass is always full: the value is 1.",
});

/* ---------- Miscellaneous 9: a lift between two floors ---------- */

export const lift9: Story = {
  title: "det A = 2 + 2 sin²θ as a lift",
  control: {
    id: "theta",
    label: "Turn θ from 0 to 2π",
    unit: "°",
    min: 0,
    max: 360,
    step: 5,
    initial: 0,
  },
  readouts: (t) => [
    ["sin²θ", num(Math.sin(rad(t)) ** 2, 3)],
    ["det A", num(2 + 2 * Math.sin(rad(t)) ** 2, 3)],
    ["Between", "2 and 4"],
  ],
  phone: PHONE,
  scene: function Lift({ v }) {
    const { phone } = useLook();
    const [W, H] = sizeOf(phone);
    const value = 2 + 2 * Math.sin(rad(v)) ** 2;
    const [left, wide] = phone ? [150, 180] : [330, 220];
    const floor = (n: number) => H - 28 - n * (phone ? 66 : 62);
    const y = floor(value);
    const [cx, cy, r] = phone ? [74, 200, 52] : [160, 190, 88];
    const tip: Spot = [cx + r * Math.cos(rad(v)), cy - r * Math.sin(rad(v))];
    return (
      <>
        <rect width={W} height={H} fill="#E0F2FE" />
        <rect y={H - 28} width={W} height="28" fill="#86C06C" />
        <rect
          x={left}
          y={floor(5)}
          width={wide}
          height={px(H - 28 - floor(5))}
          fill="#F1F5F9"
          stroke="#475569"
          strokeWidth="3"
        />
        <rect
          x={left}
          y={floor(4)}
          width={wide}
          height={px(floor(2) - floor(4))}
          fill="#BBF7D0"
          opacity="0.7"
        />
        {[1, 2, 3, 4].map((n) => (
          <g key={n}>
            <path
              d={`M${left} ${floor(n)}h${wide}`}
              stroke={n === 2 || n === 4 ? GOOD : "#94A3B8"}
              strokeWidth={n === 2 || n === 4 ? 4 : 2}
            />
            <Words
              x={left - 12}
              y={floor(n) + 6}
              size={phone ? 15 : 17}
              anchor="end"
              color={n === 2 || n === 4 ? GOOD : "#64748B"}
            >
              {String(n)}
            </Words>
          </g>
        ))}
        <path
          d={`M${left + wide / 2} ${floor(5)}V${px(y - 58)}`}
          stroke="#0F172A"
          strokeWidth="3"
        />
        <rect
          x={left + wide / 2 - 36}
          y={px(y - 60)}
          width="72"
          height="60"
          rx="5"
          fill="#FDE68A"
          stroke="#92400E"
          strokeWidth="3"
        />
        <Kid at={[left + wide / 2, y - 27]} name="" i={4} size={0.86} />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#fff"
          stroke="#475569"
          strokeWidth="3"
        />
        <path
          d={`M${cx - r} ${cy}H${cx + r}`}
          stroke="#94A3B8"
          strokeWidth="1.6"
        />
        <path
          d={`M${cx} ${cy}L${tip.map(px).join(" ")}`}
          stroke={LINK}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d={`M${px(tip[0])} ${cy}V${px(tip[1])}`}
          stroke="#EC4899"
          strokeWidth="5"
        />
        <Post at={tip} color={LINK} />
        <Words x={cx} y={cy + r + 24} size={phone ? 13 : 15} color={LINK}>
          {`θ = ${num(v)}°`}
        </Words>
        <Words x={cx} y={cy - r - 12} size={phone ? 13 : 15} color="#BE185D">
          {`sin θ = ${num(Math.sin(rad(v)))}`}
        </Words>
        <Pill
          at={[phone ? W / 2 : 160, 28]}
          text={`det A = ${num(value)}`}
          color={GOOD}
          fill={GOOD}
          size={phone ? 15 : 17}
        />
      </>
    );
  },
  caption: () =>
    "sin²θ is never below 0 and never above 1. So the lift stays between 2 and 4, and it reaches both floors.",
};
