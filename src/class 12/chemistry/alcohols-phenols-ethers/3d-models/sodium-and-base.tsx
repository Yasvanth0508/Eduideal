"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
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

const ring = { at: at(-2.1, 0.1), size: 0.85 };

export const lab = processLab({
  title: "Alcohols and Phenols Give Up H⁺",
  badge: "6.1 & 6.3 · O–H BOND BREAKS",
  view: { position: [0.1, 3.1, 8.8], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    ["Bond that breaks", "O–H"],
    ["Who reacts", mode === "sodium" ? "Alcohols and phenols" : "Phenols only"],
  ],
  modes: [
    reaction({
      id: "sodium",
      label: "With sodium",
      final: 2,
      atoms: {
        Ra: a("R", [at(-2.9, 0.75)], { color: R, r: 0.42 }),
        Oa: a("O", [at(-1.6, 0.75)], { r: 0.33, charge: "  -" }),
        Ha: a("H", [at(-1.05, 1.35), at(-0.65, 1.25), at(-0.28, 1.75)], {
          r: 0.21,
        }),
        Na: a("Na", [at(-1.1, -1.25), at(-1.1, -0.1), at(-0.85, 0.05)], {
          r: 0.38,
          charge: "  +",
        }),
        Rb: a("R", [at(2.9, 0.75)], { color: R, r: 0.42 }),
        Ob: a("O", [at(1.6, 0.75)], { r: 0.33, charge: "  -" }),
        Hb: a("H", [at(1.05, 1.35), at(0.65, 1.25), at(0.28, 1.75)], {
          r: 0.21,
        }),
        Nb: a("Na", [at(1.1, -1.25), at(1.1, -0.1), at(0.85, 0.05)], {
          r: 0.38,
          charge: "  +",
        }),
      },
      links: [
        ["Ra", "Oa", "1"],
        ["Rb", "Ob", "1"],
        ["Oa", "Ha", "1.0"],
        ["Ob", "Hb", "1.0"],
        ["Ha", "Hb", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Two alcohols and two sodium atoms",
          text: "Sodium metal easily gives away one electron. The hydrogen on oxygen is ready to take it.",
          equation: "2R–OH + 2Na",
        },
        {
          f: 1,
          title: "O–H bonds break",
          text: "Each hydrogen takes an electron from sodium and lets go of oxygen.",
        },
        {
          f: 2,
          title: "Hydrogen gas and an alkoxide",
          text: "The two hydrogens pair up and bubble away. Oxygen keeps a negative charge with Na⁺ beside it.",
          equation: "2R–OH + 2Na → 2R–O⁻Na⁺ + H₂↑",
        },
      ],
      labels: [["H₂ gas", at(1.05, 1.75), [2], NEW]],
      legend: [L.R, L.O, L.H, [METAL.Na, "Sodium"], L.bond],
      takeaway:
        "Bubbles of hydrogen show an –OH group. Phenol gives sodium phenoxide in the same way.",
      extra(kit) {
        const rise = kit.bubbles(8, "#FFFFFF", 0.08);
        return ({ t }, u) =>
          rise(t, [0, 3.2, -0.6], 1.4, [1.6, 0.2, 0.6], u > 1.6, 0.4);
      },
    }),
    reaction({
      id: "base",
      label: "Phenol and NaOH",
      final: 2,
      rings: [ring],
      atoms: {
        O: a("O", [at(-0.35, 0.1)], { r: 0.34, charge: "  -" }),
        r: a("", [at(-1.25, 0.1)], { r: 0.18 }),
        H: a("H", [at(0.25, 0.65), at(0.85, 0.6), at(1.75, 0.95)], { r: 0.21 }),
        B: a("OH", [at(2.4, 0.6), at(1.7, 0.6), at(2.5, 0.95)], {
          color: ATOM.water,
          r: 0.38,
          charge: "-- ",
        }),
        N: a("Na", [at(2.7, -0.75), at(2, -0.75), at(0.45, -0.55)], {
          r: 0.38,
          charge: "+",
        }),
      },
      links: [
        ["r", "O", "1"],
        ["O", "H", "1.0"],
        ["B", "H", "0.1", NEW],
      ],
      pairs: [["B", [-1, 0], "100"]],
      steps: [
        {
          f: 0,
          title: "Phenol meets a base",
          text: "Sodium hydroxide is a much weaker reagent than sodium metal, yet phenol still reacts with it.",
          equation: "C₆H₅OH + NaOH",
        },
        {
          f: 1,
          title: "H⁺ is passed over",
          text: "Hydroxide pulls the hydrogen off as H⁺.",
        },
        {
          f: 2,
          title: "Sodium phenoxide and water",
          text: "The negative charge on oxygen is shared by the ring, so phenoxide is stable. Alcohols do not react with NaOH in this way.",
          equation: "C₆H₅OH + NaOH → C₆H₅O⁻Na⁺ + H₂O",
        },
      ],
      labels: [["Water", ["B", 0.05, 0.66], [2], ATOM.water]],
      legend: [L.ring, L.O, L.H, [METAL.Na, "Sodium ion"], L.bond],
      takeaway: "Reaction with NaOH separates phenols from alcohols.",
    }),
  ],
});

export default function SodiumAndBase() {
  return <Stage lab={lab} about={ABOUT["sodium-and-base"]} />;
}
