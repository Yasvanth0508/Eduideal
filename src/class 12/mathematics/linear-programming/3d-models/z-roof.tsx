"use client";

import React from "react";
import * as THREE from "three";
import {
  num,
  rod,
  Stage,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { problems } from "../problems";
import { corners, cut, valueOf, type Spot } from "../region";
import { roofs } from "./controls";

const SIZES = {
  q1: { long: 3.4, most: 16, high: 2.7 },
  q5: { long: 3.4, most: 18, high: 2.7 },
  q7: { long: 4.2, most: 600, high: 2.6 },
};
const legend: [string, string][] = [
  ["#22C55E", "Feasible region on the floor"],
  ["#F59E0B", "Roof: height = Z"],
  ["#38BDF8", "Water level Z"],
  ["#C0222E", "Line Z = constant"],
];
export const lab: Lab = {
  title: "Z as a Roof over the Region",
  badge: "height = Z = ax + by",
  sky: SKY,
  view: { position: [4.6, 5, 7.4], target: [0, 1.2, 0] },
  ...connect(roofs),
  modes: [
    {
      id: "q1",
      label: "Question 1",
      steps: [
        {
          title: "Every point has a height",
          text: "The green floor is the feasible region. Over each point the roof is as high as Z = 3x + 4y. The posts stand at the corner points.",
          equation: "Z = 3x + 4y",
          set: { q1: 6 },
        },
        {
          title: "The highest place",
          text: "The roof is flat but tilted. So its highest place is always at a corner. Here it is (0, 4).",
          equation: "Z = 16 at (0, 4)",
          set: { q1: 16 },
        },
      ],
      legend,
      takeaway: "A tilted flat roof is highest at a corner point.",
    },
    {
      id: "q5",
      label: "Question 5",
      steps: [
        {
          title: "Raise the water",
          text: "The water has the height Z everywhere. It meets the roof in a straight line. On the floor you see the same line 3x + 2y = Z.",
          set: { q5: 9 },
        },
        {
          title: "The last point",
          text: "At Z = 18 the water reaches only one point of the roof, over the corner (4, 3).",
          equation: "Z = 18 at (4, 3)",
          set: { q5: 18 },
        },
      ],
      legend,
      takeaway: "The maximum is where the rising water meets the roof last.",
    },
    {
      id: "q7",
      label: "Question 7",
      steps: [
        {
          title: "The lowest corner",
          text: "The roof is lowest over (60, 0).",
          equation: "Z = 300 at (60, 0)",
          set: { q7: 300 },
        },
        {
          title: "A whole edge is highest",
          text: "Two posts have the same height 600. So the whole roof edge between them is highest.",
          equation: "Z = 600 from (120, 0) to (60, 30)",
          set: { q7: 600 },
        },
      ],
      legend,
      takeaway:
        "Two equal corner values: every point between them is a solution.",
    },
  ],
  build(kit, mode) {
    const id = (mode in SIZES ? mode : "q1") as keyof typeof SIZES;
    const problem = problems[id];
    const { long, most, high } = SIZES[id];
    const { p, q } = problem;
    const spots = corners(problem);
    const shape = cut(problem);
    const reach = Math.max(...spots.map(([x]) => x));
    const deep = Math.max(...spots.map(([, y]) => y));
    const k = long / Math.max(reach, id === "q7" ? reach : deep);
    const stretch = id === "q7" ? 1.6 : 1;
    const h = high / most;
    // x goes right, y goes to the back.
    const at = ([x, y]: Spot, up = 0): V3 => [
      (x - reach / 2) * k,
      up,
      (deep / 2 - y) * k * stretch,
    ];
    kit.shadow(0, 0, 6.4, 5.6);
    const sheet = (up: (spot: Spot) => number, color: string, opacity = 1) => {
      const flat = new THREE.BufferGeometry();
      flat.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          shape.flatMap((spot) => at(spot, up(spot))),
          3,
        ),
      );
      flat.setIndex(shape.slice(2).flatMap((_, i) => [0, i + 1, i + 2]));
      flat.computeVertexNormals();
      return kit.mesh(
        flat,
        kit.material(color, {
          opacity,
          clearcoat: 1,
          side: THREE.DoubleSide,
        }),
      );
    };
    sheet(() => 0.03, "#22C55E");
    sheet((spot) => valueOf(problem, spot) * h + 0.05, "#F59E0B", 0.62);
    // Axes along the floor.
    const [axisX, axisY] = [
      rod(kit, "#334155", 0.025),
      rod(kit, "#334155", 0.025),
    ];
    axisX(at([0, 0], 0.02), at([reach * 1.22, 0], 0.02));
    axisY(at([0, 0], 0.02), at([0, deep * 1.22], 0.02));
    kit.label("x", at([reach * 1.3, 0], 0.05), { tone: "#334155" });
    kit.label("y", at([0, deep * 1.32], 0.05), { tone: "#334155" });
    spots.forEach((spot) => {
      const z = valueOf(problem, spot);
      rod(kit, "#7C3AED", 0.05)(at(spot, 0.03), at(spot, z * h + 0.06));
      kit.label(
        `(${spot.map((n) => num(n)).join(", ")})  Z = ${num(z)}`,
        at(spot, z * h + 0.38),
        {
          tone: "#7C3AED",
        },
      );
    });
    const water = kit.box(
      [reach * k + 0.9, 0.03, deep * k * stretch + 0.9],
      kit.material("#38BDF8", { opacity: 0.32, clearcoat: 1 }),
      [0, 0, 0],
    );
    const onRoof = rod(kit, "#C0222E", 0.05);
    const onFloor = rod(kit, "#C0222E", 0.04);
    return ({ v }) => {
      const z = v[id];
      water.position.y = Math.max(0.05, z * h + 0.05);
      // Where the line Z = constant enters and leaves the region.
      const hits: Spot[] = [];
      shape.forEach((from, i) => {
        const to = shape[(i + 1) % shape.length];
        const [a, b] = [
          p * from[0] + q * from[1] - z,
          p * to[0] + q * to[1] - z,
        ];
        if (Math.abs(a) < most * 0.004) hits.push(from);
        else if (a * b < 0) {
          const t = a / (a - b);
          hits.push([
            from[0] + t * (to[0] - from[0]),
            from[1] + t * (to[1] - from[1]),
          ]);
        }
      });
      const [one, two] = [hits[0], hits[hits.length - 1]];
      const show = hits.length > 1;
      onRoof(
        show ? at(one, z * h + 0.07) : [0, 0, 0],
        show ? at(two, z * h + 0.07) : [0, 0, 0],
        show,
      );
      onFloor(
        show ? at(one, 0.06) : [0, 0, 0],
        show ? at(two, 0.06) : [0, 0, 0],
        show,
      );
    };
  },
};
export default function ZRoof() {
  return <Stage lab={lab} />;
}
export const Roof1 = pictureOf(lab, "q1");
export const Roof5 = pictureOf(lab, "q5");
export const Roof7 = pictureOf(lab, "q7");
