"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  outline,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const turn = (v: Record<string, number>) => (v.n * v.b * v.i * 0.012) / v.k;
const lab: Lab = {
  title: "Build a Moving Coil Galvanometer",
  badge: "φ = (NAB / K) i",
  view: { position: [0.3, 3, 8.8], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "µA",
      min: -100,
      max: 100,
      step: 5,
      initial: 0,
    },
    {
      id: "n",
      label: "Turns N of the coil",
      min: 20,
      max: 100,
      step: 10,
      initial: 50,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.2,
      max: 1,
      step: 0.1,
      initial: 0.6,
    },
    {
      id: "k",
      label: "Stiffness K of the spring",
      unit: "×",
      min: 0.5,
      max: 2,
      step: 0.1,
      initial: 0.6,
    },
  ],
  readouts: (v) => [
    [
      "Deflection φ",
      `${num(clamp(turn(v), -60, 60), 0)}°${Math.abs(turn(v)) > 60 ? " (end of scale)" : ""}`,
    ],
    [
      "Current sensitivity φ / i",
      `${num((v.n * v.b * 0.012) / v.k, 2)}° per µA`,
    ],
    ["Voltage sensitivity", "does not change with N"],
  ],
  modes: [
    {
      id: "meter",
      label: "How it works",
      steps: [
        {
          title: "Look inside",
          text: "A coil of many turns sits on a soft iron core between curved poles. A light pointer is fixed to it and a hair spring holds it at zero.",
          set: { i: 0, n: 50, b: 0.6, k: 0.6 },
        },
        {
          title: "Send a current",
          text: "The field pushes the two sides of the coil in opposite directions. This torque turns the coil.",
          equation: "τ = NIAB",
          set: { i: 50 },
        },
        {
          title: "The spring says stop",
          text: "The spring twists back harder the further the coil turns. The pointer rests where both torques are equal.",
          equation: "NIAB = Kφ",
        },
        {
          title: "Twice the current",
          text: "Twice the deflection. The scale is uniform.",
          equation: "φ / i = NAB / K",
          set: { i: 80 },
        },
        {
          title: "More sensitive",
          text: "More turns, a stronger field or a softer spring give a larger deflection for the same small current.",
          set: { i: 25, n: 100, b: 1, k: 0.6 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.copper, "Coil"],
        [INK.gold, "Hair spring"],
        [INK.force, "Force on the coil"],
      ],
      takeaway:
        "Double N doubles the current sensitivity. The resistance doubles too, so the voltage sensitivity stays the same.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 7, 2.8);
    const O: V3 = [0, 1.55, 0];
    const stage = kit.group(O);
    kit.box([6.3, 0.25, 2], kit.material(INK.dark), [0, 0.14, 0]);
    const pole = (side: number, color: string, name: string) => {
      const shape = new THREE.Shape();
      shape.moveTo(side * 2.9, -1.2);
      for (let k = 0; k <= 14; k++) {
        const angle = -0.95 + (1.9 * k) / 14;
        shape.lineTo(side * Math.cos(angle) * 1.35, Math.sin(angle) * 1.35);
      }
      shape.lineTo(side * 2.9, 1.2);
      shape.closePath();
      const block = kit.mesh(
        new THREE.ExtrudeGeometry(shape, { depth: 0.9, bevelEnabled: false }),
        kit.material(color, { side: THREE.DoubleSide }),
        [0, 0, -0.9],
        stage,
      );
      block.userData.lift = -1;
      kit.text(name, 1.05, "#ffffff", [side * 2.2, 0, 0.05], stage);
    };
    pole(-1, POLE.N, "N");
    pole(1, POLE.S, "S");
    const core = kit.cylinder(
      0.62,
      0.9,
      kit.metal("#A9B7C6"),
      [0, 0, -0.45],
      stage,
    );
    core.rotation.x = Math.PI / 2;
    const coil = kit.group([0, 0, 0.1], stage);
    for (const x of [-1, 1])
      kit.box(
        [0.24, 0.3, 0.34],
        kit.metal(INK.copper),
        [x * 0.98, 0, 0],
        coil,
      ).userData.lift = 0.5;
    for (const y of [-0.1, 0, 0.1])
      kit.box(
        [1.9, 0.055, 0.06],
        kit.metal(INK.copper),
        [0, y, 0.1],
        coil,
      ).userData.lift = 0.6;
    const pointer = kit.group([0, 0, 0.45], stage);
    const hand = kit.box(
      [0.05, 2, 0.04],
      kit.material(INK.current),
      [0, 1, 0],
      pointer,
    );
    hand.userData.lift = 0.6;
    kit.ion("", INK.dark, 0.13, pointer);
    const spring = kit.group([0, 0, 0.32], stage);
    outline(
      kit,
      Array.from({ length: 46 }, (_, k): V3 => {
        const angle = (k / 45) * Math.PI * 5;
        const r = 0.1 + (k / 45) * 0.36;
        return [Math.cos(angle) * r, Math.sin(angle) * r, 0];
      }),
      INK.gold,
      0.018,
      false,
      spring,
    ).userData.lift = 0.9;
    // Scale behind the pointer.
    for (let k = -6; k <= 6; k++) {
      const angle = (k * Math.PI) / 18;
      const mark = kit.box(
        [k % 3 ? 0.025 : 0.045, k % 3 ? 0.12 : 0.2, 0.02],
        kit.material(INK.dark),
        [Math.sin(angle) * 2.12, Math.cos(angle) * 2.12, 0.35],
        stage,
      );
      mark.rotation.z = -angle;
      if (k % 3 === 0)
        kit.text(
          String(k * 10),
          0.42,
          INK.dark,
          [Math.sin(angle) * 2.4, Math.cos(angle) * 2.4, 0.35],
          stage,
        );
    }
    const pushes = [
      vector(kit, INK.force, 0.055, stage),
      vector(kit, INK.force, 0.055, stage),
    ];
    kit.label("Iron core", [0, -0.95, 0.4], { parent: stage, steps: [0] });
    kit.label("Spring", [0.85, 0.62, 0.5], {
      parent: stage,
      tone: INK.gold,
      steps: [0, 2],
    });
    let shown = 0;
    let speed = 0;
    return ({ dt, v }) => {
      const goal = clamp(turn(v), -62, 62);
      speed += ((goal - shown) * 38 - speed * 7) * dt;
      shown += speed * dt;
      const a = (shown * Math.PI) / 180;
      coil.rotation.z = -a;
      pointer.rotation.z = -a;
      spring.rotation.z = -a * 0.5;
      const pull = 1 + Math.abs(shown) / 260;
      spring.scale.set(pull, pull, 1);
      const f = clamp((v.n * v.b * Math.abs(v.i)) / 5000) * 0.95 + 0.2;
      const way = Math.sign(v.i);
      const on = Math.abs(v.i) > 2;
      const x = Math.cos(a) * 0.98;
      const y = -Math.sin(a) * 0.98;
      const px = -Math.sin(a) * f * way;
      const py = -Math.cos(a) * f * way;
      pushes[0]([x, y, 0.6], [x + px, y + py, 0.6], on);
      pushes[1]([-x, -y, 0.6], [-x - px, -y - py, 0.6], on);
    };
  },
};

export default function MovingCoilGalvanometer() {
  return <Stage lab={lab} />;
}
