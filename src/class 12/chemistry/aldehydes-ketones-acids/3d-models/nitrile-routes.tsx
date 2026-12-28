"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  ATOM,
  GOLD,
  L,
  NEW,
  processLab,
  R,
  reaction,
} from "../../organic/3d-models/shapes";

const TIN = "#8493A8";
export const lab = processLab({
  title: "Aldehydes and Ketones from Nitriles",
  badge: "4.6, 4.9 · C≡N TO C=O",
  view: { position: [0.1, 3.1, 9], target: [0, 2.15, 0] },
  modes: [
    reaction({
      id: "stephen",
      label: "Stephen reaction",
      final: 3,
      atoms: {
        R: a(
          "R",
          [at(-2.3, -0.1), at(-2.2, -0.35), at(-2.2, -0.35), at(-2.6, -0.3)],
          { color: R, r: 0.46 },
        ),
        C: a(
          "C",
          [at(-0.9, -0.1), at(-0.85, 0.1), at(-0.85, 0.1), at(-1.3, 0.1)],
          { r: 0.4 },
        ),
        N: a(
          "N",
          [at(0.55, -0.1), at(0.45, 0.65), at(0.7, 0.8), at(2.2, 0.5)],
          { r: 0.38, charge: " +  " },
        ),
        h1: a(
          "H",
          [at(-0.3, 1.75), at(-0.85, -1), at(-0.85, -1), at(-1.3, -1.05)],
          { r: 0.22, color: GOLD },
        ),
        h2: a(
          "H",
          [at(0.4, 1.75), at(1.05, 0), at(1.4, 0.2), at(1.65, -0.05)],
          { r: 0.22, color: GOLD },
        ),
        h3: a(
          "H",
          [at(1.1, 1.75), at(0.75, 1.4), at(1.05, 1.6), at(1.8, 1.2)],
          { r: 0.22, color: GOLD },
        ),
        O: a("O", [0, at(2.9, -1.1), at(0.5, -0.8), at(-0.45, 1.05)], {
          r: 0.35,
          color: "#1D9BD1",
        }),
        w1: a("H", [0, at(2.4, -1.5), at(1.05, -1.3), at(2.95, 0.9)], {
          r: 0.2,
        }),
        w2: a("H", [0, at(3.4, -1.5), at(1.15, -0.55), at(2.75, -0.05)], {
          r: 0.2,
        }),
        T: a("SnCl₂", [at(2.6, 1.3), 0, 0, 0], { color: TIN, r: 0.48 }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "N", "32.0"],
        ["C", "h1", "0111", NEW],
        ["N", "h2", "0111", NEW],
        ["N", "h3", "0111", NEW],
        ["O", "w1", "0110"],
        ["O", "w2", "0110"],
        ["C", "O", "00.2", NEW],
        ["N", "w1", "0001", NEW],
        ["N", "w2", "0001", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "A nitrile and SnCl₂ with HCl",
          text: "Together they supply hydrogen, shown in gold. C≡N has a triple bond.",
          equation: "R–C≡N + SnCl₂/HCl",
        },
        {
          f: 1,
          title: "An iminium salt",
          text: "One hydrogen joins carbon and two join nitrogen. The triple bond becomes a double bond.",
          equation: "R–CH=NH·HCl",
        },
        {
          f: 2,
          title: "Add water",
          text: "The oxygen of water attacks carbon and nitrogen starts to leave.",
        },
        {
          f: 3,
          title: "An aldehyde",
          text: "C=O takes the place of C=N. Nitrogen leaves as the ammonium ion.",
          equation: "R–CHO + NH₄⁺",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.N,
        [GOLD, "Hydrogen from the reagent"],
        ["#1D9BD1", "Oxygen of water"],
        L.bond,
      ],
      takeaway: "Stephen reaction: RCN to RCHO with SnCl₂/HCl and then water.",
      labels: [
        ["Aldehyde", at(-2, 1.35), [3], NEW],
        ["NH₄⁺", at(2.3, 1.65), [3], ATOM.N],
      ],
    }),
    reaction({
      id: "dibal",
      label: "DIBAL-H and an ester",
      final: 2,
      atoms: {
        R: a("R", [at(-2.6, -0.35), at(-2.3, -0.35), at(-2.6, -0.35)], {
          color: R,
          r: 0.46,
        }),
        C: a("C", [at(-1.3, 0.1), at(-1, 0.1), at(-1.4, 0.1)], { r: 0.4 }),
        O: a("O", [at(-1.3, 1.4), at(-1, 1.4), at(-1.4, 1.4)], { r: 0.34 }),
        Q: a("O", [at(-0.05, -0.45), at(0.3, -0.35), at(1.3, 0.3)], {
          r: 0.34,
        }),
        S: a("R′", [at(1.2, -0.1), at(1.55, -0.1), at(2.45, -0.35)], {
          color: "#B4532A",
          r: 0.42,
        }),
        H: a("H", [at(1.4, 1.35), at(-0.85, -1), at(-0.75, -0.75)], {
          r: 0.24,
          color: GOLD,
          charge: "-  ",
        }),
        Al: a("Al", [at(2.4, 1.5), at(1.1, 1.4), at(1.75, 1.45)], {
          color: TIN,
          r: 0.48,
        }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "O", "212"],
        ["C", "Q", "110"],
        ["Q", "S", "1"],
        ["Al", "H", "100"],
        ["C", "H", "011", NEW],
        ["Al", "O", "010"],
        ["Al", "Q", "001"],
      ],
      steps: [
        {
          f: 0,
          title: "An ester and DIBAL-H",
          text: "DIBAL-H is an aluminium hydride with two bulky groups. It carries one hydride, H⁻, in gold.",
          equation: "R–COO–R′",
        },
        {
          f: 1,
          title: "Only one hydride is added",
          text: "The temperature is kept low, about 195 K. The bulky reagent holds the molecule at this stage.",
        },
        {
          f: 2,
          title: "Water sets the aldehyde free",
          text: "The –OR′ group leaves and C=O comes back.",
          equation: "R–CHO + R′OH",
        },
      ],
      legend: [
        L.R,
        L.C,
        L.O,
        [GOLD, "Hydride"],
        [TIN, "Aluminium of DIBAL-H"],
        L.bond,
      ],
      takeaway:
        "Low temperature is important. When warm, the reduction would go on to an alcohol. DIBAL-H also changes nitriles into aldehydes.",
      labels: [["Aldehyde", at(-2.6, 1.3), [2], NEW]],
    }),
    reaction({
      id: "grignard",
      label: "Ketone with R′MgX",
      final: 3,
      atoms: {
        R: a(
          "R",
          [at(-1.9, -0.6), at(-1.9, -0.7), at(-1.9, -0.7), at(-1.9, -0.7)],
          { color: R, r: 0.46 },
        ),
        C: a("C", [at(-0.6, -0.1), at(-0.6, 0), at(-0.6, 0), at(-0.6, 0)], {
          r: 0.4,
        }),
        N: a(
          "N",
          [at(0.55, 0.45), at(-0.6, 1.3), at(-0.4, 1.35), at(2.3, 0.75)],
          { r: 0.36 },
        ),
        P: a(
          "R′",
          [at(1.4, -1.2), at(0.7, -0.7), at(0.7, -0.7), at(0.7, -0.7)],
          { color: "#B4532A", r: 0.44 },
        ),
        M: a("MgX", [at(2.7, -1.2), at(0.6, 1.75), at(1.3, 1.65), 0], {
          color: "#4F8A7B",
          r: 0.48,
        }),
        O: a("O", [0, at(-3.2, 1.3), at(-1.4, 1.05), at(-0.6, 1.35)], {
          r: 0.36,
          color: "#1D9BD1",
        }),
        w1: a("H", [0, at(-3.55, 0.85), at(-1.85, 1.5), at(1.75, 0.25)], {
          r: 0.2,
        }),
        w2: a("H", [0, at(-2.75, 0.9), at(-1.75, 0.6), at(2.85, 0.25)], {
          r: 0.2,
        }),
        w3: a("H", [0, 0, 0, at(2.3, 1.4)], { r: 0.2 }),
      },
      links: [
        ["R", "C", "1"],
        ["C", "N", "32.0"],
        ["P", "M", "1000"],
        ["C", "P", "0111", NEW],
        ["N", "M", "0110"],
        ["O", "w1", "0110"],
        ["O", "w2", "0110"],
        ["C", "O", "00.2", NEW],
        ["N", "w1", "0001"],
        ["N", "w2", "0001"],
        ["N", "w3", "0001"],
      ],
      steps: [
        {
          f: 0,
          title: "A nitrile and a Grignard reagent",
          text: "R′ carries a partial negative charge, so it goes to the carbon of C≡N.",
          equation: "R–C≡N + R′MgX",
        },
        {
          f: 1,
          title: "An imine magnesium salt",
          text: "R′ bonds to carbon and MgX sits on nitrogen.",
          equation: "R–C(=NMgX)–R′",
        },
        {
          f: 2,
          title: "Add dilute acid",
          text: "Water attacks carbon and pushes nitrogen out.",
        },
        {
          f: 3,
          title: "A ketone",
          text: "C=O replaces C=N. Both R and R′ are on the carbonyl carbon.",
          equation: "R–CO–R′ + NH₃",
        },
      ],
      legend: [
        L.R,
        ["#B4532A", "R′ from the Grignard reagent"],
        L.C,
        L.N,
        ["#4F8A7B", "MgX"],
        ["#1D9BD1", "Oxygen of water"],
        L.bond,
      ],
      takeaway:
        "Ethanenitrile and C₆H₅MgBr give acetophenone. Propanenitrile and C₆H₅MgBr give propiophenone.",
      labels: [
        ["Ketone", at(-1.9, 1.2), [3], NEW],
        ["NH₃", at(2.3, -0.2), [3], ATOM.N],
      ],
    }),
  ],
});

export default function NitrileRoutes() {
  return <Stage lab={lab} about={ABOUT["nitrile-routes"]} />;
}
