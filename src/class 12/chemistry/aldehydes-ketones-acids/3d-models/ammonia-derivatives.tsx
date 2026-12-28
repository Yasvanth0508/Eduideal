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
  GOLD,
  L,
  mixed,
  mixColor,
  NEW,
  processLab,
  R,
  reaction,
  testTube,
} from "../../organic/3d-models/shapes";

const PRODUCTS = [
  {
    z: "H",
    reagent: "Ammonia, NH₃",
    name: "Imine",
    formula: "R₂C=NH",
    color: ATOM.H,
    r: 0.28,
  },
  {
    z: "OH",
    reagent: "Hydroxylamine, NH₂OH",
    name: "Oxime",
    formula: "R₂C=N–OH",
    color: ATOM.O,
    r: 0.42,
  },
  {
    z: "NH₂",
    reagent: "Hydrazine, NH₂NH₂",
    name: "Hydrazone",
    formula: "R₂C=N–NH₂",
    color: "#4F5BD5",
    r: 0.44,
  },
  {
    z: "NHC₆H₅",
    reagent: "Phenylhydrazine",
    name: "Phenylhydrazone",
    formula: "R₂C=N–NH–C₆H₅",
    color: "#6B5B95",
    r: 0.52,
  },
  {
    z: "NHCONH₂",
    reagent: "Semicarbazide",
    name: "Semicarbazone",
    formula: "R₂C=N–NH–CONH₂",
    color: "#0D9488",
    r: 0.56,
  },
];
const TUBES = [
  { x: -2.3, name: "Propanone", good: true, solid: "#E8901B" },
  { x: 0, name: "Benzaldehyde", good: true, solid: "#D9481C" },
  { x: 2.3, name: "Ethanol", good: false, solid: "" },
];

export const lab = processLab({
  title: "Reactions with Ammonia Derivatives",
  badge: "6.7 · C=O BECOMES C=N",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "mechanism",
      label: "Add, then lose water",
      final: 3,
      atoms: {
        A: a(
          "R",
          [
            at(-1.1, -1, 0.3),
            at(-1.1, -1, 0.4),
            at(-1.1, -1, 0.4),
            at(-1.3, -0.95),
          ],
          { color: R, r: 0.42 },
        ),
        B: a(
          "R′",
          [
            at(-1.1, 1, -0.3),
            at(-1.1, 1, -0.4),
            at(-1.1, 1, -0.4),
            at(-1.3, 0.95),
          ],
          { color: R, r: 0.42 },
        ),
        C: a("C", [at(-0.4, 0)], { r: 0.4 }),
        O: a("O", [at(0.95, 0), at(0.25, 1.2), at(0.6, 1.4), at(2.6, 1.35)], {
          r: 0.36,
        }),
        N: a(
          "N",
          [at(2.5, -0.6), at(0.85, -0.45), at(0.85, -0.35), at(0.95, 0)],
          { r: 0.38 },
        ),
        Z: a(
          "Z",
          [at(3.4, -1.1), at(1.85, -0.95), at(1.85, -0.9), at(1.95, -0.6)],
          { color: "#8B3FD9", r: 0.4 },
        ),
        h1: a(
          "H",
          [at(2.1, 0.1), at(-0.35, 1.65), at(0.1, 1.85), at(2.1, 1.75)],
          { r: 0.22, color: GOLD },
        ),
        h2: a(
          "H",
          [at(1.9, -1.1), at(1.15, 0.35), at(1.25, 0.6), at(3.1, 1.75)],
          { r: 0.22, color: GOLD },
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "O", "21.0"],
        ["N", "Z", "1"],
        ["N", "h1", "1000"],
        ["N", "h2", "11.0"],
        ["C", "N", "0112", NEW],
        ["O", "h1", "0111", NEW],
        ["O", "h2", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A carbonyl compound and H₂N–Z",
          text: "Z stands for the rest of the reagent. Nitrogen has a lone pair, so it is the nucleophile.",
          equation: "R₂C=O + H₂N–Z",
        },
        {
          f: 1,
          title: "Addition",
          text: "Nitrogen bonds to carbon. One gold hydrogen moves to oxygen, which becomes –OH.",
        },
        {
          f: 2,
          title: "Water gets ready",
          text: "The –OH group picks up the second hydrogen from nitrogen.",
        },
        {
          f: 3,
          title: "C=N is formed",
          text: "Water leaves and a double bond forms between carbon and nitrogen.",
          equation: "R₂C=N–Z + H₂O",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        L.N,
        ["#8B3FD9", "Group Z"],
        [GOLD, "Hydrogens that go into water"],
        L.bond,
      ],
      takeaway:
        "The reaction works best in weakly acidic solution, near pH 3.5.",
      labels: [["Water", at(2.6, 0.7), [3], ATOM.water]],
    }),
    mixed({
      id: "products",
      label: "Five products",
      final: 4,
      atoms: {
        A: a("R", [at(-2.3, -1)], { color: R, r: 0.44 }),
        B: a("R′", [at(-2.3, 1)], { color: R, r: 0.44 }),
        C: a("C", [at(-1.3, 0)], { r: 0.42 }),
        N: a("N", [at(0.15, 0)], { r: 0.42 }),
        ...Object.fromEntries(
          PRODUCTS.map(({ z, color, r }, i) => [
            `Z${i}`,
            a(
              z,
              [0, 1, 2, 3, 4].map((f) => (f === i ? at(1.35, -0.75) : 0)),
              { color, r },
            ),
          ]),
        ),
      },
      links: [
        ["C", "A", "1"],
        ["C", "B", "1"],
        ["C", "N", "2"],
        ...PRODUCTS.map((_, i): [string, string, string, string] => [
          "N",
          `Z${i}`,
          [0, 1, 2, 3, 4].map((f) => (f === i ? "1" : "0")).join(""),
          NEW,
        ]),
      ],
      steps: PRODUCTS.map(({ name, reagent, formula }, f) => ({
        f,
        title: name,
        text: `Reagent: ${reagent}. The C=N part is always the same. Only the group on nitrogen changes.`,
        equation: formula,
      })),
      legend: [L.R, L.C, L.N, [NEW, "Bond to the group that changes"]],
      takeaway:
        "If the reagent is a primary amine, R–NH₂, the product is a Schiff base.",
      labels: PRODUCTS.map(
        ({ name }, i): [string, ReturnType<typeof at>, number[], string] => [
          name,
          at(0, -1.75),
          [i],
          NEW,
        ],
      ),
    }),
    reaction({
      id: "dnp",
      label: "2,4-DNP test",
      final: 1,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.3, 8.8], target: [0, 1.8, 0] },
      steps: [
        {
          f: 0,
          title: "Add 2,4-DNP reagent",
          text: "The clear yellow-orange reagent is added to a ketone, an aldehyde and an alcohol.",
        },
        {
          f: 1,
          title: "C=O gives a coloured solid",
          text: "Propanone and benzaldehyde give a yellow, orange or red solid. Ethanol has no C=O, so nothing settles.",
          equation: "R₂C=O + 2,4-DNPH → hydrazone↓ + H₂O",
        },
      ],
      legend: [
        ["#F2C56B", "2,4-DNP reagent"],
        ["#E8901B", "Hydrazone, orange solid"],
        ["#D9481C", "Hydrazone, red-orange solid"],
      ],
      takeaway:
        "The 2,4-DNP test shows that a compound is an aldehyde or a ketone. It does not tell which one.",
      extra(kit) {
        const runs = TUBES.map(({ x, name, good, solid }) => {
          const liquid = testTube(kit, x, "#F2C56B", 1.75);
          kit.label(name, [x, 0.12, 0.85]);
          kit.label(good ? "Positive" : "Negative", [x, 3.05, 0], {
            steps: [1],
            tone: good ? NEW : "#64748B",
          });
          const grains = Array.from({ length: good ? 24 : 0 }, (_, i) => {
            const ball = kit.ion("", solid, 0.085);
            const angle = noise(i) * 6.28;
            const far = Math.sqrt(noise(i, 2)) * 0.28;
            return {
              ball,
              x: x + Math.cos(angle) * far,
              z: Math.sin(angle) * far,
              y: 0.3 + (i % 5) * 0.1,
            };
          });
          return { liquid, grains, good };
        });
        return (_, u) =>
          runs.forEach(({ liquid, grains, good }) => {
            liquid.setColor(
              mixColor(
                "#F2C56B",
                good ? "#FBEFD3" : "#F2C56B",
                smooth(u, 0.4, 1),
              ),
              0.45,
            );
            grains.forEach(({ ball, x, y, z }, i) => {
              const fall = smooth(
                u,
                0.15 + (i % 8) * 0.05,
                0.6 + (i % 8) * 0.05,
              );
              ball.position.set(x, y + (1 - fall) * 1.2, z);
              grow(ball, smooth(u, 0.1 + (i % 8) * 0.05, 0.3 + (i % 8) * 0.05));
            });
          });
      },
    }),
  ],
});

export default function AmmoniaDerivatives() {
  return <Stage lab={lab} about={ABOUT["ammonia-derivatives"]} />;
}
