"use client";

import React from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import { num, px, type Story } from "../../shared/frames";
import { GOOD, Kid } from "../../shared/people";
import { Label } from "../../shared/facts";
import { stage, type Scene } from "../../shared/stage";
import { Coin, Die } from "./outcomes";

/* Two steps, one after the other. Every way has a probability: multiply along
   the way. Then keep only the ways that end with the given result. */

const TONES = ["#1D4ED8", "#C2410C", "#7C3AED", "#0E7490"];
export type Icon =
  | { kind: "bag"; red: number; black: number }
  | { kind: "kid"; i: number }
  | { kind: "coin"; side: string }
  | { kind: "die"; n: number }
  | { kind: "ball"; color: string }
  | { kind: "machine" }
  | { kind: "wheels"; type: "scooter" | "car" | "truck" }
  | { kind: "card"; suit: string }
  | { kind: "house"; on: boolean };
export interface Leaf {
  name: string;
  p: [show: string, value: number];
  /** This way ends with the given result. */
  hit: boolean;
  /** Product along the way, as it is written. */
  product: string;
}
export interface Branch {
  name: string;
  icon: Icon;
  p: [show: string, value: number];
  leaves: Leaf[];
}
export interface TreeSpec {
  title: string;
  branches: Branch[];
  /** The given result: "red ball". */
  hit: string;
  /** Number of the branch that is asked. Without it all hits are added. */
  asked?: number;
  /** All hits together, and the answer. */
  sum: [show: string, value: number];
  result: [show: string, value: number];
  first?: string;
  note: string;
  end: string;
}
export const Picture = ({
  icon,
  at: [x, y],
  size,
}: {
  icon: Icon;
  at: [number, number];
  size: number;
}) => {
  if (icon.kind === "kid")
    return <Kid at={[x, y]} name="" i={icon.i} size={size / 62} />;
  if (icon.kind === "coin")
    return <Coin at={[x, y]} size={size * 0.86} side={icon.side} />;
  if (icon.kind === "die")
    return <Die at={[x, y]} size={size * 0.82} n={icon.n} />;
  const s = size / 40;
  return (
    <g transform={`translate(${px(x)} ${px(y)}) scale(${px(s)})`}>
      {icon.kind === "bag" && (
        <>
          <path
            d="M-12 -12Q-22 6 -15 16Q0 21 15 16Q22 6 12 -12Z"
            fill="#E7C08A"
            stroke="#92400E"
            strokeWidth="1.8"
          />
          <path d="M-12 -12Q0 -8 12 -12L15 -18Q0 -14 -15 -18Z" fill="#B45309" />
          {Array.from({ length: icon.red + icon.black }, (_, i) => {
            const n = icon.red + icon.black;
            const cols = Math.ceil(Math.sqrt(n * 1.5));
            const step = Math.min(7, 27 / cols);
            const rows = Math.ceil(n / cols);
            return (
              <circle
                key={i}
                cx={px(((i % cols) - (cols - 1) / 2) * step)}
                cy={px((Math.floor(i / cols) - (rows - 1) / 2) * step + 4)}
                r={px(step * 0.44)}
                fill={i < icon.red ? "#DC2626" : "#1E293B"}
              />
            );
          })}
        </>
      )}
      {icon.kind === "ball" && (
        <>
          <circle r="12" fill={icon.color} />
          <circle cx="-4" cy="-4.4" r="3" fill="#fff" opacity="0.55" />
        </>
      )}
      {icon.kind === "machine" && (
        <>
          <rect x="-17" y="-10" width="34" height="25" rx="4" fill="#64748B" />
          <rect x="-11" y="-18" width="13" height="9" fill="#94A3B8" />
          <circle cx="-5" cy="2" r="7.4" fill="#FBBF24" />
          <circle cx="-5" cy="2" r="2.6" fill="#64748B" />
          <rect x="6" y="-4" width="7" height="4" fill="#4ADE80" />
          <rect x="6" y="3" width="7" height="4" fill="#F87171" />
        </>
      )}
      {icon.kind === "wheels" && (
        <>
          {icon.type === "scooter" && (
            <path
              d="M-12 9H4L10 -11H15M-9 9V1H1"
              fill="none"
              stroke="#0E7490"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}
          {icon.type === "car" && (
            <>
              <path d="M-19 9V1L-11 -1L-6 -9H6L12 -1L19 1V9Z" fill="#C0222E" />
              <path
                d="M-7.6 -1.4L-4.4 -6.6H0V-1.4ZM2 -6.6H5L8.6 -1.4H2Z"
                fill="#DBEAFE"
              />
            </>
          )}
          {icon.type === "truck" && (
            <>
              <rect
                x="-20"
                y="-13"
                width="24"
                height="22"
                rx="2"
                fill="#1D4ED8"
              />
              <path d="M5 -6H13L19 2V9H5Z" fill="#F59E0B" />
              <path d="M7.4 -3.6H12L15.6 2H7.4Z" fill="#DBEAFE" />
            </>
          )}
          {(icon.type === "scooter" ? [-11, 12] : [-11, 11]).map((a) => (
            <g key={a}>
              <circle cx={a} cy="11" r="5.4" fill="#1E293B" />
              <circle cx={a} cy="11" r="2" fill="#CBD5E1" />
            </g>
          ))}
        </>
      )}
      {icon.kind === "card" && (
        <>
          <rect
            x="-11"
            y="-16"
            width="22"
            height="32"
            rx="3"
            fill="#fff"
            stroke="#64748B"
            strokeWidth="1.6"
          />
          <text
            y="7"
            textAnchor="middle"
            fontSize="20"
            fill={"♥♦".includes(icon.suit) ? "#C0222E" : "#0F172A"}
          >
            {icon.suit}
          </text>
        </>
      )}
      {icon.kind === "house" && (
        <>
          <path d="M-18 -2L0 -17L18 -2Z" fill="#B91C1C" />
          <rect x="-13" y="-2" width="26" height="18" fill="#FDE9C3" />
          <rect x="-3.6" y="5" width="7.2" height="11" fill="#92400E" />
          <rect
            x="-10.4"
            y="2"
            width="5"
            height="5"
            fill={icon.on ? "#FACC15" : "#64748B"}
          />
          <rect
            x="5.4"
            y="2"
            width="5"
            height="5"
            fill={icon.on ? "#FACC15" : "#64748B"}
          />
        </>
      )}
    </g>
  );
};
const share = (v: number) => Math.min(1, Math.max(0, v));

export function tree(spec: TreeSpec): Story {
  const { branches, asked, sum, result, hit } = spec;
  const total = branches.reduce((n, { leaves }) => n + leaves.length, 0);
  const products = branches.flatMap(({ p, leaves }, i) =>
    leaves.map((leaf) => ({ i, leaf, value: p[1] * leaf.p[1] })),
  );
  const hits = products.filter(({ leaf }) => leaf.hit);
  const all = hits.reduce((s, { value }) => s + value, 0);
  const mine = hits
    .filter(({ i }) => asked === undefined || i === asked)
    .reduce((s, { value }) => s + value, 0);
  const Draw = ({ v, W, H, phone }: Scene) => {
    const foot = asked === undefined ? 8 : phone ? 38 : 46;
    const step = (H - foot - 12) / total;
    const font = Math.min(phone ? 11.5 : 13.5, step * 0.42);
    const size = Math.min(phone ? 38 : 48, step * 1.5);
    const [root, node, leafX] = phone ? [20, 112, 262] : [28, 150, 334];
    const nodeWide = phone ? 58 : 78;
    const leafWide = W - leafX - 6;
    const keep = share(v - 2);
    let line = 0;
    const rows = branches.map(({ leaves }) => {
      const ys = leaves.map(() => 10 + (line++ + 0.5) * step);
      return { ys, y: (ys[0] + ys[ys.length - 1]) / 2 };
    });
    const middle = (rows[0].y + rows[rows.length - 1].y) / 2;
    const busA = root + (phone ? 15 : 22);
    const busB = node + nodeWide / 2 + (phone ? 6 : 10);
    const first = share(v);
    const second = share(v - 1);
    return (
      <>
        <circle cx={root} cy={px(middle)} r={phone ? 7 : 9} fill="#0F172A" />
        <path
          d={`M${root} ${px(middle)}H${busA}M${busA} ${px(rows[0].y)}V${px(rows[rows.length - 1].y)}`}
          stroke="#475569"
          strokeWidth="2.4"
        />
        {branches.map(({ name, icon, p, leaves }, i) => {
          const { y, ys } = rows[i];
          const color = TONES[i % TONES.length];
          const useful = leaves.some((leaf) => leaf.hit);
          const pA = (busA + node - nodeWide / 2) / 2;
          return (
            <g key={name}>
              <g opacity={first > 0.3 ? (useful ? 1 : 1 - 0.8 * keep) : 0.15}>
                <path
                  d={`M${busA} ${px(y)}H${px(node - nodeWide / 2)}`}
                  stroke={color}
                  strokeWidth="3"
                />
                <Pill at={[pA, y]} text={p[0]} color={color} size={font} />
                <Picture
                  icon={icon}
                  at={[node, y - size * 0.18]}
                  size={size * 0.86}
                />
                <Label
                  text={name}
                  x={node}
                  y={y + size * 0.5 + (phone ? 0 : 2)}
                  width={nodeWide + 6}
                  size={font}
                  small={step > 40 ? 10 : 0}
                  color={color}
                />
              </g>
              {leaves.map((leaf, k) => {
                const shown = second > (0.75 * k) / leaves.length;
                const dim = !leaf.hit ? 1 - 0.84 * keep : 1;
                const pB = (busB + leafX) / 2;
                return (
                  <g key={k} opacity={shown ? dim : 0.12}>
                    <path
                      d={`M${busB} ${px(y)}V${px(ys[k])}H${leafX}`}
                      fill="none"
                      stroke={color}
                      strokeWidth="2.4"
                    />
                    <Pill
                      at={[pB, ys[k]]}
                      text={leaf.p[0]}
                      color={color}
                      size={font}
                    />
                    <rect
                      x={leafX}
                      y={px(ys[k] - step * 0.42)}
                      width={px(leafWide)}
                      height={px(step * 0.84)}
                      rx="7"
                      fill={leaf.hit && keep > 0.5 ? "#BBF7D0" : "#fff"}
                      stroke={leaf.hit && keep > 0.5 ? GOOD : "#94A3B8"}
                      strokeWidth={leaf.hit && keep > 0.5 ? 2.4 : 1.4}
                    />
                    <Label
                      text={leaf.name}
                      x={leafX + leafWide / 2}
                      y={ys[k] - step * 0.17}
                      width={leafWide - 6}
                      size={font}
                      small={step > 50 ? 10.4 : 0}
                    />
                    <text
                      x={px(leafX + leafWide / 2)}
                      y={px(ys[k] + step * 0.29)}
                      textAnchor="middle"
                      fontSize={px(
                        Math.min(
                          font + 1,
                          (leafWide - 6) / (leaf.product.length * 0.58),
                        ),
                      )}
                      fontWeight="800"
                      fill="#0F172A"
                    >
                      {leaf.product}
                    </text>
                  </g>
                );
              })}
              {busB > node + nodeWide / 2 && (
                <path
                  d={`M${px(node + nodeWide / 2)} ${px(y)}H${busB}`}
                  stroke={color}
                  strokeWidth="2.4"
                  opacity={second > 0 ? 1 : 0.12}
                />
              )}
            </g>
          );
        })}
        {asked !== undefined && (
          <g opacity={share(v - 3) * 1.6 + 0.12}>
            {(() => {
              let from = 10;
              const wide = W - 20;
              const high = phone ? 22 : 28;
              return hits.map(({ i, value }, k) => {
                const part = (value / all) * wide;
                const box = (
                  <g key={k}>
                    <rect
                      x={px(from)}
                      y={H - foot + 6}
                      width={px(part)}
                      height={high}
                      fill={TONES[i % TONES.length]}
                      opacity={i === asked ? 1 : 0.3}
                      stroke="#fff"
                      strokeWidth="1.5"
                    />
                    {part >
                      branches[i].name.length * (phone ? 6.4 : 7.5) + 8 && (
                      <text
                        x={px(from + part / 2)}
                        y={H - foot + 6 + high * 0.68}
                        textAnchor="middle"
                        fontSize={phone ? 11 : 13}
                        fontWeight="800"
                        fill={i === asked ? "#fff" : "#0F172A"}
                      >
                        {branches[i].name}
                      </text>
                    )}
                  </g>
                );
                from += part;
                return box;
              });
            })()}
          </g>
        )}
      </>
    );
  };
  const names = ["first step", "second step", `only: ${hit}`, "compare"];
  return stage({
    title: spec.title,
    control: {
      label: "Next step",
      min: 0,
      max: asked === undefined ? 3 : 4,
      initial: asked === undefined ? 2.7 : 3.7,
      display: (v) =>
        names[Math.min(asked === undefined ? 2 : 3, Math.floor(v + 1e-6))],
    },
    cards: (v) => [
      ...(asked === undefined
        ? []
        : [
            {
              name: `${branches[asked].name} and ${hit}`,
              value:
                v >= 2
                  ? products
                      .find(({ i, leaf }) => i === asked && leaf.hit)!
                      .leaf.product.split("=")
                      .pop()!
                      .trim()
                  : "…",
              color: TONES[asked % TONES.length],
            },
          ]),
      {
        name:
          asked === undefined ? `all ways to: ${hit}` : `all ways with ${hit}`,
        value: v >= 2.5 ? sum[0] : "…",
        color: "#334155",
        ok: asked === undefined && v >= 2.6,
      },
      ...(asked === undefined
        ? []
        : [
            {
              name: "their share",
              value: v >= 3.2 ? result[0] : "…",
              color: "#0F172A",
              ok: v >= 3.2,
            },
          ]),
    ],
    caption: (v) =>
      v < 1
        ? spec.note
        : v < 2
          ? "Multiply along each way."
          : v < 3
            ? `Keep only the ways that end with: ${hit}. Add them.`
            : spec.end,
    Draw,
    tall: total > 6 ? 344 : 296,
    tests: [
      [
        "branches give 1",
        () => branches.reduce((s, { p }) => s + p[1], 0),
        () => 1,
      ],
      ...branches.map(
        ({ name, leaves }): [string, () => number, () => number] => [
          `leaves of ${name} give 1`,
          () => leaves.reduce((s, { p }) => s + p[1], 0),
          () => 1,
        ],
      ),
      ["sum of the hits", () => all, () => sum[1]],
      [
        "result",
        () => (asked === undefined ? all : mine / all),
        () => result[1],
      ],
    ],
  });
}
export { num };
