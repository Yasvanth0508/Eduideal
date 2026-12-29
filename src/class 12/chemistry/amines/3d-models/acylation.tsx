"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  hexagon,
  reaction,
  processLab,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { ATOM, at, L, NEW, R } from "./bits";

const C = at(0.7, 0);
const ring = { at: at(2.95, 0), size: 0.82 };
const corner = hexagon(ring.at, ring.size);

/** The amine arrives from the left, chlorine and one hydrogen leave as HCl. */
const amide = (
  alkyl: string,
): Record<"Rr" | "N" | "H1" | "H2" | "C" | "O" | "Cl", Atom> => {
  const path = (dx: number, dy: number): V3[] =>
    [-1.9, -0.65, -0.65, -0.65].map((x) => at(x + dx, dy));
  return {
    Rr: { text: alkyl, color: R, r: 0.44, at: path(-1.25, 0) },
    N: { text: "N", r: 0.36, charge: " +  ", at: path(0, 0) },
    H1: { text: "H", at: path(0, 0.95) },
    H2: {
      text: "H",
      charge: "  + ",
      at: [...path(0, -0.95).slice(0, 2), at(-0.9, -1.5), at(-0.75, -1.55)],
    },
    C: { text: "C", r: 0.36, at: [C] },
    O: { text: "O", charge: " -  ", at: [at(0.7, 1.25)] },
    Cl: {
      text: "Cl",
      r: 0.38,
      charge: "  - ",
      at: [at(0.7, -1.3), at(0.7, -1.3), at(0.35, -1.6), at(0, -1.55)],
    },
  };
};
const links = [
  ["Rr", "N", "1"],
  ["N", "H1", "1"],
  ["N", "H2", "1100"],
  ["C", "O", "2122"],
  ["C", "Cl", "1100"],
  ["N", "C", "0111", NEW],
  ["H2", "Cl", "0001", NEW],
] as ["Rr", "N", string, string?][];

const texts = (first: string, equation: string) => [
  {
    f: 0,
    title: "Lone pair faces the C=O carbon",
    text: first,
  },
  {
    f: 1,
    title: "Nitrogen joins carbon",
    text: "The lone pair forms a new N–C bond. For a moment the C=O double bond opens and oxygen is negative.",
  },
  {
    f: 2,
    title: "Chloride leaves",
    text: "The C=O bond closes again and pushes chloride out. Nitrogen then gives up one hydrogen.",
  },
  {
    f: 3,
    title: "An amide is formed",
    text: "Hydrogen and chlorine leave as HCl. A base such as pyridine removes it.",
    equation,
  },
];

export const lab = processLab({
  title: "Acylation and Benzoylation",
  badge: "7.3–7.4 · AMIDE FORMATION",
  view: { position: [0.2, 3, 8.6], target: [0.1, 2.05, 0] },
  readouts: (_, mode) => [
    [
      "Product",
      {
        ethanoyl: "N-Ethylethanamide",
        benzoyl: "N-Methylbenzamide",
        tertiary: "No amide",
      }[mode] ?? "",
    ],
    ["Needs", "At least one N–H"],
  ],
  modes: [
    reaction({
      id: "ethanoyl",
      label: "Acylation",
      final: 3,
      atoms: {
        ...amide("C₂H₅"),
        Me: { text: "CH₃", r: 0.42, at: [at(2, 0)] },
      },
      links: [...links, ["C", "Me", "1"]],
      pairs: [["N", [1, 0], "1000"]],
      steps: texts(
        "Ethanamine meets ethanoyl chloride. The C=O carbon is short of electrons, so the lone pair is drawn to it.",
        "C₂H₅NH₂ + CH₃COCl → C₂H₅NHCOCH₃ + HCl",
      ),
      labels: [
        ["Ethanoyl chloride", at(1.9, 1.35), [0]],
        ["Amide bond", at(0, 0.65), [3], NEW],
        ["HCl", at(-0.4, -2.1), [3]],
      ],
      legend: [L.R, L.N, L.C, L.O, L.Cl, L.pair],
      takeaway:
        "1° and 2° amines react with acid chlorides, anhydrides and esters to give amides.",
    }),
    reaction({
      id: "benzoyl",
      label: "Benzoylation",
      final: 3,
      rings: [ring],
      atoms: { ...amide("CH₃"), P: { text: "", r: 0.17, at: [corner(3)] } },
      links: [...links, ["C", "P", "1"]],
      pairs: [["N", [1, 0], "1000"]],
      steps: texts(
        "Methanamine meets benzoyl chloride. A benzene ring is attached to the C=O carbon this time.",
        "CH₃NH₂ + C₆H₅COCl → C₆H₅CONHCH₃ + HCl",
      ),
      labels: [
        ["Benzoyl chloride", at(2.3, 1.35), [0]],
        ["Amide bond", at(0, 0.65), [3], NEW],
        ["HCl", at(-0.4, -2.1), [3]],
      ],
      legend: [L.R, L.N, L.C, L.O, L.Cl, L.ring],
      takeaway: "Benzoyl chloride puts a C₆H₅CO– group on nitrogen.",
    }),
    reaction({
      id: "tertiary",
      label: "3° amine",
      final: 2,
      atoms: {
        N: { text: "N", r: 0.36, at: [at(-1.9, 0), at(-0.95, 0), at(-2.1, 0)] },
        A: {
          text: "CH₃",
          color: R,
          r: 0.42,
          at: [at(-3.2, 0), at(-2.25, 0), at(-3.4, 0)],
        },
        B: {
          text: "CH₃",
          color: R,
          r: 0.42,
          at: [at(-1.9, 1.2), at(-0.95, 1.2), at(-2.1, 1.2)],
        },
        D: {
          text: "CH₃",
          color: R,
          r: 0.42,
          at: [at(-1.9, -1.2), at(-0.95, -1.2), at(-2.1, -1.2)],
        },
        C: { text: "C", r: 0.36, at: [C] },
        O: { text: "O", at: [at(0.7, 1.25)] },
        Cl: { text: "Cl", r: 0.38, at: [at(0.7, -1.3)] },
        Me: { text: "CH₃", r: 0.42, at: [at(2, 0)] },
      },
      links: [
        ["N", "A", "1"],
        ["N", "B", "1"],
        ["N", "D", "1"],
        ["C", "O", "2"],
        ["C", "Cl", "1"],
        ["C", "Me", "1"],
        ["N", "C", "0.0"],
      ],
      pairs: [["N", [1, 0], "101"]],
      steps: [
        {
          f: 0,
          title: "No hydrogen on nitrogen",
          text: "Trimethylamine has three CH₃ groups on nitrogen and no N–H bond.",
        },
        {
          f: 1,
          title: "It comes close",
          text: "The lone pair can approach carbon, but there is no hydrogen to lose afterwards.",
        },
        {
          f: 2,
          title: "No amide forms",
          text: "The two molecules separate unchanged. This helps to tell a 3° amine from 1° and 2° amines.",
        },
      ],
      labels: [["No replaceable H", ["N", -0.2, -1.95], [0, 2], ATOM.N]],
      legend: [L.R, L.N, L.C, L.O, L.Cl, L.pair],
      takeaway:
        "Tertiary amines cannot be acylated to a stable amide because no N–H is present.",
    }),
  ],
});

export default function Acylation() {
  return <Stage lab={lab} about={ABOUT["acylation"]} />;
}
