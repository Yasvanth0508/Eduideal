"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { E_TONE, string } from "../../shared/waves";

const C = 1.9; // speed of light in the picture
const KINDS = ["at rest", "uniform motion", "one short jerk", "oscillating"];
const lab: Lab = {
  title: "Shake a Charge, Make a Wave",
  badge: "Accelerated charges radiate",
  view: { position: [0.2, 2.6, 9.3], target: [0, 2.1, 0] },
  controls: [
    {
      id: "k",
      label: "The charge is",
      min: 0,
      max: 3,
      step: 1,
      initial: 0,
      display: (value) => KINDS[Math.round(value)],
    },
    {
      id: "f",
      label: "Frequency of the oscillation",
      min: 0.4,
      max: 1.4,
      step: 0.1,
      initial: 0.7,
      display: (value) => `${num(value, 1)} ×`,
    },
  ],
  readouts: (v) => [
    [
      "Acceleration",
      Math.round(v.k) < 2
        ? "none"
        : Math.round(v.k) === 2
          ? "only during the jerk"
          : "all the time",
    ],
    [
      "Wave",
      Math.round(v.k) < 2
        ? "none"
        : Math.round(v.k) === 2
          ? "one pulse"
          : "same frequency as the charge",
    ],
    ...(Math.round(v.k) === 3
      ? ([["Wavelength c/ν", `${num(C / v.f, 1)} units`]] as [string, string][])
      : []),
  ],
  modes: [
    {
      id: "source",
      label: "The source of the waves",
      steps: [
        {
          title: "A charge at rest",
          text: "Its field lines are straight and still. Nothing travels away.",
          set: { k: 0 },
        },
        {
          title: "Uniform motion",
          text: "The straight field lines simply move along with the charge. Again no wave leaves it.",
          set: { k: 1 },
        },
        {
          title: "One short jerk",
          text: "Far away the field does not know yet that the charge has moved. A kink runs outwards with the speed of light. Outside it the lines still point to the old place.",
          equation: "acceleration → kink",
          set: { k: 2 },
        },
        {
          title: "Shake it all the time",
          text: "Kink follows kink: this is an electromagnetic wave. It has the frequency of the charge.",
          equation: "oscillating charge → wave",
          set: { k: 3, f: 0.7 },
        },
        {
          title: "Shake faster",
          text: "The waves follow each other more closely. A higher frequency means a shorter wavelength.",
          equation: "λ = c / ν",
          set: { k: 3, f: 1.3 },
        },
      ],
      legend: [
        [INK.positive, "Charge"],
        [E_TONE, "Electric field lines"],
        [INK.gold, "Front that travels with the speed of light"],
      ],
      takeaway:
        "Only an accelerated charge sends out electromagnetic waves. No wave goes along the line of the oscillation.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 2);
    const Y = 2.15;
    const ball = kit.ion("+", INK.positive, 0.27);
    const lines = Array.from({ length: 16 }, (_, i) => {
      const a = ((i + 0.5) / 16) * Math.PI * 2;
      return {
        dx: Math.cos(a),
        dy: Math.sin(a),
        line: string(kit, E_TONE, 0.028),
      };
    });
    const front = string(kit, INK.gold, 0.02, undefined, 0.55);
    const push = vector(kit, INK.velocity, 0.06);
    const tag = kit.label("", [0, 4.4, 0], { tone: INK.positive });
    const FAR = 4.4;
    const STEPS = 66;
    let time = 0;
    let was = -1;
    /** Place of the charge at the time s. */
    const place = (
      kind: number,
      s: number,
      f: number,
    ): [x: number, y: number] => {
      if (kind === 1) return [-1.9 + clamp(s / 7, -9, 9) * 3.8, 0];
      if (kind === 2) {
        const u = clamp(s / 0.32);
        return [0, -0.35 + 0.7 * u * u * (3 - 2 * u)];
      }
      if (kind === 3)
        return [0, 0.34 * Math.sin(2 * Math.PI * f * s) * clamp(s * 1.5)];
      return [0, 0];
    };
    return ({ dt, v }) => {
      const kind = Math.round(v.k);
      if (kind !== was) {
        was = kind;
        time = kind === 3 ? 0 : -0.6;
      }
      time += dt;
      if (kind === 1 && time > 7) time = 0;
      if (kind === 2 && time > 3.6) time = -0.9;
      const f = v.f;
      const [x, y] = place(kind, time, f);
      ball.position.set(x, Y + y, 0.12);
      lines.forEach(({ dx, dy, line }) => {
        const points: V3[] = [];
        for (let i = 0; i <= STEPS; i++) {
          const r = 0.27 + ((FAR - 0.27) * i) / STEPS;
          // News of the motion needs the time r/c to get here. A uniform motion
          // has no news: its lines stay straight and move with the charge.
          const [px, py] = kind === 1 ? [x, y] : place(kind, time - r / C, f);
          const gx = px + dx * r;
          const gy = py + dy * r;
          if (Math.abs(gx) > 4.05 || Math.abs(gy) > 1.95) break;
          points.push([gx, Y + gy, 0]);
        }
        line.draw(points);
      });
      const r = (time - 0.16) * C;
      front.draw(
        Array.from({ length: 49 }, (_, i): V3 => {
          const a = (i / 48) * Math.PI * 2;
          return [
            clamp(Math.cos(a) * r, -4.05, 4.05),
            Y + clamp(Math.sin(a) * r, -1.95, 1.95),
            -0.05,
          ];
        }),
        kind === 2 && r > 0.3 && r < 4,
      );
      const speed = kind === 1 ? 0.55 : 0;
      push(
        [x + 0.35, Y + y, 0.15],
        [x + 0.35 + speed, Y + y, 0.15],
        kind === 1,
      );
      tag(KINDS[kind][0].toUpperCase() + KINDS[kind].slice(1));
    };
  },
};

export default function ShakeACharge() {
  return <Stage lab={lab} />;
}
