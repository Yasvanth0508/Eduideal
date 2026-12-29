"use client";

import React from "react";
import {
  clamp,
  column,
  flow,
  INK,
  num,
  Stage,
  type Lab,
} from "../../shared/lab";

const MAINS = 220;
const ratings = (v: Record<string, number>) => [v.p1, v.p2, v.p3];
const used = (mode: string, v: Record<string, number>) => {
  const rated = ratings(v);
  if (mode === "parallel") return rated;
  const ohms = rated.map((p) => (MAINS * MAINS) / p);
  const current = MAINS / (ohms[0] + ohms[1] + ohms[2]);
  return ohms.map((r) => current * current * r);
};
const X = [-2.3, 0, 2.3];

const lab: Lab = {
  title: "Battle of the Bulbs",
  badge: "Which one is brightest?",
  view: { position: [0.3, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [1, 2, 3].map((n, i) => ({
    id: `p${n}`,
    label: `Rating of bulb ${n}`,
    unit: "W",
    min: 15,
    max: 200,
    step: 5,
    initial: [25, 60, 100][i],
  })),
  readouts: (v, mode) => {
    const power = used(mode, v);
    return [
      [
        "Resistance V² / P",
        ratings(v)
          .map((p) => num((MAINS * MAINS) / p, 0))
          .join(", ") + " Ω",
      ],
      ["Power really used", power.map((p) => num(p, 1)).join(", ") + " W"],
      ["Total power", `${num(power[0] + power[1] + power[2], 1)} W`],
    ];
  },
  modes: [
    {
      id: "series",
      label: "In series",
      steps: [
        {
          title: "Same current for all",
          text: "Bulbs of 25 W, 60 W and 100 W share one path on 220 V. Which one wins? Look at the light.",
          set: { p1: 25, p2: 60, p3: 100 },
        },
        {
          title: "The 25 W bulb wins",
          text: "A low rating means a high resistance. With the same current, the largest resistance uses the most power.",
          equation: "P' = I² R and R = V² / P",
        },
        {
          title: "The total is small",
          text: "Together they use less than the smallest rating.",
          equation: "1/P = 1/P₁ + 1/P₂ + 1/P₃",
        },
        {
          title: "Equal bulbs",
          text: "Three equal bulbs glow equally and together use only one third of one rating.",
          equation: "P_eff = P / N",
          set: { p1: 60, p2: 60, p3: 60 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.heat, "Power used"],
      ],
      takeaway: "In series the bulb with the lowest rating glows brightest.",
    },
    {
      id: "parallel",
      label: "In parallel",
      steps: [
        {
          title: "Same voltage for all",
          text: "Now each bulb is joined directly to 220 V, as in a house.",
          set: { p1: 25, p2: 60, p3: 100 },
        },
        {
          title: "The 100 W bulb wins",
          text: "With the same voltage, the smallest resistance takes the largest current and uses the most power.",
          equation: "P = V² / R",
        },
        {
          title: "Ratings add up",
          text: "Every bulb uses its full rating.",
          equation: "P = P₁ + P₂ + P₃",
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.heat, "Power used"],
      ],
      takeaway:
        "In parallel the bulb with the highest rating glows brightest. House wiring is parallel.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 2.6);
    const bulbs = X.map((x) => {
      const bulb = kit.bulb([x, 2.55, 0]);
      bulb.group.scale.setScalar(1.35);
      return bulb;
    });
    const bars = X.map((x) =>
      column(kit, [x + 0.72, 0.5, 0.4], 1.5, INK.heat, 0.15),
    );
    const names = X.map((x) => kit.label("", [x, 4.02, 0], { tone: INK.gold }));
    const powers = X.map((x) =>
      kit.label("", [x + 0.35, 0.2, 0.7], { tone: INK.heat }),
    );
    kit.supply([-0.0, 0.75, -1.1]).scale.setScalar(0.9);
    kit.label("220 V mains", [0, 1.55, -1.1]);
    const runs =
      mode === "series"
        ? [
            flow(
              kit,
              kit.wire([
                [-0.54, 1.15, -1.1],
                [-0.54, 1.75, -0.8],
                [-3.6, 1.75, -0.6],
                [-3.6, 2.45, 0],
                [3.6, 2.45, 0],
                [3.6, 1.75, -0.6],
                [0.54, 1.75, -0.8],
                [0.54, 1.15, -1.1],
              ]),
              34,
            ),
          ]
        : X.map((x) => {
            kit.wire(
              [
                [-0.54, 1.15, -1.1],
                [-0.54, 1.62, -1.1],
                [x - 0.35, 1.62, -0.7],
                [x - 0.35, 2.3, -0.05],
                [x - 0.12, 2.42, 0],
              ],
              "#475569",
              0.035,
            );
            const curve = kit.path([
              [-0.54, 1.2, -1.05],
              [-0.54, 1.62, -1],
              [x - 0.35, 1.68, -0.62],
              [x - 0.35, 2.3, 0],
              [x, 2.5, 0.1],
              [x + 0.35, 2.3, 0],
              [x + 0.35, 1.68, -0.62],
              [0.54, 1.62, -1],
              [0.54, 1.2, -1.05],
            ]);
            kit.wire(
              [
                [0.54, 1.15, -1.1],
                [0.54, 1.62, -1.1],
                [x + 0.35, 1.62, -0.7],
                [x + 0.35, 2.3, -0.05],
                [x + 0.12, 2.42, 0],
              ],
              "#475569",
              0.035,
            );
            return flow(kit, curve, 11);
          });
    return ({ dt, v }) => {
      const rated = ratings(v);
      const power = used(mode, v);
      power.forEach((p, i) => {
        bulbs[i].set(clamp(p / (mode === "series" ? 15 : 110)));
        bars[i](p / (mode === "series" ? 22 : 200));
        names[i](
          `${num(rated[i], 0)} W · ${num((MAINS * MAINS) / rated[i], 0)} Ω`,
        );
        powers[i](`uses ${num(p, 1)} W`);
      });
      if (mode === "series") {
        const current = (power[0] + power[1] + power[2]) / MAINS;
        runs[0](dt, current * 0.5);
      } else runs.forEach((run, i) => run(dt, (rated[i] / MAINS) * 0.4));
    };
  },
};

export default function BulbBattle() {
  return <Stage lab={lab} />;
}
