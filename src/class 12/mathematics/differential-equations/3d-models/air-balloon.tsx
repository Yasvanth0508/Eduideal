"use client";

import React from "react";
import { num, Stage, type Lab } from "../../../physics/shared/lab";
import {
  ball,
  connect,
  gauge,
  measure,
  pictureOf,
} from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { balloon } from "./controls";

const S = 0.21;
const LOW = 0.95;
const radius = (t: number) => Math.cbrt(63 * t + 27);

export const lab: Lab = {
  title: "The Balloon",
  badge: "dV/dt = 84π",
  sky: SKY,
  view: { position: [2.6, 3.2, 8.4], target: [0.4, 2, 0] },
  ...connect({ balloon }),
  modes: [
    {
      id: "balloon",
      label: "Blow air in",
      steps: [
        {
          title: "The start",
          text: "At t = 0 the radius is 3. So the volume is 36π.",
          equation: "V = 4/3 · π · 3³ = 36π",
          set: { balloon: 0 },
        },
        {
          title: "After 3 seconds",
          text: "The radius is 6. The volume is 288π. So 84π came in each second.",
          equation: "(288π − 36π) / 3 = 84π",
          set: { balloon: 3 },
        },
        {
          title: "After 6 seconds",
          text: "The tube grew equally fast all the time. But the radius grows more and more slowly.",
          equation: "r = ∛(63 · 6 + 27) ≈ 7.4",
          set: { balloon: 6 },
        },
      ],
      legend: [
        ["#C0222E", "Balloon"],
        ["#2563EB", "Volume (air inside)"],
        ["#F59E0B", "Volume after 3 seconds"],
      ],
      takeaway:
        "The volume has a constant rate. The radius does not: it follows a cube root.",
    },
  ],
  build(kit) {
    kit.shadow(-0.6, 0, 4.4, 3);
    kit.box(
      [6.6, 0.12, 3],
      kit.material("#E2E8F0", { roughness: 0.8 }),
      [0.5, -0.06, 0],
    );
    // Pump with a nozzle.
    const steel = kit.metal("#94A3B8");
    kit.cylinder(0.3, 0.7, kit.material("#334155"), [-0.6, 0.35, 0]);
    kit.cylinder(0.09, 0.3, steel, [-0.6, 0.82, 0]);
    const handle = kit.group([-1.35, 0.3, 0]);
    kit.cylinder(0.05, 0.9, steel, [0, 0.45, 0], handle);
    kit.box([0.5, 0.09, 0.12], kit.material("#C0222E"), [0, 0.92, 0], handle);
    const skin = kit.mesh(
      ball(),
      kit.material("#C0222E", { opacity: 0.5, clearcoat: 1 }),
      [-0.6, 0, 0],
    );
    const r = measure(kit, "#0F172A", 0.035);
    const air = gauge(kit, [2.9, 0, 0], "#2563EB", "V =", 288 / 560);
    return ({ v, t: seconds }) => {
      const t = v.balloon ?? 0;
      const size = radius(t) * S;
      const mid = LOW + size;
      skin.scale.setScalar(size);
      skin.position.y = mid;
      handle.position.y = 0.3 + 0.16 * Math.sin(seconds * 5);
      r(
        [-0.6, mid, 0],
        [-0.6 + size, mid, 0],
        `r = ${num(radius(t))}`,
        [0, 0.28, 0.2],
      );
      air((36 + 84 * t) / 560, `${num(36 + 84 * t)}π`);
    };
  },
};
export default function AirBalloon() {
  return <Stage lab={lab} />;
}
export const Air = pictureOf(lab, "balloon");
