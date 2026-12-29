"use client";

import React from "react";
import * as THREE from "three";
import { num, rod, Stage, type Lab } from "../../../physics/shared/lab";
import { canInBall, canInCone } from "../2d-frames/optimum";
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

const PI = Math.PI;
export const lab: Lab = {
  title: "The Cylinder Inside",
  badge: "V = πr²h",
  sky: SKY,
  view: { position: [3.2, 3.6, 8.8], target: [0.4, 1.9, 0] },
  ...connect({ sphere: canInBall, cone: canInCone }),
  modes: [
    {
      id: "sphere",
      label: "In a sphere",
      steps: [
        {
          title: "A flat coin",
          text: "A low cylinder can be wide, but it holds little.",
          equation: "r² = R² − h²/4",
          set: { sphere: 0.4 },
        },
        {
          title: "A thin stick",
          text: "A high cylinder must be thin, because its edges have to touch the sphere.",
          set: { sphere: 1.8 },
        },
        {
          title: "The largest cylinder",
          text: "At h = 2R/√3 the slope of the volume is zero.",
          equation: "V = 4πR³/(3√3)",
          set: { sphere: 1.155 },
        },
      ],
      legend: [
        ["#6EE7B7", "Sphere"],
        ["#EF4444", "Cylinder"],
        ["#1E293B", "Triangle R, r, h/2"],
      ],
      takeaway: "The largest cylinder in a sphere has the height 2R/√3.",
    },
    {
      id: "cone",
      label: "In a cone",
      steps: [
        {
          title: "High and thin",
          text: "Near the tip of the cone there is little room, so a high cylinder is very thin.",
          equation: "r = (h − x) tan α",
          set: { cone: 0.75 },
        },
        {
          title: "Low and wide",
          text: "A very low cylinder is wide, but it holds little.",
          set: { cone: 0.1 },
        },
        {
          title: "One third of the height",
          text: "At x = h/3 the slope of the volume is zero.",
          equation: "V = (4/27) πh³ tan²α",
          set: { cone: 0.3333 },
        },
      ],
      legend: [
        ["#FCD34D", "Cone"],
        ["#2563EB", "Cylinder"],
        ["#F59E0B", "Greatest volume"],
      ],
      takeaway: "The largest cylinder in a cone has one third of its height.",
    },
  ],
  build(kit, mode) {
    const x = -0.6;
    kit.shadow(x, 0, 4.6, 4);
    const round = mode === "sphere";
    const can = kit.mesh(
      drum(),
      kit.material(round ? "#EF4444" : "#2563EB", {
        opacity: round ? 0.6 : 1,
        clearcoat: 1,
      }),
    );
    const high = measure(kit, "#2563EB");
    const wide = measure(kit, "#C0222E");
    if (round) {
      const [R, y] = [1.8, 2];
      kit
        .mesh(
          ball(),
          kit.material("#6EE7B7", { opacity: 0.28, clearcoat: 1 }),
          [x, y, 0],
        )
        .scale.setScalar(R);
      const [slope, floor, up] = [0, 1, 2].map(() =>
        rod(kit, "#1E293B", 0.035),
      );
      const tube = gauge(kit, [2.8, 0, -0.4], "#7C3AED", "V =", 1 / 1.1, 2.8);
      return ({ v }) => {
        const h = v.sphere;
        const r = Math.sqrt(1 - (h * h) / 4);
        can.scale.set(r * R, h * R, r * R);
        can.position.set(x, y, 0);
        const low = y - (h * R) / 2 + 0.02;
        slope([x, y, 0], [x + r * R, low, 0]);
        floor([x, low, 0], [x + r * R, low, 0]);
        up([x, low, 0], [x, y, 0]);
        high(
          [x - R - 0.25, y - (h * R) / 2, 0],
          [x - R - 0.25, y + (h * R) / 2, 0],
          `h = ${num(h)} R`,
          [-0.5, 0, 0],
        );
        wide(
          [x, y + (h * R) / 2 + 0.03, 0],
          [x + r * R, y + (h * R) / 2 + 0.03, 0],
          `r = ${num(r)} R`,
          [0, 0.24, 0],
        );
        const volume = PI * r * r * h;
        tube(volume / 2.418 / 1.1, `${num(volume)} R³`);
      };
    }
    const [H, R] = [3.9, 2];
    kit
      .mesh(
        hat(),
        kit.material("#FCD34D", {
          opacity: 0.36,
          clearcoat: 1,
          side: THREE.DoubleSide,
        }),
        [x, H / 2 + 0.05, 0],
      )
      .scale.set(R, H, R);
    const edge = kit.mesh(
      new THREE.TorusGeometry(R, 0.03, 8, 60),
      kit.material("#92400E"),
      [x, 0.05, 0],
    );
    edge.rotation.x = PI / 2;
    const all = measure(kit, "#92400E");
    const tube = gauge(kit, [2.9, 0, -0.4], "#7C3AED", "V =", 1 / 1.1, 2.8);
    return ({ v }) => {
      const u = v.cone;
      const r = (1 - u) * R;
      can.scale.set(r, u * H, r);
      can.position.set(x, (u * H) / 2 + 0.05, 0);
      all(
        [x - R - 0.3, 0.05, 0],
        [x - R - 0.3, H + 0.05, 0],
        "h",
        [-0.25, 0, 0],
      );
      high(
        [x + r + 0.14, 0.05, 0.6],
        [x + r + 0.14, u * H + 0.05, 0.6],
        `x = ${num(u)} h`,
        [0.5, 0.1, 0],
      );
      wide([x, u * H + 0.09, 0], [x + r, u * H + 0.09, 0], "r", [0, 0.22, 0]);
      const volume = u * (1 - u) ** 2;
      tube(volume / (4 / 27) / 1.1, `${num(volume, 3)} πh³tan²α`);
    };
  },
};
export default function CylinderInside() {
  return <Stage lab={lab} />;
}
export const InSphere = pictureOf(lab, "sphere");
export const InCone = pictureOf(lab, "cone");
