"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  columns,
  hexagon,
  kekule,
  L,
  mixed,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const up = hexagon(at(0, -0.4), 1, 90);
/** Approximate pKₐ values, NCERT Table 7.3 for the phenols and ethanol. */
const LADDER = [
  { name: "p-Nitrophenol", pka: 7.1, color: "#C0222E" },
  { name: "Phenol", pka: 10, color: "#E98A15" },
  { name: "p-Cresol", pka: 10.2, color: "#E98A15" },
  { name: "Water", pka: 15.7, color: "#3FA7E8" },
  { name: "Ethanol", pka: 15.9, color: "#94A3B8" },
];

export const lab = processLab({
  title: "Why Phenol Is a Stronger Acid",
  badge: "6.4–6.5 · ACID STRENGTH",
  view: { position: [0.3, 3, 8.4], target: [0, 2.25, 0] },
  readouts: ({ go }, mode) =>
    mode === "ladder"
      ? LADDER.map(({ name, pka }) => [name, `pK_a ${pka}`])
      : mode === "alkoxide"
        ? [["Charge on oxygen", "Pushed back by CH₃ groups"]]
        : [
            ["Negative charge", go < 20 ? "On oxygen" : "Shared with the ring"],
            ["Places that share it", "Ortho, para, ortho"],
          ],
  modes: [
    mixed({
      id: "phenoxide",
      label: "Phenoxide",
      final: 3,
      atoms: {
        ...kekule("r", up, ["A"]).atoms,
        O: a("O", [up(0, 2)], { r: 0.4, charge: "-   " }),
        r1: a("", [up(1)], { r: 0.18, charge: "   -" }),
        r3: a("", [up(3)], { r: 0.18, charge: "  - " }),
        r5: a("", [up(5)], { r: 0.18, charge: " -  " }),
      },
      links: [
        ["O", "r0", "1222"],
        ["r0", "r1", "2111"],
        ["r1", "r2", "1221"],
        ["r2", "r3", "2112"],
        ["r3", "r4", "1211"],
        ["r4", "r5", "2122"],
        ["r5", "r0", "1111"],
      ],
      glow: [
        ["O", "1000"],
        ["r5", "0100"],
        ["r3", "0010"],
        ["r1", "0001"],
      ],
      steps: [
        {
          f: 0,
          title: "Phenol has lost H⁺",
          text: "Oxygen is left with a negative charge. If this charge stayed in one place, the ion would be unstable.",
          equation: "C₆H₅O⁻",
        },
        {
          f: 1,
          title: "The charge moves into the ring",
          text: "Oxygen forms a double bond with the ring and an ortho carbon becomes negative.",
        },
        {
          f: 2,
          title: "Then to para",
          text: "The double bonds shift and the charge reaches the para carbon.",
        },
        {
          f: 3,
          title: "Shared by four atoms",
          text: "The charge is spread over oxygen and three ring carbons. A spread-out charge is stable, so phenol lets go of H⁺ more easily.",
        },
      ],
      labels: [
        ["Ortho", ["r5", 0.95, 0.1], [1], "#1D4ED8"],
        ["Para", ["r3", 0.95, 0], [2], "#1D4ED8"],
        ["Ortho", ["r1", -0.95, 0.1], [3], "#1D4ED8"],
      ],
      legend: [
        L.C,
        L.O,
        ["#1D4ED8", "Negative charge"],
        ["#E9B21E", "Atom carrying it"],
      ],
      takeaway: "Phenoxide is stabilised by resonance. An alkoxide ion is not.",
    }),
    reaction({
      id: "alkoxide",
      label: "Alkoxides",
      final: 2,
      view: { position: [0.3, 3, 7.6], target: [0, 2.1, 0] },
      atoms: {
        C: a("C", [at(-0.35, 0)], { r: 0.38 }),
        O: a("O", [at(1.1, 0)], { r: 0.38, charge: "-" }),
        A: a("CH₃", [at(-1.35, -0.9)], { color: R, r: 0.42 }),
        h: a("H", [at(-0.55, 1.05), 0, 0], { r: 0.22 }),
        B: a("CH₃", [0, at(-0.55, 1.3), at(-0.55, 1.3)], { color: R, r: 0.42 }),
        k: a("H", [at(-1.35, 0.4, 0.6), at(-1.35, 0.4, 0.6), 0], { r: 0.22 }),
        D: a("CH₃", [0, 0, at(-1.6, 0.35, 0.7)], { color: R, r: 0.42 }),
      },
      links: [
        ["C", "O", "1"],
        ["C", "A", "1"],
        ["C", "h", "1"],
        ["C", "B", "1"],
        ["C", "k", "1"],
        ["C", "D", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "Ethoxide, from a 1° alcohol",
          text: "The charge cannot leave oxygen, because there is no ring to share it. One alkyl group pushes electrons towards it.",
          equation: "CH₃CH₂O⁻",
        },
        {
          f: 1,
          title: "Two alkyl groups",
          text: "More electrons are pushed towards an oxygen that already has too many. The ion is less stable.",
        },
        {
          f: 2,
          title: "Three alkyl groups",
          text: "The tert-butoxide ion is the least stable of the three, so a 3° alcohol is the weakest acid.",
          equation: "Acidity: 1° > 2° > 3°",
        },
      ],
      legend: [L.C, L.R, L.O, L.H, ["#1D4ED8", "Negative charge"]],
      takeaway:
        "Alkyl groups (+I effect) make alcohols weaker acids than water.",
    }),
    reaction({
      id: "ladder",
      label: "Compare pKₐ",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.5, 10], target: [0, 1.9, 0] },
      steps: [
        {
          f: 0,
          title: "A short bar means a strong acid",
          text: "The bars show pKₐ. Phenol is about a million times more acidic than ethanol.",
          equation: "pK_a = −log K_a",
        },
        {
          f: 1,
          title: "Groups on the ring matter",
          text: "NO₂ pulls electrons and helps to hold the charge, so p-nitrophenol is stronger. CH₃ pushes electrons, so p-cresol is slightly weaker than phenol.",
        },
      ],
      legend: [
        ["#C0222E", "Electron-withdrawing group"],
        ["#E98A15", "Phenols"],
        ["#94A3B8", "Alcohol"],
      ],
      takeaway:
        "Lower pK_a means stronger acid. Phenols > water > most alcohols.",
      extra(kit) {
        const show = columns(
          kit,
          LADDER.map(({ name, pka, color }) => ({
            name,
            value: String(pka),
            share: pka / 17,
            color,
          })),
          { gap: 1.75, height: 3, radius: 0.36 },
        );
        return () => show();
      },
    }),
  ],
});

export default function AcidStrength() {
  return <Stage lab={lab} about={ABOUT["acid-strength"]} />;
}
