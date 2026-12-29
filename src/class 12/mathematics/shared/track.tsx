"use client";

import React from "react";
import { Pill } from "../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "./device";
import { num, px, type Story } from "./frames";
import { Ground, plan, Post } from "./map";
import { GOOD, Kid, LINK, type Spot } from "./people";
import { along, formula } from "./tex-function";

/* A child runs on a track. The track is given by x(t) and y(t), or by an
   equation with x and y. The red arrow shows the slope dy/dx. */

const RED = "#C0222E";
type Range = [number, number];
export interface TrackSpec {
  title: string;
  /** Formulas in t, or a function for tracks without a formula. */
  path: [x: string, y: string] | ((t: number) => Spot);
  /** Speeds to the right and up, in t. */
  speeds?: [dx: string, dy: string];
  /** Slope: formula with the letter t, or with x and y. */
  slope: string;
  t: Range;
  first?: number;
  letter?: string;
  /** Name on the slider, for example "Angle θ". */
  label?: string;
  rest?: Record<string, number>;
  view: { x: Range; y: Range };
  tall?: { x: Range; y: Range };
  /** Equation of the track: its text, and a formula that is always this number. */
  equation?: [show: string, tex: string, value: number];
  kind?: "run" | "wheel" | "leash" | "spool" | "circle";
  /** Where the children run is closed. */
  closed?: boolean;
  step?: number;
  end: string;
  note?: string;
}
const show = (n: number) => num(n, 2);

export function track(spec: TrackSpec): Story {
  const {
    title,
    letter = "t",
    rest = {},
    t: T,
    speeds,
    equation,
    kind = "run",
  } = spec;
  const place =
    typeof spec.path === "function"
      ? spec.path
      : (t: number): Spot => [
          along((spec.path as [string, string])[0], letter, rest)(t),
          along((spec.path as [string, string])[1], letter, rest)(t),
        ];
  const slopeAt = (t: number) => {
    const [x, y] = place(t);
    return formula(spec.slope)({ ...rest, x, y, [letter]: t });
  };
  const wide = T[1] - T[0];
  /** Direction of the run, from the track itself. */
  const heading = (t: number): Spot => {
    const h = wide * 1e-5;
    const [a, b] = [place(t - h), place(t + h)];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const far = Math.hypot(dx, dy) || 1;
    return [dx / far, dy / far];
  };
  const text = (t: number) => {
    const s = slopeAt(t);
    return Math.abs(s) > 60 || !Number.isFinite(s) ? "very steep" : show(s);
  };
  const facts: NonNullable<Story["facts"]>["pairs"] = [
    [
      "direction and slope",
      (t) => {
        const [dx, dy] = heading(t);
        return Math.atan(dy / dx);
      },
      (t) => Math.atan(slopeAt(t)),
    ],
  ];
  if (speeds)
    [0, 1].forEach((i) =>
      facts.push([
        i ? "speed up" : "speed to the right",
        (t) => {
          const h = wide * 1e-5;
          return (place(t + h)[i] - place(t - h)[i]) / (2 * h);
        },
        along(speeds[i], letter, rest),
      ]),
    );
  if (equation)
    facts.push([
      "equation",
      (t) => {
        const [x, y] = place(t);
        return formula(equation[1])({ ...rest, x, y });
      },
      () => equation[2],
    ]);
  return {
    title,
    control: {
      id: "t",
      label: spec.label ?? (speeds ? `Time ${letter}` : "Run along the track"),
      min: T[0],
      max: T[1],
      step: wide / 200,
      initial: spec.first ?? T[0] + wide * 0.3,
      display: (t) =>
        speeds
          ? `${letter} = ${show(t)}`
          : `(${place(t).map(show).join(", ")})`,
    },
    readouts: (t) => {
      const [x, y] = place(t);
      return speeds
        ? [
            [`dx/d${letter}`, show(along(speeds[0], letter, rest)(t))],
            [`dy/d${letter}`, show(along(speeds[1], letter, rest)(t))],
            ["dy/dx", text(t)],
          ]
        : [
            ["Place (x, y)", `(${show(x)}, ${show(y)})`],
            ...(equation
              ? ([[equation[0], show(equation[2])]] as [string, string][])
              : []),
            ["Slope dy/dx", text(t)],
          ];
    },
    phone: { view: [0, 0, 360, 400] },
    facts: { range: T, pairs: facts },
    scene: function Track({ v }) {
      const { phone } = useLook();
      const [W, H] = phone ? [360, 400] : [640, 380];
      const view = phone ? (spec.tall ?? spec.view) : spec.view;
      const map = plan(view.x, view.y, [0, 0, W, H]);
      const count = 260;
      const road: Spot[][] = [[]];
      for (let i = 0; i <= count; i++) {
        const [x, y] = place(T[0] + (wide * i) / count);
        const spot = Number.isFinite(x + y) ? map.to(x, y) : null;
        const last = road[road.length - 1];
        const far = Math.max(W, H);
        if (
          !spot ||
          Math.abs(spot[0]) > 3 * far ||
          Math.abs(spot[1]) > 3 * far
        ) {
          if (last.length) road.push([]);
        } else last.push(spot);
      }
      const d = road
        .filter((part) => part.length > 1)
        .map(
          (part) => `M${part.map(([x, y]) => `${px(x)} ${px(y)}`).join("L")}`,
        )
        .join("");
      const [x, y] = place(v);
      const at = map.to(x, y);
      const [hx, hy] = heading(v);
      const long = phone ? 74 : 96;
      const tip: Spot = [at[0] + hx * long, at[1] - hy * long];
      const arrow = (from: Spot, to: Spot, color: string, thick: number) => {
        const [ax, ay] = [to[0] - from[0], to[1] - from[1]];
        const far = Math.hypot(ax, ay);
        if (far < 13) return null;
        const [ux, uy] = [ax / far, ay / far];
        const [bx, by] = [to[0] - ux * 13, to[1] - uy * 13];
        return (
          <g fill={color} stroke={color}>
            <path
              d={`M${px(from[0])} ${px(from[1])}L${px(bx)} ${px(by)}`}
              strokeWidth={thick}
              strokeLinecap="round"
            />
            <path
              d={`M${px(to[0])} ${px(to[1])}L${px(bx - uy * 7)} ${px(by + ux * 7)}L${px(bx + uy * 7)} ${px(by - ux * 7)}Z`}
              strokeWidth="1"
            />
          </g>
        );
      };
      const a = rest.a ?? 1;
      const font = phone ? 12.5 : 15;
      const size = phone ? 0.68 : 0.82;
      const pills: [string, string, string][] = speeds
        ? [
            [`→ ${show(along(speeds[0], letter, rest)(v))}`, LINK, "right"],
            [`↑ ${show(along(speeds[1], letter, rest)(v))}`, GOOD, "up"],
            [`dy/dx = ${text(v)}`, RED, "slope"],
          ]
        : [[`dy/dx = ${text(v)}`, RED, "slope"]];
      const room = W / pills.length;
      const step = spec.step ?? 1;
      return (
        <>
          <Ground
            map={map}
            step={step}
            size={phone ? 11 : 12.5}
            numbers={map.s * step < 24 ? 2 * step : step}
          />
          <path
            d={d}
            fill="none"
            stroke="#B45309"
            strokeWidth={phone ? 12 : 15}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d={d}
            fill="none"
            stroke="#FED7AA"
            strokeWidth={phone ? 8 : 10}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d={d}
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeDasharray="8 8"
          />
          {kind === "wheel" &&
            (() => {
              const [cx, cy] = map.to(a * v, a);
              const r = a * map.s;
              const rail = map.to(0, 2 * a)[1];
              return (
                <g>
                  <rect y={px(rail - 9)} width={W} height="9" fill="#475569" />
                  <circle
                    cx={px(cx)}
                    cy={px(cy)}
                    r={px(r)}
                    fill="#fff"
                    fillOpacity="0.55"
                    stroke="#0F172A"
                    strokeWidth="4"
                  />
                  <path
                    d={`M${px(cx)} ${px(cy)}L${px(at[0])} ${px(at[1])}`}
                    stroke="#0F172A"
                    strokeWidth="2.6"
                  />
                  <circle cx={px(cx)} cy={px(cy)} r="5" fill="#0F172A" />
                </g>
              );
            })()}
          {kind === "leash" &&
            (() => {
              const spot = map.to(x - a * Math.cos(v), 0);
              return (
                <g>
                  <path
                    d={`M${px(spot[0])} ${px(spot[1])}L${px(at[0])} ${px(at[1])}`}
                    stroke="#0F172A"
                    strokeWidth="2.4"
                  />
                  <Kid
                    at={[spot[0], spot[1] - 20 * size]}
                    name=""
                    i={2}
                    size={size}
                  />
                </g>
              );
            })()}
          {kind === "spool" &&
            (() => {
              const [cx, cy] = map.to(0, 0);
              const from = map.to(a * Math.cos(v), a * Math.sin(v));
              return (
                <g>
                  <circle
                    cx={px(cx)}
                    cy={px(cy)}
                    r={px(a * map.s)}
                    fill="#C0222E"
                    stroke="#7F1D1D"
                    strokeWidth="3"
                  />
                  <circle
                    cx={px(cx)}
                    cy={px(cy)}
                    r={px(a * map.s * 0.45)}
                    fill="#FDE68A"
                    stroke="#92400E"
                    strokeWidth="2"
                  />
                  <path
                    d={`M${px(from[0])} ${px(from[1])}L${px(at[0])} ${px(at[1])}`}
                    stroke="#7F1D1D"
                    strokeWidth="3"
                  />
                  <Post at={from} color="#7F1D1D" r={4} />
                </g>
              );
            })()}
          {kind === "circle" &&
            (() => {
              const spot = map.to(rest.a, rest.b);
              return (
                <g>
                  <path
                    d={`M${px(spot[0])} ${px(spot[1])}L${px(at[0])} ${px(at[1])}`}
                    stroke="#7C3AED"
                    strokeWidth="3"
                  />
                  <Post at={spot} color="#7C3AED" />
                </g>
              );
            })()}
          {speeds && (
            <>
              {arrow(at, [tip[0], at[1]], LINK, 4)}
              {arrow([tip[0], at[1]], tip, GOOD, 4)}
            </>
          )}
          {arrow(
            [at[0] - hx * long * 0.55, at[1] + hy * long * 0.55],
            tip,
            RED,
            5,
          )}
          {kind === "run" || kind === "circle" ? (
            <Kid at={[at[0], at[1] - 18 * size]} name="" i={1} size={size} />
          ) : (
            <Post at={at} color={RED} r={8} />
          )}
          {pills.map(([words, color], i) => (
            <Pill
              key={i}
              at={[room * (i + 0.5), 22]}
              text={words}
              color={color}
              fill={color}
              size={Math.min(font, (room - 14) / ((words.length + 2) * 0.56))}
            />
          ))}
          {equation && (
            <Pill
              at={[W / 2, H - 20]}
              text={`${equation[0]} = ${show(equation[2])}`}
              color="#0F172A"
              size={Math.min(
                font,
                (W - 30) / ((equation[0].length + 9) * 0.56),
              )}
            />
          )}
        </>
      );
    },
    caption: (t) =>
      t > T[1] - wide * 0.02
        ? spec.end
        : (spec.note ??
          (speeds
            ? "Blue: how fast to the right. Green: how fast up. Green divided by blue is the slope of the red arrow."
            : "The red arrow shows the direction of the run. Its slope is dy/dx.")),
  };
}
