"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import {
  a,
  at,
  ATOM,
  HUE,
  METAL,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import type { Kit } from "../../electrochemistry/3d-models/kit";
import type * as THREE from "three";

const V = "#D98C1F";
const V4 = "#2F6FB8";
/** Slab of metal atoms under the reaction. */
function surface(kit: Kit, scene: THREE.Group, text: string, color: string) {
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 8; i++)
      kit
        .ion(row ? text : "", color, 0.42, scene)
        .position.set(
          (i - 3.5) * 0.92 + (row ? 0 : 0.3),
          row ? 0.62 : 0.5,
          row ? 0.25 : -0.55,
        );
}
const top = -0.93;

export const lab = processLab({
  title: "Transition Metals as Catalysts",
  badge: "7.5, 8.1 · CONTACT AND HABER PROCESS",
  view: { position: [0.1, 3.1, 9], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "vanadium",
      label: "V₂O₅ changes its state",
      final: 4,
      atoms: {
        S1: a(
          "S",
          [
            at(-2.4, 1.25),
            at(-1.38, 0.05),
            at(-1.38, 0.75),
            at(-2.6, 1.05),
            at(-2.6, 1.05),
          ],
          { color: HUE.S, r: 0.36 },
        ),
        A1: a(
          "O",
          [
            at(-3.05, 0.95),
            at(-2.0, 0.42),
            at(-2.05, 1.05),
            at(-3.25, 0.75),
            at(-3.25, 0.75),
          ],
          { r: 0.27 },
        ),
        B1: a(
          "O",
          [
            at(-1.75, 0.95),
            at(-0.76, 0.42),
            at(-0.72, 1.05),
            at(-1.95, 0.75),
            at(-1.95, 0.75),
          ],
          { r: 0.27 },
        ),
        L1: a(
          "O",
          [
            at(-1.38, top + 0.2),
            at(-1.38, top + 0.2),
            at(-1.38, 0.02),
            at(-2.6, 1.73),
            at(-2.6, 1.73),
          ],
          { r: 0.27, color: "#F0762B" },
        ),
        S2: a(
          "S",
          [
            at(2.4, 1.25),
            at(1.38, 0.05),
            at(1.38, 0.75),
            at(2.6, 1.05),
            at(2.6, 1.05),
          ],
          { color: HUE.S, r: 0.36 },
        ),
        A2: a(
          "O",
          [
            at(1.75, 0.95),
            at(0.76, 0.42),
            at(0.72, 1.05),
            at(1.95, 0.75),
            at(1.95, 0.75),
          ],
          { r: 0.27 },
        ),
        B2: a(
          "O",
          [
            at(3.05, 0.95),
            at(2.0, 0.42),
            at(2.05, 1.05),
            at(3.25, 0.75),
            at(3.25, 0.75),
          ],
          { r: 0.27 },
        ),
        L2: a(
          "O",
          [
            at(1.38, top + 0.2),
            at(1.38, top + 0.2),
            at(1.38, 0.02),
            at(2.6, 1.73),
            at(2.6, 1.73),
          ],
          { r: 0.27, color: "#F0762B" },
        ),
        O1: a("O", [0, 0, 0, at(-0.3, 0.7), at(-1.38, top + 0.2)], { r: 0.27 }),
        O2: a("O", [0, 0, 0, at(0.3, 0.7), at(1.38, top + 0.2)], { r: 0.27 }),
      },
      links: [
        ["S1", "A1", "2"],
        ["S1", "B1", "2"],
        ["S2", "A2", "2"],
        ["S2", "B2", "2"],
        ["S1", "L1", "0.22", NEW],
        ["S2", "L2", "0.22", NEW],
        ["O1", "O2", "00020"],
      ],
      steps: [
        {
          f: 0,
          title: "SO₂ meets the catalyst",
          text: "The surface is V₂O₅, with vanadium in the +5 state. Two of its oxygen atoms are shown in orange.",
          equation: "2SO₂ + 2V₂O₅",
        },
        {
          f: 1,
          title: "SO₂ lands on the surface",
          text: "Each sulphur atom comes close to one oxygen atom of the catalyst.",
        },
        {
          f: 2,
          title: "The catalyst gives its oxygen",
          text: "SO₂ becomes SO₃. Vanadium takes back electrons and changes from +5 to +4.",
          equation: "2SO₂ + 2V₂O₅ → 2SO₃ + 2V₂O₄",
        },
        {
          f: 3,
          title: "Oxygen gas arrives",
          text: "SO₃ leaves the surface. Two gaps are left behind, and an O₂ molecule comes down to fill them.",
        },
        {
          f: 4,
          title: "The catalyst is restored",
          text: "O₂ splits and fills both gaps. Vanadium goes back to +5, ready for the next SO₂.",
          equation: "2V₂O₄ + O₂ → 2V₂O₅",
        },
      ],
      legend: [
        [V, "Vanadium, +5"],
        [V4, "Vanadium, +4"],
        [HUE.S, "Sulphur"],
        [ATOM.O, "Oxygen"],
      ],
      takeaway:
        "The catalyst takes part, changes its oxidation state and comes back unchanged. Overall: 2SO₂ + O₂ → 2SO₃.",
      labels: [
        ["V₂O₅", [0, 0.12, 1], [0, 1, 4], V],
        ["V₂O₄", [0, 0.12, 1], [2, 3], V4],
        ["SO₃", at(-2.6, 0.3), [3, 4], NEW],
        ["SO₃", at(2.6, 0.3), [3, 4], NEW],
      ],
      extra(kit, scene) {
        surface(kit, scene, "", "#B9C2CE");
        const active = [-1.38, 1.38].flatMap((x) =>
          [-0.46, 0.46].map((dx) => {
            const five = kit.ion("V", V, 0.44, scene);
            const four = kit.ion("V", V4, 0.44, scene);
            five.position.set(x + dx, 0.64, 0.27);
            four.position.set(x + dx, 0.64, 0.27);
            return { five, four };
          }),
        );
        return (_, u) => {
          const low = u > 1.6 && u < 3.7;
          active.forEach(({ five, four }) => {
            five.visible = !low;
            four.visible = low;
          });
        };
      },
    }),
    reaction({
      id: "iron",
      label: "Iron surface: Haber process",
      final: 3,
      atoms: {
        N1: a(
          "N",
          [
            at(-0.32, 1.45),
            at(-0.95, top + 0.3),
            at(-1.5, 0.05),
            at(-2.3, 1.15),
          ],
          { r: 0.33 },
        ),
        N2: a(
          "N",
          [at(0.32, 1.45), at(0.95, top + 0.3), at(1.5, 0.05), at(2.3, 1.15)],
          { r: 0.33 },
        ),
        ...Object.fromEntries(
          (
            [
              [-3.05, 1.35, -3.1, -2.05, -0.38, -2.95, 0.72],
              [-2.55, 1.35, -2.3, -1.5, -0.62, -2.3, 0.45],
              [-0.25, 0.55, -1.75, -0.95, -0.38, -1.65, 0.72],
              [3.05, 1.35, 3.1, 2.05, -0.38, 2.95, 0.72],
              [2.55, 1.35, 2.3, 1.5, -0.62, 2.3, 0.45],
              [0.25, 0.55, 1.75, 0.95, -0.38, 1.65, 0.72],
            ] as const
          ).map(([x0, y0, x1, x2, y2, x3, y3], i) => [
            `H${i}`,
            a(
              "H",
              [at(x0, y0), at(x1, top + 0.2), at(x2, y2), at(x3, y3)] as V3[],
              { r: 0.2 },
            ),
          ]),
        ),
      } as Record<
        "N1" | "N2" | "H0" | "H1" | "H2" | "H3" | "H4" | "H5",
        ReturnType<typeof a>
      >,
      links: [
        ["N1", "N2", "3000"],
        ["H0", "H1", "1000"],
        ["H3", "H4", "1000"],
        ["H2", "H5", "1000"],
        ["N1", "H0", "0011", NEW],
        ["N1", "H1", "0011", NEW],
        ["N1", "H2", "0011", NEW],
        ["N2", "H3", "0011", NEW],
        ["N2", "H4", "0011", NEW],
        ["N2", "H5", "0011", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Gases above an iron surface",
          text: "One N₂ molecule has a very strong triple bond. Three H₂ molecules are with it.",
          equation: "N₂ + 3H₂",
        },
        {
          f: 1,
          title: "Adsorption breaks the bonds",
          text: "The molecules stick to the surface. Iron has free valencies that hold single atoms, so the old bonds break. This step releases heat.",
        },
        {
          f: 2,
          title: "Atoms join on the surface",
          text: "Each nitrogen atom collects three hydrogen atoms that sit close by.",
        },
        {
          f: 3,
          title: "Ammonia leaves",
          text: "NH₃ lifts off and the iron surface is free again.",
          equation: "N₂ + 3H₂ → 2NH₃ (Fe catalyst, Mo promoter)",
        },
      ],
      legend: [
        [METAL.Fe, "Iron surface"],
        [ATOM.N, "Nitrogen"],
        [ATOM.H, "Hydrogen"],
        [NEW, "New bond"],
      ],
      takeaway:
        "A large surface with free valencies holds the reactants close together and lowers the activation energy.",
      labels: [
        ["NH₃", at(-2.3, 1.72), [3], NEW],
        ["NH₃", at(2.3, 1.72), [3], NEW],
      ],
      extra(kit, scene) {
        surface(kit, scene, "Fe", METAL.Fe);
        return () => undefined;
      },
    }),
  ],
});

export default function Catalysis() {
  return <Stage lab={lab} about={ABOUT["catalysis"]} />;
}
