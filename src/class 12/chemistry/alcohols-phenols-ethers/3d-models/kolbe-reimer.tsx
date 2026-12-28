"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import {
  a,
  at,
  GOLD,
  hexagon,
  kekule,
  L,
  mixed,
  NEW,
  parts,
  processLab,
} from "../../organic/3d-models/shapes";

const corner = hexagon(at(-0.9, -0.55), 0.88);
const seat = corner(0, 2);
const spot = corner(1, 2.05);
const [sx, sy] = spot;
/** Place measured from the group that enters at ortho. */
const by = (dx: number, dy: number): V3 => [sx + dx, sy + dy, 0];
export const lab = processLab({
  title: "Kolbe and Reimer–Tiemann",
  badge: "8.1 · A NEW GROUP AT ORTHO",
  view: { position: [0.2, 3, 8.8], target: [0, 2.15, 0] },
  readouts: (_, mode) => [
    ["Electrophile", mode === "kolbe" ? "CO₂" : ":CCl₂, dichlorocarbene"],
    ["Main product", mode === "kolbe" ? "Salicylic acid" : "Salicylaldehyde"],
  ],
  modes: [
    mixed({
      id: "kolbe",
      label: "Kolbe",
      final: 3,
      ...parts(kekule("r", corner, ["A", [2, 4], "A", "A"]), {
        atoms: {
          O: a("O", [seat], { r: 0.34, charge: "- - " }),
          H: a(
            "H",
            [
              corner(1, 1.65),
              by(-0.75, -0.35),
              at(1.7, -0.95),
              [seat[0] + 0.62, seat[1] + 0.4, 0],
            ],
            { r: 0.17, charge: "  + " },
          ),
          C: a("C", [at(1.6, 1.75), by(0.15, 0.1), spot, spot], {
            color: GOLD,
            r: 0.34,
          }),
          p: a(
            "O",
            [at(0.75, 1.75), by(-0.65, 0.75), by(-0.75, 0.65), by(-0.75, 0.65)],
            { r: 0.3 },
          ),
          q: a(
            "O",
            [at(2.45, 1.75), by(1.05, 0.45), by(1, 0.35), by(1, 0.35)],
            { r: 0.3, charge: " -- " },
          ),
          k: a("H", [0, 0, at(3, 1.4), by(1.6, 0.1)], {
            r: 0.2,
            charge: "+++ ",
          }),
        },
        links: [
          ["r0", "O", "1211"],
          ["r1", "H", "1100"],
          ["C", "p", "2"],
          ["C", "q", "2111"],
          ["r1", "C", "0111", NEW],
          ["q", "k", "0001", NEW],
          ["O", "H", "0001", NEW],
        ],
      }),
      glow: [["r1", "1000"]],
      steps: [
        {
          f: 0,
          title: "Phenoxide and carbon dioxide",
          text: "NaOH turns phenol into phenoxide, which is even richer in electrons. CO₂ is a weak electrophile, but it is enough here.",
          equation: "C₆H₅O⁻Na⁺ + CO₂",
        },
        {
          f: 1,
          title: "The ortho carbon attacks CO₂",
          text: "The gold carbon of CO₂ bonds next to the oxygen. One C=O bond opens.",
        },
        {
          f: 2,
          title: "Sodium salicylate",
          text: "Hydrogen leaves the ring and its double bonds return.",
        },
        {
          f: 3,
          title: "Acid gives salicylic acid",
          text: "H⁺ joins both oxygens. The ring now holds –OH and –COOH side by side.",
          equation: "2-Hydroxybenzoic acid",
        },
      ],
      labels: [["New C–C bond", [sx - 1.35, sy - 0.3, 0], [1], NEW]],
      legend: [L.C, L.O, [GOLD, "Carbon of CO₂"], L.H, L.bond],
      takeaway:
        "Kolbe’s reaction adds –COOH at ortho. Salicylic acid is the starting point for aspirin.",
    }),
    mixed({
      id: "reimer",
      label: "Reimer–Tiemann",
      final: 3,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          O: a("O", [seat], { r: 0.34, charge: "--- " }),
          H: a(
            "H",
            [corner(1, 1.65), by(-0.7, 0.55), by(-0.7, 0.55), by(-0.8, 0.45)],
            { r: 0.19 },
          ),
          C: a("C", [at(1.5, 1.6), spot], { color: GOLD, r: 0.34 }),
          x: a("Cl", [at(0.8, 2.25), by(0.15, 1.05), at(3.05, 1.7)], {
            r: 0.37,
            charge: "  --",
          }),
          y: a("Cl", [at(2.3, 2.1), by(1.05, 0.15), at(3.05, 0.65)], {
            r: 0.37,
            charge: "  --",
          }),
          Q: a("O", [0, at(2.9, -0.7), by(0.85, 0.6)], { r: 0.31 }),
          m: a("H", [0, 0, at(3.1, -0.9), [seat[0] + 0.62, seat[1] + 0.4, 0]], {
            r: 0.2,
            charge: "+++ ",
          }),
        },
        links: [
          ["r0", "O", "1"],
          ["r1", "H", "1000"],
          ["C", "H", "0111", NEW],
          ["C", "x", "1100"],
          ["C", "y", "1100"],
          ["r1", "C", "0111", NEW],
          ["C", "Q", "0022", NEW],
          ["O", "m", "0001", NEW],
        ],
      }),
      glow: [["r1", "1000"]],
      steps: [
        {
          f: 0,
          title: "Chloroform with NaOH",
          text: "The base takes HCl out of chloroform. A very reactive carbene, :CCl₂, is left. Its carbon is short of electrons.",
          equation: "CHCl₃ + OH⁻ → :CCl₂ + Cl⁻ + H₂O",
        },
        {
          f: 1,
          title: "The carbene goes to ortho",
          text: "The gold carbon bonds to the ring next to oxygen. The ring now holds a –CHCl₂ group.",
        },
        {
          f: 2,
          title: "NaOH replaces both chlorines",
          text: "Two chloride ions leave and oxygen takes their place with a double bond.",
        },
        {
          f: 3,
          title: "Salicylaldehyde",
          text: "Acid gives back the –OH group. The ring holds –OH and –CHO side by side.",
          equation: "2-Hydroxybenzaldehyde",
        },
      ],
      legend: [L.C, L.O, [GOLD, "Carbon of :CCl₂"], L.Cl, L.H, L.bond],
      takeaway: "Reimer–Tiemann adds –CHO at ortho. Kolbe adds –COOH.",
    }),
  ],
});

export default function KolbeReimer() {
  return <Stage lab={lab} about={ABOUT["kolbe-reimer"]} />;
}
