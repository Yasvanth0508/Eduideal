"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  GOLD,
  hexagon,
  L,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const ring = { at: at(-1.75, -0.1), size: 0.9 };
const corner = hexagon(ring.at, ring.size);
const bent = (
  id: string,
  label: string,
  lines: { angle: string; length: string },
  atoms: Parameters<typeof reaction>[0]["atoms"],
  links: [string, string, string][],
  steps: [string, string, string?][],
  takeaway: string,
  rings?: { at: ReturnType<typeof at>; size: number }[],
) =>
  reaction<string>({
    id,
    label,
    final: 1,
    still: true,
    rings,
    atoms,
    links,
    pairs: [
      ["O", [-0.45, 0.89], "1"],
      ["O", [0.5, 0.87], "1"],
    ],
    steps: steps.map(([title, text, equation], f) => ({
      f: Math.min(f, 1),
      title,
      text,
      equation,
    })),
    labels: [
      [lines.angle, at(0.45, -0.42), [0, 1], GOLD],
      [lines.length, at(-0.35, 0.62), [0, 1]],
    ],
    legend: [L.C, L.O, L.H, L.pair, ...(rings ? [L.ring] : [])],
    takeaway,
  });
const O = a("O", [at(0.4, 0.35)], { r: 0.42 });

export const lab = processLab({
  title: "Shape Around the Oxygen",
  badge: "1.3 & 2.4 · ANGLES AND LENGTHS",
  view: { position: [0.3, 2.7, 6.8], target: [0, 2.15, 0] },
  readouts: () => [
    ["Alcohol", "108.9° · C–O 142 pm"],
    ["Phenol", "109° · C–O 136 pm"],
    ["Ether", "111.7° · C–O 141 pm"],
  ],
  modes: [
    bent(
      "alcohol",
      "Alcohol",
      { angle: "108.9°", length: "142 pm" },
      {
        C: a("C", [at(-1.15, -0.25)], { r: 0.4 }),
        O,
        H: a("H", [at(1.35, -0.5)], { r: 0.24 }),
        h1: a("H", [at(-1.7, 0.75)], { r: 0.22 }),
        h2: a("H", [at(-1.85, -0.75, 0.75)], { r: 0.22 }),
        h3: a("H", [at(-1.35, -1.05, -0.75)], { r: 0.22 }),
      },
      [
        ["C", "O", "1"],
        ["O", "H", "1"],
        ["C", "h1", "1"],
        ["C", "h2", "1"],
        ["C", "h3", "1"],
      ],
      [
        [
          "A bent C–O–H",
          "Oxygen has two bonds and two lone pairs, shown in yellow. The bonds are not in a straight line.",
          "CH₃–OH",
        ],
        [
          "Lone pairs push harder",
          "The two lone pairs repel the bonds and close the angle to 108.9°, a little less than the ideal 109.5°.",
        ],
      ],
      "Two lone pairs squeeze the C–O–H angle below 109.5°.",
    ),
    bent(
      "phenol",
      "Phenol",
      { angle: "109°", length: "136 pm" },
      {
        C: a("", [corner(0)], { r: 0.18 }),
        O,
        H: a("H", [at(1.35, -0.5)], { r: 0.24 }),
      },
      [
        ["C", "O", "1"],
        ["O", "H", "1"],
      ],
      [
        [
          "Oxygen on an sp² carbon",
          "The ring carbon is sp², so it pulls the electrons closer than an sp³ carbon does.",
          "C₆H₅–OH",
        ],
        [
          "A shorter bond",
          "A lone pair of oxygen is shared with the ring. The C–O bond is partly double, so it is only 136 pm long.",
        ],
      ],
      "The C–O bond in phenol is shorter than in alcohols: 136 pm against 142 pm.",
      [ring],
    ),
    bent(
      "ether",
      "Ether",
      { angle: "111.7°", length: "141 pm" },
      {
        C: a("CH₃", [at(-1.15, -0.35)], { r: 0.46 }),
        O,
        H: a("CH₃", [at(1.95, -0.35)], { r: 0.46 }),
      },
      [
        ["C", "O", "1"],
        ["O", "H", "1"],
      ],
      [
        [
          "Two carbon groups",
          "In an ether oxygen joins two carbon groups. If they are the same the ether is symmetrical, if not it is mixed.",
          "CH₃–O–CH₃",
        ],
        [
          "Bulky groups open the angle",
          "The two CH₃ groups push each other apart. The angle grows to 111.7°, more than the tetrahedral angle.",
        ],
      ],
      "Repulsion between the two groups makes the C–O–C angle larger than 109.5°.",
    ),
  ],
});

export default function BondShape() {
  return <Stage lab={lab} about={ABOUT["bond-shape"]} />;
}
