"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { complex, DIRS, LIG, M } from "../../inorganic/3d-models/complex";
import {
  a,
  at,
  HUE,
  mixed,
  parts,
  processLab,
} from "../../organic/3d-models/shapes";

const WATER = "#9BD1F5";
const AMMONIUM = "#5B7FD6";
const SULPHATE = HUE.S;
const POTASSIUM = "#8B5CF6";

/** Wide beaker that holds the ions. */
const pool = (
  kit: Parameters<NonNullable<Parameters<typeof mixed>[0]["extra"]>>[0],
) => {
  const { liquid } = kit.beaker([0, 0.02, -0.4], 3.15, 3.1, WATER, 2.75);
  liquid.setColor(new THREE.Color(WATER), 0.15);
  return (u: number) => liquid.setLevel(0.3 + 2.45 * smooth(u, 0, 0.5));
};
const solid = (x: number, y: number): V3 => at(x * 0.78, -0.55 + y * 0.74, 0.5);
const free = (x: number, y: number): V3 => at(x, y - 0.25, 0.5);

export const lab = processLab({
  title: "Double Salt or Complex?",
  badge: "1.1, 1.2, 2.1 · WHAT HAPPENS IN WATER",
  view: { position: [0.1, 3.5, 10.8], target: [0, 1.75, 0] },
  modes: [
    mixed({
      id: "double",
      label: "Double salt: Mohr's salt",
      final: 2,
      atoms: {
        F: a("Fe²⁺", [solid(0, 1), free(-0.2, 0.35)], {
          color: "#6FAE84",
          r: 0.4,
        }),
        N1: a("NH₄⁺", [solid(-1, 1), free(-2.05, 0.6)], {
          color: AMMONIUM,
          r: 0.4,
        }),
        N2: a("NH₄⁺", [solid(1, 0), free(1.95, -0.95)], {
          color: AMMONIUM,
          r: 0.4,
        }),
        S1: a("SO₄²⁻", [solid(0, 0), free(-1.35, -0.95)], {
          color: SULPHATE,
          r: 0.42,
        }),
        S2: a("SO₄²⁻", [solid(1, 1), free(1.6, 0.55)], {
          color: SULPHATE,
          r: 0.42,
        }),
        W: a("6H₂O", [solid(-1, 0), free(0.35, -1.05)], {
          color: "#3FA7E8",
          r: 0.38,
        }),
      },
      links: [],
      steps: [
        {
          f: 0,
          title: "One crystal made of two salts",
          text: "In Mohr's salt, FeSO₄ and (NH₄)₂SO₄ crystallise together with water in one regular solid.",
          equation: "FeSO₄·(NH₄)₂SO₄·6H₂O",
        },
        {
          f: 1,
          title: "Add water: everything separates",
          text: "All the ions move apart. The crystal has lost its identity.",
          equation: "Fe²⁺ + 2NH₄⁺ + 2SO₄²⁻ + 6H₂O",
        },
        {
          f: 2,
          title: "Every ion can be found by a test",
          text: "The solution gives the tests for Fe²⁺, NH₄⁺ and SO₄²⁻.",
        },
      ],
      legend: [
        ["#6FAE84", "Iron(II) ion"],
        [AMMONIUM, "Ammonium ion"],
        [SULPHATE, "Sulphate ion"],
        ["#3FA7E8", "Water of crystallisation"],
      ],
      takeaway:
        "A double salt exists only as a solid. In water it breaks into all its ions. Carnallite and potash alum behave the same way.",
      labels: [
        ["Fe²⁺ test: yes", ["F", 0, 0.68], [2], "#16A34A"],
        ["NH₄⁺ test: yes", ["N1", 0, 0.68], [2], "#16A34A"],
        ["SO₄²⁻ test: yes", ["S1", 0, -0.68], [2], "#16A34A"],
      ],
      extra(kit) {
        const fill = pool(kit);
        return (_, u) => fill(u);
      },
    }),
    mixed({
      id: "complex",
      label: "Complex: K₄[Fe(CN)₆]",
      final: 2,
      ...parts(
        complex(
          "c",
          M.Fe,
          Array(6).fill(LIG.CN),
          DIRS.octa,
          [
            { center: [0, 0], far: 0.98 },
            { center: [0, -0.35], far: 1 },
          ],
          { orders: "1" },
        ),
        {
          atoms: {
            K1: a("K⁺", [at(-1.55, 0.75, 0.4), at(-2.35, 0.2, 0.4)], {
              color: POTASSIUM,
              r: 0.36,
            }),
            K2: a("K⁺", [at(1.55, 0.75, 0.4), at(2.35, 0.1, 0.4)], {
              color: POTASSIUM,
              r: 0.36,
            }),
            K3: a("K⁺", [at(-1.55, -0.75, 0.4), at(-2.05, -1.15, 0.4)], {
              color: POTASSIUM,
              r: 0.36,
            }),
            K4: a("K⁺", [at(1.55, -0.75, 0.4), at(2.1, -1.2, 0.4)], {
              color: POTASSIUM,
              r: 0.36,
            }),
          },
          links: [],
        },
      ),
      steps: [
        {
          f: 0,
          title: "A crystal of a complex",
          text: "Six cyanide ions are bonded to one iron ion. Four K⁺ ions sit outside.",
          equation: "K₄[Fe(CN)₆]",
        },
        {
          f: 1,
          title: "Add water: the centre stays whole",
          text: "Only the K⁺ ions swim away. The part in square brackets does not break.",
          equation: "K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻",
        },
        {
          f: 2,
          title: "Iron is hidden from the test",
          text: "The solution gives the test for K⁺ but not for free Fe²⁺ or CN⁻.",
        },
      ],
      legend: [
        [M.Fe[1], "Iron"],
        [LIG.CN[1], "Cyanide ligand"],
        [POTASSIUM, "Potassium ion"],
      ],
      takeaway:
        "A coordination compound keeps its identity in the solid and in water.",
      labels: [
        ["No free Fe²⁺", at(0, 1.35), [2], "#C0222E"],
        ["K⁺ test: yes", ["K1", 0, 0.62], [2], "#16A34A"],
      ],
      extra(kit) {
        const fill = pool(kit);
        return (_, u) => fill(u);
      },
    }),
  ],
});

export default function DoubleSaltOrComplex() {
  return <Stage lab={lab} about={ABOUT["double-salt-or-complex"]} />;
}
