"use client";

import React from "react";
import {
  clamp,
  column,
  INK,
  noise,
  num,
  scientific,
  Stage,
  vector,
  winding,
  type Lab,
} from "../../shared/lab";

const MU = 4e-7 * Math.PI;
const CORES = [
  { name: "Vacuum", chi: 0, color: "#F1F5F9", text: "0" },
  { name: "Aluminium", chi: 2.1e-5, color: "#CBD5E1", text: "+2.1 × 10⁻⁵" },
  { name: "Copper", chi: -9.6e-6, color: "#C8713A", text: "−9.6 × 10⁻⁶" },
  { name: "Iron", chi: 399, color: "#64748B", text: "+399 (example)" },
];
const pick = (value: number) => CORES[clamp(Math.round(value), 0, 3)];
const lab: Lab = {
  title: "H from the Coil, I from the Core",
  badge: "B = μ₀ (H + I)",
  view: { position: [0.7, 3.2, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Current in the coil",
      unit: "A",
      min: 0,
      max: 2,
      step: 0.1,
      initial: 1,
    },
    {
      id: "c",
      label: "Core",
      min: 0,
      max: 3,
      step: 1,
      initial: 0,
      display: (value) => pick(value).name,
    },
  ],
  readouts: (v) => {
    const { chi, text } = pick(v.c);
    const h = 1000 * v.i;
    return [
      ["Magnetising intensity H = nI", `${num(h, 0)} A/m`],
      ["Susceptibility χ", text],
      [
        "Magnetisation I = χH",
        Math.abs(chi) < 1e-9
          ? "0"
          : `${chi < 0 ? "−" : ""}${scientific(Math.max(1e-9, Math.abs(chi) * h))} A/m`,
      ],
      ["Field B = μ₀(H + I)", `${num(MU * (h + chi * h) * 1000, 3)} mT`],
      [
        "Relative permeability μ_r = 1 + χ",
        chi === 0 ? "1" : chi > 1 ? "400" : chi > 0 ? "1.000021" : "0.999990",
      ],
    ];
  },
  modes: [
    {
      id: "core",
      label: "Change the core",
      steps: [
        {
          title: "An empty coil",
          text: "The current alone sets up the magnetising intensity H. It depends only on the turns per metre and the current.",
          equation: "H = nI, B₀ = μ₀H",
          set: { i: 1, c: 0 },
        },
        {
          title: "Aluminium core",
          text: "Its atomic magnets line up only a little. The magnetisation I is tiny and points along H.",
          equation: "I = χH, χ small and positive",
          set: { c: 1 },
        },
        {
          title: "Copper core",
          text: "Copper is weakly magnetised against H, so the field becomes a tiny bit smaller.",
          equation: "χ small and negative",
          set: { c: 2 },
        },
        {
          title: "Iron core",
          text: "Now nearly all the atomic magnets join in. The core adds hundreds of times more than the coil.",
          equation: "B = μ₀(H + I) = μ₀μ_r H",
          set: { c: 3 },
        },
        {
          title: "Double the current",
          text: "H stayed the same for all four cores. Now H is twice as large, and I follows it until the iron is saturated. H belongs to the coil, I to the material.",
          set: { i: 2 },
        },
      ],
      legend: [
        [INK.copper, "Coil"],
        [INK.gold, "H from the current"],
        [INK.heat, "I from the material"],
        [INK.magnetic, "Total field B"],
      ],
      takeaway:
        "H is the cause, I is the answer of the material and B is the total result.",
    },
  ],
  build(kit) {
    kit.shadow(-0.9, 0, 6.6, 2.8);
    const stage = kit.group([-0.9, 2.45, 0]);
    kit.mesh(
      winding(0.95, 4.4, 13, 0.055),
      kit.metal(INK.copper),
      [0, 0, 0],
      stage,
    );
    const paint = kit.material("#F1F5F9", { opacity: 0.4 });
    const core = kit.cylinder(0.78, 5, paint, [0, 0, 0], stage);
    core.rotation.z = Math.PI / 2;
    const atoms = Array.from({ length: 24 }, (_, i) => ({
      x: -2.1 + (i % 8) * 0.6,
      y: -0.42 + Math.floor(i / 8) * 0.42,
      start: noise(i, 3) * Math.PI * 2 - Math.PI,
      draw: vector(kit, "#475569", 0.03, stage),
    }));
    const outer = [-2.9, 2.9].map(() => vector(kit, INK.magnetic, 0.08, stage));
    const name = kit.label("", [-0.9, 3.85, 0]);
    const bars = [
      { x: 2.55, tone: INK.gold, text: "H" },
      { x: 3.15, tone: INK.heat, text: "I" },
      { x: 3.75, tone: INK.magnetic, text: "B/μ₀" },
    ].map(({ x, tone, text }) => {
      kit.text(text, 0.62, tone, [x, 0.4, 0.4]);
      return column(kit, [x, 0.7, 0], 2.7, tone, 0.18);
    });
    return ({ t, v }) => {
      const { chi, color, name: title } = pick(v.c);
      paint.color.set(color);
      paint.opacity = chi === 0 ? 0.14 : 0.42;
      name(title);
      const on = v.i > 0.05;
      const iron = chi > 1;
      // Drawn order of the atomic magnets. Real para- and diamagnetism is far weaker.
      const order = !on ? 0 : iron ? 0.97 : chi > 0 ? 0.35 : 0;
      atoms.forEach(({ x, y, start, draw }, i) => {
        const angle =
          start * (1 - order) +
          Math.sin(t * 2.6 + i * 1.7) * (iron ? 0.05 : 0.3);
        const size = chi < 0 ? 0.13 * Math.min(1, v.i) : 0.21;
        const a = chi < 0 ? Math.PI : angle;
        draw(
          [x - Math.cos(a) * size, y - Math.sin(a) * size, 0.6],
          [x + Math.cos(a) * size, y + Math.sin(a) * size, 0.6],
          chi !== 0 && (chi > 0 || on),
        );
      });
      const h = v.i / 2;
      // The columns use a compressed scale, so H stays visible beside iron.
      const squeeze = (value: number) =>
        Math.min(1, Math.log10(1 + value * 2.2) / Math.log10(1 + 400 * 2.2));
      bars[0](squeeze(h));
      bars[1](iron ? squeeze(h * 399) : chi > 0 && on ? 0.012 : 0);
      bars[2](squeeze(h * (iron ? 400 : 1)));
      const b = on ? 0.45 + squeeze(h * (iron ? 400 : 1)) * 0.25 : 0;
      outer.forEach((draw, k) => {
        const x = k ? 2.6 : -2.6 - b;
        draw([x, 0, 0], [x + b, 0, 0], on);
      });
    };
  },
};

export default function CoreInACoil() {
  return <Stage lab={lab} />;
}
