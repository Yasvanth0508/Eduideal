"use client";

import React from "react";
import { Stage, type Lab, type Mode } from "../../electrochemistry/3d-models/stage";
import { ABOUT } from "./about";
import { ACTINOIDS, atom, LANTHANOIDS, written, type Element } from "./atom-shells";

const F = "#7C3AED";
const D = "#2F6FE0";
const S = "#E9A20B";
const SETS = {
  lan: { list: LANTHANOIDS, first: 58, core: "Xe", names: ["4f", "5d", "6s"] },
  act: { list: ACTINOIDS, first: 90, core: "Rn", names: ["5f", "6d", "7s"] },
} as const;
type Key = keyof typeof SETS;
const pick = (key: Key, value: number): Element =>
  SETS[key].list[Math.min(13, Math.max(0, Math.round(value) - SETS[key].first))];
const text = (key: Key, { f = 0, d, s }: Element) => {
  const [a, b, c] = SETS[key].names;
  return written(SETS[key].core, [
    [a, f],
    [b, d],
    [c, s],
  ]);
};
const control = (key: Key, label: string) => ({
  id: key,
  label,
  min: SETS[key].first,
  max: SETS[key].first + 13,
  step: 1,
  initial: SETS[key].first,
  display: (value: number) => {
    const { x, name } = pick(key, value);
    return `${x} · ${name}`;
  },
  modes: [key],
});
const legend = (key: Key): Mode["legend"] => {
  const [a, b, c] = SETS[key].names;
  return [
    ["#9DB4CC", key === "lan" ? "Inner electrons (54, xenon)" : "Inner electrons (86, radon)"],
    [F, `${a} electrons`],
    [D, `${b} electrons`],
    [S, `${c} electrons`],
  ];
};

export const lab: Lab = {
  title: ABOUT["f-block-electron-visualizer"].title,
  badge: "1.4 · (n−2)f¹⁻¹⁴ (n−1)d⁰⁻¹ ns²",
  view: { position: [0.2, 3.4, 9.8], target: [0.1, 1.95, 0] },
  controls: [control("lan", "Lanthanoid"), control("act", "Actinoid")],
  readouts: (v, mode) => {
    const key = (mode in SETS ? mode : "lan") as Key;
    const element = pick(key, v[key]);
    const f = element.f ?? 0;
    return [
      ["Atomic number", String(element.z)],
      ["Configuration", text(key, element)],
      [`Unpaired ${SETS[key].names[0]} electrons`, String(f > 7 ? 14 - f : f)],
    ];
  },
  modes: [
    {
      id: "lan",
      label: "Lanthanoids (4f)",
      steps: [
        {
          title: "Cerium: the 4f level begins",
          text: "The new electron goes deep inside the atom, into the 4f level. The outer 6s electrons stay the same.",
          equation: "Ce: [Xe] 4f¹ 5d¹ 6s²",
          set: { lan: 58 },
        },
        {
          title: "Gadolinium: seven boxes, seven electrons",
          text: "The seven 4f orbitals hold one electron each. This half-filled level is extra stable, so the next electron goes to 5d.",
          equation: "Gd: [Xe] 4f⁷ 5d¹ 6s²",
          set: { lan: 64 },
        },
        {
          title: "Ytterbium and lutetium: 4f is full",
          text: "Fourteen electrons fill the 4f level. All lanthanoids have the same outside, so they behave almost in the same way.",
          equation: "Lu: [Xe] 4f¹⁴ 5d¹ 6s²",
          set: { lan: 71 },
        },
      ],
      legend: legend("lan"),
      takeaway:
        "The 4f electrons lie inside the atom and hardly take part in bonds. That is why the lanthanoids are so similar.",
    },
    {
      id: "act",
      label: "Actinoids (5f)",
      steps: [
        {
          title: "Thorium: no 5f electron yet",
          text: "Its two extra electrons are in 6d. The levels 5f, 6d and 7s have nearly the same energy.",
          equation: "Th: [Rn] 6d² 7s²",
          set: { act: 90 },
        },
        {
          title: "Uranium: 5f fills up",
          text: "Three electrons are in 5f and one is in 6d. All of them can take part in bonds, so uranium goes up to +6.",
          equation: "U: [Rn] 5f³ 6d¹ 7s²",
          set: { act: 92 },
        },
        {
          title: "Curium: half filled",
          text: "Seven electrons sit in seven 5f boxes. The next one is in 6d, like in gadolinium.",
          equation: "Cm: [Rn] 5f⁷ 6d¹ 7s²",
          set: { act: 96 },
        },
        {
          title: "Lawrencium: 5f is full",
          text: "The last actinoid has a complete 5f level. It is made only in accelerators and lives for minutes.",
          equation: "Lr: [Rn] 5f¹⁴ 6d¹ 7s²",
          set: { act: 103 },
        },
      ],
      legend: legend("act"),
      takeaway:
        "5f electrons reach further out than 4f electrons. So actinoids show more oxidation states than lanthanoids.",
    },
  ],
  build(kit, mode) {
    const key = (mode in SETS ? mode : "lan") as Key;
    const [a, b, c] = SETS[key].names;
    const draw = atom(kit, {
      core: [1.3, key === "lan" ? "Inner electrons: 54" : "Inner electrons: 86"],
      side: 2.3,
      levels: [
        { name: a, color: F, radius: key === "lan" ? 0.95 : 1.2, most: 14, row: { y: 3.05, size: 0.46 } },
        { name: b, color: D, radius: 1.58, most: 10, row: { y: 2.25, size: 0.46 } },
        { name: c, color: S, radius: 2, most: 2, row: { y: 1.45, size: 0.46 } },
      ],
    });
    const state = kit.label("", [2.3, 3.62, 0], { tone: "#16A34A" });
    const config = kit.label("", [2.3, 0.85, 0], { tone: "#C0222E" });
    return ({ t, v }) => {
      const element = pick(key, v[key] ?? SETS[key].first);
      const f = element.f ?? 0;
      draw(t, { [a]: f, [b]: element.d, [c]: element.s }, `${element.name} · ${element.x} · Z = ${element.z}`);
      config(text(key, element));
      state(f === 7 ? "Half filled: extra stable" : f === 14 ? "Completely filled: extra stable" : "");
    };
  },
};

export default function FBlockElectronVisualizer() {
  return <Stage lab={lab} about={ABOUT["f-block-electron-visualizer"]} />;
}
