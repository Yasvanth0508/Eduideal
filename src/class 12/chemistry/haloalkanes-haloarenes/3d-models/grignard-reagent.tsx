"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  ATOM,
  L,
  METAL,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "The Grignard Reagent",
  badge: "8.1 · R–Mg–X",
  view: { position: [0.1, 3.1, 8.6], target: [0, 2.05, 0] },
  readouts: ({ go }, mode) =>
    mode === "make"
      ? [
          ["Solvent", "Dry ether"],
          [
            "Carbon next to Mg",
            go > 80 ? "Slightly negative" : "Slightly positive (C–Br)",
          ],
        ]
      : [
          ["Product", "Ethane"],
          ["Why ether must be dry", "Water destroys the reagent"],
        ],
  modes: [
    reaction({
      id: "make",
      label: "Making it",
      final: 2,
      atoms: {
        R: a("C₂H₅", [at(-1.1, 0.6), at(-1.35, 0.3), at(-1.75, 0.45)], {
          color: R,
          r: 0.5,
        }),
        X: a("Br", [at(0.35, 0.6), at(1.35, 0.3), at(1.65, 0.45)], { r: 0.42 }),
        M: a("Mg", [at(0, -1.2), at(0, -0.65), at(0, 0.45)], {
          color: METAL.Mg,
          r: 0.46,
        }),
      },
      links: [
        ["R", "X", "1.0"],
        ["R", "M", "0.1", NEW],
        ["M", "X", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Magnesium in dry ether",
          text: "Bromoethane drips onto clean magnesium. The flask must be free of moisture.",
          equation: "C₂H₅–Br + Mg",
        },
        {
          f: 1,
          title: "Magnesium slips in",
          text: "A magnesium atom at the surface moves in between carbon and bromine. The C–Br bond opens.",
        },
        {
          f: 2,
          title: "R–Mg–X",
          text: "Carbon is now bonded to a metal. Magnesium gives electrons to carbon, so this carbon becomes δ⁻. That is the opposite of an alkyl halide.",
          equation: "C₂H₅Br + Mg → C₂H₅–Mg–Br",
        },
      ],
      labels: [
        ["δ⁺", ["R", 0, 0.8], [0]],
        ["δ⁻", ["R", 0, 0.8], [2], "#1D4ED8"],
        ["δ⁺", ["M", 0, 0.75], [2], "#C0222E"],
      ],
      legend: [L.R, L.Br, [METAL.Mg, "Magnesium"], L.bond],
      takeaway:
        "The C–Mg bond is covalent but very polar. The carbon behaves almost like a negative ion.",
      extra(kit) {
        const metal = kit.metal("#A9BDB6");
        kit.box([3.2, 0.3, 1.3], metal, [0, 0.17, 0]);
        kit.label("Magnesium ribbon", [0, 0.17, 0.95], { tone: METAL.Mg });
        return () => undefined;
      },
    }),
    reaction({
      id: "water",
      label: "Water spoils it",
      final: 2,
      atoms: {
        R: a("C₂H₅", [at(-2.3, 0), at(-1.8, 0.1), at(-2.2, 0.8)], {
          color: R,
          r: 0.5,
        }),
        M: a("Mg", [at(-0.75, 0), at(-0.35, -0.5), at(1.1, -0.35)], {
          color: METAL.Mg,
          r: 0.46,
        }),
        X: a("Br", [at(0.75, 0), at(0.75, -1.05), at(2.35, -0.8)], { r: 0.42 }),
        H: a("H", [at(1.95, 0.95), at(-0.75, 0.75), at(-1.25, 1.2)], {
          r: 0.22,
        }),
        O: a("OH", [at(2.75, 1.25), at(0.45, 0.65), at(1.7, 0.95)], {
          color: ATOM.O,
          r: 0.37,
        }),
      },
      links: [
        ["R", "M", "1.0"],
        ["M", "X", "1"],
        ["H", "O", "1.0"],
        ["R", "H", "0.1", NEW],
        ["M", "O", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A drop of water",
          text: "Water carries a slightly positive hydrogen. The carbon next to magnesium is slightly negative.",
          equation: "C₂H₅MgBr + H₂O",
        },
        {
          f: 1,
          title: "Carbon grabs hydrogen",
          text: "The δ⁻ carbon takes H from water while oxygen moves to magnesium.",
        },
        {
          f: 2,
          title: "Only an alkane is left",
          text: "The reagent has turned into ethane and cannot be used any more. Alcohols and amines spoil it in the same way.",
          equation: "C₂H₅MgBr + H₂O → C₂H₆ + Mg(OH)Br",
        },
      ],
      labels: [
        ["Water", ["O", 0, 0.65], [0], ATOM.water],
        ["Ethane", ["R", -0.1, -0.8], [2], NEW],
      ],
      legend: [L.R, [METAL.Mg, "Magnesium"], L.Br, L.O, L.H, L.bond],
      takeaway:
        "Any compound with an acidic hydrogen turns RMgX into the alkane RH.",
      extra(kit) {
        const drops = [0, 1, 2].map(() => kit.ion("", ATOM.water, 0.12));
        return ({ t }, u) =>
          drops.forEach((drop, i) => {
            const fall = (t * 0.5 + i / 3) % 1;
            drop.position.set(3 + i * 0.25, 4.6 - fall * 1.1, 0.2);
            grow(drop, u < 0.4 ? 1 - smooth(fall, 0.8, 1) : 0);
          });
      },
    }),
  ],
});

export default function GrignardReagent() {
  return <Stage lab={lab} about={ABOUT["grignard-reagent"]} />;
}
