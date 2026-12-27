"use client";

import React from "react";
import * as THREE from "three";
import {
  noise,
  num,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../../physics/shared/lab";
import { cone, coneRows } from "./controls";
import { SKY } from "../../shared/sky";

const SCALE = 0.088;
export const lab: Lab = {
  title: "The Sand Cone",
  badge: "V = (1/3)πr²h,  r = 6h",
  sky: SKY,
  view: { position: [3.3, 4.5, 10.8], target: [0, 1.9, 0] },
  controls: [cone],
  readouts: (v) => coneRows(v.h),
  modes: [
    {
      id: "pour",
      label: "Pour the sand",
      steps: [
        {
          title: "Always the same shape",
          text: "Sand falls from a pipe at 12 cm³ in each second. The cone grows, but its shape stays: the radius is always 6 times the height.",
          equation: "r = 6h",
          set: { h: 1.5 },
        },
        {
          title: "One letter less",
          text: "Put r = 6h into the volume. Now only h is left, and we can differentiate.",
          equation: "V = (1/3)π(6h)²h = 12πh³",
          set: { h: 2.6 },
        },
        {
          title: "At h = 4 cm",
          text: "The cone is wide now. The same sand makes only a very thin layer.",
          equation: "dh/dt = 12/(36π × 4²) = 1/(48π) cm/s",
          set: { h: 4 },
        },
      ],
      legend: [
        ["#F2B84B", "Sand"],
        ["#C0222E", "Height h"],
        ["#2563EB", "Radius r"],
      ],
      takeaway:
        "Use the given relation first, so that only one variable is left.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 7);
    const sand = kit.mesh(
      new THREE.ConeGeometry(1, 1, 64),
      kit.material("#F2B84B", { roughness: 0.9 }),
    );
    const skin = kit.mesh(
      new THREE.ConeGeometry(1, 1, 64),
      kit.material("#FDE68A", { opacity: 0.42 }),
    );
    // Pipe with a funnel on a stand.
    kit.cylinder(
      0.2,
      1.3,
      kit.material("#2563EB", { clearcoat: 1 }),
      [0, 3.35, 0],
    );
    kit.cylinder(0.24, 0.12, kit.metal("#CBD5E1"), [0, 2.72, 0]);
    kit.cylinder(
      0.2,
      0.6,
      kit.material("#EF4444", { clearcoat: 1 }),
      [0, 4.25, 0],
      undefined,
      0.75,
    );
    kit.cylinder(
      0.72,
      0.06,
      kit.material("#E0A03A", { roughness: 0.9 }),
      [0, 4.52, 0],
    );
    kit.box([0.16, 3.6, 0.16], kit.material("#64748B"), [-3.4, 1.8, -1.6]);
    const beam = kit.box(
      [3.8, 0.14, 0.14],
      kit.material("#64748B"),
      [-1.72, 3.5, -0.8],
    );
    beam.rotation.y = -0.44;
    // Toy bucket and spade at the side.
    const bucket = kit.group([3.5, 0, -1.7]);
    kit.cylinder(
      0.36,
      0.7,
      kit.material("#22C55E", { clearcoat: 1 }),
      [0, 0.35, 0],
      bucket,
      0.48,
    );
    kit.cylinder(
      0.42,
      0.05,
      kit.material("#F2B84B", { roughness: 0.9 }),
      [0, 0.68, 0],
      bucket,
    );
    const spade = kit.group([4.2, 0.55, -1.4]);
    spade.rotation.z = 0.35;
    kit.cylinder(0.05, 1.1, kit.material("#92400E"), [0, 0.3, 0], spade);
    kit.box([0.34, 0.42, 0.06], kit.material("#EF4444"), [0, -0.35, 0], spade);
    const grain = new THREE.SphereGeometry(0.045, 8, 6);
    const paint = [kit.material("#F2B84B"), kit.material("#E0A03A")];
    const grains = Array.from({ length: 54 }, (_, i) =>
      kit.mesh(grain, paint[i % 2]),
    );
    const up = vector(kit, "#C0222E", 0.045);
    const out = vector(kit, "#2563EB", 0.045);
    const high = kit.group([0, 0, 0]);
    const wide = kit.group([0, 0, 0]);
    const tall = kit.label("", [0, 0, 0], { parent: high, tone: "#C0222E" });
    const far = kit.label("", [0, 0, 0], { parent: wide, tone: "#2563EB" });
    return ({ t, v }) => {
      const h = v.h * SCALE * 1.7;
      const r = v.h * 6 * SCALE;
      sand.scale.set(r, h, r);
      sand.position.y = h / 2;
      const grow = 1 + 0.045 * (0.5 - 0.5 * Math.cos(t * 2.4));
      skin.scale.set(r * grow, h * grow * 1.03, r * grow);
      skin.position.y = (h * grow * 1.03) / 2;
      grains.forEach((dot, i) => {
        const u = wrap(t * (0.75 + 0.2 * noise(i, 2)) + noise(i));
        const a = noise(i, 3) * Math.PI * 2;
        if (u < 0.6) {
          const fall = (u / 0.6) ** 2;
          dot.position.set(
            Math.cos(a) * 0.09,
            2.68 - (2.68 - h) * fall,
            Math.sin(a) * 0.09,
          );
        } else {
          // Then the grain slides down the side.
          const s = (u - 0.6) / 0.4;
          dot.position.set(
            Math.cos(a) * r * s,
            h * (1 - s) + 0.04,
            Math.sin(a) * r * s,
          );
        }
      });
      const edge = r + 0.35;
      up([edge, 0.02, 0], [edge, h, 0]);
      out([0, 0.05, r + 0.3], [r, 0.05, r + 0.3]);
      high.position.set(edge + 0.1, h + 0.3, 0);
      wide.position.set(r / 2, 0.05, r + 0.72);
      tall(`h = ${num(v.h, 2)} cm`);
      far(`r = 6h = ${num(6 * v.h, 1)} cm`);
    };
  },
};
export default function SandCone() {
  return <Stage lab={lab} />;
}
export const Sand = ({ value }: { value: number }) => (
  <Stage
    lab={lab}
    embed={{ mode: "pour", values: { h: value }, className: "h-full w-full" }}
  />
);
