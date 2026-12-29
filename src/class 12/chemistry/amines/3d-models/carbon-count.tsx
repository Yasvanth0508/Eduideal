"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, GOLD, L, NEW } from "./bits";

export const lab = processLab({
  title: "Reducing C–N Compounds",
  badge: "3.2, 3.3 & 3.7 · ADDING HYDROGEN",
  view: { position: [0.1, 3.1, 8.9], target: [0, 2.2, 0] },
  readouts: (_, mode) => [
    ["Product", mode === "isocyanide" ? "2° amine" : "1° amine, ethanamine"],
    [
      "Carbon atoms",
      mode === "isocyanide" ? "3 before, 3 after" : "2 before, 2 after",
    ],
  ],
  modes: [
    reaction({
      id: "nitrile",
      label: "Nitrile",
      final: 2,
      atoms: {
        Me: {
          text: "CH₃",
          r: 0.42,
          at: [at(-2, 0), at(-1.95, 0.1), at(-1.85, 0.25)],
        },
        C: { text: "C", r: 0.36, at: [at(-0.6, 0)] },
        N: {
          text: "N",
          r: 0.36,
          at: [at(0.85, 0), at(0.85, 0), at(0.85, 0.25)],
        },
        Ha: { text: "H", at: [at(-0.3, 1.75), at(-0.6, 0.95), at(-0.85, 0.9)] },
        Hb: { text: "H", at: [at(0.3, 1.75), at(1.4, 0.75), at(1.45, 0.85)] },
        Hc: {
          text: "H",
          at: [at(-0.3, -1.6), at(-0.3, -1.5), at(-0.6, -0.95)],
        },
        Hd: { text: "H", at: [at(0.3, -1.6), at(0.3, -1.5), at(1.45, -0.4)] },
      },
      links: [
        ["Me", "C", "1"],
        ["C", "N", "321"],
        ["Ha", "Hb", "100"],
        ["Hc", "Hd", "110"],
        ["C", "Ha", "011", NEW],
        ["N", "Hb", "011", NEW],
        ["C", "Hc", "001", NEW],
        ["N", "Hd", "001", NEW],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "A triple bond to open",
          text: "In a nitrile, carbon and nitrogen are joined by three bonds. Two H₂ molecules wait nearby.",
          equation: "CH₃–C≡N",
        },
        {
          f: 1,
          title: "First H₂ adds",
          text: "One hydrogen joins carbon and one joins nitrogen. Three bonds become two.",
        },
        {
          f: 2,
          title: "Second H₂ adds",
          text: "Now carbon and nitrogen share one bond and nitrogen carries two hydrogens. The gold carbon is still in the product.",
          equation: "CH₃–C≡N + 2H₂ → CH₃–CH₂–NH₂",
        },
      ],
      labels: [
        ["Nitrile carbon stays", at(-0.6, -0.75), [0], GOLD],
        ["Ethanamine", at(0.3, -1.55), [2], ATOM.N],
      ],
      legend: [L.C, L.N, L.H, [GOLD, "Nitrile carbon"], L.bond],
      takeaway:
        "H₂/Ni, LiAlH₄ or Na/C₂H₅OH can do this. The nitrile carbon stays in the chain.",
    }),
    reaction({
      id: "amide",
      label: "Amide",
      final: 2,
      atoms: {
        Me: { text: "CH₃", r: 0.42, at: [at(-2, -0.1)] },
        C: { text: "C", r: 0.36, at: [at(-0.6, 0)] },
        N: { text: "NH₂", r: 0.4, color: ATOM.N, at: [at(0.85, -0.1)] },
        O: {
          text: "O",
          r: 0.3,
          at: [at(-0.6, 1.25), at(-0.1, 1.6), at(2.3, 1.45)],
        },
        Ha: { text: "H", at: [at(-1.6, 1.95), at(-0.75, 2), at(1.8, 0.95)] },
        Hb: { text: "H", at: [at(0.6, 1.95), at(0.5, 2), at(2.85, 0.95)] },
        Hc: {
          text: "H",
          at: [at(-1.4, -1.5), at(-1.05, -0.95), at(-0.95, 0.88)],
        },
        Hd: {
          text: "H",
          at: [at(0.3, -1.5), at(-0.15, -0.95), at(-0.6, -0.95)],
        },
      },
      links: [
        ["Me", "C", "1"],
        ["C", "N", "1"],
        ["C", "O", "2.0"],
        ["O", "Ha", "0.1", NEW],
        ["O", "Hb", "0.1", NEW],
        ["C", "Hc", "0.1", NEW],
        ["C", "Hd", "0.1", NEW],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "An amide has a C=O group",
          text: "LiAlH₄ supplies hydrogen, shown here as four H atoms around ethanamide.",
          equation: "CH₃–CO–NH₂",
        },
        {
          f: 1,
          title: "Oxygen is pulled out",
          text: "The C=O bond opens. Hydrogen moves to the carbon while oxygen starts to leave.",
        },
        {
          f: 2,
          title: "C=O becomes CH₂",
          text: "Oxygen leaves as water and two hydrogens take its place. No carbon is lost.",
          equation: "CH₃–CO–NH₂ + 4[H] → CH₃–CH₂–NH₂ + H₂O",
        },
      ],
      labels: [
        ["Carbonyl group", at(0.45, 1.2), [0], ATOM.O],
        ["CH₂", at(-0.6, -1.5), [2], GOLD],
        ["H₂O", ["O", 0, 0.58], [2], ATOM.water],
      ],
      legend: [L.C, L.N, L.O, L.H, L.bond],
      takeaway:
        "Reduction of an amide keeps every carbon. Compare this with the Hofmann bromamide reaction, which loses one.",
    }),
    reaction({
      id: "isocyanide",
      label: "Isocyanide",
      final: 2,
      atoms: {
        Et: { text: "C₂H₅", r: 0.44, at: [at(-1.9, 0)] },
        N: { text: "N", r: 0.36, charge: "+  ", at: [at(-0.45, 0)] },
        C: { text: "C", r: 0.36, charge: "-  ", at: [at(1, 0)] },
        Ha: {
          text: "H",
          at: [at(-0.75, 1.7), at(-0.45, 0.98), at(-0.45, 0.98)],
        },
        Hb: { text: "H", at: [at(-0.15, 1.7), at(1.2, 0.95), at(1.2, 0.95)] },
        Hc: { text: "H", at: [at(0.7, -1.6), at(0.7, -1.5), at(1.2, -0.95)] },
        Hd: { text: "H", at: [at(1.3, -1.6), at(1.3, -1.5), at(1.95, 0)] },
      },
      links: [
        ["Et", "N", "1"],
        ["N", "C", "321"],
        ["Ha", "Hb", "100"],
        ["Hc", "Hd", "110"],
        ["N", "Ha", "011", NEW],
        ["C", "Hb", "011", NEW],
        ["C", "Hc", "001", NEW],
        ["C", "Hd", "001", NEW],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "Nitrogen sits in the middle",
          text: "In an isocyanide the alkyl group is on nitrogen and the last carbon hangs on the other side.",
          equation: "CH₃CH₂–N≡C",
        },
        {
          f: 1,
          title: "Hydrogen adds",
          text: "The bond between N and C opens step by step.",
        },
        {
          f: 2,
          title: "A secondary amine",
          text: "The end carbon becomes CH₃. Nitrogen now has two carbon groups and one hydrogen, so this is a 2° amine.",
          equation: "CH₃CH₂–NH–CH₃",
        },
      ],
      labels: [
        ["New CH₃ group", at(1.2, -1.5), [2], GOLD],
        ["Only one N–H", at(-0.45, 1.5), [2], ATOM.N],
      ],
      legend: [L.C, L.N, L.H, L.bond],
      takeaway:
        "Nitriles give 1° amines. Isocyanides give 2° amines because carbon is on both sides of nitrogen.",
    }),
  ],
});

export default function CarbonCount() {
  return <Stage lab={lab} about={ABOUT["carbon-count"]} />;
}
