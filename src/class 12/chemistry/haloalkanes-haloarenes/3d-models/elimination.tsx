"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  HEAT,
  hotplate,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

/** 2-Bromobutane: the base takes hydrogen from C-3 or from C-1. */
const saytzeff = (bulky: boolean) => {
  const base = bulky ? "t-BuO" : "OH";
  const from = bulky ? "C1" : "C3";
  return reaction({
    id: bulky ? "bulky" : "small",
    label: bulky ? "Bulky base" : "Small base",
    final: 2,
    atoms: {
      C1: a("CH₂", [at(-1.9, 0.3)], { r: 0.4 }),
      C2: a("CH", [at(-0.55, -0.1)], { r: 0.38 }),
      C3: a("CH", [at(0.8, 0.3)], { r: 0.38 }),
      C4: a("CH₃", [at(2.15, -0.1)], { r: 0.4 }),
      H1: a(
        "H",
        [
          at(-2.25, 1.25),
          at(-2.25, bulky ? 1.45 : 1.25),
          at(-2.25, bulky ? 1.95 : 1.25),
        ],
        { r: 0.21 },
      ),
      H3: a(
        "H",
        [
          at(0.8, 1.25),
          at(0.8, bulky ? 1.25 : 1.45),
          at(0.8, bulky ? 1.25 : 1.95),
        ],
        { r: 0.21 },
      ),
      X: a("Br", [at(-0.55, -1.4), at(-0.55, -1.6), at(1.2, -1.35)], {
        r: 0.4,
        charge: "  -",
      }),
      B: a(
        base,
        bulky
          ? [at(-3.2, 1.55), at(-3.1, 1.5), at(-3.1, 1.75)]
          : [at(2.4, 1.9), at(1.55, 1.75), at(1.55, 1.95)],
        {
          color: bulky ? "#B4532A" : ATOM.O,
          r: bulky ? 0.62 : 0.36,
          charge: "-- ",
        },
      ),
    },
    links: [
      ["C1", "C2", bulky ? "1.2" : "1"],
      ["C2", "C3", bulky ? "1" : "1.2"],
      ["C3", "C4", "1"],
      ["C1", "H1", bulky ? "1.0" : "1"],
      ["C3", "H3", bulky ? "1" : "1.0"],
      ["C2", "X", "1.0"],
      ["B", bulky ? "H1" : "H3", "0.1", NEW],
    ],
    glow: [[from, "110"]],
    steps: [
      {
        f: 0,
        title: bulky ? "A base too big to reach inside" : "A small base",
        text: bulky
          ? "Potassium tert-butoxide is a very large base. The inner hydrogens are hidden by the CH₃ groups, so it reaches for the hydrogen at the end."
          : "2-Bromobutane has β-hydrogens on both sides. A small base such as OH⁻ in hot alcohol can reach either one.",
        equation: bulky
          ? "2-Bromobutane + (CH₃)₃CO⁻K⁺"
          : "2-Bromobutane + alcoholic KOH",
      },
      {
        f: 1,
        title: "Hydrogen and bromine leave together",
        text: "The base pulls off hydrogen while bromide leaves from the next carbon. A double bond starts to form between them.",
      },
      {
        f: 2,
        title: bulky
          ? "But-1-ene is the main product"
          : "But-2-ene is the main product",
        text: bulky
          ? "The double bond is at the end of the chain. The less substituted alkene wins because of the bulky base."
          : "The double bond has more alkyl groups around it, which makes it more stable. This is Saytzeff’s rule.",
        equation: bulky ? "CH₂=CH–CH₂–CH₃" : "CH₃–CH=CH–CH₃",
      },
    ],
    labels: [
      [
        "β-Hydrogen taken",
        [bulky ? "H1" : "H3", bulky ? 0.95 : -1, 0.15],
        [0],
        "#E9A20B",
      ],
      ["Double bond", at(bulky ? -1.45 : 0.1, -0.75), [2], NEW],
    ],
    legend: [
      L.C,
      L.H,
      L.Br,
      [bulky ? "#B4532A" : ATOM.O, "Base"],
      ["#E9A20B", "Bond breaking or forming"],
    ],
    takeaway: bulky
      ? "Bulky base: the less substituted alkene is the major product."
      : "Saytzeff’s rule: the alkene with more alkyl groups on the double bond is the major product.",
    extra(kit) {
      const heat = hotplate(kit, 0, 1.2);
      kit.label("Heat", [1.7, 0.25, 0.6], { tone: HEAT });
      return () => heat(0.8);
    },
  });
};

export const lab = processLab({
  title: "Elimination Makes Alkenes",
  badge: "7.1–7.3 · E2 AND E1",
  view: { position: [0.2, 3.2, 9.4], target: [0, 2.15, 0] },
  readouts: (_, mode) => [
    ["Rate law", mode === "e1" ? "k[RX]" : "k[RX][base]"],
    [
      "Main product",
      {
        e2: "Ethene",
        small: "But-2-ene",
        bulky: "But-1-ene",
        e1: "2-Methylpropene",
      }[mode] ?? "",
    ],
  ],
  modes: [
    reaction({
      id: "e2",
      label: "E2, one step",
      final: 2,
      atoms: {
        Ca: a("C", [at(0.75, -0.15), at(0.7, -0.05), at(0.68, 0)], { r: 0.38 }),
        Cb: a("C", [at(-0.75, 0.15), at(-0.7, 0.05), at(-0.68, 0)], {
          r: 0.38,
        }),
        H: a("H", [at(-0.75, 1.25), at(-1, 1.5), at(-1.75, 1.7)], { r: 0.22 }),
        X: a("Br", [at(0.75, -1.5), at(0.95, -1.65), at(2.6, -1.1)], {
          r: 0.42,
          charge: "  -",
        }),
        B: a("OH", [at(-2.9, 2), at(-2, 1.8), at(-2.4, 1.7)], {
          color: ATOM.O,
          r: 0.36,
          charge: "-- ",
        }),
        a1: a("H", [at(1.5, 0.25, 0.65), at(1.45, 0.3, 0.62), at(1.35, 0.85)], {
          r: 0.2,
        }),
        a2: a(
          "H",
          [at(1.5, 0.25, -0.65), at(1.45, 0.05, -0.62), at(1.35, -0.85)],
          { r: 0.2 },
        ),
        b1: a(
          "H",
          [at(-1.5, -0.25, 0.65), at(-1.45, 0.1, 0.62), at(-1.35, 0.85)],
          { r: 0.2 },
        ),
        b2: a(
          "H",
          [at(-1.5, -0.25, -0.65), at(-1.45, -0.3, -0.62), at(-1.35, -0.85)],
          { r: 0.2 },
        ),
      },
      links: [
        ["Ca", "Cb", "112"],
        ["Cb", "H", "1.0"],
        ["Ca", "X", "1.0"],
        ["B", "H", "0.1", NEW],
        ["Ca", "a1", "1"],
        ["Ca", "a2", "1"],
        ["Cb", "b1", "1"],
        ["Cb", "b2", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "H and Br on opposite sides",
          text: "In bromoethane the β-hydrogen points up while bromine points down. This anti arrangement suits E2 best.",
          equation: "CH₃–CH₂–Br + OH⁻",
        },
        {
          f: 1,
          title: "Three changes at once",
          text: "The base takes hydrogen, the electrons of that C–H bond slide between the carbons, and bromide leaves.",
        },
        {
          f: 2,
          title: "A flat alkene",
          text: "The two carbons now share a double bond and all six atoms lie in one plane. Water and bromide are left over.",
          equation: "CH₂=CH₂ + H₂O + Br⁻",
        },
      ],
      labels: [
        ["α-Carbon", ["Ca", 0.75, -0.45], [0]],
        ["β-Carbon", ["Cb", -0.85, 0.3], [0]],
        ["β-Hydrogen", ["H", 0.85, 0.15], [0], "#E9A20B"],
      ],
      legend: [
        L.C,
        L.H,
        L.Br,
        L.O,
        ["#E9A20B", "Bond breaking or forming"],
        L.bond,
      ],
      takeaway:
        "Hot alcoholic KOH favours elimination. Aqueous KOH favours substitution.",
    }),
    saytzeff(false),
    saytzeff(true),
    reaction({
      id: "e1",
      label: "E1, two steps",
      final: 2,
      atoms: {
        C: a("C", [at(-0.1, 0)], { r: 0.38, charge: " + " }),
        A: a("CH₃", [at(-0.35, 1.3), at(-0.1, 1.35)], { color: R, r: 0.42 }),
        D: a("CH₃", [at(-1.35, -0.6), at(-1.3, -0.65)], { color: R, r: 0.42 }),
        E: a("CH₂", [at(0.85, -0.85), at(1.05, -0.65)], { r: 0.4 }),
        H: a("H", [at(1.75, -1.05), at(1.9, -0.3), at(2.45, 0.35)], {
          r: 0.21,
        }),
        X: a("Br", [at(1.15, 0.6), at(2.3, 1.7), at(-2.9, 1.5)], {
          r: 0.42,
          charge: " --",
        }),
        W: a("H₂O", [at(3.4, 0.9), at(3.1, 0.65), at(3, 0.7)], {
          r: 0.4,
          charge: "  +",
        }),
      },
      links: [
        ["C", "A", "1"],
        ["C", "D", "1"],
        ["C", "E", "112"],
        ["C", "X", "100"],
        ["E", "H", "110"],
        ["W", "H", "001", NEW],
      ],
      glow: [["C", "010"]],
      steps: [
        {
          f: 0,
          title: "A 3° halide with a weak base",
          text: "tert-Butyl bromide is warmed in aqueous ethanol. Water is too weak a base to pull off hydrogen by itself.",
          equation: "(CH₃)₃C–Br",
        },
        {
          f: 1,
          title: "Step 1 · slow",
          text: "Bromide leaves first and a 3° carbocation is formed, just as in SN1.",
          equation: "(CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻",
        },
        {
          f: 2,
          title: "Step 2 · fast",
          text: "Water takes H⁺ from a neighbouring carbon. Its electrons close the gap and make a double bond.",
          equation: "(CH₃)₂C=CH₂ + H₃O⁺",
        },
      ],
      labels: [["H₃O⁺", ["W", 0.15, 0.66], [2], ATOM.water]],
      legend: [L.C, L.R, L.H, L.Br, L.water, ["#C0222E", "Positive charge"]],
      takeaway: "E1 and SN1 share the same slow step. Heat favours E1.",
      extra(kit) {
        const heat = hotplate(kit, 0, 1.2);
        kit.label("Heat", [1.7, 0.25, 0.6], { tone: HEAT });
        return () => heat(0.7);
      },
    }),
  ],
});

export default function Elimination() {
  return <Stage lab={lab} about={ABOUT["elimination"]} />;
}
