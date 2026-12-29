"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  HUE,
  L,
  METAL,
  NEW,
  mixed,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const rows = [1.25, 0, -1.25];
const trade = {
  atoms: Object.fromEntries(
    rows.flatMap((y, i) => [
      [`R${i}`, a("R", [at(-3, y)], { color: R, r: 0.38 })],
      [
        `O${i}`,
        a("OH", [at(-2, y), at(1.05, y * 0.92)], { color: ATOM.O, r: 0.33 }),
      ],
      [`X${i}`, a("Cl", [at(1.05, y * 0.92), at(-2, y)], { r: 0.38 })],
    ]),
  ),
  links: rows.flatMap((_, i): [string, string, string, string?][] => [
    [`R${i}`, `O${i}`, "10"],
    [`R${i}`, `X${i}`, "01", NEW],
    ["P", `X${i}`, "10"],
    ["P", `O${i}`, "01", NEW],
  ]),
};

export const replacements = (badge: string) =>
  processLab({
    title: "Replacing –OH with a Halogen",
    badge,
    view: { position: [0.1, 3, 8.8], target: [0, 2.1, 0] },
    readouts: (_, mode) => [
      [
        "Other products",
        { hx: "Water", pcl3: "H₃PO₃", socl2: "SO₂ and HCl gases" }[mode] ?? "",
      ],
      [
        "Getting pure RCl",
        mode === "socl2" ? "Easy, the gases escape" : "Needs separation",
      ],
    ],
    modes: [
      reaction({
        id: "hx",
        label: "HCl and ZnCl₂",
        final: 2,
        atoms: {
          R: a("R", [at(-2.3, 0)], { color: R, r: 0.42 }),
          O: a("O", [at(-0.95, 0), at(-0.95, 0), at(2.35, -0.6)], {
            r: 0.32,
            charge: " + ",
          }),
          Ha: a("H", [at(-0.55, 0.85), at(-0.55, 0.85), at(1.8, -1.15)]),
          Hb: a("H", [at(1.45, 0.75), at(-0.1, -0.25), at(2.9, -1.15)]),
          X: a("Cl", [at(2.35, 0.75), at(1.7, 0.9), at(-0.95, 0)], {
            r: 0.4,
            charge: " - ",
          }),
          Z: a("ZnCl₂", [at(0.6, -1.5), at(-0.95, -1.15), at(0.6, -1.5)], {
            color: METAL.Zn,
            r: 0.46,
          }),
        },
        links: [
          ["R", "O", "1.0"],
          ["O", "Ha", "1"],
          ["O", "Hb", "011", NEW],
          ["Hb", "X", "100"],
          ["O", "Z", "0.0"],
          ["R", "X", "001", NEW],
        ],
        pairs: [["O", [0, -1], "100"]],
        steps: [
          {
            f: 0,
            title: "–OH is a poor leaving group",
            text: "The alcohol, HCl and anhydrous ZnCl₂ are mixed. On its own –OH does not leave easily.",
            equation: "R–OH + HCl",
          },
          {
            f: 1,
            title: "Zinc loosens the C–O bond",
            text: "Oxygen takes H⁺ and also shares its electrons with zinc. The C–O bond becomes weak.",
          },
          {
            f: 2,
            title: "Chloride takes its place",
            text: "Water leaves and chloride bonds to carbon. ZnCl₂ is free again.",
            equation: "R–OH + HCl → R–Cl + H₂O",
          },
        ],
        labels: [["Water", ["O", 0, 0.58], [2], ATOM.water]],
        legend: [L.R, L.O, L.H, L.Cl, [METAL.Zn, "Zinc chloride"], L.bond],
        takeaway:
          "Reactivity: HI > HBr > HCl and 3° > 2° > 1° alcohol. 1° and 2° alcohols need ZnCl₂ with HCl.",
      }),
      mixed({
        id: "pcl3",
        label: "PCl₃",
        final: 1,
        atoms: {
          ...trade.atoms,
          P: a("P", [at(2.4, 0)], { color: METAL.P, r: 0.44 }),
        },
        links: trade.links,
        steps: [
          {
            f: 0,
            title: "Three alcohols, one PCl₃",
            text: "Phosphorus holds three chlorine atoms. Each can replace one –OH group.",
            equation: "3R–OH + PCl₃",
          },
          {
            f: 1,
            title: "A three-way swap",
            text: "Every –OH moves to phosphorus and every chlorine moves to R. Phosphorus ends as phosphorous acid.",
            equation: "3R–OH + PCl₃ → 3R–Cl + H₃PO₃",
          },
        ],
        labels: [
          ["PCl₃", ["P", 0.95, 0], [0], METAL.P],
          ["H₃PO₃", ["P", 1, 0], [1], METAL.P],
        ],
        legend: [L.R, L.O, L.Cl, [METAL.P, "Phosphorus"], L.bond],
        takeaway:
          "PCl₅ works too: R–OH + PCl₅ → R–Cl + POCl₃ + HCl. PBr₃ and PI₃ are made in the flask from red phosphorus.",
      }),
      reaction({
        id: "socl2",
        label: "SOCl₂",
        final: 2,
        atoms: {
          R: a("R", [at(-2.6, 0)], { color: R, r: 0.42 }),
          O: a("O", [at(-1.25, 0), at(-1.25, 0), at(0.95, 0.85)], { r: 0.32 }),
          H: a("H", [at(-0.85, 0.85), at(2.2, 1.5), at(2.45, 1.95)]),
          S: a("S", [at(1, 0), at(0.1, 0), at(1.65, 1.4)], { r: 0.38 }),
          Q: a("O", [at(1, 1.2), at(0.1, 1.2), at(2.35, 0.85)], { r: 0.3 }),
          Xa: a("Cl", [at(2, -0.75), at(3, 1.5), at(3.25, 1.95)], { r: 0.38 }),
          Xb: a("Cl", [at(0.25, -1.05), at(0.85, -1), at(-1.2, 0)], { r: 0.4 }),
        },
        links: [
          ["R", "O", "110"],
          ["O", "H", "100"],
          ["O", "S", "012", NEW],
          ["S", "Q", "2"],
          ["S", "Xa", "100"],
          ["S", "Xb", "110"],
          ["H", "Xa", "011", NEW],
          ["R", "Xb", "001", NEW],
        ],
        steps: [
          {
            f: 0,
            title: "Thionyl chloride",
            text: "SOCl₂ has one sulphur, one oxygen and two chlorine atoms.",
            equation: "R–OH + SOCl₂",
          },
          {
            f: 1,
            title: "Oxygen joins sulphur",
            text: "The alcohol bonds to sulphur through oxygen. HCl leaves first.",
          },
          {
            f: 2,
            title: "Two gases fly away",
            text: "Chlorine moves to R and sulphur dioxide escapes. Only R–Cl is left in the flask.",
            equation: "R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑",
          },
        ],
        labels: [
          ["HCl gas", ["Xa", 0.05, -0.64], [1, 2], HUE.Cl],
          ["SO₂ gas", ["S", 0, -0.95], [2], HUE.S],
          ["Haloalkane R–Cl (pure)", at(-1.9, -0.8), [2], NEW],
        ],
        legend: [L.R, L.O, L.S, L.Cl, L.H, L.bond],
        takeaway:
          "This is the preferred method (Darzens). Both by-products are gases, so R–Cl is easy to purify.",
      }),
    ],
  });

export const lab = replacements("3.1–3.3 · ALCOHOL TO HALIDE");

export default function AlcoholToHalide() {
  return <Stage lab={lab} about={ABOUT["alcohol-to-halide"]} />;
}
