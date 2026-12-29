"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  mixColor,
  num,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { currentCoil } from "../../shared/coils";

const lab: Lab = {
  title: "Current Has Inertia",
  badge: "L is like mass",
  view: { position: [0.6, 3.3, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "k",
      label: "Key",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "on" : "off"),
    },
    {
      id: "l",
      label: "Self inductance L ↔ mass of the wheel",
      unit: "H",
      min: 1,
      max: 6,
      step: 0.5,
      initial: 3,
    },
  ],
  readouts: (v) => [
    ["Steady current", "2 A"],
    ["Flux linked φ = LI", `${num(v.l * 2, 1)} Wb`],
    ["Energy in the field ½LI²", `${num(0.5 * v.l * 4, 1)} J`],
  ],
  modes: [
    {
      id: "twins",
      label: "Coil and wheel",
      steps: [
        {
          title: "Two things that hate change",
          text: "Left: a coil with a key. Right: a heavy wheel with a motor. The wheel turns just as fast as the current flows.",
          set: { k: 0, l: 3 },
        },
        {
          title: "Key on",
          text: "The main current wants to grow from P₁ to P₂. The induced current points from P₂ to P₁ and slows the growth, just as a heavy wheel starts slowly.",
          equation: "φ grows → induced current against I",
          set: { k: 1 },
        },
        {
          title: "Key off",
          text: "Now the current falls. The induced current points from P₁ to P₂, the same way as I, and keeps it going. The wheel rolls on too.",
          equation: "φ falls → induced current along I",
          set: { k: 0 },
        },
        {
          title: "More inductance",
          text: "A larger L is like a heavier wheel. Starting and stopping both take longer.",
          set: { k: 1, l: 6 },
        },
      ],
      legend: [
        [INK.current, "Main current I"],
        [INK.voltage, "Induced current"],
        [INK.magnetic, "Field in the coil"],
      ],
      takeaway:
        "Self inductance is electrical inertia: it opposes the growth and the decay of the current.",
    },
  ],
  build(kit) {
    kit.shadow(-2, 0, 4, 2.4);
    kit.shadow(2.3, 0, 3, 2);
    const coil = currentCoil(kit, [-1.9, 2.35, 0], 0.72, 2.6, 8, { count: 26 });
    const field = [-0.3, 0, 0.3].map((y) => ({
      y,
      draw: vector(kit, INK.magnetic, 0.045),
    }));
    kit.wire(
      [
        [-3.2, 2.35, 0.72],
        [-3.2, 0.7, 0.72],
        [-2.7, 0.7, 0.72],
      ],
      INK.copper,
      0.045,
    );
    kit.wire(
      [
        [-0.6, 2.35, 0.72],
        [-0.6, 0.7, 0.72],
        [-1.1, 0.7, 0.72],
      ],
      INK.copper,
      0.045,
    );
    kit.box([1.7, 0.5, 0.5], kit.material("#273142"), [-1.9, 0.7, 0.6]);
    const light = kit.material("#475569");
    kit.mesh(new THREE.SphereGeometry(0.12, 16, 12), light, [-1.9, 0.72, 0.88]);
    kit.label("P₁", [-3.65, 1.9, 0.72]);
    kit.label("P₂", [-0.15, 1.9, 0.72]);
    const main = vector(kit, INK.current, 0.07);
    const own = vector(kit, INK.voltage, 0.07);
    const words = [
      kit.label("", [-1.9, 4.2, 0], { tone: INK.current }),
      kit.label("", [-1.9, 1.16, 0.75], { tone: INK.voltage }),
    ];
    // Flywheel
    const wheel = kit.group([2.4, 2.2, 0]);
    const rim = kit.mesh(
      new THREE.TorusGeometry(1.05, 0.16, 12, 52),
      kit.metal("#64748B"),
      [0, 0, 0],
      wheel,
    );
    for (let i = 0; i < 3; i++) {
      const spoke = kit.cylinder(
        0.06,
        2.1,
        kit.metal("#94A3B8"),
        [0, 0, 0],
        wheel,
      );
      spoke.rotation.z = (i * Math.PI) / 3;
    }
    const mark = kit.ion("", INK.gold, 0.17, wheel);
    mark.position.set(0, 1.05, 0.12);
    kit.ion("", INK.dark, 0.17, wheel).position.z = 0.08;
    kit.box([0.16, 2.1, 0.16], kit.material("#475569"), [2.4, 1.1, -0.35]);
    kit.box([1.5, 0.1, 0.8], kit.material("#475569"), [2.4, 0.08, -0.1]);
    const speed = kit.label("", [2.4, 3.95, 0]);
    let current = 0;
    return ({ dt, v }) => {
      const goal = v.k > 0.5 ? 1 : 0;
      const change = ((goal - current) / (v.l * 0.4)) * 1;
      current = clamp(current + change * dt);
      light.color.copy(mixColor("#475569", "#22C55E", goal));
      // Main current from P₁ (left) to P₂ (right): the field points to the left.
      coil.run(dt, -current * 0.12, current > 0.01);
      field.forEach(({ y, draw }) =>
        draw(
          [-1.9 + 0.35 + current * 1.3, 2.35 + y, 0],
          [-1.9 - 0.35 - current * 1.3, 2.35 + y, 0],
          current > 0.03,
        ),
      );
      main(
        [-1.9 - 0.3 - current * 0.9, 3.75, 0],
        [-1.9 + 0.3 + current * 0.9, 3.75, 0],
        current > 0.03,
      );
      const size = 0.25 + Math.min(1, Math.abs(change) * 1.4) * 0.85;
      const way = change > 0 ? -1 : 1;
      own(
        [-1.9 - way * size, 1.45, 0.75],
        [-1.9 + way * size, 1.45, 0.75],
        Math.abs(change) > 0.03,
      );
      words[0](current > 0.03 ? `I = ${num(current * 2, 2)} A` : "I = 0");
      words[1](
        Math.abs(change) < 0.03
          ? "No induced current"
          : change > 0
            ? "Induced: P₂ → P₁"
            : "Induced: P₁ → P₂",
      );
      wheel.rotation.z -= current * dt * 4;
      const thick = 0.75 + v.l * 0.12;
      rim.scale.set(1, 1, thick * 1.2);
      mark.position.z = 0.17 * thick * 1.2;
      speed(
        current > 0.03 ? `${num(current * 100, 0)} % of full speed` : "at rest",
      );
    };
  },
};

export default function HeavyCurrent() {
  return <Stage lab={lab} />;
}
