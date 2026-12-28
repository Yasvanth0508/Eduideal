"use client";

import React from "react";
import { ligand as coordinated } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import { DIRS, EDGE, edges, LIG, M } from "../../inorganic/3d-models/complex";
import { processLab, reaction, type Tag } from "../../organic/3d-models/shapes";

interface Shape {
  id: string;
  label: string;
  dirs: V3[];
  metal: Tag;
  ligand: Tag;
  formula: string;
  cn: number;
  angle: string;
  hybrid: string;
  text: string;
  takeaway: string;
}
/** Ligands fly in along their directions, then the outline appears. */
const shape = ({
  id,
  label,
  dirs,
  metal,
  ligand,
  formula,
  cn,
  angle,
  hybrid,
  text,
  takeaway,
}: Shape) =>
  reaction({
    id,
    label,
    final: 2,
    atoms: {},
    links: [],
    steps: [
      {
        f: 0,
        title: `${cn} ligands come in`,
        text: "Each ligand brings a lone pair and moves towards the metal.",
        equation: `Coordination number ${cn}`,
      },
      {
        f: 1,
        title: "They settle as far apart as they can",
        text,
        equation: formula,
      },
      {
        f: 2,
        title: `${label} shape`,
        text: "Joining the ligands with golden lines shows the coordination polyhedron.",
        equation: `${angle}, ${hybrid}`,
      },
    ],
    legend: [
      [metal[1], "Central metal"],
      [ligand[1], "Ligand"],
      [EDGE, "Outline of the shape"],
    ],
    takeaway,
    extra(kit) {
      const group = kit.group([0, 2.25, 0]);
      kit.ion(metal[0], metal[1], 0.5, group);
      const balls = dirs.map(() =>
        coordinated(kit, ligand[0], ligand[1], 0.38, group),
      );
      const sticks = dirs.map(() => bond(kit, group, "#94A0AF", 0.065));
      const outline = edges(kit, dirs, 1.5, group);
      return ({ t }, u) => {
        const near = smooth(u, 0, 0.9);
        group.rotation.set(0.32, 0.42 + Math.sin(t * 0.45) * 0.45, 0);
        balls.forEach((ball, i) => {
          const far = 1.88 - 0.38 * near;
          ball.position.set(
            dirs[i][0] * far,
            dirs[i][1] * far,
            dirs[i][2] * far,
          );
          sticks[i].set([0, 0, 0], ball.position, near > 0.6);
        });
        outline.visible = u > 1.5;
      };
    },
  });

export const lab = processLab({
  title: "Shapes of Complexes",
  badge: "2.3, 5.3, 8.6 · COORDINATION POLYHEDRA",
  view: { position: [0.1, 3.1, 9], target: [0, 2.15, 0] },
  modes: [
    shape({
      id: "linear",
      label: "Linear",
      dirs: DIRS.linear,
      metal: M.Ag,
      ligand: LIG.NH3,
      formula: "[Ag(NH₃)₂]⁺",
      cn: 2,
      angle: "180°",
      hybrid: "sp",
      text: "Two ligands take opposite sides, in one straight line with the metal.",
      takeaway: "Ag⁺, Au⁺ and Cu⁺ often have coordination number 2.",
    }),
    shape({
      id: "tetrahedral",
      label: "Tetrahedral",
      dirs: DIRS.tetra,
      metal: M.Ni,
      ligand: LIG.Cl,
      formula: "[NiCl₄]²⁻",
      cn: 4,
      angle: "109.5°",
      hybrid: "sp³",
      text: "Four ligands point to the corners of a tetrahedron.",
      takeaway:
        "Coordination number 4 can give two shapes: tetrahedral with sp³ or square planar with dsp².",
    }),
    shape({
      id: "square",
      label: "Square planar",
      dirs: DIRS.square,
      metal: M.Ni,
      ligand: LIG.CN,
      formula: "[Ni(CN)₄]²⁻",
      cn: 4,
      angle: "90°",
      hybrid: "dsp²",
      text: "The metal and four ligands lie flat in one plane. Turn the model to see it edge on.",
      takeaway:
        "Pt²⁺, Pd²⁺ and Ni²⁺ with strong ligands form flat, square complexes.",
    }),
    shape({
      id: "bipyramidal",
      label: "Trigonal bipyramidal",
      dirs: DIRS.trigonal,
      metal: M.Fe,
      ligand: LIG.CO,
      formula: "Fe(CO)₅",
      cn: 5,
      angle: "120° around the middle, 90° to the top and bottom",
      hybrid: "dsp³",
      text: "Three ligands form a triangle around the middle. One sits above and one below.",
      takeaway:
        "Coordination number 5 is less common. Fe(CO)₅ is the usual example.",
    }),
    shape({
      id: "octahedral",
      label: "Octahedral",
      dirs: DIRS.octa,
      metal: M.Co,
      ligand: LIG.NH3,
      formula: "[Co(NH₃)₆]³⁺",
      cn: 6,
      angle: "90°",
      hybrid: "d²sp³ or sp³d²",
      text: "Four ligands form a square around the metal. One more sits above and one below.",
      takeaway:
        "Octahedral is the most common shape. An octahedron has six corners and eight faces.",
    }),
  ],
});

export default function CoordinationShapes() {
  return <Stage lab={lab} about={ABOUT["coordination-shapes"]} />;
}
