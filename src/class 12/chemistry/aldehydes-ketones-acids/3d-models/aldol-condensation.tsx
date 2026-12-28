"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  hexagon,
  hotplate,
  kekule,
  L,
  mixed,
  NEW,
  parts,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const ALPHA = "#E08A1E";
const ring = hexagon(at(-2.45, -0.05), 0.72);
const [bx, by] = ring(0, 2.15);

export const lab = processLab({
  title: "Aldol Reaction and Condensation",
  badge: "8.1–8.3 · α-HYDROGEN AT WORK",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "enolate",
      label: "α-Hydrogen and enolate",
      final: 2,
      atoms: {
        O: a("O", [at(0.95, 1.05), at(0.95, 1.05), at(0.95, 1.1)], {
          r: 0.38,
          charge: "  -",
        }),
        C: a("C", [at(0.35, -0.1)], { r: 0.4 }),
        h: a("H", [at(1.35, -0.85)], { r: 0.22 }),
        A: a("C", [at(-1.1, -0.4)], { r: 0.42, color: ALPHA, charge: " - " }),
        h1: a("H", [at(-1.25, -1.45, 0.3)], { r: 0.22 }),
        h2: a("H", [at(-2, -0.1, 0.5)], { r: 0.22 }),
        h3: a("H", [at(-1.35, 0.65), at(-2.35, 1.35), at(-2.35, 1.35)], {
          r: 0.24,
          color: GOLD,
        }),
        Q: a("OH", [at(-3, 1.5), at(-3, 1.2), at(-3, 1.2)], {
          color: "#1D9BD1",
          r: 0.4,
          charge: "-  ",
        }),
      },
      links: [
        ["C", "O", "221"],
        ["C", "h", "1"],
        ["C", "A", "112"],
        ["A", "h1", "1"],
        ["A", "h2", "1"],
        ["A", "h3", "100"],
        ["Q", "h3", "011", NEW],
      ],
      glow: [["h3", "100"]],
      steps: [
        {
          f: 0,
          title: "The α-carbon is next to C=O",
          text: "It is shown in orange. C=O pulls electrons, so a hydrogen on this carbon is slightly acidic.",
          equation: "CH₃–CHO",
        },
        {
          f: 1,
          title: "Base takes the α-hydrogen",
          text: "OH⁻ becomes water and leaves a pair of electrons on the α-carbon.",
          equation: "⁻CH₂–CHO",
        },
        {
          f: 2,
          title: "The charge moves to oxygen",
          text: "The double bond shifts. The negative charge is shared by the α-carbon and oxygen. This is an enolate ion.",
          equation: "⁻CH₂–CHO ⟷ CH₂=CH–O⁻",
        },
      ],
      legend: [
        [ALPHA, "α-Carbon"],
        [GOLD, "α-Hydrogen"],
        L.C,
        L.O,
        ["#1D4ED8", "Negative charge"],
      ],
      takeaway:
        "Resonance makes the enolate stable. That is why α-hydrogens are acidic.",
    }),
    reaction({
      id: "aldol",
      label: "Aldol addition",
      final: 3,
      atoms: {
        A: a(
          "CH₂",
          [at(-1.35, -0.45), at(-0.35, -0.3), at(0.1, -0.35), at(0.1, -0.35)],
          { r: 0.42, color: ALPHA, charge: "--  " },
        ),
        C: a(
          "CHO",
          [at(-2.65, -0.05), at(-1.65, 0.1), at(-1.25, 0.05), at(-1.25, 0.05)],
          { r: 0.46 },
        ),
        D: a("CH", [at(1.6, 0), at(1.35, 0.05), at(1.3, 0.1), at(1.3, 0.1)], {
          r: 0.42,
        }),
        O: a(
          "O",
          [at(1.6, 1.35), at(1.35, 1.4), at(1.35, 1.4), at(1.35, 1.4)],
          { r: 0.36, charge: "  - " },
        ),
        M: a(
          "CH₃",
          [at(2.85, -0.6), at(2.6, -0.55), at(2.5, -0.6), at(2.5, -0.6)],
          { r: 0.44 },
        ),
        W: a("OH", [0, 0, at(-0.5, 1.6), at(-1.2, 1.5)], {
          color: "#1D9BD1",
          r: 0.4,
          charge: "   -",
        }),
        H: a("H", [0, 0, at(0.15, 1.75), at(1.95, 1.7)], {
          r: 0.23,
          color: GOLD,
        }),
      },
      links: [
        ["A", "C", "1"],
        ["D", "O", "2211"],
        ["D", "M", "1"],
        ["A", "D", "0.11", NEW],
        ["W", "H", "0010"],
        ["O", "H", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "An enolate and a second ethanal",
          text: "The enolate carbon is a nucleophile. The other molecule has a positive carbonyl carbon.",
          equation: "⁻CH₂CHO + CH₃CHO",
        },
        {
          f: 1,
          title: "Carbon attacks carbon",
          text: "The orange carbon moves to the C=O of the second molecule.",
        },
        {
          f: 2,
          title: "A new C–C bond",
          text: "Two molecules have become one chain of four carbons. Oxygen carries the negative charge.",
        },
        {
          f: 3,
          title: "Water gives H⁺: aldol",
          text: "The product has an aldehyde and an alcohol group, which gives the name aldol.",
          equation: "2CH₃CHO → CH₃CH(OH)CH₂CHO",
        },
      ],
      legend: [
        [ALPHA, "α-Carbon of the enolate"],
        L.C,
        L.O,
        ["#1D9BD1", "Water"],
        L.bond,
      ],
      takeaway:
        "3-Hydroxybutanal is a β-hydroxy aldehyde. OH⁻ is given back, so it is a catalyst.",
      labels: [["3-Hydroxybutanal", at(0.6, -1.45), [3], NEW]],
    }),
    reaction({
      id: "heat",
      label: "Heat: lose water",
      final: 2,
      atoms: {
        M: a("CH₃", [at(-2.9, -0.35)], { r: 0.44 }),
        D: a("C", [at(-1.65, 0.05)], { r: 0.4 }),
        d: a("H", [at(-2, 1), at(-2, 1), at(-1.85, 1.05)], { r: 0.21 }),
        O: a("OH", [at(-1.1, 1.25), at(-0.95, 1.55), at(1.9, 1.5)], {
          r: 0.42,
        }),
        A: a("C", [at(-0.3, -0.25)], { r: 0.4, color: ALPHA }),
        h1: a("H", [at(-0.35, -1.3)], { r: 0.21 }),
        h2: a("H", [at(0.1, 0.75), at(0.1, 1.05), at(2.55, 1.6)], {
          r: 0.23,
          color: GOLD,
        }),
        C: a("CHO", [at(1.05, 0.15), at(1.05, 0.15), at(1.05, 0.05)], {
          r: 0.48,
        }),
      },
      links: [
        ["M", "D", "1"],
        ["D", "d", "1"],
        ["D", "O", "1.0"],
        ["D", "A", "112"],
        ["A", "h1", "1"],
        ["A", "h2", "1.0"],
        ["A", "C", "1"],
        ["O", "h2", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "The aldol is heated",
          text: "It has –OH on one carbon and hydrogen on the next one.",
          equation: "CH₃CH(OH)CH₂CHO",
        },
        {
          f: 1,
          title: "–OH and H leave together",
          text: "Both come off neighbouring carbons and join as water.",
        },
        {
          f: 2,
          title: "But-2-enal",
          text: "A C=C bond forms next to C=O. This is an α,β-unsaturated aldehyde.",
          equation: "CH₃CH=CHCHO + H₂O",
        },
      ],
      legend: [L.C, [ALPHA, "α-Carbon"], L.O, [GOLD, "Hydrogen that leaves"]],
      takeaway:
        "Aldol addition followed by loss of water is called aldol condensation.",
      labels: [["Water", at(2.2, 0.85), [2], ATOM.water]],
      extra(kit) {
        const heat = hotplate(kit, 0, 1.7);
        return (_, u) => heat(Math.min(1, 0.3 + u));
      },
    }),
    mixed({
      id: "crossed",
      label: "Crossed: cinnamaldehyde",
      final: 3,
      ...parts(kekule("r", ring, ["A"]), {
        atoms: {
          D: a("C", [[bx, by, 0]], { r: 0.38 }),
          d: a("H", [[bx - 0.15, by - 0.95, 0]], { r: 0.21 }),
          O: a(
            "O",
            [
              [bx + 0.25, by + 1.2, 0],
              [bx + 0.25, by + 1.2, 0],
              [bx + 0.45, by + 1.25, 0],
              at(0.6, 1.85),
            ],
            { r: 0.35, charge: " -  " },
          ),
          A: a(
            "C",
            [at(1.35, -0.3), at(0.5, -0.25), at(0.5, -0.25), at(0.5, -0.3)],
            { r: 0.38, color: ALPHA, charge: "-   " },
          ),
          a1: a(
            "H",
            [at(1.2, -1.3), at(0.55, -1.25), at(0.55, -1.25), at(0.55, -1.3)],
            { r: 0.21 },
          ),
          a2: a(
            "H",
            [at(0.75, 0.5), at(0.75, 0.7), at(0.4, 1.15), at(0.2, 2.3)],
            { r: 0.21, color: GOLD },
          ),
          C: a(
            "CHO",
            [at(2.65, 0.15), at(1.8, 0.2), at(1.8, 0.2), at(1.8, 0.05)],
            { r: 0.46 },
          ),
          H: a("H", [0, 0, [bx + 0.95, by + 1.75, 0], at(1, 2.3)], {
            r: 0.21,
          }),
        },
        links: [
          ["r0", "D", "1"],
          ["D", "d", "1"],
          ["D", "O", "21.0"],
          ["A", "a1", "1"],
          ["A", "a2", "11.0"],
          ["A", "C", "1"],
          ["D", "A", "0112", NEW],
          ["O", "H", "0011"],
          ["O", "a2", "00.1"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Benzaldehyde and ethanal",
          text: "Benzaldehyde has no α-hydrogen, so it cannot form an enolate. Only ethanal can.",
          equation: "C₆H₅CHO + CH₃CHO",
        },
        {
          f: 1,
          title: "The enolate attacks benzaldehyde",
          text: "A new bond joins the two different molecules.",
        },
        {
          f: 2,
          title: "Water is lost",
          text: "–OH and the gold hydrogen come off next to each other.",
        },
        {
          f: 3,
          title: "Cinnamaldehyde",
          text: "The new C=C is shared with the ring and with C=O, which makes it very stable. It gives cinnamon its smell.",
          equation: "C₆H₅CH=CHCHO + H₂O",
        },
      ],
      legend: [
        L.C,
        [ALPHA, "α-Carbon of ethanal"],
        L.O,
        [GOLD, "Hydrogen that leaves"],
        L.bond,
      ],
      takeaway:
        "Crossed aldol works well when one partner has no α-hydrogen. If both have it, four products are mixed together.",
      labels: [
        ["Cinnamaldehyde", at(-0.2, -1.8), [3], NEW],
        ["Water", at(1.75, 0.95), [3], ATOM.water],
      ],
    }),
  ],
});

export default function AldolCondensation() {
  return <Stage lab={lab} about={ABOUT["aldol-condensation"]} />;
}
