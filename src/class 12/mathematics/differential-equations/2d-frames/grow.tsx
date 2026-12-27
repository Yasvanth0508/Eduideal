"use client";

import React, { useId } from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { Words } from "../../shared/graph-math";
import { GOOD, Kid } from "../../shared/people";
import { along } from "../../shared/tex-function";

/* Things that grow: a balloon, money and bacteria. */

type Kind = "balloon" | "money" | "dish";
export interface GrowSpec {
  title: string;
  kind: Kind;
  /** Amount as a formula of the letter. */
  f: string;
  letter: string;
  from: number;
  to: number;
  /** Names of the axes. */
  across: string;
  up: string;
  unit: string;
  label: string;
  /** Amount that we look for, or the place that is asked. */
  goal: { at: number; value: number; name: string };
  /** Text of an amount. */
  show?: (value: number) => string;
  first?: number;
  /** Amount at the beginning, if the slider is not the time. */
  base?: number;
  /** More tests: name, formula, formula. */
  facts?: [string, (v: number) => number, (v: number) => number][];
  note: string;
  kid?: number;
}
const BLUE = "#2563EB";
/** Spots like the seeds of a sunflower. */
const seeds = Array.from({ length: 230 }, (_, i) => {
  const angle = i * 2.399963;
  const far = Math.sqrt((i + 0.5) / 230);
  return [Math.cos(angle) * far, Math.sin(angle) * far, (i * 47) % 180];
});

export function grow(spec: GrowSpec): Story {
  const { from, to, goal, letter, unit, kind } = spec;
  const f = along(spec.f, letter);
  const show = spec.show ?? ((value: number) => num(value));
  const most = Math.max(f(to), goal.value) * 1.08;
  const least = kind === "balloon" ? 0 : 0;
  const start = spec.base ?? f(from);
  return {
    title: spec.title,
    control: {
      id: letter,
      label: spec.label,
      min: from,
      max: to,
      step: (to - from) / 200,
      initial: spec.first ?? from + (to - from) * 0.4,
      display: (v) => `${letter} = ${num(v)}${unit}`,
    },
    readouts: (v) => [
      [spec.across, `${num(v)}${unit}`],
      [spec.up, show(f(v))],
      [goal.name, show(goal.value)],
    ],
    phone: { view: [0, 0, 360, 400] },
    facts: {
      range: [from, to],
      pairs: [
        ["goal", () => f(goal.at), () => goal.value],
        ...(spec.facts ?? []),
      ],
    },
    scene: function Growing({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const value = f(v);
      const [gx, gy, gw, gh] = phone
        ? [44, 222, 300, 138]
        : [320, 46, 296, 284];
      const X = (x: number) => gx + ((x - from) / (to - from)) * gw;
      const Y = (y: number) => gy + gh - ((y - least) / (most - least)) * gh;
      const points = Array.from({ length: 81 }, (_, i) => {
        const x = from + ((to - from) * i) / 80;
        return [X(x), Y(f(x))];
      });
      const reached = value >= goal.value - most * 0.004;
      const font = phone ? 12.5 : 14;
      const color = reached ? GOOD : BLUE;
      return (
        <>
          <defs>
            <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#BAE6FD" />
              <stop offset="1" stopColor="#F0F9FF" />
            </linearGradient>
            <radialGradient id={`${id}-b`} cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#FCA5A5" />
              <stop offset="1" stopColor="#C0222E" />
            </radialGradient>
          </defs>
          <rect
            width={phone ? 360 : 640}
            height={phone ? 400 : 380}
            fill="#fff"
          />
          <rect
            width={phone ? 360 : 264}
            height={phone ? 196 : 380}
            fill={`url(#${id}-s)`}
          />
          <g
            transform={
              phone
                ? "translate(64 -4) scale(0.86)"
                : "translate(0 78) scale(1)"
            }
          >
            {kind === "balloon" && (
              <Balloon
                r={value}
                most={f(to)}
                fill={`url(#${id}-b)`}
                kid={spec.kid ?? 0}
              />
            )}
            {kind === "money" && (
              <Money
                start={start}
                value={value}
                show={show}
                kid={spec.kid ?? 1}
                most={f(to)}
              />
            )}
            {kind === "dish" && (
              <Dish share={value / f(to)} text={show(value)} />
            )}
          </g>
          {/* Graph */}
          <path
            d={`M${gx} ${gy - 14}V${gy + gh}H${gx + gw + 8}`}
            fill="none"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <Words x={gx + gw / 2} y={gy + gh + (phone ? 33 : 43)} size={font}>
            {spec.across}
          </Words>
          <Words
            x={gx + gw}
            y={gy - (phone ? 17 : 24)}
            size={font}
            anchor="end"
          >
            {spec.up}
          </Words>
          <path
            d={`M${gx} ${px(Y(goal.value))}H${gx + gw}`}
            stroke={GOOD}
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <path
            d={`M${points.map(([a, b]) => `${px(a)} ${px(b)}`).join("L")}`}
            fill="none"
            stroke="#93C5FD"
            strokeWidth="4"
          />
          <path
            d={`M${points
              .filter(([a]) => a <= X(v))
              .concat([[X(v), Y(value)]])
              .map(([a, b]) => `${px(a)} ${px(b)}`)
              .join("L")}`}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d={`M${px(X(v))} ${px(Y(value) + 8)}V${gy + gh}`}
            stroke={color}
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <circle
            cx={px(X(v))}
            cy={px(Y(value))}
            r="7"
            fill={color}
            stroke="#fff"
            strokeWidth="2.5"
          />
          <Pill
            at={[gx + 10, Y(goal.value) - (phone ? 15 : 17)]}
            text={`${goal.name}: ${show(goal.value)}`}
            color={GOOD}
            size={font - 1}
            anchor="start"
          />
          <Pill
            at={[
              Math.min(gx + gw - 40, Math.max(gx + 44, X(v))),
              gy + gh + (phone ? 6 : 12),
            ]}
            text={`${letter} = ${num(v)}`}
            color={color}
            fill={color}
            size={font - 1}
          />
        </>
      );
    },
    caption: (v) =>
      f(v) >= goal.value - most * 0.004 && v < goal.at + (to - from) * 0.03
        ? `Here it is: ${letter} ≈ ${num(goal.at)}${unit}.`
        : spec.note,
  };
}
const Balloon = ({
  r,
  most,
  fill,
  kid,
}: {
  r: number;
  most: number;
  fill: string;
  kid: number;
}) => {
  const size = (r / most) * 82;
  const [cx, bottom] = [132, 186];
  const cy = bottom - size;
  return (
    <g>
      <Kid name="" at={[52, 168]} i={kid} size={1} />
      <path
        d={`M${cx} ${bottom + 4}q0 14 -34 14`}
        fill="none"
        stroke="#475569"
        strokeWidth="3"
      />
      <path d={`M${cx - 5} ${bottom + 6}h10l-5 -9Z`} fill="#991B1B" />
      <circle cx={cx} cy={px(cy)} r={px(size)} fill={fill} />
      <path
        d={`M${cx} ${px(cy)}H${px(cx + size)}`}
        stroke="#fff"
        strokeWidth="3"
      />
      <path d={`M${px(cx + size)} ${px(cy)}l-9 -5v10Z`} fill="#fff" />
      <circle cx={cx} cy={px(cy)} r="4" fill="#fff" />
      <Words x={cx + size / 2} y={cy - 9} size={14} color="#fff" halo={false}>
        {`r = ${num(r, 1)}`}
      </Words>
    </g>
  );
};
const Money = ({
  start,
  value,
  most,
  show,
  kid,
}: {
  start: number;
  value: number;
  most: number;
  show: (value: number) => string;
  kid: number;
}) => {
  const each = 9;
  const pile = (x: number, amount: number, tone: string) => {
    const count = Math.max(1, Math.round((amount / most) * 17));
    return (
      <g>
        {Array.from({ length: count }, (_, i) => (
          <g key={i} transform={`translate(${x} ${196 - i * each})`}>
            <path
              d="M-28 0v-6h56v6a28 8 0 0 1 -56 0Z"
              fill={tone}
              stroke="#92400E"
              strokeWidth="1"
            />
            <ellipse
              cy="-6"
              rx="28"
              ry="8"
              fill="#FDE68A"
              stroke="#92400E"
              strokeWidth="1"
            />
          </g>
        ))}
        <Words x={x} y={196 - count * each - 12} size={13.5} color="#78350F">
          {show(amount)}
        </Words>
      </g>
    );
  };
  return (
    <g>
      <Kid name="" at={[36, 178]} i={kid} size={0.9} />
      {pile(112, start, "#D97706")}
      {pile(200, value, "#F59E0B")}
      <Words x={112} y={222} size={13} color="#475569" halo={false}>
        start
      </Words>
      <Words x={200} y={222} size={13} color="#475569" halo={false}>
        now
      </Words>
    </g>
  );
};
const Dish = ({ share, text }: { share: number; text: string }) => {
  const count = Math.round(Math.min(1, share) * seeds.length);
  return (
    <g transform="translate(132 104)">
      <circle r="92" fill="#fff" stroke="#94A3B8" strokeWidth="5" />
      <circle r="83" fill="#FEF3C7" />
      {seeds.slice(0, count).map(([x, y, turn], i) => (
        <rect
          key={i}
          x="-4.4"
          y="-1.9"
          width="8.8"
          height="3.8"
          rx="1.9"
          fill="#16A34A"
          transform={`translate(${px(x * 76)} ${px(y * 76)}) rotate(${turn})`}
        />
      ))}
      <Pill
        at={[0, 104]}
        text={text}
        color="#15803D"
        fill="#15803D"
        size={13.5}
      />
    </g>
  );
};
