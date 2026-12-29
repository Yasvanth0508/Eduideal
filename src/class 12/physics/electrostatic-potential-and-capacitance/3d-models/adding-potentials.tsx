"use client";

import React from "react";
import {
  charge,
  INK,
  num,
  rod,
  signed,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";

const P: V3 = [-1.3, 3.15, 0];
const PLACES: V3[] = [
  [-3.5, 1.1, 0.2],
  [-1.5, 0.75, 0.6],
  [0.8, 1.35, 0],
];
const METRE = 10;
const gap = (i: number) =>
  Math.hypot(PLACES[i][0] - P[0], PLACES[i][1] - P[1], PLACES[i][2] - P[2]) /
  METRE;
const list = (v: Record<string, number>) =>
  [v.q1, v.q2, v.q3].map((q, i) => (9 * q) / gap(i));

const lab: Lab = {
  title: "Adding Potentials Like Money",
  badge: "V = k Σ q / r",
  view: { position: [0.3, 3.1, 9.2], target: [0, 1.95, 0] },
  controls: [1, 2, 3].map((n, i) => ({
    id: `q${n}`,
    label: `Charge q${"₁₂₃"[i]}`,
    unit: "nC",
    min: -5,
    max: 5,
    step: 0.5,
    initial: [4, 0, 0][i],
  })),
  readouts: (v) => {
    const parts = list(v);
    return [
      ...parts.map((value, i): [string, string] => [
        `V${"₁₂₃"[i]} (r = ${num(gap(i) * 100, 0)} cm)`,
        `${num(value, 0)} V`,
      ]),
      ["Total at P", `${num(parts[0] + parts[1] + parts[2], 0)} V`],
    ];
  },
  modes: [
    {
      id: "sum",
      label: "Three charges",
      steps: [
        {
          title: "One charge, one potential",
          text: "Only q₁ is present. It gives the point P a positive potential.",
          equation: "V₁ = k q₁ / r₁",
          set: { q1: 4, q2: 0, q3: 0 },
        },
        {
          title: "Add a second charge",
          text: "q₂ is negative, so it lowers the potential at P. The bars show each share with its sign.",
          set: { q2: -3 },
        },
        {
          title: "Add a third",
          text: "The total is a plain sum. There are no arrows and no angles, because potential is a scalar.",
          equation: "V = k (q₁/r₁ + q₂/r₂ + q₃/r₃)",
          set: { q3: 2 },
        },
        {
          title: "Make it zero",
          text: "Positive and negative shares can cancel. Then V is zero although charges are all around.",
          set: { q1: 3, q2: -4, q3: 1.5 },
        },
      ],
      legend: [
        [INK.positive, "Positive charge or share"],
        [INK.negative, "Negative charge or share"],
        ["#16A34A", "Point P"],
      ],
      takeaway:
        "Add potentials as numbers with their signs. Fields must be added as vectors.",
    },
  ],
  build(kit) {
    kit.shadow(-1.3, 0, 6, 2.8);
    const point = kit.ion("P", "#16A34A", 0.25);
    point.position.set(...P);
    const balls = PLACES.map((at, i) => {
      const ball = charge(kit, 0.32);
      ball.group.position.set(...at);
      kit.cylinder(0.04, at[1] - 0.05, kit.material("#CBD5E1"), [
        at[0],
        at[1] / 2,
        at[2],
      ]);
      const name = kit.label("", [at[0], at[1] - 0.62, at[2] + 0.3]);
      const line = rod(kit, "#94A3B8", 0.02);
      const pulse = kit.ion("", INK.gold, 0.07);
      return { ball, name, line, pulse, at, i };
    });
    const bars = [1.65, 2.25, 2.85].map((x) =>
      signed(kit, [x, 2, 0], 1.45, { radius: 0.18 }),
    );
    const total = signed(kit, [3.6, 2, 0], 1.45, {
      radius: 0.24,
      up: "#16A34A",
      down: "#0F766E",
    });
    ["V₁", "V₂", "V₃"].forEach((name, i) =>
      kit.text(name, 0.55, INK.dark, [1.65 + i * 0.6, 0.35, 0.3]),
    );
    kit.text("sum", 0.62, "#16A34A", [3.6, 0.35, 0.3]);
    return ({ t, v }) => {
      const charges = [v.q1, v.q2, v.q3];
      const parts = list(v);
      balls.forEach(({ ball, name, line, pulse, at, i }) => {
        const q = charges[i];
        const on = Math.abs(q) > 0.15;
        ball.group.scale.setScalar(0.55 + Math.abs(q) * 0.1);
        ball.set(on ? Math.sign(q) : 0);
        name(`q${"₁₂₃"[i]} = ${num(q, 1)} nC`);
        line(at, P, on);
        const u = (t * 0.5 + i * 0.3) % 1;
        pulse.visible = on;
        pulse.position.set(
          at[0] + (P[0] - at[0]) * u,
          at[1] + (P[1] - at[1]) * u,
          at[2] + (P[2] - at[2]) * u,
        );
      });
      parts.forEach((value, i) => bars[i](value / 220));
      total((parts[0] + parts[1] + parts[2]) / 220);
    };
  },
};

export default function AddingPotentials() {
  return <Stage lab={lab} />;
}
