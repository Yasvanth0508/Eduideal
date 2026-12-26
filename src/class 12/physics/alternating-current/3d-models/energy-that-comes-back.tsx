"use client";

import React from "react";
import {
  clamp,
  column,
  glow,
  INK,
  num,
  plot,
  Stage,
  winding,
  wrap,
  zigzag,
  type Lab,
} from "../../shared/lab";
import { AMP, clock, clockControls, rad, source, VOLT } from "../../shared/ac";

/** φ: angle by which the emf leads the current. */
const PHASE: Record<string, number> = { r: 0, l: 90, c: -90 };
const legend: [string, string][] = [
  [VOLT, "Emf"],
  [AMP, "Current"],
  [INK.good, "Power taken from the source"],
  [INK.heat, "Power given back"],
  [INK.gold, "Energy on its way"],
];
const lab: Lab = {
  title: "Energy That Comes Back",
  badge: "P = ε_RMS I_RMS cosφ",
  view: { position: [0.4, 2.9, 9.4], target: [0, 2.05, 0] },
  controls: [
    ...clockControls,
    {
      id: "p",
      label: "Phase difference φ",
      unit: "°",
      min: 0,
      max: 90,
      step: 5,
      initial: 60,
      modes: ["mix"],
    },
  ],
  readouts: (v, mode) => {
    const phi = mode === "mix" ? v.p : PHASE[mode];
    return [
      ["Phase difference φ", `${num(Math.abs(phi), 0)}°`],
      ["Power factor cosφ", num(Math.cos(rad(phi)), 2)],
      ["Average power at 220 V, 2 A", `${num(440 * Math.cos(rad(phi)), 0)} W`],
    ];
  },
  modes: [
    {
      id: "r",
      label: "Resistor",
      steps: [
        {
          title: "Always taking",
          text: "Emf and current are in step. Their product is never negative, not even when both are negative.",
          equation: "P = εI ≥ 0",
          set: { run: 0, u: 60 },
        },
        {
          title: "A one-way street",
          text: "All the energy goes from the source to the resistor and becomes heat.",
          equation: "cos 0° = 1",
          set: { run: 1 },
        },
      ],
      legend,
      takeaway: "Only the resistor uses up energy.",
    },
    {
      id: "l",
      label: "Inductor",
      steps: [
        {
          title: "A quarter cycle: taking",
          text: "The current grows. Energy flows into the coil and is stored in its magnetic field.",
          set: { run: 0, u: 135 },
        },
        {
          title: "Next quarter: giving back",
          text: "The current falls. The field collapses and the energy runs back to the source.",
          set: { run: 0, u: 225 },
        },
        {
          title: "To and fro",
          text: "The green and the orange areas are equal. On average the coil takes no power: this is wattless current.",
          equation: "cos 90° = 0",
          set: { run: 1 },
        },
      ],
      legend,
      takeaway: "A pure inductor carries current but uses no power.",
    },
    {
      id: "c",
      label: "Capacitor",
      steps: [
        {
          title: "Taking",
          text: "The plates are charged. Energy is stored in the electric field between them.",
          set: { run: 0, u: 45 },
        },
        {
          title: "Giving back",
          text: "The plates are discharged and the energy returns.",
          set: { run: 0, u: 135 },
        },
        {
          title: "To and fro",
          text: "The capacitor also borrows energy and gives all of it back.",
          equation: "P = 0",
          set: { run: 1 },
        },
      ],
      legend,
      takeaway: "A pure capacitor uses no power either.",
    },
    {
      id: "mix",
      label: "Real circuit",
      steps: [
        {
          title: "φ = 60°",
          text: "Most of the time the circuit takes energy, but a part of it comes back. The power factor is 0.5.",
          equation: "cos 60° = 0.5",
          set: { run: 1, p: 60 },
        },
        {
          title: "A better power factor",
          text: "With a small angle nearly all the energy is used.",
          equation: "P = ε_RMS I_RMS cosφ",
          set: { p: 15 },
        },
        {
          title: "A bad power factor",
          text: "The current is just as large, but almost no power arrives.",
          set: { p: 85 },
        },
      ],
      legend,
      takeaway:
        "The power factor tells which part of the apparent power is really used.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.9, 0, 4.6, 2.2);
    const Y = 2.35;
    source(kit, [-3.3, Y, 0], 0.5);
    kit.label("Source", [-3.3, 3.2, 0], { tone: VOLT });
    const pipe = kit.cylinder(
      0.2,
      1.75,
      kit.material("#E2E8F0", { opacity: 0.45 }),
      [-1.95, Y, 0],
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.userData.lift = 1;
    const tokens = Array.from({ length: 9 }, () => kit.ion("", INK.gold, 0.12));
    const X = -0.45;
    const heat = mode === "r" || mode === "mix";
    const wire = heat
      ? zigzag(kit, [X, Y, 0], 1.25, "#64748B", undefined, 0.075)
      : null;
    if (mode === "l")
      kit.mesh(winding(0.4, 1.1, 6, 0.06), kit.metal(INK.copper), [X, Y, 0]);
    if (mode === "c")
      for (const side of [-1, 1])
        kit.box([0.11, 1.15, 0.95], kit.metal("#94A3B8"), [
          X + side * 0.32,
          Y,
          0,
        ]);
    const names: Record<string, string> = {
      r: "Resistor",
      l: "Inductor",
      c: "Capacitor",
      mix: "R, L and C",
    };
    kit.label(names[mode], [X, 3.35, 0]);
    const store = column(
      kit,
      [X, 0.4, 0.4],
      1.05,
      heat ? INK.heat : INK.gold,
      0.24,
    );
    const tag = kit.label("", [-1.95, 1.65, 0.2], { tone: INK.gold });
    kit.label(heat ? "Heat" : "Stored energy", [X - 1, 0.6, 0.4], {
      tone: heat ? INK.heat : INK.gold,
    });
    const graph = plot(
      kit,
      [0.95, 0.85, 0],
      2.95,
      2.8,
      ["ωt (°)", "ε, I and power"],
      [0, 360],
      [-1.08, 1.08],
    );
    const curves = [graph.curve(VOLT, 0.032 + 0.01), graph.curve(AMP, 0.042)];
    const dots = [
      graph.dot(VOLT, 0.1),
      graph.dot(AMP, 0.1),
      graph.dot(INK.gold, 0.13),
    ];
    curves[0]((x) => Math.sin(rad(x)), 1);
    const green = kit.material("#4ADE80");
    const orange = kit.material(INK.heat);
    const bars = Array.from({ length: 45 }, (_, i) => {
      const mesh = kit.box(
        [2.95 / 45 - 0.008, 1, 0.05],
        green,
        [0, 0, 0],
        graph.group,
      );
      mesh.userData.lift = -0.6;
      return { x: (i + 0.5) * 8, mesh };
    });
    const tick = clock(48);
    let phase = 0;
    let warm = 0;
    return ({ dt, v }) => {
      const phi = mode === "mix" ? v.p : PHASE[mode];
      const angle = tick(dt, v);
      const amp = (x: number) => 0.8 * Math.sin(rad(x - phi));
      const power = (x: number) => Math.sin(rad(x)) * amp(x);
      curves[1](amp, phi.toFixed(0));
      const [, zero] = graph.place(0, 0);
      bars.forEach(({ x, mesh }) => {
        const p = power(x);
        const [px, py] = graph.place(x, p);
        mesh.visible = Math.abs(p) > 0.012;
        mesh.material = p > 0 ? green : orange;
        mesh.scale.y = Math.max(0.01, Math.abs(py - zero));
        mesh.position.set(px, (py + zero) / 2, -0.07);
      });
      const now = power(angle);
      dots[0](angle, Math.sin(rad(angle)));
      dots[1](angle, amp(angle));
      dots[2](angle, now);
      phase = wrap(phase + now * dt * 0.75);
      tokens.forEach((token, i) => {
        const u = wrap(phase + i / 9);
        token.position.set(-2.8 + u * 1.75, Y, 0.05);
        token.scale.setScalar(
          Math.max(
            0.01,
            Math.min(1, u * 8, (1 - u) * 8) *
              (0.35 + 0.65 * clamp(Math.abs(now) * 2.2)),
          ),
        );
      });
      tag(
        now > 0.03
          ? "Energy goes in →"
          : now < -0.03
            ? "← Energy comes back"
            : "No energy flows",
      );
      if (heat) {
        const mean = 0.4 * Math.cos(rad(phi));
        warm += (mean * 2.3 - warm) * Math.min(1, dt * 0.8);
        store(warm);
        wire?.paint(glow(warm * 0.75, "#64748B"));
      } else {
        const level =
          mode === "l"
            ? Math.sin(rad(angle - phi)) ** 2
            : Math.sin(rad(angle)) ** 2;
        store(level);
      }
    };
  },
};

export default function EnergyThatComesBack() {
  return <Stage lab={lab} />;
}
