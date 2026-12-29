"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import { gauge } from "../../chemical-kinetics/3d-models/parts";
import {
  between,
  blob,
  boxes,
  D_BOX,
  DOWN,
  hund,
  S_BOX,
  SERIES,
  spins,
  UP,
} from "../../inorganic/3d-models/orbitals";
import type { Spin } from "../../inorganic/3d-models/orbitals";
import {
  columns,
  processLab,
  reaction,
  stand,
} from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const ENERGY = "#8B3FD9";
/** First ionisation enthalpies in kJ/mol, Sc to Zn (NCERT). */
const FIRST = [631, 656, 650, 653, 717, 762, 758, 736, 745, 906];
const metal = (symbol: string) => SERIES.find(({ x }) => x === symbol)!;

/** Two metals side by side that lose the same number of electrons. */
function pull(
  symbols: [string, string],
  counts: { d: [number, number]; s: [number, number] },
  /** For each metal: electron that leaves in each frame, as d or s with an index. */
  leaving: ["d" | "s", number][][],
  energies: number[][],
  most: number,
) {
  return (
    kit: Parameters<NonNullable<Parameters<typeof reaction>[0]["extra"]>>[0],
  ) => {
    const parts = symbols.map((symbol, k) => {
      const x = k ? 2.05 : -2.05;
      stand(kit, x, symbol, undefined, 1.35);
      blob(kit, symbol, metal(symbol).color, 0.5, [x - 0.45, 1.4, 0]);
      const d = boxes(kit, { at: [x, 3.6, 0], size: 0.54 });
      const s = boxes(kit, {
        at: [x - 0.45, 2.55, 0],
        count: 1,
        size: 0.54,
        color: S_BOX,
      });
      const path = (kind: "d" | "s", i: number, slot: V3): Spin["at"] => {
        const when = leaving[k].findIndex(
          ([type, n]) => type === kind && n === i,
        );
        if (when < 0) return [slot];
        return [
          ...Array.from({ length: when + 1 }, () => slot),
          [x + 0.45, 2.65 - when * 0.2, 0.7],
          0,
        ];
      };
      const run = spins(
        kit,
        [
          ...hund(counts.d[k]).map(([box, up], i) => ({
            up,
            at: path("d", i, d(box, up)),
          })),
          ...Array.from({ length: counts.s[k] }, (_, i) => ({
            up: i === 0,
            at: path("s", i, s(0, i === 0)),
          })),
        ],
        0.9,
      );
      const meter = gauge(kit, [x + 1.05, 0.22, 0.1], 2.15, ENERGY, 0.2);
      return { run, meter, energy: energies[k] };
    });
    return (_: unknown, u: number) =>
      parts.forEach(({ run, meter, energy }) => {
        run(u);
        meter(between(energy, u) / most);
      });
  };
}

export const lab = processLab({
  title: "Ionisation Enthalpy",
  badge: "4.1–4.3 · PULLING ELECTRONS OUT",
  view: { position: [0.1, 3.5, 9.7], target: [0, 2.15, 0] },
  modes: [
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "trend",
      label: "First electron",
      steps: [
        {
          f: 0,
          title: "Energy to remove one electron",
          text: "The bars show the first ionisation enthalpy in kJ mol⁻¹. It rises slowly from left to right, with small ups and downs.",
          equation: "M(g) → M⁺(g) + e⁻",
        },
        {
          f: 1,
          title: "Chromium stays low",
          text: "Cr loses its single 4s electron and keeps a stable half-filled 3d⁵, so this step is easy.",
          equation: "3d⁵ 4s¹ → 3d⁵",
        },
        {
          f: 2,
          title: "Zinc is the highest",
          text: "Zn has full 3d¹⁰ and 4s² levels. Breaking this stable arrangement costs the most energy.",
          equation: "3d¹⁰ 4s² → 3d¹⁰ 4s¹",
        },
      ],
      legend: [
        [ENERGY, "First ionisation enthalpy"],
        ["#C0222E", "Metal to watch"],
      ],
      takeaway:
        "The trend is irregular because electrons rearrange between 4s and 3d. The 5d metals need more energy, as 4f electrons screen poorly.",
      extra(kit) {
        const show = columns(
          kit,
          SERIES.map(({ x }, i) => ({
            name: x,
            value: `${FIRST[i]}`,
            share: (FIRST[i] - 450) / 500,
            color: x === "Cr" || x === "Zn" ? "#C0222E" : ENERGY,
          })),
          { gap: 0.78, height: 2.9, radius: 0.23 },
        );
        const electrons = SERIES.map((_, i) => ({
          ball: kit.ion("−", "#FACC15", 0.15, undefined, "#713f12"),
          x: (i - 4.5) * 0.78,
          y: 0.95 + ((FIRST[i] - 450) / 500) * 2.9,
        }));
        return ({ t }, u) => {
          const grown = smooth(t, 0, 1.2);
          show(grown);
          electrons.forEach(({ ball, x, y }, i) => {
            const watched =
              (u > 0.5 && u < 1.5 && i === 3) || (u >= 1.5 && i === 9);
            ball.position.set(
              x,
              y + (watched ? 0.25 + 0.2 * Math.sin(t * 4) : 0),
              0.2,
            );
            ball.visible = grown > 0.95;
          });
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      id: "second",
      label: "Second electron: Cu and Zn",
      steps: [
        {
          f: 0,
          title: "Copper and zinc atoms",
          text: "Copper has one 4s electron. Zinc has two. The purple tube shows the energy each step needs.",
        },
        {
          f: 1,
          title: "First electron: copper is easier",
          text: "Copper loses its only 4s electron and keeps a full 3d¹⁰.",
          equation: "Cu 745, Zn 906 kJ mol⁻¹",
        },
        {
          f: 2,
          title: "Second electron: copper is harder",
          text: "Now copper must break its stable full 3d¹⁰. Zinc just loses its second 4s electron.",
          equation: "Cu 1958, Zn 1734 kJ mol⁻¹",
        },
      ],
      legend: [
        [D_BOX, "3d orbitals"],
        [S_BOX, "4s orbital"],
        [ENERGY, "Energy for this step"],
      ],
      takeaway:
        "Breaking a full d¹⁰ level is costly. This is one reason why Cu²⁺/Cu has a positive electrode potential.",
      extra: pull(
        ["Cu", "Zn"],
        { d: [10, 10], s: [1, 2] },
        [
          [
            ["s", 0],
            ["d", 9],
          ],
          [
            ["s", 1],
            ["s", 0],
          ],
        ],
        [
          [0, 745, 1958],
          [0, 906, 1734],
        ],
        2100,
      ),
    }),
    reaction({
      ...none,
      final: 1,
      id: "third",
      label: "Third electron: Mn and Fe",
      steps: [
        {
          f: 0,
          title: "Start from the +2 ions",
          text: "Mn²⁺ is 3d⁵, with one electron in every box. Fe²⁺ is 3d⁶, with one extra paired electron.",
        },
        {
          f: 1,
          title: "Iron gives it up more easily",
          text: "Fe²⁺ loses the extra electron and becomes half filled. Mn²⁺ must break its half-filled level, which costs more energy.",
          equation: "Mn²⁺ 3260, Fe²⁺ 2962 kJ mol⁻¹",
        },
      ],
      legend: [
        [UP, "Spin up"],
        [DOWN, "Spin down"],
        [ENERGY, "Energy for this step"],
      ],
      takeaway:
        "That is why Fe³⁺ is common while Mn³⁺ is rare: 3d⁵ is an extra stable arrangement.",
      extra: pull(
        ["Mn", "Fe"],
        { d: [5, 6], s: [0, 0] },
        [[["d", 4]], [["d", 5]]],
        [
          [0, 3260],
          [0, 2962],
        ],
        3500,
      ),
    }),
  ],
});

export default function IonisationEnergy() {
  return <Stage lab={lab} about={ABOUT["ionisation-energy"]} />;
}
