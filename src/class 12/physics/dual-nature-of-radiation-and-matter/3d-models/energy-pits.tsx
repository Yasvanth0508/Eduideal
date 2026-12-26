"use client";

import React from "react";
import {
  INK,
  num,
  smooth,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";

const SCALE = 0.46;
const GROUND = 3;
const PITS = [
  { name: "Caesium", phi: 2.14, x: -2.1, color: "#D9B45B" },
  { name: "Sodium", phi: 2.75, x: 0, color: "#B8C4D4" },
  { name: "Platinum", phi: 5.65, x: 2.1, color: "#8FA3BF" },
];
const lab: Lab = {
  title: "How Deep Is the Pit?",
  badge: "φ₀ = minimum energy to escape",
  night: "neon",
  view: { position: [0.8, 4.4, 9.4], target: [0, 2.2, 0] },
  controls: [
    {
      id: "e",
      label: "Energy given to each electron",
      unit: "eV",
      min: 0,
      max: 7,
      step: 0.05,
      initial: 1.5,
    },
  ],
  readouts: (v) => [
    ["Energy in joule", `${num(v.e * 1.6, 2)} × 10⁻¹⁹ J`],
    ...PITS.map(({ name, phi }): [string, string] => [
      `${name}, φ₀ = ${phi} eV`,
      v.e >= phi ? `escapes, ${num(v.e - phi, 2)} eV left` : "falls back",
    ]),
  ],
  modes: [
    {
      id: "pits",
      label: "Three metals",
      steps: [
        {
          title: "Every electron sits in a pit",
          text: "Think of a metal as a pit. The electron must climb up to the edge to be free. The depth of the pit is the work function.",
          equation: "depth = φ₀",
          set: { e: 1.5 },
        },
        {
          title: "2.5 eV",
          text: "Now the electron of caesium jumps out. In sodium and platinum the pit is deeper, and the electron falls back.",
          equation: "2.5 eV > 2.14 eV",
          set: { e: 2.5 },
        },
        {
          title: "4 eV",
          text: "Sodium lets its electron go, too. What is left over becomes kinetic energy, so the caesium electron flies higher.",
          set: { e: 4 },
        },
        {
          title: "6 eV",
          text: "Only now platinum gives up its electron. Platinum has a very large work function.",
          equation: "6 eV > 5.65 eV",
          set: { e: 6 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#FF8A8A", "Work function"],
        ["#3EE787", "Energy given"],
      ],
      takeaway:
        "The work function is the smallest energy that frees an electron. It is different for each metal.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 3);
    const pits = PITS.map(({ name, phi, x, color }, i) => {
      const depth = phi * SCALE;
      const wall = kit.cylinder(
        0.62,
        depth,
        kit.material(color, { opacity: 0.34 }),
        [x, GROUND - depth / 2, 0],
      );
      wall.userData.lift = 0.6;
      kit.cylinder(0.62, 0.07, kit.metal(color), [x, GROUND - depth, 0]);
      const rim = kit.cylinder(
        0.86,
        0.06,
        kit.material(color, { opacity: 0.5 }),
        [x, GROUND, 0],
      );
      rim.userData.lift = -0.4;
      kit.label(`${name}: ${phi} eV`, [x, GROUND - depth - 0.32, 0.6]);
      vector(
        kit,
        "#FF8A8A",
        0.03,
      )([x - 0.82, GROUND, 0.3], [x - 0.82, GROUND - depth, 0.3]);
      const ball = kit.ion("−", INK.electron, 0.2, undefined, "#713f12");
      const given = vector(kit, "#3EE787", 0.045);
      const word = kit.group([x + 0.75, GROUND + 0.45, 0]);
      const write = kit.label("", [0, 0, 0], { parent: word, tone: "#3EE787" });
      return { x, phi, depth, ball, given, write, start: i * 0.13 };
    });
    kit.label("Outside: free", [-3.5, GROUND + 0.35, 0]);
    return ({ t, v }) => {
      pits.forEach(({ x, phi, depth, ball, given, write, start }) => {
        const bottom = GROUND - depth + 0.22;
        const reach = v.e * SCALE;
        const free = v.e >= phi;
        const u = wrap(t * 0.36 + start);
        // Parabola: up and back. A free electron does not come back.
        const hop = free ? smooth(u, 0, 0.75) : 1 - (2 * u - 1) ** 2;
        ball.position.set(
          x + (free ? smooth(u, 0.45, 1) * 0.35 : 0),
          bottom + hop * Math.min(reach, 4.4 - bottom),
          0,
        );
        ball.scale.setScalar(free ? Math.max(0.01, smooth(1 - u, 0, 0.12)) : 1);
        given(
          [x + 0.42, bottom - 0.2, 0.45],
          [x + 0.42, bottom - 0.2 + Math.min(reach, 4.4 - bottom), 0.45],
        );
        write(free ? "free" : "");
      });
    };
  },
};

export default function EnergyPits() {
  return <Stage lab={lab} />;
}
