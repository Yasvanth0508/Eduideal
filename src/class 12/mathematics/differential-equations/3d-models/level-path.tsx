"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { ball, connect, measure, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { level } from "./controls";

/** Half size of the piece of land, and its scale. */
const [A, K, H, BASE] = [3, 1, 0.17, 1.75];
const height = (x: number, y: number) => BASE + (y * y - x * x) * H;
const at = (x: number, y: number, up = 0): V3 => [
  x * K,
  height(x, y) + up,
  -y * K,
];
/** Path y² − x² = c on one side. */
const path = (c: number, side: number): V3[] =>
  Array.from({ length: 49 }, (_, i) => -A + (i / 48) * 2 * A)
    .map((s): [number, number] =>
      c >= 0
        ? [s, side * Math.sqrt(c + s * s)]
        : [side * Math.sqrt(s * s - c), s],
    )
    .filter(([x, y]) => Math.abs(x) <= A && Math.abs(y) <= A)
    .map(([x, y]) => at(x, y, 0.03));

export const lab: Lab = {
  title: "One Height, One Path",
  badge: "y² − x² = C",
  sky: SKY,
  view: { position: [-4, 6, -7.6], target: [0, 1.3, 0.3] },
  ...connect({ level }),
  modes: [
    {
      id: "level",
      label: "Walk at one height",
      steps: [
        {
          title: "A piece of land",
          text: "The height at the place (x, y) is y² − x². White lines join places with the same height.",
          equation: "height = y² − x²",
          set: { level: -2 },
        },
        {
          title: "The given place",
          text: "At (0, −2) the height is 4. The path must go through this place. So C = 4.",
          equation: "(−2)² − 0² = 4",
          set: { level: 0 },
        },
        {
          title: "Stay at this height",
          text: "Walk so that you never go up or down. Then slope · y is always x: this is the differential equation.",
          equation: "y · dy/dx = x",
          set: { level: 2 },
        },
      ],
      legend: [
        ["#C0222E", "Path with C = 4"],
        ["#FFFFFF", "Other solutions"],
        ["#F59E0B", "Height 4"],
      ],
      takeaway:
        "The general solution is the whole map. C is the height. One given place chooses one path.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 7.6, 7.6);
    const n = 40;
    const land = new THREE.PlaneGeometry(2 * A * K, 2 * A * K, n, n);
    const spots = land.attributes.position;
    const colors = new Float32Array(spots.count * 3);
    const tone = new THREE.Color();
    const [low, high] = [
      new THREE.Color("#16A34A"),
      new THREE.Color("#FDE68A"),
    ];
    for (let i = 0; i < spots.count; i++) {
      const [x, y] = [spots.getX(i) / K, spots.getY(i) / K];
      spots.setXYZ(i, x * K, height(x, y), -y * K);
      const share = (y * y - x * x + A * A) / (2 * A * A);
      tone.lerpColors(low, high, share);
      colors.set([tone.r, tone.g, tone.b], i * 3);
    }
    land.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    land.computeVertexNormals();
    const grass = kit.material("#FFFFFF", { roughness: 0.75 });
    grass.vertexColors = true;
    grass.side = THREE.DoubleSide;
    kit.mesh(land, grass);
    const white = kit.material("#FFFFFF");
    for (const c of [-6, -4, -2, 2, 4, 6])
      for (const side of [-1, 1]) {
        if (c === 4 && side === -1) continue;
        const points = path(c, side);
        if (points.length < 3) continue;
        kit.mesh(new THREE.TubeGeometry(kit.path(points), 40, 0.022, 6), white);
      }
    kit.mesh(
      new THREE.TubeGeometry(kit.path(path(4, -1)), 60, 0.055, 10),
      kit.material("#C0222E", { clearcoat: 1 }),
    );
    const place = kit.mesh(
      ball(),
      kit.material("#15803D", { clearcoat: 1 }),
      at(0, -2, 0.05),
    );
    place.scale.setScalar(0.11);
    kit.label("(0, −2)", at(0, -2, 0.42), { tone: "#15803D" });
    // Ground plate for measuring the height.
    kit.box(
      [2 * A * K, 0.06, 2 * A * K],
      kit.material("#CBD5E1", { roughness: 0.9 }),
      [0, -0.03, 0],
    );
    const walker = kit.group();
    const body = kit.mesh(
      ball(),
      kit.material("#2563EB", { clearcoat: 1 }),
      [0, 0.26, 0],
      walker,
    );
    body.scale.set(0.15, 0.24, 0.15);
    const head = kit.mesh(
      ball(),
      kit.material("#E8B48A"),
      [0, 0.58, 0],
      walker,
    );
    head.scale.setScalar(0.13);
    const up = measure(kit, "#F59E0B", 0.035);
    return ({ v }) => {
      const x = v.level ?? 0;
      const y = -Math.sqrt(4 + x * x);
      const [a, b, c] = at(x, y);
      walker.position.set(a, b, c);
      up(
        [-A * K - 0.2, 0.02, c],
        [-A * K - 0.2, b, c],
        `height ${num(4)}`,
        [-0.3, 0, -0.5],
      );
    };
  },
};
export default function LevelPath() {
  return <Stage lab={lab} />;
}
export const Level = pictureOf(lab, "level");
