"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  DOT,
  HEAT,
  HUE,
  L,
  lamp,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "How Freons Destroy Ozone",
  badge: "10.4–10.5 · A CHAIN REACTION",
  view: { position: [0.1, 3.1, 9.2], target: [0, 2.2, 0] },
  readouts: ({ go }) => [
    ["Ozone molecules left", go < 50 ? "1" : "0"],
    [
      "Chlorine radical",
      go < 13 ? "Not free yet" : go > 38 && go < 63 ? "Held as ClO•" : "Free",
    ],
  ],
  modes: [
    reaction({
      id: "chain",
      label: "The chain",
      final: 3,
      atoms: {
        C: a("C", [at(-2.7, 0.6), at(-3.1, 1.2)], { r: 0.34 }),
        Fa: a("F", [at(-3.65, 1), at(-3.9, 1.75)], { r: 0.27 }),
        Fb: a("F", [at(-2.6, 1.65), at(-2.75, 2.1)], { r: 0.27 }),
        Xb: a("Cl", [at(-2.9, -0.55), at(-3.35, 0.05)], { r: 0.37 }),
        X: a(
          "Cl",
          [at(-1.55, 0.3), at(-0.9, 0.1), at(0.25, 0.1), at(-0.9, -0.2)],
          { r: 0.4 },
        ),
        e: a("", [0, at(-0.9, 0.68), at(1.95, 0.42), at(-0.9, 0.38)], {
          color: DOT,
          r: 0.1,
        }),
        O1: a(
          "O",
          [at(1.1, 0.15), at(1.1, 0.15), at(1.45, 0.1), at(2.45, -0.85)],
          { r: 0.32 },
        ),
        O2: a(
          "O",
          [at(1.95, 0.7), at(1.95, 0.7), at(2.2, 1.55), at(2.2, 1.55)],
          { r: 0.32 },
        ),
        O3: a(
          "O",
          [at(2.8, 0.15), at(2.8, 0.15), at(3.05, 1.55), at(3.05, 1.55)],
          { r: 0.32 },
        ),
        O4: a("O", [0, 0, at(3, -0.9), at(3.3, -0.85)], { r: 0.32 }),
      },
      links: [
        ["C", "Fa", "1"],
        ["C", "Fb", "1"],
        ["C", "Xb", "1"],
        ["C", "X", "1000"],
        ["O1", "O2", "1100"],
        ["O2", "O3", "2222"],
        ["X", "O1", "0010", NEW],
        ["O1", "O4", "0002", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A stable gas drifts up",
          text: "Freon-12 is so unreactive that it survives until it reaches the stratosphere. There it meets strong ultraviolet light and ozone.",
          equation: "CF₂Cl₂ and O₃",
        },
        {
          f: 1,
          title: "UV light breaks a C–Cl bond",
          text: "A chlorine radical is set free. The pink dot is its unpaired electron.",
          equation: "CF₂Cl₂ → CF₂Cl• + Cl•",
        },
        {
          f: 2,
          title: "Chlorine attacks ozone",
          text: "Cl• pulls one oxygen atom out of O₃. An ordinary O₂ molecule is left.",
          equation: "Cl• + O₃ → ClO• + O₂",
        },
        {
          f: 3,
          title: "Chlorine comes back",
          text: "ClO• meets a free oxygen atom. O₂ forms and Cl• is free again, ready for the next ozone molecule. One chlorine can destroy thousands.",
          equation: "ClO• + O → Cl• + O₂",
        },
      ],
      labels: [
        ["Freon-12", at(-2.7, -1.25), [0], HUE.F],
        ["Ozone, O₃", at(1.95, -0.6), [0, 1], ATOM.O],
        ["O₂", at(2.6, 2.1), [2, 3], ATOM.O],
        ["O₂", at(2.9, -1.4), [3], ATOM.O],
        ["ClO•", at(0.85, -0.6), [2]],
        ["Cl• again", ["X", 0, -0.65], [3], "#C0222E"],
      ],
      legend: [
        [HUE.F, "Fluorine"],
        L.C,
        L.Cl,
        L.O,
        [DOT, "Unpaired electron"],
        L.bond,
      ],
      takeaway:
        "Chlorine is not used up. It is a catalyst for the loss of ozone, which is why CFCs are banned.",
      extra(kit) {
        const shine = lamp(kit, [-0.4, 4.95, -0.9], -0.72);
        kit.label("UV light", [0.55, 4.6, -0.9], { tone: HEAT });
        return ({ t, step }) => shine(t, step < 2);
      },
    }),
  ],
});

export default function OzoneDepletion() {
  return <Stage lab={lab} about={ABOUT["ozone-depletion"]} />;
}
