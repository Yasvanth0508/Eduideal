"use client";

import React, { useId } from "react";
import { Pill } from "../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "./device";
import { num, px, type Story } from "./frames";
import { GOOD, LINK, Mark, type Spot } from "./people";
import { Air, Hill, Rider, Sign } from "./scenery";
import { along } from "./tex-function";

/* A graph as a hill. A child on a skateboard shows the slope. Beside the hill
   gears or bars show where the slope comes from. */

const RED = "#C0222E";
const TONES = [
  "#2563EB",
  "#B45309",
  "#7C3AED",
  "#0E7490",
  "#BE185D",
  "#15803D",
];
type Named = [show: string, tex: string];
export type Panel =
  | {
      /** Gears: every box takes the number of the box before (letter u). */
      kind: "chain";
      boxes: [show: string, f: string, rate: string][];
      /** A fixed number in front. */
      times?: number;
    }
  | {
      /** Bars: parts that are added. */
      kind: "bars";
      rows: Named[];
      total?: Named;
      /** The total must be this number everywhere. */
      goal?: number;
      /** Both rows are the same function, written in two ways. */
      same?: boolean | string;
    };
export interface HillSpec {
  title: string;
  /** Formula and its derivative in TeX. */
  y: string;
  dy: string;
  /** Second derivative: the colour shows how the road bends. */
  ddy?: string;
  x: [number, number];
  first?: number;
  /** Heights, if the automatic ones are not good. */
  range?: [number, number];
  letter?: string;
  /** Values of other letters. */
  rest?: Record<string, number>;
  panel?: Panel;
  /** A place without a slope. */
  corners?: { x: number; left: number; right: number }[];
  end?: string;
  label?: string;
  /** Name of the height and of the slope: "y" and "y′". */
  names?: [height: string, slope: string];
  /** The slope is not tested, for example at corners. */
  loose?: boolean;
}
const STEPS = 160;
const near = (a: number, b: number, by: number) => Math.abs(a - b) < by;
export const short = (n: number) =>
  Math.abs(n) >= 1000 ? num(n, 0) : Math.abs(n) >= 100 ? num(n, 1) : num(n, 2);

/** A small factor needs more digits. Else the product looks wrong. */
const fine = (n: number) =>
  Math.abs(n) >= 0.1 || Math.abs(n) < 1e-5
    ? short(n)
    : num(Number(n.toPrecision(2)), 6);

/** Small gear. It turns with its number. */
const Gear = ({
  at: [x, y],
  r,
  turn,
  color,
}: {
  at: Spot;
  r: number;
  turn: number;
  color: string;
}) => {
  const teeth = 9;
  const path = Array.from({ length: teeth * 4 }, (_, i) => {
    const a = ((i - 0.5) / (teeth * 4)) * 2 * Math.PI;
    const far = i % 4 < 2 ? r : r * 0.76;
    return `${px(far * Math.cos(a))} ${px(far * Math.sin(a))}`;
  }).join("L");
  return (
    <g transform={`translate(${px(x)} ${px(y)}) rotate(${px(turn % 360)})`}>
      <path d={`M${path}Z`} fill={color} />
      <circle r={px(r * 0.32)} fill="#fff" />
      <circle cx={px(r * 0.54)} r={px(r * 0.1)} fill="#fff" />
    </g>
  );
};

export function SidePanel({
  panel,
  v,
  spec,
  box: [left, top, W, H],
}: {
  panel: Panel;
  v: number;
  spec: Pick<HillSpec, "letter" | "rest">;
  box: [number, number, number, number];
}) {
  const { phone } = useLook();
  const { letter = "x", rest = {} } = spec;

  if (panel.kind === "chain") {
    const { boxes, times = 1 } = panel;
    const n = boxes.length + 1;
    const foot = phone ? 34 : 48;
    const each = (H - foot - 10) / n;
    const values = [v];
    const rates: number[] = [];
    boxes.forEach(([, f, rate], i) => {
      const name = i ? "u" : letter;
      const u = values[i];
      values.push(along(f, name, rest)(u));
      rates.push(along(rate, name, rest)(u));
    });
    const total = rates.reduce((a, b) => a * b, times);
    const high = Math.min(phone ? 30 : 42, each * 0.72);
    const font = phone ? 13 : 15;
    const x0 = left + (phone ? 12 : 14);
    const wide = W * (phone ? 0.6 : 0.62);
    const text = `${times === 1 ? "" : `${num(times)} × `}${[...rates]
      .reverse()
      .map((r) => (r < 0 ? `(${fine(r)})` : fine(r)))
      .join(" × ")} = ${short(total)}`;
    return (
      <g>
        <rect x={left} y={top} width={W} height={H} fill="#F8FAFC" />
        {values.map((value, i) => {
          const y = top + 8 + (i + 0.5) * each;
          const color = i ? TONES[(i - 1) % TONES.length] : "#0F172A";
          const name = i ? boxes[i - 1][0] : letter;
          const label = `${name} = ${short(value)}`;
          const fit = (text: string) =>
            (wide - high - 12) / (text.length * 0.56);
          // A long name gets two lines.
          const split = fit(label) < 11.5;
          const size = Math.min(
            font - (split ? 2 : 0),
            fit(split ? name : label),
          );
          const rate = i ? rates[i - 1] : 1;
          const speed = `× ${rate < 0 ? `(${fine(rate)})` : fine(rate)}`;
          return (
            <g key={i}>
              {i > 0 && (
                <g fill={color} stroke={color}>
                  <path
                    d={`M${px(x0 + wide / 2)} ${px(y - each + high / 2 + 2)}V${px(y - high / 2 - 8)}`}
                    strokeWidth="2.4"
                  />
                  <path
                    d={`M${px(x0 + wide / 2)} ${px(y - high / 2 - 2)}l-5 -9h10Z`}
                    strokeWidth="0.6"
                  />
                </g>
              )}
              <rect
                x={px(x0)}
                y={px(y - high / 2)}
                width={px(wide)}
                height={px(high)}
                rx="10"
                fill="#fff"
                stroke={color}
                strokeWidth="2"
              />
              <Gear
                at={[x0 + high / 2 + 3, y]}
                r={high * 0.36}
                turn={value * 60}
                color={color}
              />
              {(split ? [name, `= ${short(value)}`] : [label]).map(
                (line, k) => (
                  <text
                    key={k}
                    x={px(x0 + high + 6 + (wide - high - 10) / 2)}
                    y={px(
                      y + size * 0.36 + (split ? (k - 0.5) * size * 1.12 : 0),
                    )}
                    textAnchor="middle"
                    fontSize={px(size)}
                    fontWeight="700"
                    fill="#0F172A"
                  >
                    {line}
                  </text>
                ),
              )}
              {i > 0 && (
                <Pill
                  at={[x0 + wide + 10, y - each / 2 + 1]}
                  text={speed}
                  color={color}
                  fill={color}
                  size={Math.min(
                    phone ? 12.5 : 14,
                    (left + W - x0 - wide - 14) / (speed.length * 0.56 + 1.1),
                  )}
                  anchor="start"
                />
              )}
            </g>
          );
        })}
        <Pill
          at={[left + W / 2, top + H - foot / 2 - 2]}
          text={text}
          color={RED}
          fill={RED}
          size={Math.min(
            phone ? 14 : 15.5,
            (W - 26) / ((text.length + 2) * 0.56),
          )}
        />
      </g>
    );
  }
  const { rows, total, goal, same } = panel;
  const values = rows.map(([, tex]) => along(tex, letter, rest)(v));
  const sum = total && along(total[1], letter, rest)(v);
  const foot = total || same ? (phone ? 34 : 46) : 4;
  const each = (H - foot - 12) / rows.length;
  const most = Math.max(...values.map(Math.abs), 1e-6);
  const font = phone ? 13 : 15;
  const [mid, half] = [left + W / 2, W / 2 - 16];
  const ready =
    goal !== undefined && sum !== undefined && near(sum, goal, 0.006);
  return (
    <g>
      <rect x={left} y={top} width={W} height={H} fill="#F8FAFC" />
      <path
        d={`M${px(mid)} ${top + 8}V${top + H - foot - 2}`}
        stroke="#94A3B8"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      {rows.map(([name], i) => {
        const y = top + 8 + (i + 0.5) * each;
        const color = TONES[i % TONES.length];
        const wide = (Math.abs(values[i]) / most) * half;
        const bar = Math.min(phone ? 13 : 19, each * 0.34);
        const number = short(values[i]);
        const size = Math.min(
          font,
          (W - 40) / ((name.length + number.length) * 0.56),
        );
        return (
          <g key={name}>
            <text
              x={px(left + 14)}
              y={px(y - bar * 0.35)}
              fontSize={px(size)}
              fontWeight="700"
              fill={color}
            >
              {name}
            </text>
            <text
              x={px(left + W - 14)}
              y={px(y - bar * 0.35)}
              textAnchor="end"
              fontSize={font}
              fontWeight="800"
              fill="#0F172A"
            >
              {number}
            </text>
            <rect
              x={px(values[i] < 0 ? mid - wide : mid)}
              y={px(y + bar * 0.05)}
              width={px(Math.max(1, wide))}
              height={px(bar)}
              rx="4"
              fill={color}
              fillOpacity="0.85"
            />
          </g>
        );
      })}
      {same && (
        <Pill
          at={[left + W / 2, top + H - foot / 2 - 1]}
          text={`${typeof same === "string" ? same : "always the same height"} ✓`}
          color={GOOD}
          fill={GOOD}
          size={phone ? 13.5 : 14.5}
        />
      )}
      {total && sum !== undefined && (
        <Pill
          at={[left + W / 2, top + H - foot / 2 - 1]}
          text={`${total[0]} = ${short(near(sum, 0, 0.005) ? 0 : sum)}${ready ? " ✓" : ""}`}
          color={ready ? GOOD : RED}
          fill={ready ? GOOD : RED}
          size={Math.min(
            phone ? 14 : 15.5,
            (W - 20) / ((total[0].length + 12) * 0.56),
          )}
        />
      )}
    </g>
  );
}

export function hill(spec: HillSpec): Story {
  const {
    title,
    x: X,
    letter = "x",
    rest = {},
    panel,
    ddy,
    corners = [],
  } = spec;
  const [f, d] = [along(spec.y, letter, rest), along(spec.dy, letter, rest)];
  const dd = ddy ? along(ddy, letter, rest) : undefined;
  const wide = X[1] - X[0];
  const list = Array.from(
    { length: STEPS + 1 },
    (_, i) => X[0] + (wide * i) / STEPS,
  );
  const heights = list.map(f).filter(Number.isFinite);
  const [low, high] = spec.range ?? [
    Math.min(...heights),
    Math.max(...heights),
  ];
  const tall = Math.max(high - low, 1e-6);
  const cornerAt = (v: number) => corners.find((c) => near(c.x, v, wide / 70));
  const [yName, dName] = spec.names ?? ["y", "y′"];
  const facts: NonNullable<Story["facts"]>["pairs"] = [];
  if (panel?.kind === "chain")
    facts.push([
      "gears",
      (v) => {
        let [u, rate] = [v, panel.times ?? 1];
        panel.boxes.forEach(([, g, r], i) => {
          const name = i ? "u" : letter;
          rate *= along(r, name, rest)(u);
          u = along(g, name, rest)(u);
        });
        return rate;
      },
      d,
    ]);
  if (panel?.kind === "bars" && panel.same)
    facts.push([
      "two ways",
      along(panel.rows[0][1], letter, rest),
      along(panel.rows[1][1], letter, rest),
    ]);
  if (panel?.kind === "bars" && panel.total) {
    const { rows, total, goal } = panel;
    facts.push([
      "sum of the parts",
      (v) =>
        rows.reduce((sum, [, tex]) => sum + along(tex, letter, rest)(v), 0),
      along(total[1], letter, rest),
    ]);
    if (goal !== undefined)
      facts.push(["goal", along(total[1], letter, rest), () => goal]);
  }
  if (dd)
    facts.push([
      "second derivative",
      (v) => {
        const h = wide * 1e-5;
        return (d(v + h) - d(v - h)) / (2 * h);
      },
      dd,
    ]);
  return {
    title,
    control: {
      id: "x",
      label: spec.label ?? "Move over the hill",
      min: X[0],
      max: X[1],
      step: wide / 200,
      initial: spec.first ?? X[0] + wide * 0.35,
      display: (v) => `${letter} = ${num(v, 2)}`,
    },
    readouts: (v) => [
      [`Height ${yName}`, short(f(v))],
      [`Slope ${dName}`, cornerAt(v) ? "none" : short(d(v))],
      ...(dd ? ([[`Bend y″`, short(dd(v))]] as [string, string][]) : []),
    ],
    phone: { view: [0, 0, 360, panel ? 430 : 300] },
    facts: facts.length ? { range: X, pairs: facts } : undefined,
    curve: spec.loose ? undefined : { f, d, range: X, turns: [] },
    scene: function Slope({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const side = panel && !phone ? 252 : 0;
      const [W, H] = phone ? [360, panel ? 236 : 300] : [640 - side, 380];
      const put = (x: number, y: number): Spot => [
        side + ((x - X[0]) / wide) * W,
        (phone ? 92 : 108) + (1 - (y - low) / tall) * (H - (phone ? 130 : 160)),
      ];
      const road = list
        .map((x): [number, number] => [x, f(x)])
        .filter(([, y]) => Number.isFinite(y))
        .map(([x, y]) => {
          const [a, b] = put(x, y);
          return [a, Math.min(H + 60, Math.max(-60, b))] as Spot;
        });
      const at = put(v, f(v));
      const corner = cornerAt(v);
      const tilt = (slope: number) => {
        const [p, q] = [put(0, 0), put(1, slope)];
        return Math.atan2(p[1] - q[1], q[0] - p[0]);
      };
      const line = (slope: number, color: string, from = -1, to = 1) => {
        const a = tilt(slope);
        const r = phone ? 62 : 84;
        const [cx, cy] = [Math.cos(a), -Math.sin(a)];
        return (
          <path
            d={`M${px(at[0] + from * r * cx)} ${px(at[1] + from * r * cy)}L${px(at[0] + to * r * cx)} ${px(at[1] + to * r * cy)}`}
            stroke={color}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        );
      };
      const slope = d(v);
      const turn = Number.isFinite(slope) ? (tilt(slope) * 180) / Math.PI : 0;
      const bend = dd?.(v);
      const font = phone ? 13 : 15.5;

      const clean = Number.isFinite(slope) && !corner;
      return (
        <>
          <defs>
            <clipPath id={id}>
              <rect x={side} width={W} height={H} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id})`}>
            <g transform={`translate(${side} 0)`}>
              <Air W={W} H={H} />
            </g>
            <Hill lines={[road]} floor={H} />
            <path
              d={`M${px(at[0])} ${px(at[1])}V${H - 20}`}
              stroke="#fff"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            {corner ? (
              <>
                {line(corner.left, LINK, -1, 0)}
                {line(corner.right, "#7C3AED", 0, 1)}
                <Mark at={[at[0], at[1]]} ok={false} size={1.2} />
              </>
            ) : (
              clean && line(slope, RED)
            )}
            {!corner && (
              <Rider
                kind="board"
                at={[at[0], at[1] - 4]}
                turn={Math.max(-64, Math.min(64, turn))}
                size={phone ? 0.86 : 1.05}
                roll={((v - X[0]) / wide) * 2600}
              />
            )}
            <Sign
              at={[Math.min(side + W - 40, Math.max(side + 40, at[0])), H - 13]}
              size={font - 1.5}
              back="#0F172A"
            >
              {`${letter} = ${num(v, 2)}`}
            </Sign>
            <Pill
              at={[side + W / 2, 21]}
              text={
                corner
                  ? `left ${num(corner.left)}, right ${num(corner.right)}: no slope`
                  : `slope ${dName} = ${short(slope)}`
              }
              color={RED}
              fill={corner ? "#fff" : RED}
              size={font}
            />
            {bend !== undefined && !corner && (
              <Sign
                at={[side + W / 2, 50]}
                size={font - 2}
                back={
                  bend > 0.005
                    ? "#1D4ED8"
                    : bend < -0.005
                      ? "#B45309"
                      : "#475569"
                }
              >
                {bend > 0.005
                  ? "y″ > 0: bends up, like a bowl"
                  : bend < -0.005
                    ? "y″ < 0: bends down, like a hat"
                    : "y″ = 0: no bend here"}
              </Sign>
            )}
          </g>
          {panel && (
            <SidePanel
              panel={panel}
              v={v}
              spec={spec}
              box={phone ? [0, H, 360, 430 - H] : [0, 0, side, 380]}
            />
          )}
        </>
      );
    },
    caption: (v) => {
      if (cornerAt(v))
        return "At the corner the board cannot lie flat. Left and right have different slopes.";
      if (spec.end && v > X[1] - wide * 0.02) return spec.end;
      if (panel?.kind === "chain")
        return "Each gear passes its speed on to the next one. All speeds multiplied give the slope of the hill.";
      if (panel?.kind === "bars")
        return panel.same
          ? typeof panel.same === "string"
            ? "Move the child: both bars always have the same length."
            : "The long formula and the short formula give the same height everywhere."
          : panel.goal !== undefined
            ? "Move the child: the parts change, but their sum stays the same."
            : panel.total
              ? "The coloured parts together give the slope of the hill."
              : "Height, slope and bend belong together: each one is the derivative of the one before.";
      const slope = d(v);
      return slope > 0.005
        ? `The road goes up: for 1 step to the right about ${short(slope)} up.`
        : slope < -0.005
          ? `The road goes down: for 1 step to the right about ${short(-slope)} down.`
          : "Here the road is flat. The slope is 0.";
    },
  };
}
