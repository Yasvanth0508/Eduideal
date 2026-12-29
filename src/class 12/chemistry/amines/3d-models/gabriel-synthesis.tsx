"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  reaction,
  hexagon,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, HUE, L, NEW, R } from "./bits";

const ring = { at: at(-2.9, 0), size: 0.86, turn: 30 };
const corner = hexagon(ring.at, ring.size, ring.turn);
const top = at(-1.25, 0.95);
const low = at(-1.25, -0.95);

export const lab = processLab({
  title: "Gabriel Phthalimide Synthesis",
  badge: "3.6 · ONLY 1° AMINES",
  view: { position: [0.1, 3, 9], target: [0, 2.1, 0] },
  readouts: () => [
    ["Product", "Primary amine only"],
    ["Works for", "Alkyl halides, not aryl halides"],
  ],
  modes: [
    reaction({
      id: "gabriel",
      label: "Phthalimide to R–NH₂",
      final: 3,
      rings: [ring],
      atoms: {
        Ca: { text: "", r: 0.17, at: [corner(0)] },
        Cb: { text: "", r: 0.17, at: [corner(5)] },
        C1: { text: "C", r: 0.31, at: [top] },
        C2: { text: "C", r: 0.31, at: [low] },
        O1: { text: "O", at: [at(-0.95, 1.95)] },
        O2: { text: "O", at: [at(-0.95, -1.95)] },
        N: {
          text: "N",
          r: 0.36,
          charge: " -  ",
          at: [at(-0.35, 0), at(-0.35, 0), at(-0.35, 0), at(1.6, 0)],
        },
        H: { text: "H", at: [at(0.55, 0), at(1.75, -1.15), 0] },
        B: {
          text: "OH",
          color: ATOM.O,
          charge: "-   ",
          r: 0.33,
          at: [at(2, -0.65), at(2.35, -1.15), 0],
        },
        K: {
          text: "K",
          charge: "+",
          at: [at(2, 0.75), at(0.7, 0.35), at(2.6, 1.35), 0],
        },
        Rr: {
          text: "R",
          color: R,
          r: 0.4,
          at: [0, at(2.2, 0.4), at(0.95, 0), at(2.8, 0)],
        },
        X: {
          text: "X",
          color: HUE.Br,
          charge: "  - ",
          r: 0.34,
          at: [0, at(3.1, 0.4), at(3.35, 1.35), 0],
        },
        Oa: { text: "O", charge: "   -", at: [0, 0, 0, at(-0.35, 0.55)] },
        Ob: { text: "O", charge: "   -", at: [0, 0, 0, at(-0.35, -0.55)] },
        Na: {
          text: "Na",
          charge: "+",
          r: 0.3,
          at: [0, 0, at(1.9, -1.05), at(0.35, 0.95)],
        },
        Nb: {
          text: "Na",
          charge: "+",
          r: 0.3,
          at: [0, 0, at(1.9, -1.8), at(0.35, -0.95)],
        },
        Ha: { text: "H", at: [0, 0, 0, at(1.3, 0.85)] },
        Hb: { text: "H", at: [0, 0, 0, at(1.3, -0.85)] },
      },
      links: [
        ["Ca", "C1", "1"],
        ["Cb", "C2", "1"],
        ["C1", "O1", "2"],
        ["C2", "O2", "2"],
        ["C1", "N", "1110"],
        ["C2", "N", "1110"],
        ["N", "H", "1000"],
        ["B", "H", "0100", NEW],
        ["Rr", "X", "0100"],
        ["N", "Rr", "0011", NEW],
        ["C1", "Oa", "0001", NEW],
        ["C2", "Ob", "0001", NEW],
        ["N", "Ha", "0001", NEW],
        ["N", "Hb", "0001", NEW],
      ],
      pairs: [["N", [1, 0], "0100"]],
      steps: [
        {
          f: 0,
          title: "Phthalimide and KOH",
          text: "Nitrogen sits between two C=O groups. They pull electrons, so its hydrogen is easy to remove.",
        },
        {
          f: 1,
          title: "Potassium phthalimide",
          text: "Ethanolic KOH takes the hydrogen as water. Nitrogen now has a negative charge, with K⁺ beside it.",
          equation: "–H₂O",
        },
        {
          f: 2,
          title: "Nitrogen takes R",
          text: "The negative nitrogen attacks the alkyl halide. R joins nitrogen and KX is formed.",
          equation: "N-alkylphthalimide + KX",
        },
        {
          f: 3,
          title: "NaOH sets the amine free",
          text: "Water and NaOH cut both C–N bonds. The primary amine leaves and sodium phthalate remains.",
          equation: "→ R–NH₂ + sodium phthalate",
        },
      ],
      labels: [
        ["Phthalimide", at(-2.9, -1.4), [0]],
        ["Water", ["B", 0.1, -0.55], [1], ATOM.water],
        ["Alkyl halide", ["Rr", 0.45, 0.7], [1], R],
        ["KX", ["K", 0.4, 0.62], [2]],
        ["2 NaOH", ["Na", 0.8, -0.4], [2]],
        ["Primary amine", ["N", 0.6, 1.35], [3], NEW],
        ["Sodium phthalate", at(-2.6, -1.5), [3]],
      ],
      legend: [L.C, L.N, L.O, L.R, [HUE.K, "K⁺ or Na⁺"], L.bond],
      takeaway:
        "Nitrogen can take only one R here, so no 2° or 3° amine forms. Aryl halides do not react this way.",
    }),
  ],
});

export default function GabrielSynthesis() {
  return <Stage lab={lab} about={ABOUT["gabriel-synthesis"]} />;
}
