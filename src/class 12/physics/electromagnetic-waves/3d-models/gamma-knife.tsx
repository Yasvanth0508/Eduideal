"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  column,
  INK,
  mixColor,
  num,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

const MOST = 12;
const lab: Lab = {
  title: "Many Weak Beams, One Strong Point",
  badge: "Gamma rays in medicine",
  view: { position: [0.8, 3.9, 8.8], target: [-0.1, 1.95, 0] },
  controls: [
    {
      id: "n",
      label: "Number of beams",
      min: 1,
      max: MOST,
      step: 1,
      initial: 1,
    },
    {
      id: "p",
      label: "Strength of each beam",
      unit: "%",
      min: 5,
      max: 100,
      step: 5,
      initial: 100,
    },
  ],
  readouts: (v) => [
    ["Dose of the tumour", `${num(v.n * v.p, 0)} %`],
    ["Dose of healthy tissue in each beam", `${num(v.p, 0)} %`],
    ["Tumour cells die at about", "100 %"],
  ],
  modes: [
    {
      id: "beams",
      label: "Treat a tumour",
      steps: [
        {
          title: "One strong beam",
          text: "Gamma rays from cobalt-60 kill the cells of a tumour. But one strong beam also harms all the healthy tissue on its way.",
          set: { n: 1, p: 100 },
        },
        {
          title: "Use many directions",
          text: "Take weak beams from many sides. All of them meet in the tumour.",
          set: { n: 6, p: 20 },
        },
        {
          title: "The doses add up",
          text: "Each beam alone does little harm. In the tumour twelve weak beams together are strong enough to destroy it.",
          equation: "12 × 10 % = 120 %",
          set: { n: 12, p: 10 },
        },
        {
          title: "Too weak",
          text: "If the sum is too small, the tumour survives. The doctors plan the dose with great care.",
          set: { n: 4, p: 10 },
        },
      ],
      legend: [
        ["#0E9AA7", "Gamma rays"],
        [INK.current, "Tumour"],
        ["#EDBB95", "Healthy tissue"],
      ],
      takeaway:
        "Gamma rays come from atomic nuclei. Used with care they cure, used carelessly they harm.",
    },
  ],
  build(kit) {
    kit.shadow(-0.9, 0, 5.4, 4);
    const O: V3 = [-0.9, 2.1, 0];
    const head = kit.mesh(
      new THREE.SphereGeometry(1.15, 36, 26),
      kit.material("#EDBB95", { opacity: 0.34 }),
      O,
    );
    head.scale.set(1.12, 1, 1);
    head.userData.lift = 1.2;
    // Folds of the brain
    for (let i = 0; i < 5; i++) {
      const fold = kit.mesh(
        new THREE.TorusGeometry(0.82 - Math.abs(i - 2) * 0.13, 0.05, 7, 44),
        kit.material("#F3A9B0", { opacity: 0.6 }),
        [O[0] - 0.56 + i * 0.28, O[1], 0],
      );
      fold.rotation.y = Math.PI / 2;
    }
    const tumour = kit.group([O[0] + 0.12, O[1] + 0.05, 0.1]);
    const flesh = kit.material(INK.current);
    for (let i = 0; i < 9; i++) {
      const y = 1 - (2 * (i + 0.5)) / 9;
      const a = i * 2.4;
      const r = Math.sqrt(1 - y * y);
      const lump = kit.mesh(
        new THREE.SphereGeometry(0.14, 16, 12),
        flesh,
        [Math.cos(a) * r * 0.15, y * 0.15, Math.sin(a) * r * 0.15],
        tumour,
      );
      lump.userData.lift = 0.8;
    }
    const sources = Array.from({ length: MOST }, (_, i) => {
      // Spread over the upper half of a sphere, first beams far apart.
      const order = (i * 5) % MOST;
      const a = (order / MOST) * Math.PI * 2 + 0.4;
      const up = [0.1, 0.62, 0.32][i % 3];
      const r = Math.sqrt(1 - up * up);
      const way: V3 = [Math.cos(a) * r, up, Math.sin(a) * r];
      const at = (d: number): V3 => [
        tumour.position.x + way[0] * d,
        tumour.position.y + way[1] * d,
        tumour.position.z + way[2] * d,
      ];
      const box = kit.group(at(2.15));
      box.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(...way),
      );
      kit.cylinder(0.2, 0.42, kit.metal("#64748B"), [0, 0.16, 0], box);
      kit.cylinder(0.11, 0.14, kit.material("#0E9AA7"), [0, -0.1, 0], box);
      const side = new THREE.Vector3(...way)
        .cross(new THREE.Vector3(0, 1, 0))
        .normalize();
      return { at, box, side, line: string(kit, "#0E9AA7", 0.03), size: 0 };
    });
    const dose = column(kit, [2.45, 0.7, 0], 2.7, INK.current, 0.27);
    const harm = column(kit, [3.4, 0.7, 0], 2.7, "#E0A36F", 0.27);
    kit.label("Tumour", [2.2, 0.3, 0.4], { tone: INK.current });
    kit.label("Healthy", [3.6, 0.3, 0.4], { tone: "#E0A36F" });
    const limit = kit.box([1.75, 0.03, 0.03], kit.material(INK.dark), [
      2.92,
      0.7 + (2.7 * 100) / 130,
      0.3,
    ]);
    limit.userData.lift = 1;
    kit.label("needed", [2.92, 0.7 + (2.7 * 100) / 130 + 0.2, 0.3]);
    const word = kit.label("", [O[0], 4.2, 0]);
    let health = 1;
    return ({ dt, t, v }) => {
      const count = Math.round(v.n);
      const total = (count * v.p) / 100;
      sources.forEach((source, i) => {
        source.size +=
          ((i < count ? 1 : 0) - source.size) * Math.min(1, dt * 6);
        source.box.visible = source.size > 0.03;
        source.box.scale.setScalar(Math.max(0.01, source.size));
        const wide = 0.02 + (v.p / 100) * 0.08;
        source.line.draw(
          Array.from({ length: 61 }, (_, k): V3 => {
            const d = 1.98 * (1 - k / 60);
            const s = Math.sin(d * 46 + t * 13) * wide;
            const [x, y, z] = source.at(d);
            return [
              x + source.side.x * s,
              y + source.side.y * s,
              z + source.side.z * s,
            ];
          }),
          source.size > 0.6,
        );
      });
      // The tumour shrinks when the sum is large enough and recovers otherwise.
      health = clamp(health + (total >= 0.99 ? -0.16 : 0.5) * dt, 0.32, 1);
      tumour.scale.setScalar(health * (1 + Math.sin(t * 5) * 0.02));
      flesh.color.copy(mixColor("#64748B", INK.current, (health - 0.3) / 0.7));
      dose(total / 1.3);
      harm(v.p / 130);
      word(
        total >= 0.99
          ? v.p > 60
            ? "Tumour dies, but tissue is harmed"
            : "Tumour dies, tissue is spared"
          : "Dose too small",
      );
    };
  },
};

export default function GammaKnife() {
  return <Stage lab={lab} />;
}
