"use client";

import React, { useId } from "react";
import { angleText, around, bow, piName, rad } from "../../shared/angle";
import { chartStory } from "../../shared/chart-frame";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { trace, Words } from "../../shared/graph-math";
import {
  GOOD,
  Kid,
  Lawn,
  LINK,
  Mark,
  SECOND,
  type Spot,
} from "../../shared/people";
import { beams, Pill, Slice, twoCabins } from "./fair";

const { atan, sqrt, cos, PI } = Math;
const deg = (r: number) => (r * 180) / PI;
const THIRD = "#B45309";
const at = (d: number, digits = 0) => `${num(d, digits)}°`;
const part = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));
const easy = (t: number) => t * t * (3 - 2 * t);

/* ---------- Exercise 2.2, questions 1 to 7 and 9 ---------- */

export const tripleSine = twoCabins({
  title: "sin 3θ = 3x − 4x³ with x = sin θ",
  fn: "sin",
  times: 3,
  range: [-30, 30],
  start: 15,
  names: ["x = sin θ", "3x − 4x³"],
});
export const tripleCosine = twoCabins({
  title: "cos 3θ = 4x³ − 3x with x = cos θ",
  fn: "cos",
  times: 3,
  range: [0, 60],
  start: 20,
  names: ["x = cos θ", "4x³ − 3x"],
});
export const halfTangent = beams({
  title: "Half of the angle tan⁻¹ x",
  control: {
    id: "x",
    label: "Height x of the upper light on the wall",
    min: 0.3,
    max: 1.1,
    step: 0.05,
    initial: 0.75,
  },
  readouts: (x) => [
    ["θ = tan⁻¹ x", at(deg(atan(x)), 1)],
    ["(√(1 + x²) − 1)/x", num((sqrt(1 + x * x) - 1) / x, 3)],
    ["tan(θ/2)", num(Math.tan(atan(x) / 2), 3)],
  ],
  beams: (x) => [
    { deg: deg(atan(x)), color: LINK, name: "θ", hit: `x = ${num(x)}` },
    {
      deg: deg(atan(x)) / 2,
      color: SECOND,
      name: "θ/2",
      hit: num((sqrt(1 + x * x) - 1) / x, 3),
    },
  ],
  caption: (x) =>
    `The violet beam has half the angle. It meets the wall at (√(1 + x²) − 1)/x = ${num((sqrt(1 + x * x) - 1) / x, 3)}.`,
});
export const halfAngle = beams({
  title: "tan(x/2) from cos x",
  control: {
    id: "x",
    label: "Angle x of the blue beam",
    min: 20,
    max: 84,
    step: 2,
    initial: 60,
    unit: "°",
  },
  readouts: (x) => [
    ["cos x", num(cos(rad(x)), 3)],
    ["√((1 − cos x)/(1 + cos x))", num(Math.tan(rad(x / 2)), 3)],
    ["x/2", at(x / 2)],
  ],
  circle: true,
  beams: (x) => [
    { deg: x, color: LINK, name: "x", foot: "cos x" },
    {
      deg: x / 2,
      color: SECOND,
      name: "x/2",
      hit: num(Math.tan(rad(x / 2)), 3),
    },
  ],
  caption: (x) =>
    `The violet beam has the angle ${num(x / 2)}°. The root gives exactly its height: ${num(Math.tan(rad(x / 2)), 3)}.`,
});
export const quarterMinus = beams({
  title: "π/4 minus x",
  room: "both",
  control: {
    id: "x",
    label: "Turn the torch down by x",
    min: -20,
    max: 100,
    step: 5,
    initial: 20,
    unit: "°",
  },
  readouts: (x) => {
    const [c, s] = [cos(rad(x)), Math.sin(rad(x))];
    return [
      ["Angle now: 45° − x", at(45 - x)],
      ["(cos x − sin x)/(cos x + sin x)", num((c - s) / (c + s), 3)],
      ["tan(45° − x)", num(Math.tan(rad(45 - x)), 3)],
    ];
  },
  beams: (x) => [
    { deg: 45, color: "#64748B", name: "π/4", thin: true },
    { deg: 45 - x, from: 45, color: SECOND, name: "x" },
    {
      deg: 45 - x,
      color: LINK,
      name: "",
      hit: num(Math.tan(rad(45 - x)), 2),
    },
  ],
  caption: (x) =>
    Math.abs(x) < 0.5
      ? "The torch begins at 45° = π/4 and meets the wall at the height 1."
      : `From 45° the torch turns ${x > 0 ? "down" : "up"} by ${num(Math.abs(x), 0)}°. The fraction gives the height of its light: ${num(Math.tan(rad(45 - x)), 2)}.`,
});

/** A ladder of the length a leans on a wall. */
export const ladder: Story = {
  title: "A ladder of the length a, with its top at the height x",
  control: {
    id: "x",
    label: "Height x of the top (a = 5 m)",
    min: 0.5,
    max: 4.8,
    step: 0.1,
    initial: 3,
    unit: "m",
  },
  readouts: (x) => [
    ["Foot: √(a² − x²)", `${num(sqrt(25 - x * x))} m`],
    ["tan θ = x/√(a² − x²)", num(x / sqrt(25 - x * x), 3)],
    ["sin θ = x/a", num(x / 5, 3)],
  ],
  phone: { view: [0, 0, 360, 380] },
  scene: function Ladder({ v: x }) {
    const { phone } = useLook();
    const id = useId().replaceAll(":", "");
    const [W, H] = phone ? [360, 380] : [640, 380];
    const u = phone ? 48 : 56;
    const wall = phone ? 268 : 420;
    const ground = H - 62;
    const foot: Spot = [wall - sqrt(25 - x * x) * u, ground];
    const top: Spot = [wall, ground - x * u];
    const font = phone ? 13 : 15.5;
    const turn = deg(Math.asin(x / 5));
    const [ux, uy] = [
      (top[0] - foot[0]) / (5 * u),
      (top[1] - foot[1]) / (5 * u),
    ];
    const [nx, ny] = [-uy * 7, ux * 7];
    return (
      <>
        <Lawn id={id} wide={W} high={H} ground={ground} trees={false} />
        <rect
          x={wall}
          y={24}
          width={W - wall}
          height={ground - 24}
          fill="#E9A07C"
        />
        {Array.from({ length: Math.floor((ground - 24) / 22) }, (_, i) => (
          <path
            key={i}
            d={`M${wall} ${24 + (i + 1) * 22}H${W}M${wall + (i % 2 ? 26 : 52)} ${24 + i * 22}v22M${wall + (i % 2 ? 86 : 112)} ${24 + i * 22}v22`}
            stroke="#FDE8DC"
            strokeWidth="1.8"
          />
        ))}
        <rect x={wall - 4} y={16} width={W} height={12} fill="#7F1D1D" />
        <g stroke="#D97706" strokeWidth="5" strokeLinecap="round">
          {[1, -1].map((s) => (
            <path
              key={s}
              d={`M${px(foot[0] + nx * s)} ${px(foot[1] + ny * s)}L${px(top[0] + nx * s)} ${px(top[1] + ny * s)}`}
            />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const t = ((i + 0.5) / 12) * 5 * u;
            const [a, b] = [foot[0] + ux * t, foot[1] + uy * t];
            return (
              <path
                key={i}
                d={`M${px(a + nx)} ${px(b + ny)}L${px(a - nx)} ${px(b - ny)}`}
                strokeWidth="3.4"
              />
            );
          })}
        </g>
        <Slice at={foot} r={42} to={turn} color={SECOND} name="θ" size={font} />
        <path
          d={`M${px(foot[0])} ${ground}H${wall}`}
          stroke={GOOD}
          strokeWidth="5"
        />
        <path
          d={`M${wall} ${ground}V${px(top[1])}`}
          stroke={LINK}
          strokeWidth="5"
        />
        <Words
          x={(foot[0] + wall) / 2}
          y={ground + 23}
          size={font}
          color={GOOD}
        >
          √(a² − x²)
        </Words>
        <Pill
          at={[wall + 12, (ground + top[1]) / 2]}
          text="x"
          color={LINK}
          size={font}
          anchor="start"
        />
        <Pill
          at={[(foot[0] + top[0]) / 2 - 24, (foot[1] + top[1]) / 2 - 22]}
          text="a"
          color={THIRD}
          size={font}
        />
        <Kid
          at={[Math.max(28, foot[0] - 46), ground - 18]}
          name=""
          i={3}
          size={0.9}
        />
      </>
    );
  },
  caption: (x) =>
    `Both formulas give the same angle: tan⁻¹ ${num(x / sqrt(25 - x * x), 2)} = sin⁻¹ ${num(x / 5, 2)} = ${num(deg(Math.asin(x / 5)), 1)}°.`,
};
export const tripleTangent = beams({
  title: "Three equal turns: 3 tan⁻¹(x/a)",
  room: "both",
  base: "a = 1",
  control: {
    id: "x",
    label: "Height x of the first light",
    min: -0.55,
    max: 0.55,
    step: 0.05,
    initial: 0.3,
  },
  readouts: (x) => [
    ["θ = tan⁻¹(x/a)", at(deg(atan(x)), 1)],
    ["(3a²x − x³)/(a³ − 3ax²)", num((3 * x - x ** 3) / (1 - 3 * x * x), 2)],
    ["tan 3θ", num(Math.tan(3 * atan(x)), 2)],
  ],
  beams: (x) => {
    const t = deg(atan(x));
    return [
      { deg: t, color: LINK, name: "θ", hit: `x = ${num(x)}` },
      { deg: 2 * t, from: t, color: SECOND, name: "θ", thin: true },
      {
        deg: 3 * t,
        from: 2 * t,
        color: THIRD,
        name: "θ",
        hit: num(Math.tan(rad(3 * t)), 2),
      },
    ];
  },
  caption: (x) =>
    Math.abs(x) < 0.02
      ? "For x = 0 all three beams are flat."
      : `Three turns of ${num(deg(atan(x)), 1)}° make ${num(3 * deg(atan(x)), 1)}°. The long fraction is the tangent of this angle.`,
});
export const twoAngles = beams({
  title: "tan⁻¹ x and tan⁻¹ y together (here y = 1/3)",
  control: {
    id: "x",
    label: "Height x of the first light",
    min: 0.1,
    max: 0.6,
    step: 0.05,
    initial: 0.4,
  },
  readouts: (x) => [
    ["A = tan⁻¹ x", at(deg(atan(x)), 1)],
    ["B = tan⁻¹ y", at(deg(atan(1 / 3)), 1)],
    ["(x + y)/(1 − xy)", num((x + 1 / 3) / (1 - x / 3), 3)],
  ],
  beams: (x) => {
    const [a, b] = [deg(atan(x)), deg(atan(1 / 3))];
    return [
      { deg: a, color: LINK, name: "A", hit: `x = ${num(x)}` },
      {
        deg: a + b,
        from: a,
        color: SECOND,
        name: "B",
        hit: num((x + 1 / 3) / (1 - x / 3), 2),
      },
    ];
  },
  caption: (x) =>
    `First turn by A, then by B. The upper light stands at (x + y)/(1 − xy) = ${num((x + 1 / 3) / (1 - x / 3), 2)}.`,
});

/* ---------- Miscellaneous 8, 9, 10, 12 and 13 ---------- */

export const rootTangent = beams({
  title: "θ = tan⁻¹ √x and 2θ = cos⁻¹((1 − x)/(1 + x))",
  circle: true,
  control: {
    id: "x",
    label: "Value of x",
    min: 0.08,
    max: 1,
    step: 0.02,
    initial: 0.36,
  },
  readouts: (x) => [
    ["θ = tan⁻¹ √x", at(deg(atan(sqrt(x))), 1)],
    ["(1 − x)/(1 + x)", num((1 - x) / (1 + x), 3)],
    ["cos 2θ", num(cos(2 * atan(sqrt(x))), 3)],
  ],
  beams: (x) => {
    const t = deg(atan(sqrt(x)));
    return [
      { deg: t, color: LINK, name: "θ", hit: `√x = ${num(sqrt(x))}` },
      {
        deg: 2 * t,
        color: SECOND,
        name: "2θ",
        foot: num((1 - x) / (1 + x), 2),
      },
    ];
  },
  caption: (x) =>
    `The point of 2θ stands ${num((1 - x) / (1 + x), 2)} to the right. This is (1 − x)/(1 + x).`,
});
export const halfCot = beams({
  title: "cot⁻¹ of the fraction is x/2",
  control: {
    id: "x",
    label: "Angle x of the upper beam",
    min: 12,
    max: 44,
    step: 1,
    initial: 40,
    unit: "°",
  },
  readouts: (x) => {
    const [p, q] = [sqrt(1 + Math.sin(rad(x))), sqrt(1 - Math.sin(rad(x)))];
    return [
      ["Fraction (√ + √)/(√ − √)", num((p + q) / (p - q), 3)],
      ["cot(x/2)", num(1 / Math.tan(rad(x / 2)), 3)],
      ["x/2", at(x / 2, 1)],
    ];
  },
  beams: (x) => [
    { deg: x, color: LINK, name: "x" },
    {
      deg: x / 2,
      color: SECOND,
      name: "x/2",
      hit: `1/${num(1 / Math.tan(rad(x / 2)), 2)}`,
    },
  ],
  caption: (x) =>
    `The half angle is ${num(x / 2, 1)}°. Way to the wall divided by the height is ${num(1 / Math.tan(rad(x / 2)), 2)}: this is the fraction.`,
});
export const quarterHalf = beams({
  title: "x = cos 2θ gives the angle π/4 − θ",
  circle: true,
  control: {
    id: "x",
    label: "Value of x = cos 2θ",
    min: 0.1,
    max: 0.96,
    step: 0.02,
    initial: 0.5,
  },
  readouts: (x) => {
    const [p, q] = [sqrt(1 + x), sqrt(1 - x)];
    return [
      ["2θ = cos⁻¹ x", at(deg(Math.acos(x)), 1)],
      ["(√(1+x) − √(1−x))/(√(1+x) + √(1−x))", num((p - q) / (p + q), 3)],
      ["tan(45° − θ)", num(Math.tan(rad(45 - deg(Math.acos(x)) / 2)), 3)],
    ];
  },
  beams: (x) => {
    const t = deg(Math.acos(x)) / 2;
    return [
      { deg: 2 * t, color: LINK, name: "2θ", foot: `x = ${num(x)}` },
      {
        deg: 45 - t,
        color: SECOND,
        name: "",
        hit: num(Math.tan(rad(45 - t)), 2),
      },
    ];
  },
  caption: (x) => {
    const t = deg(Math.acos(x)) / 2;
    return `2θ = ${num(2 * t, 0)}°, so 45° − θ = ${num(45 - t, 1)}°. The violet beam with this angle meets the wall at the value of the fraction.`;
  },
});
export const meeting = beams({
  title: "When are both angles equal?",
  control: {
    id: "x",
    label: "Value of x",
    min: 0.05,
    max: 0.99,
    step: 0.001,
    initial: 0.2,
  },
  readouts: (x) => [
    ["tan⁻¹((1 − x)/(1 + x))", at(deg(atan((1 - x) / (1 + x))), 1)],
    ["½ tan⁻¹ x", at(deg(atan(x)) / 2, 1)],
    ["x", num(x, 3)],
  ],
  beams: (x) => {
    const [a, b] = [deg(atan((1 - x) / (1 + x))), deg(atan(x)) / 2];
    const same = Math.abs(a - b) < 0.15;
    return same
      ? [{ deg: 15, color: GOOD, name: "15°", hit: "equal!" }]
      : [
          { deg: a, color: LINK, name: at(a), hit: "left side" },
          { deg: b, color: SECOND, name: at(b), hit: "right side" },
        ];
  },
  caption: (x) => {
    const [a, b] = [deg(atan((1 - x) / (1 + x))), deg(atan(x)) / 2];
    return Math.abs(a - b) < 0.15
      ? "Both beams are one: 15° = 15°. This happens at x = 1/√3 = 0.577."
      : a > b
        ? "The blue beam is higher. Make x larger."
        : "The blue beam is lower. Make x smaller.";
  },
});
export const sineOfTangent = beams({
  title: "sin(tan⁻¹ x) = x/√(1 + x²)",
  circle: true,
  control: {
    id: "x",
    label: "Height x of the light",
    min: 0.1,
    max: 0.98,
    step: 0.02,
    initial: 0.76,
  },
  readouts: (x) => [
    ["Beam: √(1 + x²)", num(sqrt(1 + x * x), 3)],
    ["x/√(1 + x²)", num(x / sqrt(1 + x * x), 3)],
    ["sin θ", num(Math.sin(atan(x)), 3)],
  ],
  beams: (x) => [
    {
      deg: deg(atan(x)),
      color: LINK,
      name: "θ",
      hit: `x = ${num(x)}`,
      rise: "sin θ",
    },
  ],
  caption: (x) =>
    `The triangle has the sides 1, x and √(1 + x²). So sin θ = x/√(1 + x²) = ${num(x / sqrt(1 + x * x), 3)}.`,
});

/* ---------- Two kites: a sum of two angles ---------- */

interface Tri {
  /** Side beside the angle, side opposite, long side. */
  sides: [number, number, number];
  name: string;
}
export function kites({
  title,
  first,
  second,
  total,
}: {
  title: string;
  first: Tri;
  second: Tri;
  /** Sides of the whole triangle: beside, opposite, long side. */
  total: [number, number, number | null];
}): Story {
  const A = deg(atan(first.sides[1] / first.sides[0]));
  const B = deg(atan(second.sides[1] / second.sides[0]));
  return {
    title,
    control: {
      id: "look",
      label: "Look up to the first kite, then to the second one",
      min: 0,
      max: 3,
      step: 0.02,
      initial: 3,
      display: (v) => (v <= 1 ? "Angle A" : v <= 2 ? "Angle B" : "A + B"),
    },
    readouts: () => [
      [`A = ${first.name}`, at(A, 1)],
      [`B = ${second.name}`, at(B, 1)],
      ["A + B", at(A + B, 1)],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Kites({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 400] : [640, 380];
      // First triangle lies on the ground, the second one on its long side.
      const [a, b, c] = first.sides;
      const [d, e, f] = second.sides;
      const k = c / d;
      const q = around([0, 0], c, A).map((n, i) => (i ? -n : n)) as Spot;
      const r = around([0, 0], f * k, A + B).map((n, i) =>
        i ? -n : n,
      ) as Spot;
      const u = Math.min(
        (W - (phone ? 96 : 250)) / a,
        (H - (phone ? 140 : 118)) / r[1],
      );
      const hub: Spot = [phone ? 46 : 130, H - 58];
      const P = ([x, y]: Spot): Spot => [hub[0] + x * u, hub[1] - y * u];
      const [O, foot, Q, R] = [P([0, 0]), P([a, 0]), P(q), P(r)];
      const F = P([r[0], 0]);
      const one = easy(part(v, 0, 0.9));
      const two = easy(part(v, 1, 1.9));
      const three = easy(part(v, 2, 2.8));
      const font = phone ? 13 : 15.5;
      const line = (
        s: Spot,
        t: Spot,
        color: string,
        wide = 3.4,
        dash?: string,
      ) => (
        <path
          d={`M${px(s[0])} ${px(s[1])}L${px(t[0])} ${px(t[1])}`}
          stroke={color}
          strokeWidth={wide}
          strokeDasharray={dash}
          strokeLinecap="round"
        />
      );
      /** Text beside the middle of a side. */
      const side = (
        s: Spot,
        t: Spot,
        text: string,
        color: string,
        away: number,
        place = 0.5,
      ) => {
        const far = Math.hypot(t[0] - s[0], t[1] - s[1]);
        const [nx, ny] = [(t[1] - s[1]) / far, -(t[0] - s[0]) / far];
        return (
          <Words
            x={s[0] + (t[0] - s[0]) * place + nx * away}
            y={s[1] + (t[1] - s[1]) * place + ny * away + font * 0.36}
            size={font}
            color={color}
          >
            {text}
          </Words>
        );
      };
      const kite = ([x, y]: Spot, color: string) => (
        <g transform={`translate(${px(x)} ${px(y)})`}>
          <path
            d="M0 -17L13 0L0 21L-13 0Z"
            fill={color}
            stroke="#fff"
            strokeWidth="1.8"
          />
          <path d="M0 -17V21M-13 0H13" stroke="#fff" strokeWidth="1.4" />
          <path
            d="M0 21q7 7 0 13q-7 6 0 12"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
          />
        </g>
      );
      return (
        <>
          <Lawn id={id} wide={W} high={H} ground={hub[1]} trees={false} />
          {three < 0.02 && (
            <g opacity={px(one)}>
              {line(O, foot, "#475569", 2.6)}
              {line(foot, Q, "#475569", 2.6)}
              {side(foot, O, String(a), LINK, phone ? 17 : 20)}
              {side(Q, foot, String(b), LINK, phone ? 13 : 16)}
            </g>
          )}
          {one > 0.02 && line(O, Q, LINK)}
          {three < 0.02 &&
            one > 0.5 &&
            side(Q, O, String(c), LINK, phone ? 13 : 15, 0.24)}
          {two > 0.02 && (
            <g opacity={px(two)}>
              {line(Q, R, SECOND, 2.6, "7 6")}
              {line(O, R, SECOND)}
              {three < 0.02 && side(R, Q, String(e), SECOND, phone ? 14 : 17)}
              {three < 0.02 && side(O, R, String(f), SECOND, phone ? 14 : 17)}
            </g>
          )}
          {three > 0.02 && (
            <g opacity={px(three)}>
              <path
                d={`M${O.map(px).join(" ")}L${F.map(px).join(" ")}L${R.map(px).join(" ")}Z`}
                fill={GOOD}
                fillOpacity="0.14"
                stroke={GOOD}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {side(F, O, String(total[0]), GOOD, phone ? 17 : 20)}
              {side(R, F, String(total[1]), GOOD, phone ? 18 : 22)}
              {total[2] !== null &&
                side(O, R, String(total[2]), GOOD, phone ? 16 : 20)}
            </g>
          )}
          <Slice
            at={O}
            r={phone ? 44 : 54}
            to={A * one}
            color={LINK}
            name={one > 0.5 ? "A" : undefined}
            size={font}
          />
          <Slice
            at={O}
            r={phone ? 62 : 76}
            from={A}
            to={A + B * two}
            color={SECOND}
            name={two > 0.5 ? "B" : undefined}
            size={font}
          />
          {one > 0.6 && kite(Q, LINK)}
          {two > 0.6 && kite(R, SECOND)}
          <Kid
            at={[O[0] - 4, O[1] - 2]}
            name=""
            i={0}
            size={phone ? 0.76 : 0.92}
          />
        </>
      );
    },
    caption: (v) =>
      v <= 1
        ? `A = ${first.name} = ${at(A, 1)}. The triangle has the sides ${first.sides.join(", ")}.`
        : v <= 2
          ? `B = ${second.name} = ${at(B, 1)}. Its triangle stands on the long side of the first one.`
          : `Together ${at(A + B, 1)}. In the green triangle the height divided by the ground is ${total[1]}/${total[0]}.`,
  };
}
export const kites12 = kites({
  title: "tan(sin⁻¹ 3/5 + cot⁻¹ 3/2)",
  first: { sides: [4, 3, 5], name: "sin⁻¹ 3/5" },
  second: { sides: [3, 2, Number(sqrt(13).toFixed(2))], name: "cot⁻¹ 3/2" },
  total: [6, 17, null],
});
export const kitesM3 = kites({
  title: "2 sin⁻¹ 3/5 = tan⁻¹ 24/7",
  first: { sides: [4, 3, 5], name: "sin⁻¹ 3/5" },
  second: { sides: [4, 3, 5], name: "sin⁻¹ 3/5" },
  total: [7, 24, 25],
});
export const kitesM4 = kites({
  title: "sin⁻¹ 8/17 + sin⁻¹ 3/5 = tan⁻¹ 77/36",
  first: { sides: [15, 8, 17], name: "sin⁻¹ 8/17" },
  second: { sides: [4, 3, 5], name: "sin⁻¹ 3/5" },
  total: [36, 77, 85],
});
export const kitesM5 = kites({
  title: "cos⁻¹ 4/5 + cos⁻¹ 12/13 = cos⁻¹ 33/65",
  first: { sides: [4, 3, 5], name: "cos⁻¹ 4/5" },
  second: { sides: [12, 5, 13], name: "cos⁻¹ 12/13" },
  total: [33, 56, 65],
});
export const kitesM6 = kites({
  title: "cos⁻¹ 12/13 + sin⁻¹ 3/5 = sin⁻¹ 56/65",
  first: { sides: [12, 5, 13], name: "cos⁻¹ 12/13" },
  second: { sides: [4, 3, 5], name: "sin⁻¹ 3/5" },
  total: [33, 56, 65],
});
export const kitesM7 = kites({
  title: "sin⁻¹ 5/13 + cos⁻¹ 3/5 = tan⁻¹ 63/16",
  first: { sides: [12, 5, 13], name: "sin⁻¹ 5/13" },
  second: { sides: [3, 4, 5], name: "cos⁻¹ 3/5" },
  total: [16, 63, 65],
});

/* ---------- A child on a round plate turns again and again ---------- */

export function turns({
  title,
  terms,
  end,
}: {
  title: string;
  terms: { name: string; deg: number }[];
  /** Sentence for the last place. */
  end: string;
}): Story {
  const n = terms.length;
  const COLORS = [LINK, SECOND, THIRD];
  const before = terms.map((_, i) =>
    terms.slice(0, i).reduce((sum, t) => sum + t.deg, 0),
  );
  const total = terms.reduce((sum, t) => sum + t.deg, 0);
  const now = (v: number) =>
    terms.reduce(
      (sum, t, i) => sum + t.deg * easy(part(v, i + 0.05, i + 0.9)),
      0,
    );
  return {
    title,
    control: {
      id: "turn",
      label: "Turn by one angle after the other",
      min: 0,
      max: n,
      step: 0.02,
      initial: 0,
      display: (v) => angleText(Math.round(now(v))),
    },
    readouts: (v) => [
      ...terms.map(({ name, deg: d }, i): [string, string] => [
        name,
        v > i + 0.02 ? angleText(d) : "not yet",
      ]),
      ["Place now", angleText(Math.round(now(v)))],
    ],
    phone: { view: [0, 0, 360, 430] },
    scene: function Turns({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 430] : [640, 380];
      const hub: Spot = phone ? [180, 176] : [220, 192];
      const R = phone ? 128 : 146;
      const font = phone ? 12.5 : 14.5;
      const face = now(v);
      const tip = around(hub, R - 22, face);
      return (
        <>
          <Lawn
            id={id}
            wide={W}
            high={H}
            ground={phone ? 60 : 66}
            trees={false}
          />
          <circle
            cx={hub[0]}
            cy={hub[1]}
            r={R}
            fill="#fff"
            stroke="#94A3B8"
            strokeWidth="4"
          />
          {Array.from({ length: 24 }, (_, i) => {
            const a = i * 15;
            const big = i % 2 === 0;
            const [s, t] = [
              around(hub, R - (big ? 10 : 6), a),
              around(hub, R, a),
            ];
            return (
              <path
                key={i}
                d={`M${s.map(px).join(" ")}L${t.map(px).join(" ")}`}
                stroke="#64748B"
                strokeWidth={big ? 2.4 : 1.3}
              />
            );
          })}
          {[0, 90, 180, 270].map((a) => {
            const [x, y] = around(hub, R + (phone ? 17 : 19), a);
            return (
              <Words key={a} x={x} y={y + 5} size={font} color="#475569">
                {["0", "π/2", "π", "−π/2"][a / 90]}
              </Words>
            );
          })}
          {terms.map(({ deg: d }, i) => {
            const share = easy(part(v, i + 0.05, i + 0.9));
            if (share < 0.01) return null;
            const r = 38 + i * (phone ? 24 : 28);
            const goal = before[i] + d * share;
            const mark = around(hub, r, goal);
            const label = around(hub, r + 13, before[i] + d / 2);
            return (
              <g key={i}>
                <path
                  d={bow(hub, r, before[i], goal)}
                  fill="none"
                  stroke={COLORS[i]}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle
                  cx={px(mark[0])}
                  cy={px(mark[1])}
                  r="6"
                  fill={COLORS[i]}
                />
                {share > 0.6 && (
                  <Words
                    x={label[0]}
                    y={label[1] + 5}
                    size={font * 0.95}
                    color={COLORS[i]}
                  >
                    {`${d > 0 ? "+" : "−"}${piName(Math.abs(d))}`}
                  </Words>
                )}
              </g>
            );
          })}
          <path
            d={`M${hub.join(" ")}L${tip.map(px).join(" ")}`}
            stroke="#C0222E"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle
            cx={px(tip[0])}
            cy={px(tip[1])}
            r="8"
            fill="#C0222E"
            stroke="#fff"
            strokeWidth="2.4"
          />
          <Kid at={hub} name="" i={0} size={phone ? 0.66 : 0.76} />
          {terms.map(({ name, deg: d }, i) => {
            const seen = v > i + 0.02;
            const [x, y]: Spot = phone
              ? [12, 344 + i * 27]
              : [404, 66 + i * 54];
            const wide = phone ? 336 : 222;
            return (
              <g key={i} opacity={seen ? 1 : 0.45}>
                <rect
                  x={x}
                  y={y}
                  width={wide}
                  height={phone ? 23 : 42}
                  rx="9"
                  fill="#fff"
                  stroke={COLORS[i]}
                  strokeWidth="2"
                />
                <Words
                  x={x + 12}
                  y={y + (phone ? 16.5 : 27)}
                  size={font * 1.05}
                  anchor="start"
                  halo={false}
                >
                  {name}
                </Words>
                <Words
                  x={x + wide - 12}
                  y={y + (phone ? 16.5 : 27)}
                  size={font * 1.05}
                  anchor="end"
                  color={COLORS[i]}
                  halo={false}
                >
                  {seen ? piName(d) : "?"}
                </Words>
              </g>
            );
          })}
          {!phone && v > n - 0.05 && (
            <g>
              <rect
                x={404}
                y={72 + n * 54}
                width={222}
                height={46}
                rx="11"
                fill={GOOD}
              />
              <Words
                x={515}
                y={102 + n * 54}
                size={18}
                color="#fff"
                halo={false}
              >
                {`Sum: ${piName(total)}`}
              </Words>
            </g>
          )}
          {v > n - 0.05 && <Mark at={around(hub, R - 2, total)} ok />}
        </>
      );
    },
    caption: (v) => {
      if (v <= 0.02) return "The child looks to the right, at the angle 0.";
      if (v >= n - 0.05) return end;
      const i = Math.min(n - 1, Math.floor(v));
      const d = terms[i].deg;
      return `${terms[i].name} is ${piName(d)}: turn ${num(Math.abs(d), 0)}° ${d > 0 ? "against the clock" : "back, with the clock"}.`;
    },
  };
}
export const three11 = turns({
  title: "tan⁻¹ 1 + cos⁻¹(−1/2) + sin⁻¹(−1/2)",
  terms: [
    { name: "tan⁻¹ 1", deg: 45 },
    { name: "cos⁻¹(−1/2)", deg: 120 },
    { name: "sin⁻¹(−1/2)", deg: -30 },
  ],
  end: "45° + 120° − 30° = 135°. This is 3π/4.",
});
export const three12 = turns({
  title: "cos⁻¹ 1/2 + 2 sin⁻¹ 1/2",
  terms: [
    { name: "cos⁻¹ 1/2", deg: 60 },
    { name: "sin⁻¹ 1/2", deg: 30 },
    { name: "sin⁻¹ 1/2 again", deg: 30 },
  ],
  end: "60° + 30° + 30° = 120°. This is 2π/3.",
});
export const two14 = turns({
  title: "tan⁻¹ √3 − sec⁻¹(−2)",
  terms: [
    { name: "tan⁻¹ √3", deg: 60 },
    { name: "minus sec⁻¹(−2)", deg: -120 },
  ],
  end: "60° − 120° = −60°. This is −π/3.",
});
export const two14b = turns({
  title: "sin(π/3 − sin⁻¹(−1/2))",
  terms: [
    { name: "π/3", deg: 60 },
    { name: "minus sin⁻¹(−1/2)", deg: 30 },
  ],
  end: "Minus a negative angle means plus: 60° + 30° = 90°. And sin 90° = 1.",
});
export const two15 = turns({
  title: "tan⁻¹ √3 − cot⁻¹(−√3)",
  terms: [
    { name: "tan⁻¹ √3", deg: 60 },
    { name: "minus cot⁻¹(−√3)", deg: -150 },
  ],
  end: "60° − 150° = −90°. This is −π/2.",
});

/* ---------- A row of machines: from the inside to the outside ---------- */

export function machine({
  title,
  values,
  jobs,
  why,
}: {
  title: string;
  /** What lies on the belt: at the start, and after each machine. */
  values: string[];
  jobs: string[];
  /** One sentence for each machine. */
  why: string[];
}): Story {
  const n = jobs.length;
  return {
    title,
    control: {
      id: "belt",
      label: "Move the parcel through the machines",
      min: 0,
      max: n,
      step: 0.02,
      initial: 0,
      display: (v) => `${Math.floor(v + 0.3)} of ${n}`,
    },
    readouts: (v) => {
      const k = Math.min(n, Math.floor(v + 0.5));
      return [
        ["On the belt now", values[k]],
        ["Next machine", jobs[k] ?? "finished"],
      ];
    },
    phone: { view: [0, 0, 360, 430] },
    scene: function Machine({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 430] : [640, 380];
      const [first, last] = phone ? [44, H - 40] : [42, W - 42];
      const gap = (last - first) / n;
      const k = Math.min(n, Math.floor(v + 0.5));
      const lane = phone ? 150 : 224;
      const place = (s: number): Spot =>
        phone ? [lane, first + s * gap] : [first + s * gap, lane];
      const font = phone ? 15 : 16.5;
      const [bx, by] = place(v);
      return (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E2E8F5" />
              <stop offset="1" stopColor="#F8FAFC" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill={`url(#${id})`} />
          {phone ? (
            <rect
              x={lane - 30}
              y={10}
              width="60"
              height={H - 20}
              rx="14"
              fill="#475569"
            />
          ) : (
            <g>
              <rect
                x={10}
                y={lane + 24}
                width={W - 20}
                height="20"
                rx="10"
                fill="#475569"
              />
              {Array.from({ length: 16 }, (_, i) => (
                <circle
                  key={i}
                  cx={24 + i * 39.4}
                  cy={lane + 34}
                  r="6"
                  fill="#CBD5E1"
                />
              ))}
              <rect y={H - 62} width={W} height="62" fill="#CBD5E1" />
            </g>
          )}
          <g>
            <rect
              x={px(bx - 29)}
              y={px(by - 21)}
              width="58"
              height="42"
              rx="8"
              fill="#F59E0B"
              stroke="#92400E"
              strokeWidth="2.2"
            />
            <Words
              x={bx}
              y={by + font * 0.36}
              size={font}
              color="#fff"
              halo={false}
            >
              {values[k]}
            </Words>
          </g>
          {jobs.map((job, i) => {
            const [x, y] = place(i + 0.5);
            const done = v >= i + 0.5;
            const busy = Math.abs(v - i - 0.5) < 0.42;
            const color = busy ? "#C0222E" : done ? GOOD : "#334155";
            return phone ? (
              <g key={i}>
                <rect
                  x={lane - 40}
                  y={px(y - 15)}
                  width="80"
                  height="30"
                  rx="7"
                  fill={color}
                  opacity="0.94"
                />
                <rect
                  x={lane + 34}
                  y={px(y - 19)}
                  width="128"
                  height="38"
                  rx="9"
                  fill="#fff"
                  stroke={color}
                  strokeWidth="2.4"
                />
                <Words
                  x={lane + 98}
                  y={px(y + 6)}
                  size={16}
                  color={color}
                  halo={false}
                >
                  {job}
                </Words>
              </g>
            ) : (
              <g key={i}>
                <rect
                  x={px(x - 23)}
                  y={lane - 74}
                  width="46"
                  height="100"
                  rx="8"
                  fill={color}
                  opacity="0.94"
                />
                <path
                  d={`M${px(x)} ${lane - 74}v-22`}
                  stroke={color}
                  strokeWidth="5"
                />
                <rect
                  x={px(x - 45)}
                  y={lane - 136}
                  width="90"
                  height="42"
                  rx="10"
                  fill="#fff"
                  stroke={color}
                  strokeWidth="2.4"
                />
                <Words
                  x={x}
                  y={lane - 109}
                  size={17}
                  color={color}
                  halo={false}
                >
                  {job}
                </Words>
                <circle
                  cx={px(x)}
                  cy={lane - 56}
                  r="6"
                  fill={busy ? "#FDE047" : "#fff"}
                />
              </g>
            );
          })}
          {!phone &&
            values.map((value, i) => {
              const [x] = place(i);
              return (
                <g key={i} opacity={k >= i ? 1 : 0}>
                  <Pill
                    at={[Math.min(W - 36, Math.max(36, x)), H - 34]}
                    text={value}
                    color="#92400E"
                    size={15}
                  />
                </g>
              );
            })}
        </>
      );
    },
    caption: (v) => {
      const k = Math.min(n - 1, Math.max(0, Math.round(v - 0.5)));
      return v < 0.12
        ? `Begin inside the brackets, with ${values[0]}.`
        : v > n - 0.12
          ? `The last machine gives ${values[n]}. This is the answer.`
          : why[k];
    },
  };
}
export const fiveMachines = machine({
  title: "tan⁻¹[2 cos(2 sin⁻¹ 1/2)]",
  values: ["1/2", "π/6", "π/3", "1/2", "1", "π/4"],
  jobs: ["sin⁻¹", "× 2", "cos", "× 2", "tan⁻¹"],
  why: [
    "sin⁻¹ asks: which angle has the sine 1/2? It is 30° = π/6.",
    "Two times π/6 is π/3, that is 60°.",
    "The cosine of 60° is 1/2.",
    "Two times 1/2 is 1.",
    "tan⁻¹ asks: which angle has the tangent 1? It is 45° = π/4.",
  ],
});

/* ---------- Two equations as two paths ---------- */

const paths = (
  title: string,
  spec: {
    left: (d: number) => number;
    right: (d: number) => number;
    names: [string, string];
    x: [number, number];
    y: [number, number];
    control: Story["control"];
    /** Names of the numbers below. */
    marks: [number, string, boolean?][];
    good: (v: number) => boolean;
    say: (v: number, a: number, b: number) => string;
  },
) =>
  chartStory({
    title,
    x: spec.x,
    y: spec.y,
    xMarks: spec.marks,
    yMarks: [-90, -45, 0, 45, 90]
      .filter((n) => n >= spec.y[0] && n <= spec.y[1])
      .map((n) => [n, `${num(n)}°`]),
    control: spec.control,
    readouts: (v) => [
      [spec.names[0], at(spec.left(v), 1)],
      [spec.names[1], at(spec.right(v), 1)],
    ],
    cards: () => [
      { name: "Blue: left side", text: spec.names[0], color: LINK },
      { name: "Violet: right side", text: spec.names[1], color: SECOND },
    ],
    caption: (v) => spec.say(v, spec.left(v), spec.right(v)),
    draw: (v, { X, Y, thick, plot }) => {
      const [a, b] = [spec.left(v), spec.right(v)];
      const good = spec.good(v);
      return (
        <>
          <g fill="none" strokeLinecap="round" strokeWidth={thick}>
            <path
              d={trace(spec.right, spec.x, X, Y, spec.y, 200)}
              stroke={SECOND}
            />
            <path
              d={trace(spec.left, spec.x, X, Y, spec.y, 200)}
              stroke={LINK}
            />
          </g>
          <path
            d={`M${X(v)} ${plot.top}V${plot.floor}`}
            stroke={good ? GOOD : "#C0222E"}
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          {(good
            ? [[a, GOOD]]
            : [
                [a, LINK],
                [b, SECOND],
              ]
          ).map(([y, color], i) => (
            <circle
              key={i}
              cx={X(v)}
              cy={Y(y as number)}
              r="8"
              fill={color as string}
              stroke="#fff"
              strokeWidth="2.4"
            />
          ))}
        </>
      );
    },
  });
export const equation11 = paths("2 tan⁻¹(cos x) = tan⁻¹(2 cosec x)", {
  left: (d) => 2 * deg(atan(cos(rad(d)))),
  right: (d) => deg(atan(2 / Math.sin(rad(d)))),
  names: ["2 tan⁻¹(cos x)", "tan⁻¹(2 cosec x)"],
  x: [5, 175],
  y: [-100, 100],
  marks: [
    [45, "π/4", true],
    [90, "π/2"],
    [135, "3π/4"],
  ],
  control: {
    id: "x",
    label: "Angle x",
    min: 5,
    max: 175,
    step: 5,
    initial: 100,
    display: (v) => angleText(v),
  },
  good: (v) => Math.abs(v - 45) < 0.4,
  say: (v, a, b) =>
    Math.abs(v - 45) < 0.4
      ? `At x = 45° = π/4 both sides are ${num(a, 1)}°. The paths meet here: this is the solution.`
      : `Left side ${num(a, 0)}°, right side ${num(b, 0)}°. They are not equal.`,
});
export const equation14 = paths("sin⁻¹(1 − x) − 2 sin⁻¹ x = π/2", {
  left: (x) => deg(Math.asin(1 - x)) - 2 * deg(Math.asin(x)),
  right: () => 90,
  names: ["sin⁻¹(1 − x) − 2 sin⁻¹ x", "π/2"],
  x: [-0.05, 0.75],
  y: [-100, 110],
  marks: [
    [0, "0", true],
    [0.25, "1/4"],
    [0.5, "1/2", true],
  ],
  control: {
    id: "x",
    label: "Value of x",
    min: 0,
    max: 0.7,
    step: 0.01,
    initial: 0.5,
  },
  good: (v) => v < 0.004,
  say: (v, a) =>
    v < 0.004
      ? "At x = 0 the left side is exactly 90° = π/2. This is the only solution."
      : Math.abs(v - 0.5) < 0.006
        ? "At x = 1/2 the left side is −30°, not 90°. So x = 1/2 is no solution."
        : `The left side is ${num(a, 0)}°. It must be 90°.`,
});
