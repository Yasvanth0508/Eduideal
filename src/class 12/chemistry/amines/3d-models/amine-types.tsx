"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, L } from "./bits";

const slot = [
  at(-1.25, -0.45, -0.35),
  at(1.25, -0.45, -0.35),
  at(0, -0.85, 1.05),
];
const names = [
  ["Ammonia", "NH₃"],
  ["Primary (1°)", "R–NH₂"],
  ["Secondary (2°)", "R–NH–R"],
  ["Tertiary (3°)", "R₃N"],
];

export const lab = processLab({
  title: "From Ammonia to Amines",
  badge: "1.1–1.3 · 1°, 2° AND 3°",
  view: { position: [0.7, 3.5, 6.8], target: [0, 2.05, 0] },
  readouts: ({ go }) => {
    const [kind, formula] = names[Math.round((go / 100) * 3)];
    return [
      ["Class", kind],
      ["General formula", formula],
    ];
  },
  modes: [
    reaction({
      id: "types",
      label: "Types",
      final: 3,
      atoms: {
        N: { text: "N", r: 0.42, at: [at(0, 0)] },
        H1: { text: "H", r: 0.24, at: [slot[0], 0, 0, 0] },
        H2: { text: "H", r: 0.24, at: [slot[1], slot[1], 0, 0] },
        H3: { text: "H", r: 0.24, at: [slot[2], slot[2], slot[2], 0] },
        M1: { text: "CH₃", r: 0.42, at: [0, slot[0]] },
        M2: { text: "CH₃", r: 0.42, at: [0, 0, slot[1]] },
        M3: { text: "CH₃", r: 0.42, at: [0, 0, 0, slot[2]] },
      },
      links: [
        ["N", "H1", "1"],
        ["N", "H2", "1"],
        ["N", "H3", "1"],
        ["N", "M1", "1"],
        ["N", "M2", "1"],
        ["N", "M3", "1"],
      ],
      pairs: [["N", [0, 1], "1"]],
      steps: [
        {
          f: 0,
          title: "Ammonia, the parent",
          text: "Nitrogen holds three hydrogen atoms and one lone pair. Every amine is made by replacing these hydrogens.",
          equation: "NH₃",
        },
        {
          f: 1,
          title: "One hydrogen replaced",
          text: "One alkyl or aryl group gives a primary amine. Two hydrogens stay on nitrogen.",
          equation: "R–NH₂ · methanamine",
        },
        {
          f: 2,
          title: "Two hydrogens replaced",
          text: "Two groups give a secondary amine. Only one N–H bond is left.",
          equation: "R–NH–R · N-methylmethanamine",
        },
        {
          f: 3,
          title: "All three replaced",
          text: "Three groups give a tertiary amine. No hydrogen remains on nitrogen.",
          equation: "R₃N · N,N-dimethylmethanamine",
        },
        {
          f: 3,
          title: "A pyramid with a lone pair on top",
          text: "Nitrogen is sp³ hybridised. The lone pair pushes the three bonds down, so the angle is less than 109.5°. It is 108° in trimethylamine.",
          view: { position: [0.3, 1.6, 6.6], target: [0, 2.1, 0] },
        },
      ],
      labels: [
        ["Lone pair", at(0.85, 0.75), [0, 4], "#FACC15"],
        ["108°", at(-0.1, -0.35, 1.15), [4]],
      ],
      legend: [L.N, L.H, [ATOM.C, "CH₃ group"], L.pair],
      takeaway:
        "Count the carbon groups on nitrogen: one is 1°, two is 2°, three is 3°.",
    }),
  ],
});

export default function AmineTypes() {
  return <Stage lab={lab} about={ABOUT["amine-types"]} />;
}
