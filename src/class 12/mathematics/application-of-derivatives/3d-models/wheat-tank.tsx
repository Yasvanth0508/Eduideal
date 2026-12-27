"use client";

import React from "react";
import * as THREE from "three";
import { noise, num, Stage, wrap, type Lab } from "../../../physics/shared/lab";
import { wheat } from "../2d-frames/miscellaneous";
import { connect, drum, measure, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";

export const lab: Lab = {
  title: "The Wheat Tank",
  badge: "V = 100πh",
  sky: SKY,
  view: { position: [2.6, 4.6, 9.2], target: [0, 1.7, 0] },
  ...connect({ wheat }),
  modes: [
    {
      id: "wheat",
      label: "Fill the tank",
      steps: [
        {
          title: "One hour",
          text: "In one hour 314 m³ of wheat fall into the tank. They make a layer that is as wide as the tank.",
          equation: "314 = 100 × 3.14 × 1",
          set: { wheat: 1 },
        },
        {
          title: "Each layer is the same",
          text: "The tank does not get wider. So every hour adds a layer of the same height. The depth grows evenly.",
          equation: "dh/dt = 314/(100π) = 1 m/h",
          set: { wheat: 6 },
        },
      ],
      legend: [
        ["#F59E0B", "Wheat, one band for each hour"],
        ["#92400E", "Depth h"],
        ["#C0222E", "Radius 10 m"],
      ],
      takeaway: "dV/dt = (area of the base) × dh/dt.",
    },
  ],
  build(kit) {
    const R = 1.9;
    const k = 0.32;
    kit.shadow(0, 0, 6, 5);
    const bands = Array.from({ length: 8 }, (_, i) =>
      kit.mesh(
        drum(),
        kit.material(i % 2 ? "#FCD34D" : "#F59E0B", { roughness: 0.8 }),
      ),
    );
    kit
      .mesh(
        new THREE.CylinderGeometry(1, 1, 1, 56, 1, true),
        kit.material("#BFDBFE", { opacity: 0.3, side: THREE.DoubleSide }),
        [0, 1.5, 0],
      )
      .scale.set(R + 0.06, 3, R + 0.06);
    for (const y of [0.05, 3]) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(R + 0.06, 0.05, 10, 64),
        kit.metal("#94A3B8"),
        [0, y, 0],
      );
      ring.rotation.x = Math.PI / 2;
    }
    kit.cylinder(0.2, 1.1, kit.metal("#94A3B8"), [0, 3.95, 0]);
    kit.cylinder(
      0.2,
      0.4,
      kit.material("#2563EB", { clearcoat: 1 }),
      [0, 4.6, 0],
      undefined,
      0.62,
    );
    const grain = new THREE.SphereGeometry(0.05, 8, 6);
    const paint = [kit.material("#FBBF24"), kit.material("#D97706")];
    const grains = Array.from({ length: 44 }, (_, i) =>
      kit.mesh(grain, paint[i % 2]),
    );
    const high = measure(kit, "#92400E");
    const wide = measure(kit, "#C0222E");
    return ({ t, v }) => {
      const depth = v.wheat * k;
      bands.forEach((band, i) => {
        const part = Math.min(1, Math.max(0, v.wheat - i));
        band.visible = part > 0.01;
        band.scale.set(R, Math.max(0.01, part * k), R);
        band.position.y = (i + part / 2) * k + 0.03;
      });
      grains.forEach((dot, i) => {
        const u = wrap(t * 0.9 + noise(i));
        const a = noise(i, 3) * Math.PI * 2;
        dot.position.set(
          Math.cos(a) * 0.12,
          3.4 - (3.4 - depth) * u * u,
          Math.sin(a) * 0.12,
        );
      });
      high(
        [-R - 0.35, 0.03, 0],
        [-R - 0.35, depth + 0.03, 0],
        `h = ${num(v.wheat)} m`,
        [-0.6, 0, 0],
      );
      wide([0, depth + 0.07, 0], [R, depth + 0.07, 0], "10 m", [0.2, 0.24, 0]);
    };
  },
};
export default function WheatTank() {
  return <Stage lab={lab} />;
}
export const Picture = pictureOf(lab, "wheat");
