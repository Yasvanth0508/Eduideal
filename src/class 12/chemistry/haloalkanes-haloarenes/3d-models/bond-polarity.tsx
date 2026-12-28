"use client";

import React from "react";
import { ligand } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import {
  a,
  at,
  ATOM,
  HUE,
  L,
  processLab,
  reaction,
  spin,
  Y,
} from "../../organic/3d-models/shapes";

const t: V3[] = (
  [
    [0, 1.25, 0],
    [0.59, -0.42, -1.02],
    [0.59, -0.42, 1.02],
    [-1.18, -0.42, 0],
  ] as V3[]
).map((place) => spin(place, -22));
const slot = t.map(([x, y, z]) => at(x + 0.6, y, z));
/** Measured dipole moments of the chloromethanes in debye, rounded. */
const NET = [1.86, 1.6, 1.0, 0];
const NAMES = ["CH₃Cl", "CH₂Cl₂", "CHCl₃", "CCl₄"];
const LENGTHS = [
  { x: "F", pm: 139, r: 0.24, color: HUE.F },
  { x: "Cl", pm: 178, r: 0.32, color: HUE.Cl },
  { x: "Br", pm: 193, r: 0.36, color: HUE.Br },
  { x: "I", pm: 214, r: 0.42, color: HUE.I },
];

export const lab = processLab({
  title: "The C–X Bond",
  badge: "2.1–2.3 · POLARITY AND LENGTH",
  view: { position: [0.6, 3.4, 8.2], target: [-0.2, 2.1, 0] },
  readouts: ({ go }, mode) => {
    if (mode === "length")
      return LENGTHS.map(({ x, pm }) => [`C–${x}`, `${pm} pm`]);
    if (mode === "ring")
      return [
        ["sp³ C–Cl", "about 177 pm"],
        ["sp² C–Cl", "about 169 pm"],
      ];
    const i = Math.round((go / 100) * 3);
    return [
      ["Molecule", NAMES[i]],
      ["Net dipole", NET[i] ? `about ${NET[i]} D` : "Zero"],
    ];
  },
  modes: [
    reaction({
      id: "dipole",
      label: "Adding dipoles",
      final: 3,
      atoms: {
        C: a("C", [at(0.6, 0)], { r: 0.38 }),
        A: a("Cl", [slot[0]], { r: 0.42 }),
        Hb: a("H", [slot[1], 0, 0, 0], { r: 0.22 }),
        B: a("Cl", [0, slot[1]], { r: 0.42 }),
        Hc: a("H", [slot[2], slot[2], 0, 0], { r: 0.22 }),
        D: a("Cl", [0, 0, slot[2]], { r: 0.42 }),
        He: a("H", [slot[3], slot[3], slot[3], 0], { r: 0.22 }),
        E: a("Cl", [0, 0, 0, slot[3]], { r: 0.42 }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "Hb", "1"],
        ["C", "B", "1"],
        ["C", "Hc", "1"],
        ["C", "D", "1"],
        ["C", "He", "1"],
        ["C", "E", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "One polar bond",
          text: "Chlorine pulls the bonding electrons towards itself. Carbon becomes δ⁺ and chlorine δ⁻. The red arrow shows the net dipole.",
          equation: "μ = q × d",
        },
        {
          f: 1,
          title: "Two bonds at an angle",
          text: "The two C–Cl dipoles point in different directions, so they add only in part.",
          equation: "CH₂Cl₂",
        },
        {
          f: 2,
          title: "Three bonds",
          text: "The three dipoles partly oppose each other. The net dipole is smaller still.",
          equation: "CHCl₃",
        },
        {
          f: 3,
          title: "Four bonds cancel",
          text: "In a perfect tetrahedron the four equal dipoles cancel exactly. CCl₄ has polar bonds but is a nonpolar molecule.",
          equation: "CH₃Cl > CH₂Cl₂ > CHCl₃ > CCl₄",
        },
      ],
      labels: [
        ["δ⁺", ["C", -0.55, 0.3], [0]],
        ["δ⁻", ["A", 0.62, 0.2], [0]],
        ["Net dipole", at(-2.6, -1.35), [0, 1, 2], "#C0222E"],
        ["No net dipole", at(-2.6, 0), [3], "#64748B"],
      ],
      legend: [L.C, L.H, L.Cl, ["#C0222E", "Net dipole"]],
      takeaway:
        "Dipoles are vectors. Shape decides whether they add up or cancel.",
      extra(kit) {
        const arrows = [1, 2, 3].map((count, i) => {
          const sum = new THREE.Vector3();
          t.slice(0, count).forEach((way) =>
            sum.add(new THREE.Vector3(...way)),
          );
          sum.normalize().multiplyScalar(NET[i] * 0.95);
          const middle = new THREE.Vector3(-2.6, Y + 0.1, 0);
          return kit.arrow(
            middle.clone().addScaledVector(sum, -0.5).toArray(),
            middle.clone().addScaledVector(sum, 0.5).toArray(),
            "#C0222E",
            0.09,
          );
        });
        return (_, u) =>
          arrows.forEach((arrow, i) => {
            arrow.visible = Math.round(u) === i;
          });
      },
    }),
    reaction({
      id: "length",
      label: "Bond length",
      final: 1,
      still: true,
      atoms: {},
      links: [],
      view: { position: [0.2, 2.9, 8.6], target: [0.1, 2.05, 0] },
      steps: [
        {
          f: 0,
          title: "Four methyl halides side by side",
          text: "Each bar runs from the centre of carbon to the centre of the halogen. Down the group the halogen atom is larger.",
        },
        {
          f: 1,
          title: "Bigger atom, longer bond",
          text: "The C–X bond grows from fluorine to iodine. A longer bond is weaker, so iodide leaves most easily.",
          equation: "C–F < C–Cl < C–Br < C–I",
        },
      ],
      legend: [[HUE.F, "Fluorine"], L.Cl, L.Br, [HUE.I, "Iodine"]],
      takeaway:
        "Size of the halogen decides the bond length. Bond strength falls from C–F to C–I.",
      extra(kit) {
        LENGTHS.forEach(({ x, pm, r, color }, i) => {
          const y = 3.75 - i * 1.02;
          const start = -1.6;
          const end = start + pm * 0.0135;
          ligand(kit, "CH₃", ATOM.C, 0.36, undefined, [end, y, 0]).position.set(
            start,
            y,
            0,
          );
          kit.ion(x, color, r).position.set(end, y, 0);
          bond(kit).set([start, y, 0], [end, y, 0]);
          const rule = kit.box([end - start, 0.05, 0.05], kit.material(color), [
            (start + end) / 2,
            y - 0.5,
            0.2,
          ]);
          rule.userData.lift = 0.2;
          for (const place of [start, end])
            kit.box([0.05, 0.2, 0.05], kit.material(color), [
              place,
              y - 0.5,
              0.2,
            ]);
          kit.label(`${pm} pm`, [end + 0.95, y, 0], { tone: color });
        });
        return () => undefined;
      },
    }),
    reaction({
      id: "ring",
      label: "Alkyl and aryl",
      final: 1,
      still: true,
      view: { position: [0.3, 3, 9.6], target: [0.25, 2.05, 0] },
      rings: [{ at: at(1.35, 0), size: 0.82 }],
      atoms: {
        C: a("CH₃", [at(-3.1, 0)], { r: 0.42 }),
        X: a("Cl", [at(-1.35, 0)], { r: 0.42 }),
        Y: a("Cl", [at(3.65, 0)], { r: 0.42 }),
        R: a("", [at(2.17, 0)], { r: 0.18 }),
      },
      links: [
        ["C", "X", "1"],
        ["R", "Y", "1"],
      ],
      pairs: [["Y", [-0.45, 0.89], "1"]],
      steps: [
        {
          f: 0,
          title: "sp³ carbon on the left",
          text: "In chloromethane, carbon uses an sp³ orbital. The bond is about 177 pm long.",
          equation: "CH₃–Cl",
        },
        {
          f: 1,
          title: "sp² carbon on the right",
          text: "In chlorobenzene carbon is sp². It has more s-character and pulls the electron pair closer. A lone pair of chlorine is also shared with the ring. The bond is shorter and stronger.",
          equation: "C₆H₅–Cl · about 169 pm",
        },
      ],
      labels: [
        ["177 pm", at(-2.25, -0.75), [0, 1]],
        ["169 pm", at(2.95, -0.75), [0, 1]],
        ["sp³", ["C", 0, 0.72], [0]],
        ["sp²", ["R", 0, 0.55], [1]],
      ],
      legend: [L.C, L.Cl, L.pair, L.ring],
      takeaway:
        "The aryl C–Cl bond is shorter and harder to break, so haloarenes react slowly with nucleophiles.",
    }),
  ],
});

export default function BondPolarity() {
  return <Stage lab={lab} about={ABOUT["bond-polarity"]} />;
}
