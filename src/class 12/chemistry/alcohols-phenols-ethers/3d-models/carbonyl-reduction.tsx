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
  METAL,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Reducing C=O to an Alcohol",
  badge: "3.2 · ADDING HYDROGEN",
  view: { position: [0.1, 3.1, 9], target: [0, 2.2, 0] },
  readouts: (_, mode) => [
    [
      "Gives",
      {
        aldehyde: "1° alcohol",
        ketone: "2° alcohol",
        acid: "1° alcohol and water",
        ester: "Two alcohols",
      }[mode] ?? "",
    ],
    [
      "Reagent",
      {
        aldehyde: "H₂ with Pt, Pd or Ni",
        ketone: "NaBH₄ or LiAlH₄",
        acid: "LiAlH₄, then water",
        ester: "LiAlH₄ or H₂ and catalyst",
      }[mode] ?? "",
    ],
  ],
  modes: [
    reaction({
      id: "aldehyde",
      label: "Aldehyde",
      final: 2,
      atoms: {
        R: a("R", [at(-1.8, 0.1), at(-1.8, 0), at(-1.8, 0.3)], {
          color: R,
          r: 0.44,
        }),
        C: a("CH", [at(-0.35, 0.1), at(-0.35, 0), at(-0.35, 0.3)], { r: 0.4 }),
        O: a("O", [at(1, 0.6), at(0.95, 0.35), at(1, 0.6)], { r: 0.33 }),
        Ha: a("H", [at(-0.3, 1.9), at(-0.35, -1), at(-0.35, 1.3)], { r: 0.21 }),
        Hb: a("H", [at(0.3, 1.9), at(0.95, -1), at(1.75, 0.15)], { r: 0.21 }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "221"],
        ["Ha", "Hb", "100"],
        ["C", "Ha", "0.1", NEW],
        ["O", "Hb", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "An aldehyde and hydrogen",
          text: "The aldehyde has a C=O double bond. H₂ is passed over a platinum, palladium or nickel surface.",
          equation: "R–CHO + H₂",
        },
        {
          f: 1,
          title: "Hydrogen splits on the metal",
          text: "The metal holds the hydrogen atoms apart and brings them close to C=O.",
        },
        {
          f: 2,
          title: "One H on each atom",
          text: "One hydrogen joins carbon and one joins oxygen. The double bond becomes single.",
          equation: "R–CHO + H₂ → R–CH₂OH",
        },
      ],
      legend: [L.R, L.C, L.O, L.H, ["#94A3B8", "Metal catalyst"], L.bond],
      takeaway: "Aldehydes always give primary alcohols.",
      extra(kit) {
        kit.box([3.6, 0.26, 1.5], kit.metal("#94A3B8"), [0.2, 0.62, 0]);
        kit.box([3.2, 0.5, 1.2], kit.material("#64748B"), [0.2, 0.25, 0]);
        kit.label("Pt, Pd or Ni", [0.2, 0.42, 0.95]);
        return () => undefined;
      },
    }),
    reaction({
      id: "ketone",
      label: "Ketone",
      final: 2,
      atoms: {
        R: a("R", [at(-1.3, -0.7)], { color: R, r: 0.42 }),
        S: a("R′", [at(1.3, -0.7)], { color: R, r: 0.42 }),
        C: a("C", [at(0, 0)], { r: 0.38 }),
        O: a("O", [at(0, 1.3)], { r: 0.33, charge: " - " }),
        H: a("H", [at(-2.3, 0.7), at(-0.6, -1.1, 0.5)], {
          r: 0.21,
          charge: "-  ",
        }),
        B: a("BH₃", [at(-3.1, 1), at(-3.1, 1)], { color: METAL.B, r: 0.44 }),
        K: a("H", [at(2.35, 1.1), at(2.2, 1.35), at(0.8, 1.6)], { r: 0.21 }),
        W: a("OH", [at(3.1, 1.35), at(2.95, 1.6), at(3.1, 1.2)], {
          color: ATOM.water,
          r: 0.38,
          charge: "  -",
        }),
      },
      links: [
        ["C", "R", "1"],
        ["C", "S", "1"],
        ["C", "O", "211"],
        ["B", "H", "100"],
        ["C", "H", "011", NEW],
        ["K", "W", "110"],
        ["O", "K", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A ketone and NaBH₄",
          text: "The borohydride ion carries hydrogen with a negative charge, a hydride. The carbon of C=O is slightly positive.",
          equation: "R–CO–R′ + NaBH₄",
        },
        {
          f: 1,
          title: "Hydride goes to carbon",
          text: "H⁻ bonds to carbon and pushes one pair of the double bond onto oxygen, which becomes negative.",
        },
        {
          f: 2,
          title: "Water finishes the job",
          text: "Oxygen takes a hydrogen from water. The –OH carbon is attached to two carbons, so the alcohol is secondary.",
          equation: "R–CH(OH)–R′",
        },
      ],
      legend: [L.R, L.C, L.O, L.H, [METAL.B, "Borohydride"], L.bond],
      takeaway:
        "Ketones always give secondary alcohols. NaBH₄ does not reduce esters or acids.",
    }),
    reaction({
      id: "acid",
      label: "Carboxylic acid",
      final: 2,
      atoms: {
        R: a("R", [at(-1.9, -0.1)], { color: R, r: 0.44 }),
        C: a("C", [at(-0.5, 0)], { r: 0.38 }),
        Q: a("O", [at(-0.5, 1.3), at(0.05, 1.6), at(2.3, 1.4)], { r: 0.31 }),
        O: a("OH", [at(0.85, -0.45)], { color: ATOM.O, r: 0.38 }),
        h1: a("H", [at(-1.6, 2), at(-0.65, 2.05), at(1.75, 0.95)], { r: 0.2 }),
        h2: a("H", [at(0.8, 2), at(0.65, 2.05), at(2.85, 0.95)], { r: 0.2 }),
        h3: a("H", [at(-1.6, -1.5), at(-1, -1.05), at(-0.85, 0.95)], {
          r: 0.2,
        }),
        h4: a("H", [at(-0.1, -1.6), at(-0.15, -1.05), at(-0.5, -1.05)], {
          r: 0.2,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "1"],
        ["C", "Q", "2.0"],
        ["Q", "h1", "0.1", NEW],
        ["Q", "h2", "0.1", NEW],
        ["C", "h3", "0.1", NEW],
        ["C", "h4", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A strong reducing agent",
          text: "LiAlH₄ supplies hydrogen, drawn here as four H atoms.",
          equation: "R–COOH + 4[H]",
        },
        {
          f: 1,
          title: "C=O opens",
          text: "Two hydrogens go to carbon while two pull the oxygen away.",
        },
        {
          f: 2,
          title: "A primary alcohol",
          text: "C=O has become CH₂ and one water molecule is left.",
          equation: "R–COOH + 4[H] → R–CH₂OH + H₂O",
        },
      ],
      labels: [["Water", ["Q", 0, 0.58], [2], ATOM.water]],
      legend: [L.R, L.C, L.O, L.H, L.bond],
      takeaway:
        "Acids need LiAlH₄. It is costly, so industry turns acids into esters and uses H₂ with a catalyst.",
    }),
    reaction({
      id: "ester",
      label: "Ester",
      final: 2,
      atoms: {
        R: a("R", [at(-2.4, -0.1), at(-2.5, -0.1), at(-2.9, -0.1)], {
          color: R,
          r: 0.42,
        }),
        C: a("C", [at(-1, 0), at(-1.1, 0), at(-1.5, 0)], { r: 0.38 }),
        Q: a("O", [at(-1, 1.3), at(-1.1, 1.3), at(-1.5, 1.3)], { r: 0.31 }),
        O: a("O", [at(0.3, -0.45), at(0.75, -0.4), at(1.4, 0)], { r: 0.31 }),
        S: a("R′", [at(1.6, 0), at(2.05, 0), at(2.75, 0)], {
          color: "#B4532A",
          r: 0.42,
        }),
        h1: a("H", [at(-0.6, 2.1), at(-0.5, 1.9), at(-0.75, 1.65)], { r: 0.2 }),
        h2: a("H", [at(0.8, 1.6), at(0.7, 0.5), at(0.85, 0.7)], { r: 0.2 }),
        h3: a("H", [at(-2.1, -1.55), at(-1.6, -1.1), at(-1.95, -1.05)], {
          r: 0.2,
        }),
        h4: a("H", [at(-0.7, -1.6), at(-0.5, -1), at(-0.85, -0.95)], {
          r: 0.2,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "Q", "211"],
        ["C", "O", "1.0"],
        ["O", "S", "1"],
        ["Q", "h1", "0.1", NEW],
        ["O", "h2", "0.1", NEW],
        ["C", "h3", "0.1", NEW],
        ["C", "h4", "0.1", NEW],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "An ester has two halves",
          text: "The green half comes from the acid and the brown half from an alcohol.",
          equation: "R–COO–R′ + 4[H]",
        },
        {
          f: 1,
          title: "The C–O bond between them breaks",
          text: "Hydrogen adds to both sides of the break and to C=O.",
        },
        {
          f: 2,
          title: "Two alcohols",
          text: "Each half leaves as its own alcohol.",
          equation: "R–COO–R′ → R–CH₂OH + R′–OH",
        },
      ],
      legend: [
        L.R,
        ["#B4532A", "Group R′"],
        L.O,
        L.H,
        [GOLD, "C=O carbon"],
        L.bond,
      ],
      takeaway: "One ester gives two alcohol molecules.",
    }),
  ],
});

export default function CarbonylReduction() {
  return <Stage lab={lab} about={ABOUT["carbonyl-reduction"]} />;
}
