"use client";

import React from "react";
import {
  INK,
  num,
  spread,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  fastest,
  lamp,
  lightLabel,
  photonEnergy,
  shots,
  threshold,
  type Shot,
} from "../../shared/photons";

const METALS = [
  { name: "Caesium", phi: 2.14, x: -2.3, color: "#D9B45B" },
  { name: "Sodium", phi: 2.75, x: 0, color: "#C7D2E0" },
  { name: "Platinum", phi: 5.65, x: 2.3, color: "#8FA3BF" },
];
const lab: Lab = {
  title: "Which Metal Answers?",
  badge: "ν₀ = φ₀/h",
  night: "neon",
  view: { position: [0.8, 4.2, 9.4], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Frequency of the light",
      min: 3,
      max: 16,
      step: 0.1,
      initial: 4.5,
      display: lightLabel,
    },
    {
      id: "i",
      label: "Intensity of the light",
      unit: "%",
      min: 20,
      max: 100,
      step: 20,
      initial: 60,
    },
  ],
  readouts: (v) => [
    ["Energy of one photon", `${num(photonEnergy(v.n), 2)} eV`],
    ...METALS.map(({ name, phi }): [string, string] => [
      `${name}, ν₀ = ${num(threshold(phi), 1)} × 10¹⁴ Hz`,
      fastest(v.n, phi) > 0 ? "emits electrons" : "no emission",
    ]),
  ],
  modes: [
    {
      id: "colour",
      label: "Change the colour",
      steps: [
        {
          title: "Red light",
          text: "The same light falls on three metals. Red light has a low frequency, and no metal answers.",
          set: { n: 4.5, i: 60 },
        },
        {
          title: "Green light",
          text: "Caesium starts to emit electrons. Its threshold frequency is the lowest one.",
          equation: "ν₀ = 5.2 × 10¹⁴ Hz",
          set: { n: 5.8 },
        },
        {
          title: "Violet light",
          text: "Now sodium emits electrons, too. The electrons of caesium have become faster.",
          equation: "ν₀ = 6.6 × 10¹⁴ Hz",
          set: { n: 7.4 },
        },
        {
          title: "Far ultraviolet",
          text: "Platinum needs a very high frequency. Each metal has its own threshold frequency.",
          equation: "ν₀ = 13.6 × 10¹⁴ Hz",
          set: { n: 15 },
        },
      ],
      legend: [
        ["#D9B45B", "Caesium"],
        ["#C7D2E0", "Sodium"],
        ["#8FA3BF", "Platinum"],
        [INK.electron, "Photoelectron"],
      ],
      takeaway: "Below its threshold frequency a metal emits nothing at all.",
    },
    {
      id: "bright",
      label: "Only brighter",
      steps: [
        {
          title: "Weak red light",
          text: "Red light, below every threshold. No electron comes out.",
          set: { n: 4.5, i: 20 },
        },
        {
          title: "Very bright red light",
          text: "Five times as many photons, and still nothing. Every single photon is too weak.",
          equation: "ν < ν₀ → no emission",
          set: { n: 4.5, i: 100 },
        },
        {
          title: "Weak violet light",
          text: "Only a few photons, but each one is strong enough. Caesium and sodium emit electrons at once.",
          equation: "ν > ν₀ → emission",
          set: { n: 7.4, i: 20 },
        },
      ],
      legend: [
        ["#FF4D4D", "Red photon"],
        ["#9A6BFF", "Violet photon"],
        [INK.electron, "Photoelectron"],
      ],
      takeaway:
        "Brightness cannot replace frequency. The frequency decides whether electrons come out.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.6, 3.2);
    const TOP = 1.02;
    const stations = METALS.map(({ name, phi, x, color }) => {
      kit.box([1.75, 0.2, 1.4], kit.metal(color), [x, TOP - 0.1, 0]);
      kit.cylinder(0.1, 0.8, kit.material("#5B4A8A"), [x, 0.42, 0]);
      kit.cylinder(0.5, 0.08, kit.material("#43356E"), [x, 0.05, 0]);
      kit.label(name, [x, 0.5, 0.75]);
      const from: V3 = [x - 0.35, 3.75, 0];
      const word = kit.group([x + 0.6, 2.75, 0.2]);
      return {
        x,
        phi,
        shine: lamp(kit, from, [x - 0.1, TOP, 0], {
          size: 0.3,
          spot: 0.55,
          level: true,
        }),
        fire: shots(
          kit,
          Array.from({ length: 10 }, (_, i): Shot => ({
            from,
            hit: [
              x - 0.1 + (spread(i, 0) - 0.5) * 1,
              TOP,
              (spread(i, 2) - 0.5) * 0.8,
            ],
          })),
          { size: 0.52 },
        ),
        write: kit.label("", [0, 0, 0], { parent: word, tone: "#3EE787" }),
      };
    });
    let phase = 0;
    return ({ dt, v }) => {
      phase += dt * 0.32;
      stations.forEach(({ x, phi, shine, fire, write }, k) => {
        const energy = fastest(v.n, phi);
        shine(v.n, v.i / 100);
        fire({
          phase: wrap(phase + k * 0.21),
          nu: v.n,
          share: v.i / 100,
          split: 0.5,
          leave: (i, s) =>
            energy <= 0
              ? null
              : [
                  x + (spread(i, 0) - 0.5) + s * (0.25 + spread(i, 1) * 0.75),
                  TOP + s * (0.35 + Math.min(2.1, Math.sqrt(energy) * 1.15)),
                  (spread(i, 2) - 0.5) * 0.8 + s * 0.5,
                ],
        });
        write(energy > 0 ? "emits" : "");
      });
    };
  },
};

export default function WhichMetal() {
  return <Stage lab={lab} />;
}
