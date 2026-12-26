"use client";

import React from "react";
import { INK, num, Stage, vector, winding, type Lab } from "../../shared/lab";
import {
  acFrame,
  acPlot,
  AMP,
  clock,
  clockControls,
  rad,
  VOLT,
} from "../../shared/ac";

const lab: Lab = {
  title: "The Coil That Fights Back",
  badge: "Inductor in an AC circuit",
  view: { position: [0.4, 3, 9.3], target: [0, 2.05, 0] },
  controls: [
    ...clockControls,
    {
      id: "l",
      label: "Self inductance",
      min: 1,
      max: 3,
      step: 0.1,
      initial: 1,
      display: (value) => `${num(value, 1)} × L`,
    },
  ],
  readouts: (v) => [
    ["Phase difference", "current lags by 90°"],
    ["Peak current ε₀/ωL", `${num(100 / v.l, 0)} %`],
    ...(v.run > 0.5
      ? []
      : ([
          ["Emf of the source", `${num(Math.sin(rad(v.u)) * 100, 0)} %`],
          ["Current", `${num((-Math.cos(rad(v.u)) * 100) / v.l, 0)} %`],
        ] as [string, string][])),
  ],
  modes: [
    {
      id: "ac",
      label: "One cycle",
      steps: [
        {
          title: "ωt = 0°",
          text: "The emf of the source is zero, but the current is still at its negative peak. The field of the coil is strong and keeps it going.",
          equation: "ε = 0, I = −I₀",
          set: { run: 0, u: 0, l: 1 },
        },
        {
          title: "ωt = 90°: full push, no current yet",
          text: "The source pushes with its peak emf. The back emf of the coil is just as strong, because the current changes fastest now.",
          equation: "ε = L dI/dt",
          set: { run: 0, u: 90 },
        },
        {
          title: "ωt = 180°: the current arrives",
          text: "All the pushing has built up the current. It reaches its peak a quarter of a cycle late.",
          equation: "ε = 0, I = I₀",
          set: { run: 0, u: 180 },
        },
        {
          title: "Let it run",
          text: "The field grows, shrinks and turns round together with the current.",
          equation: "I = I₀ sin(ωt − π/2)",
          set: { run: 1 },
        },
        {
          title: "A larger inductance",
          text: "The back emf holds the current down. Twice the inductance leaves half the current.",
          equation: "I₀ = ε₀ / ωL",
          set: { run: 1, l: 2 },
        },
      ],
      legend: [
        [VOLT, "Emf of the source"],
        [INK.voltage, "Push of the source"],
        [INK.force, "Back emf of the coil"],
        [AMP, "Current"],
        [INK.magnetic, "Magnetic field"],
      ],
      takeaway:
        "First the source must push, then the current follows. So the current lags behind the emf by 90°.",
    },
  ],
  build(kit) {
    kit.shadow(-1.7, 0, 5, 2.2);
    const X = -1.7;
    const Y = 2.95;
    const frame = acFrame(kit, {
      left: -3.8,
      right: 0.4,
      top: Y,
      low: 0.7,
      gap: [X - 1.05, X + 1.05],
    });
    kit.mesh(winding(0.52, 2.1, 8, 0.055), kit.metal(INK.copper), [X, Y, 0]);
    const field = [-0.24, 0, 0.24].map((y) => ({
      y,
      draw: vector(kit, INK.magnetic, 0.045),
    }));
    const loops = [0.95, 1.2].map((r) => ({
      r,
      top: vector(kit, "#93C5FD", 0.03),
    }));
    const arrow = vector(kit, AMP, 0.06);
    const push = vector(kit, VOLT, 0.06);
    const back = vector(kit, INK.force, 0.06);
    const word = kit.label("", [X, 4.35, 0], { tone: AMP });
    const draw = acPlot(kit, -90);
    const tick = clock(55);
    return ({ dt, v }) => {
      const angle = tick(dt, v);
      const emf = Math.sin(rad(angle));
      const current = -Math.cos(rad(angle)) / v.l;
      frame.run(dt, current * 1.4);
      // A current to the right through this winding makes a field to the left.
      field.forEach(({ y, draw: line }) =>
        line(
          [X + current * 0.95, Y + y, 0.05],
          [X - current * 0.95, Y + y, 0.05],
          Math.abs(current) > 0.08,
        ),
      );
      loops.forEach(({ r, top }) =>
        top(
          [X - current * 0.6, Y + r * 0.78, 0],
          [X + current * 0.6, Y + r * 0.78, 0],
          Math.abs(current) > 0.12,
        ),
      );
      arrow(
        [-3.45 - current * 0.45 + 0.35, Y + 0.35, 0],
        [-3.45 + current * 0.45 + 0.35, Y + 0.35, 0],
        Math.abs(current) > 0.08,
      );
      // Both pushes act along the wire. The coil always answers with the same strength.
      push([X, 1.75, 0.3], [X + emf * 1.15, 1.75, 0.3], Math.abs(emf) > 0.08);
      back([X, 1.4, 0.3], [X - emf * 1.15, 1.4, 0.3], Math.abs(emf) > 0.08);
      const size = Math.abs(current) * v.l;
      word(
        size > 0.97
          ? "Current largest, emf zero"
          : size < 0.12
            ? "Emf largest, current zero"
            : emf * current > 0
              ? "Field grows: energy goes in"
              : "Field shrinks: energy comes back",
      );
      draw(angle, 0.72 / v.l);
    };
  },
};

export default function CoilFightsBack() {
  return <Stage lab={lab} />;
}
