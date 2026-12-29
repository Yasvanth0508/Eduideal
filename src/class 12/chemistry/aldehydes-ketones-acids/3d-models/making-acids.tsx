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
  HUE,
  kekule,
  L,
  METAL,
  mixed,
  NEW,
  parts,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const NEWO = "#1D9BD1";
const ring = hexagon(at(-2.1, -0.15), 0.82);
const [bx, by] = ring(0, 2.1);
const q = (x: number, y: number, z = 0): [number, number, number] => [
  bx + x,
  by + y,
  z,
];

export const lab = processLab({
  title: "Preparing Carboxylic Acids",
  badge: "9.5 · FIVE ROUTES TO –COOH",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    mixed({
      id: "alkylbenzene",
      label: "From alkylbenzene",
      final: 2,
      ...parts(kekule("r", ring, ["A"]), {
        atoms: {
          C: a("C", [q(0, 0)], { r: 0.42, color: GOLD }),
          h1: a("H", [q(-0.1, 0.95), q(-0.1, 0.95), 0], { r: 0.21 }),
          h2: a("H", [q(0.1, -0.95), q(0.1, -0.95), 0], { r: 0.21 }),
          M: a("CH₃", [q(1.2, 0), q(1.45, 0), 0], { r: 0.44 }),
          D: a("C", [0, 0, q(2.75, -0.95)], { r: 0.36 }),
          O: a("O", [0, q(0.75, 1.35), q(0.55, 1.1)], { r: 0.36, color: NEWO }),
          Q: a("OH", [0, q(0.75, -1.35), q(0.75, -1)], {
            r: 0.42,
            color: NEWO,
          }),
          P: a("O", [0, q(2.35, 0.75), q(1.95, -0.95)], {
            r: 0.32,
            color: NEWO,
          }),
          S: a("O", [0, q(2.35, -0.75), q(3.55, -0.95)], {
            r: 0.32,
            color: NEWO,
          }),
        },
        links: [
          ["r0", "C", "1"],
          ["C", "h1", "1"],
          ["C", "h2", "1"],
          ["C", "M", "1.0"],
          ["C", "O", "0.2", NEW],
          ["C", "Q", "0.1", NEW],
          ["M", "P", "0.0"],
          ["D", "P", "002"],
          ["D", "S", "002"],
          ["M", "S", "0.0"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "A side chain on benzene",
          text: "This is ethylbenzene. The gold carbon is joined to the ring and has hydrogen atoms on it.",
          equation: "C₆H₅–CH₂–CH₃",
        },
        {
          f: 1,
          title: "Heat with alkaline KMnO₄",
          text: "Oxygen attacks at the gold carbon. The rest of the chain is cut off.",
        },
        {
          f: 2,
          title: "Benzoic acid",
          text: "However long the chain is, only the gold carbon stays, as –COOH. The other carbon leaves as CO₂.",
          equation: "C₆H₅–COOH, after adding H₃O⁺",
        },
      ],
      legend: [
        L.C,
        [GOLD, "Carbon that becomes –COOH"],
        [NEWO, "Oxygen from KMnO₄"],
        L.H,
        L.bond,
      ],
      takeaway:
        "Toluene, ethylbenzene and propylbenzene all give benzoic acid. tert-Butylbenzene does not, as it has no benzylic hydrogen.",
      labels: [
        ["Benzoic acid", at(-1.6, 1.4), [2], NEW],
        ["CO₂", q(2.75, -0.35), [2], HUE.bad],
      ],
    }),
    reaction({
      id: "nitrile",
      label: "From a nitrile",
      final: 3,
      atoms: {
        R: a(
          "R",
          [at(-2.3, -0.1), at(-2, -0.4), at(-2, -0.4), at(-2.3, -0.4)],
          { color: R, r: 0.46 },
        ),
        C: a("C", [at(-0.9, -0.1), at(-0.75, 0), at(-0.75, 0), at(-1, 0)], {
          r: 0.42,
        }),
        N: a(
          "N",
          [at(0.5, -0.1), at(0.5, -0.6), at(0.95, -0.9), at(2.4, -0.4)],
          { r: 0.38 },
        ),
        O: a(
          "O",
          [at(-0.6, 1.55), at(-0.75, 1.35), at(-0.75, 1.35), at(-1, 1.35)],
          { r: 0.36, color: NEWO },
        ),
        w1: a(
          "H",
          [at(-1.1, 1.2), at(0.75, -1.5), at(1.25, -1.75), at(2.6, -1.3)],
          { r: 0.21 },
        ),
        w2: a(
          "H",
          [at(0, 1.3), at(1.35, -0.25), at(1.75, -0.5), at(3.2, -0.15)],
          { r: 0.21 },
        ),
        Q: a("O", [0, at(2.4, 1.3), at(0.35, 0.65), at(0.15, -0.6)], {
          r: 0.36,
          color: NEWO,
        }),
        v1: a("H", [0, at(1.9, 1.75), at(0.75, 1.3), at(0.75, -0.95)], {
          r: 0.21,
        }),
        v2: a("H", [0, at(2.95, 1.7), at(1.1, 0.2), at(2.05, 0.45)], {
          r: 0.21,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "N", "31.0"],
        ["O", "w1", "1000"],
        ["O", "w2", "1000"],
        ["C", "O", "0222", NEW],
        ["N", "w1", "0111"],
        ["N", "w2", "0111"],
        ["Q", "v1", "0111"],
        ["Q", "v2", "01.0"],
        ["C", "Q", "00.1", NEW],
        ["N", "v2", "00.1"],
      ],
      steps: [
        {
          f: 0,
          title: "A nitrile and water",
          text: "Acid or alkali is used as catalyst.",
          equation: "R–C≡N + H₂O",
        },
        {
          f: 1,
          title: "First stop: an amide",
          text: "Water adds across C≡N. Carbon gains =O and nitrogen gains two hydrogens.",
          equation: "R–CONH₂",
        },
        {
          f: 2,
          title: "A second water molecule attacks",
          text: "It bonds to the same carbon while nitrogen starts to leave.",
        },
        {
          f: 3,
          title: "A carboxylic acid",
          text: "Nitrogen leaves as ammonia.",
          equation: "R–COOH + NH₃",
        },
      ],
      legend: [L.R, L.C, L.N, [NEWO, "Oxygen of water"], L.H, L.bond],
      takeaway:
        "Mild conditions stop at the amide. Longer heating gives the acid. Ethanamide gives ethanoic acid.",
      labels: [
        ["Amide", at(-1.7, 1), [1], GOLD],
        ["Carboxylic acid", at(-2, 1.1), [3], NEW],
        ["NH₃", at(2.5, 0.95), [3], ATOM.N],
      ],
    }),
    reaction({
      id: "grignard",
      label: "From RMgX and CO₂",
      final: 3,
      atoms: {
        R: a("R", [at(-2.1, 0), at(-1.65, 0), at(-1.6, 0), at(-1.6, 0)], {
          color: R,
          r: 0.48,
          charge: "--  ",
        }),
        M: a("MgX", [at(-3.3, 0), at(-3.35, 0), at(2.3, -0.95), at(3, 0.75)], {
          color: METAL.Mg,
          r: 0.5,
        }),
        C: a("C", [at(1.2, 0), at(0.35, 0), at(-0.1, 0), at(-0.1, 0)], {
          r: 0.42,
          color: GOLD,
        }),
        O: a(
          "O",
          [at(1.2, 1.3), at(0.5, 1.3), at(0.55, 1.15), at(0.55, 1.15)],
          { r: 0.36 },
        ),
        Q: a("O", [at(1.2, -1.3), at(0.5, -1.3), at(1, -0.8), at(1, -0.8)], {
          r: 0.36,
        }),
        H: a("H", [0, 0, at(1.6, 1.8), at(1.75, -1.15)], {
          r: 0.23,
          charge: "  + ",
        }),
      },
      links: [
        ["R", "M", "1.00"],
        ["C", "O", "2222"],
        ["C", "Q", "2211"],
        ["R", "C", "0.11", NEW],
        ["Q", "M", "0010"],
        ["Q", "H", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Grignard reagent and dry ice",
          text: "Dry ice is solid CO₂. Its carbon, in gold, is positive. The R group is negative.",
          equation: "R–MgX + CO₂",
        },
        {
          f: 1,
          title: "R attacks the carbon of CO₂",
          text: "One C=O bond begins to open.",
        },
        {
          f: 2,
          title: "A magnesium salt",
          text: "The new C–C bond is made and MgX sits on oxygen.",
          equation: "R–COOMgX",
        },
        {
          f: 3,
          title: "Add acid",
          text: "H⁺ takes the place of MgX.",
          equation: "R–COOH",
        },
      ],
      legend: [
        L.R,
        [GOLD, "Carbon of CO₂"],
        L.O,
        [METAL.Mg, "Magnesium halide"],
        L.bond,
      ],
      takeaway:
        "The acid has one carbon more than the alkyl halide you started with.",
      labels: [["Carboxylic acid", at(-0.8, 1.35), [3], NEW]],
    }),
    reaction({
      id: "ester",
      label: "From an ester",
      final: 3,
      atoms: {
        R: a(
          "R",
          [at(-2.5, -0.35), at(-2.3, -0.5), at(-2.5, -0.35), at(-2.5, -0.35)],
          { color: R, r: 0.46 },
        ),
        C: a("C", [at(-1.2, 0), at(-1, 0), at(-1.25, 0), at(-1.25, 0)], {
          r: 0.42,
        }),
        O: a(
          "O",
          [at(-1.2, 1.35), at(-1, 1.4), at(-1.25, 1.35), at(-1.25, 1.35)],
          { r: 0.36, charge: " -  " },
        ),
        P: a("O", [at(0, -0.55), at(0.3, -0.2), at(1.65, 0.2), at(1.65, 0.2)], {
          r: 0.36,
          color: "#C2557A",
          charge: "  - ",
        }),
        S: a("R′", [at(1.25, -0.1), at(1.6, -0.1), at(2.85, 0), at(2.85, 0)], {
          color: "#B4532A",
          r: 0.46,
        }),
        Q: a(
          "O",
          [at(-0.6, -1.9), at(-0.7, -1.3), at(-0.2, -0.75), at(-0.2, -0.75)],
          { r: 0.36, color: NEWO, charge: "-  -" },
        ),
        q: a(
          "H",
          [at(-1.2, -2), at(-1.25, -1.65), at(0.4, -1.1), at(1.55, 1)],
          { r: 0.22 },
        ),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "2122"],
        ["C", "P", "1100"],
        ["P", "S", "1"],
        ["C", "Q", "0111", NEW],
        ["Q", "q", "1110"],
        ["P", "q", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "An ester and alkali",
          text: "Hydroxide is the nucleophile. The other oxygen of the ester is shown in pink.",
          equation: "R–COO–R′ + OH⁻",
        },
        {
          f: 1,
          title: "OH⁻ adds to carbon",
          text: "The carbon now has four single bonds.",
        },
        {
          f: 2,
          title: "The –OR′ group is pushed out",
          text: "C=O comes back and an acid is formed next to an alkoxide ion.",
        },
        {
          f: 3,
          title: "A carboxylate salt and an alcohol",
          text: "H⁺ passes to the alkoxide. This last step cannot go back, so the reaction is complete.",
          equation: "R–COO⁻ + R′OH",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        [NEWO, "Oxygen of OH⁻"],
        ["#C2557A", "Oxygen that stays with R′"],
        L.bond,
      ],
      takeaway:
        "Alkaline hydrolysis is called saponification. It is used to make soap. Dilute acid then gives the free acid.",
      labels: [
        ["Alcohol", at(2.3, -0.75), [3], "#B4532A"],
        ["Carboxylate", at(-1.6, -1.25), [3], NEW],
      ],
    }),
    reaction({
      id: "chloride",
      label: "From an acid chloride",
      final: 2,
      atoms: {
        R: a("R", [at(-2.2, -0.35)], { color: R, r: 0.46 }),
        C: a("C", [at(-0.95, 0)], { r: 0.42 }),
        O: a("O", [at(-0.95, 1.35)], { r: 0.36, charge: " - " }),
        X: a("Cl", [at(0.2, -0.75), at(-0.2, -1.3), at(2, -0.9)], { r: 0.42 }),
        W: a("O", [at(2.1, 0.8), at(0.35, 0.05), at(0.2, -0.65)], {
          r: 0.36,
          color: NEWO,
          charge: " + ",
        }),
        w1: a("H", [at(2.75, 1.2), at(0.75, 0.65), at(0.85, -0.95)], {
          r: 0.22,
        }),
        w2: a("H", [at(2.5, 0.2), at(0.95, -0.4), at(2.75, -0.65)], {
          r: 0.22,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "212"],
        ["C", "X", "110"],
        ["C", "W", "011", NEW],
        ["W", "w1", "1"],
        ["W", "w2", "110"],
        ["X", "w2", "001"],
      ],
      steps: [
        {
          f: 0,
          title: "An acid chloride and water",
          text: "The carbon is pulled by both oxygen and chlorine, so it is very positive.",
          equation: "R–COCl + H₂O",
        },
        { f: 1, title: "Water adds quickly", text: "No catalyst is needed." },
        {
          f: 2,
          title: "Chlorine leaves",
          text: "HCl is given off and the acid is formed.",
          equation: "R–COOH + HCl",
        },
      ],
      legend: [L.R, L.C, L.O, L.Cl, [NEWO, "Oxygen of water"], L.bond],
      takeaway:
        "Acid anhydrides react the same way: one molecule and water give two molecules of acid.",
      labels: [["HCl", at(2.4, -1.6), [2], HUE.Cl]],
    }),
  ],
});

export default function MakingAcids() {
  return <Stage lab={lab} about={ABOUT["making-acids"]} />;
}
