"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  noise,
  num,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { bar, span, tag, type P } from "../../shared/optics";
import { SOLID } from "../../shared/solid";

const VB = 0.7;
const FLOOR = 0.85;
/** Height of the hill in the drawing for one volt. */
const TALL = 1.75;
const height = (voltage: number) => clamp(VB - voltage, 0.02, 2) * TALL;
const half = (voltage: number) =>
  0.35 + 0.75 * Math.sqrt(clamp(VB - voltage, 0, 2) / VB);
/** Share of the electrons with enough energy to cross. */
const share = (voltage: number) =>
  Math.min(1, Math.exp(-(VB - voltage) / 0.16));

/** Profile of the hill: high on the p-side (left), low on the n-side (right). */
function hill(x: number, voltage: number) {
  const w = half(voltage);
  const u = clamp((w - x) / (2 * w));
  return FLOOR + height(voltage) * u * u * (3 - 2 * u);
}

const lab: Lab = {
  title: "The Barrier Is a Hill",
  badge: "V_B − V or V_B + V",
  view: { position: [0.6, 3.5, 10.1], target: [0, 1.95, 0] },
  controls: [
    {
      id: "v",
      label: "Voltage of the battery",
      unit: "V",
      min: -1,
      max: 0.7,
      step: 0.05,
      initial: 0,
      display: (value) =>
        `${value > 0 ? "+" : value < 0 ? "−" : ""}${num(Math.abs(value), 2)}`,
    },
  ],
  readouts: (v) => [
    ["Bias", v.v > 0.01 ? "forward" : v.v < -0.01 ? "reverse" : "none"],
    ["Barrier V_B of silicon", "0.7 V"],
    ["Effective barrier", `${num(VB - v.v, 2)} V`],
    [
      "Electrons that cross",
      v.v > 0.55
        ? "very many"
        : v.v > 0.25
          ? "some"
          : v.v > -0.05
            ? "very few"
            : "none",
    ],
  ],
  modes: [
    {
      id: "hill",
      label: "Climb the barrier",
      steps: [
        {
          title: "No battery",
          text: "For the electrons of the n-side the barrier is like a hill. They run against it with different speeds. Nearly all of them roll back, only the fastest reach the top.",
          equation: "Height of the hill: V_B = 0.7 V",
          set: { v: 0 },
        },
        {
          title: "Forward bias: a lower hill",
          text: "The battery pushes against the barrier. The hill becomes lower and shorter, so more electrons get over it.",
          equation: "V_eff = V_B − V",
          set: { v: 0.4 },
        },
        {
          title: "The hill is gone",
          text: "When the battery voltage reaches the barrier potential, the way is nearly flat. The electrons stream to the p-side: a large current flows.",
          equation: "V ≥ V_B → the diode conducts",
          set: { v: 0.7 },
        },
        {
          title: "Reverse bias: a higher hill",
          text: "Turn the battery round. Now it helps the barrier. The hill is so high that no electron of the n-side can climb it.",
          equation: "V_eff = V_B + V",
          set: { v: -0.8 },
        },
      ],
      legend: [
        [SOLID.electron, "Free electrons of the n-side"],
        ["#93B4DB", "Energy of an electron at each place"],
        ["#C0222E", "Height of the barrier"],
      ],
      takeaway:
        "Forward bias makes the hill lower, reverse bias makes it higher. For holes the same picture is turned round.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 9.4, 3.4);
    const paint = kit.material("#93B4DB");
    const land = kit.mesh(new THREE.BufferGeometry(), paint);
    land.userData.lift = -1.5;
    const level = span(kit, "#C0222E");
    const levelName = tag(kit, "", "#C0222E");
    kit.label("p-side", [-3.1, 0.35, 0.95], { tone: SOLID.hole });
    kit.label("n-side", [3.1, 0.35, 0.95], { tone: "#2563EB" });
    const zone = tag(kit, "Depletion region", "#B45309");
    const balls = Array.from({ length: 16 }, (_, i) => {
      const ball = kit.electron();
      ball.scale.setScalar(1.35);
      return {
        ball,
        // The energies follow the same law as the share that crosses.
        energy: -0.16 * Math.log(0.03 + 0.97 * noise(i, 7)),
        z: -0.55 + 1.1 * noise(i, 3),
        late: i / 16,
      };
    });
    const flowArrow = vector(kit, "#CA8A04", 0.07);
    const flowName = tag(kit, "electrons cross", "#CA8A04");
    let built = "";
    return ({ t, v }) => {
      const key = v.v.toFixed(3);
      if (key !== built) {
        built = key;
        const top: P[] = Array.from({ length: 61 }, (_, i) => {
          const x = 4 - (i * 8) / 60;
          return [x, hill(x, v.v)];
        });
        land.geometry.dispose();
        land.geometry = bar([[-4, 0.12], [4, 0.12], ...top], 1.8);
      }
      const w = half(v.v);
      balls.forEach(({ ball, energy, z, late }) => {
        const beat = wrap(t * 0.17 + late);
        const need = VB - v.v;
        const passes = energy >= need;
        let x: number;
        if (passes) x = 3.8 - 7.6 * beat;
        else {
          // It climbs until its energy is used up, then it rolls back.
          let turn = w;
          for (let k = 0; k < 40 && turn > -w; k++) {
            if ((hill(turn, v.v) - FLOOR) / TALL > energy) break;
            turn -= (2 * w) / 40;
          }
          const way = Math.abs(2 * beat - 1);
          x = turn + (3.8 - turn) * way ** 1.15;
        }
        ball.position.set(x, hill(x, v.v) + 0.14, z);
      });
      const tall = height(v.v);
      level([-3.9, FLOOR, 1.05], [-3.9, FLOOR + tall, 1.05], tall > 0.1);
      levelName(
        [-3.35, FLOOR + tall + 0.42, 0.6],
        true,
        `${num(VB - v.v, 2)} V`,
      );
      zone([0, 0.35, 0.95]);
      const strong = share(v.v);
      flowArrow(
        [0.9, FLOOR + tall + 0.75, 0],
        [0.9 - 1.9 * strong, FLOOR + tall + 0.75, 0],
        strong > 0.12,
      );
      flowName(
        [0, FLOOR + tall + 1.08, 0],
        strong > 0.12,
        strong > 0.7 ? "large current" : "small current",
      );
    };
  },
};

export default function BarrierHill() {
  return <Stage lab={lab} />;
}
