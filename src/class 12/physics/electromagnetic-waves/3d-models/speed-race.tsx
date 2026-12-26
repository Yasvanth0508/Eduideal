"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  rod,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

const START = -3.55;
const GOAL = 2.6;
const LANES: Record<
  string,
  { name: string; er: number; color: string; block?: string; waves: number }[]
> = {
  media: [
    { name: "Vacuum", er: 1, color: "#E9A20B", waves: 3 },
    { name: "Water", er: 1.77, color: "#E9A20B", block: "#7DD3FC", waves: 3 },
    { name: "Glass", er: 2.25, color: "#E9A20B", block: "#A7F3D0", waves: 3 },
    {
      name: "Your medium",
      er: 0,
      color: "#E9A20B",
      block: "#C4B5FD",
      waves: 3,
    },
  ],
  colours: [
    { name: "Radio wave", er: 1, color: "#C0222E", waves: 0.8 },
    { name: "Red light", er: 1, color: "#EF4444", waves: 3 },
    { name: "Blue light", er: 1, color: "#2563EB", waves: 5 },
    { name: "Gamma rays", er: 1, color: "#7C3AED", waves: 10 },
  ],
};
const lab: Lab = {
  title: "The Great Light Race",
  badge: "v = c / √(μ_r ε_r)",
  view: { position: [0.6, 4.6, 8.8], target: [0, 1.35, 0] },
  controls: [
    {
      id: "e",
      label: "Relative permittivity ε_r of your medium",
      min: 1,
      max: 9,
      step: 0.25,
      initial: 5.75,
      modes: ["media"],
    },
    {
      id: "m",
      label: "Relative permeability μ_r of your medium",
      min: 1,
      max: 3,
      step: 0.25,
      initial: 1,
      modes: ["media"],
    },
  ],
  readouts: (v, mode) =>
    mode === "media"
      ? [
          ["Vacuum", "3.00 × 10⁸ m/s"],
          [
            "Water (light, ε_r = 1.77)",
            `${num(3 / Math.sqrt(1.77), 2)} × 10⁸ m/s`,
          ],
          [
            "Glass (light, ε_r = 2.25)",
            `${num(3 / Math.sqrt(2.25), 2)} × 10⁸ m/s`,
          ],
          ["Your medium", `${num(3 / Math.sqrt(v.e * v.m), 2)} × 10⁸ m/s`],
        ]
      : [
          ["All four waves", "3 × 10⁸ m/s in vacuum"],
          ["c = 1/√(μ₀ε₀)", "does not contain the wavelength"],
        ],
  modes: [
    {
      id: "media",
      label: "Vacuum, water, glass",
      steps: [
        {
          title: "On your marks",
          text: "Four equal flashes of light start together. One runs through empty space, the others through water, glass and a medium of your choice.",
          equation: "c = 1 / √(μ₀ε₀)",
          set: { e: 5.75, m: 1 },
        },
        {
          title: "The vacuum always wins",
          text: "In a medium the wave has to shake the charges of the atoms. This makes it slower.",
          equation: "v = c / √(μ_r ε_r)",
          set: { e: 5.75, m: 1 },
        },
        {
          title: "Make a slower medium",
          text: "With ε_r = 9 the wave has only one third of the speed of light.",
          equation: "√9 = 3",
          set: { e: 9, m: 1 },
        },
        {
          title: "Nearly empty",
          text: "With ε_r and μ_r close to 1 it is as fast as in vacuum. This is so in air.",
          set: { e: 1, m: 1 },
        },
      ],
      legend: [
        [INK.gold, "Flash of light"],
        ["#7DD3FC", "Water"],
        ["#A7F3D0", "Glass"],
        ["#C4B5FD", "Your medium"],
      ],
      takeaway:
        "Nothing is faster than light in vacuum. In a medium light is always slower.",
    },
    {
      id: "colours",
      label: "Radio against gamma",
      steps: [
        {
          title: "Four different waves",
          text: "Their wavelengths are very different. All run through empty space.",
          set: {},
        },
        {
          title: "A dead heat",
          text: "All arrive together! In vacuum the speed is the same for every electromagnetic wave.",
          equation: "c = νλ for all of them",
          set: {},
        },
      ],
      legend: LANES.colours.map(
        ({ color, name }) => [color, name] as [string, string],
      ),
      takeaway:
        "Long waves have a low frequency and short waves a high one. The product is always c.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-0.4, 0, 8.6, 4.6);
    const lanes = LANES[mode].map((lane, i) => {
      const z = -1.65 + i * 1.1;
      kit.box(
        [GOAL - START + 0.4, 0.06, 0.92],
        kit.material(i % 2 ? "#E2E8F0" : "#EDF2F7"),
        [(START + GOAL) / 2, 0.42, z],
      );
      if (lane.block) {
        const block = kit.box(
          [GOAL - START - 0.75, 0.72, 0.78],
          kit.material(lane.block, { opacity: 0.34 }),
          [(START + GOAL) / 2 + 0.25, 0.83, z],
        );
        block.userData.lift = 0.8;
      }
      kit.label(lane.name, [START - 0.15, 1.35, z]);
      const time = kit.label("", [GOAL + 0.95, 0.95, z], { tone: INK.gold });
      return {
        ...lane,
        z,
        time,
        flash: string(kit, lane.color, 0.06),
        glow: kit.ion("", lane.color, 0.13),
      };
    });
    for (let i = 0; i < 8; i++) {
      const tile = kit.box(
        [0.12, 0.02, 0.55],
        kit.material(i % 2 ? "#1F2937" : "#F8FAFC"),
        [GOAL, 0.47, -1.93 + i * 0.55],
      );
      tile.userData.lift = 0.2;
    }
    rod(kit, "#64748B", 0.04)([GOAL, 0.4, -2.25], [GOAL, 2.3, -2.25]);
    kit.box([0.06, 0.42, 0.95], kit.material(INK.good), [GOAL, 2.1, -1.8]);
    let clock = -0.7;
    let was = "";
    return ({ dt, v }) => {
      const key = `${mode}|${v.e?.toFixed(2)}|${v.m?.toFixed(2)}`;
      if (key !== was) {
        was = key;
        clock = -0.7;
      }
      clock += dt;
      const slowest = Math.max(
        ...lanes.map(({ er }) => Math.sqrt(er || v.e * v.m)),
      );
      if (clock > slowest * 2.2 + 1.8) clock = -0.7;
      lanes.forEach(({ er, z, waves, flash, glow, time }) => {
        const n = Math.sqrt(er || v.e * v.m);
        const full = 2.2 * n; // time for the whole way
        const part = clamp(clock / full);
        const head = START + (GOAL - START) * part;
        // In a slow medium the flash is also shorter.
        const long = 1.05 / n;
        const tail = Math.max(START, head - long);
        flash.draw(
          Array.from({ length: 49 }, (_, i): V3 => {
            const u = i / 48;
            const x = tail + (head - tail) * u;
            return [
              x,
              0.85 +
                Math.sin(((x - head) / long) * waves * Math.PI * 2) *
                  0.24 *
                  Math.sin(Math.PI * u),
              z,
            ];
          }),
          head - tail > 0.12,
        );
        glow.position.set(head, 0.85, z);
        time(clock <= 0 ? "" : part >= 1 ? `${num(n, 2)} × time` : "");
      });
    };
  },
};

export default function SpeedRace() {
  return <Stage lab={lab} />;
}
