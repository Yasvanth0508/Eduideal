"use client";

import React, { useId } from "react";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { scale, steps, trace, Words } from "../../shared/graph-math";
import { BAD, GOOD, SECOND } from "../../shared/people";

/* A lighthouse sends a flat beam at the height k. Where it meets the graph,
   an x has the value k. This is the horizontal line test. */

type Pair = [low: number, high: number];
interface Hit {
  x: number;
  name?: string;
}
export interface BeamSpec {
  title: string;
  /** Written on the card. */
  rule: string;
  f?: (x: number) => number;
  /** Only these points belong to the function. */
  dots?: number[];
  /** Parts of a graph with jumps: from x (closed) to x (open), height. */
  stairs?: [from: number, to: number, height: number, open?: boolean][];
  x: Pair;
  y: Pair;
  /** Two pieces of the curve, cut at this x. */
  cut?: number;
  /** All x with f(x) = k. */
  hits: (k: number) => Hit[];
  /** Heights that do not belong to the codomain. */
  outside?: (k: number) => string | null;
  /** Dashed lines that the curve never reaches. */
  never?: { x?: number; y?: number[] };
  range: Pair;
  step?: number;
  start: number;
  /** A sentence for special heights. */
  say?: (k: number, hits: Hit[]) => string | undefined;
}
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

function Tower({
  x,
  y,
  floor,
  small,
}: {
  x: number;
  y: number;
  floor: number;
  small: boolean;
}) {
  const s = small ? 0.72 : 1;
  return (
    <g>
      <path
        d={`M${px(x - 9 * s)} ${px(y + 12 * s)}L${px(x - 15 * s)} ${px(floor)}H${px(x + 15 * s)}L${px(x + 9 * s)} ${px(y + 12 * s)}Z`}
        fill="#F1F5F9"
        stroke="#94A3B8"
      />
      {[0.25, 0.65].map((t) => {
        const top = y + 12 * s + (floor - y - 12 * s) * t;
        const high = Math.min(16, (floor - y) * 0.16);
        const half = (9 + 6 * t) * s;
        return (
          <rect
            key={t}
            x={px(x - half)}
            y={px(top)}
            width={px(half * 2)}
            height={px(Math.max(0, high))}
            fill="#C0222E"
          />
        );
      })}
      <rect
        x={px(x - 9 * s)}
        y={px(y - 11 * s)}
        width={px(18 * s)}
        height={px(23 * s)}
        rx="3"
        fill="#FDE047"
        stroke="#B45309"
        strokeWidth="1.6"
      />
      <path
        d={`M${px(x - 12 * s)} ${px(y - 11 * s)}L${px(x)} ${px(y - 24 * s)}L${px(x + 12 * s)} ${px(y - 11 * s)}Z`}
        fill="#C0222E"
      />
    </g>
  );
}

export function beam(spec: BeamSpec): Story {
  const { f, x, y, hits, outside, never = {}, cut, dots, stairs } = spec;
  const speak = (k: number) => {
    const no = outside?.(k);
    if (no) return no;
    const list = hits(k);
    const own = spec.say?.(k, list);
    if (own) return own;
    const h = num(k);
    if (!list.length)
      return `The beam at height ${h} meets nothing. No x has the value ${h}: not onto.`;
    if (list.length === 1)
      return `The beam meets the graph once. Exactly one x has the value ${h}.`;
    return `The beam meets the graph ${list.length === 2 ? "twice" : `${list.length} times`}. Different x have the same value ${h}: not one-one.`;
  };
  return {
    title: spec.title,
    control: {
      id: "height",
      label: "Height k of the light beam",
      min: spec.range[0],
      max: spec.range[1],
      step: spec.step ?? 0.05,
      initial: spec.start,
    },
    readouts: (k) => {
      const no = outside?.(k);
      const list = no ? [] : hits(k);
      return [
        ["Height k", num(k)],
        ["Meeting points", no ? "not in the codomain" : String(list.length)],
        [
          "x with f(x) = k",
          list.length
            ? list.map(({ x: at, name }) => name ?? num(at)).join(" and ")
            : "none",
        ],
      ];
    },
    phone: { view: [0, 0, 360, 400] },
    scene: function Beam({ v: k }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 400] : [640, 380];
      const plot: [number, number, number, number] = phone
        ? [58, 58, 290, 290]
        : [104, 58, 516, 272];
      const [left, top, wide, high] = plot;
      const { X, Y } = scale(x, y, plot);
      const floor = top + high;
      const bad = outside?.(k);
      const list = bad ? [] : hits(k);
      const tone = bad ? "#64748B" : list.length === 1 ? GOOD : BAD;
      const level = Y(k);
      const zero = Math.min(floor, Math.max(top, Y(0)));
      const font = phone ? 12.5 : 14;
      return (
        <>
          <defs>
            <linearGradient id={`${id}-dusk`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D6E9FB" />
              <stop offset="1" stopColor="#F8FBFF" />
            </linearGradient>
            <clipPath id={`${id}-plot`}>
              <rect x={left} y={top} width={wide} height={high} />
            </clipPath>
          </defs>
          <rect width={W} height={H} fill={`url(#${id}-dusk)`} />
          <rect
            x={left}
            y={top}
            width={wide}
            height={high}
            rx="8"
            fill="#fff"
            opacity="0.72"
          />
          <g stroke="#DCE7F3">
            {steps(x, phone ? 5 : 8).map(([at]) => (
              <line key={at} x1={X(at)} x2={X(at)} y1={top} y2={floor} />
            ))}
            {steps(y, 6).map(([at]) => (
              <line key={at} y1={Y(at)} y2={Y(at)} x1={left} x2={left + wide} />
            ))}
          </g>
          <g stroke="#1E293B" strokeWidth="1.8">
            <path d={`M${left} ${zero}H${left + wide}`} />
            {x[0] < 0 && x[1] > 0 && <path d={`M${X(0)} ${top}V${floor}`} />}
          </g>
          {steps(x, phone ? 5 : 8).map(([at, name]) => (
            <Words
              key={name}
              x={X(at)}
              y={floor + font * 1.25}
              size={font * 0.9}
              weight={600}
              color="#475569"
            >
              {name}
            </Words>
          ))}
          <g stroke={SECOND} strokeWidth="1.8" strokeDasharray="6 5">
            {never.x !== undefined && (
              <path d={`M${X(never.x)} ${top}V${floor}`} />
            )}
            {never.y?.map((at) => (
              <path key={at} d={`M${left} ${Y(at)}H${left + wide}`} />
            ))}
          </g>
          {/* The beam. */}
          <rect
            x={left - 26}
            y={px(level - 7)}
            width={wide + 26}
            height="14"
            fill="#FACC15"
            opacity="0.34"
          />
          <path
            d={`M${left - 26} ${px(level)}H${left + wide}`}
            stroke={tone}
            strokeWidth="2.6"
          />
          <g clipPath={`url(#${id}-plot)`}>
            {f && !dots && (
              <g
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="4"
                strokeLinecap="round"
              >
                {cut === undefined ? (
                  <path d={trace(f, x, X, Y, y, 220)} />
                ) : (
                  <>
                    <path d={trace(f, [x[0], cut - 1e-3], X, Y, y, 160)} />
                    <path d={trace(f, [cut + 1e-3, x[1]], X, Y, y, 160)} />
                  </>
                )}
              </g>
            )}
            {stairs?.map(([from, to, height]) => {
              const on = near(height, k);
              return (
                <path
                  key={`${from}/${to}`}
                  d={`M${X(Math.max(x[0], from))} ${Y(height)}H${X(Math.min(x[1], to))}`}
                  stroke={on ? BAD : "#1D4ED8"}
                  strokeWidth={on ? 7 : 4.5}
                />
              );
            })}
          </g>
          {stairs?.map(([from, to, height, open]) => (
            <g key={`${from}/${to}`} strokeWidth="2.4" stroke="#1D4ED8">
              {from > x[0] && (
                <circle
                  cx={X(from)}
                  cy={Y(height)}
                  r="5"
                  fill={open ? "#fff" : "#1D4ED8"}
                />
              )}
              {to < x[1] && to !== from && (
                <circle cx={X(to)} cy={Y(height)} r="5" fill="#fff" />
              )}
            </g>
          ))}
          {f &&
            dots?.map((at) => (
              <circle
                key={at}
                cx={X(at)}
                cy={Y(f(at))}
                r="6"
                fill="#1D4ED8"
                stroke="#fff"
                strokeWidth="1.8"
              />
            ))}
          {list.map(({ x: at, name }, i) =>
            at < x[0] || at > x[1] ? null : (
              <g key={i}>
                <path
                  d={`M${X(at)} ${px(level)}V${zero}`}
                  stroke={tone}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <circle
                  cx={X(at)}
                  cy={px(level)}
                  r="8"
                  fill={tone}
                  stroke="#fff"
                  strokeWidth="2.5"
                />
                <Words
                  x={Math.min(left + wide - 24, Math.max(left + 24, X(at)))}
                  y={
                    level <= zero
                      ? Math.min(floor - 6, zero + font * 1.4)
                      : Math.max(top + font, zero - font * 0.7)
                  }
                  size={font}
                  color={tone}
                >
                  {`x = ${name ?? num(at)}`}
                </Words>
              </g>
            ),
          )}
          <path
            d={`M0 ${floor + 26}Q${left * 0.5} ${floor + 8} ${left - 6} ${floor + 26}V${H}H0Z`}
            fill="#86C46F"
          />
          <Tower x={left - 34} y={level} floor={floor + 20} small={phone} />
          <Words
            x={left - 34}
            y={level - (phone ? 23 : 31)}
            size={phone ? 11.5 : 13.5}
            color="#92400E"
          >
            {`k = ${num(k)}`}
          </Words>
          <g>
            <rect
              x={px(W / 2 - spec.rule.length * font * 0.3 - 16)}
              y="12"
              width={px(spec.rule.length * font * 0.6 + 32)}
              height="32"
              rx="10"
              fill="#fff"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <Words
              x={W / 2}
              y={33}
              size={font * 1.1}
              color="#1D4ED8"
              halo={false}
            >
              {spec.rule}
            </Words>
          </g>
        </>
      );
    },
    caption: speak,
  };
}

/* ---------- The frames of the exercises ---------- */

const root = (k: number, n: number): Hit[] =>
  k < 0
    ? []
    : near(k, 0)
      ? [{ x: 0 }]
      : [-1, 1].map((s) => ({ x: s * k ** (1 / n) }));

export const reciprocal = beam({
  title: "f(x) = 1/x on the non-zero real numbers",
  rule: "f(x) = 1/x",
  f: (x) => 1 / x,
  cut: 0,
  x: [-4, 4],
  y: [-3, 3],
  range: [-2.8, 2.8],
  start: 0.5,
  hits: (k) => (near(k, 0) ? [] : [{ x: 1 / k }]),
  outside: (k) =>
    Math.abs(k) < 0.02
      ? "The height 0 does not belong to the codomain. All other heights are met exactly once."
      : null,
});
const WHOLE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const reciprocalN = beam({
  title: "f(x) = 1/x only for natural numbers",
  rule: "f(n) = 1/n, n = 1, 2, 3, …",
  f: (x) => 1 / x,
  dots: WHOLE,
  x: [0, 10.6],
  y: [-0.6, 1.4],
  range: [-0.5, 1.3],
  step: 0.05,
  start: 0.5,
  hits: (k) => {
    const n = 1 / k;
    return k > 0.05 && Math.abs(n - Math.round(n)) < 1e-6
      ? [{ x: Math.round(n) }]
      : [];
  },
  say: (k, list) =>
    list.length
      ? `One dot has the height ${num(k)}: n = ${list[0].x}. No two dots are equally high: one-one.`
      : `No dot has the height ${num(k)}. So this number has no n: not onto.`,
});
export const square = beam({
  title: "f(x) = x² on the real numbers",
  rule: "f(x) = x²",
  f: (x) => x * x,
  x: [-3, 3],
  y: [-3, 7],
  range: [-2.5, 6.5],
  start: 4,
  hits: (k) => root(k, 2),
});
export const floorSteps = beam({
  title: "Greatest integer function f(x) = [x]",
  rule: "f(x) = [x]",
  stairs: Array.from({ length: 6 }, (_, i) => [i - 2, i - 1, i - 2]),
  x: [-2.4, 4.4],
  y: [-2.8, 3.8],
  range: [-2, 3],
  step: 0.1,
  start: 1,
  hits: (k) =>
    Math.abs(k - Math.round(k)) < 0.02
      ? [{ x: Math.round(k) + 0.2 }, { x: Math.round(k) + 0.7 }]
      : [],
  say: (k, list) =>
    list.length
      ? `All x from ${num(Math.round(k))} up to ${num(Math.round(k) + 1)} stand on this step, for example ${num(list[0].x)} and ${num(list[1].x)}: not one-one.`
      : `There is no step at the height ${num(k, 1)}, because [x] is always a whole number: not onto.`,
});
export const modulus = beam({
  title: "Modulus function f(x) = |x|",
  rule: "f(x) = |x|",
  f: Math.abs,
  x: [-4, 4],
  y: [-2, 4],
  range: [-1.8, 3.8],
  start: 2,
  hits: (k) => root(k, 1),
});
export const signum = beam({
  title: "Signum function",
  rule: "f(x) = 1, 0 or −1",
  stairs: [
    [-9, 0, -1],
    [0, 0, 0],
    [0, 9, 1, true],
  ],
  x: [-4, 4],
  y: [-2, 2],
  range: [-1.6, 1.6],
  step: 0.1,
  start: 1,
  hits: (k) =>
    Math.abs(k - 1) < 0.04
      ? [{ x: 1 }, { x: 2 }]
      : Math.abs(k + 1) < 0.04
        ? [{ x: -2 }, { x: -1 }]
        : Math.abs(k) < 0.04
          ? [{ x: 0 }]
          : [],
  say: (k, list) =>
    list.length === 2
      ? `Every ${k > 0 ? "positive" : "negative"} x has the value ${num(k)}, for example ${num(list[0].x)} and ${num(list[1].x)}: not one-one.`
      : list.length
        ? "Only x = 0 has the value 0."
        : `The beam at height ${num(k, 1)} meets nothing: not onto.`,
});
export const line34 = beam({
  title: "f(x) = 3 − 4x",
  rule: "f(x) = 3 − 4x",
  f: (x) => 3 - 4 * x,
  x: [-3, 4],
  y: [-10, 12],
  range: [-9, 11],
  step: 0.5,
  start: 5,
  hits: (k) => [{ x: (3 - k) / 4 }],
});
export const onePlusSquare = beam({
  title: "f(x) = 1 + x²",
  rule: "f(x) = 1 + x²",
  f: (x) => 1 + x * x,
  x: [-3, 3],
  y: [-2, 8],
  range: [-1.5, 7.5],
  start: 5,
  hits: (k) => root(k - 1, 2),
});
export const fraction = beam({
  title: "f(x) = (x − 2)/(x − 3)",
  rule: "f(x) = (x − 2)/(x − 3)",
  f: (x) => (x - 2) / (x - 3),
  cut: 3,
  x: [-2, 8],
  y: [-4, 6],
  range: [-3.5, 5.5],
  start: 2,
  never: { x: 3, y: [1] },
  hits: (k) => (near(k, 1) ? [] : [{ x: (3 * k - 2) / (k - 1) }]),
  outside: (k) =>
    Math.abs(k - 1) < 0.02
      ? "The height 1 does not belong to the codomain B = R − {1}. All other heights are met exactly once."
      : null,
});
export const fourth = beam({
  title: "f(x) = x⁴",
  rule: "f(x) = x⁴",
  f: (x) => x ** 4,
  x: [-2.4, 2.4],
  y: [-4, 18],
  range: [-3.5, 17],
  step: 0.5,
  start: 16,
  hits: (k) => root(k, 4),
});
export const triple = beam({
  title: "f(x) = 3x",
  rule: "f(x) = 3x",
  f: (x) => 3 * x,
  x: [-4, 4],
  y: [-9, 9],
  range: [-8.5, 8.5],
  step: 0.5,
  start: 6,
  hits: (k) => [{ x: k / 3 }],
});
export const squeezed = beam({
  title: "f(x) = x/(1 + |x|)",
  rule: "f(x) = x/(1 + |x|)",
  f: (x) => x / (1 + Math.abs(x)),
  x: [-9, 9],
  y: [-1.4, 1.4],
  range: [-1.2, 1.2],
  step: 0.05,
  start: 0.5,
  never: { y: [-1, 1] },
  hits: (k) => [{ x: k / (1 - Math.abs(k)) }],
  outside: (k) =>
    Math.abs(k) >= 1 - 1e-9
      ? "This height is not between −1 and 1. It does not belong to the codomain."
      : null,
  say: (k, [{ x }]) =>
    Math.abs(x) > 9
      ? `The beam meets the graph once, far outside the picture, at x = ${num(x)}.`
      : undefined,
});
export const cube = beam({
  title: "f(x) = x³",
  rule: "f(x) = x³",
  f: (x) => x ** 3,
  x: [-2.3, 2.3],
  y: [-9, 9],
  range: [-8.5, 8.5],
  step: 0.5,
  start: 8,
  hits: (k) => [{ x: Math.cbrt(k) }],
});
