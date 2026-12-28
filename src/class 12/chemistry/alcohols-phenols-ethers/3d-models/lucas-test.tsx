"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { noise, smooth } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  ATOM,
  L,
  mixColor,
  NEW,
  processLab,
  R,
  reaction,
  testTube,
} from "../../organic/3d-models/shapes";

const TUBES = [
  { name: "1° alcohol", x: -2.6, from: 9 },
  { name: "2° alcohol", x: 0, from: 1.15 },
  { name: "3° alcohol", x: 2.6, from: 0.1 },
];

export const lab = processLab({
  title: "The Lucas Test",
  badge: "7.1 & 7.3 · 1°, 2° OR 3°?",
  view: { position: [0.1, 3.2, 8.8], target: [0, 1.95, 0] },
  readouts: ({ go }, mode) =>
    mode === "tubes"
      ? [
          ["1° alcohol", "Stays clear"],
          [
            "2° alcohol",
            go > 75 ? "Turbid after some minutes" : "Clear so far",
          ],
          ["3° alcohol", go > 25 ? "Turbid at once" : "Clear"],
        ]
      : [
          ["Mechanism for 3°", "SN1"],
          ["Slow step", "Water leaves"],
        ],
  modes: [
    reaction({
      id: "tubes",
      label: "Three test tubes",
      final: 2,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Add Lucas reagent",
          text: "Each tube holds a different alcohol. The reagent is conc. HCl with anhydrous ZnCl₂. All three alcohols dissolve in it.",
          equation: "R–OH + HCl → R–Cl + H₂O",
        },
        {
          f: 1,
          title: "At once",
          text: "The 3° alcohol turns cloudy immediately. Its chloride does not dissolve and separates as tiny drops.",
        },
        {
          f: 2,
          title: "After about five minutes",
          text: "The 2° alcohol is now cloudy too. The 1° alcohol is still clear at room temperature.",
        },
      ],
      legend: [
        ["#BFE0F7", "Clear solution"],
        ["#F1F5F9", "Cloudy with R–Cl drops"],
      ],
      takeaway:
        "Speed of turning cloudy: 3° > 2° > 1°. It follows the stability of the carbocation.",
      extra(kit) {
        const tubes = TUBES.map(({ name, x, from }) => {
          const liquid = testTube(kit, x, "#BFE0F7", 1.75);
          kit.label(name, [x, 0.12, 0.85], { tone: R });
          kit.label("Cloudy", [x, 3.05, 0], {
            steps: from < 1 ? [1, 2] : from < 2 ? [2] : [],
          });
          kit.label("Clear", [x, 3.05, 0], {
            steps: from < 1 ? [0] : from < 2 ? [0, 1] : [0, 1, 2],
            tone: "#3FA7E8",
          });
          const drops = Array.from({ length: 16 }, (_, i) => {
            const drop = kit.ion("", "#F8FAFC", 0.075);
            drop.position.set(
              x + (noise(i, 1) - 0.5) * 0.6,
              0.42 + noise(i, 2) * 1.35,
              (noise(i, 3) - 0.5) * 0.5,
            );
            return drop;
          });
          return { liquid, drops, from };
        });
        return ({ t }, u) =>
          tubes.forEach(({ liquid, drops, from }) => {
            const cloudy = smooth(u, from, from + 0.7);
            liquid.setColor(
              mixColor("#BFE0F7", "#E9EEF3", cloudy),
              0.32 + 0.45 * cloudy,
            );
            drops.forEach((drop, i) => {
              grow(drop, cloudy);
              drop.position.x += Math.sin(t * 2 + i) * 0.0008;
            });
          });
      },
    }),
    reaction({
      id: "mechanism",
      label: "Inside the 3° tube",
      final: 3,
      atoms: {
        C: a("C", [at(-0.7, 0)], { r: 0.38, charge: "  + " }),
        A: a("CH₃", [at(-1, 1.3), at(-1, 1.3), at(-0.7, 1.35), at(-1, 1.3)], {
          color: R,
          r: 0.42,
        }),
        B: a(
          "CH₃",
          [
            at(-1.85, -0.55, 0.5),
            at(-1.85, -0.55, 0.5),
            at(-1.85, -0.65),
            at(-1.85, -0.55, 0.5),
          ],
          { color: R, r: 0.42 },
        ),
        D: a(
          "CH₃",
          [
            at(-0.95, -1.25, -0.5),
            at(-0.95, -1.25, -0.5),
            at(0.4, -0.75),
            at(-0.95, -1.25, -0.5),
          ],
          { color: R, r: 0.42 },
        ),
        O: a("O", [at(0.7, 0.15), at(0.7, 0.15), at(2.2, 1.2), at(2.7, 1.4)], {
          r: 0.34,
          charge: " +  ",
        }),
        h: a(
          "H",
          [at(1.15, 0.8), at(1.05, 0.85), at(1.75, 1.7), at(2.25, 1.9)],
          { r: 0.2 },
        ),
        k: a(
          "H",
          [at(1.95, -0.75), at(1.3, -0.25), at(2.8, 1.55), at(3.25, 1.75)],
          { r: 0.2 },
        ),
        X: a(
          "Cl",
          [at(2.75, -0.95), at(2.6, -0.95), at(2.3, -0.8), at(0.75, 0.05)],
          { r: 0.4, charge: " -- " },
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "D", "1"],
        ["C", "O", "1100"],
        ["O", "h", "1"],
        ["k", "X", "1000"],
        ["O", "k", "0111", NEW],
        ["C", "X", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "–OH and HCl",
          text: "–OH does not leave on its own because OH⁻ is a strong base.",
        },
        {
          f: 1,
          title: "Oxygen takes H⁺",
          text: "Now the leaving group is a water molecule, which leaves easily.",
        },
        {
          f: 2,
          title: "Water leaves",
          text: "A 3° carbocation is formed quickly because three CH₃ groups support it. This is why the 3° alcohol reacts at once.",
        },
        {
          f: 3,
          title: "Chloride joins",
          text: "Cl⁻ bonds to the positive carbon. The chloride does not dissolve and makes the tube cloudy.",
          equation: "(CH₃)₃C–OH + HCl → (CH₃)₃C–Cl + H₂O",
        },
      ],
      labels: [["Water", ["O", 0.1, -0.55], [2, 3], ATOM.water]],
      legend: [L.C, L.R, L.O, L.H, L.Cl, L.bond],
      takeaway:
        "1° alcohols react by SN2, 3° by SN1. The alcohol acts as an electrophile because C–O breaks.",
    }),
  ],
});

export default function LucasTest() {
  return <Stage lab={lab} about={ABOUT["lucas-test"]} />;
}
