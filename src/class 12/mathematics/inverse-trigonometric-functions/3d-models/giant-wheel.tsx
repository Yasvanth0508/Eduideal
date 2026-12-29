"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, measure, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { wheels } from "./controls";

const R = 1.75;
const HUB = 2.35;
const rad = (deg: number) => (deg * Math.PI) / 180;
const legend = (word: string): [string, string][] => [
  ["#22C55E", "Principal branch"],
  ["#2563EB", word],
  ["#C0222E", "The cabin"],
];
export const lab: Lab = {
  title: "The Giant Wheel",
  badge: "angle ↔ height",
  sky: SKY,
  view: { position: [1.6, 3.4, 8.6], target: [0, 2.2, 0] },
  ...connect(wheels),
  modes: [
    {
      id: "sin",
      label: "sin θ = −1/2",
      steps: [
        {
          title: "Look for the height",
          text: "The radius of the wheel is 1. The height of the red cabin over the middle is sin θ.",
          equation: "height = sin θ",
          set: { sin: 60 },
        },
        {
          title: "Found, and allowed",
          text: "At −30° the cabin is 1/2 below the middle. This angle lies in the green part.",
          equation: "sin⁻¹(−1/2) = −π/6",
          set: { sin: -30 },
        },
        {
          title: "Right height, wrong side",
          text: "At −150° the height is the same. But this place is not green, so it does not count.",
          set: { sin: -150 },
        },
      ],
      legend: legend("Height"),
      takeaway:
        "Many angles have the same height. The branch chooses one of them.",
    },
    {
      id: "cos",
      label: "cos θ = −1/2",
      steps: [
        {
          title: "Look for the side way",
          text: "How far the cabin stands to the right or to the left of the middle is cos θ.",
          equation: "side way = cos θ",
          set: { cos: 30 },
        },
        {
          title: "Found, and allowed",
          text: "At 120° the cabin is 1/2 to the left. The upper half of the wheel is green.",
          equation: "cos⁻¹(−1/2) = 2π/3",
          set: { cos: 120 },
        },
      ],
      legend: legend("Side way"),
      takeaway: "For cos⁻¹ the green part is the upper half: from 0 to π.",
    },
    {
      id: "sinAll",
      label: "Branch of sin⁻¹",
      steps: [
        {
          title: "From the bottom to the top",
          text: "On the right side the cabin passes every height from −1 to 1 exactly once.",
          equation: "−π/2 ≤ θ ≤ π/2",
          set: { sinAll: 90 },
        },
      ],
      legend: legend("Height"),
      takeaway: "Every height belongs to exactly one green place.",
    },
    {
      id: "cosAll",
      label: "Branch of cos⁻¹",
      steps: [
        {
          title: "From the right to the left",
          text: "On the upper half the cabin passes every side way from 1 to −1 exactly once.",
          equation: "0 ≤ θ ≤ π",
          set: { cosAll: 180 },
        },
      ],
      legend: legend("Side way"),
      takeaway: "Every side way belongs to exactly one green place.",
    },
  ],
  build(kit, mode) {
    const up = mode.startsWith("sin");
    kit.shadow(0, 0, 6.4, 3.4);
    const steel = kit.metal("#94A3B8");
    const wheel = kit.group([0, HUB, 0]);
    for (const z of [-0.3, 0.3]) {
      kit.mesh(
        new THREE.TorusGeometry(R, 0.05, 12, 90),
        steel,
        [0, 0, z],
        wheel,
      );
      kit.mesh(
        new THREE.TorusGeometry(R * 0.55, 0.025, 8, 60),
        steel,
        [0, 0, z],
        wheel,
      );
    }
    const spin = kit.group([0, 0, 0], wheel);
    for (let i = 0; i < 12; i++) {
      const bar = kit.cylinder(0.018, R, steel, [0, 0, 0], spin);
      const a = (i / 12) * 2 * Math.PI;
      bar.position.set((Math.cos(a) * R) / 2, (Math.sin(a) * R) / 2, 0);
      bar.rotation.z = a - Math.PI / 2;
    }
    const hub = kit.cylinder(0.16, 0.9, kit.material("#334155"), [0, HUB, 0]);
    hub.rotation.x = Math.PI / 2;
    for (const z of [-0.5, 0.5])
      for (const s of [-1, 1]) {
        const leg = kit.cylinder(0.07, 2.6, kit.material("#64748B"), [
          s * 0.5,
          HUB / 2 - 0.05,
          z,
        ]);
        leg.rotation.z = s * 0.41;
      }
    kit.box(
      [5.4, 0.1, 2.2],
      kit.material("#86EFAC", { roughness: 0.9 }),
      [0, -0.03, 0],
    );
    const [low] = up ? [-90] : [0];
    const green = kit.mesh(
      new THREE.TorusGeometry(R + 0.3, 0.075, 12, 80, Math.PI),
      kit.material("#22C55E", { clearcoat: 1 }),
      [0, HUB, 0],
    );
    green.rotation.z = rad(low);
    const cabin = (color: string, size: number) => {
      const holder = kit.group();
      kit.box(
        [0.36 * size, 0.2 * size, 0.42 * size],
        kit.material(color, { clearcoat: 1 }),
        [0, -0.26 * size, 0],
        holder,
      );
      kit.box(
        [0.4 * size, 0.05 * size, 0.46 * size],
        kit.material(color, { clearcoat: 1 }),
        [0, 0.1 * size, 0],
        holder,
      );
      for (const s of [-1, 1])
        kit.cylinder(
          0.014,
          0.3 * size,
          steel,
          [s * 0.16 * size, -0.05 * size, 0],
          holder,
        );
      return holder;
    };
    const others = Array.from({ length: 7 }, (_, i) =>
      cabin(["#FDBA74", "#FDE047", "#86EFAC", "#93C5FD"][i % 4], 0.8),
    );
    const mine = cabin("#C0222E", 1.15);
    const child = kit.group([0, 0.02, 0], mine);
    kit.mesh(
      new THREE.SphereGeometry(0.095, 20, 14),
      kit.material("#E0A878"),
      [0, 0.0, 0],
      child,
    );
    const level = measure(kit, "#2563EB", 0.034);
    const line = kit.box(
      up ? [2 * R + 1, 0.022, 0.05] : [0.022, 2 * R + 1, 0.05],
      kit.material("#1E293B"),
      [0, HUB, 0],
    );
    line.visible = true;
    const place = (deg: number): V3 => [
      R * Math.cos(rad(deg)),
      HUB + R * Math.sin(rad(deg)),
      0,
    ];
    return ({ v }) => {
      const deg = v[mode] ?? 0;
      spin.rotation.z = rad(deg);
      mine.position.set(...place(deg));
      others.forEach((one, i) =>
        one.position.set(...place(deg + (i + 1) * 45)),
      );
      const [x, y] = place(deg);
      const value = up ? Math.sin(rad(deg)) : Math.cos(rad(deg));
      const from: V3 = up ? [x, HUB, 0.62] : [0, y, 0.62];
      level(
        from,
        [x, y, 0.62],
        `${num(value)}`,
        up ? [0.34, 0, 0.1] : [0, 0.24, 0.1],
      );
    };
  },
};
export default function GiantWheel() {
  return <Stage lab={lab} />;
}
export const SinWheel = pictureOf(lab, "sin");
export const CosWheel = pictureOf(lab, "cos");
