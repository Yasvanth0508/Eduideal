"use client";

import React from "react";
import {
  column,
  Helix,
  INK,
  num,
  Stage,
  vector,
  winding,
  type Lab,
} from "../../shared/lab";

const MU = 4e-7 * Math.PI;
const LONG = 0.4;
const area = (v: Record<string, number>) => Math.PI * (v.r / 100) ** 2;
const mutual = (v: Record<string, number>) =>
  (MU * v.p * 50 * v.s * 50 * area(v)) / LONG;
const lab: Lab = {
  title: "A Coil Inside a Coil",
  badge: "M = μ₀N₁N₂A / l",
  view: { position: [2.6, 3.7, 8.7], target: [0.1, 1.95, 0] },
  controls: [
    {
      id: "p",
      label: "Turns of the inner coil N₁",
      min: 4,
      max: 14,
      step: 1,
      initial: 8,
      display: (value) => num(value * 50, 0),
    },
    {
      id: "s",
      label: "Turns of the outer coil N₂",
      min: 4,
      max: 14,
      step: 1,
      initial: 7,
      display: (value) => num(value * 50, 0),
    },
    {
      id: "r",
      label: "Radius of the inner coil",
      unit: "cm",
      min: 1.5,
      max: 3,
      step: 0.1,
      initial: 2,
    },
    {
      id: "o",
      label: "Radius of the outer coil",
      unit: "cm",
      min: 3.5,
      max: 5.5,
      step: 0.1,
      initial: 4,
    },
  ],
  readouts: (v) => [
    ["Area that counts (inner coil)", `${num(area(v) * 1e4, 1)} cm²`],
    ["Length of both coils", "40 cm"],
    ["Mutual inductance M", `${num(mutual(v) * 1000, 2)} mH`],
  ],
  modes: [
    {
      id: "build",
      label: "What decides M?",
      steps: [
        {
          title: "Two solenoids, one axis",
          text: "The inner coil P₁P₂ carries the current I₁. Its field fills only its own inside.",
          equation: "B₁ = μ₀N₁I₁ / l",
          set: { p: 8, s: 7, r: 2, o: 4 },
        },
        {
          title: "More turns outside",
          text: "All the outer turns surround the same flux. More turns collect it more often.",
          equation: "φ₂ = N₂B₁A",
          set: { s: 14 },
        },
        {
          title: "More turns inside",
          text: "More inner turns make a stronger field. M grows in the same way.",
          equation: "M ∝ N₁N₂",
          set: { p: 14, s: 7 },
        },
        {
          title: "A thicker inner coil",
          text: "The flux needs the area of the inner coil. Radius × 1.5 gives area × 2.25.",
          equation: "M ∝ A",
          set: { p: 8, r: 3 },
        },
        {
          title: "A wider outer coil: a surprise",
          text: "M does not change at all! There is no field between the two coils, so the extra area catches nothing.",
          set: { r: 2, o: 5.5 },
        },
      ],
      legend: [
        [INK.copper, "Inner coil P₁P₂ (primary)"],
        ["#0E9AA7", "Outer coil S₁S₂ (secondary)"],
        [INK.magnetic, "Field B₁, only inside the inner coil"],
      ],
      takeaway: "In M = μ₀N₁N₂A/l the area A belongs to the inner coil.",
    },
  ],
  build(kit) {
    kit.shadow(-0.7, 0, 7, 3.4);
    const X = -0.7;
    const Y = 2.1;
    const length = 4.6;
    const inner = kit.mesh(winding(0.6, length, 8), kit.metal(INK.copper), [
      X,
      Y,
      0,
    ]);
    const outer = kit.mesh(
      winding(1.2, length, 7),
      kit.material("#0E9AA7", { opacity: 0.75 }),
      [X, Y, 0],
    );
    const tube = kit.cylinder(
      1,
      length,
      kit.material("#93C5FD", { opacity: 0.22 }),
      [X, Y, 0],
    );
    tube.rotation.z = Math.PI / 2;
    tube.userData.lift = -1;
    const lines = [
      [0, 0],
      [0.55, 0],
      [-0.55, 0],
      [0, 0.55],
      [0, -0.55],
    ].map(([y, z]) => ({ y, z, draw: vector(kit, INK.magnetic, 0.035) }));
    const show = column(kit, [3.35, 0.7, 0], 2.8, INK.voltage, 0.28);
    const tag = kit.label("", [3.35, 3.95, 0], { tone: INK.voltage });
    kit.label("M", [3.35, 0.32, 0.4], { tone: INK.voltage });
    let drawn = "";
    let shown = 0;
    const holder = kit.group([X, Y, 0]);
    const balls = Array.from({ length: 20 }, () =>
      kit.ion("", INK.current, 0.075, holder),
    );
    let path = new Helix(0.6, length, 8);
    let phase = 0;
    return ({ dt, v }) => {
      const r1 = v.r * 0.3;
      const r2 = v.o * 0.3;
      const p = Math.round(v.p);
      const s = Math.round(v.s);
      const key = `${p}|${s}|${r1.toFixed(2)}|${r2.toFixed(2)}`;
      if (key !== drawn) {
        drawn = key;
        inner.geometry.dispose();
        outer.geometry.dispose();
        inner.geometry = winding(r1, length, p, 0.045);
        outer.geometry = winding(r2, length, s, 0.045);
        path = new Helix(r1, length, p);
      }
      tube.scale.set(r1, 1, r1);
      phase -= dt * 0.05;
      balls.forEach((ball, i) => {
        const u = phase + i / balls.length;
        path.getPoint(u - Math.floor(u), ball.position);
      });
      const strong = 0.5 + (v.p / 14) * 0.5;
      lines.forEach(({ y, z, draw }) =>
        draw(
          [X - 2.9 * strong, Y + y * r1, z * r1],
          [X + 3 * strong, Y + y * r1, z * r1],
        ),
      );
      shown += (mutual(v) * 1000 - shown) * Math.min(1, dt * 5);
      show(shown / 3.4);
      tag(`${num(mutual(v) * 1000, 2)} mH`);
    };
  },
};

export default function CoaxialCoils() {
  return <Stage lab={lab} />;
}
