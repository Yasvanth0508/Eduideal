"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, GOLD, L, NEW, R } from "./bits";

export const lab = processLab({
  title: "Hofmann Bromamide Reaction",
  badge: "3.5 · ONE CARBON LESS",
  view: { position: [0.2, 3, 8.6], target: [0.1, 2.1, 0] },
  readouts: ({ go }) => [
    ["Carbons in the nitrogen compound", go > 85 ? "1" : "2"],
    ["The other carbon", go > 85 ? "Now in K₂CO₃" : "Still in the chain"],
  ],
  modes: [
    reaction({
      id: "ethanamide",
      label: "Ethanamide to methanamine",
      final: 4,
      atoms: {
        Me: {
          text: "CH₃",
          color: R,
          r: 0.44,
          at: [at(-2.3, 0), at(-2.3, 0), at(-2.3, 0), at(-1.9, 0), at(-2.7, 0)],
        },
        C: {
          text: "C",
          r: 0.38,
          at: [at(-0.9, 0), at(-0.9, 0), at(-0.9, 0), at(0.8, 0), at(2, 0)],
        },
        O: {
          text: "O",
          at: [
            at(-0.9, 1.25),
            at(-0.9, 1.25),
            at(-0.9, 1.25),
            at(2.05, 0),
            at(2, 1.15),
          ],
        },
        N: {
          text: "N",
          r: 0.36,
          charge: "  -  ",
          at: [at(0.5, 0), at(0.5, 0), at(0.5, 0), at(-0.55, 0), at(-1.35, 0)],
        },
        Ha: {
          text: "H",
          at: [at(0.95, 0.85), at(2.35, -0.75), 0, 0, at(-0.95, 0.85)],
        },
        Hb: {
          text: "H",
          at: [
            at(0.95, -0.85),
            at(0.95, -0.85),
            at(1.7, -1.5),
            0,
            at(-0.95, -0.85),
          ],
        },
        Ba: {
          text: "Br",
          r: 0.36,
          charge: "   -",
          at: [at(2.4, 0.75), at(1.55, 0.85), at(1.55, 0.6), at(0.5, 1.65), 0],
        },
        Bb: { text: "Br", r: 0.36, at: [at(3.2, 0.75), at(2.95, -0.75), 0] },
        B: {
          text: "OH",
          color: ATOM.O,
          charge: " ",
          r: 0.33,
          at: [0, 0, at(2.35, -1.5), 0],
        },
        Oa: { text: "O", charge: "    -", at: [0, 0, 0, 0, at(1.05, -0.65)] },
        Ob: { text: "O", charge: "    -", at: [0, 0, 0, 0, at(2.95, -0.65)] },
      },
      links: [
        ["Me", "C", "11100"],
        ["Me", "N", "00011", NEW],
        ["C", "N", "11120"],
        ["C", "O", "22222"],
        ["N", "Ha", "10001"],
        ["N", "Hb", "11001"],
        ["Ba", "Bb", "10000"],
        ["N", "Ba", "01100", NEW],
        ["Ha", "Bb", "01000"],
        ["B", "Hb", "00100", NEW],
        ["C", "Oa", "00001", NEW],
        ["C", "Ob", "00001", NEW],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "Ethanamide has two carbons",
          text: "Watch the gold carbon. It is the C=O carbon of the amide. Bromine and KOH are added.",
          equation: "CH₃–CO–NH₂ + Br₂ + KOH",
        },
        {
          f: 1,
          title: "Bromine joins nitrogen",
          text: "One hydrogen on nitrogen is replaced by bromine. HBr is taken up by KOH.",
        },
        {
          f: 2,
          title: "Base removes the last hydrogen",
          text: "OH⁻ pulls away the remaining hydrogen as water. Nitrogen becomes negative and unstable.",
        },
        {
          f: 3,
          title: "The alkyl group moves over",
          text: "Br⁻ leaves and CH₃ jumps from carbon to nitrogen. This is the key step. An isocyanate forms.",
          equation: "CH₃–N=C=O",
        },
        {
          f: 4,
          title: "The gold carbon leaves",
          text: "KOH removes this carbon as carbonate. Methanamine is left with only one carbon.",
          equation: "CH₃CONH₂ + Br₂ + 4KOH → CH₃NH₂ + K₂CO₃ + 2KBr + 2H₂O",
        },
      ],
      labels: [
        ["This carbon will leave", at(-0.9, -0.8), [0], GOLD],
        ["HBr", ["Bb", 0, 0.6], [1]],
        ["Water", ["B", 0.1, 0.55], [2], ATOM.water],
        ["CH₃ has moved to N", at(-1.4, 0.8), [3], NEW],
        ["Methanamine", at(-2, -1.4), [4], ATOM.N],
        ["Carbonate CO₃²⁻", at(2, -1.4), [4], GOLD],
      ],
      legend: [L.R, L.C, L.N, L.O, L.H, L.Br, [GOLD, "Carbon that leaves"]],
      takeaway:
        "The amine has one carbon less than the amide. The alkyl group shifts from carbon to nitrogen.",
    }),
  ],
});

export default function HofmannBromamide() {
  return <Stage lab={lab} about={ABOUT["hofmann-bromamide"]} />;
}
