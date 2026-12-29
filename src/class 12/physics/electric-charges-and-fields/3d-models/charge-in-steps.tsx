"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import { CH, charged, drift, flat } from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const LIST = [1, 2, -3, 4, -5];
const signed = (n: number) =>
  n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0";

const lab: Lab = {
  title: "Charge Comes in Steps",
  badge: "q = ne",
  night: "storm",
  view: { position: [0.7, 3.3, 9.6], target: [0.15, 1.95, 0] },
  controls: [
    {
      id: "n",
      label: "Extra electrons on the drop",
      min: 0,
      max: 8,
      step: 1,
      initial: 1,
      modes: ["count"],
    },
    {
      id: "z",
      label: "Number of steps in the picture",
      min: 1,
      max: 5,
      step: 0.1,
      initial: 1,
      display: (value) => `10^${num(value, 1)}`,
      modes: ["smooth"],
    },
    {
      id: "k",
      label: "Charges in the box",
      min: 0,
      max: 5,
      step: 1,
      initial: 0,
      modes: ["add"],
    },
  ],
  readouts: (v, mode) =>
    mode === "count"
      ? [
          ["Number n", String(Math.round(v.n))],
          ["Charge", `−${num(v.n * 1.6, 1)} × 10⁻¹⁹ C`],
          ["1.5 electrons?", "never seen"],
        ]
      : mode === "smooth"
        ? [
            ["One step", "1.6 × 10⁻¹⁹ C"],
            ["Steps in 1 μC", "about 6 × 10¹²"],
          ]
        : [
            [
              "Total charge",
              signed(
                LIST.slice(0, Math.round(v.k)).reduce((sum, q) => sum + q, 0),
              ),
            ],
          ],
  modes: [
    {
      id: "count",
      label: "Count the steps",
      steps: [
        {
          title: "One extra electron",
          text: "This drop of oil has one electron too many. Its charge is −1.6 × 10^(−19) C. Nothing smaller was ever measured on a free body.",
          equation: "q = −1 e",
          set: { n: 1 },
        },
        {
          title: "Step by step",
          text: "Each new electron adds one full step. The charge jumps from step to step. There is no charge between two steps.",
          equation: "q = ne",
          set: { n: 4 },
        },
        {
          title: "Millikan's result",
          text: "Millikan measured many oil drops. Every charge was a whole number times e.",
          set: { n: 8 },
        },
      ],
      legend: [
        [CH.electron, "Electron"],
        [CH.minus, "Charge that is reached"],
      ],
      takeaway: "Charge is quantised: q = ne with a whole number n.",
    },
    {
      id: "smooth",
      label: "Why we do not notice it",
      steps: [
        {
          title: "Ten steps",
          text: "With a few electrons the steps are easy to see.",
          set: { z: 1 },
        },
        {
          title: "Many steps",
          text: "Go farther away. With 100 000 electrons the staircase looks like a smooth ramp.",
          set: { z: 5 },
        },
      ],
      legend: [[CH.minus, "Staircase of charge"]],
      takeaway:
        "Everyday charges have millions of millions of steps, so they look continuous.",
    },
    {
      id: "add",
      label: "Add the charges",
      steps: [
        {
          title: "An empty box",
          text: "Five charged balls wait outside. The total charge in the box is zero.",
          set: { k: 0 },
        },
        {
          title: "Use the signs",
          text: "Put in +1, +2 and −3. They add up to zero, although there is charge in the box.",
          equation: "(+1) + (+2) + (−3) = 0",
          set: { k: 3 },
        },
        {
          title: "All five",
          text: "Charges add like numbers with a sign. Charge has no direction, so it is a scalar.",
          equation: "(+1) + (+2) + (−3) + (+4) + (−5) = −1",
          set: { k: 5 },
        },
      ],
      legend: [
        [CH.plus, "Positive charge"],
        [CH.minus, "Negative charge"],
      ],
      takeaway: "The total charge is the algebraic sum of all charges.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 3);
    if (mode === "add") {
      const box = kit.box(
        [2.9, 2, 1.7],
        kit.material("#9CCBF0", { opacity: 0.2 }),
        [1.7, 1.35, 0],
      );
      box.userData.silhouette = true;
      box.userData.lift = 1.5;
      const frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(box.geometry),
        new THREE.LineBasicMaterial({ color: "#CFE9FF" }),
      );
      frame.position.copy(box.position);
      kit.root.add(frame);
      const balls = LIST.map((q, i) => {
        const ball = charged(kit, 0.24 + Math.abs(q) * 0.025);
        ball.set(q);
        ball.group.position.set(-3.4 + i * 0.75, 0.9, 0.4);
        kit.label(signed(q), [0, 0.6, 0], { parent: ball.group });
        return ball;
      });
      const meter = kit.meter([1.7, 3.35, 0]);
      kit.label("Total charge", [1.7, 4.05, 0]);
      return ({ dt, t, v }) => {
        const inside = Math.round(v.k);
        const s = Math.min(1, (dt || 0.016) * 4);
        balls.forEach(({ group }, i) => {
          const goal: V3 =
            i < inside
              ? [0.85 + (i % 3) * 0.85, i < 3 ? 0.85 : 1.65, i % 2 ? 0.3 : -0.2]
              : [-3.5 + i * 0.78, 0.75 + 0.05 * Math.sin(t * 2 + i), 0.5];
          group.position.x += (goal[0] - group.position.x) * s;
          group.position.y += (goal[1] - group.position.y) * s;
          group.position.z += (goal[2] - group.position.z) * s;
        });
        meter.set(signed(LIST.slice(0, inside).reduce((sum, q) => sum + q, 0)));
      };
    }
    if (mode === "smooth") {
      const count = 64;
      const bars = new THREE.InstancedMesh(
        new THREE.BoxGeometry(1, 1, 1),
        kit.material(CH.minus, { roughness: 0.4 }),
        count,
      );
      bars.frustumCulled = false;
      kit.root.add(bars);
      const place = new THREE.Object3D();
      const wide = 6.6;
      const word = kit.label("", [-1.7, 3.9, 0], { tone: CH.minus });
      let known = -1;
      return ({ v }) => {
        const steps = Math.min(count, Math.round(10 ** v.z));
        word(
          steps < count
            ? `${steps} steps of one electron`
            : `${Math.round(10 ** v.z).toLocaleString("en-IN")} steps: too small to see`,
        );
        if (steps === known) return;
        known = steps;
        for (let i = 0; i < count; i++) {
          const n = Math.floor((i * steps) / count) + 1;
          const high = (n / steps) * 3.1;
          place.position.set(
            ((i + 0.5) / count - 0.5) * wide,
            0.15 + high / 2,
            0,
          );
          place.scale.set((wide / count) * 1.01, high, 1.3);
          place.updateMatrix();
          bars.setMatrixAt(i, place.matrix);
        }
        bars.instanceMatrix.needsUpdate = true;
      };
    }
    // Staircase on the right, oil drop on the left.
    const stairs = Array.from({ length: 8 }, (_, i) => {
      const paint = kit.material(CH.minus, { roughness: 0.4 });
      kit.box([0.5, 0.34 * (i + 1), 1], paint, [
        0.1 + i * 0.5,
        0.1 + 0.17 * (i + 1),
        0,
      ]);
      return paint;
    });
    const bright = new THREE.Color(CH.minus);
    const dull = new THREE.Color("#3A4C61");
    const lines = swarm(kit, 8, 0.13);
    for (let i = 0; i < 8; i++) lines.paint(i, CH.electron);
    kit.label("n = 1", [0.1, -0.18, 0.7]);
    kit.label("n = 8", [3.6, -0.18, 0.7]);
    const O: V3 = [-2.3, 2.25, 0];
    const drop = kit.mesh(
      new THREE.SphereGeometry(1, 34, 24),
      kit.material("#F2B84B", { opacity: 0.42 }),
      O,
    );
    drop.userData.silhouette = true;
    drop.userData.lift = 0.8;
    const halo = kit.halo(CH.minus, 4, O);
    halo.userData.lift = -2;
    kit.label("Drop of oil", [-2.3, 3.6, 0], { tone: "#F2B84B" });
    const golds = drift(kit, 8, 0.15, CH.electron, [-2.3, 0.6, 0.6]);
    const wait = kit.mesh(new THREE.SphereGeometry(0.01), flat("#ffffff"));
    wait.visible = false;
    return ({ dt, t, v }) => {
      const n = Math.round(v.n);
      halo.material.opacity = clamp(n / 8) * 0.6;
      for (let i = 0; i < 8; i++) {
        const on = i < n;
        const a = i * 2.4 + t * 0.4;
        const y = 1 - (2 * (i + 0.5)) / 8;
        const w = Math.sqrt(1 - y * y) * 0.72;
        golds.move(
          i,
          on
            ? [O[0] + Math.cos(a) * w, O[1] + y * 0.72, Math.sin(a) * w]
            : [-2.85 + (i % 4) * 0.36, 0.75 - Math.floor(i / 4) * 0.34, 0.6],
          (dt || 0.016) * 4,
          on ? 1 : 0.55,
        );
        stairs[i].color.lerp(on ? bright : dull, 0.15);
        const jump = i === n - 1 ? 0.1 * Math.abs(Math.sin(t * 4)) : 0;
        lines.put(
          i,
          0.1 + i * 0.5,
          0.1 + 0.34 * (i + 1) + 0.15 + jump,
          0,
          Math.max(0.001, smooth(on ? 1 : 0)),
        );
      }
    };
  },
};

export default function ChargeInSteps() {
  return <Stage lab={lab} />;
}
