"use client";

import React, { useId } from "react";
import { Pill } from "../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "./device";
import { num, px, type Story } from "./frames";
import { Words } from "./graph-math";
import { short } from "./hill";
import { GOOD, Kid, LINK, type Spot } from "./people";
import { along, formula } from "./tex-function";

/* A definite integral as water: f is the flow of a tap. The coloured area is
   the water that has come into the tank. */

const [WATER, OUT] = ["#3B82F6", "#EA580C"];
export interface TankSpec {
  title: string;
  /** Flow, and its integral if there is a formula for it. */
  f: string;
  F?: string;
  from: number;
  to: number;
  /** Names of both borders on the axis. */
  ends: [string, string];
  /** Exact result: how it is written, and as a formula. */
  total: [show: string, tex: string];
  rest?: Record<string, number>;
  letter?: string;
  /** Largest and smallest flow in the picture. */
  flow?: [number, number];
  /** Other part with the same borders: f(a − x), and what both give together. */
  mirror?: { f: string; name: string; own: string; sum: string };
  kid?: number;
  note?: string;
}
const COUNT = 480;
export function tank(spec: TankSpec): Story {
  const { from, to, ends, total, rest = {}, letter = "x", mirror } = spec;
  const f = along(spec.f, letter, rest);
  const other = mirror && along(mirror.f, letter, rest);
  const wide = to - from;
  /** Safe value: at a border the formula may have no number. */
  const flow = (x: number) => {
    const y = f(x);
    if (Number.isFinite(y)) return y;
    const near = wide * 1e-6;
    return f(x < from + wide / 2 ? from + near : to - near);
  };
  // Water so far, added up in many thin strips. The strips are thinner at
  // both borders, because the flow may be very large there.
  const place = (i: number) =>
    from + (wide * (1 - Math.cos((Math.PI * i) / COUNT))) / 2;
  const width = (i: number) =>
    (wide * Math.PI * Math.sin((Math.PI * i) / COUNT)) / (2 * COUNT);
  const amounts = [0];
  for (let i = 0; i < COUNT; i++)
    amounts.push(amounts[i] + flow(place(i + 0.5)) * width(i + 0.5));
  const upTo = (v: number) => {
    if (spec.F) {
      const F = along(spec.F, letter, rest);
      const value = F(v) - F(from);
      if (Number.isFinite(value)) return value;
    }
    const share = Math.min(1, Math.max(0, (v - from) / wide));
    const at = Math.min(
      COUNT - 1e-9,
      (COUNT * Math.acos(1 - 2 * share)) / Math.PI,
    );
    const i = Math.floor(at);
    return amounts[i] + (amounts[i + 1] - amounts[i]) * (at - i);
  };
  const [least, most] = [Math.min(...amounts), Math.max(...amounts)];
  const heights = Array.from({ length: 200 }, (_, i) =>
    flow(from + (wide * (i + 0.5)) / 200),
  );
  const [low, high] = spec.flow ?? [
    Math.min(0, ...heights),
    Math.max(
      0,
      ...heights,
      ...(mirror
        ? Array.from({ length: 60 }, (_, i) =>
            along(mirror.sum, letter, rest)(from + (wide * (i + 0.5)) / 60),
          )
        : []),
    ),
  ];
  const goal = formula(total[1])(rest);
  const full = (v: number) => v >= to - wide * 0.004;
  const facts: NonNullable<Story["facts"]>["pairs"] = [
    ["whole integral", () => amounts[COUNT], () => goal],
  ];
  if (spec.F)
    facts.push([
      "integral",
      (v) => {
        const h = wide * 1e-5;
        const F = along(spec.F!, letter, rest);
        return (F(v + h) - F(v - h)) / (2 * h);
      },
      f,
    ]);
  if (mirror && other) {
    facts.push(
      ["mirror", other, (v) => f(from + to - v)],
      ["sum", (v) => f(v) + other(v), along(mirror.sum, letter, rest)],
    );
  }
  return {
    title: spec.title,
    control: {
      id: "x",
      label: mirror ? "Go from left to right" : "Let the water flow",
      min: from,
      max: to,
      step: wide / 200,
      initial: from + wide * 0.5,
      display: (v) => `${letter} = ${full(v) ? ends[1] : num(v, 2)}`,
    },
    readouts: (v) => [
      [`Flow f(${letter})`, short(flow(v))],
      ["Water so far", short(full(v) ? goal : upTo(v))],
      ["At the end", total[0]],
    ],
    phone: { view: [0, 0, 360, 420] },
    facts: { range: [from, to], pairs: facts },
    scene: function Tank({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 236] : [416, 380];
      const [left, right, up, down] = phone
        ? [28, 16, 34, 30]
        : [34, 18, 40, 36];
      const X = (x: number) => left + ((x - from) / wide) * (W - left - right);
      const Y = (y: number) =>
        up + (1 - (y - low) / (high - low || 1)) * (H - up - down);
      const cut = (y: number) => Math.min(H - 4, Math.max(8, Y(y)));
      const steps = Array.from(
        { length: 181 },
        (_, i) => from + (wide * i) / 180,
      );
      const curve = (fn: (x: number) => number, list = steps) =>
        list
          .filter((x) => Number.isFinite(fn(x)))
          .map((x) => `${px(X(x))} ${px(cut(fn(x)))}`);
      const seen = [...steps.filter((x) => x < v), v];
      const area = `M${px(X(from))} ${px(Y(0))}L${curve(flow, seen).join("L")}L${px(X(v))} ${px(Y(0))}Z`;
      const now = flow(v);
      const amount = full(v) ? goal : upTo(v);
      const font = phone ? 12.5 : 14.5;
      const falling = now < -1e-9;
      // The tank stands beside the graph, or below it on a phone.
      const [tx, ty, tw, th] = phone
        ? [96, 282, 168, 112]
        : [440, 112, 128, 214];
      const base = ty + th;
      const range = Math.max(most - least, 1e-9);
      const level = (a: number) =>
        base - 10 - ((a - least) / range) * (th - 34);
      const start = level(0);
      const y = level(amount);
      const stream = Math.min(
        24,
        3 +
          (21 * Math.abs(now)) / Math.max(Math.abs(high), Math.abs(low), 1e-9),
      );
      const tap: Spot = [tx + 34, ty - (phone ? 16 : 30)];
      const sum = mirror && along(mirror.sum, letter, rest);
      const box = `f(${letter}) = ${short(now)}`;
      const label = full(v)
        ? total[0].startsWith("≈")
          ? total[0]
          : `= ${total[0]}`
        : `water ${short(amount)}`;
      return (
        <>
          <defs>
            <linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#60A5FA" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
            <clipPath id={`${id}-u`}>
              <rect width={W} height={px(Y(0))} />
            </clipPath>
            <clipPath id={`${id}-d`}>
              <rect y={px(Y(0))} width={W} height={H} />
            </clipPath>
          </defs>
          <rect
            width={phone ? 360 : 640}
            height={phone ? 420 : 380}
            fill="#F0F9FF"
          />
          <rect width={W} height={H} fill="#fff" />
          {mirror && sum && (
            <path
              d={`M${curve(flow, seen).join("L")}L${curve(sum, seen).reverse().join("L")}Z`}
              fill="#FDBA74"
              opacity="0.9"
            />
          )}
          <path
            d={area}
            fill={WATER}
            opacity="0.75"
            clipPath={`url(#${id}-u)`}
          />
          <path d={area} fill={OUT} opacity="0.7" clipPath={`url(#${id}-d)`} />
          <path
            d={`M${left - 10} ${px(Y(0))}H${W - 6}M${left} 10V${H - 8}`}
            stroke="#475569"
            strokeWidth="1.6"
          />
          {mirror && sum && (
            <path
              d={`M${curve(sum).join("L")}`}
              fill="none"
              stroke="#C2410C"
              strokeWidth="2.6"
            />
          )}
          <path
            d={`M${curve(flow).join("L")}`}
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {[from, to].map((x, i) => (
            <g key={i}>
              <path
                d={`M${px(X(x))} ${px(Y(0) - 5)}v10`}
                stroke="#0F172A"
                strokeWidth="2"
              />
              <Words
                x={X(x) + (i ? 0 : phone ? 9 : 10)}
                y={Math.min(H - 6, Y(0) + (phone ? 17 : 20))}
                size={font}
                anchor={i ? "end" : "middle"}
              >
                {ends[i]}
              </Words>
            </g>
          ))}
          <path
            d={`M${px(X(v))} ${px(Y(0))}V${px(cut(now))}`}
            stroke={falling ? OUT : "#1D4ED8"}
            strokeWidth="5"
          />
          <circle
            cx={px(X(v))}
            cy={px(cut(now))}
            r="6"
            fill={falling ? OUT : "#1D4ED8"}
            stroke="#fff"
            strokeWidth="2"
          />
          {mirror ? (
            <>
              <Pill
                at={[W * 0.27, 18]}
                text={mirror.own}
                color="#1D4ED8"
                fill="#1D4ED8"
                size={font - 0.5}
              />
              <Pill
                at={[W * 0.76, 18]}
                text={mirror.name}
                color="#C2410C"
                fill="#C2410C"
                size={font - 0.5}
              />
            </>
          ) : (
            <Pill
              at={[W / 2, 18]}
              text={box}
              color={falling ? OUT : "#1D4ED8"}
              fill={falling ? OUT : "#1D4ED8"}
              size={font}
            />
          )}
          {/* Tap and tank */}
          <g>
            <path
              d={`M${phone ? 40 : W + 6} ${tap[1] - 14}H${tap[0] + 9}V${tap[1]}H${tap[0] - 9}V${tap[1] - 2}H${phone ? 40 : W + 6}Z`}
              fill="#94A3B8"
              stroke="#475569"
              strokeWidth="2"
            />
            <path
              d={`M${tap[0] - 13} ${tap[1] - 21}h26M${tap[0]} ${tap[1] - 21}v8`}
              stroke="#C0222E"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {now > 1e-6 && !full(v) && (
              <rect
                x={px(tap[0] - stream / 2)}
                y={tap[1]}
                width={px(stream)}
                height={px(Math.max(0, y - tap[1]))}
                fill={WATER}
                opacity="0.85"
              />
            )}
            <rect
              x={tx + 3}
              y={px(y)}
              width={tw - 6}
              height={px(Math.max(0, base - y - 3))}
              fill={`url(#${id}-w)`}
            />
            <path
              d={`M${tx + 3} ${px(y)}q${tw / 4 - 1.5} -5 ${tw / 2 - 3} 0t${tw / 2 - 3} 0`}
              fill="none"
              stroke="#BFDBFE"
              strokeWidth="2.6"
            />
            <path
              d={`M${tx} ${ty}V${base}H${tx + tw}V${ty}`}
              fill="none"
              stroke="#475569"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {falling && !full(v) && (
              <path
                d={`M${tx + tw} ${base - 14}h14v${phone ? 20 : 30}`}
                fill="none"
                stroke={OUT}
                strokeWidth={px(stream * 0.7)}
              />
            )}
            <path
              d={`M${tx - 8} ${px(start)}h16M${tx + tw - 8} ${px(start)}h16`}
              stroke="#0F172A"
              strokeWidth="2.4"
            />
            <Words
              x={tx - 12}
              y={start + 5}
              size={font - 1.5}
              anchor="end"
              color="#334155"
            >
              {least < -1e-9 ? "start 0" : "0"}
            </Words>
            <Pill
              at={[tx + tw / 2, phone ? base + 14 : base + 24]}
              text={label}
              color={full(v) ? GOOD : LINK}
              fill={full(v) ? GOOD : LINK}
              size={Math.min(
                font + 0.5,
                (phone ? 180 : 168) / (Math.max(8, label.length + 1) * 0.56),
              )}
            />
          </g>
          <Kid
            at={phone ? [322, 370] : [609, 304]}
            name=""
            i={spec.kid ?? 1}
            size={phone ? 0.84 : 0.8}
          />
        </>
      );
    },
    caption: (v) =>
      full(v)
        ? `The tap is closed. The integral is ${total[0].replace("≈", "about")}.`
        : (spec.note ??
          (flow(v) < -1e-9
            ? "The flow is negative: water runs out. The orange area counts as minus."
            : "The height of the graph is the flow of the tap. The blue area is the water in the tank.")),
  };
}
