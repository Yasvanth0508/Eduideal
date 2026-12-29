"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  spread,
  Stage,
  wrap,
  type Lab,
} from "../../shared/lab";
import { lamp, photons } from "../../shared/photons";

const NU = 8.5;
const cut = (x: number) => clamp(1 - Math.abs(x) / 0.42);
const lab: Lab = {
  title: "Light Makes a Current",
  badge: "Light energy → electric energy",
  night: "neon",
  view: { position: [1.4, 3.7, 9.6], target: [0, 2, 0] },
  controls: [
    {
      id: "x",
      label: "Place of the visitor",
      min: -2.4,
      max: 2.4,
      step: 0.05,
      initial: -2,
      display: (value) =>
        Math.abs(value) < 0.42
          ? "in the light"
          : value < 0
            ? "before the light"
            : "behind the light",
    },
  ],
  readouts: (v) => {
    const light = 1 - cut(v.x);
    return [
      ["Light on the photocell", `${num(light * 100, 0)} %`],
      ["Photocurrent", `${num(light * 8, 1)} μA`],
      ["Bell", light < 0.5 ? "rings" : "silent"],
    ];
  },
  modes: [
    {
      id: "bell",
      label: "Burglar alarm",
      steps: [
        {
          title: "Light in, current out",
          text: "A beam of light falls on a photocell. The light throws electrons out of the metal plate, and a photocurrent flows.",
          equation: "light energy → electric energy",
          set: { x: -2 },
        },
        {
          title: "Somebody comes",
          text: "The visitor steps into the beam. No light reaches the plate, so no electrons come out. The current stops at once, and the bell rings.",
          equation: "no light → no photocurrent",
          set: { x: 0 },
        },
        {
          title: "The way is free again",
          text: "As soon as the light returns, the current is back. Automatic doors and counters work in the same way.",
          set: { x: 2 },
        },
      ],
      legend: [
        ["#D0A6FF", "Light"],
        [INK.electron, "Photoelectron"],
      ],
      takeaway:
        "The photoelectric effect changes light energy into electric energy.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0.4, 8.6, 4);
    const Y = 1.35;
    // Beam along x: lamp on the left, photocell on the right.
    const shine = lamp(kit, [-3.35, Y, 0.6], [1.9, Y, 0.6], {
      size: 0.32,
      spot: 0.3,
    });
    kit.cylinder(0.06, 1.1, kit.metal("#7A6BB0"), [-3.6, 0.55, 0.6]);
    kit.label("Lamp", [-3.5, 1.95, 0.6]);
    const COUNT = 9;
    const waves = photons(kit, COUNT, { size: 0.5 });
    const bulb = kit.mesh(
      new THREE.SphereGeometry(0.78, 28, 20),
      kit.material("#9CC9F0", { opacity: 0.18 }),
      [2.55, Y + 0.05, 0.6],
    );
    bulb.userData.lift = 1;
    kit.cylinder(0.26, 0.5, kit.material("#1F2937"), [2.55, 0.35, 0.6]);
    const plate = kit.box([0.08, 0.85, 0.75], kit.metal("#D9B45B"), [
      2.9,
      Y,
      0.6,
    ]);
    plate.rotation.y = 0.35;
    kit.cylinder(0.035, 0.95, kit.metal("#CBD5E1"), [2.15, Y, 0.25]);
    kit.label("Photocell", [2.75, 2.42, 0.6]);
    const free = kit.electrons(8);
    // Circuit with meter and bell
    kit.wire(
      [
        [2.55, 0.12, 0.6],
        [2.55, 0.12, -0.9],
        [1.9, 0.12, -0.9],
        [1.9, 3, -0.9],
      ],
      "#94A3B8",
    );
    const meter = kit.meter([1.9, 3.45, -0.9]);
    kit.wire(
      [
        [1.1, 3.45, -0.9],
        [-0.35, 3.45, -0.9],
      ],
      "#94A3B8",
    );
    const bell = kit.group([-0.8, 3.45, -0.9]);
    const dome = kit.mesh(
      new THREE.SphereGeometry(0.42, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      kit.metal(INK.gold),
      [0, 0, 0],
      bell,
    );
    kit.cylinder(0.5, 0.06, kit.metal(INK.gold), [0, 0, 0], bell);
    kit.ion("", "#7C2D12", 0.1, bell).position.set(0, -0.12, 0);
    dome.userData.lift = 0.1;
    const alarm = kit.label("", [-0.8, 4.2, -0.9], { tone: INK.positive });
    // Visitor
    const body = kit.group();
    kit.cylinder(0.27, 0.85, kit.material("#2F6FE0"), [0, 1.1, 0], body, 0.22);
    kit.mesh(
      new THREE.SphereGeometry(0.24, 22, 16),
      kit.material("#F3C49B"),
      [0, 1.78, 0],
      body,
    );
    const legs = [-0.12, 0.12].map((x) =>
      kit.cylinder(0.09, 0.72, kit.material("#33285A"), [x, 0.36, 0], body),
    );
    let last = -2;
    let walk = 0;
    return ({ t, v }) => {
      const light = 1 - cut(v.x);
      body.position.set(v.x * 0.9 - 0.4, 0, 0.6 + v.x * 0.9);
      walk += Math.abs(v.x - last) * 5;
      last = v.x;
      legs.forEach((leg, i) => {
        leg.rotation.x = Math.sin(walk + i * Math.PI) * 0.35;
      });
      shine(NU, 0.9);
      waves.look(NU);
      for (let i = 0; i < COUNT; i++) {
        const u = wrap(t * 0.24 + i / COUNT);
        waves.fly(
          i,
          [-3.2, Y + (spread(i, 1) - 0.5) * 0.35, 0.6],
          [2.8, Y + (spread(i, 1) - 0.5) * 0.35, 0.6],
          u,
          u < 0.45 || light > 0.5,
        );
      }
      free.forEach((ball, i) => {
        const s = wrap(t * 0.8 + i * 0.618);
        ball.visible = (i + 0.5) / 8 <= light;
        ball.position.set(
          2.86 - s * 0.7,
          Y + (spread(i, 0) - 0.5) * 0.6 * (1 - s),
          0.6 - s * 0.34,
        );
        ball.scale.setScalar(0.75);
      });
      meter.set(`${num(light * 8, 1)} μA`);
      const rings = light < 0.5;
      bell.rotation.z = rings ? Math.sin(t * 42) * 0.12 : 0;
      alarm(rings ? "Ring!" : "");
    };
  },
};

export default function LightSwitch() {
  return <Stage lab={lab} />;
}
