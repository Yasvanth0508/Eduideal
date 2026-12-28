"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  HEAT,
  hotplate,
  L,
  METAL,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Oxidising Alcohols",
  badge: "7.5 · LOSING HYDROGEN",
  view: { position: [0.1, 3.1, 8.6], target: [0, 2.1, 0] },
  readouts: ({ go }, mode) => [
    [
      "Now",
      mode === "primary"
        ? ["Alcohol", "Aldehyde", "Carboxylic acid"][Math.round(go / 50)]
        : ({
            secondary: go > 60 ? "Ketone" : "Alcohol",
            tertiary: "No change",
            copper: go > 60 ? "Ethanal and H₂" : "Ethanol",
          }[mode] ?? ""),
    ],
    [
      "Hydrogens on the –OH carbon",
      { primary: "2", secondary: "1", tertiary: "0", copper: "2" }[mode] ?? "",
    ],
  ],
  modes: [
    reaction({
      id: "primary",
      label: "1° alcohol",
      final: 2,
      atoms: {
        R: a("R", [at(-1.9, -0.1)], { color: R, r: 0.44 }),
        C: a("C", [at(-0.5, 0)], { r: 0.38 }),
        O: a("O", [at(0.45, 1), at(0.4, 1.05), at(0.4, 1.05)], { r: 0.33 }),
        h: a("H", [at(1.05, 1.4), at(2.5, 1.7), at(2.65, 1.75)], { r: 0.21 }),
        k: a("H", [at(-0.95, 1), at(1.55, 1.75), at(1.7, 1.8)], { r: 0.21 }),
        m: a("H", [at(-0.3, -1), at(0.35, -0.75), at(1.35, -1.15)], {
          r: 0.21,
        }),
        Q: a("O", [at(2.6, 0.9), at(2, 1.35), at(2.15, 1.4)], {
          color: GOLD,
          r: 0.33,
        }),
        P: a("O", [at(2.6, -0.9), at(2.4, -0.95), at(0.65, -0.75)], {
          color: GOLD,
          r: 0.33,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "122"],
        ["O", "h", "100"],
        ["C", "k", "100"],
        ["C", "m", "110"],
        ["Q", "h", "011", NEW],
        ["Q", "k", "011", NEW],
        ["C", "P", "001", NEW],
        ["P", "m", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Two hydrogens on the carbon",
          text: "Gold balls are oxygen atoms from the oxidising agent. The –OH carbon has two hydrogens.",
          equation: "R–CH₂–OH",
        },
        {
          f: 1,
          title: "First stop: aldehyde",
          text: "One hydrogen leaves carbon and one leaves oxygen, together as water. PCC stops the reaction here.",
          equation: "R–CHO",
        },
        {
          f: 2,
          title: "Go on to the acid",
          text: "A strong oxidising agent such as acidified KMnO₄ pushes one more oxygen in between C and H.",
          equation: "R–COOH",
        },
      ],
      labels: [["Water", ["Q", 0.05, 0.75], [1, 2], ATOM.water]],
      legend: [L.R, L.C, L.O, [GOLD, "Oxygen from the oxidant"], L.H, L.bond],
      takeaway: "Mild oxidant: aldehyde. Strong oxidant: carboxylic acid.",
    }),
    reaction({
      id: "secondary",
      label: "2° alcohol",
      final: 1,
      atoms: {
        R: a("R", [at(-1.4, -0.75)], { color: R, r: 0.44 }),
        S: a("CH₃", [at(1.2, -0.75)], { r: 0.44 }),
        C: a("C", [at(-0.1, 0)], { r: 0.38 }),
        O: a("O", [at(0.35, 1.2), at(-0.1, 1.3)], { r: 0.33 }),
        h: a("H", [at(1, 1.45), at(2.95, 0.6)], { r: 0.21 }),
        k: a("H", [at(-0.9, 0.75), at(1.95, 0.6)], { r: 0.21 }),
        Q: a("O", [at(2.6, 0.6), at(2.45, 0.95)], { color: GOLD, r: 0.33 }),
      },
      links: [
        ["R", "C", "1"],
        ["S", "C", "1"],
        ["C", "O", "12"],
        ["O", "h", "10"],
        ["C", "k", "10"],
        ["Q", "h", "01", NEW],
        ["Q", "k", "01", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "One hydrogen on the carbon",
          text: "The –OH carbon is attached to two carbon groups and one hydrogen.",
          equation: "R–CH(OH)–CH₃",
        },
        {
          f: 1,
          title: "A ketone",
          text: "The two hydrogens leave as water and C=O is formed. No hydrogen is left on this carbon, so the reaction stops.",
          equation: "R–CO–CH₃",
        },
      ],
      labels: [["Water", ["Q", 0.05, 0.6], [1], ATOM.water]],
      legend: [L.R, L.C, L.O, [GOLD, "Oxygen from the oxidant"], L.H, L.bond],
      takeaway: "CrO₃ turns a 2° alcohol into a ketone.",
    }),
    reaction({
      id: "tertiary",
      label: "3° alcohol",
      final: 1,
      atoms: {
        C: a("C", [at(-0.4, 0)], { r: 0.38 }),
        O: a("OH", [at(0.85, 0.65)], { color: ATOM.O, r: 0.38 }),
        A: a("CH₃", [at(-0.75, 1.35)], { color: R, r: 0.42 }),
        B: a("CH₃", [at(-1.75, -0.4)], { color: R, r: 0.42 }),
        D: a("CH₃", [at(0.05, -1.3)], { color: R, r: 0.42 }),
        Q: a("O", [at(3, -0.7), at(1.55, -0.55)], { color: GOLD, r: 0.33 }),
      },
      links: [
        ["C", "O", "1"],
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "D", "1"],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "No hydrogen to lose",
          text: "The gold-ringed carbon holds three CH₃ groups and –OH. There is no C–H bond on it.",
          equation: "(CH₃)₃C–OH",
        },
        {
          f: 1,
          title: "Oxidation fails",
          text: "C=O can form only if a hydrogen leaves this carbon. The oxidant finds none, so nothing happens under mild conditions.",
        },
      ],
      legend: [L.C, L.R, L.O, [GOLD, "Oxygen from the oxidant"]],
      takeaway:
        "Very strong conditions break C–C bonds and give smaller carboxylic acids.",
    }),
    reaction({
      id: "copper",
      label: "Hot copper",
      final: 1,
      atoms: {
        R: a("CH₃", [at(-1.7, 0.2), at(-1.7, 0.6)], { r: 0.44 }),
        C: a("C", [at(-0.35, 0.3), at(-0.35, 0.7)], { r: 0.38 }),
        O: a("O", [at(0.85, 0.75), at(0.85, 1.2)], { r: 0.33 }),
        m: a("H", [at(-0.4, 1.4), at(-0.35, -0.35)], { r: 0.21 }),
        k: a("H", [at(-0.1, -0.8), at(2.05, 1.6)], { r: 0.21 }),
        h: a("H", [at(1.35, 0.05), at(2.65, 1.6)], { r: 0.21 }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "12"],
        ["C", "m", "1"],
        ["C", "k", "10"],
        ["O", "h", "10"],
        ["k", "h", "01", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Alcohol vapour over copper",
          text: "Ethanol vapour passes over copper at 573 K. No oxygen is needed.",
          equation: "CH₃CH₂OH",
        },
        {
          f: 1,
          title: "Hydrogen gas leaves",
          text: "Copper pulls one hydrogen from carbon and one from oxygen. They leave as H₂ and ethanal is formed.",
          equation: "CH₃CH₂OH → CH₃CHO + H₂↑",
        },
      ],
      labels: [["H₂ gas", at(2.35, 2.1), [1], NEW]],
      legend: [L.C, L.O, L.H, [METAL.Cu, "Copper"], L.bond],
      takeaway:
        "1° alcohols give aldehydes, 2° give ketones, and 3° lose water to give an alkene.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.5);
        kit.box([3.4, 0.22, 1.4], kit.metal(METAL.Cu), [0, 0.38, 0]);
        kit.label("Copper, 573 K", [0, 0.36, 0.95], { tone: HEAT });
        return () => heat(1);
      },
    }),
  ],
});

export default function Oxidation() {
  return <Stage lab={lab} about={ABOUT["oxidation"]} />;
}
