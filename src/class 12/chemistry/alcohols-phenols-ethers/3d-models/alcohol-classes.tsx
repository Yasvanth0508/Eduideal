"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  hexagon,
  kekule,
  L,
  mixed,
  parts,
  processLab,
  R,
  reaction,
  TETRA,
} from "../../organic/3d-models/shapes";

const s = TETRA.map(([x, y, z]) => at(x - 0.3, y, z));
const C = at(0.9, 0);
const O = at(2.2, 0);
const near = hexagon(at(-1.2, 0), 0.8);
const joined = hexagon(at(0.1, 0), 0.8);
const ring = parts(kekule("r", [near, near, near, joined], ["A"]));
for (const atom of Object.values(ring.atoms))
  atom.at = [0, atom.at[1], 0, atom.at[3]];

export const lab = processLab({
  title: "Kinds of Alcohol",
  badge: "1.1–1.2 · CLASSIFICATION",
  view: { position: [0.7, 3.1, 7.4], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "degree"
      ? [
          [
            "Class",
            ["Primary (1°)", "Secondary (2°)", "Tertiary (3°)"][
              Math.round(go / 50)
            ],
          ],
          ["Carbons on the gold carbon", String(1 + Math.round(go / 50))],
        ]
      : mode === "count"
        ? [["–OH groups", String(1 + Math.round(go / 50))]]
        : [
            ["Carbon holding –OH", go < 50 ? "sp³" : "sp²"],
            [
              "Class",
              [
                "Allylic alcohol",
                "Benzylic alcohol",
                "Vinylic alcohol",
                "Phenol",
              ][Math.round((go / 100) * 3)],
            ],
          ],
  modes: [
    reaction({
      id: "degree",
      label: "1°, 2° or 3°",
      final: 2,
      atoms: {
        C: a("C", [at(-0.3, 0)], { r: 0.38 }),
        O: a("OH", [s[1]], { color: ATOM.O, r: 0.4 }),
        A: a("CH₃", [s[0]], { color: R, r: 0.42 }),
        h: a("H", [s[2], 0, 0], { r: 0.22 }),
        B: a("CH₃", [0, s[2], s[2]], { color: R, r: 0.42 }),
        k: a("H", [s[3], s[3], 0], { r: 0.22 }),
        D: a("CH₃", [0, 0, s[3]], { color: R, r: 0.42 }),
      },
      links: [
        ["C", "O", "1"],
        ["C", "A", "1"],
        ["C", "h", "1"],
        ["C", "B", "1"],
        ["C", "k", "1"],
        ["C", "D", "1"],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "Primary alcohol",
          text: "Look only at the gold carbon, the one that holds –OH. One other carbon is attached to it.",
          equation: "CH₃–CH₂–OH · ethanol",
        },
        {
          f: 1,
          title: "Secondary alcohol",
          text: "Two carbons are now attached to the gold carbon.",
          equation: "(CH₃)₂CH–OH · propan-2-ol",
        },
        {
          f: 2,
          title: "Tertiary alcohol",
          text: "Three carbons are attached and no hydrogen is left on the gold carbon. This is why 3° alcohols resist oxidation.",
          equation: "(CH₃)₃C–OH · 2-methylpropan-2-ol",
        },
      ],
      legend: [[GOLD, "Carbon holding –OH"], L.R, L.O, L.H],
      takeaway: "Count the carbons attached to the carbon that holds –OH.",
    }),
    mixed({
      id: "position",
      label: "Where –OH sits",
      final: 3,
      atoms: {
        ...ring.atoms,
        O: a("OH", [O], { color: ATOM.O, r: 0.4 }),
        A: a("CH₂", [C, C, 0, 0], { r: 0.4 }),
        V: a("CH", [0, 0, C, 0], { r: 0.38 }),
        P: a("CH", [at(-0.5, 0.45), 0, 0, 0], { r: 0.38 }),
        Q: a("CH₂", [at(-1.9, -0.05), 0, 0, 0], { r: 0.4 }),
        W: a("CH₂", [0, 0, at(-0.5, 0.45), 0], { r: 0.4 }),
      },
      links: [
        ...ring.links,
        ["A", "O", "1"],
        ["V", "O", "1"],
        ["r0", "O", "0001"],
        ["P", "A", "1"],
        ["P", "Q", "2"],
        ["r0", "A", "0100"],
        ["W", "V", "2"],
      ],
      glow: [
        ["A", "1"],
        ["V", "1"],
        ["r0", "0001"],
      ],
      steps: [
        {
          f: 0,
          title: "Allylic alcohol",
          text: "–OH is on an sp³ carbon next to a C=C double bond.",
          equation: "CH₂=CH–CH₂–OH",
        },
        {
          f: 1,
          title: "Benzylic alcohol",
          text: "–OH is on an sp³ carbon next to a benzene ring.",
          equation: "C₆H₅–CH₂–OH",
        },
        {
          f: 2,
          title: "Vinylic alcohol",
          text: "–OH is on a carbon of the double bond itself. This carbon is sp².",
          equation: "CH₂=CH–OH",
        },
        {
          f: 3,
          title: "Phenol",
          text: "–OH is bonded straight to the benzene ring. This is a phenol, not an alcohol.",
          equation: "C₆H₅–OH",
        },
      ],
      legend: [[GOLD, "Carbon holding –OH"], L.C, L.O],
      takeaway:
        "C₆H₅CH₂OH is an alcohol. C₆H₅OH is a phenol. One CH₂ makes the difference.",
    }),
    reaction({
      id: "count",
      label: "How many –OH",
      final: 2,
      atoms: {
        M: a("CH₃", [at(-0.75, 0), 0, 0], { r: 0.42 }),
        A: a("CH₂", [0, at(-0.75, 0), at(-1.6, 0)], { r: 0.42 }),
        K: a("CH", [0, 0, at(0, -0.15)], { r: 0.4 }),
        B: a("CH₂", [at(0.75, 0), at(0.75, 0), at(1.6, 0)], { r: 0.42 }),
        Ob: a("OH", [at(0.75, 1.3), at(0.75, 1.3), at(1.6, 1.3)], {
          color: ATOM.O,
          r: 0.4,
        }),
        Oa: a("OH", [0, at(-0.75, 1.3), at(-1.6, 1.3)], {
          color: ATOM.O,
          r: 0.4,
        }),
        Ok: a("OH", [0, 0, at(0, 1.2)], { color: ATOM.O, r: 0.4 }),
      },
      links: [
        ["M", "B", "100"],
        ["A", "B", "010"],
        ["A", "K", "001"],
        ["K", "B", "001"],
        ["B", "Ob", "1"],
        ["A", "Oa", "1"],
        ["K", "Ok", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "Monohydric",
          text: "One –OH group in the molecule.",
          equation: "CH₃CH₂OH · ethanol",
        },
        {
          f: 1,
          title: "Dihydric",
          text: "Two –OH groups on neighbouring carbons. This is used as antifreeze.",
          equation: "HOCH₂–CH₂OH · ethane-1,2-diol",
        },
        {
          f: 2,
          title: "Trihydric",
          text: "Three –OH groups. Glycerol is thick and mixes easily with water because of its many hydrogen bonds.",
          equation: "Propane-1,2,3-triol · glycerol",
        },
      ],
      legend: [L.C, L.O],
      takeaway: "Alcohols with several –OH groups are called polyhydric.",
    }),
  ],
});

export default function AlcoholClasses() {
  return <Stage lab={lab} about={ABOUT["alcohol-classes"]} />;
}
