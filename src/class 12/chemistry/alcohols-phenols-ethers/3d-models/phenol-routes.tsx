"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  a,
  at,
  ATOM,
  gas,
  HEAT,
  hexagon,
  hotplate,
  HUE,
  kekule,
  L,
  METAL,
  mixed,
  NEW,
  parts,
  processLab,
} from "../../organic/3d-models/shapes";

const corner = hexagon(at(-1.6, 0.1), 0.9);
const seat = corner(0, 2);
const sx = seat[0];
const low = hexagon(at(-1.6, -0.5), 0.86);
export const lab = processLab({
  title: "Four Routes to Phenol",
  badge: "4.1–4.3 & 4.5 · PREPARATION",
  view: { position: [0.2, 3.1, 8.8], target: [0.05, 2.1, 0] },
  readouts: (_, mode) => [
    [
      "Starts from",
      {
        dow: "Chlorobenzene",
        sulphonic: "Benzenesulphonic acid",
        diazonium: "Aniline",
        sodalime: "Sodium salicylate",
      }[mode] ?? "",
    ],
    [
      "Conditions",
      {
        dow: "623 K and 300 atm",
        sulphonic: "Melt with NaOH",
        diazonium: "Warm water",
        sodalime: "Heat with soda lime",
      }[mode] ?? "",
    ],
  ],
  modes: [
    mixed({
      id: "dow",
      label: "Dow’s process",
      final: 3,
      ...parts(kekule("r", corner, ["A", 0, "A", "A"], "-"), {
        atoms: {
          X: a("Cl", [seat, at(0.35, 1.2), at(1.5, 1.6)], {
            r: 0.4,
            charge: "  --",
          }),
          O: a("O", [at(2.1, -0.7), at(0.35, -0.75), seat], {
            r: 0.34,
            charge: "- - ",
          }),
          h: a(
            "H",
            [at(2.65, -0.7), at(0.9, -1), at(1.5, -0.95), at(1.75, -1.05)],
            { r: 0.2 },
          ),
          B: a(
            "OH",
            [at(3.2, 0.8), at(3.1, -0.4), at(2.2, -0.95), at(2.45, -1.05)],
            { color: ATOM.O, r: 0.35, charge: "--  " },
          ),
          k: a("H", [0, 0, at(2.7, 0.75), at(sx + 0.75, 0.5)], {
            r: 0.2,
            charge: "+++ ",
          }),
        },
        links: [
          ["r0", "X", "1100"],
          ["r0", "O", "0111", NEW],
          ["O", "h", "1100"],
          ["B", "h", "0011"],
          ["O", "k", "0001", NEW],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Chlorobenzene and NaOH",
          text: "The C–Cl bond is strong, so 623 K and a pressure of 300 atm are needed.",
          equation: "C₆H₅Cl + NaOH",
        },
        {
          f: 1,
          title: "OH⁻ adds to the ring",
          text: "For a moment the same carbon holds both Cl and OH, and the ring carries a negative charge.",
        },
        {
          f: 2,
          title: "Chloride leaves",
          text: "A second OH⁻ takes the hydrogen. Sodium phenoxide is formed.",
          equation: "C₆H₅Cl + 2NaOH → C₆H₅O⁻Na⁺ + NaCl + H₂O",
        },
        {
          f: 3,
          title: "Acid sets phenol free",
          text: "H⁺ from an acid joins the oxygen.",
          equation: "C₆H₅O⁻ + H⁺ → C₆H₅OH",
        },
      ],
      legend: [L.C, L.Cl, L.O, L.H, L.bond],
      takeaway: "High temperature and pressure force OH⁻ onto the ring.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.3);
        kit.label("623 K, 300 atm", [2.3, 0.25, 0.4], {
          steps: [0, 1, 2],
          tone: HEAT,
        });
        return (_, u) => heat(1 - smooth(u, 2.2, 2.9));
      },
    }),
    mixed({
      id: "sulphonic",
      label: "Sulphonic acid",
      final: 2,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          S: a("SO₃H", [seat, 0, 0], { color: HUE.S, r: 0.46 }),
          T: a("Na₂SO₃", [0, at(1.7, 1.45), at(2.6, 1.6)], {
            color: HUE.S,
            r: 0.5,
          }),
          O: a("O", [at(2.1, -0.6), seat], { r: 0.34, charge: "-- " }),
          N: a("Na", [at(2.9, -0.6), at(sx + 0.95, -0.55), at(2.1, -0.9)], {
            r: 0.36,
            charge: "+++",
          }),
          k: a("H", [0, at(2.3, 0.4), at(sx + 0.75, 0.5)], {
            r: 0.2,
            charge: "++ ",
          }),
          X: a("Cl", [0, at(3, 0.55), at(2.95, -0.8)], {
            r: 0.38,
            charge: "---",
          }),
        },
        links: [
          ["r0", "S", "100"],
          ["r0", "O", "011", NEW],
          ["O", "k", "001", NEW],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Benzenesulphonic acid",
          text: "Benzene is first treated with oleum. This puts –SO₃H on the ring.",
          equation: "C₆H₅–SO₃H",
        },
        {
          f: 1,
          title: "Melted with NaOH",
          text: "The –SO₃H group is replaced by oxygen and leaves as sodium sulphite. Sodium phenoxide is left.",
          equation: "C₆H₅O⁻Na⁺",
        },
        {
          f: 2,
          title: "Add hydrochloric acid",
          text: "Oxygen takes H⁺ and phenol is formed. NaCl remains.",
          equation: "C₆H₅O⁻Na⁺ + HCl → C₆H₅OH + NaCl",
        },
      ],
      legend: [L.C, L.S, L.O, [METAL.Na, "Sodium"], L.Cl, L.bond],
      takeaway: "Sulphonate, fuse with NaOH, then acidify.",
    }),
    mixed({
      id: "diazonium",
      label: "Diazonium salt",
      final: 2,
      ...parts(kekule("r", corner, ["A"]), {
        atoms: {
          N: a("N", [seat, at(0.6, 1.1), at(0.9, 1.75)], {
            r: 0.35,
            charge: "+  ",
          }),
          M: a("N", [at(sx + 1.15, 0.1), at(1.6, 1.4), at(1.8, 1.75)], {
            r: 0.35,
          }),
          O: a("O", [at(2.6, -0.9), at(0.9, -0.75), seat], { r: 0.34 }),
          h: a("H", [at(3.15, -0.5), at(1.3, -1.3), at(sx + 0.7, -0.4)], {
            r: 0.2,
          }),
          k: a("H", [at(3.05, -1.4), at(1.5, -0.45), at(2.6, -0.8)], {
            r: 0.2,
            charge: "  +",
          }),
        },
        links: [
          ["r0", "N", "1.0"],
          ["N", "M", "3"],
          ["r0", "O", "0.1", NEW],
          ["O", "h", "1"],
          ["O", "k", "110"],
        ],
      }),
      steps: [
        {
          f: 0,
          title: "Start from aniline",
          text: "Aniline with NaNO₂ and HCl at 273–278 K gives this diazonium ion.",
          equation: "C₆H₅N₂⁺Cl⁻",
        },
        {
          f: 1,
          title: "Warm the solution",
          text: "Nitrogen begins to leave and water moves in.",
        },
        {
          f: 2,
          title: "Phenol and nitrogen gas",
          text: "N₂ bubbles off and –OH stays on the ring.",
          equation: "C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂↑ + HCl",
        },
      ],
      legend: [L.C, L.N, L.O, L.H, L.bond],
      takeaway: "Warm water replaces N₂⁺ by –OH.",
      extra(kit) {
        const bubbles = gas(kit, [1.3, 3, -0.7]);
        return ({ t }, u) => bubbles(t, u > 1.8);
      },
    }),
    mixed({
      id: "sodalime",
      label: "Soda lime",
      final: 2,
      ...parts(kekule("r", low, ["A"]), {
        atoms: {
          O: a("OH", [low(0, 2)], { color: ATOM.O, r: 0.38 }),
          C: a("C", [low(1, 2), low(1, 2.05), at(2, 1.15)], { r: 0.34 }),
          p: a("O", [at(-1.35, 1.8), at(-1.25, 1.85), at(2, 2.15)], {
            r: 0.29,
          }),
          q: a("O", [at(0.2, 1.3), at(0.35, 1.3), at(1.2, 0.6)], {
            r: 0.29,
            charge: "---",
          }),
          s: a("O", [at(2.4, -0.6), at(1.5, 0.25), at(2.8, 0.6)], {
            r: 0.29,
            charge: "- -",
          }),
          h: a("H", [at(2.95, -0.6), at(1.9, -0.25), low(1, 1.65)], {
            r: 0.19,
          }),
        },
        links: [
          ["r0", "O", "1"],
          ["r1", "C", "1.0"],
          ["C", "p", "2"],
          ["C", "q", "1"],
          ["C", "s", "0.1", NEW],
          ["s", "h", "1.0"],
          ["r1", "h", "0.1", NEW],
        ],
      }),
      glow: [["C", "1"]],
      steps: [
        {
          f: 0,
          title: "Sodium salicylate",
          text: "This ring holds –OH and a –COO⁻ group. It is heated with NaOH and CaO, called soda lime.",
          equation: "HOC₆H₄COONa + NaOH",
        },
        {
          f: 1,
          title: "The acid carbon is pulled off",
          text: "Hydroxide attacks the gold carbon while its hydrogen moves to the ring.",
        },
        {
          f: 2,
          title: "Carbonate leaves",
          text: "The gold carbon ends in sodium carbonate and phenol is left. The ring has lost one carbon.",
          equation: "HOC₆H₄COONa + NaOH → C₆H₅OH + Na₂CO₃",
        },
      ],
      labels: [["Carbonate", ["C", 0.95, 0.2], [2], "#E9A20B"]],
      legend: [L.C, L.O, L.H, ["#E9A20B", "Acid carbon"], L.bond],
      takeaway:
        "Soda lime removes –COOH as carbonate. This is decarboxylation.",
    }),
  ],
});

export default function PhenolRoutes() {
  return <Stage lab={lab} about={ABOUT["phenol-routes"]} />;
}
