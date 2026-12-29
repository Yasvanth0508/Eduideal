"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  rod,
  signed,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const flux = (v: Record<string, number>) =>
  ((v.b * v.s) / 10) * Math.cos(rad(v.a));
const lab: Lab = {
  title: "Catch the Field Lines",
  badge: "φ = B A cosθ",
  view: { position: [4.6, 3.7, 8], target: [0.3, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "Angle θ between area vector and B",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 0,
    },
    {
      id: "s",
      label: "Area of the net",
      unit: "cm²",
      min: 60,
      max: 160,
      step: 10,
      initial: 100,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.1,
      max: 0.5,
      step: 0.05,
      initial: 0.3,
    },
  ],
  readouts: (v) => [
    ["Flux φ = BA cosθ", `${num(flux(v), 2)} mWb`],
    ["In maxwell", `${num(flux(v) * 1e5, 0)}`],
    ["Largest flux BA", `${num((v.b * v.s) / 10, 2)} mWb`],
  ],
  modes: [
    {
      id: "tilt",
      label: "Turn the net",
      steps: [
        {
          title: "A net for field lines",
          text: "Hold a ring in a magnetic field. The lines that pass through it make the magnetic flux. The orange arrow is the area vector: it stands at right angles to the ring.",
          equation: "φ = B A cosθ",
          set: { a: 0, s: 100, b: 0.3 },
        },
        {
          title: "Turn it by 60°",
          text: "Seen by the field, the ring is now narrow. Only half of the flux is left.",
          equation: "cos 60° = 0.5",
          set: { a: 60 },
        },
        {
          title: "Edge-on",
          text: "At 90° the lines slide along the ring and none passes through. The flux is zero, although B and A are as large as before.",
          equation: "cos 90° = 0",
          set: { a: 90 },
        },
        {
          title: "The other way round",
          text: "At 180° the lines enter from the other side. The flux has the same size with a minus sign.",
          equation: "cos 180° = −1",
          set: { a: 180 },
        },
      ],
      legend: [
        [INK.magnetic, "Line that passes through the ring"],
        ["#BFDBFE", "Line that misses the ring"],
        [INK.velocity, "Area vector A"],
      ],
      takeaway:
        "Flux is a scalar. It counts the field lines that really cross the surface.",
    },
    {
      id: "size",
      label: "Net and field",
      steps: [
        {
          title: "Start here",
          text: "A ring of 100 cm² faces a field of 0.3 T.",
          set: { a: 0, s: 100, b: 0.3 },
        },
        {
          title: "A larger net",
          text: "A larger area catches more lines.",
          equation: "φ ∝ A",
          set: { s: 160 },
        },
        {
          title: "A stronger field",
          text: "In a stronger field the lines are closer together. The same ring catches more of them.",
          equation: "φ ∝ B",
          set: { s: 100, b: 0.5 },
        },
      ],
      legend: [
        [INK.magnetic, "Line that passes through the ring"],
        ["#BFDBFE", "Line that misses the ring"],
        [INK.velocity, "Area vector A"],
      ],
      takeaway:
        "The SI unit is the weber: 1 Wb is the flux of 1 T through 1 m².",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 6.6, 4.4);
    const stage = kit.group([-0.4, 2.05, 0]);
    const net = kit.group([0, 0, 0], stage);
    const ring = kit.mesh(
      new THREE.TorusGeometry(1, 0.055, 9, 56),
      kit.metal(INK.gold),
      [0, 0, 0],
      net,
    );
    ring.rotation.y = Math.PI / 2;
    const skin = kit.mesh(
      new THREE.CircleGeometry(1, 40),
      kit.material("#FDE68A", { opacity: 0.35, side: THREE.DoubleSide }),
      [0, 0, 0],
      net,
    );
    skin.rotation.y = Math.PI / 2;
    const area = vector(kit, INK.velocity, 0.065, net);
    const bright = kit.material(INK.magnetic);
    const pale = kit.material("#BFDBFE");
    const lines = Array.from({ length: 49 }, (_, i) => {
      const group = kit.group([0, 0, 0], stage);
      const parts = [
        rod(kit, INK.magnetic, 0.018, group),
        vector(kit, INK.magnetic, 0.018, group),
      ];
      return { group, parts, row: Math.floor(i / 7) - 3, place: (i % 7) - 3 };
    });
    const paint = (group: THREE.Object3D, material: THREE.Material) =>
      group.traverse((part) => {
        if (part instanceof THREE.Mesh) part.material = material;
      });
    const level = signed(kit, [3.35, 2.05, 0], 1.5, {
      up: INK.magnetic,
      down: INK.heat,
    });
    kit.label("Flux", [3.35, 3.9, 0]);
    const tag = kit.label("", [-0.4, 3.95, 0], { tone: INK.magnetic });
    kit.label("B", [-3.4, 3.4, 0], { tone: INK.magnetic });
    let turned = 0;
    return ({ dt, v }) => {
      turned += (v.a - turned) * Math.min(1, dt * 5);
      const angle = rad(turned);
      const size = Math.sqrt(v.s / 100);
      net.rotation.y = angle;
      ring.scale.set(size, size, 1);
      skin.scale.set(size, size, 1);
      area([0, 0, 0], [1.25, 0, 0]);
      const gap = 0.48 / Math.sqrt(v.b / 0.3);
      const across = Math.cos(angle);
      let caught = 0;
      for (const { group, parts, row, place } of lines) {
        const y = (row + 0.2) * gap;
        const z = (place + 0.4) * gap;
        group.visible = Math.abs(y) < 1.36 && Math.abs(z) < 1.36;
        if (!group.visible) continue;
        const inside =
          Math.abs(across) > 0.03 && y * y + (z / across) ** 2 < size * size;
        if (inside) caught += Math.sign(across);
        // The line meets the tilted ring at this place.
        const hit = inside ? -z * Math.tan(angle) : 0;
        parts[0]([-2.9, y, z], [hit, y, z]);
        parts[1]([hit, y, z], [2.7, y, z]);
        paint(group, inside ? bright : pale);
      }
      level(((v.b * v.s) / 80) * across);
      tag(`${caught < 0 ? "−" : ""}${Math.abs(caught)} lines through the ring`);
    };
  },
};

export default function FluxNet() {
  return <Stage lab={lab} />;
}
