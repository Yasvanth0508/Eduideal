"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  hexagon,
  kekule,
  L,
  lamp,
  mixed,
  NEW,
  parts,
  processLab,
} from "../../organic/3d-models/shapes";

const CR = "#C46A1F";
const corner = hexagon(at(-1.75, -0.25), 0.86);
const [sx, sy] = corner(0, 2.15);
const p = (x: number, y: number, z = 0): [number, number, number] => [
  sx + x,
  sy + y,
  z,
];

export const lab = processLab({
  title: "Making Benzaldehyde",
  badge: "4.7, 4.8 · ETARD, CHLORINATION, GATTERMANN–KOCH",
  view: { position: [0.1, 3.1, 9], target: [0, 2.05, 0] },
  modes: [
    mixed({
      id: "etard",
      label: "Etard reaction",
      final: 3,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          C: a("C", [p(0, 0)], { r: 0.38 }),
          h1: a("H", [p(-0.1, 0.9), p(0, -0.95), p(0, -0.95), p(0.65, -0.75)], {
            r: 0.22,
          }),
          h2: a(
            "H",
            [p(0.55, -0.65, 0.4), p(2.75, 1.65), p(3, 1.65), p(3.05, 1.7)],
            { r: 0.2 },
          ),
          h3: a(
            "H",
            [p(-0.2, -0.9, 0.2), p(2.75, -1.15), p(3, -1.35), p(3.05, -1.5)],
            { r: 0.2 },
          ),
          O1: a("O", [p(1.5, 1.05), p(0.7, 0.85), p(0.7, 0.9), p(0.6, 1.05)], {
            r: 0.31,
          }),
          K1: a(
            "CrCl₂",
            [p(2.2, 1.35), p(1.65, 1.15), p(1.9, 1.2), p(2, 1.25)],
            {
              color: CR,
              r: 0.4,
            },
          ),
          Q1: a(
            "O",
            [p(2.85, 1.05), p(2.4, 1.3), p(2.65, 1.35), p(2.7, 1.35)],
            { r: 0.29 },
          ),
          O2: a(
            "O",
            [p(1.5, -0.55), p(0.75, -0.5), p(1.2, -0.75), p(1.35, -0.95)],
            { r: 0.31 },
          ),
          K2: a(
            "CrCl₂",
            [p(2.2, -0.9), p(1.65, -0.85), p(1.95, -1), p(2, -1.1)],
            {
              color: CR,
              r: 0.4,
            },
          ),
          Q2: a(
            "O",
            [p(2.85, -0.6), p(2.4, -0.75), p(2.65, -0.95), p(2.7, -1.1)],
            { r: 0.29 },
          ),
        },
        links: [
          ["r0", "C", "1"],
          ["C", "h1", "1"],
          ["C", "h2", "1000"],
          ["C", "h3", "1000"],
          ["K1", "O1", "21.0"],
          ["K1", "Q1", "2111"],
          ["K2", "O2", "2111"],
          ["K2", "Q2", "2111"],
          ["C", "O1", "0112", NEW],
          ["C", "O2", "01.0", NEW],
          ["Q1", "h2", "0111"],
          ["Q2", "h3", "0111"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Toluene and chromyl chloride",
          text: "Two CrO₂Cl₂ molecules come to the CH₃ side chain. The solvent is CS₂.",
          equation: "C₆H₅CH₃ + 2CrO₂Cl₂",
        },
        {
          f: 1,
          title: "A brown chromium complex",
          text: "Two C–H bonds change into two C–O–Cr links. The third hydrogen stays on carbon.",
          equation: "C₆H₅CH(OCrOHCl₂)₂",
        },
        {
          f: 2,
          title: "Water breaks the complex",
          text: "Dilute acid opens the C–O and O–Cr bonds.",
        },
        {
          f: 3,
          title: "Benzaldehyde",
          text: "One oxygen stays as C=O. Chromium leaves in a lower oxidation state.",
          equation: "C₆H₅CHO",
        },
      ],
      legend: [L.C, L.O, L.H, [CR, "Chromium, with Cl not drawn"], L.bond],
      takeaway:
        "The complex locks the side chain at the aldehyde stage, so benzoic acid does not form.",
      labels: [
        ["Benzaldehyde", at(-1.6, 1.4), [3], NEW],
        ["Chromium leaves", at(2.7, 0), [3], CR],
      ],
    }),
    mixed({
      id: "chlorination",
      label: "Cl₂ in light, then water",
      final: 3,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          C: a("C", [p(0, 0)], { r: 0.38 }),
          h1: a("H", [p(0, 0.95)], { r: 0.22 }),
          h2: a(
            "H",
            [p(0.75, -0.55, 0.3), p(2.95, 1.1), p(2.95, 1.1), p(2.95, 1.1)],
            { r: 0.2 },
          ),
          h3: a(
            "H",
            [p(-0.1, -0.95), p(2.95, -0.1), p(2.95, -0.1), p(2.95, -0.1)],
            { r: 0.2 },
          ),
          X1: a(
            "Cl",
            [p(1.65, 0.7), p(0.95, 0.35), p(1.2, 0.45), p(1.55, -1.3)],
            { r: 0.38 },
          ),
          X2: a(
            "Cl",
            [p(1.65, -0.35), p(0.55, -0.95), p(0.65, -1.15), p(0.35, -1.4)],
            { r: 0.38 },
          ),
          Y1: a("Cl", [p(2.4, 0.7), p(2.4, 1.1), p(2.4, 1.1), p(2.4, 1.1)], {
            r: 0.34,
          }),
          Y2: a(
            "Cl",
            [p(2.4, -0.35), p(2.4, -0.1), p(2.4, -0.1), p(2.4, -0.1)],
            { r: 0.34 },
          ),
          O: a("O", [0, 0, p(0.95, 1.35), p(1.05, 0.55)], {
            r: 0.34,
            color: "#1D9BD1",
          }),
          w1: a("H", [0, 0, p(0.5, 1.75), p(2.1, -1.05)], { r: 0.19 }),
          w2: a("H", [0, 0, p(1.5, 1.7), p(0.85, -1.1)], { r: 0.19 }),
        },
        links: [
          ["r0", "C", "1"],
          ["C", "h1", "1"],
          ["C", "h2", "1000"],
          ["C", "h3", "1000"],
          ["X1", "Y1", "1000"],
          ["X2", "Y2", "1000"],
          ["C", "X1", "01.0", NEW],
          ["C", "X2", "01.0", NEW],
          ["Y1", "h2", "0111"],
          ["Y2", "h3", "0111"],
          ["O", "w1", "0010"],
          ["O", "w2", "0010"],
          ["C", "O", "00.2", NEW],
          ["X1", "w1", "0001"],
          ["X2", "w2", "0001"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Toluene, chlorine and light",
          text: "Light splits chlorine. Only the side chain reacts, not the ring.",
          equation: "C₆H₅CH₃ + 2Cl₂",
        },
        {
          f: 1,
          title: "Two hydrogens are replaced",
          text: "The product is benzal chloride. HCl gas leaves.",
          equation: "C₆H₅CHCl₂ + 2HCl",
        },
        {
          f: 2,
          title: "Warm with water at 373 K",
          text: "Water attacks the carbon and both chlorines start to leave.",
        },
        {
          f: 3,
          title: "Benzaldehyde",
          text: "Two groups on one carbon are replaced by a single C=O.",
          equation: "C₆H₅CHCl₂ + H₂O → C₆H₅CHO + 2HCl",
        },
      ],
      legend: [L.C, L.H, L.Cl, ["#1D9BD1", "Oxygen of water"], L.bond],
      takeaway: "This is the industrial route to benzaldehyde.",
      labels: [["Benzaldehyde", at(-1.6, 1.4), [3], NEW]],
      extra(kit) {
        const shine = lamp(kit, [2.4, 4.4, -0.8], 0.25);
        return ({ t }, u) => shine(t, u > 0.05 && u < 1);
      },
    }),
    mixed({
      id: "gattermann",
      label: "Gattermann–Koch",
      final: 3,
      ...parts(kekule("r", corner, ["A", "A", 0, "A"]), {
        atoms: {
          H: a(
            "H",
            [corner(0, 1.65), corner(0, 1.65), p(-0.4, -0.75), p(1.35, -1.1)],
            { r: 0.2 },
          ),
          C: a("C", [p(1.4, 0.9), p(1, 0.45), p(0.05, 0.35), p(0, 0)], {
            r: 0.38,
            color: "#7A5FB5",
            charge: " +  ",
          }),
          O: a(
            "O",
            [p(2.15, 0.9), p(1.85, 0.85), p(0.75, 1.1), p(0.55, 1.05)],
            { r: 0.33 },
          ),
          h: a(
            "H",
            [p(1.45, -0.5), p(0.5, 1.05), p(0.85, -0.15), p(0.75, -0.65)],
            { r: 0.2 },
          ),
          X: a(
            "Cl",
            [p(2.1, -0.5), p(2.4, -0.45), p(1.75, -0.75), p(1.95, -1.1)],
            { r: 0.36 },
          ),
          Al: a(
            "AlCl₃",
            [p(3, -0.55), p(3.1, -0.45), p(2.6, -0.75), p(2.95, -0.6)],
            { color: "#8493A8", r: 0.44, charge: " -- " },
          ),
        },
        links: [
          ["r0", "H", "1110"],
          ["C", "O", "3222"],
          ["h", "X", "1000"],
          ["C", "h", "0111", NEW],
          ["X", "Al", "0110"],
          ["r0", "C", "0011", NEW],
          ["H", "X", "0001"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Benzene, CO and HCl",
          text: "Carbon monoxide supplies the new carbon, in purple. AlCl₃ and CuCl are the catalysts.",
          equation: "C₆H₆ + CO + HCl",
        },
        {
          f: 1,
          title: "The electrophile forms",
          text: "HCl adds to CO and AlCl₃ takes the chloride. This leaves the formyl cation, HCO⁺.",
        },
        {
          f: 2,
          title: "The ring attacks HCO⁺",
          text: "A pair of ring electrons bonds to the purple carbon. The ring carries the positive charge for a moment.",
        },
        {
          f: 3,
          title: "Benzaldehyde",
          text: "The ring loses H⁺, gets its stability back and –CHO is in place. HCl and AlCl₃ are free again.",
          equation: "C₆H₆ + CO → C₆H₅CHO (HCl, AlCl₃/CuCl)",
        },
      ],
      legend: [
        L.C,
        ["#7A5FB5", "Carbon of CO"],
        L.O,
        L.H,
        L.Cl,
        ["#8493A8", "AlCl₃"],
        L.bond,
      ],
      takeaway: "Gattermann–Koch puts –CHO on a benzene ring in one step.",
      labels: [["Benzaldehyde", at(-1.6, 1.4), [3], NEW]],
    }),
  ],
});

export default function EtardReaction() {
  return <Stage lab={lab} about={ABOUT["etard-reaction"]} />;
}
