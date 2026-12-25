"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, plot, Stage, type Lab } from "../../shared/lab";

const SETS: Record<
  string,
  { q1: number; q2: number; gap: number; zeros: [number, number] }
> = {
  first: { q1: 5, q2: -3, gap: 16, zeros: [10, 40] },
  second: { q1: 3, q2: -2, gap: 15, zeros: [9, 45] },
};
/** Potential in kV on the line, for charges in 10⁻⁸ C and distances in cm. */
const volts = (mode: string, x: number) => {
  const { q1, q2, gap } = SETS[mode];
  return (
    9 *
    (q1 / Math.max(0.01, Math.abs(x)) + q2 / Math.max(0.01, Math.abs(x - gap)))
  );
};
const probe = {
  id: "x",
  label: "Distance from the positive charge",
  unit: "cm",
  min: 1,
  max: 50,
  step: 0.5,
  initial: 4,
};
const steps = (mode: string) => {
  const { q1, q2, gap, zeros } = SETS[mode];
  const size = Math.abs(q2);
  return [
    {
      title: "Two unlike charges",
      text: `A charge of ${q1} × 10⁻⁸ C and one of −${size} × 10⁻⁸ C stand ${gap} cm apart. The curve shows the potential along their line. Slide the probe.`,
      set: { x: 4 },
    },
    {
      title: "First zero: between them",
      text: "The positive share and the negative share are equal here.",
      equation: `${q1} / x = ${size} / (${gap} − x), so x = ${zeros[0]} cm`,
      set: { x: zeros[0] },
    },
    {
      title: "In the well",
      text: "Close to the negative charge the potential is strongly negative.",
      set: { x: gap - 1.5 },
    },
    {
      title: "Second zero: outside",
      text: "Beyond the weaker charge the curve climbs back. The stronger positive charge is farther away, so the shares are equal again.",
      equation: `${q1} / x = ${size} / (x − ${gap}), so x = ${zeros[1]} cm`,
      set: { x: zeros[1] },
    },
  ];
};
const legend: [string, string][] = [
  [INK.positive, "Positive charge"],
  [INK.negative, "Negative charge"],
  [INK.voltage, "Potential along the line"],
  ["#16A34A", "Probe"],
];

const lab: Lab = {
  title: "Hunt for Zero Potential",
  badge: "V₁ + V₂ = 0",
  view: { position: [0.2, 3, 9.4], target: [0, 1.95, 0] },
  controls: [probe],
  readouts: ({ x }, mode) => {
    const { q1, q2, gap } = SETS[mode];
    const total = volts(mode, x);
    return [
      ["From the positive charge", `${num((9 * q1) / x, 2)} kV`],
      [
        "From the negative charge",
        Math.abs(x - gap) < 0.3
          ? "very large"
          : `${num((9 * q2) / Math.abs(x - gap), 2)} kV`,
      ],
      [
        "Total",
        Math.abs(x - gap) < 0.3
          ? "very large"
          : Math.abs(total) < 0.02
            ? "0: found it!"
            : `${num(total, 2)} kV`,
      ],
    ];
  },
  modes: [
    {
      id: "first",
      label: "5 and −3, 16 cm",
      steps: steps("first"),
      legend,
      takeaway:
        "On the line of two unlike charges there are two points of zero potential: one between them and one outside, near the weaker charge.",
    },
    {
      id: "second",
      label: "3 and −2, 15 cm",
      steps: steps("second"),
      legend,
      takeaway:
        "Use distances with a plus sign. Between the charges they add up to the gap. Outside they differ by the gap.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 2.4);
    const { q1, q2, gap, zeros } = SETS[mode];
    const graph = plot(
      kit,
      [-3.6, 0.8, 0],
      7.2,
      2.85,
      ["Distance along the line (cm)", "V (kV)"],
      [0, 52],
      [-9, 9],
    );
    const f = (x: number) => volts(mode, x);
    // Solid land above and below sea level makes the two shores easy to see.
    const land = kit.material("#F4A3A8");
    const sea = kit.material("#9CC0F5");
    for (let x = 1.4; x < 52; x += 1) {
      const value = Math.max(-9, Math.min(9, f(x)));
      const [px, top] = graph.place(x, value);
      const [, zero] = graph.place(x, 0);
      const height = Math.abs(top - zero);
      if (height < 0.015 || Math.abs(x - gap) < 0.5) continue;
      kit.box(
        [0.125, height, 0.55],
        value > 0 ? land : sea,
        [px, (top + zero) / 2, -0.32],
        graph.group,
      ).userData.lift = -0.6;
    }
    graph.curve(INK.voltage, 0.05)(f, "a", gap - 0.4, 0.5);
    graph.curve(INK.voltage, 0.05)(f, "b", 52, gap + 0.4);
    const ball = (x: number, q: number) => {
      const [px, py] = graph.place(x, 0);
      const ion = kit.ion(
        q > 0 ? "+" : "−",
        q > 0 ? INK.positive : INK.negative,
        0.2 + Math.abs(q) * 0.028,
        graph.group,
      );
      ion.position.set(px, py, 0.2);
      kit.label(
        `${num(q)} × 10⁻⁸ C`,
        [px + (q > 0 ? 0.35 : 0), py - 0.55 - (q > 0 ? 0 : 0.35), 0.3],
        { parent: graph.group, tone: q > 0 ? INK.positive : INK.negative },
      );
    };
    ball(0, q1);
    ball(gap, q2);
    zeros.forEach((x, i) => {
      const [px, py] = graph.place(x, 0);
      kit.mesh(
        new THREE.TorusGeometry(0.2, 0.035, 8, 28),
        kit.material(INK.gold),
        [px, py, 0.1],
        graph.group,
      );
      kit.label(`${x} cm`, [px, py + 0.42, 0.1], {
        parent: graph.group,
        tone: INK.gold,
        steps: i ? [3] : [1, 2, 3],
      });
    });
    const dot = graph.dot("#16A34A", 0.17);
    return ({ v }) => dot(v.x, f(v.x));
  },
};

export default function ZeroPotential() {
  return <Stage lab={lab} />;
}
