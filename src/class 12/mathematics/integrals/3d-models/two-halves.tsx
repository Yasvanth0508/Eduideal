"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { blue, halves } from "./controls";

const RIGHT = Math.PI / 2;
/** Width and height of the rectangle in the picture. */
const [W, H, DEEP] = [4.6, 2.9, 0.55];
const LOW = 0.75;
const edge = Array.from({ length: 61 }, (_, i) => {
  // More points at both borders, where the edge is steep.
  const t = (1 - Math.cos((Math.PI * i) / 60)) / 2;
  return [
    (t - 0.5) * W,
    ((i === 60 ? 1 : i ? blue(t * RIGHT) : 0) - 0.5) * H,
  ] as const;
});

export const lab: Lab = {
  title: "Two Equal Parts",
  badge: "∫ f(x) dx = ∫ f(a − x) dx",
  sky: SKY,
  view: { position: [2.4, 3.5, 10], target: [0, 2.1, 0] },
  ...connect({ halves }),
  modes: [
    {
      id: "halves",
      label: "Turn the orange part",
      steps: [
        {
          title: "A full rectangle",
          text: "Blue is f(x) with √sin x on top. Orange is f(π/2 − x) with √cos x on top. Together they always reach the height 1.",
          equation: "f(x) + f(π/2 − x) = 1",
          set: { halves: 0 },
        },
        {
          title: "Take the orange part out",
          text: "It moves to the front and turns around the middle of the rectangle.",
          set: { halves: 100 },
        },
        {
          title: "It fits exactly",
          text: "The orange part covers the blue part. So both are equally large, and each is half of the rectangle.",
          equation: "I = ½ · π/2 · 1 = π/4",
          set: { halves: 180 },
        },
      ],
      legend: [
        ["#2563EB", "f(x)"],
        ["#F97316", "f(π/2 − x)"],
        ["#334155", "Rectangle π/2 · 1"],
      ],
      takeaway:
        "You need no antiderivative. Two equal parts of a rectangle are enough.",
    },
  ],
  build(kit) {
    const middle = LOW + H / 2;
    kit.shadow(0, 0, 6.8, 3.4);
    kit.box(
      [6, 0.12, 2.6],
      kit.material("#E2E8F0", { roughness: 0.8 }),
      [0, -0.06, 0.4],
    );
    for (const side of [-1, 1])
      kit.cylinder(0.06, middle, kit.metal("#94A3B8"), [
        side * (W / 2 + 0.22),
        middle / 2,
        0,
      ]);
    const plate = (corner: number, color: string) => {
      const shape = new THREE.Shape();
      edge.forEach(([x, y], i) =>
        i ? shape.lineTo(x, y) : shape.moveTo(x, y),
      );
      shape.lineTo((corner * W) / 2, (-corner * H) / 2);
      shape.closePath();
      const group = kit.group([0, middle, 0]);
      kit.mesh(
        new THREE.ExtrudeGeometry(shape, {
          depth: DEEP,
          bevelEnabled: false,
        }),
        kit.material(color, { clearcoat: 1 }),
        [0, 0, -DEEP / 2],
        group,
      );
      return group;
    };
    const below = plate(1, "#2563EB");
    const above = plate(-1, "#F97316");
    kit.label("f(x)", [W * 0.24, -H * 0.27, DEEP / 2 + 0.05], {
      parent: below,
      tone: "#1D4ED8",
    });
    const name = kit.label("", [-W * 0.24, H * 0.27, DEEP / 2 + 0.05], {
      parent: above,
      tone: "#C2410C",
    });
    // Frame of the rectangle.
    const bar = kit.material("#334155");
    const corners: [V3, V3][] = [
      [
        [W + 0.16, 0.08, 0.08],
        [0, middle + H / 2 + 0.05, -DEEP / 2 - 0.06],
      ],
      [
        [W + 0.16, 0.08, 0.08],
        [0, middle - H / 2 - 0.05, -DEEP / 2 - 0.06],
      ],
      [
        [0.08, H + 0.1, 0.08],
        [-W / 2 - 0.05, middle, -DEEP / 2 - 0.06],
      ],
      [
        [0.08, H + 0.1, 0.08],
        [W / 2 + 0.05, middle, -DEEP / 2 - 0.06],
      ],
    ];
    corners.forEach(([size, at]) => kit.box(size, bar, at));
    kit.label("height 1", [-W / 2 - 0.75, middle, 0], { tone: "#334155" });
    kit.label("width π/2", [0, middle - H / 2 - 0.4, 0.4], {
      tone: "#334155",
    });
    return ({ v }) => {
      const turn = (Math.PI * (v.halves ?? 0)) / 180;
      const out = Math.min(1, (v.halves ?? 0) / 40);
      above.rotation.z = -turn;
      above.position.z = (DEEP + 0.12) * out * out * (3 - 2 * out);
      name((v.halves ?? 0) > 170 ? "covers f(x) exactly" : "f(π/2 − x)");
    };
  },
};
export default function TwoHalves() {
  return <Stage lab={lab} />;
}
export const Halves = pictureOf(lab, "halves");
