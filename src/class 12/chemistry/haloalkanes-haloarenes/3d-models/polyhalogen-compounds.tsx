"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  HEAT,
  HUE,
  L,
  lamp,
  NEW,
  processLab,
  reaction,
  TETRA,
} from "../../organic/3d-models/shapes";

const slots = TETRA.map(([x, y, z]) => at(x, y, z));
const USES = [
  ["CH₂Cl₂", "Solvent, paint remover", "Harms the nervous system"],
  ["CHCl₃", "Making Freon-22", "Damages liver and kidneys"],
  ["CCl₄", "Once used in fire extinguishers", "Toxic, harms the ozone layer"],
  ["CHI₃", "Once used as an antiseptic", "Frees iodine, bad smell"],
];

export const lab = processLab({
  title: "Compounds with Several Halogens",
  badge: "10.1–10.4 · USES AND DANGERS",
  view: { position: [0.7, 3.2, 8.2], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) => {
    if (mode === "phosgene")
      return [
        ["Poison formed", "Phosgene, COCl₂"],
        ["How to store CHCl₃", "Full, dark, airtight bottle"],
      ];
    const [formula, use, harm] = USES[Math.round((go / 100) * 3)];
    return [
      ["Compound", formula],
      ["Use", use],
      ["Warning", harm],
    ];
  },
  modes: [
    reaction({
      id: "family",
      label: "The family",
      final: 3,
      atoms: {
        C: a("C", [at(0, 0)], { r: 0.38 }),
        a0: a("Cl", [slots[0], slots[0], slots[0], 0], { r: 0.42 }),
        a1: a("Cl", [slots[1], slots[1], slots[1], 0], { r: 0.42 }),
        h2: a("H", [slots[2], 0, 0, 0], { r: 0.22 }),
        a2: a("Cl", [0, slots[2], slots[2], 0], { r: 0.42 }),
        h3: a("H", [slots[3], slots[3], 0, slots[3]], { r: 0.22 }),
        a3: a("Cl", [0, 0, slots[3], 0], { r: 0.42 }),
        i0: a("I", [0, 0, 0, slots[0]], { r: 0.48 }),
        i1: a("I", [0, 0, 0, slots[1]], { r: 0.48 }),
        i2: a("I", [0, 0, 0, slots[2]], { r: 0.48 }),
      },
      links: ["a0", "a1", "h2", "a2", "h3", "a3", "i0", "i1", "i2"].map(
        (name): ["C", "a0", string] => ["C", name as "a0", "1"],
      ),
      steps: [
        {
          f: 0,
          title: "Dichloromethane",
          text: "Two chlorine atoms. A common solvent and paint remover. Its vapour affects the central nervous system and direct contact burns skin and eyes.",
          equation: "CH₂Cl₂ · methylene chloride",
        },
        {
          f: 1,
          title: "Trichloromethane",
          text: "One more hydrogen is replaced. Chloroform was once an anaesthetic. Today it is mainly used to make the refrigerant Freon-22.",
          equation: "CHCl₃ · chloroform",
        },
        {
          f: 2,
          title: "Tetrachloromethane",
          text: "All four hydrogens are replaced. It damages the liver and, in the upper air, the ozone layer.",
          equation: "CCl₄ · carbon tetrachloride",
        },
        {
          f: 3,
          title: "Triiodomethane",
          text: "Three large iodine atoms crowd the carbon. Iodoform worked as an antiseptic because it slowly frees iodine.",
          equation: "CHI₃ · iodoform",
        },
      ],
      legend: [L.C, L.H, L.Cl, [HUE.I, "Iodine"]],
      takeaway:
        "Useful compounds, but nearly all are toxic. Many uses have been stopped.",
    }),
    reaction({
      id: "phosgene",
      label: "Chloroform in light",
      final: 2,
      view: { position: [0.1, 3.2, 9.2], target: [0, 2.15, 0] },
      atoms: {
        C1: a("C", [at(-2.3, 0), at(-2.1, 0), at(-2.3, 0.25)], { r: 0.36 }),
        A1: a("Cl", [at(-3.4, 0.55), at(-3.25, 0.55), at(-3.3, -0.45)], {
          r: 0.38,
        }),
        B1: a("Cl", [at(-2.3, -1.2), at(-2.3, -1.2), at(-1.3, -0.45)], {
          r: 0.38,
        }),
        D1: a("Cl", [at(-1.35, 0.75), at(-1.25, 1.35), at(-0.5, 1.75)], {
          r: 0.38,
        }),
        H1: a("H", [at(-2.3, 1.05), at(-1.75, 1.05), at(-1.15, 1.75)], {
          r: 0.21,
        }),
        O1: a("O", [at(-0.38, -0.1), at(-1, -0.15), at(-2.3, 1.45)], {
          r: 0.31,
        }),
        O2: a("O", [at(0.38, -0.1), at(1, -0.15), at(2.3, 1.45)], { r: 0.31 }),
        C2: a("C", [at(2.3, 0), at(2.1, 0), at(2.3, 0.25)], { r: 0.36 }),
        A2: a("Cl", [at(3.4, 0.55), at(3.25, 0.55), at(3.3, -0.45)], {
          r: 0.38,
        }),
        B2: a("Cl", [at(2.3, -1.2), at(2.3, -1.2), at(1.3, -0.45)], {
          r: 0.38,
        }),
        D2: a("Cl", [at(1.35, 0.75), at(1.25, 1.35), at(0.5, -1.35)], {
          r: 0.38,
        }),
        H2: a("H", [at(2.3, 1.05), at(1.75, 1.05), at(-0.15, -1.35)], {
          r: 0.21,
        }),
      },
      links: [
        ["C1", "A1", "1"],
        ["C1", "B1", "1"],
        ["C1", "D1", "1.0"],
        ["C1", "H1", "1.0"],
        ["D1", "H1", "0.1", NEW],
        ["O1", "O2", "2.0"],
        ["C1", "O1", "0.2", NEW],
        ["C2", "O2", "0.2", NEW],
        ["C2", "A2", "1"],
        ["C2", "B2", "1"],
        ["C2", "D2", "1.0"],
        ["C2", "H2", "1.0"],
        ["D2", "H2", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Chloroform, air and light",
          text: "Two chloroform molecules and one oxygen molecule from the air. Sunlight falls on the bottle.",
          equation: "2CHCl₃ + O₂",
        },
        {
          f: 1,
          title: "Oxygen splits",
          text: "Light energy starts the oxidation. Each carbon takes one oxygen atom while H and Cl leave together.",
        },
        {
          f: 2,
          title: "Poisonous phosgene",
          text: "Each carbon now has a C=O bond and two chlorines. This is phosgene, a deadly gas.",
          equation: "2CHCl₃ + O₂ → 2COCl₂ + 2HCl",
        },
      ],
      labels: [
        ["Phosgene", at(-2.3, -1.2), [2], "#C0222E"],
        ["Phosgene", at(2.5, -1.2), [2], "#C0222E"],
        ["HCl", at(-0.8, 2.3), [2]],
      ],
      legend: [L.C, L.H, L.Cl, L.O, L.bond],
      takeaway:
        "Keep chloroform in dark, airtight bottles filled to the top, so light and air stay out.",
      extra(kit) {
        const shine = lamp(kit, [3.1, 4.75, -0.9], -0.7);
        kit.label("Sunlight", [3.95, 4.3, -0.9], { tone: HEAT });
        return ({ t }) => shine(t, true);
      },
    }),
  ],
});

export default function PolyhalogenCompounds() {
  return <Stage lab={lab} about={ABOUT["polyhalogen-compounds"]} />;
}
