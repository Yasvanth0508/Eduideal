"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { blob, shade } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const ACID = "#F3A3B0";
const BASE = "#9CB9F2";
const NATURE = { basic: BASE, amphoteric: "#A16CC4", acidic: "#E2445C" };

interface Oxide {
  name: string;
  state: string;
  kind: keyof typeof NATURE;
  solid: string;
  /** Colour of the solution when the oxide dissolves. */
  acid?: string;
  base?: string;
}
/** Three oxides, each dropped into acid and into base. */
const series = (
  id: string,
  label: string,
  oxides: Oxide[],
  texts: [string, string][],
  takeaway: string,
) =>
  reaction({
    id,
    label,
    final: 2,
    atoms: {},
    links: [],
    view: { position: [0.1, 3.8, 9.7], target: [0, 1.95, 0] },
    steps: texts.map(([title, text], f) => ({
      f,
      title,
      text,
      equation:
        f === 2
          ? `${oxides.map(({ name, kind }) => `${name}: ${kind}`).join(", ")}`
          : undefined,
    })),
    legend: [
      [ACID, "Dilute acid"],
      [BASE, "Alkali (base)"],
      ...oxides.map(({ solid, name }): [string, string] => [solid, name]),
    ],
    takeaway,
    extra(kit) {
      const runs = oxides.flatMap(
        ({ name, state, kind, solid, acid, base }, k) => {
          const x = (k - 1) * 2.7;
          kit.box([2.45, 0.14, 1.15], kit.material("#CBD5E1"), [x, 0.08, 0]);
          kit.label(`${name}, ${state}`, [x, 4.05, 0], { tone: solid });
          kit.label(kind[0].toUpperCase() + kind.slice(1), [x, 0.02, 0.95], {
            steps: [2],
            tone: NATURE[kind],
          });
          return (
            [
              [ACID, acid, -0.58],
              [BASE, base, 0.58],
            ] as const
          ).map(([liquidColor, after, dx], i) => {
            const { liquid } = kit.beaker(
              [x + dx, 0.16, 0],
              0.44,
              2,
              liquidColor,
              1.35,
            );
            kit.label(i ? "Base" : "Acid", [x + dx, 0.3, 0.6], {
              steps: [0, 1],
              tone: liquidColor,
            });
            const lumps = [0, 1, 2, 3].map((n) => {
              const lump = blob(kit, "", solid, 0.15, [0, 0, 0]);
              const home: V3 = [
                x + dx + ((n % 2) - 0.5) * 0.26,
                0.36 + (n > 1 ? 0.2 : 0),
                n > 1 ? -0.06 : 0.12,
              ];
              return { lump, home };
            });
            return { liquid, lumps, after, before: liquidColor };
          });
        },
      );
      return ({ t }, u) =>
        runs.forEach(({ liquid, lumps, after, before }) => {
          const drop = smooth(u, 0, 0.6);
          const melt = after ? smooth(u, 0.6, 1) : 0;
          lumps.forEach(({ lump, home }, n) => {
            lump.group.position.set(
              home[0],
              home[1] + (1 - drop) * (3.1 - 0.2 * (n > 1 ? 1 : 0)),
              home[2],
            );
            lump.set(Math.max(0.001, 0.15 * (1 - melt)));
            lump.group.visible = melt < 0.97;
          });
          if (after)
            liquid.setColor(
              shade([before, after], smooth(u, 0.7, 1)),
              0.32 + 0.3 * melt,
            );
          else
            liquid.setColor(new THREE.Color(before), 0.3 + 0.01 * Math.sin(t));
        });
    },
  });

const O = ATOM.O;
export const lab = processLab({
  title: "Basic, Amphoteric and Acidic Oxides",
  badge: "8.4–8.7 · OXIDATION NUMBER DECIDES",
  view: { position: [0.1, 3.1, 9], target: [0, 2.1, 0] },
  modes: [
    series(
      "chromium",
      "Chromium oxides",
      [
        {
          name: "CrO",
          state: "+2",
          kind: "basic",
          solid: "#2B2F36",
          acid: "#3F7FD0",
        },
        {
          name: "Cr₂O₃",
          state: "+3",
          kind: "amphoteric",
          solid: "#3C8D4F",
          acid: "#5C8F86",
          base: "#2E9E5B",
        },
        {
          name: "CrO₃",
          state: "+6",
          kind: "acidic",
          solid: "#A61E2B",
          base: "#F2C21A",
        },
      ],
      [
        [
          "Three oxides of one metal",
          "Each oxide is dropped into acid and into base. An oxide that reacts will dissolve.",
        ],
        [
          "See which ones dissolve",
          "CrO dissolves only in acid. Cr₂O₃ dissolves in both. CrO₃ is neutralised by base and gives yellow chromate.",
        ],
        [
          "The rule",
          "An oxide that reacts with acid is basic. One that reacts with base is acidic. One that does both is amphoteric.",
        ],
      ],
      "As the oxidation number rises, the oxide changes from basic to amphoteric to acidic.",
    ),
    series(
      "vanadium",
      "Vanadium oxides",
      [
        {
          name: "V₂O₃",
          state: "+3",
          kind: "basic",
          solid: "#23262B",
          acid: "#2E9E5B",
        },
        {
          name: "V₂O₄",
          state: "+4",
          kind: "amphoteric",
          solid: "#2F4C8F",
          acid: "#2A7BE4",
          base: "#8A5A2B",
        },
        {
          name: "V₂O₅",
          state: "+5",
          kind: "acidic",
          solid: "#D98C1F",
          base: "#F3E08A",
        },
      ],
      [
        [
          "Vanadium in three states",
          "The oxides hold vanadium in the +3, +4 and +5 states.",
        ],
        [
          "Drop them into acid and base",
          "V₂O₃ dissolves in acid and gives a green V³⁺ solution. V₂O₄ dissolves in both. V₂O₅ dissolves in base and forms vanadate.",
        ],
        [
          "Same pattern as chromium",
          "V₂O₅ is mainly acidic, but strong acid can also dissolve it. That is why the NCERT book calls it amphoteric.",
        ],
      ],
      "Vanadium follows the same order: V₂O₃ basic, V₂O₄ amphoteric, V₂O₅ mainly acidic.",
    ),
    reaction({
      id: "basic",
      label: "Why MnO is basic",
      final: 2,
      atoms: {
        Mn: a("Mn", [at(-0.85, 0), at(-0.95, 0), at(-2.2, 0)], {
          color: "#A2788F",
          r: 0.52,
        }),
        O: a("O", [at(0.45, 0), at(0.5, 0), at(1.5, 0)], {
          color: O,
          r: 0.46,
          charge: "-- ",
        }),
        Ha: a("H", [at(2.8, 1.3), at(0.95, 0.65), at(2.05, 0.6)], {
          r: 0.24,
          charge: "++ ",
        }),
        Hb: a("H", [at(2.8, -1.3), at(0.95, -0.65), at(2.05, -0.6)], {
          r: 0.24,
          charge: "++ ",
        }),
      },
      links: [
        ["Mn", "O", "1.0"],
        ["O", "Ha", "0.1", NEW],
        ["O", "Hb", "0.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Manganese(II) oxide meets acid",
          text: "Mn is only +2 here. The bond is ionic, so oxygen carries a real negative charge, O²⁻.",
          equation: "MnO + 2H⁺",
        },
        {
          f: 1,
          title: "Oxide ion takes the H⁺ ions",
          text: "The negative oxygen pulls in two H⁺ ions. Accepting H⁺ is what a base does.",
        },
        {
          f: 2,
          title: "Salt and water",
          text: "Water forms and Mn²⁺ goes into the solution.",
          equation: "MnO + 2H⁺ → Mn²⁺ + H₂O",
        },
      ],
      legend: [
        ["#A2788F", "Manganese, +2"],
        [O, "Oxygen"],
        [ATOM.H, "H⁺ from acid"],
        [NEW, "New bond"],
      ],
      takeaway:
        "Low oxidation number: ionic oxide with free O²⁻, so it is basic.",
      labels: [
        ["O²⁻", ["O", 0, -0.78], [0, 1], O],
        ["Mn²⁺", ["Mn", 0, 0.82], [0, 1, 2], "#A2788F"],
        ["H₂O", ["O", 0, -0.95], [2], NEW],
      ],
    }),
    reaction({
      id: "acidic",
      label: "Why Mn₂O₇ is acidic",
      final: 3,
      atoms: {
        M1: a(
          "Mn",
          [
            at(-1.35, -0.35),
            at(-1.35, -0.35),
            at(-1.95, -0.1),
            at(-1.95, -0.1),
          ],
          { color: "#8E2390", r: 0.4 },
        ),
        M2: a(
          "Mn",
          [at(1.35, -0.35), at(1.35, -0.35), at(1.95, -0.1), at(1.95, -0.1)],
          { color: "#8E2390", r: 0.4 },
        ),
        B: a(
          "O",
          [at(0, 0.1), at(-0.25, 0.1), at(-1.05, 0.45), at(-1.05, 0.45)],
          { r: 0.32, charge: "   -" },
        ),
        A1: a(
          "O",
          [at(-1.6, 0.7), at(-1.6, 0.7), at(-2.25, 0.95), at(-2.25, 0.95)],
          { r: 0.3 },
        ),
        A2: a(
          "O",
          [at(-2.4, -0.55), at(-2.4, -0.55), at(-3, -0.3), at(-3, -0.3)],
          { r: 0.3 },
        ),
        A3: a(
          "O",
          [
            at(-1.25, -1.45),
            at(-1.25, -1.45),
            at(-1.85, -1.2),
            at(-1.85, -1.2),
          ],
          { r: 0.3 },
        ),
        C1: a(
          "O",
          [at(1.6, 0.7), at(1.75, 0.65), at(2.25, 0.95), at(2.25, 0.95)],
          { r: 0.3 },
        ),
        C2: a("O", [at(2.4, -0.55), at(2.4, -0.55), at(3, -0.3), at(3, -0.3)], {
          r: 0.3,
        }),
        C3: a(
          "O",
          [at(1.25, -1.45), at(1.25, -1.45), at(1.85, -1.2), at(1.85, -1.2)],
          { r: 0.3 },
        ),
        W: a(
          "O",
          [at(0.35, 1.55), at(0.75, 0.72), at(1.05, 0.45), at(1.05, 0.45)],
          { r: 0.32, color: "#1D9BD1", charge: "   -" },
        ),
        Ha: a(
          "H",
          [at(-0.15, 1.8), at(0.1, 0.72), at(-0.6, 0.95), at(-0.3, 1.6)],
          { r: 0.2, charge: "   +" },
        ),
        Hb: a(
          "H",
          [at(0.85, 1.8), at(0.95, 1.3), at(0.6, 0.95), at(0.35, 1.6)],
          { r: 0.2, charge: "   +" },
        ),
      },
      links: [
        ["M1", "B", "1111"],
        ["M2", "B", "1.00"],
        ["M1", "A1", "2"],
        ["M1", "A2", "2"],
        ["M1", "A3", "2"],
        ["M2", "C1", "2"],
        ["M2", "C2", "2"],
        ["M2", "C3", "2"],
        ["W", "Ha", "1.00"],
        ["W", "Hb", "1110"],
        ["W", "M2", "0.11", NEW],
        ["B", "Ha", "0.10", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Manganese(VII) oxide meets water",
          text: "Mn is +7. All bonds to oxygen are covalent, and the metal pulls electrons strongly towards itself.",
          equation: "Mn₂O₇ + H₂O",
        },
        {
          f: 1,
          title: "Water attacks manganese",
          text: "The blue oxygen of water bonds to one Mn. The bridge between the two Mn atoms starts to open.",
        },
        {
          f: 2,
          title: "Two molecules of acid",
          text: "The bridge breaks and permanganic acid forms.",
          equation: "Mn₂O₇ + H₂O → 2HMnO₄",
        },
        {
          f: 3,
          title: "H⁺ is released",
          text: "Mn pulls electrons away from the O–H bond, so H⁺ leaves easily. Releasing H⁺ is what an acid does.",
          equation: "HMnO₄ → H⁺ + MnO₄⁻",
        },
      ],
      legend: [
        ["#8E2390", "Manganese, +7"],
        [O, "Oxygen of the oxide"],
        ["#1D9BD1", "Oxygen of water"],
        [ATOM.H, "Hydrogen"],
        [NEW, "New bond"],
      ],
      takeaway:
        "High oxidation number: covalent oxide that forms an acid with water.",
      labels: [
        ["MnO₄⁻", at(-3.1, 0.75), [3], "#8E2390"],
        ["MnO₄⁻", at(3.1, 0.75), [3], "#8E2390"],
      ],
    }),
  ],
});

export default function OxideNature() {
  return <Stage lab={lab} about={ABOUT["oxide-nature"]} />;
}
