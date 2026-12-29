"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const FIRST = "#C2557A";
const SECOND = "#8B3FD9";
export const lab = processLab({
  title: "Hemiacetals and Acetals",
  badge: "6.6 · ALCOHOLS ADD TO C=O",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    reaction({
      id: "acetal",
      label: "Two alcohols add",
      final: 4,
      atoms: {
        R: a("R", [at(-1.35, -0.95)], { color: R, r: 0.42 }),
        h: a("H", [at(-0.95, 0.95)], { r: 0.22 }),
        C: a("C", [at(-0.3, 0)], { r: 0.4 }),
        O: a(
          "O",
          [
            at(1.05, 0),
            at(0.85, 0.75),
            at(0.85, 0.75),
            at(1.45, 1.1),
            at(2.35, 1.35),
          ],
          { r: 0.35 },
        ),
        A: a(
          "O",
          [
            at(-2.9, 1.35),
            at(0.35, -1.15),
            at(0.35, -1.15),
            at(0.35, -1.15),
            at(0.1, -1.2),
          ],
          { r: 0.35, color: FIRST },
        ),
        Ra: a(
          "R′",
          [
            at(-3.5, 0.6),
            at(1.4, -1.5),
            at(1.4, -1.5),
            at(1.4, -1.5),
            at(1.15, -1.55),
          ],
          { color: "#B4532A", r: 0.4 },
        ),
        Ha: a(
          "H",
          [
            at(-2.3, 1.7),
            at(1.5, 1.1),
            at(1.5, 1.1),
            at(1.95, 1.5),
            at(2.85, 1.7),
          ],
          { r: 0.21, color: GOLD },
        ),
        B: a("O", [0, 0, at(2.75, -0.3), at(1.1, 0.05), at(0.95, 0.35)], {
          r: 0.35,
          color: SECOND,
        }),
        Rb: a("R′", [0, 0, at(3.4, -0.95), at(2.15, -0.25), at(2, 0.1)], {
          color: "#B4532A",
          r: 0.4,
        }),
        Hb: a("H", [0, 0, at(2.85, 0.45), at(1.75, 0.6), at(1.95, 1.75)], {
          r: 0.21,
          color: GOLD,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "h", "1"],
        ["C", "O", "211.0"],
        ["A", "Ra", "1"],
        ["A", "Ha", "10000"],
        ["O", "Ha", "01111", NEW],
        ["C", "A", "01111", NEW],
        ["B", "Rb", "1"],
        ["B", "Hb", "00100"],
        ["O", "Hb", "000.1", NEW],
        ["C", "B", "000.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "An aldehyde and an alcohol",
          text: "Dry HCl gas supplies H⁺, which makes C=O more reactive.",
          equation: "R–CHO + R′OH",
        },
        {
          f: 1,
          title: "First alcohol: a hemiacetal",
          text: "The carbon now holds –OH and –OR′. Hemi means half.",
          equation: "R–CH(OH)(OR′)",
        },
        {
          f: 2,
          title: "A second alcohol arrives",
          text: "Acid helps the –OH group to leave.",
        },
        {
          f: 3,
          title: "Water starts to leave",
          text: "The purple oxygen of the second alcohol moves in while –OH goes out as water.",
        },
        {
          f: 4,
          title: "An acetal",
          text: "Two –OR′ groups are on the same carbon.",
          equation: "R–CH(OR′)₂ + H₂O",
        },
      ],
      legend: [
        L.R,
        L.C,
        [FIRST, "Oxygen of the first alcohol"],
        [SECOND, "Oxygen of the second alcohol"],
        [ATOM.O, "Oxygen that becomes water"],
        L.bond,
      ],
      takeaway:
        "Every step can run backwards. Water with acid turns an acetal back into the aldehyde.",
      labels: [
        ["Hemiacetal", at(-2.35, 0.5), [1], FIRST],
        ["Acetal", at(-2.35, 0.5), [4], NEW],
        ["Water", at(3.1, 1.15), [4], ATOM.water],
      ],
    }),
    reaction({
      id: "cyclic",
      label: "Ring with glycol",
      final: 3,
      atoms: {
        R: a(
          "R",
          [at(-2.7, 0.75), at(-2.5, 0.75), at(-2.35, 0.75), at(-2.35, 0.75)],
          { color: R, r: 0.42 },
        ),
        S: a(
          "R′",
          [
            at(-2.7, -0.95),
            at(-2.5, -0.95),
            at(-2.35, -0.95),
            at(-2.35, -0.95),
          ],
          { color: R, r: 0.42 },
        ),
        C: a(
          "C",
          [at(-1.65, -0.1), at(-1.45, -0.1), at(-1.3, -0.1), at(-1.3, -0.1)],
          { r: 0.4 },
        ),
        O: a(
          "O",
          [at(-0.35, -0.1), at(-0.55, 0.95), at(-0.5, 1.45), at(0.1, 1.55)],
          { r: 0.35 },
        ),
        A: a(
          "O",
          [at(1.4, -1), at(-0.2, -0.85), at(-0.3, -0.85), at(-0.35, -0.85)],
          { r: 0.35, color: FIRST },
        ),
        Ca: a(
          "CH₂",
          [at(2.4, -0.7), at(0.95, -0.85), at(0.9, -0.7), at(0.85, -0.6)],
          { r: 0.38 },
        ),
        Cb: a(
          "CH₂",
          [at(2.4, 0.35), at(1.35, 0.25), at(0.95, 0.4), at(0.85, 0.45)],
          { r: 0.38 },
        ),
        B: a(
          "O",
          [at(1.4, 0.75), at(0.85, 1.15), at(-0.1, 0.55), at(-0.35, 0.65)],
          { r: 0.35, color: SECOND },
        ),
        Ha: a(
          "H",
          [at(0.9, -0.6), at(-1.1, 1.35), at(-1.05, 1.8), at(-0.4, 2.0)],
          { r: 0.2, color: GOLD },
        ),
        Hb: a(
          "H",
          [at(1.05, 1.25), at(1.25, 1.65), at(0.1, 1.5), at(0.6, 2.0)],
          { r: 0.2, color: GOLD },
        ),
      },
      links: [
        ["R", "C", "1"],
        ["S", "C", "1"],
        ["C", "O", "21.0"],
        ["A", "Ca", "1"],
        ["Ca", "Cb", "1"],
        ["Cb", "B", "1"],
        ["A", "Ha", "1000"],
        ["B", "Hb", "11.0"],
        ["C", "A", "0111", NEW],
        ["O", "Ha", "0111", NEW],
        ["C", "B", "00.1", NEW],
        ["O", "Hb", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Ethylene glycol has two –OH groups",
          text: "Both can react with the same carbonyl carbon.",
          equation: "R–CO–R′ + HO–CH₂–CH₂–OH",
        },
        {
          f: 1,
          title: "The first end adds",
          text: "This gives a hemiketal. The other –OH is close by.",
        },
        {
          f: 2,
          title: "The second end closes the ring",
          text: "It pushes out the old carbonyl oxygen as water.",
        },
        {
          f: 3,
          title: "A cyclic ketal",
          text: "A five-membered ring covers the carbonyl carbon.",
          equation: "Cyclic ketal + H₂O",
        },
      ],
      legend: [
        L.R,
        L.C,
        [FIRST, "First oxygen of glycol"],
        [SECOND, "Second oxygen of glycol"],
        [ATOM.O, "Oxygen that becomes water"],
        L.bond,
      ],
      takeaway:
        "The ring protects C=O while other parts of a molecule react. Dilute acid removes it later.",
      labels: [["Water", at(1.2, 1.55), [3], ATOM.water]],
    }),
  ],
});

export default function AcetalFormation() {
  return <Stage lab={lab} about={ABOUT["acetal-formation"]} />;
}
