"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { benzene } from "../../electrochemistry/3d-models/reaction";
import { bond } from "../../biomolecules/3d-models/mol";
import {
  ATOM,
  columns,
  HUE,
  L,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const HALIDES = [
  { x: "F", name: "CH₃F", point: 195, color: HUE.F, r: 0.24 },
  { x: "Cl", name: "CH₃Cl", point: 249, color: HUE.Cl, r: 0.32 },
  { x: "Br", name: "CH₃Br", point: 277, color: HUE.Br, r: 0.37 },
  { x: "I", name: "CH₃I", point: 316, color: HUE.I, r: 0.43 },
];
/** NCERT values for the C₄H₉Br isomers. */
const ISOMERS: { name: string; point: number; carbons: V3[]; on: number }[] = [
  {
    name: "1-Bromobutane",
    point: 375,
    on: 3,
    carbons: [
      [-0.9, 0, 0],
      [-0.4, 0.3, 0],
      [0.1, 0, 0],
      [0.6, 0.3, 0],
    ],
  },
  {
    name: "2-Bromobutane",
    point: 364,
    on: 2,
    carbons: [
      [-0.75, 0, 0],
      [-0.25, 0.3, 0],
      [0.25, 0, 0],
      [0.75, 0.3, 0],
    ],
  },
  {
    name: "tert-Butyl bromide",
    point: 346,
    on: 0,
    carbons: [
      [0, 0, 0],
      [-0.55, -0.2, 0],
      [0.55, -0.2, 0],
      [0, 0.12, 0.55],
    ],
  },
];
/** NCERT melting points of the dichlorobenzenes. */
const DICHLORO = [
  { name: "ortho", point: 256, other: 1 },
  { name: "meta", point: 249, other: 2 },
  { name: "para", point: 323, other: 3 },
];
const LAYERS = [
  { name: "1-Chloropropane", density: 0.89, color: HUE.Cl },
  { name: "1-Bromopropane", density: 1.34, color: HUE.Br },
  { name: "1-Iodopropane", density: 1.75, color: HUE.I },
];
const plain = { final: 1, still: true, atoms: {}, links: [] };

export const lab = processLab({
  title: "Physical Properties of Halides",
  badge: "5.3–5.6 · BOILING, MELTING, DENSITY",
  view: { position: [0.1, 3.7, 9.8], target: [0, 1.95, 0] },
  readouts: (_, mode) =>
    mode === "halogen"
      ? HALIDES.map(({ name, point }) => [name, `${point} K`])
      : mode === "branching"
        ? ISOMERS.map(({ name, point }) => [name, `${point} K`])
        : mode === "packing"
          ? DICHLORO.map(({ name, point }) => [
              `${name}, melting point`,
              `${point} K`,
            ])
          : LAYERS.map(({ name, density }) => [name, `${density} g mL⁻¹`]),
  modes: [
    reaction({
      ...plain,
      id: "halogen",
      label: "Halogen size",
      steps: [
        {
          f: 0,
          title: "Same carbon part, larger halogen",
          text: "The orange bars show boiling points. Only the halogen changes from left to right.",
        },
        {
          f: 1,
          title: "Bigger halogen, stronger attraction",
          text: "A larger electron cloud is easier to distort, so the molecules attract each other more strongly.",
          equation: "RI > RBr > RCl > RF",
        },
      ],
      legend: [
        [HUE.F, "Fluorine"],
        L.Cl,
        L.Br,
        [HUE.I, "Iodine"],
        ["#E98A15", "Boiling point"],
      ],
      takeaway:
        "Boiling point also rises as the alkyl group grows: CH₃X < C₂H₅X < C₃H₇X.",
      extra(kit) {
        const show = columns(
          kit,
          HALIDES.map(({ name, point }) => ({
            name,
            value: `${point} K`,
            share: (point - 120) / 260,
            color: "#E98A15",
          })),
          { gap: 1.95, height: 2.7, radius: 0.36 },
        );
        const pairs = HALIDES.map(({ x, color, r, point }, i) => {
          const group = kit.group([(i - 1.5) * 1.95, 0, 0]);
          ligand(kit, "CH₃", ATOM.C, 0.3, group, [0.32, 0, 0]).position.x =
            -0.32;
          kit.ion(x, color, r, group).position.x = 0.32;
          return { group, y: 1.35 + ((point - 120) / 260) * 2.7 };
        });
        return ({ t }) => {
          show();
          pairs.forEach(({ group, y }, i) => {
            group.position.y = y + Math.sin(t * 1.4 + i) * 0.04;
          });
        };
      },
    }),
    reaction({
      ...plain,
      id: "branching",
      label: "Branching",
      steps: [
        {
          f: 0,
          title: "Three isomers of C₄H₉Br",
          text: "All three have the same mass. Only their shape is different.",
        },
        {
          f: 1,
          title: "Round molecules touch less",
          text: "A long chain lies against its neighbours over a large area. A branched, ball-like molecule has little contact, so less heat is needed to separate it.",
          equation: "Straight chain > branched > more branched",
        },
      ],
      legend: [L.C, L.Br, ["#E98A15", "Boiling point"]],
      takeaway:
        "More branching means less surface contact and a lower boiling point.",
      extra(kit) {
        const show = columns(
          kit,
          ISOMERS.map(({ name, point }) => ({
            name,
            value: `${point} K`,
            share: (point - 300) / 100,
            color: "#E98A15",
          })),
          { gap: 2.7, height: 2.3, radius: 0.38 },
        );
        const shapes = ISOMERS.map(({ carbons, on, point }, i) => {
          const group = kit.group([(i - 1) * 2.7, 0, 0]);
          carbons.forEach((place, k) => {
            kit.ion("", ATOM.C, 0.2, group).position.set(...place);
            const from = i === 2 ? carbons[0] : carbons[k - 1];
            if (k) bond(kit, group).set(from, place);
          });
          const [x, y, z] = carbons[on];
          const end: V3 =
            i === 0
              ? [x + 0.55, y - 0.2, z]
              : [x, y + (i === 1 ? -0.6 : 0.62), z - (i === 2 ? 0.15 : 0)];
          kit.ion("Br", HUE.Br, 0.3, group).position.set(...end);
          bond(kit, group).set(carbons[on], end);
          return { group, y: 1.45 + ((point - 300) / 100) * 2.3 };
        });
        return ({ t }) => {
          show();
          shapes.forEach(({ group, y }, i) => {
            group.position.y = y + 0.15;
            group.rotation.y = Math.sin(t * 0.7 + i) * 0.4;
          });
        };
      },
    }),
    reaction({
      ...plain,
      id: "packing",
      label: "Crystal packing",
      view: { position: [0.2, 3.9, 10.2], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "Ortho and meta fit poorly",
          text: "Their two chlorine atoms point in awkward directions, so gaps are left between molecules in the crystal.",
        },
        {
          f: 1,
          title: "Para stacks neatly",
          text: "The para isomer is symmetrical. Molecules lie in tidy rows and hold each other firmly, so more heat is needed to melt the crystal.",
          equation: "Melting point: para is highest",
        },
      ],
      legend: [L.C, L.Cl, L.ring, ["#C0222E", "Melting point"]],
      takeaway:
        "The three boiling points are nearly equal, but the para isomer melts at a much higher temperature.",
      extra(kit) {
        const show = columns(
          kit,
          DICHLORO.map(({ name, point }) => ({
            name,
            value: `${point} K`,
            share: (point - 200) / 150,
            color: "#C0222E",
          })),
          { x: 0.95, gap: 3.05, height: 2.6, radius: 0.24, z: 0.2 },
        );
        DICHLORO.forEach(({ other }, k) => {
          const group = kit.group([(k - 1) * 3.05 - 0.55, 0.62, 0]);
          [0, 1, 2].forEach((row) => {
            const molecule = kit.group([0, row * 1.08, 0], group);
            const turn = k === 2 ? 0 : row === 1 ? 180 : 0;
            const size = 0.38;
            benzene(kit, { at: [0, 0, 0], size, turn }, molecule);
            for (const c of [0, other]) {
              const angle = ((c * 60 + turn) * Math.PI) / 180;
              const from: V3 = [
                Math.cos(angle) * size,
                Math.sin(angle) * size,
                0,
              ];
              const to: V3 = [from[0] * 2.15, from[1] * 2.15, 0];
              kit.ion("Cl", HUE.Cl, 0.2, molecule).position.set(...to);
              bond(kit, molecule, undefined, 0.045).set(from, to);
            }
            if (k < 2) molecule.position.x = row === 1 ? 0.2 : -0.08;
            if (k < 2) molecule.position.y = row * 1.38;
          });
        });
        return () => show();
      },
    }),
    reaction({
      ...plain,
      id: "density",
      label: "Density",
      steps: [
        {
          f: 0,
          title: "Pour each liquid into water",
          text: "None of them dissolves, so two layers form. Water is blue.",
        },
        {
          f: 1,
          title: "Float or sink",
          text: "1-Chloropropane is lighter than water and floats. The bromide and the iodide are heavier and sink to the bottom.",
          equation: "RCl < RBr < RI",
        },
      ],
      legend: [["#8CC8F2", "Water, 1.0 g mL⁻¹"], L.Cl, L.Br, [HUE.I, "Iodide"]],
      takeaway:
        "Halides do not dissolve well in water because they cannot replace the strong hydrogen bonds between water molecules.",
      extra(kit) {
        LAYERS.forEach(({ name, density, color }, i) => {
          const x = (i - 1) * 2.9;
          const float = density < 1;
          kit.beaker([x, 0, 0], 1.05, 2.7, "#8CC8F2", 0.02);
          const layer = (
            tone: string,
            y: number,
            height: number,
            alpha: number,
          ) =>
            kit.cylinder(1, height, kit.material(tone, { opacity: alpha }), [
              x,
              y + height / 2,
              0,
            ]);
          layer("#8CC8F2", float ? 0.04 : 0.84, 1.3, 0.5);
          layer(color, float ? 1.36 : 0.04, 0.78, 0.55);
          kit.label("Water", [x, float ? 0.7 : 1.5, 1.05], { tone: "#1D74D8" });
          kit.label(name, [x, float ? 1.75 : 0.42, 1.05], { tone: color });
          kit.label(`${density} g mL⁻¹`, [x, 3.05, 0]);
        });
        return () => undefined;
      },
    }),
  ],
});

export default function HalideProperties() {
  return <Stage lab={lab} about={ABOUT["halide-properties"]} />;
}
