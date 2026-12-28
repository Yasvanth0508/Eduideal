"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { noise, smooth } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  GOLD,
  HUE,
  L,
  mixColor,
  NEW,
  processLab,
  R,
  reaction,
  testTube,
} from "../../organic/3d-models/shapes";

const YELLOW = "#EAB308";
const TUBES = [
  { name: "Ethanol", x: -3, good: true },
  { name: "Propan-2-ol", x: -1, good: true },
  { name: "Propan-1-ol", x: 1, good: false },
  { name: "Pentan-3-ol", x: 3, good: false },
];
export const lab = processLab({
  title: "The Iodoform Test",
  badge: "9.3 · CH₃CO– OR CH₃CH(OH)–",
  view: { position: [0.1, 3.1, 8.8], target: [0, 2, 0] },
  readouts: ({ go }, mode) =>
    mode === "tubes"
      ? TUBES.map(({ name, good }) => [
          name,
          go < 50 ? "Reagent added" : good ? "Yellow solid" : "No change",
        ])
      : [
          ["Looks for", "CH₃CO– or CH₃CH(OH)–"],
          ["Positive sign", "Yellow CHI₃"],
        ],
  modes: [
    reaction({
      id: "reaction",
      label: "How it works",
      final: 3,
      atoms: {
        R: a("R", [at(-2.6, -0.1)], { color: R, r: 0.44 }),
        C: a("C", [at(-1.2, 0)], { r: 0.37 }),
        O: a("O", [at(-1.2, 1.3)], { r: 0.32 }),
        M: a(
          "C",
          [at(0.2, -0.3), at(0.2, -0.3), at(0.45, -0.3), at(1.9, 0.1)],
          { color: GOLD, r: 0.36 },
        ),
        h1: a("H", [at(0.25, 0.75), 0, 0, 0], { r: 0.2 }),
        h2: a("H", [at(1.05, -0.75, 0.5), 0, 0, 0], { r: 0.2 }),
        h3: a("H", [at(0.6, -1.15, -0.5), 0, 0, 0], { r: 0.2 }),
        i1: a("I", [at(2.7, 1.5), at(0.35, 1), at(0.6, 1), at(2.05, 1.4)], {
          r: 0.45,
        }),
        i2: a(
          "I",
          [
            at(3.4, 0.6),
            at(1.45, -0.6, 0.4),
            at(1.7, -0.6, 0.4),
            at(3.15, -0.2, 0.4),
          ],
          { r: 0.45 },
        ),
        i3: a(
          "I",
          [at(2.6, 0.2), at(0.35, -1.55), at(0.6, -1.55), at(1.95, -1.2)],
          { r: 0.45 },
        ),
        B: a("O", [0, at(-3.4, -1.5), at(-1.15, -1.25), at(-1.05, -1.2)], {
          r: 0.32,
          charge: "-- -",
        }),
        k: a("H", [0, at(-3.95, -1.2), at(-0.65, -1.65), at(1, 0.55)], {
          r: 0.2,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "2"],
        ["C", "M", "11.0"],
        ["M", "h1", "1"],
        ["M", "h2", "1"],
        ["M", "h3", "1"],
        ["M", "i1", "0111", NEW],
        ["M", "i2", "0111", NEW],
        ["M", "i3", "0111", NEW],
        ["B", "k", "0110"],
        ["C", "B", "0011", NEW],
        ["M", "k", "0001", NEW],
      ],
      glow: [["M", "1"]],
      steps: [
        {
          f: 0,
          title: "Look for CH₃ next to C=O",
          text: "The gold CH₃ carbon sits beside C=O, so its three hydrogens are easy to replace. Iodine and NaOH are added.",
          equation: "R–CO–CH₃",
        },
        {
          f: 1,
          title: "Three iodines go in",
          text: "One by one the three hydrogens are replaced by iodine.",
          equation: "R–CO–CI₃",
        },
        {
          f: 2,
          title: "Hydroxide attacks C=O",
          text: "The large CI₃ group is easy to push out.",
        },
        {
          f: 3,
          title: "Iodoform falls out",
          text: "The gold carbon leaves with its three iodines and one hydrogen. CHI₃ is a yellow solid with a special smell. The rest is a carboxylate with one carbon fewer.",
          equation: "R–COO⁻ + CHI₃↓",
        },
      ],
      labels: [
        ["Iodine from 3I₂", at(2.75, -0.55), [0], HUE.I],
        ["Iodoform CHI₃", at(2.2, -1.75), [3], YELLOW],
      ],
      legend: [L.R, L.C, [GOLD, "Carbon of CH₃"], L.O, [HUE.I, "Iodine"], L.H],
      takeaway:
        "Ethanol and CH₃CH(OH)R also respond, because the reagent first oxidises them to CH₃CO–.",
    }),
    reaction({
      id: "tubes",
      label: "Four alcohols",
      final: 1,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Warm each with I₂ and NaOH",
          text: "Iodine solution is brown at first. Four alcohols are tested.",
        },
        {
          f: 1,
          title: "Two give a yellow solid",
          text: "Ethanol and propan-2-ol have the CH₃–CH(OH)– group. Propan-1-ol and pentan-3-ol do not, so nothing settles.",
        },
      ],
      legend: [
        [YELLOW, "Iodoform, CHI₃"],
        ["#BFE0F7", "No solid"],
      ],
      takeaway: "Ethanol is the only primary alcohol that gives this test.",
      extra(kit) {
        const tubes = TUBES.map(({ name, x, good }) => {
          const liquid = testTube(kit, x, "#C98A4B", 1.75);
          kit.label(name, [x, 0.12, 0.85], { tone: good ? YELLOW : "#64748B" });
          kit.label(good ? "Positive" : "Negative", [x, 3.05, 0], {
            steps: [1],
            tone: good ? NEW : "#64748B",
          });
          const grains = Array.from({ length: good ? 14 : 0 }, (_, i) => {
            const grain = kit.box(
              [0.15, 0.1, 0.15],
              kit.material(YELLOW, { roughness: 0.6 }),
              [
                x + (noise(i, 1) - 0.5) * 0.5,
                0.3 + (i % 4) * 0.1,
                (noise(i, 3) - 0.5) * 0.5,
              ],
            );
            grain.rotation.y = i;
            return grain;
          });
          return { liquid, grains, good };
        });
        return (_, u) => {
          const done = smooth(u, 0.3, 1);
          tubes.forEach(({ liquid, grains, good }) => {
            liquid.setColor(
              mixColor("#C98A4B", good ? "#F5EBC0" : "#CFE4F3", done),
              0.5 - 0.15 * done,
            );
            grains.forEach((grain) => grow(grain, done));
          });
        };
      },
    }),
  ],
});

export default function IodoformTest() {
  return <Stage lab={lab} about={ABOUT["iodoform-test"]} />;
}
