"use client";

import React from "react";
import { ligand as coordinated } from "../../organic/3d-models/groups";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import { boxes, D_BOX, hund, spins } from "../../inorganic/3d-models/orbitals";
import type { Spin } from "../../inorganic/3d-models/orbitals";
import { DIRS, LIG, M } from "../../inorganic/3d-models/complex";
import {
  GOLD,
  processLab,
  reaction,
  type Tag,
} from "../../organic/3d-models/shapes";

const S = "#E9A20B";
const P = "#16A34A";
const D4 = "#7C3AED";
const GIFT = "#0D9488";
interface Case {
  id: string;
  label: string;
  formula: string;
  metal: Tag;
  ligand: Tag;
  dirs: V3[];
  electrons: number;
  /** True when a strong ligand forces the d electrons to pair. */
  pairs: boolean;
  /** Boxes that mix, counted along 3d, 4s, 4p, 4d. */
  mix: number[];
  hybrid: string;
  steps: [string, string, string?][];
  takeaway: string;
}
const unpairedIn = ({ electrons, pairs, mix }: Case) => {
  const room = pairs ? 5 - mix.filter((i) => i < 5).length : 5;
  return electrons > room ? 2 * room - electrons : electrons;
};
const CASES: Case[] = [
  {
    id: "nicl4",
    label: "[NiCl₄]²⁻",
    formula: "[NiCl₄]²⁻",
    metal: M.Ni,
    ligand: LIG.Cl,
    dirs: DIRS.tetra,
    electrons: 8,
    pairs: false,
    mix: [5, 6, 7, 8],
    hybrid: "sp³",
    steps: [
      [
        "Ni²⁺ has eight 3d electrons",
        "Two of them are unpaired. The 4s and 4p orbitals are empty.",
        "Ni²⁺: 3d⁸",
      ],
      [
        "Chloride is a weak ligand",
        "It cannot push the two single electrons together, so all 3d orbitals stay occupied.",
      ],
      [
        "Four outer orbitals mix",
        "One 4s and three 4p orbitals form four sp³ orbitals. Each takes a pair from chloride.",
        "sp³ hybridisation",
      ],
      [
        "Tetrahedral and paramagnetic",
        "Two unpaired electrons remain. No 3d orbital is used, so it is an outer orbital complex.",
        "μ = √8 = 2.83 BM",
      ],
    ],
    takeaway:
      "Weak ligand, coordination number 4: sp³, tetrahedral, high spin.",
  },
  {
    id: "nicn4",
    label: "[Ni(CN)₄]²⁻",
    formula: "[Ni(CN)₄]²⁻",
    metal: M.Ni,
    ligand: LIG.CN,
    dirs: DIRS.square,
    electrons: 8,
    pairs: true,
    mix: [4, 5, 6, 7],
    hybrid: "dsp²",
    steps: [
      [
        "The same Ni²⁺ ion",
        "It starts again with eight 3d electrons, two of them unpaired.",
        "Ni²⁺: 3d⁸",
      ],
      [
        "Cyanide is a strong ligand",
        "It forces the two single electrons into one box. One 3d orbital becomes empty.",
      ],
      [
        "An inner d orbital joins in",
        "One 3d, one 4s and two 4p orbitals form four dsp² orbitals. Each takes a pair from cyanide.",
        "dsp² hybridisation",
      ],
      [
        "Square planar and diamagnetic",
        "No unpaired electron is left. A 3d orbital is used, so it is an inner orbital complex.",
        "μ = 0",
      ],
    ],
    takeaway:
      "Strong ligand, coordination number 4: dsp², square planar, low spin.",
  },
  {
    id: "conh36",
    label: "[Co(NH₃)₆]³⁺",
    formula: "[Co(NH₃)₆]³⁺",
    metal: M.Co,
    ligand: LIG.NH3,
    dirs: DIRS.octa,
    electrons: 6,
    pairs: true,
    mix: [3, 4, 5, 6, 7, 8],
    hybrid: "d²sp³",
    steps: [
      ["Co³⁺ has six 3d electrons", "Four of them are unpaired.", "Co³⁺: 3d⁶"],
      [
        "Ammonia makes them pair up",
        "With Co³⁺, ammonia acts as a strong ligand. Three boxes are full and two 3d orbitals are empty.",
      ],
      [
        "Two inner d orbitals join in",
        "Two 3d, one 4s and three 4p orbitals form six d²sp³ orbitals.",
        "d²sp³ hybridisation",
      ],
      [
        "Octahedral and diamagnetic",
        "All electrons are paired. This is an inner orbital, low spin complex.",
        "μ = 0",
      ],
    ],
    takeaway:
      "Strong ligand, coordination number 6: d²sp³, octahedral, inner orbital, low spin.",
  },
  {
    id: "cof6",
    label: "[CoF₆]³⁻",
    formula: "[CoF₆]³⁻",
    metal: M.Co,
    ligand: LIG.F,
    dirs: DIRS.octa,
    electrons: 6,
    pairs: false,
    mix: [5, 6, 7, 8, 9, 10],
    hybrid: "sp³d²",
    steps: [
      [
        "The same Co³⁺ ion",
        "Six 3d electrons, four of them unpaired.",
        "Co³⁺: 3d⁶",
      ],
      [
        "Fluoride is a weak ligand",
        "The electrons stay unpaired, so no 3d orbital becomes empty.",
      ],
      [
        "Two outer d orbitals are used",
        "One 4s, three 4p and two 4d orbitals form six sp³d² orbitals.",
        "sp³d² hybridisation",
      ],
      [
        "Octahedral and paramagnetic",
        "Four unpaired electrons remain. This is an outer orbital, high spin complex.",
        "μ = √24 = 4.90 BM",
      ],
    ],
    takeaway:
      "Weak ligand, coordination number 6: sp³d², octahedral, outer orbital, high spin.",
  },
];

export const lab = processLab({
  title: "Valence Bond Theory",
  badge: "9.2–9.8 · HYBRIDISATION AND SHAPE",
  view: { position: [0.1, 3.3, 9.8], target: [0, 2.35, 0] },
  readouts: (_, mode) => {
    const now = CASES.find(({ id }) => id === mode)!;
    const n = unpairedIn(now);
    return [
      ["Hybridisation", now.hybrid],
      ["Unpaired electrons", String(n)],
      ["Magnetism", n ? "Paramagnetic" : "Diamagnetic"],
    ];
  },
  modes: CASES.map((now) => {
    const {
      id,
      label,
      formula,
      metal,
      ligand,
      dirs,
      electrons,
      pairs,
      mix,
      steps,
      takeaway,
    } = now;
    return reaction({
      id,
      label,
      final: 3,
      atoms: {},
      links: [],
      steps: steps.map(([title, text, equation], f) => ({
        f,
        title,
        text,
        equation,
      })),
      legend: [
        [D_BOX, "3d orbitals"],
        [S, "4s orbital"],
        [P, "4p orbitals"],
        ...(id === "cof6" ? [[D4, "4d orbitals"] as [string, string]] : []),
        [GIFT, "Pairs from the ligands"],
      ],
      takeaway,
      extra(kit) {
        const outer = id === "cof6";
        const size = outer ? 0.45 : 0.56;
        const wide = size * 1.1;
        const rows: [string, number, string][] = [
          ["3d", 5, D_BOX],
          ["4s", 1, S],
          ["4p", 3, P],
          ...(outer ? [["4d", 5, D4] as [string, number, string]] : []),
        ];
        const gap = 0.26;
        const total =
          rows.reduce((sum, [, n]) => sum + n * wide, 0) +
          (rows.length - 1) * gap;
        let left = -total / 2;
        const top = 4.15;
        const slots: ((up: boolean) => V3)[] = [];
        for (const [name, n, color] of rows) {
          const middle = left + (n * wide) / 2;
          const place = boxes(kit, {
            at: [middle, top, 0],
            count: n,
            size,
            color,
          });
          for (let i = 0; i < n; i++) slots.push((up) => place(i, up));
          kit.label(name, [middle, top - 0.55, 0.2], { tone: color });
          left += n * wide + gap;
        }
        const bars = mix.map((i) => {
          const [x] = slots[i](true);
          const bar = kit.box([wide * 0.96, 0.1, 0.1], kit.material(GOLD), [
            x + 0.19 * size,
            top + size * 0.72,
            0,
          ]);
          return bar;
        });
        const room = pairs ? 5 - mix.filter((i) => i < 5).length : 5;
        const list: Spin[] = hund(electrons).flatMap(([box, up]): Spin[] => {
          const here = slots[box](up);
          if (box < room) return [{ up, at: [here] }];
          // This electron moves into a box that already holds one.
          const goal = box - (electrons === 8 ? 1 : 2);
          return [
            { up: true, at: [here, 0] },
            { up: false, at: [0, slots[goal](false)] },
          ];
        });
        const gifts: Spin[] = mix.flatMap((slot, i) =>
          [true, false].map((up): Spin => {
            const [x, y, z] = slots[slot](up);
            return {
              up,
              color: GIFT,
              at: [0, [x, 2.9 - (i % 2) * 0.12, 0.6], [x, y, z]],
            };
          }),
        );
        const run = spins(kit, [...list, ...gifts], size / 0.62);
        const body = kit.group([0, 1.62, 0]);
        kit.ion(metal[0], metal[1], 0.42, body);
        const balls = dirs.map(() =>
          coordinated(kit, ligand[0], ligand[1], 0.3, body),
        );
        const sticks = dirs.map(() => bond(kit, body, GIFT, 0.06));
        kit.label(formula, [2.75, 1.25, 0.2], { steps: [3], tone: metal[1] });
        return ({ t }, u) => {
          run(u);
          bars.forEach((bar) => {
            bar.visible = u > 1.6;
          });
          const near = smooth(u, 1.1, 2.1);
          body.rotation.set(0.36, 0.5 + Math.sin(t * 0.5) * 0.3, 0);
          balls.forEach((ball, i) => {
            const [x, y, z] = dirs[i];
            const far = 1.95 - near * 0.83;
            ball.position.set(
              x * far * (1 + 0.35 * (1 - near)),
              y * far * (0.55 + 0.45 * near),
              z * far,
            );
            sticks[i].set([0, 0, 0], ball.position, near > 0.85);
          });
        };
      },
    });
  }),
});

export default function ValenceBond() {
  return <Stage lab={lab} about={ABOUT["valence-bond"]} />;
}
