"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab } from "../../../physics/shared/lab";
import { connect, measure, pictureOf } from "../../shared/model-parts";
import { plate } from "./controls";
import { SKY } from "../../shared/sky";

const SHAPES = {
  wide: { a: 4, b: 3, area: "12π" },
  high: { a: 2, b: 3, area: "6π" },
};
const COUNT = 30;
export const lab: Lab = {
  title: "The Ellipse in Four Quarters",
  badge: "A = πab",
  sky: SKY,
  view: { position: [2.8, 3.2, 9.6], target: [0, 1.95, 0] },
  ...connect(plate),
  modes: (["wide", "high"] as const).map((id) => {
    const { a, b, area } = SHAPES[id];
    return {
      id,
      label: `a = ${a}, b = ${b}`,
      steps: [
        {
          title: "Thin strips",
          text: `In the first quarter each strip stands between the x-axis and the ellipse. Its height is y = (${b}/${a})√(${a * a} − x²).`,
          equation: "dA = y dx",
          set: { [id]: a * 0.35 },
        },
        {
          title: "Four equal quarters",
          text: "The other three quarters are mirror pictures of the first one. So one integral is enough.",
          equation: `A = 4 ∫ y dx, from 0 to ${a}`,
          set: { [id]: a * 0.75 },
        },
        {
          title: "The whole ellipse",
          text: "All strips together fill the ellipse.",
          equation: `A = π × ${a} × ${b} = ${area}`,
          set: { [id]: a },
        },
      ],
      legend: [
        ["#2563EB", "First quarter"],
        ["#93C5FD", "Its three mirror pictures"],
        ["#1E3A8A", "Ellipse"],
      ] as [string, string][],
      takeaway: "Area of an ellipse = 4 × area of one quarter = πab.",
    };
  }),
  build(kit, mode) {
    const { a, b } = SHAPES[mode as keyof typeof SHAPES] ?? SHAPES.wide;
    const k = 0.6;
    const y0 = 2;
    kit.shadow(0, 0, 6.4, 2.6);
    const main = kit.material("#2563EB", { clearcoat: 1 });
    const pale = kit.material("#93C5FD", { clearcoat: 1 });
    const d = a / COUNT;
    const strips = Array.from({ length: COUNT }, (_, i) => {
      const x = (i + 0.5) * d;
      const high = b * Math.sqrt(1 - (x / a) ** 2);
      return [
        [1, 1],
        [-1, 1],
        [-1, -1],
        [1, -1],
      ].map(([sx, sy], q) => {
        const block = kit.box([d * k * 0.9, high * k, 0.5], q ? pale : main, [
          sx * x * k,
          y0 + (sy * high * k) / 2,
          0,
        ]);
        return block;
      });
    });
    const rim = Array.from({ length: 81 }, (_, i) => {
      const t = (i / 80) * 2 * Math.PI;
      return new THREE.Vector3(
        a * k * Math.cos(t),
        y0 + b * k * Math.sin(t),
        0,
      );
    });
    kit.mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(rim, true),
        160,
        0.055,
        10,
        true,
      ),
      kit.material("#1E3A8A", { clearcoat: 1 }),
    );
    const bar = kit.material("#334155");
    const across = kit.cylinder(0.025, 2 * a * k + 1.2, bar, [0, y0, 0.3]);
    across.rotation.z = Math.PI / 2;
    kit.cylinder(0.025, 2 * b * k + 0.5, bar, [0, y0, 0.3]);
    kit.label("x", [a * k + 0.75, y0, 0.3], { tone: "#334155" });
    kit.label("y", [0, y0 + b * k + 0.42, 0.3], { tone: "#334155" });
    const high = measure(kit, "#C0222E", 0.028);
    return ({ v }) => {
      const x = v[mode];
      strips.forEach((four, i) => {
        const on = (i + 0.5) * d <= x + 1e-6;
        for (const block of four) block.visible = on;
      });
      const y = b * Math.sqrt(Math.max(0, 1 - (x / a) ** 2));
      high(
        [x * k, y0, 0.34],
        [x * k, y0 + y * k, 0.34],
        `y = ${num(y)}`,
        [0.5, 0, 0],
      );
    };
  },
};
export default function EllipsePlate() {
  return <Stage lab={lab} />;
}
export const Wide = pictureOf(lab, "wide");
export const High = pictureOf(lab, "high");
