"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../organic/3d-models/stage";
import {
  a,
  at,
  HUE,
  L,
  NEW,
  processLab,
  R,
  reaction,
  stand,
} from "../../organic/3d-models/shapes";

const PH = "#6B5B95";
const PD = "#8FA3B8";
const SULPHATE = "#E0B35A";
const top = -0.98;

export const lab = processLab({
  title: "Rosenmund Reduction and Ketones from RCOCl",
  badge: "4.5, 4.9 · STARTING FROM AN ACID CHLORIDE",
  view: { position: [0.1, 3.2, 9.8], target: [0, 2.2, 0] },
  modes: [
    reaction({
      id: "reduction",
      label: "Rosenmund reduction",
      final: 3,
      atoms: {
        P: a(
          "C₆H₅",
          [at(-2.3, 0.7), at(-2.1, 0.35), at(-2.1, 0.35), at(-2.1, 0.75)],
          { color: PH, r: 0.5 },
        ),
        C: a(
          "C",
          [at(-0.95, 0.75), at(-0.75, 0.2), at(-0.75, 0.2), at(-0.75, 0.75)],
          { r: 0.38 },
        ),
        O: a(
          "O",
          [at(-0.55, 1.8), at(-0.4, 1.35), at(-0.4, 1.35), at(-0.4, 1.85)],
          { r: 0.34 },
        ),
        X: a(
          "Cl",
          [at(0.2, 0.2), at(0.2, -0.45), at(0.75, -0.3), at(2.5, 0.95)],
          { r: 0.4 },
        ),
        Ha: a(
          "H",
          [
            at(1.9, 1.35),
            at(1.5, top + 0.2),
            at(-0.65, top + 0.35),
            at(0, 0.15),
          ],
          { r: 0.22 },
        ),
        Hb: a(
          "H",
          [
            at(2.5, 1.35),
            at(2.4, top + 0.2),
            at(1.3, top + 0.4),
            at(1.75, 0.95),
          ],
          { r: 0.22 },
        ),
      },
      links: [
        ["P", "C", "1"],
        ["C", "O", "2"],
        ["C", "X", "11.0"],
        ["Ha", "Hb", "1000"],
        ["C", "Ha", "00.1", NEW],
        ["X", "Hb", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Benzoyl chloride and hydrogen",
          text: "The catalyst below is palladium on barium sulphate.",
          equation: "C₆H₅COCl + H₂",
        },
        {
          f: 1,
          title: "Hydrogen splits on palladium",
          text: "The metal breaks H₂ into single atoms and holds them on its surface.",
        },
        {
          f: 2,
          title: "Chlorine is replaced",
          text: "One hydrogen atom moves to carbon while chlorine lets go and picks up the other.",
        },
        {
          f: 3,
          title: "Benzaldehyde",
          text: "The aldehyde leaves the surface with HCl gas.",
          equation: "C₆H₅COCl + H₂ → C₆H₅CHO + HCl",
        },
      ],
      legend: [
        [PH, "Benzene ring, C₆H₅"],
        L.C,
        L.O,
        L.Cl,
        L.H,
        [PD, "Palladium"],
        [SULPHATE, "BaSO₄"],
        L.bond,
      ],
      takeaway: "Rosenmund reduction: RCOCl to RCHO with H₂ and Pd on BaSO₄.",
      labels: [
        ["Benzaldehyde", at(-1.5, -0.2), [3], NEW],
        ["HCl", at(2.15, 0.35), [3], HUE.Cl],
      ],
      extra(kit) {
        for (let i = 0; i < 9; i++) {
          const x = (i - 4) * 0.76;
          kit
            .ion(i % 3 === 1 ? "" : "Pd", i % 3 === 1 ? SULPHATE : PD, 0.4)
            .position.set(x, 0.72, 0.1);
        }
        kit.box([7, 0.36, 1.3], kit.material(SULPHATE), [0, 0.22, 0]);
        kit.label("Pd on BaSO₄", [0, 0.2, 0.95], { tone: SULPHATE });
        return () => undefined;
      },
    }),
    reaction({
      id: "poison",
      label: "Why BaSO₄?",
      final: 2,
      atoms: {
        P: a("C₆H₅", [at(-3.1, 0.35)], { color: PH, r: 0.44 }),
        C: a("C", [at(-1.95, 0.3)], { r: 0.35 }),
        O: a("O", [at(-1.6, 1.4), at(-1.6, 1.35), at(-1.45, 1.35)], {
          r: 0.32,
        }),
        h: a("H", [at(-1.2, -0.25)], { r: 0.2 }),
        Ha: a("H", [at(-2.3, 1.75), at(-2.15, top + 0.25), at(-2.05, -0.65)], {
          r: 0.2,
        }),
        Hb: a("H", [at(-2.8, 1.75), at(-1.1, top + 0.25), at(-0.8, 1.6)], {
          r: 0.2,
        }),
        S: a("C₆H₅", [at(0.95, 0.35)], { color: PH, r: 0.44 }),
        D: a("C", [at(2.1, 0.3)], { r: 0.35 }),
        Q: a("O", [at(2.45, 1.4)], { r: 0.32 }),
        g: a("H", [at(2.85, -0.25)], { r: 0.2 }),
      },
      links: [
        ["P", "C", "1"],
        ["C", "O", "2.1"],
        ["C", "h", "1"],
        ["Ha", "Hb", "100"],
        ["C", "Ha", "0.1", NEW],
        ["O", "Hb", "0.1", NEW],
        ["S", "D", "1"],
        ["D", "Q", "2"],
        ["D", "g", "1"],
      ],
      steps: [
        {
          f: 0,
          title: "The aldehyde has formed on two catalysts",
          text: "On the left is pure palladium. On the right palladium is partly covered by BaSO₄.",
        },
        {
          f: 1,
          title: "Pure palladium keeps working",
          text: "It splits more hydrogen and attacks the C=O of the aldehyde.",
        },
        {
          f: 2,
          title: "Too far on the left, just right on the right",
          text: "Pure Pd turns the aldehyde into an alcohol. BaSO₄ makes the catalyst weaker, so the reaction stops at the aldehyde.",
          equation: "Left: C₆H₅CH₂OH, right: C₆H₅CHO",
        },
      ],
      legend: [
        [PH, "C₆H₅"],
        L.C,
        L.O,
        L.H,
        [PD, "Palladium"],
        [SULPHATE, "BaSO₄"],
      ],
      takeaway:
        "BaSO₄ is a catalyst poison used on purpose. It protects the aldehyde.",
      labels: [
        ["Alcohol: not wanted", at(-2.2, 2.0), [2], "#C0222E"],
        ["Aldehyde: protected", at(2, 2.0), [2], NEW],
      ],
      extra(kit) {
        for (const side of [-1, 1])
          for (let i = 0; i < 5; i++) {
            const covered = side > 0 && i % 2 === 0;
            kit
              .ion(covered ? "" : "Pd", covered ? SULPHATE : PD, 0.38)
              .position.set(side * 2 + (i - 2) * 0.72, 0.62, 0.1);
          }
        stand(kit, -2, "Pure Pd", undefined, 1.75);
        stand(kit, 2, "Pd with BaSO₄", true, 1.75);
        return () => undefined;
      },
    }),
    reaction({
      id: "cadmium",
      label: "Ketones with R′₂Cd",
      final: 2,
      atoms: {
        A: a("R", [at(-3.3, -0.4)], { color: R, r: 0.42 }),
        C: a("C", [at(-2.2, 0.2)], { r: 0.37 }),
        O: a("O", [at(-2.2, 1.4)], { r: 0.33 }),
        X: a("Cl", [at(-1.35, -0.75), at(-1.2, -1.3), at(-0.85, -1.2)], {
          r: 0.38,
        }),
        Cd: a("Cd", [at(0, 0.35), at(0, -0.1), at(0, -1.2)], {
          color: "#5B8A9A",
          r: 0.46,
        }),
        P: a("R′", [at(-0.95, 1.05), at(-1.1, 0.35), at(-1.15, -0.35)], {
          color: "#B4532A",
          r: 0.4,
        }),
        Q: a("R′", [at(0.95, 1.05), at(1.1, 0.35), at(1.15, -0.35)], {
          color: "#B4532A",
          r: 0.4,
        }),
        B: a("R", [at(3.3, -0.4)], { color: R, r: 0.42 }),
        D: a("C", [at(2.2, 0.2)], { r: 0.37 }),
        S: a("O", [at(2.2, 1.4)], { r: 0.33 }),
        Y: a("Cl", [at(1.35, -0.75), at(1.2, -1.3), at(0.85, -1.2)], {
          r: 0.38,
        }),
      },
      links: [
        ["A", "C", "1"],
        ["C", "O", "2"],
        ["C", "X", "1.0"],
        ["Cd", "P", "1.0"],
        ["Cd", "Q", "1.0"],
        ["C", "P", "0.1", NEW],
        ["B", "D", "1"],
        ["D", "S", "2"],
        ["D", "Y", "1.0"],
        ["D", "Q", "0.1", NEW],
        ["Cd", "X", "0.1"],
        ["Cd", "Y", "0.1"],
      ],
      steps: [
        {
          f: 0,
          title: "Two acid chlorides, one R′₂Cd",
          text: "A dialkylcadmium molecule carries two alkyl groups, shown in brown.",
          equation: "2RCOCl + R′₂Cd",
        },
        {
          f: 1,
          title: "They exchange partners",
          text: "Each alkyl group moves to a carbonyl carbon. Each chlorine moves to cadmium.",
        },
        {
          f: 2,
          title: "Two ketones",
          text: "R and R′ are now on the same C=O. Cadmium leaves as CdCl₂.",
          equation: "2RCOCl + R′₂Cd → 2RCOR′ + CdCl₂",
        },
      ],
      legend: [
        L.R,
        ["#B4532A", "Alkyl group R′ from cadmium"],
        L.C,
        L.O,
        L.Cl,
        ["#5B8A9A", "Cadmium"],
        L.bond,
      ],
      takeaway:
        "Cadmium reagents stop at the ketone. A Grignard reagent would react again and give a tertiary alcohol.",
      labels: [["CdCl₂", at(0, -1.85), [2], "#5B8A9A"]],
    }),
  ],
});

export default function RosenmundReduction() {
  return <Stage lab={lab} about={ABOUT["rosenmund-reduction"]} />;
}
