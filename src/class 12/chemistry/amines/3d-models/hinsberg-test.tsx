"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import * as THREE from "three";
import { smooth, type Kit } from "../../electrochemistry/3d-models/kit";
import {
  hexagon,
  reaction,
  processLab,
  type Atom,
} from "../../electrochemistry/3d-models/reaction";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { ATOM, at, L, NEW, R } from "./bits";

const S = at(0.15, 0);
const ring = { at: at(1.95, 0), size: 0.7 };
const corner = hexagon(ring.at, ring.size);
const path = (dx: number, dy: number, stay = false): V3[] =>
  (stay ? [-2, -1.6, -2] : [-2, -1.1, -1.1]).map((x) => at(x + dx, dy));

const reagent: Record<"S" | "Oa" | "Ob" | "P", Atom> = {
  S: { text: "S", r: 0.38, at: [S] },
  Oa: { text: "O", at: [at(0.15, 1.2)] },
  Ob: { text: "O", at: [at(0.45, -1.15, 0.4)] },
  P: { text: "", r: 0.15, at: [corner(3)] },
};
const core = [
  ["S", "Oa", "2"],
  ["S", "Ob", "2"],
  ["S", "P", "1"],
] as ["S", "Oa", string][];

/** Tube that shows what the student sees after adding KOH. */
const tube = (kind: "clear" | "solid" | "oil") => (kit: Kit) => {
  const X = 3.95;
  const glass = kit.beaker([X, 0.35, 0], 0.5, 2.7, "#BFE0F7", 1.65);
  kit.box([1.5, 0.18, 1.1], kit.material("#94A3B8"), [X, 0.22, 0]);
  const lumps = Array.from({ length: 7 }, (_, i) =>
    kit.box([0.24, 0.17, 0.24], kit.material("#F1F5F9", { roughness: 0.7 }), [
      X + Math.cos(i * 0.9) * 0.27,
      0.52 + (i % 3) * 0.16,
      Math.sin(i * 0.9) * 0.27,
    ]),
  );
  const oil = kit.cylinder(
    0.44,
    0.36,
    kit.material("#E8B64A", { opacity: 0.65 }),
    [X, 2.2, 0],
  );
  kit.label(
    {
      clear: "Clear solution",
      solid: "Solid stays",
      oil: "Amine stays separate",
    }[kind],
    [X, 3.4, 0],
    { steps: [2], tone: kind === "clear" ? NEW : "#64748B" },
  );
  kit.label("Add KOH", [X, 3.4, 0], { steps: [1] });
  const cloudy = new THREE.Color("#E3EAF2");
  const clear = new THREE.Color("#BFE0F7");
  return (_: unknown, u: number) => {
    const formed = kind === "oil" ? 0 : smooth(u, 0.4, 0.95);
    const dissolved = kind === "clear" ? smooth(u, 1.2, 1.9) : 0;
    lumps.forEach((lump, i) => {
      grow(lump, formed * (1 - dissolved));
      lump.rotation.y = i;
    });
    glass.liquid.setColor(
      clear.clone().lerp(cloudy, formed * (1 - dissolved)),
      0.32,
    );
    oil.visible = kind === "oil";
  };
};
const seen: [string, string][] = [L.R, L.N, L.S, L.O, L.Cl, L.ring];

export const lab = processLab({
  title: "Hinsberg Test",
  badge: "8.3 · TELLING 1°, 2° AND 3° APART",
  view: { position: [0.4, 3.2, 9.6], target: [0.45, 2, 0] },
  readouts: (_, mode) => [
    [
      "N–H left after the reaction",
      { primary: "One", secondary: "None", tertiary: "Does not react" }[mode] ??
        "",
    ],
    [
      "In alkali",
      {
        primary: "Dissolves",
        secondary: "Insoluble",
        tertiary: "Amine is unchanged",
      }[mode] ?? "",
    ],
  ],
  modes: [
    reaction({
      id: "primary",
      label: "1° amine",
      final: 2,
      rings: [ring],
      atoms: {
        ...reagent,
        Et: { text: "C₂H₅", color: R, r: 0.44, at: path(-1.25, 0) },
        N: { text: "N", r: 0.36, charge: "  -", at: path(0, 0) },
        Ha: { text: "H", at: [...path(0, 0.95).slice(0, 2), at(-2.35, 1.5)] },
        Hb: { text: "H", at: [path(0, -0.95)[0], at(-3.1, -1.5)] },
        Cl: { text: "Cl", r: 0.36, at: [at(-0.45, -1.05), at(-2.45, -1.5)] },
        K: { text: "K", charge: "+", at: [0, at(-1.45, 2.2), at(-0.95, 1.05)] },
        B: {
          text: "OH",
          color: ATOM.O,
          r: 0.33,
          charge: " - ",
          at: [0, at(-2.35, 2.2), at(-1.95, 1.7)],
        },
      },
      links: [
        ...core,
        ["Et", "N", "1"],
        ["N", "Ha", "110"],
        ["N", "Hb", "100"],
        ["S", "Cl", "100"],
        ["N", "S", "011", NEW],
        ["Hb", "Cl", "011"],
        ["B", "Ha", "001"],
      ],
      pairs: [["N", [1, 0], "100"]],
      steps: [
        {
          f: 0,
          title: "Hinsberg's reagent",
          text: "Benzenesulphonyl chloride reacts at sulphur. The 1° amine has two N–H hydrogens.",
          equation: "C₂H₅NH₂ + C₆H₅SO₂Cl",
        },
        {
          f: 1,
          title: "A sulphonamide forms",
          text: "Nitrogen joins sulphur and HCl leaves. One N–H hydrogen is still there.",
          equation: "C₂H₅–NH–SO₂–C₆H₅ + HCl",
        },
        {
          f: 2,
          title: "It dissolves in alkali",
          text: "The –SO₂– group makes the last N–H acidic. KOH removes this hydrogen and a soluble salt forms.",
        },
      ],
      labels: [
        ["Acidic N–H", ["Ha", -0.95, 0.15], [1], ATOM.N],
        ["Water", ["B", -0.2, 0.62], [2], ATOM.water],
      ],
      legend: seen,
      takeaway: "1° amine: product dissolves in alkali.",
      extra: tube("clear"),
    }),
    reaction({
      id: "secondary",
      label: "2° amine",
      final: 2,
      rings: [ring],
      atoms: {
        ...reagent,
        Et: { text: "C₂H₅", color: R, r: 0.44, at: path(-1.25, 0) },
        Eu: { text: "C₂H₅", color: R, r: 0.44, at: path(0, 1.25) },
        N: { text: "N", r: 0.36, at: path(0, 0) },
        Hb: { text: "H", at: [path(0, -0.95)[0], at(-3.1, -1.5)] },
        Cl: { text: "Cl", r: 0.36, at: [at(-0.45, -1.05), at(-2.45, -1.5)] },
        K: { text: "K", charge: "+", at: [0, at(-3.4, 1.7), at(-3.2, 1.5)] },
        B: {
          text: "OH",
          color: ATOM.O,
          r: 0.33,
          charge: "-",
          at: [0, at(-2.6, 1.7), at(-2.4, 1.5)],
        },
      },
      links: [
        ...core,
        ["Et", "N", "1"],
        ["Eu", "N", "1"],
        ["N", "Hb", "100"],
        ["S", "Cl", "100"],
        ["N", "S", "011", NEW],
        ["Hb", "Cl", "011"],
      ],
      pairs: [["N", [1, 0], "100"]],
      steps: [
        {
          f: 0,
          title: "One N–H to lose",
          text: "The 2° amine has two ethyl groups and a single hydrogen on nitrogen.",
          equation: "(C₂H₅)₂NH + C₆H₅SO₂Cl",
        },
        {
          f: 1,
          title: "The only hydrogen is used up",
          text: "Nitrogen joins sulphur and HCl leaves. No N–H bond remains.",
          equation: "(C₂H₅)₂N–SO₂–C₆H₅ + HCl",
        },
        {
          f: 2,
          title: "KOH finds nothing to remove",
          text: "The product is not acidic, so it cannot form a salt. The solid stays in the tube.",
        },
      ],
      labels: [["No N–H left", at(-1.1, -0.72), [2], "#64748B"]],
      legend: seen,
      takeaway: "2° amine: product is insoluble in alkali.",
      extra: tube("solid"),
    }),
    reaction({
      id: "tertiary",
      label: "3° amine",
      final: 2,
      rings: [ring],
      atoms: {
        ...reagent,
        Et: { text: "C₂H₅", color: R, r: 0.44, at: path(-1.25, 0, true) },
        Eu: { text: "C₂H₅", color: R, r: 0.44, at: path(0, 1.25, true) },
        Ev: { text: "C₂H₅", color: R, r: 0.44, at: path(0, -1.25, true) },
        N: { text: "N", r: 0.36, at: path(0, 0, true) },
        Cl: { text: "Cl", r: 0.36, at: [at(-0.45, -1.05)] },
      },
      links: [
        ...core,
        ["Et", "N", "1"],
        ["Eu", "N", "1"],
        ["Ev", "N", "1"],
        ["S", "Cl", "1"],
      ],
      pairs: [["N", [1, 0], "1"]],
      steps: [
        {
          f: 0,
          title: "No hydrogen on nitrogen",
          text: "Triethylamine has three ethyl groups and no N–H bond.",
        },
        {
          f: 1,
          title: "No sulphonamide",
          text: "Nitrogen has no hydrogen to lose, so a stable sulphonamide cannot form.",
        },
        {
          f: 2,
          title: "The amine is unchanged",
          text: "It does not dissolve in alkali. It will dissolve if dilute acid is added, because it is still a base.",
        },
      ],
      labels: [["No N–H", ["N", 0.6, 0.55], [0, 1, 2], "#64748B"]],
      legend: [...seen, ["#E8B64A", "Unreacted amine"]],
      takeaway: "3° amine: no reaction with Hinsberg's reagent.",
      extra: tube("oil"),
    }),
  ],
});

export default function HinsbergTest() {
  return <Stage lab={lab} about={ABOUT["hinsberg-test"]} />;
}
