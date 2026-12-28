"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  GOLD,
  hexagon,
  kekule,
  L,
  mixed,
  NEW,
  parts,
  processLab,
  R,
} from "../../organic/3d-models/shapes";

const corner = hexagon(at(-2.3, 0), 0.86);
const seat = corner(0, 2);
export const lab = processLab({
  title: "The Cumene Process",
  badge: "4.4 & 4.6 · PHENOL AND ACETONE",
  view: { position: [0.2, 3, 9], target: [0.1, 2.1, 0] },
  readouts: ({ go }) => [
    [
      "Now in the flask",
      [
        "Cumene and oxygen",
        "Cumene hydroperoxide",
        "Ring has moved to oxygen",
        "Phenol and acetone",
      ][Math.round((go / 100) * 3)],
    ],
    ["Valuable products", "Two at once"],
  ],
  modes: [
    mixed({
      id: "cumene",
      label: "Cumene to phenol",
      final: 3,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          C: a("C", [seat, seat, at(0.85, 0), at(1.9, 0)], {
            r: 0.38,
            charge: "  + ",
          }),
          A: a(
            "CH₃",
            [at(-0.35, 1.3), at(-0.4, 1.3), at(1.1, 1.3), at(1.3, 1.2)],
            { color: R, r: 0.42 },
          ),
          B: a(
            "CH₃",
            [at(-0.35, -1.3), at(-0.4, -1.3), at(1.1, -1.3), at(1.3, -1.2)],
            { color: R, r: 0.42 },
          ),
          O1: a("O", [at(1.9, 0), at(0.75, 0), seat, seat], { r: 0.33 }),
          O2: a("O", [at(2.65, 0), at(1.75, 0.55), at(2.7, 0.45), at(3.2, 0)], {
            r: 0.33,
          }),
          H: a(
            "H",
            [at(0.35, 0.45), at(2.4, 0.15), at(3.2, 0.95), at(-0.05, 0.6)],
            { r: 0.2 },
          ),
          K: a("H", [0, at(3.2, 1.35), at(3.25, -0.05), at(3.1, 1.45)], {
            r: 0.2,
            charge: " + +",
          }),
        },
        links: [
          ["r0", "C", "1100"],
          ["C", "A", "1"],
          ["C", "B", "1"],
          ["O1", "O2", "2100"],
          ["C", "O1", "0110", NEW],
          ["C", "H", "1000"],
          ["O2", "H", "0110"],
          ["O2", "K", "0010"],
          ["r0", "O1", "0011", NEW],
          ["C", "O2", "0002", NEW],
          ["O1", "H", "0001", NEW],
        ],
      }),
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "Cumene and air",
          text: "Cumene is benzene with an isopropyl group. The gold carbon holds one hydrogen, and oxygen from the air attacks there.",
          equation: "C₆H₅CH(CH₃)₂ + O₂",
        },
        {
          f: 1,
          title: "Cumene hydroperoxide",
          text: "O₂ slips in between carbon and hydrogen. The O–O bond is weak.",
          equation: "C₆H₅–C(CH₃)₂–O–O–H",
        },
        {
          f: 2,
          title: "Acid breaks the O–O bond",
          text: "Water leaves and the ring jumps from carbon to oxygen. The gold carbon becomes positive.",
        },
        {
          f: 3,
          title: "Two products",
          text: "Water comes back and splits the molecule. Phenol is on the left and acetone on the right.",
          equation: "→ C₆H₅OH + CH₃–CO–CH₃",
        },
      ],
      labels: [
        ["Phenol", at(-1.9, -1.45), [3], NEW],
        ["Acetone (propanone)", at(2.2, -1.75), [3], NEW],
        ["Weak O–O bond", at(1.5, 1.15), [1], "#C0222E"],
      ],
      legend: [
        L.C,
        [R, "CH₃ group"],
        L.O,
        L.H,
        [GOLD, "Carbon to watch"],
        L.bond,
      ],
      takeaway:
        "Most phenol is made this way because acetone comes free with it, one mole for each mole of phenol.",
    }),
  ],
});

export default function CumeneProcess() {
  return <Stage lab={lab} about={ABOUT["cumene-process"]} />;
}
