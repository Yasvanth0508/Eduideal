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
  kekule,
  L,
  mixed,
  NEW,
  parts,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const BROWN = "#B4532A";
const corner = hexagon(at(-1.9, -0.3), 0.86);

export const lab = processLab({
  title: "Making Esters and Aspirin",
  badge: "6.6–6.7 · ESTERIFICATION",
  view: { position: [0.1, 3, 8.8], target: [0, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Other product",
      {
        acid: "Water",
        chloride: "HCl, taken up by pyridine",
        aspirin: "Ethanoic acid",
      }[mode] ?? "",
    ],
    ["Reversible", mode === "acid" ? "Yes, so remove water" : "No"],
  ],
  modes: [
    reaction({
      id: "acid",
      label: "With an acid",
      final: 3,
      atoms: {
        A: a(
          "CH₃",
          [at(-2.7, -0.1), at(-2.3, -0.4), at(-2.3, -0.4), at(-2.3, -0.1)],
          { r: 0.42 },
        ),
        C: a("C", [at(-1.3, 0), at(-0.9, 0), at(-0.9, 0), at(-0.9, 0)], {
          r: 0.38,
        }),
        O: a(
          "O",
          [at(-1.3, 1.3), at(-0.9, 1.3), at(-0.9, 1.3), at(-0.9, 1.3)],
          { r: 0.31 },
        ),
        Q: a(
          "O",
          [at(-0.1, -0.6), at(-0.55, -1.25), at(1.1, -1.2), at(2.2, -1.2)],
          { r: 0.31 },
        ),
        q: a(
          "H",
          [at(0.35, -1.1), at(0.1, -1.55), at(0.65, -1.65), at(1.7, -1.6)],
          { r: 0.2 },
        ),
        P: a("O", [at(1.5, 0.5), at(0.45, 0.1), at(0.45, 0), at(0.45, -0.1)], {
          color: GOLD,
          r: 0.31,
        }),
        p: a(
          "H",
          [at(1, 0.95), at(0.35, 0.85), at(1.6, -1.65), at(2.7, -1.6)],
          { r: 0.2 },
        ),
        E: a("C₂H₅", [at(2.8, 0.2), at(1.8, 0.3), at(1.8, 0.3), at(1.8, 0.1)], {
          color: R,
          r: 0.48,
        }),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "2112"],
        ["C", "Q", "11.0"],
        ["Q", "q", "1"],
        ["P", "p", "1100"],
        ["P", "E", "1"],
        ["C", "P", "0111", NEW],
        ["Q", "p", "0011", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Acid and alcohol",
          text: "Ethanoic acid and ethanol are warmed with a few drops of conc. H₂SO₄. Watch the gold oxygen of the alcohol.",
          equation: "CH₃COOH + C₂H₅OH",
        },
        {
          f: 1,
          title: "The alcohol joins",
          text: "The gold oxygen bonds to the C=O carbon, which now holds four single bonds.",
        },
        {
          f: 2,
          title: "Water gets ready to leave",
          text: "Hydrogen moves across and turns the –OH of the acid into water.",
        },
        {
          f: 3,
          title: "An ester",
          text: "Water leaves and C=O comes back. The gold oxygen is still there, so the water took its oxygen from the acid.",
          equation: "CH₃COOC₂H₅ + H₂O",
        },
      ],
      labels: [
        ["Water", ["Q", 0.05, 0.58], [3], ATOM.water],
        ["Ester link", at(-0.2, -0.75), [3], NEW],
      ],
      legend: [L.C, L.R, L.O, [GOLD, "Oxygen of the alcohol"], L.H, L.bond],
      takeaway:
        "The reaction can run backwards. Take water away as it forms to get more ester.",
    }),
    reaction({
      id: "chloride",
      label: "With an acid chloride",
      final: 2,
      atoms: {
        A: a("CH₃", [at(-2.5, -0.1)], { r: 0.42 }),
        C: a("C", [at(-1.1, 0)], { r: 0.38 }),
        O: a("O", [at(-1.1, 1.3)], { r: 0.31, charge: " - " }),
        X: a("Cl", [at(-0.5, -1.25), at(-0.75, -1.35), at(1.5, -1.45)], {
          r: 0.38,
          charge: "  -",
        }),
        P: a("O", [at(1.35, 0.35), at(0.25, 0.05), at(0.25, -0.05)], {
          color: GOLD,
          r: 0.31,
          charge: " + ",
        }),
        p: a("H", [at(0.9, 0.85), at(0.35, 0.8), at(2.2, -1.1)], { r: 0.2 }),
        E: a("R", [at(2.6, 0.2), at(1.55, 0.3), at(1.55, 0.2)], {
          color: R,
          r: 0.44,
        }),
        Y: a("Pyridine", [at(3.1, 1.6), at(3.1, 1.4), at(3.05, -0.85)], {
          color: ATOM.N,
          r: 0.52,
          charge: "  +",
        }),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "212"],
        ["C", "X", "110"],
        ["P", "p", "110"],
        ["P", "E", "1"],
        ["C", "P", "011", NEW],
        ["Y", "p", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A faster way",
          text: "The carbon of ethanoyl chloride is very positive, so no acid catalyst is needed. Pyridine, a base, is added.",
          equation: "CH₃COCl + R–OH",
        },
        {
          f: 1,
          title: "Oxygen joins carbon",
          text: "The gold oxygen of the alcohol attacks. For a moment oxygen above carries a negative charge.",
        },
        {
          f: 2,
          title: "Chloride leaves",
          text: "C=O closes again and Cl⁻ is pushed out. Pyridine holds the H⁺, so HCl cannot do harm.",
          equation: "CH₃COCl + R–OH → CH₃COOR + HCl",
        },
      ],
      legend: [
        L.C,
        L.R,
        L.O,
        [GOLD, "Oxygen of the alcohol"],
        L.Cl,
        [ATOM.N, "Pyridine"],
      ],
      takeaway:
        "Acid anhydrides react in the same way and give a carboxylic acid instead of HCl.",
    }),
    mixed({
      id: "aspirin",
      label: "Aspirin",
      final: 2,
      view: { position: [0.6, 3, 10.4], target: [0.5, 2.1, 0] },
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          G: a("COOH", [corner(1, 2.15)], { color: BROWN, r: 0.48 }),
          O: a("O", [corner(0, 2)], { color: GOLD, r: 0.33 }),
          H: a("H", [at(0.4, 0.15), at(1.05, -0.95), at(2.2, -1.6)], {
            r: 0.2,
          }),
          C: a("C", [at(1.5, 0.5), at(0.85, 0.1), at(0.85, 0)], { r: 0.36 }),
          Q: a("O", [at(1.35, 1.65), at(0.75, 1.35), at(0.85, 1.25)], {
            r: 0.3,
          }),
          M: a("CH₃", [at(0.65, 0.95), at(1.85, 0.85), at(2.05, 0.3)], {
            r: 0.4,
          }),
          Z: a("CH₃COO", [at(2.55, 0.15), at(2, -0.95), at(2.75, -1.6)], {
            color: "#64748B",
            r: 0.55,
          }),
        },
        links: [
          ["r1", "G", "1"],
          ["r0", "O", "1"],
          ["O", "H", "1.0"],
          ["C", "Q", "2"],
          ["C", "M", "1"],
          ["C", "Z", "1.0"],
          ["O", "C", "0.1", NEW],
          ["Z", "H", "0.1", NEW],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Salicylic acid",
          text: "This ring holds a –COOH group and an –OH group. Acetic anhydride, on the right, carries two CH₃CO– groups.",
          equation: "Salicylic acid + (CH₃CO)₂O",
        },
        {
          f: 1,
          title: "The –OH group is acetylated",
          text: "Oxygen of the –OH group takes one CH₃CO– group. The rest of the anhydride takes the hydrogen.",
        },
        {
          f: 2,
          title: "Aspirin",
          text: "The new molecule is acetylsalicylic acid. It lowers pain, fever and swelling.",
          equation: "Aspirin + CH₃COOH",
        },
      ],
      labels: [["Acetyl group", ["C", 0.75, -0.6], [2], NEW]],
      legend: [
        L.C,
        [BROWN, "–COOH group"],
        [GOLD, "Oxygen of –OH"],
        L.O,
        L.H,
        L.bond,
      ],
      takeaway: "Putting CH₃CO– on a molecule is called acetylation.",
    }),
  ],
});

export default function Esterification() {
  return <Stage lab={lab} about={ABOUT["esterification"]} />;
}
