"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { noise, type V3 } from "../../electrochemistry/3d-models/kit";
import { board, tube } from "../../chemical-kinetics/3d-models/parts";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  between,
  blob,
  PROTON,
  shell,
} from "../../inorganic/3d-models/orbitals";
import { processLab, reaction } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const FOUR_F = "#7C3AED";
const OUTER = "#E9A20B";
/** Ln3+ radii in picometres (NCERT). */
const IONS: [string, number][] = [
  ["La", 106],
  ["Ce", 103],
  ["Pr", 101],
  ["Nd", 99],
  ["Pm", 98],
  ["Sm", 96],
  ["Eu", 95],
  ["Gd", 94],
  ["Tb", 92],
  ["Dy", 91],
  ["Ho", 89],
  ["Er", 88],
  ["Tm", 87],
  ["Yb", 86],
  ["Lu", 85],
];
/** Radii of three groups, 3d, 4d and 5d member. */
const GROUPS: [string, number, string][][] = [
  [
    ["Ti", 147, "#94A3B8"],
    ["Zr", 160, "#4F8FC0"],
    ["Hf", 159, "#C0222E"],
  ],
  [
    ["V", 135, "#94A3B8"],
    ["Nb", 147, "#4F8FC0"],
    ["Ta", 147, "#C0222E"],
  ],
];

export const lab = processLab({
  title: "Lanthanoid Contraction",
  badge: "3.3, 10.1 · POOR 4f SCREENING",
  view: { position: [0.1, 3.4, 9.6], target: [0, 2.05, 0] },
  modes: [
    reaction({
      ...none,
      final: 2,
      id: "shield",
      label: "Why atoms shrink",
      steps: [
        {
          f: 0,
          title: "Lanthanum, before the 4f level fills",
          text: "57 protons pull on the outer 6s electrons, shown in yellow.",
        },
        {
          f: 1,
          title: "Add 14 protons and 14 electrons",
          text: "The new electrons go into 4f orbitals. These are spread out and have gaps, so they are a leaky screen.",
          equation: "4f⁰ → 4f¹⁴",
        },
        {
          f: 2,
          title: "The outer shell is pulled in",
          text: "The pull of the 14 extra protons passes through the leaky screen. The outer electrons move closer to the nucleus.",
          equation: "Z_eff increases, radius decreases",
        },
      ],
      legend: [
        [PROTON, "Nucleus and its pull"],
        [FOUR_F, "4f electrons"],
        [OUTER, "Outer 6s electrons"],
      ],
      takeaway:
        "4f electrons screen poorly. The steady decrease in size from La to Lu is called lanthanoid contraction.",
      extra(kit) {
        const center = kit.group([0, 2.25, 0]);
        const core = blob(kit, "+", PROTON, 0.36, [0, 0, 0], center);
        const cloud = Array.from({ length: 14 }, (_, i) => {
          const angle = (i / 14) * Math.PI * 2;
          return {
            ball: kit.ion("", FOUR_F, 0.115, center),
            angle,
            far: 0.78 + 0.16 * (i % 2),
          };
        });
        const outer = shell(kit, OUTER, 2, 0.15, center);
        const pulls = Array.from({ length: 12 }, () =>
          kit.ion("", "#F08A8F", 0.055, center),
        );
        kit.label("57 protons", [0, 0.2, 0.4], { steps: [0], tone: PROTON });
        kit.label("71 protons", [0, 0.2, 0.4], { steps: [1, 2], tone: PROTON });
        kit.label("Old size", [1.95, 3.75, 0], { steps: [2], tone: "#94A3B8" });
        const old = shell(kit, "#CBD5E1", 0, 0.1, center);
        return ({ t }, u) => {
          core.set(between([0.34, 0.44, 0.44], u));
          old.set(1.85, 0, 0);
          old.group.visible = u > 1.02;
          const count = between([0, 14, 14], u);
          cloud.forEach(({ ball, angle, far }, i) => {
            const turn = angle + t * 0.25;
            ball.position.set(Math.cos(turn) * far, Math.sin(turn) * far, 0.05);
            grow(ball, Math.max(0, Math.min(1, count - i)));
          });
          const size = between([1.85, 1.85, 1.38], u);
          outer.set(size, 2, t, -0.06);
          pulls.forEach((ball, i) => {
            const lane = (i % 6) / 6 + 0.04;
            const angle = lane * Math.PI * 2;
            const trip =
              1 - ((t * 0.5 + (i > 5 ? 0.5 : 0) + noise(i) * 0.2) % 1);
            const reach = 0.42 + trip * (size - 0.5);
            ball.position.set(
              Math.cos(angle) * reach,
              Math.sin(angle) * reach,
              0.1,
            );
            grow(ball, i < 6 || u > 0.6 ? 1 : 0);
          });
        };
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "series",
      label: "La³⁺ to Lu³⁺",
      steps: [
        {
          f: 0,
          title: "Fifteen ions, one smooth fall",
          text: "Each step to the right adds one proton and one 4f electron. The ion becomes slightly smaller every time.",
          equation: "La³⁺ 106 pm → Lu³⁺ 85 pm",
        },
        {
          f: 1,
          title: "Neighbours are nearly the same size",
          text: "One step changes the radius by only 1 to 3 pm. This is why the lanthanoids behave alike and are hard to separate.",
        },
      ],
      legend: [
        [FOUR_F, "Ln³⁺ ion"],
        ["#C0222E", "Radius graph, in pm"],
      ],
      takeaway:
        "The total contraction over the whole series is about 20 pm. Actinoids contract even more, because 5f electrons screen even less.",
      extra(kit) {
        const panel = board(kit, [-3.9, 0.75, -0.5], 7.8, 3, [
          "Atomic number →",
          "pm",
        ]);
        const spot = (i: number): V3 => [
          0.52 + i * 0.5,
          0.45 + ((IONS[i][1] - 83) / 23) * 2.2,
          0,
        ];
        tube(
          kit,
          IONS.map((_, i) => spot(i)),
          "#C0222E",
          0.035,
          panel,
        );
        const balls = IONS.map(([name, radius], i) => {
          const [x, y] = spot(i);
          const size = 0.18 + ((radius - 85) / 21) * 0.11;
          if (i % 2 === 0)
            kit.text(
              `${radius}`,
              0.72,
              "#334155",
              [x, y + size + 0.22, 0.5],
              panel,
            );
          const shadeOf = `hsl(${262 + i * 4}, 58%, ${46 + (i % 2) * 5}%)`;
          return {
            size,
            ...blob(kit, name, shadeOf, size, [x, y, 0.3], panel),
          };
        });
        return ({ t }, u) =>
          balls.forEach(({ set, size }, i) => {
            const pair = u > 0.5 && (i === 6 || i === 7);
            set(size * (pair ? 1.12 + 0.06 * Math.sin(t * 4) : 1));
          });
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "twins",
      label: "4d and 5d twins",
      steps: [
        {
          f: 0,
          title: "3d to 4d: the atom grows",
          text: "Going down a group adds a new shell. Zirconium is larger than titanium, as expected.",
        },
        {
          f: 1,
          title: "4d to 5d: almost no change",
          text: "Before 5d fills, the 4f level fills and shrinks the atom. This cancels the growth from the new shell.",
          equation: "Zr 160 pm ≈ Hf 159 pm",
        },
      ],
      legend: [
        ["#94A3B8", "3d metal"],
        ["#4F8FC0", "4d metal"],
        ["#C0222E", "5d metal"],
      ],
      takeaway:
        "Because Zr and Hf are the same size, they occur together in nature and are very hard to separate.",
      extra(kit) {
        const places = [-2.35, 0, 2.35];
        ["3d series", "4d series", "5d series"].forEach((word, i) =>
          kit.label(word, [places[i], 0.2, 0.9]),
        );
        const all = GROUPS.flatMap((row, r) =>
          row.map(([name, radius, color], i) => {
            const size = 0.42 + (radius - 135) * 0.0135;
            const y = r ? 1.15 : 3.05;
            kit.label(
              `${radius} pm`,
              [places[i] + size + 0.42, y + 0.35, 0.3],
              {
                tone: color,
              },
            );
            return {
              size,
              i,
              ...blob(kit, name, color, size, [places[i], y, 0]),
            };
          }),
        );
        const same = [3.05, 1.15].map((y) =>
          kit.text("=", 1.1, "#16A34A", [1.05, y, 0.3]),
        );
        return ({ t }, u) => {
          same.forEach(({ holder }) => (holder.visible = u > 0.5));
          all.forEach(({ set, size, i }) =>
            set(
              size * (u > 0.5 && i > 0 ? 1.03 + 0.03 * Math.sin(t * 3.5) : 1),
            ),
          );
        };
      },
    }),
  ],
});

export default function LanthanoidContraction() {
  return <Stage lab={lab} about={ABOUT["lanthanoid-contraction"]} />;
}
