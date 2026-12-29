"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  columns,
  HEAT,
  hotplate,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const EASE = [
  { name: "1° ethanol", value: "443 K", share: 0.92, color: "#94A3B8" },
  { name: "2° propan-2-ol", value: "440 K", share: 0.88, color: "#E98A15" },
  {
    name: "3° 2-methylpropan-2-ol",
    value: "358 K",
    share: 0.38,
    color: "#C0222E",
  },
];
export const lab = processLab({
  title: "Dehydration to an Alkene",
  badge: "7.4 · WATER IS REMOVED",
  view: { position: [0.1, 3.1, 8.8], target: [0, 2.05, 0] },
  readouts: (_, mode) =>
    mode === "ease"
      ? EASE.map(({ name, value }) => [name, value])
      : [
          ["Catalyst", "Conc. H₂SO₄ or H₃PO₄"],
          ["Easiest", "3° > 2° > 1°"],
        ],
  modes: [
    reaction({
      id: "steps",
      label: "Three steps",
      final: 3,
      atoms: {
        M: a("CH₃", [at(-1.9, 0.35)], { color: R, r: 0.42 }),
        C: a("CH", [at(-0.5, 0)], { r: 0.4, charge: "  + " }),
        D: a("CH₂", [at(0.9, 0.35)], { r: 0.42 }),
        H: a(
          "H",
          [at(1.6, 1.15), at(1.6, 1.15), at(1.6, 1.15), at(2.75, 1.4)],
          { r: 0.21, charge: "   +" },
        ),
        O: a(
          "O",
          [at(-0.5, 1.4), at(-0.5, 1.4), at(-2.2, 1.85), at(-2.7, 1.9)],
          { r: 0.34, charge: " +  " },
        ),
        h: a(
          "H",
          [at(-1.05, 1.85), at(-1.05, 1.85), at(-2.75, 1.5), at(-3.25, 1.55)],
          { r: 0.2 },
        ),
        k: a(
          "H",
          [at(2.4, 2), at(0.05, 1.85), at(-1.75, 1.45), at(-2.25, 1.5)],
          { r: 0.2, charge: "+   " },
        ),
      },
      links: [
        ["M", "C", "1"],
        ["C", "D", "1112"],
        ["D", "H", "1110"],
        ["C", "O", "1100"],
        ["O", "h", "1"],
        ["O", "k", "0111", NEW],
      ],
      glow: [["C", "0010"]],
      steps: [
        {
          f: 0,
          title: "An alcohol in hot acid",
          text: "Propan-2-ol is heated with acid. H⁺ comes from the acid.",
          equation: "CH₃–CH(OH)–CH₃ + H⁺",
        },
        {
          f: 1,
          title: "Step 1 · fast",
          text: "Oxygen takes H⁺. The group on carbon is now –OH₂⁺, ready to leave as water.",
        },
        {
          f: 2,
          title: "Step 2 · slow",
          text: "Water leaves and a carbocation is formed. This step decides the speed.",
        },
        {
          f: 3,
          title: "Step 3 · fast",
          text: "The next carbon loses H⁺ and its electrons make the double bond. The acid gets its H⁺ back.",
          equation: "CH₃–CH=CH₂ + H₂O",
        },
      ],
      labels: [["Water", ["O", 0, -0.62], [2, 3], ATOM.water]],
      legend: [L.R, L.C, L.O, L.H, ["#C0222E", "Positive charge"], L.bond],
      takeaway:
        "This is β-elimination. When two alkenes are possible, the more substituted one is the main product (Saytzeff).",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.3);
        kit.label("440 K", [1.9, 0.25, 0.5], { tone: HEAT });
        return () => heat(0.85);
      },
    }),
    reaction({
      id: "ease",
      label: "Temperature needed",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.4, 9], target: [0, 1.8, 0] },
      steps: [
        {
          f: 0,
          title: "Three alcohols compared",
          text: "The bars show the temperature used for each alcohol with its usual acid.",
        },
        {
          f: 1,
          title: "3° needs the least heat",
          text: "A 3° carbocation forms easily, so even 20 % phosphoric acid at 358 K is enough. Ethanol needs conc. H₂SO₄ at 443 K.",
        },
      ],
      legend: [[HEAT, "Temperature of dehydration"]],
      takeaway:
        "Ease of dehydration: 3° > 2° > 1°. Ethanol at only 413 K gives an ether instead.",
      extra(kit) {
        const show = columns(kit, EASE, {
          gap: 2.6,
          height: 2.9,
          radius: 0.46,
        });
        return () => show();
      },
    }),
  ],
});

export default function Dehydration() {
  return <Stage lab={lab} about={ABOUT["dehydration"]} />;
}
