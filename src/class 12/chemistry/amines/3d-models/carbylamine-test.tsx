"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth, type Kit } from "../../electrochemistry/3d-models/kit";
import {
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { at, HUE, hotplate, L, NEW, R } from "./bits";

const heater = (kit: Kit) => {
  const heat = hotplate(kit, 0, 1.4);
  kit.label("Heat with ethanolic KOH", [2.6, 0.3, 0.4], { tone: "#F2590D" });
  return (_: unknown, u: number) => heat(smooth(u, 0.1, 0.9));
};

export const lab = processLab({
  title: "Carbylamine Test",
  badge: "8.1 · TEST FOR 1° AMINES",
  view: { position: [0.1, 3.2, 9.3], target: [0, 2.15, 0] },
  readouts: ({ go }, mode) => [
    [
      "Smell",
      mode === "primary"
        ? go > 85
          ? "Foul · isocyanide formed"
          : "None yet"
        : "No foul smell",
    ],
    ["Test result", mode === "primary" ? "Positive for 1° amine" : "Negative"],
  ],
  modes: [
    reaction({
      id: "primary",
      label: "1° amine",
      final: 3,
      atoms: {
        Rr: {
          text: "R",
          color: R,
          r: 0.42,
          at: [at(-2.7, 0), at(-2.7, 0), at(-2.1, 0), at(-1.7, 0)],
        },
        N: {
          text: "N",
          r: 0.36,
          charge: "  ++",
          at: [at(-1.45, 0), at(-1.45, 0), at(-0.85, 0), at(-0.4, 0)],
        },
        H1: {
          text: "H",
          at: [at(-1.2, 0.85), at(-1.2, 0.85), at(-0.85, 0.95), at(1.35, 1.45)],
        },
        H2: {
          text: "H",
          at: [
            at(-1.2, -0.85),
            at(-1.2, -0.85),
            at(-0.85, -0.95),
            at(1.35, -1.35),
          ],
        },
        C: {
          text: "C",
          r: 0.36,
          charge: "  --",
          at: [at(1.35, 0), at(1.1, 0), at(0.45, 0), at(0.95, 0)],
        },
        H3: { text: "H", at: [at(0.6, 0.75), at(2.1, 1.65), 0, 0] },
        Ca: {
          text: "Cl",
          r: 0.36,
          at: [at(1.95, 1.05), at(1.75, 0.95), at(1.15, 0.95), at(1.95, 1.45)],
        },
        Cb: {
          text: "Cl",
          r: 0.36,
          at: [
            at(1.95, -1.05),
            at(1.75, -0.95),
            at(1.15, -0.95),
            at(1.95, -1.35),
          ],
        },
        Cc: {
          text: "Cl",
          r: 0.36,
          charge: " -  ",
          at: [at(2.6, 0), at(3.1, 0), 0, 0],
        },
        B: {
          text: "OH",
          r: 0.33,
          at: [at(0.6, 1.75), at(2.7, 1.75), 0, 0],
          charge: "-   ",
        },
      },
      links: [
        ["Rr", "N", "1"],
        ["N", "H1", "1110"],
        ["N", "H2", "1110"],
        ["C", "H3", "1000"],
        ["C", "Ca", "1110"],
        ["C", "Cb", "1110"],
        ["C", "Cc", "1000"],
        ["B", "H3", "0100", NEW],
        ["N", "C", "0013", NEW],
        ["H1", "Ca", "0001"],
        ["H2", "Cb", "0001"],
      ],
      pairs: [["N", [1, 0], "1100"]],
      steps: [
        {
          f: 0,
          title: "Primary amine and chloroform",
          text: "The amine has two N–H hydrogens. Chloroform and ethanolic KOH are added and the mixture is heated.",
          equation: "R–NH₂ + CHCl₃ + 3KOH",
        },
        {
          f: 1,
          title: "KOH prepares the reagent",
          text: "OH⁻ removes hydrogen from chloroform and Cl⁻ leaves. A very reactive :CCl₂ remains.",
        },
        {
          f: 2,
          title: "Nitrogen grabs the carbon",
          text: "The lone pair on nitrogen bonds to :CCl₂.",
        },
        {
          f: 3,
          title: "Isocyanide forms",
          text: "Both N–H hydrogens leave with two chlorine atoms. A triple bond is left between N and C. The foul smell shows a 1° amine.",
          equation: "R–NH₂ + CHCl₃ + 3KOH → R–N≡C + 3KCl + 3H₂O",
        },
      ],
      labels: [
        ["Chloroform", at(2.9, -0.75), [0], HUE.Cl],
        [":CCl₂", at(0.45, 0.65), [1], HUE.Cl],
        ["Water", ["B", 0.1, 0.55], [1]],
        ["Isocyanide", at(-0.4, 0.95), [3], NEW],
        ["2 HCl, taken up by KOH", at(2.6, 0), [3]],
      ],
      legend: [L.R, L.N, L.C, L.H, L.Cl, L.pair, L.bond],
      takeaway:
        "Two N–H hydrogens are needed, so only 1° amines give the test.",
      extra: heater,
    }),
    reaction({
      id: "secondary",
      label: "2° amine",
      final: 2,
      atoms: {
        Ra: {
          text: "R",
          color: R,
          r: 0.42,
          at: [at(-2.7, 0), at(-2, 0), at(-2.7, 0)],
        },
        N: {
          text: "N",
          r: 0.36,
          at: [at(-1.45, 0), at(-0.75, 0), at(-1.45, 0)],
        },
        Rb: {
          text: "R",
          color: R,
          r: 0.42,
          at: [at(-1.45, 1.2), at(-0.75, 1.2), at(-1.45, 1.2)],
        },
        H: { text: "H", at: [at(-1.3, -0.9), at(-0.6, -0.9), at(-1.3, -0.9)] },
        C: { text: "C", r: 0.36, at: [at(1.45, 0), at(1.1, 0), at(1.6, 0)] },
        Ca: {
          text: "Cl",
          r: 0.36,
          at: [at(2.15, 0.95), at(1.8, 0.95), at(2.3, 0.95)],
        },
        Cb: {
          text: "Cl",
          r: 0.36,
          at: [at(2.15, -0.95), at(1.8, -0.95), at(2.3, -0.95)],
        },
      },
      links: [
        ["Ra", "N", "1"],
        ["Rb", "N", "1"],
        ["N", "H", "1"],
        ["C", "Ca", "1"],
        ["C", "Cb", "1"],
        ["N", "C", "0.0"],
      ],
      pairs: [["N", [1, 0], "101"]],
      steps: [
        {
          f: 0,
          title: "Only one N–H",
          text: "A secondary amine has two R groups and a single hydrogen on nitrogen.",
        },
        {
          f: 1,
          title: "It cannot finish",
          text: "To make N≡C, nitrogen would have to lose two hydrogens. It has only one.",
        },
        {
          f: 2,
          title: "No isocyanide",
          text: "There is no foul smell, so the test is negative. A 3° amine behaves in the same way.",
        },
      ],
      labels: [["One hydrogen only", ["H", 0.1, -0.5], [0, 1, 2]]],
      legend: [L.R, L.N, L.C, L.H, L.Cl, L.pair],
      takeaway: "2° and 3° amines do not give the carbylamine test.",
      extra: heater,
    }),
  ],
});

export default function CarbylamineTest() {
  return <Stage lab={lab} about={ABOUT["carbylamine-test"]} />;
}
