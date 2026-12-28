"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  HUE,
  L,
  METAL,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

interface Case {
  id: string;
  label: string;
  metal: [string, string];
  product: string;
  name: string;
  texts: [string, string];
  equation: string;
  /** Nitrogen attacks in the silver salts. */
  silver: boolean;
}
const cyanide = ({
  id,
  label,
  metal,
  product,
  name,
  texts,
  equation,
  silver,
}: Case) =>
  reaction({
    id,
    label,
    final: 1,
    atoms: {
      R: a("R", [at(1.2, 0), at(0.9, 0)], { color: R, r: 0.42 }),
      X: a("X", [at(2.2, 0), at(2.9, -0.95)], {
        color: HUE.Br,
        r: 0.38,
        charge: " -",
      }),
      near: silver
        ? a("N", [at(-0.95, 0), at(-0.45, 0)], { r: 0.36, charge: " +" })
        : a("C", [at(-0.95, 0), at(-0.45, 0)], { r: 0.36, charge: "- " }),
      far: silver
        ? a("C", [at(-2.1, 0), at(-1.6, 0)], { r: 0.36, charge: " -" })
        : a("N", [at(-2.1, 0), at(-1.6, 0)], { r: 0.36 }),
      M: a(
        metal[0],
        [at(silver ? -3.2 : -2.9, silver ? 0 : 1.05), at(2.05, -0.95)],
        {
          color: metal[1],
          r: 0.4,
          charge: silver ? " +" : "+",
        },
      ),
    },
    links: [
      ["R", "X", "10"],
      ["near", "far", "3"],
      ["near", "R", "01", NEW],
      ["far", "M", silver ? "10" : "0"],
    ],
    pairs: [["near", [1, 0], "10"]],
    steps: [
      {
        f: 0,
        title: silver ? "Carbon is already taken" : "A free cyanide ion",
        text: texts[0],
        equation: silver ? "R–X + AgCN" : "R–X + KCN",
      },
      { f: 1, title: name, text: texts[1], equation },
    ],
    labels: [
      [
        silver ? "Nitrogen attacks" : "Carbon attacks",
        ["near", 0, 0.75],
        [0],
        silver ? ATOM.N : ATOM.C,
      ],
      [product, at(-0.3, -0.8), [1], NEW],
    ],
    legend: [
      L.R,
      L.C,
      L.N,
      [HUE.Br, "Halogen X"],
      [metal[1], silver ? "Silver" : "Potassium ion"],
      L.pair,
    ],
    takeaway: silver
      ? "AgCN is covalent. Only nitrogen has a free lone pair, so an isocyanide forms."
      : "KCN is ionic. Carbon attacks because the C–C bond is stronger than the C–N bond.",
  });
const nitrite = ({
  id,
  label,
  metal,
  product,
  name,
  texts,
  equation,
  silver,
}: Case) =>
  reaction({
    id,
    label,
    final: 1,
    atoms: {
      R: a("R", [at(1.2, 0), at(0.9, 0)], { color: R, r: 0.42 }),
      X: a("X", [at(2.2, 0), at(2.9, -0.95)], {
        color: HUE.Br,
        r: 0.38,
        charge: " -",
      }),
      N: silver
        ? a("N", [at(-0.95, 0), at(-0.45, 0)], { r: 0.36, charge: " +" })
        : a("N", [at(-2, 0.35), at(-1.5, 0.45)], { r: 0.36 }),
      O: silver
        ? a("O", [at(-1.75, 0.8), at(-1.1, 0.95)], { r: 0.31 })
        : a("O", [at(-0.95, -0.15), at(-0.4, 0)], { r: 0.31, charge: "- " }),
      Q: silver
        ? a("O", [at(-1.75, -0.8), at(-1.1, -0.95)], { r: 0.31, charge: " -" })
        : a("O", [at(-2.9, -0.35), at(-2.4, -0.2)], { r: 0.31 }),
      M: a(
        metal[0],
        [at(silver ? -2.8 : -2.2, silver ? -0.95 : 1.45), at(2.05, -0.95)],
        {
          color: metal[1],
          r: 0.4,
          charge: silver ? " +" : "+",
        },
      ),
    },
    links: [
      ["R", "X", "10"],
      ["N", "O", silver ? "2" : "1"],
      ["N", "Q", silver ? "1" : "2"],
      [silver ? "N" : "O", "R", "01", NEW],
      ["Q", "M", silver ? "10" : "0"],
    ],
    pairs: [[silver ? "N" : "O", [1, 0], "10"]],
    steps: [
      {
        f: 0,
        title: silver ? "Oxygen is held by silver" : "A free nitrite ion",
        text: texts[0],
        equation: silver ? "R–X + AgNO₂" : "R–X + KNO₂",
      },
      { f: 1, title: name, text: texts[1], equation },
    ],
    labels: [
      [
        silver ? "Nitrogen attacks" : "Oxygen attacks",
        [silver ? "N" : "O", 0.1, silver ? 0.75 : -0.65],
        [0],
        silver ? ATOM.N : ATOM.O,
      ],
      [product, at(0.1, silver ? -0.85 : -0.8), [1], NEW],
    ],
    legend: [
      L.R,
      L.N,
      L.O,
      [HUE.Br, "Halogen X"],
      [metal[1], silver ? "Silver" : "Potassium ion"],
      L.pair,
    ],
    takeaway: silver
      ? "AgNO₂ is covalent, so nitrogen attacks and a nitroalkane forms."
      : "KNO₂ is ionic, so the negative oxygen attacks and an alkyl nitrite forms.",
  });

export const lab = processLab({
  title: "Nucleophiles with Two Ends",
  badge: "6.2 · AMBIDENT NUCLEOPHILES",
  view: { position: [0.1, 2.9, 7.8], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    [
      "Attacking atom",
      { kcn: "Carbon", agcn: "Nitrogen", kno2: "Oxygen", agno2: "Nitrogen" }[
        mode
      ] ?? "",
    ],
    [
      "Product",
      {
        kcn: "Nitrile, R–C≡N",
        agcn: "Isocyanide, R–N≡C",
        kno2: "Alkyl nitrite, R–O–N=O",
        agno2: "Nitroalkane, R–NO₂",
      }[mode] ?? "",
    ],
  ],
  modes: [
    cyanide({
      id: "kcn",
      label: "KCN",
      metal: ["K", METAL.Na],
      product: "Nitrile",
      name: "Attack through carbon",
      texts: [
        "KCN splits into ions in solution. The cyanide ion is free and both its ends have a lone pair.",
        "Carbon joins R and gives a strong C–C bond. The chain has gained one carbon.",
      ],
      equation: "R–X + KCN → R–C≡N + KX",
      silver: false,
    }),
    cyanide({
      id: "agcn",
      label: "AgCN",
      metal: ["Ag", METAL.Ag],
      product: "Isocyanide",
      name: "Attack through nitrogen",
      texts: [
        "In AgCN the carbon is bonded to silver. Only the lone pair on nitrogen is free.",
        "Nitrogen joins R and carbon is left at the end.",
      ],
      equation: "R–X + AgCN → R–N≡C + AgX",
      silver: true,
    }),
    nitrite({
      id: "kno2",
      label: "KNO₂",
      metal: ["K", METAL.Na],
      product: "Alkyl nitrite",
      name: "Attack through oxygen",
      texts: [
        "KNO₂ is ionic. The negative charge of the free nitrite ion is on oxygen.",
        "Oxygen joins R. The product has an R–O bond.",
      ],
      equation: "R–X + KNO₂ → R–O–N=O + KX",
      silver: false,
    }),
    nitrite({
      id: "agno2",
      label: "AgNO₂",
      metal: ["Ag", METAL.Ag],
      product: "Nitroalkane",
      name: "Attack through nitrogen",
      texts: [
        "Silver is bonded to oxygen, so the lone pair on nitrogen does the work.",
        "Nitrogen joins R. The product has an R–N bond.",
      ],
      equation: "R–X + AgNO₂ → R–NO₂ + AgX",
      silver: true,
    }),
  ],
});

export default function AmbidentNucleophiles() {
  return <Stage lab={lab} about={ABOUT["ambident-nucleophiles"]} />;
}
