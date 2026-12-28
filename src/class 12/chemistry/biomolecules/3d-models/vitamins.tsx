"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, wrap, type V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../organic/3d-models/stage";
import { follower, grow, mix, smooth } from "./mol";

const FAT = "#D9820F";
const WATER = "#1F74D4";
const VITAMINS: { name: string; fat: boolean; home: V3; days: number }[] = [
  { name: "A", fat: true, home: [-1.15, 3.0, 0.55], days: 99 },
  { name: "D", fat: true, home: [-0.4, 2.75, 0.95], days: 99 },
  { name: "E", fat: true, home: [0.45, 3.05, 0.7], days: 99 },
  { name: "K", fat: true, home: [1.15, 2.75, 0.5], days: 99 },
  { name: "C", fat: false, home: [1.2, 1.15, 0.55], days: 4 },
  { name: "B₁", fat: false, home: [0.45, 1.6, 0.85], days: 9 },
  { name: "B₂", fat: false, home: [-0.35, 1.0, 1.0], days: 14 },
  { name: "B₆", fat: false, home: [0.45, 0.75, 0.7], days: 19 },
  { name: "B₁₂", fat: false, home: [-1.15, 1.45, 0.6], days: 99 },
];

export const lab: Lab = {
  title: "Fat-Soluble or Water-Soluble?",
  badge: "8.2 – 8.3 · VITAMINS",
  view: { position: [1.6, 4.7, 11.4], target: [0.35, 2.75, 0] },
  controls: [
    {
      id: "days",
      label: "Time without vitamins in the diet",
      unit: "days",
      min: 0,
      max: 30,
      step: 1,
      initial: 0,
    },
  ],
  readouts: (v) => {
    const left = VITAMINS.filter((x) => !x.fat && x.days > v.days).length;
    return [
      ["Fat-soluble left", "4 of 4"],
      ["Water-soluble left", `${left} of 5`],
      [
        "Most at risk",
        v.days < 4 ? "None yet" : "Vitamin C and most B vitamins",
      ],
    ];
  },
  modes: [
    {
      id: "store",
      label: "Stores",
      steps: [
        {
          title: "Nine vitamins, two layers",
          text: "The gold layer stands for body fat and the liver. The blue layer stands for blood and body water. Where will each vitamin go?",
          set: { days: 0 },
        },
        {
          title: "Like dissolves like",
          text: "A, D, E and K are non-polar and settle in the fat layer. Vitamin C and the B vitamins are polar and settle in the water layer.",
          set: { days: 0 },
        },
        {
          title: "Now stop the supply",
          text: "Water-soluble vitamins leave with urine, shown by the tap. Vitamins stored in fat and the liver stay behind.",
          set: { days: 22 },
        },
        {
          title: "The exception: B₁₂",
          text: "Vitamin B₁₂ dissolves in water, but the liver keeps a store of it. Shortage usually takes years to appear.",
          set: { days: 22 },
        },
        {
          title: "What this means for food",
          text: "Eat fruit and vegetables regularly to replace vitamin C. Take care with high doses of A and D, because stored vitamins can build up.",
          set: { days: 0 },
        },
      ],
      legend: [
        [FAT, "Fat-soluble: A, D, E, K"],
        [WATER, "Water-soluble: B group, C"],
      ],
      takeaway:
        "Remember ADEK for fat-soluble. The day counts here are only illustrative. Real stores differ from person to person.",
    },
  ],
  build(kit) {
    const beaker = kit.beaker([0, 0, 0], 1.95, 3.9, "#7CC4F5", 2.15);
    const oil = kit.group([0, 2.15, 0], beaker.group);
    kit.liquid(oil, 1.9, "#F0B429", 1.15, 0.36);

    // Drain at the base of the water layer.
    const steel = kit.metal("#A5B0BD");
    const pipe = kit.cylinder(0.11, 1, steel, [2.35, 0.55, 0]);
    pipe.rotation.z = Math.PI / 2;
    kit.cylinder(0.11, 0.3, steel, [2.82, 0.42, 0]);
    const valve = kit.box(
      [0.12, 0.34, 0.12],
      kit.material(COLORS.brand),
      [2.4, 0.78, 0],
    );
    const drops = Array.from({ length: 4 }, () => kit.ion("", "#3FA7E8", 0.07));
    const exit = kit.path([
      [1.4, 0.6, 0.35],
      [2.0, 0.55, 0.1],
      [2.82, 0.5, 0],
      [2.86, -0.1, 0.05],
    ]);

    kit.label("Fat and liver store", [-3.1, 3.0, 0.4], {
      to: [-1.9, 2.85, 0.2],
      tone: FAT,
    });
    kit.label("Blood and body water", [-3.15, 1.1, 0.4], {
      to: [-1.9, 1.15, 0.2],
      tone: WATER,
    });
    kit.label("Leaves with urine", [3.6, 1.2, 0], {
      steps: [2, 3],
      tone: "#3FA7E8",
    });
    kit.label("Kept by the liver", [-2.9, 2.0, 1.1], {
      to: [-1.4, 1.5, 0.7],
      steps: [3],
    });

    const balls = VITAMINS.map(({ name, fat }) =>
      kit.ion(name, fat ? FAT : WATER, 0.27),
    );
    const settle = follower(0, 1.1);
    const spot = new THREE.Vector3();
    return ({ t, dt, v, step }) => {
      const settled = settle(step === 0 ? 0 : 1, dt);
      const draining = v.days > 0.5;
      valve.rotation.y = draining ? Math.PI / 2 : 0;
      balls.forEach((ball, i) => {
        const { home, days } = VITAMINS[i];
        const above: V3 = [(i - 4) * 0.62, 4.6 + (i % 2) * 0.42, 0.2];
        const arrive = smooth(settled * 1.6 - i * 0.06, 0, 1);
        const at = mix(above, home, arrive);
        at[1] += Math.sin(t * 1.1 + i * 1.4) * 0.05;
        const gone = smooth(v.days, days - 3, days + 1);
        if (gone > 0) {
          exit.getPointAt(Math.min(1, gone), spot);
          const start = smooth(gone, 0, 0.35);
          at[0] += (spot.x - at[0]) * start;
          at[1] += (spot.y - at[1]) * start;
          at[2] += (spot.z - at[2]) * start;
        }
        ball.position.set(...at);
        grow(
          ball,
          (1 - 0.55 * smooth(gone, 0.2, 0.6)) * (1 - smooth(gone, 0.85, 1)),
        );
      });
      drops.forEach((drop, i) => {
        const u = wrap(t * 0.9 + i / drops.length);
        drop.visible = draining;
        drop.position.set(2.82, 0.28 - u * u * 0.5, 0);
      });
    };
  },
};

export default function Vitamins() {
  return <Stage lab={lab} about={ABOUT["vitamins"]} />;
}
