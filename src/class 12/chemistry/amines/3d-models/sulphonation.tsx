"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  hexagon,
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, hotplate, L, NEW } from "./bits";

const ring = { at: at(-1.1, 0), size: 0.86 };
const corner = hexagon(ring.at, ring.size);
const N = corner(3, 1.95);
const near = (dx: number, dy: number) => at(N[0] + dx, dy);
const S = corner(0, 2.05);
const by = (dx: number, dy: number) => at(S[0] + dx, dy);

export const lab = processLab({
  title: "Sulphonation and the Zwitter Ion",
  badge: "9.5–9.6 · SULPHANILIC ACID",
  view: { position: [0.1, 3.2, 8.8], target: [0, 2, 0] },
  readouts: ({ go }) => [
    ["Temperature", go > 45 ? "453–473 K" : "Room temperature"],
    ["Net charge at the end", "Zero"],
  ],
  modes: [
    reaction({
      id: "zwitterion",
      label: "Aniline to sulphanilic acid",
      final: 3,
      rings: [ring],
      atoms: {
        c3: { text: "", r: 0.17, at: [corner(3)] },
        c0: { text: "", r: 0.17, at: [corner(0)] },
        N: { text: "N", r: 0.36, charge: " + +", at: [N] },
        Ha: { text: "H", at: [near(-0.35, 0.82)] },
        Hb: { text: "H", at: [near(-0.35, -0.82)] },
        Hc: {
          text: "H",
          at: [at(1.45, 1.15), near(-0.9, 0), at(2.75, -1.75), at(2.75, -1.75)],
        },
        Hr: {
          text: "H",
          r: 0.16,
          at: [corner(0, 1.6), corner(0, 1.6), at(3.7, -1.75)],
        },
        S: { text: "S", r: 0.4, at: [at(2.6, 0.1), at(2.6, 0.1), S, S] },
        O1: {
          text: "O",
          at: [at(2.6, 1.3), at(2.6, 1.3), by(0, 1.15), by(0, 1.15)],
        },
        O2: {
          text: "O",
          at: [at(3.75, 0.1), at(3.75, 0.1), by(0, -1.15), by(0, -1.15)],
        },
        O3: {
          text: "O",
          charge: " -  ",
          at: [at(1.7, 0.6), at(1.75, 0.6), at(3.2, -1.25), at(3.2, -1.25)],
        },
        O4: {
          text: "O",
          charge: "   -",
          at: [at(2.6, -1.1), at(2.6, -1.1), by(1.15, 0), by(1.15, 0)],
        },
        Hd: {
          text: "H",
          at: [at(3.2, -1.4), at(3.2, -1.4), by(1.7, 0.45), near(-0.9, 0)],
        },
      },
      links: [
        ["c3", "N", "1"],
        ["N", "Ha", "1"],
        ["N", "Hb", "1"],
        ["N", "Hc", "0100", NEW],
        ["O3", "Hc", "1011"],
        ["O3", "Hr", "0011"],
        ["c0", "Hr", "1100"],
        ["S", "O1", "2"],
        ["S", "O2", "2"],
        ["S", "O3", "1100"],
        ["S", "O4", "1"],
        ["O4", "Hd", "1110"],
        ["N", "Hd", "0001", NEW],
        ["c0", "S", "0011", NEW],
      ],
      pairs: [["N", [-1, 0], "1010"]],
      steps: [
        {
          f: 0,
          title: "Aniline and sulphuric acid",
          text: "The basic –NH₂ group is on the left. Concentrated H₂SO₄ is on the right.",
          equation: "C₆H₅NH₂ + H₂SO₄",
        },
        {
          f: 1,
          title: "First a salt",
          text: "Nitrogen takes H⁺ from the acid. Anilinium hydrogensulphate forms.",
          equation: "C₆H₅NH₃⁺ HSO₄⁻",
        },
        {
          f: 2,
          title: "Heat moves sulphur to the ring",
          text: "At 453–473 K the salt loses water. The –SO₃H group ends up at the para place.",
          equation: "–H₂O → p-aminobenzenesulphonic acid",
        },
        {
          f: 3,
          title: "The molecule reacts with itself",
          text: "The acidic –SO₃H end gives H⁺ to the basic –NH₂ end. One molecule now carries both charges.",
          equation: "⁺H₃N–C₆H₄–SO₃⁻",
        },
      ],
      labels: [
        ["Hydrogensulphate", at(2.9, 1.95), [1], "#D09A10"],
        ["Water", ["O3", 0, 0.55], [2, 3], ATOM.water],
        ["Para", at(0.05, 0.6), [2], NEW],
        ["Positive end", ["N", 0, 1.45], [3], "#C0222E"],
        ["Negative end", at(S[0] + 1.25, 0.75), [3], "#1D4ED8"],
      ],
      legend: [L.N, L.O, L.H, L.S, L.pair, L.ring, L.bond],
      takeaway:
        "Sulphanilic acid is a zwitter ion, or inner salt: positive at one end, negative at the other and neutral overall.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.5);
        kit.label("Heat", [-2.1, 0.3, 0.3], { steps: [2], tone: "#F2590D" });
        return (_, u) => heat(smooth(u, 1.1, 1.8) * (1 - smooth(u, 2.4, 3)));
      },
    }),
  ],
});

export default function Sulphonation() {
  return <Stage lab={lab} about={ABOUT["sulphonation"]} />;
}
