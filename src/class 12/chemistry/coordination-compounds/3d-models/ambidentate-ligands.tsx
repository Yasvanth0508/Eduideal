"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  complex,
  DIRS,
  LIG,
  M,
  paintOf,
  spot,
} from "../../inorganic/3d-models/complex";
import { shade } from "../../inorganic/3d-models/orbitals";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import {
  a,
  ATOM,
  HUE,
  mixed,
  NEW,
  parts,
  processLab,
} from "../../organic/3d-models/shapes";

const RED = "#C0392B";
const YELLOW = "#D9A514";
const CENTER: [number, number] = [-1.05, 0];
/** Five ammonia ligands. The right place is left for the ligand that turns. */
const five = DIRS.octa.filter((_, i) => i !== 2);
const [px, py] = spot([1, 0, 0], 1.55, CENTER, [0.42, 0.3]);
const p = (x: number, y: number, z = 0): V3 => [px + x, py + y, z];
const body = complex(
  "c",
  M.Co,
  Array(5).fill(LIG.NH3),
  five,
  [{ center: CENTER, far: 1.3 }],
  { tilt: [0.42, 0.3] },
);

export const lab = processLab({
  title: "Ambidentate Ligands and Linkage Isomers",
  badge: "3.3, 8.3 · TWO DONOR ATOMS, ONE BOND",
  view: { position: [0.1, 3.1, 9], target: [0, 2.15, 0] },
  modes: [
    mixed({
      id: "nitrite",
      label: "NO₂⁻: through O or N",
      final: 2,
      ...parts(body, {
        atoms: {
          N: a("N", [p(0.62, 0.45), p(1.15, 0), p(0.12, 0)], {
            color: ATOM.N,
            r: 0.36,
          }),
          O1: a("O", [p(0, 0), p(0.75, 0.72), p(0.62, 0.72)], { r: 0.36 }),
          O2: a("O", [p(1.4, 0.2), p(1.75, -0.45), p(0.62, -0.72)], {
            r: 0.36,
          }),
        },
        links: [
          ["cM", "O1", "1.0", NEW],
          ["cM", "N", "0.1", NEW],
          ["N", "O1", "112"],
          ["N", "O2", "221"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Bonded through oxygen",
          text: "The ligand gives a lone pair from oxygen. It is written ONO and the compound is red.",
          equation: "[Co(NH₃)₅(ONO)]Cl₂, nitrito-O",
        },
        {
          f: 1,
          title: "The ligand turns around",
          text: "On standing or warming, the O bond opens and nitrogen turns towards cobalt.",
        },
        {
          f: 2,
          title: "Bonded through nitrogen",
          text: "Now nitrogen gives the lone pair. It is written NO₂ and the compound is yellow. This form is more stable.",
          equation: "[Co(NH₃)₅(NO₂)]Cl₂, nitrito-N",
        },
      ],
      legend: [
        [LIG.NH3[1], "Ammonia"],
        [ATOM.O, "Oxygen"],
        [ATOM.N, "Nitrogen"],
        [NEW, "Bond that changes"],
      ],
      takeaway:
        "Same formula, different donor atom: these are linkage isomers. They come only from ambidentate ligands.",
      extra(_, __, balls) {
        const paint = paintOf(balls.cM);
        return (_frame, u) => {
          paint.color.copy(shade([RED, "#CE7A1E", YELLOW], u));
        };
      },
    }),
    mixed({
      id: "thiocyanate",
      label: "SCN⁻: through S or N",
      final: 2,
      ...parts(body, {
        atoms: {
          S: a("S", [p(0.05, 0), p(0.75, 0.75), p(2.35, 0)], {
            color: HUE.S,
            r: 0.42,
          }),
          C: a("C", [p(0.95, 0.45), p(1.15, 0), p(1.3, 0)], { r: 0.33 }),
          N: a("N", [p(1.8, 0.88), p(1.55, -0.75), p(0.3, 0)], { r: 0.33 }),
        },
        links: [
          ["cM", "S", "1.0", NEW],
          ["cM", "N", "0.1", NEW],
          ["S", "C", "122"],
          ["C", "N", "322"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Bonded through sulphur",
          text: "Sulphur gives the lone pair. The ligand is called thiocyanato.",
          equation: "M–SCN",
        },
        {
          f: 1,
          title: "The ligand turns over",
          text: "Both ends of the ion have a lone pair, but the metal can use only one of them at a time.",
        },
        {
          f: 2,
          title: "Bonded through nitrogen",
          text: "Nitrogen gives the lone pair. The ligand is now called isothiocyanato.",
          equation: "M–NCS",
        },
      ],
      legend: [
        [LIG.NH3[1], "Ammonia"],
        [HUE.S, "Sulphur"],
        [ATOM.C, "Carbon"],
        [ATOM.N, "Nitrogen"],
        [NEW, "Bond that changes"],
      ],
      takeaway:
        "NO₂⁻, SCN⁻ and CN⁻ are ambidentate: two possible donor atoms, but only one bond at a time.",
    }),
  ],
});

export default function AmbidentateLigands() {
  return <Stage lab={lab} about={ABOUT["ambidentate-ligands"]} />;
}
