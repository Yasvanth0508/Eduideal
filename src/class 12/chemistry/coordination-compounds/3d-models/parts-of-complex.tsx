"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { complex, DIRS, LIG, M, spot } from "../../inorganic/3d-models/complex";
import {
  a,
  at,
  mixed,
  parts,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const POTASSIUM = "#8B5CF6";
const FAR = 1.22;
const potassium = {
  K0: a("K⁺", [at(-3.3, 0.8)], { color: POTASSIUM, r: 0.36 }),
  K1: a("K⁺", [at(3.3, 0.8)], { color: POTASSIUM, r: 0.36 }),
  K2: a("K⁺", [at(-3.3, -0.8)], { color: POTASSIUM, r: 0.36 }),
  K3: a("K⁺", [at(3.3, -0.8)], { color: POTASSIUM, r: 0.36 }),
};
/** Square brackets drawn around the coordination sphere. */
const brackets = (
  kit: Parameters<NonNullable<Parameters<typeof mixed>[0]["extra"]>>[0],
  x: number,
  color: string,
) => {
  const group = kit.group([0, 2.2, 0]);
  const paint = kit.material(color, { roughness: 0.4 });
  for (const side of [-1, 1]) {
    kit.box([0.08, 3.3, 0.08], paint, [side * x, 0, 0], group);
    for (const y of [-1.61, 1.61])
      kit.box([0.34, 0.08, 0.08], paint, [side * (x - 0.15), y, 0], group);
  }
  return group;
};
/** Rings that light up the parts named in a step. */
const lights = (
  kit: Parameters<NonNullable<Parameters<typeof mixed>[0]["extra"]>>[0],
  places: V3[],
  size: number,
) => {
  const items = places.map((place) => {
    const ball = kit.mesh(
      new THREE.SphereGeometry(size, 18, 12),
      kit.material("#FFC21A", { opacity: 0.5, side: THREE.BackSide }),
      place,
    );
    ball.userData.lift = -1.4;
    return ball;
  });
  return (on: boolean, t: number) =>
    items.forEach((ball) => grow(ball, on ? 1 + 0.06 * Math.sin(t * 3) : 0));
};
const six = Array(6).fill(LIG.CN);

const NAME = parts(
  complex(
    "c",
    M.Co,
    [LIG.Cl, LIG.Cl, LIG.NH3, LIG.NH3, LIG.NH3, LIG.NH3],
    DIRS.octa,
    [{ far: FAR }],
  ),
  {
    atoms: { X: a("Cl⁻", [at(3.2, 0)], { color: "#6FBF8D", r: 0.4 }) },
    links: [],
  },
);

export const lab = processLab({
  title: "Parts of a Coordination Compound",
  badge: "2.2–2.10, 7.1 · K₄[Fe(CN)₆]",
  view: { position: [0.1, 3.1, 9.4], target: [0, 2.15, 0] },
  modes: [
    mixed({
      id: "parts",
      label: "Name the parts",
      final: 4,
      still: true,
      ...parts(complex("c", M.Fe, six, DIRS.octa, [{ far: FAR }]), {
        atoms: potassium,
        links: [],
      }),
      steps: [
        {
          f: 0,
          title: "Central metal ion",
          text: "Iron sits in the centre. It accepts lone pairs, so it is a Lewis acid.",
          equation: "K₄[Fe(CN)₆]",
        },
        {
          f: 1,
          title: "Ligands",
          text: "Six cyanide ions surround iron. Each donates a lone pair, so ligands are Lewis bases.",
        },
        {
          f: 2,
          title: "Coordination sphere",
          text: "The metal and its ligands are written inside square brackets. This part does not ionise.",
          equation: "[Fe(CN)₆]⁴⁻",
        },
        {
          f: 3,
          title: "Counter ions",
          text: "Four K⁺ ions stay outside the brackets. They separate in water.",
        },
        {
          f: 4,
          title: "Coordination number",
          text: "Count the bonds between the metal and donor atoms. There are six.",
          equation: "Coordination number = 6",
        },
      ],
      legend: [
        [M.Fe[1], "Central metal ion"],
        [LIG.CN[1], "Ligand"],
        [POTASSIUM, "Counter ion"],
        ["#C0222E", "Coordination sphere"],
      ],
      takeaway:
        "Inside the brackets: metal and ligands, not ionisable. Outside: counter ions, ionisable.",
      labels: [
        ["Central metal ion", at(1.7, -0.1), [0], M.Fe[1]],
        ["Ligand", at(1.45, 1.35), [1], LIG.CN[1]],
        ["Counter ion", at(3.1, 1.45), [3], POTASSIUM],
      ],
      extra(kit) {
        const box = brackets(kit, 2.15, "#C0222E");
        const metal = lights(kit, [at(0, 0)], 0.62);
        const donors = lights(
          kit,
          DIRS.octa.map((dir) => spot(dir, FAR)),
          0.48,
        );
        const outside = lights(
          kit,
          Object.values(potassium).map(({ at: [place] }) => place as V3),
          0.5,
        );
        const badges = DIRS.octa.map((dir, i) => {
          const [x, y, z] = spot(dir, FAR * 0.56);
          const badge = kit.ion(`${i + 1}`, "#C0222E", 0.17);
          badge.position.set(x, y, z + 0.25);
          return badge;
        });
        return ({ t }, u) => {
          const now = Math.round(u);
          metal(now === 0, t);
          donors(now === 1, t);
          outside(now === 3, t);
          box.visible = now === 2 || now === 4;
          badges.forEach((badge, i) =>
            grow(badge, smooth(u, 3.5 + i * 0.08, 3.6 + i * 0.08)),
          );
        };
      },
    }),
    mixed({
      id: "oxidation",
      label: "Oxidation number",
      final: 2,
      ...parts(
        complex(
          "c",
          M.Fe,
          six,
          DIRS.octa,
          [{ far: FAR }, { far: FAR }, { far: 1.95 }],
          {
            orders: "110",
            more: Object.fromEntries(
              DIRS.octa.map((_, i) => [i, { charge: "  -" }]),
            ),
          },
        ),
        {
          atoms: Object.fromEntries(
            Object.entries(potassium).map(([name, atom]) => {
              const [x, y, z] = atom.at[0] as V3;
              return [
                name,
                {
                  ...atom,
                  at: [
                    atom.at[0],
                    [x * 1.12, y + (y > 2.2 ? 0.4 : -0.4), z],
                    0,
                  ] as (V3 | 0)[],
                },
              ];
            }),
          ),
          links: [],
        },
      ),
      steps: [
        {
          f: 0,
          title: "What is the charge on iron?",
          text: "We take the compound apart and count charges. The whole compound is neutral.",
          equation: "K₄[Fe(CN)₆]",
        },
        {
          f: 1,
          title: "Remove the four K⁺ ions",
          text: "They carry four positive charges. So the complex ion left behind has a charge of 4−.",
          equation: "[Fe(CN)₆]⁴⁻",
        },
        {
          f: 2,
          title: "Remove the six ligands",
          text: "Each cyanide leaves with its lone pair and one negative charge. Together they take 6−, so iron must be +2.",
          equation: "x + 6(−1) = −4, so x = +2",
        },
      ],
      legend: [
        [M.Fe[1], "Iron"],
        [LIG.CN[1], "Cyanide, −1 each"],
        [POTASSIUM, "Potassium, +1 each"],
      ],
      takeaway:
        "Oxidation number is the charge left on the metal when all ligands leave with their electron pairs.",
      labels: [
        ["Fe = ?", ["cM", -1.15, 0.8], [0, 1], M.Fe[1]],
        ["Fe is +2", ["cM", 0, -0.7], [2], "#16A34A"],
      ],
    }),
    reaction({
      id: "types",
      label: "Same or mixed ligands",
      final: 1,
      still: true,
      ...parts(
        complex("h", M.Fe, six, DIRS.octa, [{ center: [-2, 0.05], far: 1.15 }]),
        complex(
          "t",
          M.Co,
          [LIG.Cl, LIG.NH3, LIG.NH3, LIG.NH3, LIG.Cl, LIG.NH3],
          DIRS.octa,
          [{ center: [2, 0.05], far: 1.15 }],
        ),
      ),
      steps: [
        {
          f: 0,
          title: "Homoleptic: one kind of ligand",
          text: "On the left, all six ligands are cyanide.",
          equation: "[Fe(CN)₆]⁴⁻",
        },
        {
          f: 1,
          title: "Heteroleptic: different ligands",
          text: "On the right, cobalt holds four ammonia molecules and two chloride ions.",
          equation: "[Co(NH₃)₄Cl₂]⁺",
        },
      ],
      legend: [
        [LIG.CN[1], "Cyanide"],
        [LIG.NH3[1], "Ammonia"],
        [LIG.Cl[1], "Chloride"],
      ],
      takeaway: "Homo means same. Hetero means different.",
      labels: [
        ["Homoleptic", at(-2, -1.75), [0, 1], "#C0222E"],
        ["Heteroleptic", at(2, -1.75), [0, 1], "#2F6FE0"],
      ],
    }),
    mixed({
      id: "naming",
      label: "Name it step by step",
      final: 4,
      still: true,
      ...NAME,
      steps: [
        {
          f: 0,
          title: "Start with the ligands",
          text: "Ligands are named first, in alphabetical order. Ammine comes before chlorido. Four of them give tetraammine.",
          equation: "tetraammine…",
        },
        {
          f: 1,
          title: "Next ligand",
          text: "Two chloride ligands give dichlorido. Prefixes such as di and tetra are ignored for the alphabetical order.",
          equation: "tetraamminedichlorido…",
        },
        {
          f: 2,
          title: "Then the metal",
          text: "Write the metal and its oxidation number in Roman numerals. This ion is positive, so the usual name is kept.",
          equation: "tetraamminedichloridocobalt(III)",
        },
        {
          f: 3,
          title: "Last, the counter ion",
          text: "The negative ion outside is named after a space. Its number is not mentioned.",
          equation: "tetraamminedichloridocobalt(III) chloride",
        },
        {
          f: 4,
          title: "The full name",
          text: "If the complex ion were negative, the metal name would end in -ate, as in hexacyanidoferrate(II).",
          equation: "[Co(NH₃)₄Cl₂]Cl",
        },
      ],
      legend: [
        [LIG.NH3[1], "Ammine"],
        [LIG.Cl[1], "Chlorido"],
        [M.Co[1], "Cobalt(III)"],
        ["#6FBF8D", "Chloride, counter ion"],
      ],
      takeaway:
        "Order: ligands in alphabetical order, metal, oxidation number, then the counter ion. A cation is always named before an anion.",
      labels: [
        ["tetraammine", at(-1.95, 1.2), [0, 4], LIG.NH3[1]],
        ["dichlorido", at(1.2, 1.55), [1, 4], LIG.Cl[1]],
        ["cobalt(III)", at(1.85, -0.75), [2, 4], M.Co[1]],
        ["chloride", at(3.2, 0.72), [3, 4], "#6FBF8D"],
      ],
      extra(kit) {
        const spots = DIRS.octa.map((dir) => spot(dir, FAR));
        const groups = [
          lights(kit, spots.slice(2), 0.5),
          lights(kit, spots.slice(0, 2), 0.5),
          lights(kit, [at(0, 0)], 0.62),
          lights(kit, [at(3.2, 0)], 0.54),
        ];
        return ({ t }, u) =>
          groups.forEach((show, i) => show(Math.round(u) === i, t));
      },
    }),
  ],
});

export default function PartsOfComplex() {
  return <Stage lab={lab} about={ABOUT["parts-of-complex"]} />;
}
