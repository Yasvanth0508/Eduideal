"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  L,
  NEW,
  processLab,
  reaction,
  type Tag,
} from "../../organic/3d-models/shapes";

interface Case {
  id: string;
  label: string;
  group: Tag;
  names: [string, string];
  formula: [string, string, string];
}
/** Two identical aldehyde molecules. The left one gives hydride to the right one. */
const cannizzaro = ({ id, label, group, names, formula }: Case) =>
  reaction({
    id,
    label,
    final: 4,
    atoms: {
      A: a(group[0], [at(-3.1, -0.25)], { color: group[1], r: group[2] }),
      C: a("C", [at(-1.85, 0)], { r: 0.4 }),
      O: a("O", [at(-1.85, 1.35)], { r: 0.36, charge: " -  -" }),
      H: a(
        "H",
        [
          at(-0.85, -0.35),
          at(-0.95, 0.1),
          at(0.05, 0),
          at(0.85, -0.1),
          at(0.95, 0.05),
        ],
        { r: 0.27, color: GOLD, charge: "  -  " },
      ),
      Q: a(
        "O",
        [
          at(-1.6, -1.9),
          at(-1.6, -1.25),
          at(-1.5, -1.2),
          at(-1.05, -0.95),
          at(-1.05, -0.95),
        ],
        { r: 0.34, color: "#1D9BD1", charge: "-    " },
      ),
      q: a(
        "H",
        [
          at(-0.95, -2),
          at(-0.95, -1.5),
          at(-0.85, -1.4),
          at(-0.35, -1.25),
          at(1.45, 1.75),
        ],
        { r: 0.2 },
      ),
      B: a(group[0], [at(3.1, -0.25)], { color: group[1], r: group[2] }),
      D: a("C", [at(1.85, 0)], { r: 0.4 }),
      P: a("O", [at(1.85, 1.35)], { r: 0.36, charge: "   - " }),
      h: a(
        "H",
        [
          at(1.6, -1),
          at(1.6, -1),
          at(1.6, -1),
          at(1.85, -1.05),
          at(1.85, -1.05),
        ],
        { r: 0.22 },
      ),
    },
    links: [
      ["A", "C", "1"],
      ["C", "O", "21222"],
      ["C", "H", "11.00"],
      ["C", "Q", "01111", NEW],
      ["Q", "q", "11110"],
      ["B", "D", "1"],
      ["D", "P", "22211"],
      ["D", "h", "1"],
      ["D", "H", "00.11", NEW],
      ["P", "q", "00001", NEW],
    ],
    glow: [["H", "0110"]],
    steps: [
      {
        f: 0,
        title: "Two molecules of the same aldehyde",
        text: "Neither has an α-hydrogen, so no enolate can form. Hot concentrated alkali is added.",
        equation: formula[0],
      },
      {
        f: 1,
        title: "OH⁻ adds to the left molecule",
        text: "The carbon becomes tetrahedral and its oxygen turns negative. This pushes the gold hydrogen out.",
      },
      {
        f: 2,
        title: "Hydride jumps across",
        text: "The gold hydrogen leaves with both bonding electrons, as H⁻, and lands on the second molecule.",
      },
      {
        f: 3,
        title: "One lost hydride, one gained it",
        text: "The left molecule has become an acid. The right one is an alkoxide ion.",
      },
      {
        f: 4,
        title: "Two different products",
        text: "H⁺ passes from the acid to the alkoxide. Left is oxidised and right is reduced.",
        equation: formula[1],
      },
    ],
    legend: [
      [group[1], group[0] === "H" ? "Hydrogen" : `${group[0]} group`],
      [GOLD, "Hydride that moves"],
      ["#1D9BD1", "Oxygen of OH⁻"],
      L.C,
      L.O,
      L.bond,
    ],
    takeaway: formula[2],
    labels: [
      [names[0], at(-2, -1.75), [4], "#C0222E"],
      [names[1], at(2, -1.75), [4], NEW],
    ],
  });

export const lab = processLab({
  title: "Cannizzaro Reaction",
  badge: "8.4 · ONE OXIDISED, ONE REDUCED",
  view: { position: [0.1, 3.1, 8.9], target: [0, 2.05, 0] },
  modes: [
    cannizzaro({
      id: "benzaldehyde",
      label: "Benzaldehyde",
      group: ["C₆H₅", "#6B5B95", 0.5],
      names: ["Benzoate ion", "Benzyl alcohol"],
      formula: [
        "2C₆H₅CHO + NaOH",
        "C₆H₅COONa + C₆H₅CH₂OH",
        "When one substance is both oxidised and reduced, it is called disproportionation.",
      ],
    }),
    cannizzaro({
      id: "methanal",
      label: "Methanal",
      group: ["H", ATOM.H, 0.24],
      names: ["Methanoate ion", "Methanol"],
      formula: [
        "2HCHO + NaOH",
        "HCOONa + CH₃OH",
        "Only aldehydes without an α-hydrogen give this reaction. Those with one undergo the aldol reaction.",
      ],
    }),
  ],
});

export default function Cannizzaro() {
  return <Stage lab={lab} about={ABOUT["cannizzaro"]} />;
}
