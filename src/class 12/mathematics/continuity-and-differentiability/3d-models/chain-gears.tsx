"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab } from "../../../physics/shared/lab";
import { connect } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { gears } from "./controls";

const TONES = ["#2563EB", "#F59E0B", "#C0222E"];
const UNIT = 0.05;
/** Flat gear with real teeth. */
function gear(teeth: number, deep: number) {
  const r = teeth * UNIT;
  const shape = new THREE.Shape();
  for (let i = 0; i < teeth; i++)
    [0.02, 0.32, 0.5, 0.82].forEach((part, k) => {
      const a = ((i + part) / teeth) * 2 * Math.PI;
      const far = k === 1 || k === 2 ? r + UNIT * 0.95 : r - UNIT * 1.05;
      const spot: [number, number] = [far * Math.cos(a), far * Math.sin(a)];
      if (i + k === 0) shape.moveTo(...spot);
      else shape.lineTo(...spot);
    });
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.12, 0, 2 * Math.PI, true);
  shape.holes.push(hole);
  return new THREE.ExtrudeGeometry(shape, { depth: deep, bevelEnabled: false });
}
export const lab: Lab = {
  title: "Chain Rule Gears",
  badge: "dy/dx = dy/du · du/dx",
  sky: SKY,
  view: { position: [-1.6, 3.6, 10], target: [0.15, 1.95, 0] },
  ...connect(gears),
  modes: [
    {
      id: "chain",
      label: "u = 2x and y = 3u",
      steps: [
        {
          title: "Two times as fast",
          text: "The blue gear has 36 teeth, the small yellow gear has 18. So yellow turns 2 times when blue turns once.",
          equation: "du/dx = 2",
          set: { chain: 0.25 },
        },
        {
          title: "Three times as fast",
          text: "The large orange gear sits on the same axle as the yellow one. It has 36 teeth, the red gear has 12. So red turns 3 times as fast as orange.",
          equation: "dy/du = 3",
          set: { chain: 0.6 },
        },
        {
          title: "Multiply",
          text: "Blue turns once, red turns 6 times.",
          equation: "dy/dx = 3 · 2 = 6",
          set: { chain: 1 },
        },
      ],
      legend: [
        [TONES[0], "x turns"],
        [TONES[1], "u turns"],
        [TONES[2], "y turns"],
      ],
      takeaway: "Speeds are passed on by multiplying, not by adding.",
    },
  ],
  build(kit) {
    kit.shadow(0.2, 0, 8, 4);
    kit.box(
      [8, 0.16, 2.4],
      kit.material("#CBD5E1", { roughness: 0.8 }),
      [0.3, 0.08, 0],
    );
    const high = 2.15;
    const [r36, r18, r12] = [36, 18, 12].map((n) => n * UNIT);
    const place = [-r36 - 0.1, r18 - 0.1, r18 - 0.1 + r36 + r12];
    const spin = place.map((x, i) => {
      const axle = kit.group([x, high, 0]);
      const rod = kit.cylinder(
        0.09,
        1.7,
        kit.metal("#94A3B8"),
        [0, 0, 0],
        axle,
      );
      rod.rotation.x = Math.PI / 2;
      kit.box([0.14, high, 0.14], kit.material("#64748B"), [
        x,
        high / 2,
        -0.78,
      ]);
      const tone = kit.material(TONES[i], { clearcoat: 1, roughness: 0.35 });
      if (i === 0) kit.mesh(gear(36, 0.24), tone, [0, 0, 0.12], axle);
      if (i === 1) {
        kit.mesh(
          gear(18, 0.24),
          kit.material("#FDE047", { clearcoat: 1, roughness: 0.35 }),
          [0, 0, 0.12],
          axle,
        );
        kit.mesh(gear(36, 0.24), tone, [0, 0, -0.42], axle);
      }
      if (i === 2) kit.mesh(gear(12, 0.24), tone, [0, 0, -0.42], axle);
      // White hand: it shows how often the gear has turned.
      const far = [r36, r18, r12][i] * 0.78;
      kit.box(
        [far, 0.07, 0.05],
        kit.material("#FFFFFF"),
        [far / 2 + 0.08, 0, i === 2 ? -0.14 : 0.4],
        axle,
      );
      return axle;
    });
    const signs = place.map((x, i) =>
      kit.label("", [x, high + [r36, r36, r12][i] + 0.42, 0.2], {
        tone: TONES[i],
      }),
    );
    // Half a tooth, so that the teeth of two gears do not cut each other.
    const start = [0, Math.PI / 18, 0];
    return ({ v }) => {
      const turns = v.chain ?? 0;
      const all = [turns, 2 * turns, 6 * turns];
      spin.forEach((axle, i) => {
        axle.rotation.z = (i === 1 ? 1 : -1) * all[i] * 2 * Math.PI + start[i];
        signs[i](`${"xuy"[i]}: ${all[i].toFixed(1)} turns`);
      });
    };
  },
};
export default function ChainGears() {
  return <Stage lab={lab} />;
}
