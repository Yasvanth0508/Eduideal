"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { trays } from "./controls";

const TONES = ["#2563EB", "#C0222E", "#15803D", "#7C3AED"];
const SETS = {
  fours: {
    from: 0,
    to: 12,
    by: 4,
    names: ["0, 4, 8, 12", "1, 5, 9", "2, 6, 10", "3, 7, 11"],
  },
  even: { from: 1, to: 5, by: 2, names: ["2, 4", "1, 3, 5"] },
};
export const lab: Lab = {
  title: "Balls in Equivalence Classes",
  badge: "[a] = all elements related to a",
  sky: SKY,
  view: { position: [0, 6.6, 10.6], target: [0, 0.4, 0.5] },
  ...connect(trays),
  modes: [
    {
      id: "fours",
      label: "|a − b| is a multiple of 4",
      steps: [
        {
          title: "Thirteen numbers",
          text: "The balls carry the numbers 0 to 12. Two balls are related if their distance is 0, 4, 8 or 12.",
          equation: "(1, 5) ∈ R, because |1 − 5| = 4",
          set: { fours: 0 },
        },
        {
          title: "They roll apart",
          text: "Every ball rolls to the tray of its relatives. No ball belongs to two trays.",
          set: { fours: 0.6 },
        },
        {
          title: "Four classes",
          text: "In one tray all balls are related to each other. The tray of 1 holds 1, 5 and 9.",
          equation: "[1] = {1, 5, 9}",
          set: { fours: 1 },
        },
      ],
      legend: TONES.map((tone, i) => [tone, SETS.fours.names[i]]),
      takeaway: "The classes cover all elements, and no two classes overlap.",
    },
    {
      id: "even",
      label: "|a − b| is even",
      steps: [
        {
          title: "Five numbers",
          text: "Two balls are related if their distance is even.",
          equation: "(1, 5) ∈ R, because |1 − 5| = 4",
          set: { even: 0 },
        },
        {
          title: "Two classes",
          text: "The odd numbers go to one tray and the even numbers to the other one.",
          equation: "{1, 3, 5} and {2, 4}",
          set: { even: 1 },
        },
      ],
      legend: [
        [TONES[0], "even"],
        [TONES[1], "odd"],
      ],
      takeaway: "Odd minus even is odd. So no arrow joins the two trays.",
    },
  ],
  build(kit, mode) {
    const { from, to, by, names } =
      SETS[mode as keyof typeof SETS] ?? SETS.fours;
    const numbers = Array.from({ length: to - from + 1 }, (_, i) => from + i);
    const wide = by === 4 ? 2.05 : 3.2;
    const trayX = (k: number) => (k - (by - 1) / 2) * (wide + 0.22);
    kit.shadow(0, 0.4, 10, 7.4);
    kit.box(
      [9.6, 0.16, 6.2],
      kit.material("#E8D9C3", { roughness: 0.8 }),
      [0, -0.08, 0.3],
    );
    names.forEach((name, k) => {
      const x = trayX(k);
      const wood = kit.material(TONES[k], { roughness: 0.6 });
      kit.box([wide, 0.1, 2.5], kit.material("#FFFFFF", { roughness: 0.9 }), [
        x,
        0.05,
        1.75,
      ]);
      for (const side of [-1, 1]) {
        kit.box([0.09, 0.36, 2.5], wood, [x + (side * wide) / 2, 0.18, 1.75]);
        kit.box([wide, 0.36, 0.09], wood, [x, 0.18, 1.75 + side * 1.25]);
      }
      kit.label(`{${name}}`, [x, 0.5, 3.15], { tone: TONES[k] });
    });
    const inTray = numbers.map((n) => numbers.filter((m) => m % by === n % by));
    const balls = numbers.map((n, i) => {
      const k = n % by;
      const list = inTray[i];
      const place = list.indexOf(n);
      const cols = Math.min(2, list.length);
      const start: V3 = [
        (i - (numbers.length - 1) / 2) * (numbers.length > 8 ? 0.68 : 1.3),
        0.36,
        -1.9 + (i % 2) * 0.5,
      ];
      const goal: V3 = [
        trayX(k) + ((place % cols) - (cols - 1) / 2) * 0.86,
        0.44,
        1.2 + Math.floor(place / 2) * 0.95,
      ];
      const holder = kit.group(start);
      const ball = kit.mesh(
        new THREE.SphereGeometry(0.34, 32, 22),
        kit.material(TONES[k], { clearcoat: 1, roughness: 0.25 }),
        [0, 0, 0],
        holder,
      );
      kit.text(String(n), 0.86, "#FFFFFF", [0, 0.22, 0.33], holder);
      return { holder, ball, start, goal, wait: (i / numbers.length) * 0.45 };
    });
    return ({ v }) => {
      const share = v[mode] ?? 0;
      for (const { holder, ball, start, goal, wait } of balls) {
        const t = Math.min(1, Math.max(0, (share - wait) / 0.52));
        const s = t * t * (3 - 2 * t);
        holder.position.set(
          start[0] + (goal[0] - start[0]) * s,
          start[1] + (goal[1] - start[1]) * s + Math.sin(Math.PI * s) * 0.75,
          start[2] + (goal[2] - start[2]) * s,
        );
        ball.rotation.x = s * 9;
      }
    };
  },
};
export default function ClassTrays() {
  return <Stage lab={lab} />;
}
export const Fours = pictureOf(lab, "fours");
export const Even = pictureOf(lab, "even");
