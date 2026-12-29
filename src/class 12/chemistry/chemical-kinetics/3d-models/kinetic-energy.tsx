"use client";

import React from "react";
import * as THREE from "three";
import { smooth } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { board, swarm, TONE, tube } from "./parts";

const COLD = "#2563EB";
const HOT = "#EA580C";
const FAST = "#DC2626";
const R = 0.008314;
/** Share of the molecules above the barrier: e^(−Eₐ/RT). */
const share = (barrier: number, kelvin: number) => Math.exp(-barrier / (R * kelvin));
/** Shape of the energy curve. `heat` makes it flat and wide. */
const curve = (e: number, heat: number) =>
  2 * Math.sqrt(e / Math.PI) * heat ** -1.5 * Math.exp(-e / heat);
const WIDE = 4.3;
const HIGH = 2.7;
/** Energy on the graph from 0 to MOST. The barrier stands at LIMIT. */
const MOST = 5;
const LIMIT = 2.9;
const place = (e: number, heat: number): [number, number] => [
  (e / MOST) * WIDE,
  curve(e, heat) * HIGH * 1.72,
];
/** The warm curve is drawn warmer than 10 K, so the difference can be seen. */
const HEAT = { cold: 0.8, hot: 1.02 };

export const lab: Lab = {
  title: ABOUT["kinetic-energy"].title,
  badge: "9.3 · MAXWELL–BOLTZMANN",
  view: { position: [0.3, 3.3, 9.8], target: [0.1, 1.95, 0] },
  controls: [
    {
      id: "rise",
      label: "Jar B is warmer by",
      unit: "K",
      min: 0,
      max: 20,
      step: 1,
      initial: 10,
    },
  ],
  readouts: ({ rise }) => [
    ["Temperature of A", "300 K"],
    ["Temperature of B", `${Math.round(300 + rise)} K`],
    ["Rate of B / rate of A (Eₐ = 53 kJ mol⁻¹)", (share(53, 300 + rise) / share(53, 300)).toFixed(1)],
  ],
  modes: [
    {
      id: "gas",
      label: "300 K and 310 K",
      steps: [
        {
          title: "Not all molecules are equally fast",
          text: "At every temperature some molecules are slow, most are in the middle and a few are very fast. The curve shows how many molecules have which energy.",
          set: { rise: 0 },
        },
        {
          title: "Only the fast ones can react",
          text: "The red line is the activation energy. Only molecules to the right of it (red) have enough energy. This is the coloured area under the curve.",
          set: { rise: 0 },
        },
        {
          title: "Heat by 10 K",
          text: "The curve of B gets flatter and moves to the right. The average energy rises only a little, but the area behind the red line doubles.",
          equation: "Fraction = e^(−Eₐ/RT)",
          set: { rise: 10 },
        },
        {
          title: "So the rate doubles",
          text: "Twice as many molecules can cross the barrier, so for many reactions the rate constant doubles if it gets 10 K warmer.",
          equation: "k = A e^(−Eₐ/RT)",
          set: { rise: 10 },
        },
      ],
      legend: [
        [COLD, "Jar A, 300 K"],
        [HOT, "Jar B, warmer"],
        [FAST, "Enough energy to react"],
      ],
      takeaway:
        "The total area under each curve is the same: the number of molecules does not change. The picture is not to scale. In reality the coloured part is much smaller.",
    },
  ],
  build(kit) {
    const jars = [
      { y: 2.15, color: COLD, name: "A · 300 K", seed: 3 },
      { y: 0.12, color: HOT, name: "", seed: 9 },
    ].map(({ y, color, name, seed }) => {
      const at: [number, number, number] = [-2.75, y, 0];
      kit.cylinder(1.18, 0.1, kit.material(color), [at[0], y - 0.05, 0]);
      const glass = kit.cylinder(1.12, 1.5, kit.material("#DCEBF7", { opacity: 0.24 }), [at[0], y + 0.75, 0]);
      glass.renderOrder = 4;
      const gas = swarm(kit, at, 1.08, 1.48, Array.from({ length: 16 }, () => color), 0.115, seed);
      const label = kit.label(name, [at[0], y + 1.72, 0.2], { tone: color });
      return { gas, color, label };
    });
    kit.shadow(-2.75, 0, 3.4, 3);
    kit.shadow(2, 0, 5.4, 2.4);
    const axes = board(kit, [0, 0.55, 0], WIDE, HIGH, [
      "Kinetic energy",
      "Number of molecules",
    ]);
    const line = (heat: number, color: string, z: number) =>
      tube(
        kit,
        Array.from({ length: 36 }, (_, i) => {
          const [x, y] = place((i / 35) * MOST, heat);
          return [x, y, z];
        }),
        color,
        0.04,
        axes,
      );
    line(HEAT.cold, COLD, 0.02);
    // The warm curve moves with the slider.
    const hot = Array.from({ length: 34 }, () =>
      kit.mesh(new THREE.SphereGeometry(0.05, 10, 8), kit.material(HOT), [0, 0, 0], axes),
    );
    const bars = (color: string, z: number) =>
      Array.from({ length: 14 }, (_, i) => {
        const e = LIMIT + ((i + 0.5) / 14) * (MOST - LIMIT);
        const bar = kit.box(
          [((MOST - LIMIT) / 14 / MOST) * WIDE * 0.86, 1, 0.05],
          kit.material(color),
          [0, 0, z],
          axes,
        );
        return (heat: number, shown: boolean) => {
          const [x, y] = place(e, heat);
          bar.visible = shown;
          bar.scale.y = Math.max(0.01, y);
          bar.position.set(x, y / 2, z);
        };
      });
    const cool = bars(COLD, 0.09);
    const warm = bars(HOT, 0.02);
    const [border] = place(LIMIT, 1);
    const wall = kit.box([0.045, HIGH * 0.78, 0.05], kit.material(FAST), [border, HIGH * 0.39, 0.12], axes);
    const limit = kit.label("Eₐ: energy needed", [border + 0.5, HIGH * 0.88, 0.1], {
      parent: axes,
      tone: FAST,
      steps: [1, 2, 3],
    });
    limit("Eₐ: energy needed");
    kit.label("Area doubles", [border + 0.85, 0.62, 0.2], { parent: axes, tone: HOT, steps: [2, 3] });
    const mid = place(0.5, HEAT.cold);
    kit.label("A", [mid[0] - 0.42, mid[1] - 0.2, 0.1], { parent: axes, tone: COLD });
    const bName = kit.label("", [place(1.9, 1)[0] + 0.35, place(1.9, HEAT.hot)[1] + 0.25, 0.1], { parent: axes, tone: HOT });
    return ({ dt, v, step }) => {
      const rise = (v.rise ?? 0) / 10;
      const heat = HEAT.cold + (HEAT.hot - HEAT.cold) * rise;
      const marked = step > 0;
      wall.visible = marked;
      jars.forEach(({ gas, color, label }, k) => {
        gas.move(dt, k ? 1.1 + 0.35 * rise : 1.1);
        // 2 of 16 can react in A. In B twice as many at +10 K.
        const able = k ? 2 * 2 ** rise : 2;
        gas.items.forEach(({ paint }, i) => paint(marked && i < Math.round(able) ? FAST : color));
        if (k) label(`B · ${Math.round(300 + (v.rise ?? 0))} K`);
      });
      const shown = smooth(rise, 0.05, 0.5);
      hot.forEach((dot, i) => {
        const [x, y] = place(((i + 0.3) / 34) * MOST, heat);
        dot.position.set(x, y, 0.05);
        dot.visible = shown > 0.02;
        dot.scale.setScalar(Math.max(0.01, shown));
      });
      cool.forEach((set) => set(HEAT.cold, marked));
      warm.forEach((set) => set(heat, marked && rise > 0.02));
      bName(rise > 0.05 ? "B" : "");
    };
  },
};

export default function KineticEnergy() {
  return <Stage lab={lab} about={ABOUT["kinetic-energy"]} />;
}
