"use client";

import React from "react";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { SERIES, unpaired } from "../../inorganic/3d-models/orbitals";
import { ABOUT } from "./about";
import { atom, written } from "./atom-shells";

const NAMES = [
  "Scandium",
  "Titanium",
  "Vanadium",
  "Chromium",
  "Manganese",
  "Iron",
  "Cobalt",
  "Nickel",
  "Copper",
  "Zinc",
];
const INNER = "#8FA3B8";
const D = "#2F6FE0";
const S = "#E9A20B";
const pick = (z: number) => Math.min(9, Math.max(0, Math.round(z) - 21));
const text = (z: number) => {
  const { d, s } = SERIES[pick(z)];
  return written("Ar", [
    ["3d", d],
    ["4s", s],
  ]);
};

export const lab: Lab = {
  title: ABOUT["d-block-electron-visualizer"].title,
  badge: "1.1 · (n−1)d¹⁻¹⁰ ns¹⁻²",
  view: { position: [0.2, 3.4, 9.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "z",
      label: "Element",
      min: 21,
      max: 30,
      step: 1,
      initial: 21,
      display: (z) => `${SERIES[pick(z)].x} · ${NAMES[pick(z)]}`,
    },
  ],
  readouts: ({ z }) => {
    const { d, s } = SERIES[pick(z)];
    return [
      ["Atomic number", String(21 + pick(z))],
      ["Configuration", text(z)],
      ["Electrons in the shells", `2, 8, ${8 + d}, ${s}`],
      ["Unpaired d electrons", String(unpaired(d))],
    ];
  },
  modes: [
    {
      id: "series",
      label: "Sc to Zn",
      steps: [
        {
          title: "Scandium: the first d electron",
          text: "The outer 4s level is already full. The new electron goes into the inner 3d level. This is where the d block begins.",
          equation: "Sc: [Ar] 3d¹ 4s²",
          set: { z: 21 },
        },
        {
          title: "Iron: d electrons begin to pair",
          text: "The first five electrons take one box each (Hund’s rule). The sixth one must share a box.",
          equation: "Fe: [Ar] 3d⁶ 4s²",
          set: { z: 26 },
        },
        {
          title: "Chromium: a half-filled level",
          text: "We expect 3d⁴ 4s². But one 4s electron moves to 3d, because five single electrons in five boxes are extra stable.",
          equation: "Cr: [Ar] 3d⁵ 4s¹",
          set: { z: 24 },
        },
        {
          title: "Copper: a full level",
          text: "We expect 3d⁹ 4s². One 4s electron moves again, because a completely filled 3d level is extra stable.",
          equation: "Cu: [Ar] 3d¹⁰ 4s¹",
          set: { z: 29 },
        },
        {
          title: "Zinc: everything is full",
          text: "3d and 4s are both full. No d electron is free for bonds, so zinc behaves differently from the others.",
          equation: "Zn: [Ar] 3d¹⁰ 4s²",
          set: { z: 30 },
        },
      ],
      legend: [
        ["#D9363E", "Protons"],
        [INNER, "Inner electrons (18, argon)"],
        [D, "3d electrons"],
        [S, "4s electrons"],
      ],
      takeaway:
        "Move the slider. In the d block the last electron goes to the (n−1)d level, inside the outer ns level.",
    },
  ],
  build(kit) {
    const draw = atom(kit, {
      levels: [
        { name: "1s", color: INNER, radius: 0.48, most: 2 },
        { name: "2s 2p", color: INNER, radius: 0.82, most: 8 },
        { name: "3s 3p", color: INNER, radius: 1.16, most: 8 },
        { name: "3d", color: D, radius: 1.5, most: 10, row: { y: 2.95, size: 0.6 } },
        { name: "4s", color: S, radius: 1.95, most: 2, row: { y: 1.75, size: 0.6 } },
      ],
    });
    const state = kit.label("", [2.15, 3.6, 0], { tone: "#16A34A" });
    const config = kit.label("", [2.15, 1.05, 0], { tone: "#C0222E" });
    return ({ t, v }) => {
      const z = v.z ?? 21;
      const { x, d, s } = SERIES[pick(z)];
      draw(t, { "3d": d, "4s": s }, `${NAMES[pick(z)]} · ${x} · Z = ${21 + pick(z)}`);
      config(text(z));
      state(d === 5 ? "Half filled: extra stable" : d === 10 ? "Completely filled: extra stable" : "");
    };
  },
};

export default function DBlockElectronVisualizer() {
  return <Stage lab={lab} about={ABOUT["d-block-electron-visualizer"]} />;
}
