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
import {
  a,
  at,
  HUE,
  mixed,
  parts,
  processLab,
  type Tag,
} from "../../organic/3d-models/shapes";

const FREE = "#8FD3A8";
const SO4: Tag = ["SO₄", HUE.S, 0.42];
const FAR = 1.28;
const RIGHT: [number, number] = [2.95, 0];
const slot = spot(DIRS.octa[2], FAR, [-0.9, 0]);
const outside = at(...RIGHT);
const five = DIRS.octa.filter((_, i) => i !== 2);

export const lab = processLab({
  title: "Structural Isomers of Complexes",
  badge: "8.3 · SAME FORMULA, DIFFERENT BONDS",
  view: { position: [0.3, 3.1, 10], target: [0.25, 2.15, 0] },
  modes: [
    mixed({
      id: "ionisation",
      label: "Ionisation",
      final: 2,
      ...parts(
        complex("c", M.Co, Array(5).fill(LIG.NH3), five, [
          { center: [-0.9, 0], far: FAR },
        ]),
        {
          atoms: {
            S: a(
              SO4[0],
              [slot, [slot[0] + 0.75, slot[1] + 0.95, 0.5], outside],
              { color: SO4[1], r: SO4[2] },
            ),
            B: a(
              "Br",
              [outside, [outside[0] - 0.75, outside[1] - 0.95, 0.5], slot],
              { color: HUE.Br, r: 0.4 },
            ),
          },
          links: [
            ["cM", "S", "1.0"],
            ["cM", "B", "0.1"],
          ],
        },
      ),
      steps: [
        {
          f: 0,
          title: "Sulphate inside, bromide outside",
          text: "Bromide is the counter ion. It is free in water and gives a pale yellow solid with AgNO₃.",
          equation: "[Co(NH₃)₅SO₄]Br",
        },
        {
          f: 1,
          title: "Exchange the two ions",
          text: "The ion inside and the ion outside change places. The formula stays the same.",
        },
        {
          f: 2,
          title: "Bromide inside, sulphate outside",
          text: "Now sulphate is free. It gives a white solid with BaCl₂.",
          equation: "[Co(NH₃)₅Br]SO₄",
        },
      ],
      legend: [
        [M.Co[1], "Cobalt"],
        [LIG.NH3[1], "Ammonia"],
        [HUE.S, "Sulphate"],
        [HUE.Br, "Bromide"],
      ],
      takeaway: "Ionisation isomers give different ions in water.",
      labels: [
        ["Free Br⁻", at(2.95, -0.75), [0], HUE.Br],
        ["Free SO₄²⁻", at(2.95, -0.75), [2], HUE.S],
      ],
    }),
    mixed({
      id: "coordination",
      label: "Coordination",
      final: 2,
      ...parts(
        complex("p", M.Cr, Array(6).fill(LIG.NH3), DIRS.octa, [
          { center: [-2, 0], far: 1.18 },
        ]),
        complex("q", M.Co, Array(6).fill(LIG.CN), DIRS.octa, [
          { center: [2, 0], far: 1.18 },
        ]),
        {
          atoms: {
            pM: a("Cr", [at(-2, 0), at(0, 1.3, 0.4), at(2, 0)], {
              color: M.Cr[1],
              r: 0.46,
            }),
            qM: a("Co", [at(2, 0), at(0, -1.3, 0.4), at(-2, 0)], {
              color: M.Co[1],
              r: 0.46,
            }),
            pX: a("", [at(-2, 0)], { r: 0.01 }),
            qX: a("", [at(2, 0)], { r: 0.01 }),
          },
          links: [],
        },
      ),
      links: ["p", "q"].flatMap((id) =>
        DIRS.octa.map((_, i): [string, string, string] => [
          `${id}X`,
          `${id}${i}`,
          "101",
        ]),
      ),
      steps: [
        {
          f: 0,
          title: "A complex cation and a complex anion",
          text: "Chromium holds all the ammonia. Cobalt holds all the cyanide.",
          equation: "[Cr(NH₃)₆][Co(CN)₆]",
        },
        {
          f: 1,
          title: "The metals change partners",
          text: "Chromium and cobalt move to the other set of ligands.",
        },
        {
          f: 2,
          title: "The coordination isomer",
          text: "Now cobalt holds the ammonia and chromium holds the cyanide.",
          equation: "[Co(NH₃)₆][Cr(CN)₆]",
        },
      ],
      legend: [
        [M.Cr[1], "Chromium"],
        [M.Co[1], "Cobalt"],
        [LIG.NH3[1], "Ammonia"],
        [LIG.CN[1], "Cyanide"],
      ],
      takeaway:
        "Coordination isomers need two complex ions, one positive and one negative.",
      labels: [
        ["Complex cation, 3+", at(-2, -1.75), [0, 2], LIG.NH3[1]],
        ["Complex anion, 3−", at(2, -1.75), [0, 2], LIG.CN[1]],
      ],
    }),
    mixed({
      id: "solvate",
      label: "Solvate (hydrate)",
      final: 2,
      ...parts(
        complex("c", M.Cr, Array(5).fill(LIG.H2O), five, [
          { center: [-0.9, 0], far: FAR },
        ]),
        {
          atoms: {
            W: a(
              "H₂O",
              [slot, [slot[0] + 0.6, slot[1] + 1, 0.4], at(2.95, 1.1)],
              { color: LIG.H2O[1], r: 0.36 },
            ),
            X: a(
              "Cl",
              [at(2.6, 0), [slot[0] + 0.75, slot[1] - 0.6, 0.4], slot],
              { color: LIG.Cl[1], r: 0.38 },
            ),
            Y: a("Cl⁻", [at(3.1, 1.15), at(3.1, 0.2), at(2.95, 0)], {
              color: FREE,
              r: 0.38,
            }),
            Z: a("Cl⁻", [at(3.1, -1.15)], { color: FREE, r: 0.38 }),
          },
          links: [
            ["cM", "W", "1.0"],
            ["cM", "X", "0.1"],
          ],
        },
      ),
      steps: [
        {
          f: 0,
          title: "Six water ligands: violet",
          text: "All six water molecules are bonded to chromium. Three chloride ions are outside.",
          equation: "[Cr(H₂O)₆]Cl₃",
        },
        {
          f: 1,
          title: "One chloride moves in",
          text: "A chloride ion takes the place of one water molecule.",
        },
        {
          f: 2,
          title: "Five water ligands: grey-green",
          text: "The sixth water molecule is now only water of crystallisation, outside the brackets.",
          equation: "[Cr(H₂O)₅Cl]Cl₂·H₂O",
        },
      ],
      legend: [
        [M.Cr[1], "Chromium"],
        [LIG.H2O[1], "Water"],
        [LIG.Cl[1], "Chloride that moves in"],
        [FREE, "Free chloride"],
      ],
      takeaway:
        "In solvate isomers water is either a ligand or a free molecule in the crystal.",
      labels: [["Water of crystallisation", at(2.5, 1.72), [2], LIG.H2O[1]]],
      extra(_, __, balls) {
        const paint = paintOf(balls.cM);
        return (_frame, u) => {
          paint.color.copy(shade(["#7A3FC0", "#6E6FA0", "#5F8F78"], u));
        };
      },
    }),
  ],
});

export default function StructuralIsomers() {
  return <Stage lab={lab} about={ABOUT["structural-isomers"]} />;
}
