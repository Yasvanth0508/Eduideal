"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  a,
  at,
  ATOM,
  columns,
  GOLD,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

/** pKa values: stronger acids have smaller numbers. */
const ACIDS = [
  { name: "CH₃COOH", pka: 4.76, color: "#94A3B8" },
  { name: "HCOOH", pka: 3.75, color: "#5B8AC4" },
  { name: "ClCH₂COOH", pka: 2.87, color: HUE.Cl },
  { name: "FCH₂COOH", pka: 2.59, color: "#8CB52E" },
  { name: "CF₃COOH", pka: 0.23, color: "#C0222E" },
];

export const lab = processLab({
  title: "Why Carboxylic Acids Are Acidic",
  badge: "9.4, 10.2, 10.3 · THE CARBOXYLATE ION",
  view: { position: [0.1, 3.1, 8.9], target: [0, 2.1, 0] },
  readouts: (_, mode) =>
    mode === "strength"
      ? ACIDS.map(({ name, pka }) => [name, `pK_a ${pka}`])
      : [],
  modes: [
    reaction({
      id: "ionise",
      label: "Losing H⁺ in water",
      final: 3,
      atoms: {
        R: a("R", [at(-2.7, 0)], { color: R, r: 0.46 }),
        C: a("C", [at(-1.4, 0)], { r: 0.42 }),
        O: a("O", [at(-0.65, 1.1)], { r: 0.38, charge: "  - " }),
        Q: a("O", [at(-0.65, -1.1)], { r: 0.38, charge: " - -" }),
        H: a(
          "H",
          [at(0.3, -1.35), at(1.55, -0.75), at(1.55, -0.75), at(1.55, -0.75)],
          { r: 0.24, color: GOLD },
        ),
        W: a(
          "O",
          [at(2.6, -0.5), at(2.45, -0.45), at(2.45, -0.45), at(2.45, -0.45)],
          { r: 0.38, color: "#1D9BD1", charge: " +++" },
        ),
        w1: a("H", [at(3.15, 0.1), at(2.7, 0.4), at(2.7, 0.4), at(2.7, 0.4)], {
          r: 0.2,
        }),
        w2: a(
          "H",
          [at(3.1, -1.1), at(3.1, -1.05), at(3.1, -1.05), at(3.1, -1.05)],
          { r: 0.2 },
        ),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "2212"],
        ["C", "Q", "1121"],
        ["Q", "H", "1000"],
        ["W", "H", "0111", NEW],
        ["W", "w1", "1"],
        ["W", "w2", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "An acid molecule and water",
          text: "The C=O group pulls electrons away from the O–H bond, so the gold hydrogen is loosely held.",
          equation: "R–COOH + H₂O",
        },
        {
          f: 1,
          title: "Water takes H⁺",
          text: "A hydronium ion forms. The acid is left as a carboxylate ion with a negative charge.",
          equation: "R–COO⁻ + H₃O⁺",
        },
        {
          f: 2,
          title: "The charge moves",
          text: "The double bond shifts and the charge goes to the other oxygen.",
        },
        {
          f: 3,
          title: "Two equal forms",
          text: "Both forms have the charge on an oxygen atom. This sharing makes the ion very stable.",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        [GOLD, "Hydrogen that leaves as H⁺"],
        ["#1D9BD1", "Water"],
        ["#1D4ED8", "Negative charge"],
      ],
      takeaway:
        "In phenoxide the charge is partly on carbon, which is less suitable. So carboxylic acids are stronger than phenols.",
      labels: [["H₃O⁺", at(2.6, -1.55), [1, 2, 3], "#1D9BD1"]],
    }),
    reaction({
      id: "resonance",
      label: "Two equal C–O bonds",
      final: 1,
      atoms: {
        A: a("H", [at(-3.4, -0.25)], { r: 0.24 }),
        C: a("C", [at(-2.35, 0)], { r: 0.4 }),
        O: a("O", [at(-1.55, 0.95)], { r: 0.36 }),
        Q: a("O", [at(-1.35, -1.2)], { r: 0.36 }),
        H: a("H", [at(-0.55, -1.35), 0], { r: 0.22, color: GOLD }),
        B: a("H", [at(1.05, 0)], { r: 0.24 }),
        D: a("C", [at(2.05, 0)], { r: 0.4 }),
        P: a("O", [at(2.78, 1.05)], { r: 0.36 }),
        S: a("O", [at(2.78, -1.05)], { r: 0.36 }),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "2"],
        ["C", "Q", "1"],
        ["Q", "H", "1"],
        ["B", "D", "1"],
        ["D", "P", "1", GOLD],
        ["D", "S", "1", GOLD],
      ],
      steps: [
        {
          f: 0,
          title: "Acid: two different bonds",
          text: "On the left, C=O is short and C–O is longer. On the right, the ion has two bonds of the same length.",
          equation: "HCOOH: 120 pm and 134 pm. HCOO⁻: both 127 pm",
        },
        {
          f: 1,
          title: "The charge is spread out",
          text: "In the ion, one and a half bonds join carbon to each oxygen. Each oxygen carries half of the charge.",
        },
      ],
      still: true,
      legend: [L.C, L.O, L.H, [GOLD, "Bond between single and double"]],
      takeaway:
        "Resonance also makes the carbon of –COOH less positive than in aldehydes and ketones.",
      labels: [
        ["120 pm", at(-2.6, 0.95), [0, 1], ATOM.O],
        ["134 pm", at(-2.65, -0.95), [0, 1], ATOM.O],
        ["127 pm", at(1.65, 0.95), [0, 1], GOLD],
        ["127 pm", at(1.65, -0.95), [0, 1], GOLD],
        ["½−", ["P", 0.55, 0.15], [1], "#1D4ED8"],
        ["½−", ["S", 0.55, -0.15], [1], "#1D4ED8"],
        ["Methanoic acid", at(-2, -1.85), [0, 1]],
        ["Methanoate ion", at(2.2, -1.85), [0, 1]],
      ],
    }),
    reaction({
      id: "strength",
      label: "Effect of groups",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.6, 9.9], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "Compare five acids",
          text: "The bars show pKₐ. A short bar means a strong acid.",
          equation: "CH₃COOH < HCOOH < ClCH₂COOH < FCH₂COOH < CF₃COOH",
        },
        {
          f: 1,
          title: "Pulling groups help, pushing groups do not",
          text: "F and Cl pull electrons and spread the negative charge, so H⁺ leaves easily. CH₃ pushes electrons and makes the acid weaker.",
        },
      ],
      legend: ACIDS.map(({ name, color }) => [color, name]),
      takeaway:
        "Electron-withdrawing groups increase acidity. More of them, or closer to –COOH, have a larger effect.",
      extra(kit) {
        const show = columns(
          kit,
          ACIDS.map(({ name, pka, color }) => ({
            name,
            color,
            value: `${pka}`,
            share: Math.max(0.04, pka / 5),
          })),
          { gap: 1.6, height: 2.9, radius: 0.38 },
        );
        return ({ t }) => show(smooth(t, 0, 1.4));
      },
    }),
    reaction({
      id: "bicarbonate",
      label: "NaHCO₃ test",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Add sodium hydrogencarbonate",
          text: "The left beaker holds ethanoic acid and the right one phenol in water.",
        },
        {
          f: 1,
          title: "Only the carboxylic acid fizzes",
          text: "Bubbles of carbon dioxide rush out. Phenol is too weak an acid to do this.",
          equation: "RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂↑",
        },
      ],
      legend: [
        ["#CFE3F5", "Solution"],
        ["#FFFFFF", "CO₂ bubbles"],
        ["#F8FAFC", "NaHCO₃"],
      ],
      takeaway:
        "Brisk fizzing with NaHCO₃ is the test for –COOH. It separates acids from phenols.",
      extra(kit) {
        kit.beaker([-1.9, 0, 0], 1.25, 2.4, "#BFE0F5", 1.55);
        kit.beaker([1.9, 0, 0], 1.25, 2.4, "#F2DCC4", 1.55);
        kit.label("Ethanoic acid", [-1.9, 0.1, 1.7], { tone: "#5B8AC4" });
        kit.label("Phenol", [1.9, 0.1, 1.7], { tone: "#C98A4B" });
        const powder = [-1.9, 1.9].flatMap((x) =>
          Array.from({ length: 14 }, (_, i) => ({
            grain: kit.box([0.11, 0.11, 0.11], kit.material("#F8FAFC"), [
              x,
              3,
              0,
            ]),
            x,
            i,
          })),
        );
        const fizz = kit.bubbles(70, "#ffffff", 0.14);
        return ({ t }, u) => {
          powder.forEach(({ grain, x, i }) => {
            const fall = smooth(u, 0.05 + (i % 5) * 0.05, 0.6 + (i % 5) * 0.05);
            grain.position.set(
              x + Math.cos(i * 2.4) * 0.12 * (i % 5),
              3.7 - fall * 3.45 + (i % 3) * 0.1,
              Math.sin(i * 2.4) * 0.12 * (i % 5),
            );
            grain.rotation.y = i;
            grain.visible = x > 0 || u < 0.97;
          });
          fizz(t, [-1.9, 0.15, 0], 2.1, [1.9, 0.4, 1.6], u > 0.55, 0.6);
        };
      },
    }),
  ],
});

export default function CarboxylAcidity() {
  return <Stage lab={lab} about={ABOUT["acid-strength"]} />;
}
