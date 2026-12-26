"use client";

import React from "react";
import { INK, spread, Stage, type Lab, type V3 } from "../../shared/lab";
import { lamp, shots, type Shot } from "../../shared/photons";

const START: Record<string, number> = {
  negative: -4,
  neutral: 0,
  positive: 2.5,
};
const END: Record<string, number> = {
  negative: 1.4,
  neutral: 1.4,
  positive: 4.2,
};
const NAMES: Record<string, string> = {
  negative: "Negative",
  neutral: "Neutral",
  positive: "Positive",
};
const legend: [string, string][] = [
  ["#D0A6FF", "Ultraviolet light"],
  [INK.electron, "Electron that leaves"],
  [INK.negative, "Negative charge of the plate"],
  [INK.positive, "Positive charge of the plate"],
];
const lab: Lab = {
  title: "The Zinc Plate of Hallwachs",
  badge: "Zinc + ultraviolet light, 1888",
  night: "neon",
  view: { position: [1.2, 3.9, 9.6], target: [0, 2.2, 0] },
  controls: [
    {
      id: "u",
      label: "Ultraviolet lamp",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "on" : "off"),
    },
  ],
  readouts: (v, mode) => [
    ["Plate before", NAMES[mode].toLowerCase()],
    [
      "Under ultraviolet light",
      v.u < 0.5
        ? "lamp is off"
        : {
            negative: "loses its charge",
            neutral: "becomes positive",
            positive: "becomes more positive",
          }[mode]!,
    ],
  ],
  modes: [
    {
      id: "negative",
      label: "Negative plate",
      steps: [
        {
          title: "A charged zinc plate",
          text: "The plate has too many electrons. The two gold leaves of the electroscope are charged as well, so they push each other apart.",
          set: { u: 0 },
        },
        {
          title: "Ultraviolet light",
          text: "The light throws electrons out of the zinc. The plate loses its negative charge, and the leaves fall together. Some more electrons leave, so in the end the plate is slightly positive.",
          equation: "negative → loses its charge",
          set: { u: 1 },
        },
      ],
      legend,
      takeaway: "A negative zinc plate loses its charge in ultraviolet light.",
    },
    {
      id: "neutral",
      label: "Neutral plate",
      steps: [
        {
          title: "No charge",
          text: "The plate is neutral, and the leaves hang down.",
          set: { u: 0 },
        },
        {
          title: "Ultraviolet light",
          text: "The leaves open! Electrons leave the plate, so positive charge remains.",
          equation: "neutral → positive",
          set: { u: 1 },
        },
      ],
      legend,
      takeaway:
        "A neutral zinc plate becomes positive, because it loses electrons.",
    },
    {
      id: "positive",
      label: "Positive plate",
      steps: [
        {
          title: "A positive plate",
          text: "Some electrons are missing already. The leaves stand apart.",
          set: { u: 0 },
        },
        {
          title: "Ultraviolet light",
          text: "Even more electrons leave, and the leaves open wider. If positive particles came out, the leaves would fall. So the emitted particles are negative.",
          equation: "positive → more positive",
          set: { u: 1 },
        },
      ],
      legend,
      takeaway:
        "In all three tests negative particles leave the zinc. Later they were recognised as electrons.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 5.4, 3.4);
    const TOP = 3.02;
    // Electroscope
    kit.box([2, 0.14, 1], kit.material("#5B4A8A"), [0, 0.12, 0]);
    const jar = kit.box(
      [1.7, 1.75, 0.8],
      kit.material("#9CC9F0", { opacity: 0.16 }),
      [0, 1.08, 0],
    );
    jar.userData.lift = 0.8;
    kit.cylinder(0.16, 0.22, kit.material("#B45309"), [0, 2.02, 0]);
    kit.cylinder(0.045, 1.35, kit.metal("#D8A24A"), [0, 2.28, 0]);
    const leaves = [-1, 1].map((side) => {
      const hinge = kit.group([side * 0.03, 1.62, 0]);
      kit.box([0.025, 0.95, 0.3], kit.metal(INK.gold), [0, -0.48, 0], hinge);
      return { hinge, side };
    });
    kit.box([2.4, 0.12, 1.5], kit.metal("#AEBBCB"), [0, TOP - 0.06, 0]);
    kit.label("Zinc plate", [1.75, 2.75, 0.5]);
    kit.label("Electroscope", [-1.65, 0.9, 0.4]);
    kit.label("Gold leaves", [1.55, 0.95, 0.4]);
    // Signs on the plate
    const signs = Array.from({ length: 8 }, (_, i) => {
      const place: V3 = [
        -0.98 + (i % 4) * 0.65,
        TOP - 0.06,
        i < 4 ? 0.76 : 0.42,
      ];
      const plus = kit.ion("+", INK.positive, 0.13);
      const minus = kit.ion("−", INK.negative, 0.13);
      plus.position.set(...place);
      minus.position.set(...place);
      return { plus, minus };
    });
    const from: V3 = [-2.4, 4.2, 0.9];
    const shine = lamp(kit, from, [0, TOP, 0], { spot: 0.5, level: true });
    kit.label("Ultraviolet lamp", [-2.75, 3.4, 0.9]);
    const fire = shots(
      kit,
      Array.from({ length: 12 }, (_, i): Shot => ({
        from,
        hit: [(spread(i, 0) - 0.5) * 1.9, TOP, (spread(i, 2) - 0.5) * 0.9],
      })),
      { size: 0.5 },
    );
    const state = kit.label("", [2.2, 3.45, 0]);
    let q = START[mode];
    let phase = 0;
    return ({ dt, v }) => {
      const on = v.u > 0.5;
      const goal = on ? END[mode] : START[mode];
      q += (goal - q) * Math.min(1, dt * (on ? 0.55 : 6));
      phase += dt * 0.3;
      shine(9.5, v.u);
      fire({
        phase,
        nu: 9.5,
        share: v.u,
        leave: (i, s) => [
          (spread(i, 0) - 0.5) * 1.9 + s * (0.6 + spread(i, 1) * 1.7),
          TOP + s * (0.8 + spread(i, 2) * 0.9),
          (spread(i, 2) - 0.5) * 0.9 + s * 0.7,
        ],
      });
      const size = Math.min(1, Math.abs(q) / 4.5);
      leaves.forEach(({ hinge, side }) => {
        hinge.rotation.z = side * (0.03 + Math.sqrt(size) * 0.68);
      });
      const count = Math.round(Math.abs(q) * 1.7);
      signs.forEach(({ plus, minus }, i) => {
        const shown = [0, 3, 5, 6, 1, 2, 4, 7].indexOf(i) < count;
        plus.visible = shown && q > 0;
        minus.visible = shown && q < 0;
      });
      state(
        Math.abs(q) < 0.35
          ? "Plate: neutral"
          : `Plate: ${q < 0 ? "negative" : "positive"}`,
      );
    };
  },
};

export default function ZincPlate() {
  return <Stage lab={lab} />;
}
