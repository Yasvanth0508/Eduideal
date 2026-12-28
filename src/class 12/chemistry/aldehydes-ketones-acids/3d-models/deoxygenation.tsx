"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  gas,
  GOLD,
  hotplate,
  L,
  METAL,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Removing Oxygen: C=O to CH₂",
  badge: "7.2 · CLEMMENSEN AND WOLFF–KISHNER",
  view: { position: [0.1, 3.1, 8.9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "clemmensen",
      label: "Clemmensen",
      final: 2,
      atoms: {
        A: a("R", [at(-1.6, -0.15), at(-1.55, -0.2), at(-1.6, 0.25)], {
          color: R,
          r: 0.44,
        }),
        B: a("R′", [at(1.6, -0.15), at(1.55, -0.2), at(1.6, 0.25)], {
          color: R,
          r: 0.44,
        }),
        C: a("C", [at(0, 0.3), at(0, 0.1), at(0, 0.8)], { r: 0.42 }),
        O: a("O", [at(0, 1.65), at(0, 1.5), at(2.6, 1.45)], { r: 0.36 }),
        h1: a("H", [at(-2.9, 1.2), at(-0.65, -0.95), at(-0.6, 1.55, 0.2)], {
          r: 0.22,
          color: GOLD,
        }),
        h2: a("H", [at(-2.4, 1.6), at(0.65, -0.95), at(0.6, 1.55, 0.2)], {
          r: 0.22,
          color: GOLD,
        }),
        h3: a("H", [at(2.4, 1.6), at(-0.6, 1.85), at(2.1, 1.85)], { r: 0.22 }),
        h4: a("H", [at(2.9, 1.2), at(0.6, 1.85), at(3.1, 1.85)], { r: 0.22 }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2.0"],
        ["C", "h1", "0.1", NEW],
        ["C", "h2", "0.1", NEW],
        ["O", "h3", "0.1", NEW],
        ["O", "h4", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A ketone on zinc amalgam",
          text: "Zinc covered with mercury is used with concentrated HCl. Four hydrogens are needed.",
          equation: "R–CO–R′ + 4[H]",
        },
        {
          f: 1,
          title: "Zinc supplies the electrons",
          text: "Two gold hydrogens go to carbon. Two others pull the oxygen away.",
        },
        {
          f: 2,
          title: "A CH₂ group",
          text: "Oxygen leaves as water and C=O has become CH₂.",
          equation: "R–CH₂–R′ + H₂O",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        [GOLD, "Hydrogen that stays on carbon"],
        ["#8FA0B5", "Zinc amalgam"],
        L.bond,
      ],
      takeaway:
        "Clemmensen uses strong acid, so it is chosen for compounds that are not harmed by acid.",
      labels: [["Water", at(2.6, 0.85), [2], ATOM.water]],
      extra(kit) {
        kit.box([5.4, 0.5, 1.5], kit.metal("#8FA0B5"), [0, 0.42, 0]);
        kit.label("Zn(Hg) in conc. HCl", [0, 0.4, 0.95], { tone: METAL.Zn });
        return () => undefined;
      },
    }),
    reaction({
      id: "wolff",
      label: "Wolff–Kishner",
      final: 3,
      atoms: {
        A: a(
          "R",
          [at(-1.6, -0.9), at(-1.6, -0.9), at(-1.6, -0.9), at(-1.5, -0.75)],
          { color: R, r: 0.44 },
        ),
        B: a(
          "R′",
          [at(-1.6, 0.9), at(-1.6, 0.9), at(-1.6, 0.9), at(1.5, -0.75)],
          { color: R, r: 0.44 },
        ),
        C: a("C", [at(-0.85, 0), at(-0.85, 0), at(-0.85, 0), at(0, -0.1)], {
          r: 0.42,
        }),
        O: a("O", [at(0.5, 0), at(2.3, 1.4), 0, 0], { r: 0.36 }),
        N1: a("N", [at(1.75, -0.5), at(0.5, 0), at(0.5, 0), at(-0.4, 1.6)], {
          r: 0.37,
        }),
        N2: a(
          "N",
          [at(2.75, -0.9), at(1.55, -0.6), at(1.55, -0.6), at(0.4, 1.6)],
          { r: 0.37 },
        ),
        w1: a("H", [at(1.5, 0.2), at(1.85, 1.8), 0, 0], { r: 0.21 }),
        w2: a("H", [at(1.3, -1.05), at(2.8, 1.8), 0, 0], { r: 0.21 }),
        h1: a(
          "H",
          [
            at(3.3, -0.45),
            at(2.15, -0.15),
            at(2.15, -0.15),
            at(-0.45, -1.05, 0.3),
          ],
          { r: 0.22, color: GOLD },
        ),
        h2: a(
          "H",
          [at(3, -1.5), at(1.75, -1.25), at(1.75, -1.25), at(0.45, -1.05, 0.3)],
          { r: 0.22, color: GOLD },
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "2000"],
        ["N1", "N2", "1113"],
        ["N1", "w1", "1000"],
        ["N1", "w2", "1000"],
        ["N2", "h1", "1110"],
        ["N2", "h2", "1110"],
        ["C", "N1", "0220", NEW],
        ["O", "w1", "0100"],
        ["O", "w2", "0100"],
        ["C", "h1", "0001", NEW],
        ["C", "h2", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A ketone and hydrazine",
          text: "Hydrazine, H₂N–NH₂, has two joined nitrogen atoms.",
          equation: "R–CO–R′ + NH₂NH₂",
        },
        {
          f: 1,
          title: "A hydrazone forms",
          text: "C=O changes to C=N and water leaves.",
          equation: "R₂C=N–NH₂ + H₂O",
        },
        {
          f: 2,
          title: "Heat with KOH in glycol",
          text: "The strong base takes hydrogen from nitrogen and gives it to carbon.",
        },
        {
          f: 3,
          title: "Nitrogen gas escapes",
          text: "The two nitrogen atoms leave as N₂, which is very stable. The gold hydrogens are now on carbon.",
          equation: "R–CH₂–R′ + N₂↑",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        L.N,
        [GOLD, "Hydrogens that move to carbon"],
        L.bond,
      ],
      takeaway:
        "Wolff–Kishner uses strong base, so it is chosen for compounds that are not harmed by base.",
      labels: [
        ["N₂", at(1, 1.6), [3], ATOM.N],
        ["Water", at(3.1, 1.4), [1], ATOM.water],
      ],
      extra(kit) {
        const heat = hotplate(kit, 0, 1.7);
        const rise = gas(kit, [2.4, 1, 0]);
        return ({ t }, u) => {
          heat(Math.max(0, Math.min(1, u - 1)));
          rise(t, u > 2.6);
        };
      },
    }),
  ],
});

export default function Deoxygenation() {
  return <Stage lab={lab} about={ABOUT["deoxygenation"]} />;
}
