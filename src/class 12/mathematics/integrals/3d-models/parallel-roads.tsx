"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, measure } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { roads } from "./controls";

const [K, H] = [1.5, 0.62];
const curve = (x: number) => x * x * H;
const COLORS = ["#CBD5E1", "#94A3B8", "#CBD5E1"];

export const lab: Lab = {
  title: "Many Roads, One Slope",
  badge: "∫ 2x dx = x² + C",
  sky: SKY,
  view: { position: [4.6, 4.4, 9.2], target: [0, 1.7, 0] },
  ...connect({ roads }),
  modes: [
    {
      id: "roads",
      label: "Lift the road",
      steps: [
        {
          title: "One road",
          text: "The red road is F(x) = x². Its slope at every place is 2x.",
          equation: "F(x) = x²",
          set: { roads: 0 },
        },
        {
          title: "Lift it",
          text: "The road goes up by C. The yellow board at x = 1 has the same tilt as before.",
          equation: "F(x) = x² + 1.5",
          set: { roads: 1.5 },
        },
        {
          title: "Every height is right",
          text: "Nobody can see the height from the slope alone. So we write + C for all the roads together.",
          equation: "∫ 2x dx = x² + C",
          set: { roads: 3 },
        },
      ],
      legend: [
        ["#C0222E", "Road F(x) = x² + C"],
        ["#F59E0B", "Slope at x = 1"],
        ["#94A3B8", "Other roads"],
      ],
      takeaway: "The derivative tells only the slope. The height C stays open.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 4.4);
    kit.box(
      [7, 0.1, 3.4],
      kit.material("#DCFCE7", { roughness: 0.9 }),
      [0, -0.05, 0],
    );
    const points = Array.from({ length: 41 }, (_, i): V3 => {
      const x = -1.7 + (i / 40) * 3.4;
      return [x * K, curve(x), 0];
    });
    const strip = (wide: number, color: string, z: number) => {
      const outline = new THREE.Shape();
      points.forEach(([x, y], i) =>
        i ? outline.lineTo(x, y + 0.1) : outline.moveTo(x, y + 0.1),
      );
      [...points].reverse().forEach(([x, y]) => outline.lineTo(x, y));
      const shape = new THREE.ExtrudeGeometry(outline, {
        depth: wide,
        bevelEnabled: false,
      });
      const group = kit.group([0, 0, z]);
      kit.mesh(
        shape,
        kit.material(color, { clearcoat: 0.6 }),
        [0, 0, 0],
        group,
      );
      return group;
    };
    // Grey roads stand behind the red one, each a little higher.
    COLORS.forEach((color, i) => {
      strip(0.34, color, -1.5 + i * 0.44).position.y = i * 0.75;
    });
    const road = strip(0.9, "#C0222E", -0.1);
    const mark = kit.material("#FFFFFF");
    for (let i = 0; i < 14; i++) {
      const x = -1.55 + (i / 13) * 3.1;
      const dash = kit.box(
        [0.2, 0.02, 0.06],
        mark,
        [x * K, curve(x) + 0.12, 0.45],
        road,
      );
      dash.rotation.z = Math.atan2(2 * x * H, K);
    }
    const board = kit.box(
      [2.1, 0.09, 0.36],
      kit.material("#F59E0B", { clearcoat: 1 }),
      [K, curve(1) + 0.17, 0.45],
      road,
    );
    board.rotation.z = Math.atan2(2 * H, K);
    kit.label("slope 2", [K + 1.15, curve(1) + 1.25, 0.45], {
      parent: road,
      tone: "#B45309",
    });
    const lift = measure(kit, "#1D4ED8", 0.035);
    return ({ v }) => {
      const c = v.roads ?? 0;
      road.position.y = c * 0.8;
      const high = Math.max(0.02, c * 0.8);
      lift(
        [0, 0, 1.15],
        [0, high, 1.15],
        c > 0.04 ? `C = ${num(c)}` : "C = 0",
        [0.62, 0.05, 0.1],
      );
    };
  },
};
export default function ParallelRoads() {
  return <Stage lab={lab} />;
}
