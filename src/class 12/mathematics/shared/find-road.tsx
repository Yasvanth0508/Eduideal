"use client";

import React, { useId } from "react";
import { Pill } from "../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "./device";
import { num, px, type Story } from "./frames";
import { short, SidePanel, type Panel } from "./hill";
import { LINK, type Spot } from "./people";
import { Air, Hill, Rider, Sign } from "./scenery";
import { along } from "./tex-function";

/* Integration as a search: the slope f of a road is known. The road F is
   wanted. Above is the road, below is the graph of its slope. */

const RED = "#C0222E";
export interface RoadSpec {
  title: string;
  /** The given function and its integral, as formulas. */
  f: string;
  F: string;
  x: [number, number];
  first?: number;
  /** Heights of the road and of the lower graph, if they become too large. */
  heights?: [number, number];
  slopes?: [number, number];
  rest?: Record<string, number>;
  letter?: string;
  panel?: Panel;
}
const STEPS = 170;
const inside = (values: number[], given?: [number, number]) => {
  if (given) return given;
  const list = values.filter(Number.isFinite);
  const [low, high] = [Math.min(...list), Math.max(...list)];
  return high - low < 1e-6 ? [low - 1, high + 1] : [low, high];
};
export function findRoad(spec: RoadSpec): Story {
  const { title, x: X, rest = {}, letter = "x", panel } = spec;
  const [f, F] = [along(spec.f, letter, rest), along(spec.F, letter, rest)];
  const wide = X[1] - X[0];
  const xs = Array.from(
    { length: STEPS + 1 },
    (_, i) => X[0] + (wide * i) / STEPS,
  );
  const [low, high] = inside(xs.map(F), spec.heights);
  const [least, most] = inside(xs.map(f), spec.slopes);
  const [bottom, top] = [Math.min(0, least), Math.max(0, most)];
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
      f,
    ]);
  if (panel?.kind === "bars" && panel.same)
    facts.push([
      "two ways",
      along(panel.rows[0][1], letter, rest),
      along(panel.rows[1][1], letter, rest),
    ]);
  if (panel?.kind === "bars" && panel.total)
    facts.push([
      "sum of the parts",
      (v) =>
        panel.rows.reduce(
          (sum, [, tex]) => sum + along(tex, letter, rest)(v),
          0,
        ),
      f,
    ]);
  const phoneHigh = panel ? 490 : 330;
  return {
    title,
    control: {
      id: "x",
      label: "Move along the road",
      min: X[0],
      max: X[1],
      step: wide / 200,
      initial: spec.first ?? X[0] + wide * 0.45,
      display: (v) => `${letter} = ${num(v, 2)}`,
    },
    readouts: (v) => [
      [`Given: f(${letter})`, short(f(v))],
      ["Slope of the road F", short(f(v))],
      ["Red area = rise of the road", short(F(v) - F(X[0]))],
    ],
    phone: { view: [0, 0, 360, phoneHigh] },
    facts: facts.length ? { range: X, pairs: facts } : undefined,
    curve: { f: F, d: f, range: X, turns: [] },
    scene: function FindRoad({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const side = panel && !phone ? 252 : 0;
      const W = phone ? 360 : 640 - side;
      const [H, G] = phone ? [204, 120] : [236, 144];
      const X_ = (x: number) => side + ((x - X[0]) / wide) * W;
      const road = (y: number) =>
        (phone ? 84 : 92) +
        (1 - (y - low) / (high - low)) * (H - (phone ? 108 : 122));
      const graph = (y: number) =>
        H + 16 + (1 - (y - bottom) / (top - bottom || 1)) * (G - 38);
      const cut = (y: number, from: number, to: number) =>
        Math.min(to, Math.max(from, y));
      const points = (
        fn: (x: number) => number,
        y: (h: number) => number,
        from: number,
        to: number,
        list = xs,
      ) =>
        list
          .map((x): Spot => [X_(x), y(fn(x))])
          .filter(([, b]) => Number.isFinite(b))
          .map(([a, b]): Spot => [a, cut(b, from, to)]);
      const hill = points(F, road, -50, H + 40);
      const curve = points(f, graph, H - 30, H + G + 30);
      const seen = points(f, graph, H - 30, H + G + 30, [
        ...xs.filter((x) => x < v),
        v,
      ]);
      const line = (list: Spot[]) =>
        `M${list.map(([a, b]) => `${px(a)} ${px(b)}`).join("L")}`;
      const at: Spot = [X_(v), cut(road(F(v)), -40, H + 30)];
      const slope = f(v);
      const turn = Math.atan2(
        (slope * (H - (phone ? 108 : 122))) / (high - low),
        W / wide,
      );
      const far = phone ? 52 : 70;
      const [cx, cy] = [Math.cos(turn) * far, -Math.sin(turn) * far];
      const zero = graph(0);
      const dot = cut(graph(slope), H + 8, H + G - 14);
      const font = phone ? 12.5 : 14.5;
      const words = `f(${letter}) = ${short(slope)}`;
      const room = words.length * font * 0.56 + font * 1.1;
      const right = at[0] < side + W / 2;
      return (
        <>
          <defs>
            <clipPath id={`${id}-a`}>
              <rect x={side} width={W} height={H} />
            </clipPath>
            <clipPath id={`${id}-b`}>
              <rect x={side} y={H} width={W} height={G} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id}-a)`}>
            <g transform={`translate(${side} 0)`}>
              <Air W={W} H={H} />
            </g>
            {/* Every road + C has the same slope. */}
            {[1, 2].map((k) => (
              <path
                key={k}
                d={line(hill)}
                transform={`translate(0 ${-k * (phone ? 19 : 23)})`}
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="1.8"
                strokeDasharray="4 6"
                opacity={0.55 - 0.18 * k}
              />
            ))}
            <Hill lines={[hill]} floor={H} />
            <path
              d={`M${px(at[0])} ${px(at[1])}V${H}`}
              stroke="#fff"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <path
              d={`M${px(at[0] - cx)} ${px(at[1] - cy)}L${px(at[0] + cx)} ${px(at[1] + cy)}`}
              stroke={RED}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <Rider
              kind="board"
              at={[at[0], at[1] - 4]}
              turn={Math.max(-64, Math.min(64, (turn * 180) / Math.PI))}
              size={phone ? 0.74 : 0.86}
              roll={((v - X[0]) / wide) * 2600}
            />
            <Pill
              at={[side + W / 2, phone ? 17 : 19]}
              text={`road F: slope ${short(slope)}`}
              color={RED}
              fill={RED}
              size={font}
            />
            <Sign
              at={[side + 8, H - 14]}
              size={font - 1.5}
              anchor="start"
              back="#14532D"
            >
              F + C
            </Sign>
          </g>
          <g clipPath={`url(#${id}-b)`}>
            <rect x={side} y={H} width={W} height={G} fill="#FFF7ED" />
            <path
              d={`${line(seen)}L${px(at[0])} ${px(zero)}L${px(X_(X[0]))} ${px(zero)}Z`}
              fill={RED}
              fillOpacity="0.18"
            />
            <path
              d={`M${side} ${px(zero)}H${side + W}`}
              stroke="#475569"
              strokeWidth="1.4"
            />
            <path
              d={line(curve)}
              fill="none"
              stroke={RED}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d={`M${px(at[0])} ${H}V${H + G}`}
              stroke="#64748B"
              strokeWidth="1.6"
              strokeDasharray="4 5"
            />
            <path
              d={`M${px(at[0])} ${px(zero)}V${px(dot)}`}
              stroke={RED}
              strokeWidth="4"
            />
            <circle
              cx={px(at[0])}
              cy={px(dot)}
              r="6"
              fill={RED}
              stroke="#fff"
              strokeWidth="2"
            />
            <Pill
              at={[
                right ? at[0] + 14 : at[0] - 14 - room,
                cut(dot, H + 16, H + G - 34),
              ]}
              text={words}
              color={RED}
              size={font}
              anchor="start"
            />
            <Sign
              at={[cut(at[0], side + 38, side + W - 38), H + G - 12]}
              size={font - 2}
              back="#0F172A"
            >
              {`${letter} = ${num(v, 2)}`}
            </Sign>
          </g>
          <path d={`M${side} ${H}h${W}`} stroke={LINK} strokeWidth="2" />
          {panel && (
            <SidePanel
              panel={panel}
              v={v}
              spec={spec}
              box={
                phone ? [0, H + G, 360, phoneHigh - H - G] : [0, 0, side, 380]
              }
            />
          )}
        </>
      );
    },
    caption: () =>
      panel?.kind === "chain"
        ? "The chain rule backwards: the two speeds multiplied are the given function f. So the last box is the road F."
        : panel?.kind === "bars" && panel.same
          ? "Both formulas have the same height everywhere. We integrate the easy one."
          : panel?.kind === "bars"
            ? panel.rows[0][0].startsWith("(u")
              ? "Product rule backwards: f is the slope of u · V, minus the easier part u′ · V."
              : panel.rows[0][0].startsWith("eˣ ·")
                ? "A function and its derivative, both times eˣ. Together they are the slope of eˣ · f."
                : "Split f into easy parts. Integrate each part alone, then add."
            : "Below is the given function f. We look for the road F whose slope is always f. All roads F + C have this slope.",
  };
}
