"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { board } from "../../chemical-kinetics/3d-models/parts";
import {
  blob,
  boxes,
  D_BOX,
  hund,
  S_BOX,
  SERIES,
  shade,
  spins,
} from "../../inorganic/3d-models/orbitals";
import { processLab, reaction, stand } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
/** NCERT oxidation states. The second list holds the most common ones. */
const STATES: [number[], number[]][] = [
  [[3], [3]],
  [[2, 3, 4], [4]],
  [[2, 3, 4, 5], [5]],
  [
    [2, 3, 4, 5, 6],
    [3, 6],
  ],
  [
    [2, 3, 4, 5, 6, 7],
    [2, 7],
  ],
  [
    [2, 3, 4, 6],
    [2, 3],
  ],
  [
    [2, 3, 4],
    [2, 3],
  ],
  [[2, 3, 4], [2]],
  [[1, 2], [2]],
  [[2], [2]],
];
const COMMON = "#C0222E";
const RARE = "#8FB4E8";
/** Colour of manganese in each oxidation state. */
const PAINT = ["#A2788F", "#EBA9BC", "#6B4A34", "#1E8E4E", "#8E2390"];

export const lab = processLab({
  title: "Variable Oxidation States",
  badge: "3.5, 3.7, 5.6 · Sc TO Zn",
  view: { position: [0.1, 3.4, 9.7], target: [0, 2.05, 0] },
  modes: [
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "map",
      label: "Map of the series",
      steps: [
        {
          f: 0,
          title: "Each ball is one oxidation state",
          text: "Read upward from +1 to +7. Red balls are the most common states of that metal.",
        },
        {
          f: 1,
          title: "A tower with its peak at manganese",
          text: "Up to Mn, the highest state equals all the 4s and 3d electrons added together. After Mn, electrons pair up and fewer can take part.",
          equation: "Mn: 2 + 5 = 7, highest state +7",
        },
      ],
      legend: [
        [COMMON, "Common state"],
        [RARE, "Less common state"],
      ],
      takeaway:
        "Oxidation states differ by one because d electrons are lost one at a time. Sc shows only +3 and Zn only +2.",
      extra(kit) {
        const panel = board(kit, [-3.75, 0.7, -0.5], 7.6, 3.35, [
          "Metal",
          "State",
        ]);
        const up = (n: number) => n * 0.43 + 0.24;
        [1, 2, 3, 4, 5, 6, 7].forEach((n) =>
          kit.text(`+${n}`, 0.5, "#64748B", [-0.18, up(n), 0.1], panel),
        );
        const balls = STATES.flatMap(([all, common], i) => {
          const x = 0.42 + i * 0.75;
          kit.text(SERIES[i].x, 0.66, "#334155", [x, 0.24, 0.12], panel);
          return all.map((n) => {
            const size = common.includes(n) ? 0.21 : 0.165;
            const color = common.includes(n) ? COMMON : RARE;
            return {
              size,
              top: n === Math.max(...all),
              ...blob(kit, "", color, size, [x, up(n), 0.15], panel),
            };
          });
        });
        return ({ t }, u) =>
          balls.forEach(({ set, size, top }) =>
            set(size * (u > 0.5 && top ? 1.14 + 0.09 * Math.sin(t * 4) : 1)),
          );
      },
    }),
    reaction({
      ...none,
      final: 4,
      id: "manganese",
      label: "Manganese, step by step",
      steps: [
        {
          f: 0,
          title: "Manganese metal, state 0",
          text: "Seven electrons can take part in bonding: two in 4s and five in 3d.",
          equation: "Mn: 3d⁵ 4s²",
        },
        {
          f: 1,
          title: "+2: the 4s electrons go first",
          text: "The half-filled 3d⁵ is left, which is very stable. Mn²⁺ salts are pale pink.",
          equation: "Mn²⁺, as in MnSO₄",
        },
        {
          f: 2,
          title: "+4: two d electrons are used",
          text: "This is the brown solid manganese dioxide.",
          equation: "MnO₂",
        },
        {
          f: 3,
          title: "+6: one d electron is left",
          text: "The manganate ion is green.",
          equation: "MnO₄²⁻",
        },
        {
          f: 4,
          title: "+7: every electron is used",
          text: "The permanganate ion is deep purple. No more electrons are available, so +7 is the highest state.",
          equation: "MnO₄⁻",
        },
      ],
      legend: [
        [D_BOX, "3d orbitals"],
        [S_BOX, "4s orbital"],
        ["#1E8E4E", "Manganate, +6"],
        ["#8E2390", "Permanganate, +7"],
      ],
      takeaway:
        "In +4 and above the electrons are shared with oxygen, not fully given away.",
      extra(kit) {
        stand(kit, -2.1, "Manganese", undefined, 1.4);
        const ball = blob(kit, "Mn", PAINT[0], 0.98, [-2.1, 1.6, 0]);
        const d = boxes(kit, { at: [1.7, 3.35, 0], size: 0.68 });
        const s = boxes(kit, {
          at: [1.7, 1.95, 0],
          count: 1,
          size: 0.68,
          color: S_BOX,
        });
        kit.label("3d", [-0.45, 3.35, 0.2], { tone: D_BOX });
        kit.label("4s", [0.95, 1.95, 0.2], { tone: S_BOX });
        const leave = (slot: V3, when: number, k: number) => [
          ...Array.from({ length: when }, () => slot),
          [-0.75 - k * 0.3, 3.2 + k * 0.3, 0.6] as V3,
          0 as const,
        ];
        // Electrons leave 4s first, then 3d from the right.
        const run = spins(
          kit,
          [
            ...hund(5).map(([i]) => ({
              up: true,
              at: leave(d(i, true), [4, 3, 3, 2, 2][i], i % 2),
            })),
            { up: true, at: leave(s(0, true), 1, 0) },
            { up: false, at: leave(s(0, false), 1, 1) },
          ],
          1.1,
        );
        ["0", "+2", "+4", "+6", "+7"].forEach((state, i) =>
          kit.label(`Oxidation state ${state}`, [-2.1, 3.05, 0.3], {
            steps: [i],
            tone: PAINT[i],
          }),
        );
        return (_, u) => {
          run(u);
          ball.set(0.98 - u * 0.05, shade(PAINT, u));
        };
      },
    }),
  ],
});

export default function OxidationStates() {
  return <Stage lab={lab} about={ABOUT["oxidation-states"]} />;
}
