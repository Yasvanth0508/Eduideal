"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, measure, pictureOf } from "../../shared/model-parts";
import { waves } from "./controls";
import { SKY } from "../../shared/sky";

const CURVES = {
  sine: {
    f: Math.sin,
    from: 0,
    to: 2 * Math.PI,
    wide: 0.95,
    high: 1.25,
    y: 1.75,
  },
  cube: {
    f: (x: number) => x ** 3,
    from: -2,
    to: 1,
    wide: 1.9,
    high: 0.4,
    y: 3.4,
  },
};
const COUNT = 48;
export const lab: Lab = {
  title: "Above and Below the Axis",
  badge: "A = |∫ below| + ∫ above",
  sky: SKY,
  view: { position: [2.4, 4.2, 9.6], target: [0, 1.75, 0] },
  ...connect(waves),
  modes: [
    {
      id: "sine",
      label: "y = sin x, 0 to 2π",
      steps: [
        {
          title: "Above the glass",
          text: "The glass plate is the x-axis. From 0 to π the blocks stand on the plate. Their area is 2.",
          equation: "∫ sin x dx = 2, from 0 to π",
          set: { sine: Math.PI },
        },
        {
          title: "Below the glass",
          text: "From π to 2π the blocks hang below the plate. The integral is −2, but the area is 2.",
          equation: "A = 2 + |−2| = 4",
          set: { sine: 2 * Math.PI },
        },
      ],
      legend: [
        ["#2563EB", "Above the axis"],
        ["#F97316", "Below the axis"],
        ["#BAE6FD", "x-axis"],
      ],
      takeaway: "Never add a part below the axis with a minus sign.",
    },
    {
      id: "cube",
      label: "y = x³, −2 to 1",
      steps: [
        {
          title: "A large part below",
          text: "From −2 to 0 the curve is below the axis. This part has the area 4.",
          equation: "|∫ x³ dx| = 4, from −2 to 0",
          set: { cube: 0 },
        },
        {
          title: "A small part above",
          text: "From 0 to 1 only 1/4 is added.",
          equation: "A = 4 + 1/4 = 17/4",
          set: { cube: 1 },
        },
      ],
      legend: [
        ["#2563EB", "Above the axis"],
        ["#F97316", "Below the axis"],
        ["#BAE6FD", "x-axis"],
      ],
      takeaway:
        "Cut the integral at the point where the curve crosses the axis.",
    },
  ],
  build(kit, mode) {
    const { f, from, to, wide, high, y } =
      CURVES[mode as keyof typeof CURVES] ?? CURVES.sine;
    const mid = (from + to) / 2;
    const X = (x: number) => (x - mid) * wide;
    const d = (to - from) / COUNT;
    kit.shadow(0, 0, 7.6, 3.4);
    kit.box(
      [(to - from) * wide + 1, 0.05, 1.9],
      kit.material("#BAE6FD", { opacity: 0.5, clearcoat: 1 }),
      [0, y, 0],
    );
    for (const side of [-1, 1])
      for (const z of [-0.8, 0.8])
        kit.cylinder(0.04, y, kit.metal("#94A3B8"), [
          side * (((to - from) * wide) / 2 + 0.4),
          y / 2,
          z,
        ]);
    const blue = kit.material("#2563EB", { clearcoat: 1 });
    const orange = kit.material("#F97316", { clearcoat: 1 });
    const blocks = Array.from({ length: COUNT }, (_, i) => {
      const x = from + (i + 0.5) * d;
      const size = f(x) * high;
      return kit.box(
        [d * wide * 0.9, Math.max(0.01, Math.abs(size)), 1.2],
        size >= 0 ? blue : orange,
        [X(x), y + size / 2, 0],
      );
    });
    const points = Array.from({ length: 60 }, (_, i): V3 => {
      const x = from + ((to - from) * i) / 59;
      return [X(x), y + f(x) * high, 0.64];
    });
    kit.mesh(
      new THREE.TubeGeometry(kit.path(points), 120, 0.045, 10),
      kit.material("#1E3A8A", { clearcoat: 1 }),
    );
    const size = measure(kit, "#C0222E", 0.03);
    return ({ v }) => {
      const x = v[mode];
      blocks.forEach((block, i) => {
        block.visible = from + (i + 0.5) * d <= x + 1e-6;
      });
      const now = f(x);
      size(
        [X(x), y, 0.75],
        [X(x), y + now * high, 0.75],
        `y = ${num(Math.abs(now) < 0.005 ? 0 : now)}`,
        [0.5, 0, 0.1],
      );
    };
  },
};
export default function AboveBelow() {
  return <Stage lab={lab} />;
}
export const Sine = pictureOf(lab, "sine");
export const Cube = pictureOf(lab, "cube");
