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
  HUE,
  kekule,
  L,
  mixed,
  NEW,
  parts,
  processLab,
  type Tag,
} from "../../organic/3d-models/shapes";

const corner = hexagon(at(-0.75, -0.25), 0.92, 90);
const HSO4: Tag = ["HSO₄", HUE.S, 0.44];
interface Case {
  id: string;
  label: string;
  group: Tag;
  e: Tag;
  base: Tag;
  reagent: string;
  product: string;
  equation: string;
}
/** The newcomer enters at the meta place, corner 4. */
const meta = ({
  id,
  label,
  group,
  e,
  base,
  reagent,
  product,
  equation,
}: Case) => {
  const [ex, ey] = corner(4, 2.05);
  return mixed({
    id,
    label,
    final: 2,
    ...parts(kekule("r", corner, ["A", 4, "A"]), {
      atoms: {
        G: a(group[0], [corner(0, 1.95)], { color: group[1], r: group[2] }),
        E: a(e[0], [at(2.4, 0.9), [ex + 0.05, ey + 0.35, 0.25], [ex, ey, 0]], {
          color: e[1],
          r: e[2],
          charge: "+  ",
        }),
        H: a("H", [corner(4, 1.6), [ex - 0.4, ey - 0.45, 0], at(2.35, -1.35)], {
          r: 0.2,
        }),
        X: a(base[0], [at(3.1, -0.6), at(2.6, -1.25), at(2.95, -1.25)], {
          color: base[1],
          r: base[2],
          charge: "-- ",
        }),
      },
      links: [
        ["r0", "G", "1"],
        ["r4", "H", "110"],
        ["r4", "E", "011", NEW],
        ["H", "X", "001"],
      ],
    }),
    glow: [
      ["r4", "100"],
      ["r2", "100"],
    ],
    steps: [
      {
        f: 0,
        title: "The group pulls electrons out",
        text: "C=O next to the ring makes the ortho and para carbons electron-poor, marked δ+. The two meta carbons, in gold, are less affected.",
        equation: reagent,
      },
      {
        f: 1,
        title: "Attack at the meta carbon",
        text: "The positive charge of the ring is shared by three carbons. None of them is the carbon that holds the C=O group, so this path is easier.",
      },
      {
        f: 2,
        title: product,
        text: "Hydrogen leaves and the ring becomes stable again. The newcomer is at position 3.",
        equation,
      },
    ],
    labels: [
      ["δ+", ["r1", -0.42, 0.12], [0], "#C0222E"],
      ["δ+", ["r5", 0.42, 0.12], [0], "#C0222E"],
      ["δ+", ["r3", 0, -0.42], [0], "#C0222E"],
      ["Meta", ["r4", 0.1, -0.42], [0], GOLD],
      ["Meta", ["r2", -0.1, -0.42], [0], GOLD],
    ],
    legend: [
      L.C,
      [group[1], `${group[0]} group`],
      [e[1], `Incoming ${e[0]}`],
      ["#C0222E", "Positive charge"],
      L.bond,
    ],
    takeaway:
      "–CHO and –COOH are deactivating and meta-directing. The ring reacts more slowly than benzene.",
  });
};
const CHO: Tag = ["CHO", ATOM.O, 0.46];
const COOH: Tag = ["COOH", "#C2557A", 0.5];

export const lab = processLab({
  title: "Meta Substitution on the Ring",
  badge: "8.5, 10.6 · –CHO AND –COOH",
  view: { position: [0.1, 3.2, 9.4], target: [0, 2.2, 0] },
  modes: [
    meta({
      id: "aldehyde",
      label: "Benzaldehyde: nitration",
      group: CHO,
      e: ["NO₂", "#4F5BD5", 0.42],
      base: HSO4,
      reagent: "Conc. HNO₃ + conc. H₂SO₄ give NO₂⁺",
      product: "m-Nitrobenzaldehyde",
      equation: "C₆H₅CHO + HNO₃ → m-NO₂C₆H₄CHO + H₂O",
    }),
    meta({
      id: "acid",
      label: "Benzoic acid: nitration",
      group: COOH,
      e: ["NO₂", "#4F5BD5", 0.42],
      base: HSO4,
      reagent: "Conc. HNO₃ + conc. H₂SO₄ give NO₂⁺",
      product: "m-Nitrobenzoic acid",
      equation: "C₆H₅COOH + HNO₃ → m-NO₂C₆H₄COOH + H₂O",
    }),
    meta({
      id: "bromine",
      label: "Benzoic acid: bromination",
      group: COOH,
      e: ["Br", HUE.Br, 0.4],
      base: ["FeBr₄", "#8A6A55", 0.46],
      reagent: "Br₂ + FeBr₃ give Br⁺",
      product: "m-Bromobenzoic acid",
      equation: "C₆H₅COOH + Br₂ → m-BrC₆H₄COOH + HBr",
    }),
  ],
});

export default function MetaSubstitution() {
  return <Stage lab={lab} about={ABOUT["meta-substitution"]} />;
}
