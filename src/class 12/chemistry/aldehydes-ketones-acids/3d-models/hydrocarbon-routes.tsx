"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  GOLD,
  L,
  METAL,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

export const lab = processLab({
  title: "Carbonyls from Alkenes and Alkynes",
  badge: "4.3, 4.4 · OZONE AND WATER",
  view: { position: [0.1, 3.1, 9], target: [0, 2.15, 0] },
  modes: [
    reaction({
      id: "ozonolysis",
      label: "Ozonolysis of propene",
      final: 3,
      atoms: {
        A: a(
          "CH₃",
          [at(-1.9, -1), at(-1.9, -1), at(-2.1, -0.75), at(-3, -0.7)],
          { r: 0.42 },
        ),
        C1: a(
          "CH",
          [at(-0.7, -0.5), at(-0.85, -0.35), at(-1.05, -0.15), at(-1.9, 0)],
          { r: 0.4 },
        ),
        C2: a(
          "CH₂",
          [at(0.7, -0.5), at(0.85, -0.35), at(1.05, -0.15), at(1.7, 0)],
          { r: 0.42 },
        ),
        Oa: a(
          "O",
          [at(-0.75, 1.3), at(-0.6, 0.85), at(-0.85, 1), at(-1.7, 1.25)],
          { r: 0.32 },
        ),
        Ob: a("O", [at(0, 1.65), at(0.6, 0.85), at(0.85, 1), at(1.9, 1.25)], {
          r: 0.32,
        }),
        Oc: a(
          "O",
          [at(0.75, 1.3), at(0, -1), at(0.05, -0.95), at(0.15, -0.85)],
          { r: 0.32, color: GOLD },
        ),
        Z: a("Zn", [0, 0, at(0.05, -1.8), at(-0.15, -1.55)], {
          color: METAL.Zn,
          r: 0.42,
        }),
      },
      links: [
        ["A", "C1", "1"],
        ["C1", "C2", "2000"],
        ["Oa", "Ob", "11.0"],
        ["Ob", "Oc", "2000"],
        ["C1", "Oa", "0112", NEW],
        ["C2", "Ob", "0112", NEW],
        ["C1", "Oc", "01.0"],
        ["C2", "Oc", "01.0"],
        ["Z", "Oc", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Propene meets ozone",
          text: "Ozone, O₃, is passed into the alkene. The C=C double bond is the target.",
          equation: "CH₃–CH=CH₂ + O₃",
        },
        {
          f: 1,
          title: "An ozonide ring forms",
          text: "The C=C bond has been cut. The two carbons are now held together only through oxygen atoms.",
        },
        {
          f: 2,
          title: "Zinc and water open the ring",
          text: "Zinc takes away the gold oxygen. This stops the aldehyde from being oxidised further.",
        },
        {
          f: 3,
          title: "Two carbonyl compounds",
          text: "Each carbon of the old double bond now has its own C=O.",
          equation: "CH₃CHO + HCHO",
        },
      ],
      legend: [
        L.C,
        L.O,
        [GOLD, "Oxygen taken by zinc"],
        [METAL.Zn, "Zinc"],
        L.bond,
      ],
      takeaway:
        "Cut the C=C and put =O on both ends. =CH₂ gives methanal, =CHR an aldehyde and =CR₂ a ketone.",
      labels: [
        ["Ethanal", at(-2.3, -1.45), [3], "#C0222E"],
        ["Methanal", at(1.8, -0.8), [3], "#2F6FE0"],
        ["Ozonide", at(2, 0.55), [1], GOLD],
      ],
    }),
    reaction({
      id: "propyne",
      label: "Water and propyne",
      final: 3,
      atoms: {
        A: a(
          "CH₃",
          [at(-2.2, -0.45), at(-1.6, -0.75), at(-1.6, -0.75), at(-1.6, -0.75)],
          { r: 0.42 },
        ),
        C1: a(
          "C",
          [at(-0.85, -0.45), at(-0.35, -0.2), at(-0.35, -0.2), at(-0.35, 0)],
          { r: 0.38 },
        ),
        C2: a(
          "C",
          [at(0.55, -0.45), at(0.95, -0.75), at(0.95, -0.75), at(0.9, -0.75)],
          { r: 0.38 },
        ),
        h: a(
          "H",
          [at(1.55, -0.45), at(1.85, -0.35), at(1.85, -0.4), at(1.8, -0.4)],
          { r: 0.21 },
        ),
        O: a(
          "O",
          [at(-0.1, 1.3), at(-0.35, 1.2), at(-0.35, 1.2), at(-0.35, 1.35)],
          { r: 0.36, color: "#1D9BD1" },
        ),
        w: a(
          "H",
          [at(0.55, 1.7), at(1.05, -1.7), at(1.05, -1.7), at(1.05, -1.7)],
          { r: 0.21 },
        ),
        v: a(
          "H",
          [at(-0.7, 1.75), at(0.35, 1.55), at(0.95, 0.75), at(1.1, 0.25, 0.4)],
          { r: 0.21, color: GOLD },
        ),
        Hg: a(
          "Hg²⁺",
          [at(2.6, 1.3), at(2.9, 1.4), at(2.9, 1.4), at(2.9, 1.4)],
          { color: "#8493A8", r: 0.46 },
        ),
      },
      links: [
        ["A", "C1", "1"],
        ["C1", "C2", "3221"],
        ["C2", "h", "1"],
        ["O", "w", "1000"],
        ["O", "v", "11.0"],
        ["C1", "O", "0112", NEW],
        ["C2", "w", "0111", NEW],
        ["C2", "v", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Propyne and water",
          text: "Dilute H₂SO₄ and HgSO₄ help water to add across the triple bond.",
          equation: "CH₃–C≡CH + H₂O",
        },
        {
          f: 1,
          title: "An enol forms first",
          text: "–OH joins the middle carbon and H joins the end carbon. A compound with –OH on C=C is called an enol.",
          equation: "CH₃–C(OH)=CH₂",
        },
        {
          f: 2,
          title: "The gold hydrogen moves",
          text: "The enol is not stable. Its O–H hydrogen shifts to the end carbon while the double bond shifts to oxygen.",
        },
        {
          f: 3,
          title: "Propanone",
          text: "This quick change is called keto–enol tautomerism.",
          equation: "CH₃–CO–CH₃",
        },
      ],
      legend: [
        L.C,
        ["#1D9BD1", "Oxygen of water"],
        L.H,
        [GOLD, "Hydrogen that shifts"],
        ["#8493A8", "Mercury(II) catalyst"],
        L.bond,
      ],
      takeaway:
        "Only ethyne gives an aldehyde, ethanal. All other alkynes give ketones.",
      labels: [
        ["Enol", at(-1.7, 1.3), [1], GOLD],
        ["Keto form", at(-1.75, 1.3), [3], NEW],
      ],
    }),
  ],
});

export default function HydrocarbonRoutes() {
  return <Stage lab={lab} about={ABOUT["hydrocarbon-routes"]} />;
}
