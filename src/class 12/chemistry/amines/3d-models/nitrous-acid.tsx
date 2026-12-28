"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  hexagon,
  reaction,
  processLab,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { ATOM, at, gas, hotplate, icebath, L, NEW, R } from "./bits";

const ring = { at: at(-2.6, 0.2), size: 0.82 };
const corner = hexagon(ring.at, ring.size);
const X = -0.95;
const up = 0.2;

/** R–NH₂ + HNO₂ + H⁺ → R–N₂⁺ + 2H₂O, then R–N₂⁺ + H₂O → R–OH + N₂ + H⁺. */
const base: Record<
  "Na" | "Ha" | "Hb" | "Nb" | "Oa" | "Ob" | "Hc" | "Hd" | "Cl",
  Atom
> = {
  Na: {
    text: "N",
    r: 0.34,
    charge: " ++ ",
    at: [at(X, up), at(X, up), at(X, up), at(-0.1, 1.55)],
  },
  Ha: {
    text: "H",
    at: [at(X + 0.1, up + 0.85), at(2, 1.65), at(2, 1.65), at(2, 1.65)],
  },
  Hb: {
    text: "H",
    at: [
      at(X + 0.1, up - 0.85),
      at(2.05, -1.35),
      at(2.05, -1.35),
      at(1.75, -0.3),
    ],
  },
  Nb: {
    text: "N",
    r: 0.34,

    at: [at(1.35, up), at(X + 1.15, up), at(X + 1.15, up), at(0.78, 1.55)],
  },
  Oa: {
    text: "O",
    at: [at(1.35, up + 1.1), at(2.5, 1.25), at(2.5, 1.25), at(2.5, 1.25)],
  },
  Ob: {
    text: "O",
    at: [at(2.4, up - 0.15), at(2.6, -0.95), at(2.6, -0.95), at(X, up)],
  },
  Hc: {
    text: "H",
    at: [
      at(3, up - 0.6),
      at(3.15, -1.35),
      at(3.15, -1.35),
      at(X + 0.55, up - 0.55),
    ],
  },
  Hd: {
    text: "H",
    charge: "+   ",
    at: [at(2.35, up + 1.35), at(3, 1.65), at(3, 1.65), at(3, 1.65)],
  },
  Cl: {
    text: "Cl",
    r: 0.36,
    charge: "--- ",
    at: [
      at(3.2, up + 1.35),
      at(0.25, up + 1.05),
      at(0.25, up + 1.05),
      at(2.4, -0.3),
    ],
  },
};
const links = [
  ["Na", "Ha", "1000"],
  ["Na", "Hb", "1000"],
  ["Nb", "Oa", "2000"],
  ["Nb", "Ob", "1000"],
  ["Ob", "Hc", "1111"],
  ["Na", "Nb", "0333", NEW],
  ["Oa", "Ha", "0111"],
  ["Oa", "Hd", "0111"],
  ["Ob", "Hb", "0110"],
  ["Hb", "Cl", "0001"],
] as ["Na", "Ha", string, string?][];
const labels: [string, V3 | ["Nb", number, number], number[], string?][] = [
  ["Nitrous acid", at(2, -0.75), [0]],
  ["Diazonium ion", at(-0.35, -0.65), [1], ATOM.N],
  ["2 H₂O", at(3.35, 0.4), [1, 2], ATOM.water],
];

export const lab = processLab({
  title: "Amines and Nitrous Acid",
  badge: "8.2 & 10.2–10.3 · DIAZOTISATION",
  view: { position: [0.2, 3.3, 9.4], target: [0.1, 2, 0] },
  readouts: ({ go }, mode) => [
    ["Temperature", mode === "aryl" && go > 85 ? "Warmed" : "273–278 K"],
    [
      "Diazonium salt",
      go < 20
        ? "Not formed yet"
        : go > 85
          ? "Broken down"
          : mode === "aryl"
            ? "Stable for a short time"
            : "Unstable",
    ],
  ],
  modes: [
    reaction({
      id: "aryl",
      label: "Aromatic amine",
      final: 3,
      rings: [ring],
      atoms: { ...base, C: { text: "", r: 0.17, at: [corner(0)] } },
      links: [...links, ["C", "Na", "1110"], ["C", "Ob", "0001", NEW]],
      steps: [
        {
          f: 0,
          title: "Aniline on ice",
          text: "Sodium nitrite and hydrochloric acid make nitrous acid in the flask. The mixture is kept at 273–278 K.",
          equation: "NaNO₂ + HCl → HNO₂ + NaCl",
        },
        {
          f: 1,
          title: "Diazotisation",
          text: "The two nitrogen atoms join. The hydrogens and oxygens leave as two water molecules.",
          equation: "C₆H₅NH₂ + NaNO₂ + 2HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O",
        },
        {
          f: 2,
          title: "The ring keeps it stable",
          text: "The ring shares the positive charge by resonance, so the salt survives while it is cold.",
        },
        {
          f: 3,
          title: "Warm it and nitrogen escapes",
          text: "Without the ice, N₂ leaves as a gas and water puts –OH on the ring. Phenol is formed.",
          equation: "C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl",
        },
      ],
      labels: [
        ...labels,
        ["Charge shared with the ring", at(-2.6, 1.55), [2], "#E9B21E"],
        ["Phenol", at(-1.9, -1.1), [3], ATOM.O],
        ["N₂ gas", at(0.35, 2.15), [3], ATOM.N],
      ],
      legend: [L.N, L.O, L.H, L.Cl, L.ring, L.bond],
      takeaway:
        "Aryl diazonium salts live for a short time between 273 and 278 K. They are made fresh and used at once.",
      extra(kit) {
        const ice = icebath(kit);
        const heat = hotplate(kit, 0, 1.6);
        const bubbles = gas(kit, [0.4, 2.7, -0.7]);
        kit.label("Ice bath", [0, 0.35, 1.8], {
          steps: [0, 1, 2],
          tone: "#3FA7E8",
        });
        kit.label("Warm", [0, 0.25, 1.7], { steps: [3], tone: "#F2590D" });
        return ({ t }, u) => {
          const melt = smooth(u, 2, 2.6);
          ice.visible = melt < 0.98;
          ice.scale.setScalar(Math.max(0.01, 1 - melt));
          heat(smooth(u, 2.1, 2.9));
          bubbles(t, u > 2.85);
        };
      },
    }),
    reaction({
      id: "alkyl",
      label: "Aliphatic amine",
      final: 3,
      atoms: {
        ...base,
        C: { text: "R", color: R, r: 0.44, at: [at(-2.25, up)] },
      },
      links: [...links, ["C", "Na", "1110"], ["C", "Ob", "0001", NEW]],
      steps: [
        {
          f: 0,
          title: "Same acid, different amine",
          text: "An aliphatic amine meets nitrous acid. The mixture is just as cold.",
        },
        {
          f: 1,
          title: "A diazonium ion appears",
          text: "It forms in the same way, but there is no ring to share the positive charge.",
          equation: "R–NH₂ + HNO₂ + HCl → R–N₂⁺Cl⁻ + 2H₂O",
        },
        {
          f: 3,
          title: "It breaks down at once",
          text: "Even in ice, N₂ leaves straight away and water gives an alcohol. Rapid bubbles are the sign.",
          equation: "R–N₂⁺Cl⁻ + H₂O → R–OH + N₂ + HCl",
        },
      ],
      labels: [
        ...labels.slice(0, 2),
        ["2 H₂O", at(3.35, 0.4), [1], ATOM.water],
        ["Alcohol", at(-1.7, -0.75), [2], ATOM.O],
        ["N₂ gas", at(0.35, 2.15), [2], ATOM.N],
      ],
      legend: [L.R, L.N, L.O, L.H, L.Cl, L.bond],
      takeaway:
        "Aliphatic 1° amines give nitrogen gas and an alcohol. The gas can be measured to estimate amino acids and proteins.",
      extra(kit) {
        icebath(kit);
        const bubbles = gas(kit, [0.4, 2.7, -0.7]);
        kit.label("Still ice cold", [0, 0.35, 1.8], { tone: "#3FA7E8" });
        return ({ t }, u) => bubbles(t, u > 2.85);
      },
    }),
  ],
});

export default function NitrousAcid() {
  return <Stage lab={lab} about={ABOUT["nitrous-acid"]} />;
}
