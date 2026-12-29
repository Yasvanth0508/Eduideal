"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, measure, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { ramp } from "./controls";

/** Size of one unit, place of the left border, depth of the glass. */
const [K, LEFT, DEEP] = [1.5, -3.5, 1.1];
const X = (x: number) => LEFT + (x + 1) * K;
/** The tank is 1 wide, so its height is the same number as the area. */
const [TANK, WIDE] = [2.3, 1.5];

export const lab: Lab = {
  title: "The Filling Tank",
  badge: "∫ f(x) dx = F(b) − F(a)",
  sky: SKY,
  view: { position: [2.2, 4, 9.4], target: [-0.3, 1.5, 0] },
  ...connect({ ramp }),
  modes: [
    {
      id: "ramp",
      label: "Area below x + 1",
      steps: [
        {
          title: "The start",
          text: "At the left border x = −1 the flow is 0. The tank is empty.",
          equation: "f(x) = x + 1",
          set: { ramp: -1 },
        },
        {
          title: "Half of the way",
          text: "At x = 0 the blue area is a small triangle: ½ · 1 · 1. The same amount is in the tank.",
          equation: "area = 0.5",
          set: { ramp: 0 },
        },
        {
          title: "The right border",
          text: "At x = 1 the triangle has the width 2 and the height 2. The tank shows 2.",
          equation: "∫ (x + 1) dx = 2, from −1 to 1",
          set: { ramp: 1 },
        },
      ],
      legend: [
        ["#2563EB", "Water so far"],
        ["#C0222E", "Flow f(x) = x + 1"],
        ["#94A3B8", "Glass"],
      ],
      takeaway:
        "The area below the graph and the water in the tank are the same number: the integral.",
    },
  ],
  build(kit) {
    kit.shadow(-0.6, 0, 9, 3.6);
    kit.box(
      [8.6, 0.1, 2.6],
      kit.material("#E2E8F0", { roughness: 0.8 }),
      [-0.4, -0.05, 0],
    );
    const side = (to: number) => {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.lineTo(to * K, 0);
      shape.lineTo(to * K, to * K);
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, {
        depth: DEEP,
        bevelEnabled: false,
      });
    };
    const water = kit.material("#2563EB", { opacity: 0.82, clearcoat: 1 });
    kit.mesh(side(2), kit.material("#DCEBFA", { opacity: 0.35 }), [
      LEFT,
      0,
      -DEEP / 2,
    ]);
    // The small triangle has the same shape at every time: only its size changes.
    const wedge = kit.mesh(side(1), water, [LEFT, 0, -DEEP / 2]);
    const line: V3[] = [
      [LEFT, 0, DEEP / 2 + 0.03],
      [X(0), K, DEEP / 2 + 0.03],
      [X(1), 2 * K, DEEP / 2 + 0.03],
    ];
    kit.mesh(
      new THREE.TubeGeometry(kit.path(line), 24, 0.05, 10),
      kit.material("#C0222E", { clearcoat: 1 }),
    );
    kit.label("f(x) = x + 1", [X(0) - 0.75, K + 0.55, 0.6], {
      tone: "#C0222E",
    });
    kit.box([WIDE, 2.4 * K, DEEP], kit.material("#DCEBFA", { opacity: 0.3 }), [
      TANK,
      1.2 * K,
      0,
    ]);
    const level = kit.box([1, 1, 1], water, [TANK, 0, 0]);
    for (const y of [0.5, 1, 1.5, 2]) {
      kit.box([0.26, 0.025, 0.03], kit.material("#334155"), [
        TANK + WIDE / 2 - 0.13,
        y * K,
        DEEP / 2 + 0.03,
      ]);
      kit.label(num(y), [TANK + WIDE / 2 + 0.3, y * K, DEEP / 2], {
        tone: "#334155",
      });
    }
    const flow = measure(kit, "#0F172A", 0.03);
    return ({ v }) => {
      const x = v.ramp ?? 0;
      const size = Math.max(0.001, x + 1);
      wedge.scale.set(size, size, 1);
      const high = Math.max(0.001, (size * size) / 2) * K;
      level.scale.set(WIDE - 0.06, high, DEEP - 0.06);
      level.position.y = high / 2;
      flow(
        [X(x), 0, DEEP / 2 + 0.28],
        [X(x), Math.max(0.02, size * K), DEEP / 2 + 0.28],
        `flow ${num(x + 1)}`,
        [0.72, 0, 0.1],
      );
    };
  },
};
export default function WaterRamp() {
  return <Stage lab={lab} />;
}
export const Ramp = pictureOf(lab, "ramp");
