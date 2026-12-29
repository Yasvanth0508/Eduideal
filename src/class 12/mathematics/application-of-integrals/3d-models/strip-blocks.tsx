"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, measure } from "../../shared/model-parts";
import { loaf } from "./controls";
import { SKY } from "../../shared/sky";

const f = (x: number) => 0.5 * x * x + 1;
const [K, H, LEFT] = [1.75, 0.62, -2.7];
export const lab: Lab = {
  title: "Strips Under a Curve",
  badge: "A = ∫ y dx",
  sky: SKY,
  view: { position: [2.6, 3.6, 9.4], target: [0, 1.5, 0] },
  ...connect(loaf),
  modes: [
    {
      id: "strips",
      label: "More and more strips",
      steps: [
        {
          title: "Four thick strips",
          text: "Each strip is a rectangle with the height y and the width dx. Small gaps stay under the curve.",
          equation: "area of one strip = y dx",
          set: { strips: 4 },
        },
        {
          title: "Twelve strips",
          text: "The strips are thinner now. The gaps get smaller.",
          set: { strips: 12 },
        },
        {
          title: "Forty strips",
          text: "The gaps are almost gone. With infinitely many strips the sum is exactly the integral.",
          equation: "A = ∫ y dx = 7.5",
          set: { strips: 40 },
        },
      ],
      legend: [
        ["#3B82F6", "Strips"],
        ["#C0222E", "Curve y = f(x)"],
        ["#F59E0B", "Width dx"],
      ],
      takeaway: "An integral is the sum of very many very thin strips.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 4.6);
    const paint = ["#3B82F6", "#93C5FD"].map((color) =>
      kit.material(color, { clearcoat: 1 }),
    );
    const blocks = Array.from({ length: 40 }, (_, i) =>
      kit.box([1, 1, 1], paint[i % 2], [0, 0, 0]),
    );
    const points = Array.from({ length: 40 }, (_, i): V3 => {
      const x = (i / 39) * 3;
      return [LEFT + x * K, f(x) * H, 0.78];
    });
    for (const z of [0.78, -0.78])
      kit.mesh(
        new THREE.TubeGeometry(
          kit.path(points.map(([x, y]): V3 => [x, y, z])),
          80,
          0.05,
          10,
        ),
        kit.material("#C0222E", { clearcoat: 1 }),
      );
    const width = measure(kit, "#F59E0B", 0.03);
    const tag = kit.group([0.2, f(3) * H + 0.5, 0]);
    const name = kit.label("", [0, 0, 0], { parent: tag, tone: "#2563EB" });
    return ({ v }) => {
      const n = Math.max(1, Math.round(v.strips));
      const d = 3 / n;
      let sum = 0;
      blocks.forEach((block, i) => {
        block.visible = i < n;
        if (i >= n) return;
        const high = f(i * d);
        sum += high * d;
        block.scale.set(d * K * 0.97, high * H, 1.5);
        block.position.set(LEFT + (i + 0.5) * d * K, (high * H) / 2, 0);
      });
      width(
        [LEFT, 0.05, 1.1],
        [LEFT + d * K, 0.05, 1.1],
        `dx = ${num(d)}`,
        [0, 0, 0.45],
      );
      name(`${n} strips: ${num(sum)}   exact: 7.5`);
    };
  },
};
export default function StripBlocks() {
  return <Stage lab={lab} />;
}
