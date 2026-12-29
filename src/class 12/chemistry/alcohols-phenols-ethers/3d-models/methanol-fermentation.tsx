"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  GOLD,
  HEAT,
  hotplate,
  L,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

type Place = ReturnType<typeof at>;
const hexagonAt = (x: number, y: number): Place[] =>
  [0, 1, 2, 3, 4, 5].map((i) =>
    at(
      x + Math.cos((i * Math.PI) / 3) * 0.85,
      y + Math.sin((i * Math.PI) / 3) * 0.85,
    ),
  );
/** Open chain of glucose: carbon 1 on the left is the aldehyde end. */
const sugar = [0, 1, 2, 3, 4, 5].map((i) =>
  at(-2.6 + i * 1.04, i % 2 ? 0.4 : -0.05),
);
/** Carbons 1, 2 and 5, 6 become ethanol. Carbons 3 and 4 become CO₂. */
const ends = [
  at(-2.6, 1),
  at(-1.65, 1.15),
  at(2.2, 1.55),
  at(2.2, 0),
  at(-1.65, -0.8),
  at(-2.6, -0.95),
];
const oxygen = [
  [at(-2.6, -1.1), at(3.25, 1.55)],
  [at(-1.56, 1.45), at(-0.8, 1.6)],
  [at(-0.52, -1.1), at(1.15, 1.55)],
  [at(0.52, 1.45), at(1.15, 0)],
  [at(1.56, -1.1), at(-0.8, -0.35)],
  [at(2.6, 1.45), at(3.25, 0)],
];

export const lab = processLab({
  title: "Making Methanol and Ethanol",
  badge: "9.1–9.2 · INDUSTRY",
  view: { position: [0.2, 3.1, 8.6], target: [0.1, 2.1, 0] },
  readouts: (_, mode) =>
    mode === "methanol"
      ? [
          ["Conditions", "200–300 atm, 573–673 K"],
          ["Warning", "Methanol causes blindness"],
        ]
      : [
          ["Enzyme", "Zymase, from yeast"],
          ["Carbon count", "6 = 2 + 2 + 1 + 1"],
        ],
  modes: [
    reaction({
      id: "methanol",
      label: "Methanol",
      final: 2,
      atoms: {
        C: a("C", [at(-1.5, 0.6), at(-0.5, 0), at(-0.4, 0.7)], { r: 0.38 }),
        O: a("O", [at(-0.5, 0.6), at(0.55, 0.3), at(0.9, 1.05)], { r: 0.34 }),
        a1: a("H", [at(1.3, 1.6), at(-1.4, -0.85), at(-0.55, 1.75)], {
          r: 0.21,
        }),
        a2: a("H", [at(1.85, 1.6), at(-0.5, -0.95), at(-1.35, 0.25)], {
          r: 0.21,
        }),
        b1: a("H", [at(1.9, 0.6), at(0.45, -0.95), at(-0.15, -0.3)], {
          r: 0.21,
        }),
        b2: a("H", [at(2.45, 0.6), at(1.4, -0.85), at(1.6, 0.65)], { r: 0.21 }),
      },
      links: [
        ["C", "O", "321"],
        ["a1", "a2", "100"],
        ["b1", "b2", "100"],
        ["C", "a1", "001", NEW],
        ["C", "a2", "0.1", NEW],
        ["C", "b1", "0.1", NEW],
        ["O", "b2", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Carbon monoxide and hydrogen",
          text: "One CO molecule and two H₂ molecules pass over a ZnO–Cr₂O₃ catalyst.",
          equation: "CO + 2H₂",
        },
        {
          f: 1,
          title: "Held by the catalyst",
          text: "Hydrogen splits into atoms on the hot surface and moves to carbon and oxygen.",
        },
        {
          f: 2,
          title: "Methanol",
          text: "Three hydrogens end on carbon and one on oxygen.",
          equation: "CO + 2H₂ → CH₃OH",
        },
      ],
      legend: [L.C, L.O, L.H, ["#8FA3B8", "ZnO–Cr₂O₃"], L.bond],
      takeaway:
        "Methanol was once made by heating wood, so it is called wood spirit. Even a little can blind or kill.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.7);
        kit.box([3.9, 0.24, 1.5], kit.metal("#8FA3B8"), [0, 0.6, 0]);
        kit.box([3.4, 0.3, 1.2], kit.material("#52637A"), [0, 0.36, 0]);
        kit.label("ZnO–Cr₂O₃, 573–673 K", [0, 0.5, 1], { tone: HEAT });
        return () => heat(0.9);
      },
    }),
    reaction({
      id: "ethanol",
      label: "Fermentation",
      final: 1,
      atoms: {
        ...Object.fromEntries(
          sugar.map((place, i) => [
            `c${i}`,
            a("C", [place, ends[i]], { r: 0.32 }),
          ]),
        ),
        ...Object.fromEntries(
          oxygen.map(([from, to], i) => [
            `o${i}`,
            a("O", [from, to], { r: 0.27 }),
          ]),
        ),
      } as Record<"c0" | "o0", ReturnType<typeof a>>,
      links: (
        [
          ["c0", "c1", "1"],
          ["c1", "c2", "10"],
          ["c2", "c3", "10"],
          ["c3", "c4", "10"],
          ["c4", "c5", "1"],
          ["c0", "o0", "20"],
          ["c1", "o1", "1"],
          ["c2", "o2", "12"],
          ["c3", "o3", "12"],
          ["c4", "o4", "1"],
          ["c5", "o5", "10"],
          ["c2", "o0", "02"],
          ["c3", "o5", "02"],
        ] as [string, string, string][]
      ).map(([p, q, order]): ["c0", "o0", string, string?] => [
        p as "c0",
        q as "o0",
        order,
        order === "02" ? NEW : undefined,
      ]),
      steps: [
        {
          f: 0,
          title: "One sugar molecule",
          text: "Invertase first splits cane sugar into glucose and fructose. Here is the open chain of one glucose with its six carbons and six oxygens. Hydrogens are left out.",
          equation: "C₁₂H₂₂O₁₁ + H₂O → 2C₆H₁₂O₆",
        },
        {
          f: 1,
          title: "Yeast cuts it into four pieces",
          text: "Zymase from yeast breaks the chain without air. The two ends become ethanol, with two carbons each. The two middle carbons become carbon dioxide, which bubbles away.",
          equation: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
        },
      ],
      labels: [
        ["Glucose", at(-0.2, -1.75), [0]],
        ["Ethanol", at(-1.5, 0.55), [1], NEW],
        ["Ethanol", at(-1.5, -1.4), [1], NEW],
        ["CO₂ gas", at(2.2, 0.8), [1], "#64748B"],
      ],
      legend: [L.C, L.O, [GOLD, "Yeast at work"], L.bond],
      takeaway:
        "Fermentation stops near 14 % alcohol. If air gets in, ethanol turns into ethanoic acid.",
      extra(kit) {
        const rise = kit.bubbles(9, "#FFFFFF", 0.075);
        const yeast = Array.from({ length: 7 }, (_, i) => {
          const cell = kit.ion("", GOLD, 0.16 + (i % 3) * 0.03);
          cell.position.set(-2.6 + i * 0.85, 0.2, 0.9 + (i % 2) * 0.35);
          return cell;
        });
        kit.label("Yeast", [-2.6, 0.6, 1], { tone: GOLD });
        return ({ t }, u) => {
          rise(t, [2.2, 2.4, -0.8], 2, [1.6, 0.6, 0.6], u > 0.7, 0.35);
          yeast.forEach(
            (cell, i) =>
              (cell.position.y = 0.2 + Math.abs(Math.sin(t * 2 + i)) * 0.07),
          );
        };
      },
    }),
  ],
});

export default function MethanolFermentation() {
  return <Stage lab={lab} about={ABOUT["methanol-fermentation"]} />;
}
