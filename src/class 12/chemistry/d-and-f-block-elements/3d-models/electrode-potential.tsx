"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import { smooth } from "../../electrochemistry/3d-models/kit";
import {
  between,
  blob,
  signed,
  waterShell,
} from "../../inorganic/3d-models/orbitals";
import {
  ATOM,
  HEAT,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const LIFT = "#8B3FD9";
const WATER = "#2F8FD8";
/** NCERT values in kJ/mol: atomisation, IE1 + IE2, hydration of M2+. */
const METALS = [
  {
    x: "Cu",
    color: "#C8713A",
    place: -1.95,
    sub: 339,
    ion: 2703,
    hyd: -2121,
    net: "+921",
  },
  {
    x: "Zn",
    color: "#71839B",
    place: 1.95,
    sub: 130,
    ion: 2640,
    hyd: -2059,
    net: "+711",
  },
];
const SCALE = 0.98 / 1000;
const BASE = 0.5;
/** E° of M2+/M in volts, Ti to Zn. */
const VOLTS: [string, number][] = [
  ["Ti", -1.63],
  ["V", -1.18],
  ["Cr", -0.9],
  ["Mn", -1.18],
  ["Fe", -0.44],
  ["Co", -0.28],
  ["Ni", -0.25],
  ["Cu", 0.34],
  ["Zn", -0.76],
];

export const lab = processLab({
  title: "Electrode Potential Energy Cycle",
  badge: "5.1–5.3 · WHY COPPER IS DIFFERENT",
  view: { position: [0.1, 3.5, 9.6], target: [0, 2.1, 0] },
  modes: [
    reaction({
      ...none,
      final: 3,
      id: "cycle",
      label: "From metal to ion in water",
      steps: [
        {
          f: 0,
          title: "Start with the solid metal",
          text: "We take copper and zinc from solid metal to M²⁺ ions in water. Height shows energy.",
          equation: "M(s) → M²⁺(aq) + 2e⁻",
        },
        {
          f: 1,
          title: "Pull out one atom",
          text: "Sublimation breaks the metallic bonds. Copper needs more energy because its atoms are held more strongly.",
          equation: "Cu 339, Zn 130 kJ mol⁻¹",
        },
        {
          f: 2,
          title: "Remove two electrons",
          text: "Ionisation is the big climb. Both metals need a large amount of energy.",
          equation: "Cu 2703, Zn 2640 kJ mol⁻¹",
        },
        {
          f: 3,
          title: "Water pulls the ion down",
          text: "Water molecules surround the ion and release energy. Copper still ends higher than zinc, so its ions form less easily.",
          equation: "Net: Cu 921, Zn 711 kJ mol⁻¹",
        },
      ],
      legend: [
        [HEAT, "Sublimation"],
        [LIFT, "Ionisation, IE₁ + IE₂"],
        [WATER, "Hydration, energy released"],
      ],
      takeaway:
        "For copper, hydration energy cannot repay the cost of atomisation and ionisation. So E° of Cu²⁺/Cu is +0.34 V.",
      extra(kit) {
        const runs = METALS.map(
          ({ x: symbol, color, place, sub, ion, hyd, net }) => {
            // A small block of metal.
            for (let i = 0; i < 6; i++)
              kit
                .ion("", color, 0.25)
                .position.set(
                  place + ((i % 3) - 1) * 0.46,
                  0.26,
                  i < 3 ? 0.55 : 0.1,
                );
            const heights = [0, sub, sub + ion, sub + ion + hyd].map(
              (energy) => BASE + 0.2 + energy * SCALE,
            );
            const bar = (
              tone: string,
              at: number,
              from: number,
              to: number,
            ) => {
              const mesh = kit.box(
                [0.3, 1, 0.3],
                kit.material(tone, { roughness: 0.4 }),
                [place + at, 0, -0.15],
              );
              return (part: number) => {
                const now = Math.max(0.001, Math.abs(to - from) * part);
                mesh.visible = part > 0.01;
                mesh.scale.y = now;
                mesh.position.y = from + (Math.sign(to - from) * now) / 2;
              };
            };
            // Thin line at the level of the solid metal.
            kit.box([3.1, 0.03, 0.03], kit.material("#94A3B8"), [
              place - 0.1,
              heights[0],
              -0.35,
            ]);
            const bars = [
              bar(HEAT, -1.5, heights[0], heights[1]),
              bar(LIFT, -1.12, heights[1], heights[2]),
              bar(WATER, 1.15, heights[2], heights[3]),
            ];
            const ball = blob(kit, symbol, color, 0.42, [
              place,
              heights[0],
              0.4,
            ]);
            const water = waterShell(kit, 6, ATOM.water, ball.group);
            const free = [0, 1].map(() =>
              kit.ion("−", "#FACC15", 0.15, undefined, "#713f12"),
            );
            kit.label(`${symbol}²⁺`, [0, -0.6, 0.4], {
              steps: [2],
              parent: ball.group,
              tone: color,
            });
            kit.label(`Net ${net} kJ`, [place, 2.45, 0.4], {
              steps: [3],
              tone: color,
            });
            return { heights, bars, ball, water, free, place };
          },
        );
        return ({ t }, u) =>
          runs.forEach(({ heights, bars, ball, water, free, place }) => {
            const y = between(heights, u);
            ball.group.position.set(place, y, 0.4);
            ball.set(between([0.42, 0.42, 0.32, 0.32], u));
            bars.forEach((set, i) => set(smooth(u, i + 0.05, i + 0.95)));
            water(smooth(u, 2.1, 2.9), 0.52, t);
            free.forEach((electron, i) => {
              const go = smooth(u, 1.2, 2);
              const side = i ? 1 : -1;
              electron.visible = u > 1.1 && u < 2.7;
              electron.position.set(
                place + side * (0.35 + go * 0.35),
                y + go * 0.35 + 0.05 * Math.sin(t * 3 + i),
                0.6,
              );
            });
          });
      },
    }),
    reaction({
      ...none,
      final: 1,
      still: true,
      id: "values",
      label: "E° of the 3d metals",
      steps: [
        {
          f: 0,
          title: "Only copper stands above zero",
          text: "Bars below the line mean the metal gives electrons more easily than hydrogen does. Copper is the only one above it.",
          equation: "E° (Cu²⁺/Cu) = +0.34 V",
        },
        {
          f: 1,
          title: "Why the pattern is uneven",
          text: "Mn²⁺ with 3d⁵ and Zn²⁺ with 3d¹⁰ are extra stable, so their values are more negative than the trend suggests.",
        },
      ],
      legend: [
        ["#2F6FE0", "Below zero"],
        ["#C0222E", "Above zero"],
        ["#16A34A", "Extra stable M²⁺"],
      ],
      takeaway:
        "Metals with a negative E° can release hydrogen from dilute acid. Copper cannot.",
      extra(kit) {
        const show = signed(
          kit,
          VOLTS.map(([name, volt]) => ({
            name,
            size: volt,
            value: `${volt > 0 ? "+" : "−"}${Math.abs(volt).toFixed(2)}`,
            color:
              volt > 0
                ? "#C0222E"
                : name === "Mn" || name === "Zn"
                  ? "#16A34A"
                  : "#2F6FE0",
          })),
          { gap: 0.82, zero: 3.25, scale: 1.5 },
        );
        return ({ t }) => show(smooth(t, 0, 1.4));
      },
    }),
  ],
});

export default function ElectrodePotential() {
  return <Stage lab={lab} about={ABOUT["electrode-potential"]} />;
}
