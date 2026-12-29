"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  hexagon,
  reaction,
  processLab,
} from "../../electrochemistry/3d-models/reaction";
import { ATOM, at, L, NEW } from "./bits";

const corner = hexagon(at(0, -0.4), 1, 90);
const left = hexagon(at(-2.3, -0.25), 0.82, 90);

export const lab = processLab({
  title: "Why Aniline Is a Weak Base",
  badge: "6.6 & 9.1 · RESONANCE",
  view: { position: [0.3, 3.1, 8.2], target: [0, 2.3, 0] },
  readouts: ({ go }, mode) =>
    mode === "resonance"
      ? [
          ["Lone pair", go < 38 ? "On nitrogen" : "Shared with the ring"],
          ["Electron-rich carbons", "Ortho and para"],
        ]
      : [
          ["Aniline pK_b", "9.38"],
          ["Ammonia pK_b", "4.75"],
        ],
  modes: [
    reaction({
      id: "resonance",
      label: "Moving lone pair",
      final: 4,
      atoms: {
        N: {
          text: "NH₂",
          r: 0.4,
          color: ATOM.N,
          charge: "  +++",
          at: [corner(0, 2)],
        },
        C1: { text: "", r: 0.24, at: [corner(0)] },
        C2: { text: "", r: 0.24, charge: "  -  ", at: [corner(5)] },
        C3: { text: "", r: 0.24, at: [corner(4)] },
        C4: { text: "", r: 0.24, charge: "   - ", at: [corner(3)] },
        C5: { text: "", r: 0.24, at: [corner(2)] },
        C6: { text: "", r: 0.24, charge: "    -", at: [corner(1)] },
      },
      links: [
        ["N", "C1", "11222"],
        ["C1", "C2", "21111"],
        ["C2", "C3", "12122"],
        ["C3", "C4", "21211"],
        ["C4", "C5", "12112"],
        ["C5", "C6", "21221"],
        ["C6", "C1", "12111"],
      ],
      pairs: [["N", [0.55, 0.83], "11000"]],
      glow: [
        ["C2", "00100"],
        ["C4", "00010"],
        ["C6", "00001"],
      ],
      steps: [
        {
          f: 0,
          title: "Aniline with its lone pair",
          text: "The –NH₂ nitrogen is joined straight to the benzene ring. Its lone pair sits next to the double bonds.",
        },
        {
          f: 1,
          title: "The double bonds can shift",
          text: "This is the second way to draw the ring. The lone pair is still on nitrogen.",
        },
        {
          f: 2,
          title: "Lone pair moves to the ortho carbon",
          text: "Nitrogen forms a double bond with the ring and becomes positive. The ortho carbon gains a negative charge.",
        },
        {
          f: 3,
          title: "Then to the para carbon",
          text: "The double bonds shift again. Now the para carbon carries the negative charge.",
        },
        {
          f: 4,
          title: "And to the other ortho carbon",
          text: "Aniline has five such structures. The real molecule is a blend of all of them, so the lone pair is spread out.",
        },
      ],
      labels: [
        ["Lone pair", ["N", 1.15, 0.45], [0, 1], "#FACC15"],
        ["Ortho", ["C2", 0.95, 0.1], [2], "#1D4ED8"],
        ["Para", ["C4", 0.9, -0.05], [3], "#1D4ED8"],
        ["Ortho", ["C6", -0.95, 0.1], [4], "#1D4ED8"],
      ],
      legend: [L.C, L.N, L.pair, ["#1D4ED8", "Extra electrons"]],
      takeaway:
        "The lone pair is shared with the ring, so it is less free to take H⁺. It also makes ortho and para carbons electron rich.",
    }),
    reaction({
      id: "proton",
      label: "Aniline and ammonia",
      final: 2,
      view: { position: [0.2, 3.1, 8.8], target: [0, 2.1, 0] },
      rings: [{ at: at(-2.3, -0.25), size: 0.82, turn: 90 }],
      atoms: {
        N: { text: "NH₂", r: 0.4, color: ATOM.N, at: [left(0, 2.05)] },
        C1: { text: "", r: 0.17, at: [left(0)] },
        H: {
          text: "H",
          charge: "+",
          at: [at(-0.35, 1.95), at(-1.35, 1.75), at(-0.35, 1.95)],
        },
        M: {
          text: "NH₃",
          r: 0.44,
          color: ATOM.N,
          charge: " ++",
          at: [at(2.1, 0.2)],
        },
        K: {
          text: "H",
          charge: "+  ",
          at: [at(3.1, 1.75), at(2.75, 0.95), at(2.75, 0.95)],
        },
      },
      links: [
        ["N", "C1", "1"],
        ["N", "H", "0.0"],
        ["M", "K", "0.1", NEW],
      ],
      pairs: [
        ["N", [0.8, 0.6], "0"],
        ["M", [0.65, 0.75], "100"],
      ],
      steps: [
        {
          f: 0,
          title: "Both meet H⁺",
          text: "On the left the lone pair of aniline is spread into the ring. On the right the lone pair of ammonia stays on nitrogen.",
        },
        {
          f: 1,
          title: "Taking H⁺ costs aniline more",
          text: "To bond with H⁺, aniline must pull its lone pair out of the ring and lose that extra stability.",
        },
        {
          f: 2,
          title: "Ammonia keeps it, aniline mostly does not",
          text: "Ammonia holds H⁺ better. Aniline does react with strong acids, but in water only a very small part takes H⁺.",
          equation: "Basicity: NH₃ > C₆H₅NH₂",
        },
      ],
      labels: [
        ["Aniline", at(-2.3, -1.75), [0, 1, 2]],
        ["Ammonia", at(2.1, -0.75), [0, 1]],
        ["Ammonium ion", at(2.1, -0.75), [2], NEW],
      ],
      legend: [L.N, L.H, L.pair, L.ring],
      takeaway:
        "Aliphatic amines > NH₃ > aromatic amines. A larger pK_b means a weaker base.",
    }),
  ],
});

export default function AnilineResonance() {
  return <Stage lab={lab} about={ABOUT["aniline-resonance"]} />;
}
