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
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import { protectedRoute, RING } from "./aniline";
import { at, ATOM, HUE, L, NEW } from "./bits";

const free = { at: at(-3.2, 0.1), size: 0.74, turn: 90 };
const held = { at: at(-0.75, 0.1), size: 0.74, turn: 90 };
const a = hexagon(free.at, free.size, free.turn);
const b = hexagon(held.at, held.size, held.turn);
const SHARE = [
  ["Para", 51, "#C0222E"],
  ["Meta", 47, "#2F6FE0"],
  ["Ortho", 2, "#E98A15"],
] as const;

export const lab = processLab({
  title: "Nitration of Aniline",
  badge: "9.4 & 9.7 · DIRECTING EFFECTS",
  view: { position: [0.3, 3.2, 9.9], target: [0.15, 2.1, 0] },
  readouts: (_, mode) =>
    mode === "direct"
      ? SHARE.map(([name, share]) => [`${name}-nitroaniline`, `${share} %`])
      : [["Major product", "p-Nitroaniline"]],
  modes: [
    reaction({
      id: "direct",
      label: "Direct nitration",
      final: 3,
      rings: [free, held],
      atoms: {
        A: { text: "NH₂", color: ATOM.N, r: 0.38, at: [a(0, 2.05)] },
        B: { text: "NH₂", color: ATOM.N, r: 0.38, at: [b(0, 2.05), 0] },
        P: {
          text: "NH₃",
          color: "#7C3AED",
          charge: "+",
          r: 0.4,
          at: [0, b(0, 2.05)],
        },
        H: { text: "H", charge: "+", at: [at(0.6, 2.05), 0] },
        a0: { text: "", r: 0.16, at: [a(0)] },
        a3: { text: "", r: 0.16, at: [a(3)] },
        b0: { text: "", r: 0.16, at: [b(0)] },
        b4: { text: "", r: 0.16, at: [b(4)] },
        ha: {
          text: "H",
          charge: "   +",
          r: 0.15,
          at: [a(3, 1.7), a(3, 1.7), a(3, 1.7), 0],
        },
        hb: {
          text: "H",
          charge: "   +",
          r: 0.15,
          at: [b(4, 1.7), b(4, 1.7), b(4, 1.7), 0],
        },
        Ea: {
          text: "NO₂",
          color: ATOM.O,
          charge: "+++ ",
          r: 0.36,
          at: [0, 0, at(-2, -1.35), a(3, 2.05)],
        },
        Eb: {
          text: "NO₂",
          color: ATOM.O,
          charge: "+++ ",
          r: 0.36,
          at: [0, 0, at(1.1, -1.15), b(4, 2.05)],
        },
      },
      links: [
        ["A", "a0", "1"],
        ["B", "b0", "1000"],
        ["P", "b0", "0111"],
        ["a3", "ha", "1110"],
        ["b4", "hb", "1110"],
        ["a3", "Ea", "0001", NEW],
        ["b4", "Eb", "0001", NEW],
      ],
      glow: [
        ["a3", "0010"],
        ["b4", "0010"],
      ],
      steps: [
        {
          f: 0,
          title: "Two aniline molecules in strong acid",
          text: "Concentrated HNO₃ and H₂SO₄ are both strong acids. They release H⁺ and also make the nitronium ion.",
          equation: "HNO₃ + H₂SO₄ → NO₂⁺ + H₂O + HSO₄⁻",
        },
        {
          f: 1,
          title: "Many molecules take H⁺",
          text: "The right molecule has become anilinium. Its –NH₃⁺ group pulls electrons and directs to meta.",
          equation: "C₆H₅NH₂ + H⁺ → C₆H₅NH₃⁺",
        },
        {
          f: 2,
          title: "NO₂⁺ picks its place",
          text: "Free aniline is attacked at para. The anilinium ion is attacked at meta. Gold marks each place.",
        },
        {
          f: 3,
          title: "A surprising mixture",
          text: "Almost as much meta as para product forms, with very little ortho. So direct nitration is not a clean method.",
          equation: "p 51 % · m 47 % · o 2 %",
        },
      ],
      labels: [
        ["Aniline", at(-3.2, -1.85), [0, 1]],
        ["Anilinium ion", at(-0.75, -1.85), [1], "#7C3AED"],
        ["Para", ["Ea", 0.75, 0], [3], "#C0222E"],
        ["Meta", ["Eb", 0.1, -0.55], [3], "#2F6FE0"],
      ],
      legend: [L.N, ["#7C3AED", "–NH₃⁺ group"], [ATOM.O, "NO₂⁺"], L.H, L.ring],
      takeaway:
        "–NH₂ directs to ortho and para. –NH₃⁺ and –NO₂ direct to meta.",
      extra(kit) {
        const bars = SHARE.map(([name, share, color], i) => {
          const x = 2.2 + i * 0.85;
          kit.label(`${name[0].toLowerCase()}-`, [x, 0.08, 0.75], {
            tone: color,
          });
          kit.label(`${share} %`, [x, 0.55 + (share / 55) * 2.9, 0.2], {
            steps: [3],
          });
          return { set: gauge(kit, [x, 0.25, 0], 2.9, color, 0.23), share };
        });
        return (_, u) =>
          bars.forEach(({ set, share }) =>
            set((share / 55) * smooth(u, 2.3, 3)),
          );
      },
    }),
    reaction({
      id: "protected",
      label: "Protected route",
      final: 3,
      rings: [RING],
      ...protectedRoute("NO₂"),
      steps: [
        {
          f: 0,
          title: "Cover the –NH₂ group",
          text: "Aniline is first treated with acetic anhydride so that acid cannot protonate it easily.",
          equation: "C₆H₅NH₂ + (CH₃CO)₂O",
        },
        {
          f: 1,
          title: "Acetanilide",
          text: "The –NHCOCH₃ group still directs to ortho and para, and its size favours para.",
        },
        {
          f: 2,
          title: "Nitration at para",
          text: "NO₂⁺ replaces the para hydrogen.",
          equation: "p-Nitroacetanilide (major)",
        },
        {
          f: 3,
          title: "Hydrolyse to finish",
          text: "Acid or alkali removes the CH₃CO– group. p-Nitroaniline is the major product.",
          equation: "p-Nitroaniline",
        },
      ],
      labels: [
        ["Protecting group", ["Ac", 0.25, -0.68], [0, 1, 2], "#B4532A"],
        ["Nitronium ion", ["E", -0.1, 0.62], [0, 1], ATOM.O],
        ["Para", ["E", 0.75, -0.05], [2, 3], HUE.Br],
        ["Free –NH₂", ["N", 0.1, 0.78], [3], NEW],
      ],
      legend: [L.N, L.H, ["#B4532A", "CH₃CO– group"], [HUE.S, "HSO₄⁻"], L.ring],
      takeaway:
        "Protection avoids the anilinium ion, so almost no meta product forms.",
    }),
  ],
});

export default function AnilineNitration() {
  return <Stage lab={lab} about={ABOUT["aniline-nitration"]} />;
}
