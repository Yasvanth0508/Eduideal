"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  GOLD,
  hotplate,
  HUE,
  L,
  METAL,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const CARBON = "#7A5FB5";
export const lab = processLab({
  title: "Decarboxylation and HVZ Reaction",
  badge: "10.5 · LOSING CO₂, GAINING A HALOGEN",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "decarboxylation",
      label: "Decarboxylation",
      final: 2,
      atoms: {
        R: a("R", [at(-2.3, 0), at(-2.3, 0), at(-2.5, 0)], {
          color: R,
          r: 0.5,
        }),
        C: a("C", [at(-0.95, 0), at(-0.65, 0), at(1.4, 0)], {
          r: 0.42,
          color: CARBON,
        }),
        O: a("O", [at(-0.25, 1.1), at(0.05, 1.1), at(1.4, 1.3)], { r: 0.36 }),
        Q: a("O", [at(-0.25, -1.1), at(0.05, -1.1), at(0.3, -0.8)], {
          r: 0.36,
          charge: "---",
        }),
        Na: a("Na⁺", [at(0.75, -1.5), at(0.9, -1.55), at(-0.55, -1.35)], {
          color: HUE.K,
          r: 0.38,
        }),
        P: a("O", [at(2, 0.35), at(0.95, 0.1), at(2.5, -0.8)], {
          r: 0.36,
          color: "#1D9BD1",
          charge: "- -",
        }),
        H: a("H", [at(2.65, 0.75), at(1.35, 0.65), at(-1.5, 0.35)], {
          r: 0.24,
          color: GOLD,
        }),
        Nb: a("Na⁺", [at(2.9, -0.35), at(2.2, -0.35), at(3.3, -1.2)], {
          color: HUE.K,
          r: 0.38,
        }),
      },
      links: [
        ["R", "C", "1.0"],
        ["C", "O", "222"],
        ["C", "Q", "111"],
        ["P", "H", "110"],
        ["C", "P", "0.1", NEW],
        ["R", "H", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Sodium salt and soda lime",
          text: "Soda lime is a mixture of NaOH and CaO. The carbon of the –COO⁻ group is shown in purple.",
          equation: "R–COONa + NaOH",
        },
        {
          f: 1,
          title: "Heat breaks the C–C bond",
          text: "The oxygen of NaOH bonds to the purple carbon, and R starts to leave.",
        },
        {
          f: 2,
          title: "One carbon fewer",
          text: "R takes the gold hydrogen and becomes an alkane. The purple carbon stays behind in sodium carbonate.",
          equation: "R–COONa + NaOH → R–H + Na₂CO₃",
        },
      ],
      legend: [
        L.R,
        [CARBON, "Carbon that is removed"],
        L.O,
        ["#1D9BD1", "Oxygen of NaOH"],
        [GOLD, "Hydrogen of NaOH"],
        [HUE.K, "Sodium ion"],
        L.bond,
      ],
      takeaway:
        "Sodium ethanoate gives methane. Sodium benzoate gives benzene.",
      labels: [
        ["Alkane", at(-2.3, -0.95), [2], NEW],
        ["Na₂CO₃", at(1.4, -1.6), [2], HUE.K],
      ],
      extra(kit) {
        const heat = hotplate(kit, 0, 1.7);
        return (_, u) => heat(Math.min(1, 0.3 + u));
      },
    }),
    reaction({
      id: "hvz",
      label: "HVZ reaction",
      final: 2,
      atoms: {
        R: a("R", [at(-2.3, -0.35)], { color: R, r: 0.46 }),
        A: a("C", [at(-0.95, 0)], { r: 0.42, color: GOLD }),
        h1: a("H", [at(-1.1, -1.1)], { r: 0.22 }),
        h2: a("H", [at(-0.75, 1.05), at(-0.35, 1.45), at(2.9, 1.05)], {
          r: 0.22,
        }),
        C: a("C", [at(0.45, -0.3)], { r: 0.4 }),
        O: a("O", [at(0.95, -1.45)], { r: 0.36 }),
        Q: a("OH", [at(1.55, 0.35)], { r: 0.42 }),
        X: a("Cl", [at(-2.7, 1.55), at(-1.45, 1.35), at(-1.3, 1.15)], {
          r: 0.42,
        }),
        Y: a("Cl", [at(-1.8, 1.7), at(0.35, 1.9), at(2.2, 1.35)], { r: 0.42 }),
        P: a("P", [at(3, -0.9)], { color: METAL.P, r: 0.44 }),
      },
      links: [
        ["R", "A", "1"],
        ["A", "h1", "1"],
        ["A", "h2", "1.0"],
        ["A", "C", "1"],
        ["C", "O", "2"],
        ["C", "Q", "1"],
        ["X", "Y", "1.0"],
        ["A", "X", "0.1", NEW],
        ["Y", "h2", "0.1"],
      ],
      steps: [
        {
          f: 0,
          title: "Look for the α-carbon",
          text: "The gold carbon is next to –COOH and carries hydrogen. Chlorine or bromine is added with a little red phosphorus.",
          equation: "R–CH₂–COOH + Cl₂",
        },
        {
          f: 1,
          title: "Halogen for hydrogen",
          text: "One α-hydrogen is exchanged for one halogen atom.",
        },
        {
          f: 2,
          title: "An α-halo acid",
          text: "HCl leaves. The –COOH group has not changed.",
          equation: "R–CHCl–COOH + HCl",
        },
      ],
      legend: [
        L.R,
        [GOLD, "α-Carbon"],
        L.O,
        L.Cl,
        [METAL.P, "Red phosphorus"],
        L.bond,
      ],
      takeaway:
        "Only acids with an α-hydrogen react. The product can be changed into an α-amino acid or an α-hydroxy acid.",
      labels: [
        ["HCl", at(3, 1.65), [2], HUE.Cl],
        ["Red P", at(3, -1.6), [0, 1, 2], METAL.P],
      ],
    }),
  ],
});

export default function AcidReactions() {
  return <Stage lab={lab} about={ABOUT["acid-reactions"]} />;
}
