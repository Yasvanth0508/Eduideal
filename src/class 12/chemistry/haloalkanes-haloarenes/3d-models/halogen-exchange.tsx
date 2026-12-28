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
  H,
  HUE,
  L,
  ME,
  METAL,
  NEW,
  parts,
  mixed,
  processLab,
  reaction,
  umbrella,
} from "../../organic/3d-models/shapes";

const swap = umbrella({
  nu: ["I", HUE.I, 0.42],
  groups: [ME, H, H],
  leaving: ["Cl", HUE.Cl],
  x: -0.2,
});

export const lab = processLab({
  title: "Changing One Halogen for Another",
  badge: "3.7–3.8 · EXCHANGE REACTIONS",
  view: { position: [0.2, 3.1, 9], target: [0, 2.05, 0] },
  readouts: (_, mode) => [
    [
      "Used to make",
      {
        finkelstein: "Alkyl iodides",
        swarts: "Alkyl fluorides",
        hunsdiecker: "Alkyl bromides",
      }[mode] ?? "",
    ],
    [
      "Carbon atoms",
      mode === "hunsdiecker" ? "One fewer than the acid" : "No change",
    ],
  ],
  modes: [
    mixed({
      id: "finkelstein",
      label: "Finkelstein",
      final: 2,
      ...parts(swap, {
        atoms: {
          Na: a("Na", [at(-3.4, 1.35), at(-0.4, 1.75), at(3.45, -0.75)], {
            charge: "+",
          }),
        },
        links: [],
      }),
      steps: [
        {
          f: 0,
          title: "NaI in dry acetone",
          text: "Sodium iodide dissolves in acetone. Iodide faces the carbon of chloroethane.",
          equation: "CH₃CH₂Cl + NaI",
        },
        {
          f: 1,
          title: "Attack from the back",
          text: "Iodide pushes in while chloride leaves on the other side. This is an SN2 step.",
        },
        {
          f: 2,
          title: "NaCl settles out",
          text: "NaCl does not dissolve in acetone, so it drops out as a solid. It cannot react back, and this drives the exchange.",
          equation: "CH₃CH₂Cl + NaI → CH₃CH₂I + NaCl↓",
        },
      ],
      labels: [["NaCl solid", [3, 0.95, 0.4], [2]]],
      legend: [L.C, [HUE.I, "Iodine"], L.Cl, [METAL.Na, "Sodium ion"], L.bond],
      takeaway:
        "Finkelstein: chloride or bromide becomes iodide with NaI in dry acetone.",
      extra(kit) {
        const white = kit.material("#F1F5F9", { roughness: 0.6 });
        const crystals = [0, 1, 2, 3, 4].map((i) =>
          kit.box([0.3, 0.26, 0.3], white, [
            2.5 + (i % 3) * 0.4,
            0.16 + (i > 2 ? 0.25 : 0),
            0.35 + (i % 2) * 0.3,
          ]),
        );
        return (_, u) =>
          crystals.forEach((cube, i) =>
            grow(cube, smooth(u, 1.5 + i * 0.06, 1.8 + i * 0.04)),
          );
      },
    }),
    reaction({
      id: "swarts",
      label: "Swarts",
      final: 2,
      atoms: {
        C: a("CH₃", [at(-1.6, 0.7), at(-1.2, 0.7), at(-1.7, 0.7)], { r: 0.44 }),
        X: a("Br", [at(-0.15, 0.7), at(0.6, 0.75), at(1.4, -0.8)], { r: 0.4 }),
        Ag: a("Ag", [at(1.6, -0.8), at(0.7, -0.75), at(2.35, -0.8)], {
          color: METAL.Ag,
          r: 0.42,
        }),
        F: a("F", [at(0.5, -0.8), at(-0.85, -0.65), at(-0.4, 0.7)], { r: 0.3 }),
      },
      links: [
        ["C", "X", "1.0"],
        ["Ag", "F", "1.0"],
        ["C", "F", "0.1", NEW],
        ["Ag", "X", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A metal fluoride",
          text: "Bromomethane is heated with silver fluoride. Hg₂F₂, CoF₂ and SbF₃ also work.",
          equation: "CH₃Br + AgF",
        },
        {
          f: 1,
          title: "The halogens trade places",
          text: "Silver holds bromide strongly while carbon forms a very strong bond with fluorine.",
        },
        {
          f: 2,
          title: "Fluoromethane",
          text: "Fluorine is on carbon and silver bromide is left.",
          equation: "CH₃Br + AgF → CH₃F + AgBr",
        },
      ],
      legend: [L.C, L.Br, [HUE.F, "Fluorine"], [METAL.Ag, "Silver"], L.bond],
      takeaway:
        "Swarts: chloride or bromide becomes fluoride with a metal fluoride.",
    }),
    reaction({
      id: "hunsdiecker",
      label: "Silver salt",
      final: 1,
      atoms: {
        M: a("CH₃", [at(-2.6, 0), at(-2.6, -0.2)], { r: 0.44 }),
        C: a("C", [at(-1.2, 0), at(0.2, 1.35)], { r: 0.36 }),
        O1: a("O", [at(-0.75, 1.15), at(-0.75, 1.6)], { r: 0.3 }),
        O2: a("O", [at(-0.2, -0.75), at(1.15, 1.6)], { r: 0.3 }),
        Ag: a("Ag", [at(0.9, -0.75), at(1.7, -0.8)], {
          color: METAL.Ag,
          r: 0.42,
        }),
        X: a("Br", [at(1.6, 0.75), at(-1.3, -0.2)], { r: 0.4 }),
        Z: a("Br", [at(2.45, 0.75), at(2.7, -0.8)], { r: 0.4 }),
      },
      links: [
        ["M", "C", "10"],
        ["C", "O1", "2"],
        ["C", "O2", "12"],
        ["O2", "Ag", "10"],
        ["X", "Z", "10"],
        ["M", "X", "01", NEW],
        ["Ag", "Z", "01", NEW],
      ],
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "Silver salt of an acid",
          text: "Silver ethanoate has two carbons. Watch the gold one. Bromine in CCl₄ is added.",
          equation: "CH₃COOAg + Br₂",
        },
        {
          f: 1,
          title: "One carbon leaves as CO₂",
          text: "The gold carbon escapes as carbon dioxide and bromine takes its place on CH₃.",
          equation: "CH₃COOAg + Br₂ → CH₃Br + CO₂↑ + AgBr",
        },
      ],
      labels: [["CO₂ gas", ["C", 0, -0.72], [1], ATOM.O]],
      legend: [L.C, L.O, L.Br, [METAL.Ag, "Silver"], L.bond],
      takeaway: "The Hunsdiecker reaction shortens the carbon chain by one.",
    }),
  ],
});

export default function HalogenExchange() {
  return <Stage lab={lab} about={ABOUT["halogen-exchange"]} />;
}
