"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  a,
  at,
  DOT,
  HUE,
  L,
  mixColor,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Adding HBr and Br₂ to Alkenes",
  badge: "3.5–3.6 · ADDITION",
  view: { position: [0.1, 3, 8.6], target: [0, 2.1, 0] },
  readouts: ({ go }, mode) => [
    [
      "Main product",
      {
        markovnikov: "2-Bromopropane",
        peroxide: "1-Bromopropane",
        bromine: "1,2-Dibromoethane",
      }[mode] ?? "",
    ],
    ...(mode === "bromine"
      ? ([["Colour", go > 70 ? "Colourless" : "Reddish brown"]] as [
          string,
          string,
        ][])
      : []),
  ],
  modes: [
    reaction({
      id: "markovnikov",
      label: "HBr",
      final: 2,
      atoms: {
        M: a("CH₃", [at(-2.3, 0.45)], { r: 0.42 }),
        C2: a("CH", [at(-0.9, 0)], { r: 0.4, charge: " + " }),
        C1: a("CH₂", [at(0.5, 0.45)], { r: 0.42 }),
        H: a("H", [at(1.5, 1.6), at(1.2, 1.35)], { r: 0.21 }),
        X: a("Br", [at(2.4, 1.6), at(1.2, -1.2), at(-0.9, -1.35)], {
          r: 0.4,
          charge: " - ",
        }),
      },
      links: [
        ["M", "C2", "1"],
        ["C2", "C1", "211"],
        ["H", "X", "100"],
        ["C1", "H", "011", NEW],
        ["C2", "X", "001", NEW],
      ],
      glow: [["C2", "010"]],
      steps: [
        {
          f: 0,
          title: "Propene meets HBr",
          text: "The electrons of the C=C bond reach out for the hydrogen of HBr.",
          equation: "CH₃–CH=CH₂ + HBr",
        },
        {
          f: 1,
          title: "Hydrogen goes to the end carbon",
          text: "This leaves the positive charge on the middle carbon. A 2° carbocation is more stable than a 1° one.",
          equation: "CH₃–CH⁺–CH₃",
        },
        {
          f: 2,
          title: "Bromide joins the middle",
          text: "Br⁻ bonds to the positive carbon. The halogen ends on the carbon that had fewer hydrogens.",
          equation: "CH₃–CHBr–CH₃",
        },
      ],
      labels: [["2° carbocation", ["C2", 0, 0.75], [1], "#C0222E"]],
      legend: [L.C, L.H, L.Br, ["#C0222E", "Positive charge"], L.bond],
      takeaway:
        "Markovnikov’s rule: the halogen joins the carbon with fewer hydrogens because the more stable carbocation forms.",
    }),
    reaction({
      id: "peroxide",
      label: "HBr with peroxide",
      final: 2,
      atoms: {
        M: a("CH₃", [at(-2.3, 0.45)], { r: 0.42 }),
        C2: a("CH", [at(-0.9, 0)], { r: 0.4 }),
        C1: a("CH₂", [at(0.5, 0.45)], { r: 0.42 }),
        X: a("Br", [at(1.9, 1.5), at(1.55, -0.45)], { r: 0.4 }),
        ea: a("", [at(1.35, 1.75), 0], { color: DOT, r: 0.1 }),
        eb: a("", [0, at(-0.9, -0.58), 0], { color: DOT, r: 0.1 }),
        H: a("H", [0, at(-0.7, -1.55), at(-0.9, -0.98)], { r: 0.21 }),
        Z: a("Br", [0, at(0.2, -1.55), at(1.2, -1.55)], { r: 0.4 }),
        ec: a("", [0, 0, at(1.8, -1.55)], { color: DOT, r: 0.1 }),
      },
      links: [
        ["M", "C2", "1"],
        ["C2", "C1", "211"],
        ["C1", "X", "011", NEW],
        ["H", "Z", "110"],
        ["C2", "H", "001", NEW],
      ],
      glow: [["C2", "010"]],
      steps: [
        {
          f: 0,
          title: "Peroxide makes Br•",
          text: "With a peroxide present, HBr gives a bromine radical. Now bromine attacks first, not hydrogen.",
          equation: "CH₃–CH=CH₂ + Br•",
        },
        {
          f: 1,
          title: "Bromine takes the end carbon",
          text: "This puts the unpaired electron on the middle carbon, giving the more stable 2° radical.",
        },
        {
          f: 2,
          title: "Hydrogen joins the middle",
          text: "The radical takes hydrogen from another HBr and frees a new Br•. The order is the reverse of before.",
          equation: "CH₃–CH₂–CH₂Br",
        },
      ],
      labels: [["2° radical", ["C2", 0, 0.75], [1], DOT]],
      legend: [L.C, L.H, L.Br, [DOT, "Unpaired electron"], L.bond],
      takeaway: "The peroxide effect works with HBr only, not with HCl or HI.",
    }),
    reaction({
      id: "bromine",
      label: "Bromine test",
      final: 1,
      atoms: {
        C1: a("CH₂", [at(-2.2, -0.1)], { r: 0.42 }),
        C2: a("CH₂", [at(-0.8, -0.1)], { r: 0.42 }),
        X: a("Br", [at(-1.95, 1.55), at(-2.6, 1.05)], { r: 0.4 }),
        Z: a("Br", [at(-1.1, 1.55), at(-0.4, -1.25)], { r: 0.4 }),
      },
      links: [
        ["C1", "C2", "21"],
        ["X", "Z", "10"],
        ["C1", "X", "01", NEW],
        ["C2", "Z", "01", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Brown bromine solution",
          text: "Bromine in CCl₄ is reddish brown. An alkene is added.",
          equation: "CH₂=CH₂ + Br₂",
        },
        {
          f: 1,
          title: "The colour disappears",
          text: "Both bromine atoms add across the double bond and the free bromine is used up. A vic-dibromide is formed.",
          equation: "CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br",
        },
      ],
      legend: [L.C, L.Br, L.bond],
      takeaway:
        "Loss of the brown colour shows a C=C or C≡C bond. An alkyne can take two Br₂ molecules.",
      extra(kit) {
        const { liquid } = kit.beaker([2.1, 0, 0], 1.15, 2.2, "#A8471F", 1.6);
        kit.label("Reddish brown", [2.1, 2.5, 0], { steps: [0], tone: HUE.Br });
        kit.label("Colourless", [2.1, 2.5, 0], { steps: [1] });
        return (_, u) => {
          const part = smooth(u, 0.4, 1);
          liquid.setColor(
            mixColor("#B4531F", "#E4EEF6", part),
            0.6 - 0.34 * part,
          );
        };
      },
    }),
  ],
});

export default function AlkeneAddition() {
  return <Stage lab={lab} about={ABOUT["alkene-addition"]} />;
}
