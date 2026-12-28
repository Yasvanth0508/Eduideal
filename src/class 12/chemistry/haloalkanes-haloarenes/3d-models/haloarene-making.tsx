"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  directed,
  DOT,
  HEAT,
  hexagon,
  HUE,
  kekule,
  L,
  lamp,
  METAL,
  mixed,
  NEW,
  parts,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const corner = hexagon(at(-1.7, 0), 0.92);
const seat = corner(0, 1.95);
const side = { at: at(-1.9, 0), size: 0.86 };
const edge = hexagon(side.at, side.size);

export const lab = processLab({
  title: "Making Haloarenes",
  badge: "4.1–4.3 · RING HALOGENATION",
  view: { position: [0.2, 3, 8.8], target: [0.1, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Conditions",
      {
        benzene: "FeBr₃ or FeCl₃",
        toluene: "Fe, in the dark",
        light: "Sunlight, no iron",
        sandmeyer: "CuCl or CuBr, cold salt",
      }[mode] ?? "",
    ],
    ["Halogen ends on", mode === "light" ? "The CH₃ side chain" : "The ring"],
  ],
  modes: [
    mixed({
      id: "benzene",
      label: "Benzene and Br₂",
      final: 3,
      ...parts(kekule("r", corner, ["A", "A", 0, "A"]), {
        atoms: {
          H: a(
            "H",
            [corner(0, 1.65), corner(0, 1.65), at(-0.45, 0.65), at(1.7, 1.35)],
            { r: 0.19 },
          ),
          E: a("Br", [at(0.9, 0), at(0.62, 0), at(-0.05, -0.45), seat], {
            r: 0.38,
            charge: " +  ",
          }),
          X: a("Br", [at(1.75, 0), at(1.68, 0), at(1.55, 0), at(2.45, 1.35)], {
            r: 0.38,
          }),
          F: a(
            "FeBr₃",
            [at(2.9, -1.25), at(2.78, 0), at(2.65, 0), at(2.5, -1)],
            { color: METAL.Fe, r: 0.5, charge: " -- " },
          ),
        },
        links: [
          ["r0", "H", "1110"],
          ["E", "X", "1.00"],
          ["X", "F", "0110"],
          ["r0", "E", "0011", NEW],
          ["H", "X", "0001", NEW],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Benzene and bromine",
          text: "Benzene does not react with bromine alone. Iron(III) bromide is added as a Lewis acid.",
          equation: "C₆H₆ + Br₂",
        },
        {
          f: 1,
          title: "FeBr₃ polarises bromine",
          text: "FeBr₃ pulls electrons from one end of Br₂. The near bromine becomes positive and can attract the ring.",
          equation: "Br₂ + FeBr₃ → Br⁺ + FeBr₄⁻",
        },
        {
          f: 2,
          title: "The ring attacks",
          text: "Two ring electrons bond to bromine. One carbon now holds both H and Br, and the ring carries a positive charge.",
        },
        {
          f: 3,
          title: "Hydrogen leaves",
          text: "H⁺ is lost and the ring gets its three double bonds back. FeBr₃ is ready for the next molecule.",
          equation: "C₆H₆ + Br₂ → C₆H₅Br + HBr",
        },
      ],
      labels: [
        ["Catalyst", ["F", 0, -0.8], [0, 3], METAL.Fe],
        ["Bromobenzene", at(-1.6, -1.45), [3], NEW],
      ],
      legend: [L.C, L.H, L.Br, [METAL.Fe, "Iron bromide"], L.bond],
      takeaway:
        "This is electrophilic aromatic substitution. The ring loses H and gains the halogen.",
    }),
    directed({
      id: "toluene",
      label: "Toluene in the dark",
      group: ["CH₃", ATOM.C, 0.38],
      e: ["Br", HUE.Br],
      x: ["Br", HUE.Br],
      product: "Two isomers",
      reagent: "Br₂ with Fe, dark",
      texts: [
        "The CH₃ group feeds electrons to the ring at the ortho and para carbons, marked in gold.",
        "Bromine, activated by iron, bonds to these carbons. Hydrogen is still attached for a moment.",
        "Hydrogen leaves as HBr. A mixture of o- and p-bromotoluene is formed.",
      ],
      equation: "C₆H₅CH₃ + Br₂ → BrC₆H₄CH₃ + HBr",
      takeaway: "With iron in the dark, bromine goes to the ring.",
    }),
    reaction({
      id: "light",
      label: "Toluene in light",
      final: 2,
      rings: [side],
      atoms: {
        r: a("", [edge(0)], { r: 0.18 }),
        C: a("CH₂", [edge(0, 2.05)], { r: 0.42 }),
        H: a("H", [at(0.75, 0.55), at(1.3, 1.1), at(2.1, 1.1)], { r: 0.21 }),
        X: a("Br", [at(1.8, 1.2), at(2.05, 1.35), at(2.9, 1.1)], { r: 0.38 }),
        Z: a("Br", [at(2.6, 1.2), at(1.6, -0.5), at(0.95, -0.5)], { r: 0.38 }),
        e: a("", [0, at(0.1, -0.6), 0], { color: DOT, r: 0.1 }),
        f: a("", [0, at(1.6, 0.02), 0], { color: DOT, r: 0.1 }),
      },
      links: [
        ["r", "C", "1"],
        ["C", "H", "100"],
        ["X", "Z", "100"],
        ["H", "X", "011", NEW],
        ["C", "Z", "001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Same reactants, now with light",
          text: "Light breaks bromine into radicals, just as with an alkane.",
          equation: "C₆H₅CH₃ + Br₂",
        },
        {
          f: 1,
          title: "A benzylic radical",
          text: "A bromine radical takes hydrogen from CH₃. The unpaired electron sits next to the ring, which keeps it stable.",
        },
        {
          f: 2,
          title: "Benzyl bromide",
          text: "Bromine ends on the side chain. The ring has not changed.",
          equation: "C₆H₅CH₃ + Br₂ → C₆H₅CH₂Br + HBr",
        },
      ],
      legend: [L.C, L.H, L.Br, [DOT, "Unpaired electron"], L.ring],
      takeaway:
        "Light sends bromine to the side chain. Iron sends it to the ring.",
      extra(kit) {
        const shine = lamp(kit, [2.6, 4.75, -0.8], -0.75);
        kit.label("Light", [3.35, 4.2, -0.8], { tone: HEAT });
        return ({ t }) => shine(t, true);
      },
    }),
    reaction({
      id: "sandmeyer",
      label: "Sandmeyer",
      final: 2,
      rings: [side],
      atoms: {
        r: a("", [edge(0)], { r: 0.18 }),
        N: a("N", [edge(0, 2.05), at(0.5, 0.85), at(1.2, 1.55)], {
          r: 0.36,
          charge: "+  ",
        }),
        M: a("N", [at(0.95, 0), at(1.5, 1.15), at(2.1, 1.55)], { r: 0.36 }),
        X: a("Cl", [at(2.6, -0.95), at(0.9, -0.7), edge(0, 2.05)], { r: 0.4 }),
        Cu: a("Cu", [at(3.4, -0.95), at(1.75, -0.85), at(2.8, -0.95)], {
          color: METAL.Cu,
          r: 0.4,
        }),
      },
      links: [
        ["r", "N", "1.0"],
        ["N", "M", "3"],
        ["X", "Cu", "110"],
        ["r", "X", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Start from the diazonium salt",
          text: "Aniline is treated with NaNO₂ and HCl at 0–5 °C. The –N₂⁺ group is now on the ring.",
          equation: "C₆H₅N₂⁺Cl⁻ + CuCl",
        },
        {
          f: 1,
          title: "Copper(I) chloride helps",
          text: "Nitrogen gets ready to leave and copper brings in chlorine.",
        },
        {
          f: 2,
          title: "Nitrogen gas escapes",
          text: "N₂ bubbles away and chlorobenzene is left. CuBr gives bromobenzene in the same way.",
          equation: "C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂↑",
        },
      ],
      labels: [["N₂ gas", ["N", 0.45, -0.66], [2], ATOM.N]],
      legend: [L.N, L.Cl, [METAL.Cu, "Copper"], L.ring, L.bond],
      takeaway:
        "Sandmeyer gives a single product, with no ortho–para mixture to separate.",
    }),
  ],
});

export default function HaloareneMaking() {
  return <Stage lab={lab} about={ABOUT["haloarene-making"]} />;
}
