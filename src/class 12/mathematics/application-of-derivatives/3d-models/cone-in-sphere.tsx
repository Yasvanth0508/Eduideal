"use client";

import React from "react";
import * as THREE from "three";
import { num, rod, Stage, type Lab } from "../../../physics/shared/lab";
import { coneInBall } from "../2d-frames/optimum";
import {
  ball,
  connect,
  drum,
  gauge,
  hat,
  measure,
  pictureOf,
} from "../../shared/model-parts";
import { SKY } from "../../shared/sky";

export const lab: Lab = {
  title: "The Cone in the Sphere",
  badge: "V = (π/3)(2Rh² − h³)",
  sky: SKY,
  view: { position: [3.2, 3.4, 8.8], target: [0.4, 1.9, 0] },
  ...connect({ cone: coneInBall }),
  modes: [
    {
      id: "cone",
      label: "Find the largest cone",
      steps: [
        {
          title: "Half and half",
          text: "The base goes through the centre of the sphere. The radius of the cone is as large as possible, but the height is only R.",
          equation: "h = R, V = 1/4 of the sphere",
          set: { cone: 1 },
        },
        {
          title: "The red triangle",
          text: "R, r and h − R make a right triangle. So r depends on h.",
          equation: "r² + (h − R)² = R²",
          set: { cone: 1.6 },
        },
        {
          title: "The largest cone",
          text: "At h = 4R/3 the slope of the volume is zero. No other cone in this sphere is larger.",
          equation: "V = (8/27) of the sphere",
          set: { cone: 1.3333 },
        },
      ],
      legend: [
        ["#93C5FD", "Sphere, radius R"],
        ["#F59E0B", "Cone"],
        ["#C0222E", "Triangle R, r, h − R"],
      ],
      takeaway: "The largest cone in a sphere has the height 4R/3.",
    },
  ],
  build(kit) {
    const R = 1.8;
    const [x, y] = [-0.6, 2];
    kit.shadow(x, 0, 4.4, 3.8);
    const cone = kit.mesh(
      hat(),
      kit.material("#F59E0B", {
        opacity: 0.62,
        clearcoat: 1,
        side: THREE.DoubleSide,
      }),
    );
    const base = kit.mesh(drum(), kit.material("#FCD34D", { opacity: 0.75 }));
    kit
      .mesh(ball(), kit.material("#93C5FD", { opacity: 0.26, clearcoat: 1 }), [
        x,
        y,
        0,
      ])
      .scale.setScalar(R);
    kit.mesh(new THREE.SphereGeometry(0.08, 16, 12), kit.material("#C0222E"), [
      x,
      y,
      0,
    ]).renderOrder = 5;
    const [slope, floor, up] = [0, 1, 2].map(() => rod(kit, "#C0222E", 0.035));
    const high = measure(kit, "#2563EB");
    const tag = kit.group();
    const name = kit.label("", [0, 0, 0], { parent: tag, tone: "#C0222E" });
    const tube = gauge(
      kit,
      [2.8, 0, -0.4],
      "#7C3AED",
      "Cone ÷ sphere =",
      8 / 27 / 0.33,
      2.8,
    );
    return ({ v }) => {
      const h = v.cone;
      const r = Math.sqrt(Math.max(0, h * (2 - h)));
      const low = y + R - h * R;
      cone.scale.set(r * R, h * R, r * R);
      cone.position.set(x, low + (h * R) / 2, 0);
      base.scale.set(r * R, 0.02, r * R);
      base.position.set(x, low, 0);
      const z = 0;
      slope([x, y, z], [x + r * R, low, z]);
      floor([x, low - 0.03, z], [x + r * R, low - 0.03, z]);
      up([x, low, z], [x, y, z]);
      tag.position.set(x + (r * R) / 2, low - 0.3, 0.3);
      name(`r = ${num(r)} R`);
      high(
        [x - R - 0.25, low, 0],
        [x - R - 0.25, y + R, 0],
        `h = ${num(h)} R`,
        [-0.5, 0, 0],
      );
      const share = (h * h * (2 - h)) / 4;
      tube(share / 0.33, num(share, 3));
    };
  },
};
export default function ConeInSphere() {
  return <Stage lab={lab} />;
}
export const Picture = pictureOf(lab, "cone");
