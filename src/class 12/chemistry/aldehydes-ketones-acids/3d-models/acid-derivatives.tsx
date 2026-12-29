"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  hotplate,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Replacing –OH in Carboxylic Acids",
  badge: "10.4 · ANHYDRIDE, CHLORIDE, AMIDE",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "anhydride",
      label: "Anhydride",
      final: 2,
      atoms: {
        A: a("CH₃", [at(-3.4, -0.4), at(-2.95, -0.4), at(-2.65, -0.6)], {
          r: 0.44,
        }),
        C: a("C", [at(-2.2, 0), at(-1.75, 0), at(-1.4, -0.25)], { r: 0.4 }),
        O: a("O", [at(-2.2, 1.35), at(-1.75, 1.35), at(-1.7, 1.05)], {
          r: 0.36,
        }),
        P: a("O", [at(-1.05, -0.6), at(-0.55, -0.6), at(0, -0.75)], {
          r: 0.36,
          color: GOLD,
        }),
        p: a("H", [at(-0.45, -0.9), at(-0.1, -1.3), at(-0.45, 1.2)], {
          r: 0.22,
        }),
        B: a("CH₃", [at(3.4, -0.4), at(2.95, -0.4), at(2.65, -0.6)], {
          r: 0.44,
        }),
        D: a("C", [at(2.2, 0), at(1.75, 0), at(1.4, -0.25)], { r: 0.4 }),
        S: a("O", [at(2.2, 1.35), at(1.75, 1.35), at(1.7, 1.05)], { r: 0.36 }),
        Q: a("O", [at(1.05, -0.6), at(0.65, -0.95), at(0, 1.55)], {
          r: 0.36,
          color: ATOM.water,
        }),
        q: a("H", [at(0.45, -0.9), at(0.95, -1.6), at(0.45, 1.2)], { r: 0.22 }),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "2"],
        ["C", "P", "1"],
        ["P", "p", "1.0"],
        ["B", "D", "1"],
        ["D", "S", "2"],
        ["D", "Q", "1.0"],
        ["Q", "q", "1"],
        ["Q", "p", "0.1"],
        ["D", "P", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Two molecules of ethanoic acid",
          text: "They are heated with P₂O₅, which takes away water.",
          equation: "2CH₃COOH",
        },
        {
          f: 1,
          title: "They come together",
          text: "One molecule loses –OH, in blue. The other loses only H.",
        },
        {
          f: 2,
          title: "Ethanoic anhydride",
          text: "The gold oxygen now joins the two halves. Water has been removed.",
          equation: "2CH₃COOH → (CH₃CO)₂O + H₂O",
        },
      ],
      legend: [
        L.C,
        L.O,
        [GOLD, "Oxygen that joins the halves"],
        [ATOM.water, "Oxygen that leaves as water"],
        L.bond,
      ],
      takeaway: "Anhydride means without water.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.7);
        return (_, u) => heat(Math.min(1, u));
      },
    }),
    reaction({
      id: "chloride",
      label: "Acid chloride",
      final: 3,
      atoms: {
        R: a(
          "R",
          [at(-3.1, -0.35), at(-2.8, -0.35), at(-2.8, -0.35), at(-3, -0.35)],
          { color: R, r: 0.44 },
        ),
        C: a("C", [at(-1.95, 0), at(-1.65, 0), at(-1.65, 0), at(-1.85, 0)], {
          r: 0.4,
        }),
        O: a(
          "O",
          [at(-1.95, 1.35), at(-1.65, 1.35), at(-1.65, 1.35), at(-1.85, 1.35)],
          { r: 0.36 },
        ),
        Q: a(
          "O",
          [at(-0.85, -0.65), at(-0.5, -0.55), at(-0.1, -0.35), at(1.15, 0.75)],
          { r: 0.36, color: GOLD },
        ),
        q: a(
          "H",
          [at(-0.25, -1), at(-0.15, -1.25), at(0.85, -1.65), at(2.6, -1.1)],
          { r: 0.22 },
        ),
        S: a(
          "S",
          [at(1.4, 0.2), at(0.75, 0.15), at(1.05, 0.25), at(1.9, 1.35)],
          { color: HUE.S, r: 0.44 },
        ),
        P: a(
          "O",
          [at(1.4, 1.5), at(0.85, 1.5), at(1.15, 1.6), at(2.65, 0.75)],
          { r: 0.34 },
        ),
        X: a(
          "Cl",
          [at(2.5, -0.3), at(1.95, -0.05), at(1.55, -1.45), at(3.25, -1.05)],
          { r: 0.4 },
        ),
        Y: a(
          "Cl",
          [at(0.95, -1), at(0.65, -1.45), at(-0.9, -1.4), at(-0.75, -0.7)],
          { r: 0.4 },
        ),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "2"],
        ["C", "Q", "11.0"],
        ["Q", "q", "1.00"],
        ["Q", "S", "0112"],
        ["S", "P", "2222"],
        ["S", "X", "1.00"],
        ["S", "Y", "1.00"],
        ["q", "X", "0011"],
        ["C", "Y", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "An acid and thionyl chloride",
          text: "SOCl₂ has sulphur in the centre with one oxygen and two chlorines.",
          equation: "R–COOH + SOCl₂",
        },
        {
          f: 1,
          title: "The –OH oxygen bonds to sulphur",
          text: "This makes –OH easy to remove. A chlorine and the hydrogen come free.",
        },
        {
          f: 2,
          title: "Chloride moves to carbon",
          text: "HCl has formed. The other chlorine takes the place of the gold oxygen.",
        },
        {
          f: 3,
          title: "Acid chloride and two gases",
          text: "SO₂ and HCl escape as gases, so pure acid chloride is left.",
          equation: "R–COOH + SOCl₂ → R–COCl + SO₂↑ + HCl↑",
        },
      ],
      legend: [L.R, L.C, L.O, [GOLD, "Oxygen of –OH"], L.S, L.Cl, L.bond],
      takeaway:
        "PCl₅ and PCl₃ also work, but their by-products are harder to remove.",
      labels: [
        ["SO₂", at(1.9, 2.02), [3], HUE.S],
        ["HCl", at(2.9, -1.7), [3], HUE.Cl],
        ["Acid chloride", at(-2.6, -1.25), [3], NEW],
      ],
    }),
    reaction({
      id: "amide",
      label: "Amide",
      final: 3,
      atoms: {
        A: a("CH₃", [at(-2.6, -0.35)], { r: 0.44 }),
        C: a("C", [at(-1.4, 0)], { r: 0.4 }),
        O: a("O", [at(-1.4, 1.35)], { r: 0.36 }),
        Q: a(
          "O",
          [at(-0.3, -0.65), at(-0.3, -0.65), at(-0.3, -0.65), at(2.4, 1.1)],
          { r: 0.36, color: ATOM.water, charge: " -- " },
        ),
        q: a(
          "H",
          [at(0.35, -0.95), at(1.2, -0.45), at(1.1, -0.45), at(1.85, 1.5)],
          { r: 0.22 },
        ),
        N: a("N", [at(2.4, 0.1), at(2, 0), at(1.85, 0), at(-0.15, -0.6)], {
          r: 0.4,
          charge: " ++ ",
        }),
        n1: a("H", [at(2.6, 1), at(2.2, 0.9), at(2.05, 0.9), at(2.9, 1.5)], {
          r: 0.22,
        }),
        n2: a("H", [at(3.2, -0.3), at(2.85, 0), at(2.7, 0), at(0.75, -0.25)], {
          r: 0.22,
        }),
        n3: a(
          "H",
          [at(2.1, -0.75), at(2.1, -0.9), at(1.95, -0.9), at(-0.05, -1.55)],
          { r: 0.22 },
        ),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "2"],
        ["C", "Q", "1110"],
        ["Q", "q", "1001"],
        ["N", "q", "0110", NEW],
        ["N", "n1", "1110"],
        ["N", "n2", "1"],
        ["N", "n3", "1"],
        ["Q", "n1", "0001"],
        ["C", "N", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Ethanoic acid and ammonia",
          text: "The acid has a hydrogen to give. Ammonia has a lone pair to take it.",
          equation: "CH₃COOH + NH₃",
        },
        {
          f: 1,
          title: "First a salt",
          text: "H⁺ moves to nitrogen. Ammonium ethanoate is held together by opposite charges.",
          equation: "CH₃COO⁻ NH₄⁺",
        },
        {
          f: 2,
          title: "Heat the salt",
          text: "Strong heating drives out a water molecule.",
        },
        {
          f: 3,
          title: "Ethanamide",
          text: "Nitrogen is now bonded directly to the carbonyl carbon.",
          equation: "CH₃CONH₂ + H₂O",
        },
      ],
      legend: [
        L.C,
        L.O,
        [ATOM.water, "Oxygen that leaves as water"],
        L.N,
        L.H,
        L.bond,
      ],
      takeaway:
        "Phthalic acid reacts in the same way and finally gives the cyclic phthalimide.",
      labels: [
        ["Water", at(2.4, 0.5), [3], ATOM.water],
        ["Ethanamide", at(-1.9, -1.35), [3], NEW],
      ],
      extra(kit) {
        const heat = hotplate(kit, 0, 1.7);
        return (_, u) => heat(Math.max(0, Math.min(1, u - 1)));
      },
    }),
  ],
});

export default function AcidDerivatives() {
  return <Stage lab={lab} about={ABOUT["acid-derivatives"]} />;
}
