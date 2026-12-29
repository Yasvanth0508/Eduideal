"use client";

import React from "react";
import { INK, num, rod, Stage, type Lab, type V3 } from "../../shared/lab";
import { B_TONE, E_TONE, string } from "../../shared/waves";

const EPS = 8.854e-12;
const lab: Lab = {
  title: "Energy Carried in Boxes",
  badge: "u_av = ½ ε₀ E₀²",
  view: { position: [1.8, 4.9, 8.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "e",
      label: "Peak electric field E₀",
      unit: "V/m",
      min: 30,
      max: 100,
      step: 5,
      initial: 80,
    },
    {
      id: "s",
      label: "Clock",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "running" : "stopped"),
    },
  ],
  readouts: (v) => {
    const u = 0.5 * EPS * v.e ** 2;
    return [
      ["Peak magnetic field E₀/c", `${num((v.e / 3e8) * 1e7, 2)} × 10⁻⁷ T`],
      ["Average energy density ½ε₀E₀²", `${num(u * 1e8, 2)} × 10⁻⁸ J/m³`],
      ["Intensity u_av × c", `${num(u * 3e8, 2)} W/m²`],
    ];
  },
  modes: [
    {
      id: "boxes",
      label: "Box by box",
      steps: [
        {
          title: "Cut space into boxes",
          text: "The wave runs through a row of boxes. Each column shows how much energy is in its box at this moment.",
          set: { s: 0, e: 80 },
        },
        {
          title: "Two equal parts",
          text: "The lower part is the energy of the electric field, the upper part that of the magnetic field. In every box they are exactly equal.",
          equation: "½ε₀E² = B²/2μ₀",
          set: { s: 0 },
        },
        {
          title: "Energy that travels",
          text: "Start the clock. The hills of energy run forwards with the speed of light. Where both fields are zero there is no energy at this moment.",
          set: { s: 1 },
        },
        {
          title: "The average",
          text: "The violet line is the average over many boxes. It lies at half of the highest column.",
          equation: "u_av = ½ε₀E₀²",
          set: { s: 1 },
        },
        {
          title: "Half the field",
          text: "With half of E₀ only a quarter of the energy is left.",
          equation: "u ∝ E₀²",
          set: { s: 1, e: 40 },
        },
      ],
      legend: [
        [E_TONE, "Electric field and its energy"],
        [B_TONE, "Magnetic field and its energy"],
        [INK.voltage, "Average energy density"],
      ],
      takeaway: "Electric and magnetic field carry equal shares of the energy.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 3);
    const COUNT = 26;
    const X = (i: number) => -3.6 + ((i + 0.5) / COUNT) * 7.2;
    const wide = 7.2 / COUNT;
    const BASE = 0.55;
    const TOP = 3.05;
    const bars = Array.from({ length: COUNT }, (_, i) => {
      const frame = kit.box(
        [wide * 0.94, 1.55, 0.62],
        kit.material("#CBD5E1", { opacity: 0.2 }),
        [X(i), BASE + 0.78, 0],
      );
      frame.userData.lift = 0.5;
      return {
        x: X(i),
        e: kit.box([wide * 0.74, 1, 0.44], kit.material(E_TONE), [
          X(i),
          BASE,
          0,
        ]),
        b: kit.box([wide * 0.74, 1, 0.44], kit.material(B_TONE), [
          X(i),
          BASE,
          0,
        ]),
      };
    });
    const waves = [string(kit, E_TONE, 0.04), string(kit, B_TONE, 0.04)];
    rod(kit, "#94A3B8", 0.02)([-3.7, TOP, 0], [3.75, TOP, 0]);
    const level = rod(kit, INK.voltage, 0.04);
    const tag = kit.group([3.3, 0, 0.4]);
    kit.label("average", [0, 0.25, 0], { tone: INK.voltage, parent: tag });
    kit.label("Fields", [-3.4, 4.2, 0]);
    kit.label("Energy in each box", [-2.9, 0.22, 0.6]);
    let phase = 0.6;
    return ({ dt, v }) => {
      if (v.s > 0.5) phase += dt * 1.1;
      const k = (2 * Math.PI) / 3.6;
      const wave = (x: number) => Math.sin(k * (x - phase));
      const size = v.e / 100;
      const line = Array.from({ length: 91 }, (_, i) => -3.65 + (i / 90) * 7.3);
      waves[0].draw(line.map((x): V3 => [x, TOP + wave(x) * size * 0.8, 0]));
      waves[1].draw(line.map((x): V3 => [x, TOP, wave(x) * size * 0.8]));
      const full = 1.5 * size * size; // height of a full box
      bars.forEach(({ x, e, b }) => {
        const half = Math.max(0.004, (full / 2) * wave(x) ** 2);
        e.scale.y = b.scale.y = half;
        e.position.y = BASE + half / 2;
        b.position.y = BASE + half * 1.5;
      });
      level([-3.75, BASE + full / 2, 0.36], [3.75, BASE + full / 2, 0.36]);
      tag.position.y = BASE + full / 2;
    };
  },
};

export default function EnergyBoxes() {
  return <Stage lab={lab} />;
}
