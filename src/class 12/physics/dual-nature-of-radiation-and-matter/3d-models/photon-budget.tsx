"use client";

import React from "react";
import { INK, num, spread, Stage, type Lab, type V3 } from "../../shared/lab";
import {
  fastest,
  lamp,
  lightColor,
  lightLabel,
  metalBlock,
  photonEnergy,
  shots,
  threshold,
  type Shot,
} from "../../shared/photons";

const TALL = 0.55;
const lab: Lab = {
  title: "Where Does the Photon's Energy Go?",
  badge: "hν = φ₀ + Kₘₐₓ",
  night: "neon",
  view: { position: [0.7, 3.4, 9.8], target: [0.1, 2, 0] },
  controls: [
    {
      id: "n",
      label: "Frequency of the light ν",
      min: 3,
      max: 12,
      step: 0.1,
      initial: 9,
      display: lightLabel,
    },
    {
      id: "w",
      label: "Work function φ₀",
      unit: "eV",
      min: 2,
      max: 4.5,
      step: 0.05,
      initial: 2.75,
      modes: ["split"],
    },
  ],
  readouts: (v) => {
    const k = fastest(v.n, v.w);
    return [
      ["Photon hν", `${num(photonEnergy(v.n), 2)} eV`],
      ["Work function φ₀ = hν₀", `${num(v.w, 2)} eV`],
      ["Threshold frequency ν₀", `${num(threshold(v.w), 2)} × 10¹⁴ Hz`],
      ["Maximum kinetic energy", k > 0.005 ? `${num(k, 2)} eV` : "0"],
      [
        "Fastest electrons",
        `${num(Math.sqrt((2 * k * 1.6) / 9.11) * 10, 1)} × 10⁵ m/s`,
      ],
    ];
  },
  modes: [
    {
      id: "split",
      label: "Split the energy",
      steps: [
        {
          title: "One photon, one electron",
          text: "One electron takes the whole energy of one photon. The left tower shows this energy.",
          equation: "E = hν",
          set: { n: 9, w: 2.75 },
        },
        {
          title: "First pay the exit fee",
          text: "The electron needs the work function to leave the metal. This is the red part.",
          equation: "φ₀ = hν₀",
          set: { n: 9 },
        },
        {
          title: "Keep the rest",
          text: "The green part remains. It is the kinetic energy of the fastest electrons.",
          equation: "K_max = h(ν − ν₀)",
          set: { n: 11 },
        },
        {
          title: "Another metal",
          text: "A metal with a larger work function takes a larger fee. The same photon leaves less for the motion.",
          equation: "hν = φ₀ + ½mv²",
          set: { n: 11, w: 4 },
        },
      ],
      legend: [
        ["#D0A6FF", "Energy of the photon"],
        ["#FF6B6B", "Work function"],
        ["#3EE787", "Kinetic energy"],
      ],
      takeaway: "Photon energy = work function + maximum kinetic energy.",
    },
    {
      id: "cases",
      label: "Three cases",
      steps: [
        {
          title: "Case I: too little",
          text: "The energy of the photon is smaller than the fee. The electron cannot leave, and no emission takes place.",
          equation: "ν < ν₀",
          set: { n: 5, w: 2.75 },
        },
        {
          title: "Case II: just enough",
          text: "The photon pays exactly the fee. The electron comes out, but nothing is left for its motion.",
          equation: "ν = ν₀",
          set: { n: 6.636, w: 2.75 },
        },
        {
          title: "Case III: more than enough",
          text: "The photon pays the fee, and the rest becomes kinetic energy. The electron flies away.",
          equation: "ν > ν₀",
          set: { n: 10, w: 2.75 },
        },
      ],
      legend: [
        ["#FF6B6B", "Work function"],
        ["#3EE787", "Kinetic energy"],
        [INK.electron, "Electron"],
      ],
      takeaway:
        "ν < ν₀: no emission. ν = ν₀: emission without speed. ν > ν₀: emission with speed.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.6, 3);
    const TOP = 1.32;
    const block = metalBlock(kit, [-1.75, 0.82, 0], [3.2, 1, 1.5]);
    kit.label("Metal", [-3.1, 0.35, 0.85]);
    const from: V3 = [-3.5, 3.95, 0.6];
    const shine = lamp(kit, from, [-1.9, TOP, 0], { spot: 0.55, level: true });
    const fire = shots(
      kit,
      Array.from({ length: 7 }, (_, i): Shot => ({
        from,
        hit: [
          -1.9 + (spread(i, 0) - 0.5) * 1.2,
          TOP,
          (spread(i, 2) - 0.5) * 0.8,
        ],
      })),
      { size: 0.7, electron: 0.13 },
    );
    // Energy towers
    const BASE = 0.3;
    const skin = kit.material("#D0A6FF");
    const tower = (x: number, material = skin, wide = 0.62) => {
      const box = kit.box([wide, 1, wide], material, [x, BASE, 0]);
      return (low: number, high: number) => {
        const size = Math.max(0.001, high - low) * TALL;
        box.visible = high - low > 0.02;
        box.scale.y = size;
        box.position.y = BASE + low * TALL + size / 2;
      };
    };
    const photon = tower(1.35);
    const fee = tower(2.65, kit.material("#FF6B6B"));
    const rest = tower(2.65, kit.material("#3EE787"));
    const missing = tower(
      2.65,
      kit.material("#FF6B6B", { opacity: 0.25 }),
      0.66,
    );
    kit.box([2.9, 0.08, 1.1], kit.metal("#7A6BB0"), [2, BASE - 0.05, 0]);
    const names = [
      { x: 1.35, tone: "#D0A6FF" },
      { x: 3.4, tone: "#FF6B6B" },
      { x: 3.4, tone: "#3EE787" },
    ].map(({ x, tone }) => {
      const group = kit.group([x, 0, 0.35]);
      return {
        group,
        write: kit.label("", [0, 0, 0], { parent: group, tone }),
      };
    });
    kit.label("Photon", [1.35, 0.02, 0.6]);
    kit.label("Electron", [2.65, 0.02, 0.6]);
    const news = kit.label("", [-0.9, 3.4, 0]);
    let phase = 0;
    return ({ dt, t, v }) => {
      phase += dt * 0.26;
      block.move(t);
      shine(v.n, 0.6);
      const total = photonEnergy(v.n);
      const spare = total - v.w;
      const out = spare > -0.02;
      fire({
        phase,
        nu: v.n,
        split: 0.42,
        leave: (i, s) => {
          if (!out) return null;
          const reach = 0.1 + Math.sqrt(Math.max(0, spare)) * 1.45;
          return [
            -1.9 + (spread(i, 0) - 0.5) * 1.2 + s * reach * 0.62,
            TOP + 0.14 + s * reach,
            (spread(i, 2) - 0.5) * 0.8 + s * 0.4 * reach,
          ];
        },
      });
      skin.color.copy(lightColor(v.n));
      photon(0, total);
      fee(0, Math.min(total, v.w));
      rest(v.w, Math.max(v.w, total));
      missing(Math.min(total, v.w), v.w);
      names[0].group.position.y = BASE + total * TALL + 0.24;
      names[0].write(`hν = ${num(total, 2)} eV`);
      names[1].group.position.y = BASE + (v.w * TALL) / 2;
      names[1].write("φ₀");
      names[2].group.position.y = BASE + (v.w + Math.max(0, spare) / 2) * TALL;
      names[2].write(spare > 0.15 ? "Kₘₐₓ" : "");
      news(
        !out
          ? "No emission"
          : spare < 0.1
            ? "Out, but at rest"
            : "Out with speed",
      );
    };
  },
};

export default function PhotonBudget() {
  return <Stage lab={lab} />;
}
