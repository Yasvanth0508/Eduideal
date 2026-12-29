"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, Stage, type Lab } from "../../shared/lab";
import { currentRing, galvanometer, ringSlope } from "../../shared/coils";
import { barMagnet } from "../../shared/magnets";

const MOST = 8;
const lab: Lab = {
  title: "Every Turn Is a Little Cell",
  badge: "ε = −N dφ/dt",
  view: { position: [1.6, 3.4, 9], target: [0.1, 1.95, 0] },
  controls: [
    {
      id: "n",
      label: "Number of turns N",
      min: 1,
      max: MOST,
      step: 1,
      initial: 1,
    },
    {
      id: "f",
      label: "Shake the magnet",
      unit: "times in 10 s",
      min: 1,
      max: 6,
      step: 0.5,
      initial: 2.5,
    },
  ],
  readouts: (v) => [
    ["Peak emf of one turn", `${num(v.f * 4, 0)} mV`],
    [
      `Peak emf of ${v.n} ${v.n > 1 ? "turns" : "turn"}`,
      `${num(v.f * 4 * v.n, 0)} mV`,
    ],
  ],
  modes: [
    {
      id: "stack",
      label: "Add turns",
      steps: [
        {
          title: "One turn",
          text: "The magnet swings to and fro through one ring. The ring gives a small emf: one block.",
          equation: "ε₁ = −dφ/dt",
          set: { n: 1, f: 2.5 },
        },
        {
          title: "Four turns",
          text: "Each ring feels the same change of flux, so each one adds an equal block. The turns are joined like cells in series.",
          equation: "ε = 4 ε₁",
          set: { n: 4 },
        },
        {
          title: "Eight turns",
          text: "The tower is eight blocks high. Real coils have hundreds of turns.",
          equation: "ε = −N dφ/dt",
          set: { n: 8 },
        },
        {
          title: "Or shake faster",
          text: "A faster change of flux makes every single block taller.",
          set: { n: 4, f: 5 },
        },
      ],
      legend: [
        [INK.copper, "Turns of wire"],
        [INK.positive, "Emf of each turn, one way"],
        [INK.negative, "Emf of each turn, other way"],
      ],
      takeaway: "The emf of a coil is N times the emf of one turn.",
    },
  ],
  build(kit) {
    kit.shadow(-1, 0, 6, 2.6);
    const rings = Array.from({ length: MOST }, () =>
      currentRing(kit, [0, 2.9, 0], 0.85, {
        count: 8,
        thickness: 0.05,
        ball: 0.075,
      }),
    );
    const magnet = barMagnet(kit, [0, 2.9, 0], [1.5, 0.5, 0.5]);
    const meter = galvanometer(kit, [-1.1, 0.85, 0.4], 0.95);
    const middle = 1.95;
    const plate = kit.box([1.3, 0.05, 0.9], kit.metal("#94A3B8"), [
      2.9,
      middle,
      0,
    ]);
    plate.userData.lift = -0.5;
    const blocks = Array.from({ length: MOST }, (_, i) => {
      const paint = kit.material(INK.positive);
      return {
        paint,
        mesh: kit.box([0.8, 1, 0.6], paint, [2.9, middle, 0]),
        shade: i % 2 ? 0.3 : 0,
      };
    });
    const tag = kit.label("", [2.9, 4.05, 0], { tone: INK.voltage });
    const white = new THREE.Color("#ffffff");
    let phase = 0;
    let count = 1;
    return ({ dt, v }) => {
      phase += dt * v.f * 0.2 * Math.PI;
      count += (v.n - count) * Math.min(1, dt * 5);
      const x = Math.sin(phase) * 1.5;
      const speed = Math.cos(phase) * v.f;
      magnet.position.x = -1.1 + x;
      const one = -ringSlope(x, 1.1) * speed; // emf of one turn
      rings.forEach((ring, i) => {
        ring.group.visible = i < count;
        ring.group.position.x = -1.1 + (i - (Math.round(v.n) - 1) / 2) * 0.24;
        ring.run(dt, one * 0.06);
      });
      const height = Math.min(0.235, Math.abs(one) * 0.085);
      blocks.forEach(({ mesh, paint, shade }, i) => {
        mesh.visible = i < Math.round(v.n) && height > 0.004;
        mesh.scale.y = Math.max(0.004, height * 0.94);
        mesh.position.y = middle + Math.sign(one) * (i + 0.5) * height;
        paint.color
          .set(one > 0 ? INK.positive : INK.negative)
          .lerp(white, shade);
      });
      meter.set((one * v.n) / 22, dt);
      tag(`${Math.round(v.n)} × ε₁`);
    };
  },
};

export default function TurnsAddUp() {
  return <Stage lab={lab} />;
}
