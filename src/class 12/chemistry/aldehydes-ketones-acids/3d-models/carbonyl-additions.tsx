"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Adding HCN, NaHSO₃ and Water",
  badge: "6.3, 6.4, 6.8 · ADDITION PRODUCTS",
  view: { position: [0.1, 3.1, 8.9], target: [0, 2.15, 0] },
  modes: [
    reaction({
      id: "hcn",
      label: "HCN: cyanohydrin",
      final: 3,
      atoms: {
        A: a(
          "CH₃",
          [at(0.1, -1.15, 0.4), at(0.1, -1.15, 0.4), at(0.45, -1.15, 0.5)],
          { r: 0.42 },
        ),
        B: a(
          "H",
          [at(0.1, 0.95, -0.4), at(0.1, 0.95, -0.4), at(0.65, 0.95, -0.4)],
          { r: 0.23 },
        ),
        C: a("C", [at(0.6, 0)], { r: 0.4 }),
        O: a("O", [at(1.95, 0), at(1.95, 0), at(1.9, -0.1), at(1.9, -0.1)], {
          r: 0.37,
          charge: "  - ",
        }),
        K: a(
          "C",
          [at(-2.35, 0.2), at(-1.55, 0.1), at(-0.75, 0), at(-0.75, 0)],
          { r: 0.36, color: "#0D9488", charge: " -  " },
        ),
        N: a("N", [at(-3.4, 0.35), at(-2.7, 0.2), at(-1.95, 0), at(-1.95, 0)], {
          r: 0.34,
        }),
        H: a(
          "H",
          [at(-1.6, 0.1), at(-1.2, 1.45), at(2.8, 1.2), at(2.55, 0.5)],
          { r: 0.22, color: GOLD, charge: " ++ " },
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2211"],
        ["K", "N", "3"],
        ["K", "H", "1000"],
        ["K", "C", "0.11", NEW],
        ["O", "H", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Ethanal and HCN",
          text: "HCN is a weak acid, so a little base is added to set cyanide ions free.",
          equation: "CH₃CHO + HCN",
        },
        {
          f: 1,
          title: "Cyanide is the nucleophile",
          text: "The carbon end of CN⁻ carries the lone pair and turns to C=O.",
        },
        {
          f: 2,
          title: "A new C–C bond",
          text: "Cyanide bonds to carbon and the π pair goes to oxygen.",
        },
        {
          f: 3,
          title: "A cyanohydrin",
          text: "Oxygen takes H⁺. The molecule has –OH and –CN on the same carbon.",
          equation: "CH₃–CH(OH)–CN",
        },
      ],
      legend: [
        L.C,
        ["#0D9488", "Carbon of cyanide"],
        L.N,
        L.O,
        [GOLD, "Hydrogen of HCN"],
        L.bond,
      ],
      takeaway:
        "The chain grows by one carbon. –CN can later be changed into –COOH or –CH₂NH₂.",
    }),
    reaction({
      id: "bisulphite",
      label: "NaHSO₃: crystals",
      final: 3,
      atoms: {
        A: a(
          "CH₃",
          [at(0.1, -1.15, 0.4), at(0.1, -1.15, 0.4), at(0.45, -1.15, 0.5)],
          { r: 0.42 },
        ),
        B: a(
          "H",
          [at(0.1, 0.95, -0.4), at(0.1, 0.95, -0.4), at(0.65, 0.95, -0.4)],
          { r: 0.23 },
        ),
        C: a("C", [at(0.6, 0)], { r: 0.4 }),
        O: a("O", [at(1.95, 0), at(1.95, 0), at(1.9, -0.1), at(1.9, -0.1)], {
          r: 0.37,
          charge: "  - ",
        }),
        S: a(
          "SO₃",
          [at(-2.2, 0.1), at(-1.55, 0.05), at(-0.95, 0), at(-0.95, 0)],
          { color: HUE.S, r: 0.52, charge: "-  -" },
        ),
        H: a(
          "H",
          [at(-2.2, 0.95), at(-1.55, 0.9), at(-0.85, 0.85), at(2.5, 0.5)],
          { r: 0.22, color: GOLD },
        ),
        Na: a(
          "Na⁺",
          [at(-3.3, -0.95), at(-3, -0.95), at(-2.4, -0.85), at(-2.15, -0.6)],
          { color: HUE.K, r: 0.4 },
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2211"],
        ["S", "H", "1110"],
        ["S", "C", "0.11", NEW],
        ["O", "H", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Ethanal and sodium hydrogensulphite",
          text: "The sulphur atom of HSO₃⁻ has a lone pair, so sulphur is the nucleophile.",
          equation: "CH₃CHO + NaHSO₃",
        },
        {
          f: 1,
          title: "Sulphur attacks carbon",
          text: "The large SO₃ group needs space, so crowded ketones react poorly.",
        },
        {
          f: 2,
          title: "Addition",
          text: "A C–S bond forms and oxygen becomes negative.",
        },
        {
          f: 3,
          title: "The gold hydrogen moves",
          text: "H⁺ passes from the SO₃ group to oxygen. The product is a salt that settles out as white crystals.",
          equation: "CH₃–CH(OH)–SO₃⁻Na⁺",
        },
      ],
      legend: [
        L.C,
        L.O,
        [HUE.S, "Sulphite group"],
        [HUE.K, "Sodium ion"],
        [GOLD, "Hydrogen that moves"],
        L.bond,
      ],
      takeaway:
        "Acid or alkali gives the aldehyde back. So this reaction is used to separate and purify aldehydes.",
    }),
    reaction({
      id: "water",
      label: "Water: hydrate",
      final: 2,
      atoms: {
        A: a("R", [at(-0.1, -1.15, 0.4)], { color: R, r: 0.42 }),
        B: a("R′", [at(-0.1, 1.1, -0.4)], { color: R, r: 0.42 }),
        C: a("C", [at(0.3, 0)], { r: 0.4 }),
        O: a("O", [at(1.65, 0), at(1.6, -0.05), at(1.6, -0.1)], { r: 0.37 }),
        W: a("O", [at(-2.4, 0.1), at(-1.4, 0.05), at(-1.05, 0)], {
          r: 0.37,
          color: ATOM.water,
        }),
        w1: a("H", [at(-2.95, 0.55), at(-1.85, 0.6), at(-1.65, 0.5)], {
          r: 0.21,
        }),
        w2: a("H", [at(-2.95, -0.4), at(-1.75, -0.6), at(2.25, 0.4)], {
          r: 0.21,
          color: GOLD,
        }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2.1"],
        ["W", "w1", "1"],
        ["W", "w2", "110"],
        ["W", "C", "0.1", NEW],
        ["O", "w2", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Water and a carbonyl compound",
          text: "A little acid makes the carbonyl carbon more positive.",
          equation: "R–CO–R′ + H₂O",
        },
        {
          f: 1,
          title: "Water attacks carbon",
          text: "The oxygen of water uses its lone pair.",
        },
        {
          f: 2,
          title: "A gem-diol",
          text: "Both –OH groups are on the same carbon. For most compounds the change goes back easily.",
          equation: "R–C(OH)₂–R′",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        [ATOM.water, "Oxygen of water"],
        [GOLD, "Hydrogen that moves"],
        L.bond,
      ],
      takeaway:
        "Methanal is almost fully hydrated in water. Propanone is hardly hydrated at all.",
    }),
  ],
});

export default function CarbonylAdditions() {
  return <Stage lab={lab} about={ABOUT["carbonyl-additions"]} />;
}
