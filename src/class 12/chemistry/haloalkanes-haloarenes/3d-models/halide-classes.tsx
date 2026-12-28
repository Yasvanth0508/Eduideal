"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  GOLD,
  hexagon,
  kekule,
  L,
  parts,
  mixed,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const near = hexagon(at(-1.1, 0), 0.8);
const joined = hexagon(at(0.2, 0), 0.8);
const X = at(2.3, 0);
const C = at(1, 0);
const ring = parts(kekule("r", [near, near, near, near, joined], ["A"]));
for (const atom of Object.values(ring.atoms))
  atom.at = [0, 0, atom.at[2], 0, atom.at[4]];

const kinds = [
  ["Alkyl halide", "sp³"],
  ["Allylic halide", "sp³"],
  ["Benzylic halide", "sp³"],
  ["Vinylic halide", "sp²"],
  ["Aryl halide", "sp²"],
];

export const lab = processLab({
  title: "Where Does the Halogen Sit?",
  badge: "1.1–1.3 · CLASSIFICATION",
  view: { position: [0.3, 2.9, 7.2], target: [0.2, 2.15, 0] },
  readouts: ({ go }, mode) => {
    if (mode === "dihalide")
      return [["Type", go < 50 ? "Geminal (gem-)" : "Vicinal (vic-)"]];
    const [kind, carbon] = kinds[Math.round(go / 25)];
    return [
      ["Class", kind],
      ["Carbon holding the halogen", carbon],
    ];
  },
  modes: [
    mixed({
      id: "carbon",
      label: "The carbon that holds X",
      final: 4,
      atoms: {
        ...ring.atoms,
        X: a("Cl", [X], { r: 0.42 }),
        A: a("CH₂", [C, C, C, 0, 0], { r: 0.4 }),
        V: a("CH", [0, 0, 0, C, 0], { r: 0.38 }),
        M: a("CH₃", [at(-0.4, 0.45), 0], { r: 0.4 }),
        P: a("CH", [0, at(-0.4, 0.45), 0], { r: 0.38 }),
        Q: a("CH₂", [0, at(-1.8, -0.05), 0], { r: 0.4 }),
        W: a("CH₂", [0, 0, 0, at(-0.4, 0.45), 0], { r: 0.4 }),
      },
      links: [
        ...ring.links,
        ["A", "X", "11100"],
        ["V", "X", "00010"],
        ["r0", "X", "00001"],
        ["M", "A", "10000"],
        ["P", "A", "01000"],
        ["P", "Q", "02000"],
        ["r0", "A", "00100"],
        ["W", "V", "00020"],
      ],
      glow: [
        ["A", "11100"],
        ["V", "00010"],
        ["r0", "00001"],
      ],
      steps: [
        {
          f: 0,
          title: "Alkyl halide",
          text: "Look at the gold carbon. It has only single bonds, so it is sp³. Chlorine is on an ordinary carbon chain.",
          equation: "CH₃–CH₂–Cl",
        },
        {
          f: 1,
          title: "Allylic halide",
          text: "The gold carbon is still sp³, but the next carbon belongs to a C=C double bond.",
          equation: "CH₂=CH–CH₂–Cl",
        },
        {
          f: 2,
          title: "Benzylic halide",
          text: "The sp³ carbon is attached to a benzene ring. Chlorine is one step away from the ring.",
          equation: "C₆H₅–CH₂–Cl",
        },
        {
          f: 3,
          title: "Vinylic halide",
          text: "Now chlorine sits on a carbon of the double bond itself. This carbon is sp².",
          equation: "CH₂=CH–Cl",
        },
        {
          f: 4,
          title: "Aryl halide",
          text: "Chlorine is bonded straight to the ring carbon. This is a haloarene.",
          equation: "C₆H₅–Cl",
        },
      ],
      labels: [
        ["sp³", ["A", 0, 0.72], [0, 1, 2], GOLD],
        ["sp²", ["V", 0, 0.72], [3], GOLD],
        ["sp²", ["r0", 0.05, 0.6], [4], GOLD],
      ],
      legend: [L.C, L.Cl, [GOLD, "Carbon holding the halogen"]],
      takeaway:
        "Name the class from the carbon that holds the halogen, not from the rest of the molecule.",
    }),
    reaction({
      id: "dihalide",
      label: "Gem or vic",
      final: 1,
      atoms: {
        C1: a("C", [at(-0.8, 0)], { r: 0.38 }),
        C2: a("C", [at(0.8, 0)], { r: 0.38 }),
        Ha: a("H", [at(-1.35, 0.95)]),
        Hb: a("H", [at(-2, -0.2)]),
        Hc: a("H", [at(-1.35, -1.05), at(1.35, -1.05)]),
        Hd: a("H", [at(1.95, 0)]),
        Xa: a("Cl", [at(1.4, 1.15)], { r: 0.4 }),
        Xb: a("Cl", [at(1.4, -1.15), at(-1.4, -1.15)], { r: 0.4 }),
      },
      links: [
        ["C1", "C2", "1"],
        ["C1", "Ha", "1"],
        ["C1", "Hb", "1"],
        ["C1", "Hc", "10"],
        ["C2", "Hc", "01"],
        ["C2", "Hd", "1"],
        ["C2", "Xa", "1"],
        ["C2", "Xb", "10"],
        ["C1", "Xb", "01"],
      ],
      steps: [
        {
          f: 0,
          title: "Both on the same carbon",
          text: "Two chlorine atoms share one carbon. This is a gem-dihalide, also called an alkylidene halide.",
          equation: "CH₃–CHCl₂ · ethylidene chloride",
        },
        {
          f: 1,
          title: "On neighbouring carbons",
          text: "One chlorine has changed places with a hydrogen. Now they are on adjacent carbons: a vic-dihalide.",
          equation: "ClCH₂–CH₂Cl · ethylene chloride",
        },
      ],
      legend: [L.C, L.H, L.Cl],
      takeaway:
        "Gem means the same carbon, vic means the next carbon. The formula C₂H₄Cl₂ is the same for both.",
    }),
  ],
});

export default function HalideClasses() {
  return <Stage lab={lab} about={ABOUT["halide-classes"]} />;
}
