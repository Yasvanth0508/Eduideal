"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import { CH, charged } from "../../shared/charges";
import { ring } from "../../shared/atom";
import { swarm } from "../../shared/nuclei";

const raised = (value: number) =>
  String(Math.round(value)).replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]);

const lab: Lab = {
  title: "Electric Force or Gravity?",
  badge: "Fₑ : F_g = 2.4 × 10³⁹",
  night: "storm",
  view: { position: [0.3, 3.3, 8.8], target: [0, 2, 0] },
  controls: [
    {
      id: "z",
      label: "Make the gravity arrow longer",
      min: 0,
      max: 39.4,
      step: 0.2,
      initial: 0,
      display: (value) =>
        value < 0.1
          ? "true size"
          : value > 39.2
            ? "2.4 × 10³⁹ times"
            : `10${raised(value)} times`,
      modes: ["atom"],
    },
  ],
  readouts: (v, mode) =>
    mode === "atom"
      ? [
          ["Electric force at 1 Å", "2.3 × 10⁻⁸ N"],
          ["Gravitational force", "about 10⁻⁴⁷ N"],
        ]
      : [
          ["Net charge of the Earth and the Moon", "nearly zero"],
          ["Force that remains", "gravity, 2 × 10²⁰ N"],
        ],
  modes: [
    {
      id: "atom",
      label: "In an atom",
      steps: [
        {
          title: "Electron and proton",
          text: "Both forces pull the electron and the proton together. The orange arrow is the electric force. Where is the arrow of gravity?",
          set: { z: 0 },
        },
        {
          title: "Look for gravity",
          text: "Make the gravity arrow a million million million times longer. You still cannot see it.",
          set: { z: 18 },
        },
        {
          title: "At last",
          text: "Only when it is drawn 2.4 × 10^(39) times longer, it is as long as the electric arrow.",
          equation: "Fₑ / F_g = 2.4 × 10³⁹",
          set: { z: 39.4 },
        },
      ],
      legend: [
        [CH.force, "Electric force"],
        [CH.surface, "Gravitational force"],
      ],
      takeaway: "In atoms gravity can be neglected completely.",
    },
    {
      id: "sky",
      label: "In the sky",
      steps: [
        {
          title: "Then why does gravity rule the sky?",
          text: "The Earth and the Moon contain as many positive as negative charges. The electric attractions and repulsions cancel almost exactly.",
        },
        {
          title: "Mass never cancels",
          text: "There is no negative mass. So the small gravitational pulls of all atoms add up, and gravity keeps the Moon in its orbit.",
        },
      ],
      legend: [
        [CH.plus, "Positive charge"],
        [CH.minus, "Negative charge"],
        [CH.surface, "Gravitational force"],
      ],
      takeaway:
        "Charge has two signs and cancels. Mass has only one sign and adds up.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 3);
    if (mode === "sky") {
      const E: V3 = [-1.9, 2.2, 0];
      const M: V3 = [2.4, 2.2, 0];
      const earth = kit.mesh(
        new THREE.SphereGeometry(1.15, 36, 26),
        kit.material("#2F7FD0", { opacity: 0.5 }),
        E,
      );
      const moon = kit.mesh(
        new THREE.SphereGeometry(0.42, 28, 20),
        kit.material("#B9C2CC", { opacity: 0.6 }),
        M,
      );
      earth.userData.lift = 1.4;
      moon.userData.lift = 0.6;
      const land = kit.material("#4CAF6E");
      const lands = kit.group(E);
      for (const [a, b, r] of [
        [0.4, 0.4, 0.42],
        [1.4, -0.3, 0.34],
        [2.9, 0.6, 0.38],
        [4.2, -0.2, 0.44],
        [5.3, 0.7, 0.3],
      ]) {
        const patch = kit.mesh(
          new THREE.SphereGeometry(r, 16, 12),
          land,
          [
            Math.cos(a) * Math.cos(b) * 1.02,
            Math.sin(b) * 1.02,
            Math.sin(a) * Math.cos(b) * 1.02,
          ],
          lands,
        );
        patch.lookAt(E[0], E[1], E[2]);
        patch.scale.z = 0.25;
      }
      const balls = swarm(kit, 44, 0.075);
      const pulls = [
        vector(kit, CH.surface, 0.06),
        vector(kit, CH.surface, 0.06),
      ];
      kit.label("Earth", [E[0], 0.7, 0.4], { tone: "#2F7FD0" });
      kit.label("Moon", [M[0], 1.4, 0.4]);
      return ({ t, step }) => {
        lands.rotation.y = t * 0.25;
        for (let i = 0; i < 44; i++) {
          balls.paint(i, i % 2 ? CH.plus : CH.minus);
          const [centre, r, n, k] =
            i < 32
              ? ([E, 0.8, 32, i] as const)
              : ([M, 0.28, 12, i - 32] as const);
          const y = 1 - (2 * (k + 0.5)) / n;
          const w = Math.sqrt(1 - y * y) * r;
          const a = k * 2.4 + t * 0.25;
          balls.put(
            i,
            centre[0] + Math.cos(a) * w,
            centre[1] + y * r,
            centre[2] + Math.sin(a) * w,
            step === 0 ? 1 : 0.45,
          );
        }
        const grow = step === 1 ? 1 : 0.001;
        pulls[0]([-0.6, 2.2, 0.5], [-0.6 + 0.95 * grow, 2.2, 0.5], step === 1);
        pulls[1]([1.85, 2.2, 0.5], [1.85 - 0.95 * grow, 2.2, 0.5], step === 1);
      };
    }
    const O: V3 = [0, 2.15, 0];
    const far = 2.35;
    const proton = charged(kit, 0.42);
    proton.group.position.set(O[0] - far, O[1], 0);
    proton.set(4);
    const electron = charged(kit, 0.26);
    electron.group.position.set(O[0] + far, O[1], 0);
    electron.set(-4);
    kit.label("Proton", [-far, 1.35, 0], { tone: CH.plus });
    kit.label("Electron", [far, 1.55, 0], { tone: CH.minus });
    const orbit = ring(kit, 1, CH.dim, { opacity: 0.4 });
    orbit.visible = false;
    const electric = [vector(kit, CH.force, 0.07), vector(kit, CH.force, 0.07)];
    const pull = [vector(kit, CH.surface, 0.05), vector(kit, CH.surface, 0.05)];
    kit.label("Electric force", [0, 2.95, 0], { tone: CH.force });
    const word = kit.label("", [0, 1.15, 0], { tone: CH.surface });
    const most = 1.65;
    return ({ t, v }) => {
      const shake = 0.02 * Math.sin(t * 3);
      const share = 10 ** Math.min(0, v.z - 39.38);
      [-1, 1].forEach((side, i) => {
        const x = side * (far - (i ? 0.3 : 0.46));
        electric[i](
          [x, O[1] + 0.28, 0],
          [x - side * (most + shake), O[1] + 0.28, 0],
        );
        pull[i](
          [x, O[1] - 0.28, 0],
          [x - side * clamp(share) * most, O[1] - 0.28, 0],
        );
      });
      const length = share * 5;
      word(
        share > 0.9
          ? "Gravity, drawn 2.4 × 10³⁹ times longer"
          : length > 0.02
            ? `Gravity: ${num(share * 100, 1)} % of the length`
            : "Gravity: far too short to be seen",
      );
    };
  },
};

export default function ElectricOrGravity() {
  return <Stage lab={lab} />;
}
