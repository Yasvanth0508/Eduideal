"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { noise, smooth } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { shade } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  hotplate,
  HUE,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const ORANGE = "#E8641B";
const RED = "#B3261E";
const YELLOW = "#E8B90C";
const BLUE = "#1F3FD0";

export const lab = processLab({
  title: "Chromyl Chloride and CrO₅ Tests",
  badge: "9.3, 9.4 · COLOUR TESTS",
  view: { position: [0.1, 3.3, 9], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "test",
      label: "Chromyl chloride test",
      final: 3,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.8, 9.6], target: [0, 1.95, 0] },
      steps: [
        {
          f: 0,
          title: "Mix the solids with acid",
          text: "A chloride salt, orange K₂Cr₂O₇ and concentrated H₂SO₄ are placed in the left tube.",
        },
        {
          f: 1,
          title: "Warm it: red vapour appears",
          text: "Deep red chromyl chloride vapour fills the tube and moves through the delivery tube. This proves that chloride is present.",
          equation:
            "K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2KHSO₄ + 4NaHSO₄ + 2CrO₂Cl₂ + 3H₂O",
        },
        {
          f: 2,
          title: "Pass it into NaOH",
          text: "The red vapour dissolves in alkali and gives a yellow solution of sodium chromate.",
          equation: "CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O",
        },
        {
          f: 3,
          title: "Confirm with lead acetate",
          text: "Acetic acid and lead acetate are added. A yellow solid, lead chromate, settles down.",
          equation: "Na₂CrO₄ + (CH₃COO)₂Pb → PbCrO₄↓ + 2CH₃COONa",
        },
      ],
      legend: [
        [ORANGE, "K₂Cr₂O₇ mixture"],
        [RED, "CrO₂Cl₂ vapour"],
        [YELLOW, "Chromate"],
      ],
      takeaway:
        "Only ionic chlorides give this test. Bromides and iodides do not form a similar red compound.",
      extra(kit) {
        const heat = hotplate(kit, -2, 1.25);
        const left = kit.beaker([-2, 0.26, 0], 0.8, 2.5, ORANGE, 0.7).liquid;
        left.setColor(new THREE.Color(ORANGE), 0.75);
        const right = kit.beaker([2, 0.1, 0], 0.8, 2.5, "#CFE3F5", 1.35).liquid;
        const lid = kit.material("#7C4A2D", { roughness: 0.8 });
        kit.cylinder(0.8, 0.22, lid, [-2, 2.82, 0]);
        const pipe = kit.wire(
          [
            [-2, 2.6, 0],
            [-2, 3.6, 0],
            [2, 3.6, 0],
            [2, 0.6, 0],
          ],
          "#B8CCDD",
          0.09,
        );
        const salt = Array.from({ length: 8 }, (_, i) =>
          kit.box([0.17, 0.17, 0.17], kit.material("#F8FAFC"), [
            -2 + (noise(i) - 0.5) * 1,
            0.42 + noise(i, 3) * 0.3,
            0.2 + (noise(i, 2) - 0.5) * 0.6,
          ]),
        );
        const smoke = kit.bubbles(26, RED, 0.19);
        const moving = Array.from({ length: 9 }, () => kit.ion("", RED, 0.14));
        const solid = Array.from({ length: 20 }, (_, i) => {
          const angle = noise(i) * 6.28;
          const far = Math.sqrt(noise(i, 2)) * 0.62;
          return {
            ball: kit.ion("", "#F2C400", 0.115),
            x: 2 + Math.cos(angle) * far,
            z: Math.sin(angle) * far,
            y: 0.24 + 0.14 * noise(i, 6),
          };
        });
        kit.label("Heated mixture", [-2, 0.1, 1.5], {
          tone: ORANGE,
        });
        kit.label("NaOH", [2, 0.08, 1.2], { steps: [0, 1], tone: "#94A3B8" });
        kit.label("Na₂CrO₄", [2, 0.08, 1.2], { steps: [2], tone: YELLOW });
        kit.label("PbCrO₄ solid", [2, 0.08, 1.2], { steps: [3], tone: YELLOW });
        kit.label("CrO₂Cl₂ vapour", [-0.1, 3.95, 0], {
          steps: [1, 2],
          tone: RED,
        });
        return ({ t }, u) => {
          heat(smooth(u, 0.1, 0.8));
          salt.forEach((cube, i) =>
            grow(cube, 1 - smooth(u, 0.5 + i * 0.04, 1.2)),
          );
          smoke(
            t,
            [-2, 1, 0],
            1.45,
            [1.05, 0.4, 0.9],
            u > 0.35 && u < 2.7,
            0.42,
          );
          kit.travel(moving, pipe, t * 0.11, u > 0.7 && u < 2.5);
          right.setColor(
            shade(["#CFE3F5", "#CFE3F5", YELLOW, "#F1E3A0"], u),
            0.35 + 0.25 * smooth(u, 1.2, 2),
          );
          solid.forEach(({ ball, x, y, z }, i) => {
            const fall = smooth(u, 2.3 + (i % 5) * 0.06, 3);
            ball.position.set(x, y + (1 - fall) * 1.1, z);
            grow(ball, smooth(u, 2.25, 2.5));
          });
        };
      },
    }),
    reaction({
      id: "molecule",
      label: "How CrO₂Cl₂ forms",
      final: 2,
      atoms: {
        Cr: a("Cr", [at(0, 0)], { color: ORANGE, r: 0.48 }),
        A: a("O", [at(-0.95, 0.95), at(-0.95, 0.95), at(-0.95, 0.95)], {
          r: 0.36,
        }),
        B: a("O", [at(0.95, 0.95), at(0.95, 0.95), at(0.95, 0.95)], {
          r: 0.36,
        }),
        W: a("O", [at(0, -1.25), at(0, -1.35), at(2.9, -0.3)], {
          r: 0.36,
          color: "#1D9BD1",
        }),
        X1: a("Cl", [at(-2.75, -0.1), at(-1.45, -0.35), at(-1.05, -0.9)], {
          color: HUE.Cl,
          r: 0.44,
        }),
        X2: a("Cl", [at(2.75, -0.1), at(1.45, -0.35), at(1.05, -0.9)], {
          color: HUE.Cl,
          r: 0.44,
        }),
        H1: a("H", [at(-2.35, -0.95), at(-0.72, -1.35), at(2.5, -0.85)], {
          r: 0.21,
        }),
        H2: a("H", [at(2.35, -0.95), at(0.72, -1.35), at(3.3, -0.85)], {
          r: 0.21,
        }),
      },
      links: [
        ["Cr", "A", "2"],
        ["Cr", "B", "2"],
        ["Cr", "W", "2.0"],
        ["X1", "H1", "1.0"],
        ["X2", "H2", "1.0"],
        ["Cr", "X1", "0.1", NEW],
        ["Cr", "X2", "0.1", NEW],
        ["W", "H1", "0.1", NEW],
        ["W", "H2", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "CrO₃ and two HCl",
          text: "Sulphuric acid sets free CrO₃ from the dichromate and HCl from the chloride salt.",
          equation: "CrO₃ + 2HCl",
        },
        {
          f: 1,
          title: "Partners change",
          text: "Chlorine moves towards chromium. Both hydrogen atoms go to the blue oxygen.",
        },
        {
          f: 2,
          title: "Chromyl chloride",
          text: "Chromium now holds two oxygen and two chlorine atoms. Water leaves. H₂SO₄ absorbs it and keeps the reaction going.",
          equation: "CrO₃ + 2HCl → CrO₂Cl₂ + H₂O",
        },
      ],
      legend: [
        [ORANGE, "Chromium, +6"],
        [ATOM.O, "Oxygen"],
        [HUE.Cl, "Chlorine"],
        [ATOM.H, "Hydrogen"],
        [NEW, "New bond"],
      ],
      takeaway:
        "CrO₂Cl₂ is a tetrahedral covalent molecule, so it escapes as a red vapour.",
      labels: [
        ["CrO₂Cl₂", at(0, 1.75), [2], RED],
        ["H₂O", at(2.9, 0.3), [2], "#1D9BD1"],
      ],
    }),
    reaction({
      id: "blue",
      label: "H₂O₂ and blue CrO₅",
      final: 2,
      atoms: {
        Cr: a("Cr", [at(0, 0)], { color: ORANGE, r: 0.48 }),
        T: a("O", [at(0, 1.22), at(0, 1.22), at(0, 1.25)], { r: 0.36 }),
        P1: a("O", [at(-2.75, 0.45), at(-1.45, 0.5), at(-1.2, 0.42)], {
          r: 0.34,
          color: "#2F6FE0",
        }),
        P2: a("O", [at(-2.75, -0.35), at(-1.45, -0.35), at(-1.1, -0.42)], {
          r: 0.34,
          color: "#2F6FE0",
        }),
        Q1: a("O", [at(2.75, 0.45), at(1.45, 0.5), at(1.2, 0.42)], {
          r: 0.34,
          color: "#2F6FE0",
        }),
        Q2: a("O", [at(2.75, -0.35), at(1.45, -0.35), at(1.1, -0.42)], {
          r: 0.34,
          color: "#2F6FE0",
        }),
        A: a("O", [at(-0.75, -0.95), at(-0.75, -1.15), at(-2.9, -1.05)], {
          r: 0.34,
        }),
        B: a("O", [at(0.75, -0.95), at(0.75, -1.15), at(2.9, -1.05)], {
          r: 0.34,
        }),
        C: a("O", [at(-0.9, 0.85), at(-0.95, 1.05), at(-2.7, 1.35)], {
          r: 0.34,
        }),
        Ha: a("H", [at(-1.3, -1.3), at(-1.2, -1.5), at(-3.25, -1.5)], {
          r: 0.18,
        }),
        Hb: a("H", [at(1.3, -1.3), at(1.2, -1.5), at(3.25, -1.5)], { r: 0.18 }),
        H1: a("H", [at(-3.2, 0.85), at(-1.55, 1.2), at(-3.1, 0.95)], {
          r: 0.18,
        }),
        H2: a("H", [at(-3.2, -0.75), at(-1.4, -0.95), at(-2.5, -1.5)], {
          r: 0.18,
        }),
        H3: a("H", [at(3.2, 0.85), at(-0.5, 1.6), at(-2.25, 1)], { r: 0.18 }),
        H4: a("H", [at(3.2, -0.75), at(1.4, -0.95), at(2.5, -1.5)], {
          r: 0.18,
        }),
      },
      links: [
        ["Cr", "T", "2"],
        ["Cr", "C", "2.0"],
        ["Cr", "A", "1.0"],
        ["Cr", "B", "1.0"],
        ["A", "Ha", "1"],
        ["B", "Hb", "1"],
        ["P1", "P2", "1"],
        ["Q1", "Q2", "1"],
        ["P1", "H1", "100"],
        ["P2", "H2", "100"],
        ["Q1", "H3", "100"],
        ["Q2", "H4", "100"],
        ["Cr", "P1", "0.1", NEW],
        ["Cr", "P2", "0.1", NEW],
        ["Cr", "Q1", "0.1", NEW],
        ["Cr", "Q2", "0.1", NEW],
        ["C", "H1", "0.1", NEW],
        ["C", "H3", "0.1", NEW],
        ["A", "H2", "0.1", NEW],
        ["B", "H4", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Acidified dichromate and H₂O₂",
          text: "In acid, chromium is held as chromic acid in the centre. A hydrogen peroxide molecule comes from each side.",
          equation: "H₂CrO₄ + 2H₂O₂",
        },
        {
          f: 1,
          title: "Each O–O pair turns to chromium",
          text: "The two blue O–O units bond sideways. Hydrogen atoms move to the red oxygen atoms, which will leave as water.",
        },
        {
          f: 2,
          title: "Blue CrO₅, the butterfly molecule",
          text: "One double-bonded oxygen is on top and two O–O wings are on the sides. The solution turns deep blue. Three water molecules leave.",
          equation: "Cr₂O₇²⁻ + 4H₂O₂ + 2H⁺ → 2CrO₅ + 5H₂O",
        },
      ],
      legend: [
        [ORANGE, "Chromium, +6"],
        [BLUE, "Chromium in blue CrO₅"],
        ["#2F6FE0", "Oxygen of H₂O₂"],
        [ATOM.O, "Other oxygen"],
        [NEW, "New bond"],
      ],
      takeaway:
        "CrO₅ breaks down quickly in water. It is stable in ether or pyridine. Chromium is still +6 because of the two peroxide links.",
      labels: [["CrO₅", at(0, -0.85), [2], BLUE]],
      extra(_, __, balls) {
        const paint = (balls.Cr.children[0] as THREE.Mesh)
          .material as THREE.MeshMatcapMaterial;
        return (_frame, u) => {
          paint.color.copy(shade([ORANGE, ORANGE, BLUE], u));
        };
      },
    }),
  ],
});

export default function ChromylChloride() {
  return <Stage lab={lab} about={ABOUT["chromyl-chloride"]} />;
}
