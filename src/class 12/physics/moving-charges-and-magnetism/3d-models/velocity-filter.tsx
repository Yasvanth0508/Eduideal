"use client";

import React from "react";
import { INK, num, Stage, vector, type Lab } from "../../shared/lab";

const SPEEDS = [
  { v: 4, color: "#2F6FE0", name: "4 × 10⁵ m/s" },
  { v: 6, color: "#E9A20B", name: "6 × 10⁵ m/s" },
  { v: 8, color: "#D9363E", name: "8 × 10⁵ m/s" },
];
const chosen = (v: Record<string, number>) => v.e / v.b; // 10⁵ m/s for E in 10⁵ V/m
const lab: Lab = {
  title: "The Gate That Checks Speed",
  badge: "v = E / B",
  view: { position: [0.5, 2.9, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "e",
      label: "Electric field E",
      unit: "× 10⁵ V/m",
      min: 0,
      max: 5,
      step: 0.1,
      initial: 3,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.2,
      max: 1,
      step: 0.05,
      initial: 0.5,
    },
  ],
  readouts: (v) => [
    ["Speed that goes straight, E / B", `${num(chosen(v), 1)} × 10⁵ m/s`],
    [
      "Force on slow particles",
      chosen(v) > 4.1
        ? "down (electric wins)"
        : chosen(v) < 3.9
          ? "up (magnetic wins)"
          : "zero",
    ],
    [
      "Force on fast particles",
      chosen(v) < 7.9
        ? "up (magnetic wins)"
        : chosen(v) > 8.1
          ? "down (electric wins)"
          : "zero",
    ],
  ],
  modes: [
    {
      id: "filter",
      label: "Crossed fields",
      steps: [
        {
          title: "Two forces fight",
          text: "The electric field pushes every positive particle down. The magnetic field points into the picture and pushes it up.",
          equation: "F = q [E + (v × B)]",
          set: { e: 3, b: 0.5 },
        },
        {
          title: "Only one speed is balanced",
          text: "The electric force is the same for all speeds. The magnetic force grows with the speed. They are equal only for the gold particles.",
          equation: "qE = qvB, so v = E / B",
        },
        {
          title: "Choose the slow ones",
          text: "Lower the electric field. Now the blue particles pass through the slit.",
          equation: "v = 2 × 10⁵ / 0.5 = 4 × 10⁵ m/s",
          set: { e: 2 },
        },
        {
          title: "Choose the fast ones",
          text: "Raise the electric field and the red particles pass.",
          set: { e: 4 },
        },
        {
          title: "Mass and charge do not matter",
          text: "Neither q nor m appears in E / B. The filter sorts only by speed.",
        },
      ],
      legend: SPEEDS.map(({ color, name }): [string, string] => [color, name]),
      takeaway:
        "Crossed electric and magnetic fields let only particles with v = E / B go straight.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.6, 2.6);
    const Y = 2.1;
    kit.box([4.4, 0.13, 1.5], kit.material(INK.positive, { opacity: 0.85 }), [
      -0.2,
      Y + 1.15,
      0,
    ]);
    kit.box([4.4, 0.13, 1.5], kit.material(INK.negative, { opacity: 0.85 }), [
      -0.2,
      Y - 1.15,
      0,
    ]);
    for (let i = 0; i < 6; i++) {
      kit
        .ion("+", INK.positive, 0.11)
        .position.set(-2 + i * 0.72, Y + 1.32, 0.4);
      kit
        .ion("−", INK.negative, 0.11)
        .position.set(-2 + i * 0.72, Y - 1.32, 0.4);
    }
    const marks = Array.from({ length: 18 }, (_, i) =>
      kit.text("×", 0.62, "#60A5FA", [
        -1.95 + (i % 6) * 0.7,
        Y - 0.66 + Math.floor(i / 6) * 0.66,
        -0.5,
      ]),
    );
    const fields = [-1.6, -0.2, 1.2].map((x) => ({
      x,
      draw: vector(kit, INK.field, 0.03),
    }));
    kit.box([0.6, 1.5, 1], kit.material(INK.dark), [-3.6, Y, 0]);
    kit.label("Mixed beam", [-3.5, Y + 1.05, 0]);
    // Wall with a slit in the middle.
    for (const side of [1, -1])
      kit.box([0.14, 1.25, 1.2], kit.material("#94A3B8"), [
        2.45,
        Y + side * 0.82,
        0,
      ]);
    kit.label("Slit", [2.45, Y + 1.72, 0]);
    kit.label("E", [-0.2, Y - 0.82, 0.3], { tone: INK.field });
    kit.label("B into the picture", [1.2, Y + 1.72, 0], { tone: "#60A5FA" });
    const beam = Array.from({ length: 21 }, (_, i) => {
      const kind = SPEEDS[i % 3];
      return { kind, ball: kit.ion("+", kind.color, 0.13), start: i / 21 };
    });
    const up = vector(kit, INK.magnetic, 0.05);
    const down = vector(kit, INK.field, 0.05);
    const passed = kit.label("", [3.25, Y - 0.85, 0], { tone: "#16A34A" });
    let time = 0;
    return ({ dt, v }) => {
      time += dt * 0.16;
      beam.forEach(({ kind, ball, start }) => {
        const u = (((time * (kind.v / 6) + start) % 1) + 1) % 1;
        const x = -3.3 + u * 7;
        // Sideways push while the particle is between the plates.
        const inside = Math.min(Math.max(x + 2.4, 0), 4.4) / kind.v;
        const push = (kind.v * v.b - v.e) * 1.5;
        const beyond = Math.max(0, x - 2) / kind.v;
        const y = push * (0.5 * inside * inside + (4.4 / kind.v) * beyond);
        const hitPlate = Math.abs(y) > 1.02;
        const hitWall = x > 2.36 && Math.abs(y) > 0.21;
        ball.visible = !hitPlate && !hitWall;
        ball.position.set(x, Y + y, 0.1);
      });
      fields.forEach(({ x, draw }) =>
        draw(
          [x, Y + 0.95, -0.35],
          [x, Y + 0.95 - v.e * 0.36, -0.35],
          v.e > 0.1,
        ),
      );
      marks.forEach(({ plane }) => plane.scale.setScalar(0.5 + v.b * 0.8));
      up([-2.75, Y + 0.16, 0.4], [-2.75, Y + 0.16 + 6 * v.b * 0.27, 0.4]);
      down(
        [-2.75, Y - 0.16, 0.4],
        [-2.75, Y - 0.16 - v.e * 0.27, 0.4],
        v.e > 0.1,
      );
      const match = SPEEDS.find((kind) => Math.abs(kind.v - chosen(v)) < 0.35);
      passed(match ? "Straight through" : "Nothing passes");
    };
  },
};

export default function VelocityFilter() {
  return <Stage lab={lab} />;
}
