"use client";

import React from "react";
import * as THREE from "three";
import {
  column,
  INK,
  num,
  rod,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";

const lab: Lab = {
  title: "Why Far Lamps Look Dim",
  badge: "I = P / 4πr²",
  view: { position: [-4.6, 3.6, 8.3], target: [0.35, 1.95, 0] },
  controls: [
    {
      id: "r",
      label: "Distance of the screen r",
      unit: "m",
      min: 1,
      max: 3,
      step: 0.1,
      initial: 1,
    },
    {
      id: "p",
      label: "Power of the lamp P",
      unit: "W",
      min: 20,
      max: 100,
      step: 10,
      initial: 100,
    },
  ],
  readouts: (v) => [
    ["Area of the sphere 4πr²", `${num(4 * Math.PI * v.r ** 2, 1)} m²`],
    ["Intensity P/4πr²", `${num(v.p / (4 * Math.PI * v.r ** 2), 2)} W/m²`],
    ["Tiles that share the same light", num(v.r ** 2, 1)],
  ],
  modes: [
    {
      id: "square",
      label: "One, four, nine",
      steps: [
        {
          title: "One metre away",
          text: "A small lamp sends its light equally in all directions. The light between the four rays falls on one tile.",
          set: { r: 1, p: 100 },
        },
        {
          title: "Two metres away",
          text: "The same light now covers four tiles. Each tile gets only a quarter.",
          equation: "r × 2 → I / 4",
          set: { r: 2 },
        },
        {
          title: "Three metres away",
          text: "Nine tiles share the light. Each one gets one ninth.",
          equation: "r × 3 → I / 9",
          set: { r: 3 },
        },
        {
          title: "A weaker lamp",
          text: "Half the power gives half the intensity at every distance.",
          equation: "I ∝ P",
          set: { r: 1, p: 50 },
        },
      ],
      legend: [
        [INK.gold, "Light"],
        ["#FDE68A", "Tiles on the screen"],
        [INK.velocity, "Intensity"],
      ],
      takeaway:
        "No light gets lost. It is only spread over a larger and larger sphere.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 3.4);
    const O: V3 = [-2.9, 2.05, 0];
    const lamp = kit.bulb([O[0], O[1] - 0.42, 0]);
    kit.cylinder(0.07, 1.4, kit.material("#64748B"), [O[0], 0.8, 0]);
    kit.cylinder(0.42, 0.1, kit.material("#475569"), [O[0], 0.08, 0]);
    const UNIT = 1.72; // one metre in the picture
    const SIDE = 0.62; // side of the tile at one metre
    const rays = [
      [1, 1],
      [1, -1],
      [-1, -1],
      [-1, 1],
    ].map(([a, b]) => ({ a, b, draw: rod(kit, INK.gold, 0.022) }));
    const paints = [kit.material("#FDE68A"), kit.material("#FBBF24")];
    const tiles = Array.from({ length: 9 }, (_, i) =>
      kit.box([0.05, SIDE * 0.95, SIDE * 0.95], paints[i % 2], [0, 0, 0]),
    );
    for (const r of [1, 2, 3]) {
      const frame = Array.from({ length: 4 }, () => rod(kit, "#CBD5E1", 0.014));
      const h = (SIDE * r) / 2;
      const x = O[0] + r * UNIT;
      const corners: V3[] = [
        [x, O[1] - h, -h],
        [x, O[1] + h, -h],
        [x, O[1] + h, h],
        [x, O[1] - h, h],
      ];
      frame.forEach((draw, k) => draw(corners[k], corners[(k + 1) % 4]));
      kit.label(`${r} m`, [x, 0.35, 0.6]);
    }
    const lumps = Array.from({ length: 36 }, (_, i) => ({
      a: (((i * 7) % 12) / 11 - 0.5) * 0.92,
      b: (((i * 5) % 9) / 8 - 0.5) * 0.92,
      at: i / 36,
      ball: kit.ion("", INK.gold, 0.055),
    }));
    const shells = [0, 1, 2].map(() => {
      const mesh = kit.mesh(
        new THREE.TorusGeometry(1, 0.012, 5, 60),
        kit.material("#FCD34D", { opacity: 0.4 }),
        O,
      );
      return mesh;
    });
    const show = column(kit, [3.55, 0.6, 0.5], 2.6, INK.velocity, 0.24);
    const tag = kit.label("", [3.55, 3.65, 0.5], { tone: INK.velocity });
    return ({ t, v }) => {
      const x = O[0] + v.r * UNIT;
      const h = (SIDE * v.r) / 2;
      lamp.set(0.35 + (v.p / 100) * 0.45);
      rays.forEach(({ a, b, draw }) => draw(O, [x, O[1] + a * h, b * h]));
      // As many whole tiles as fit on the screen; the grid grows with the distance.
      const grid = Math.max(1, Math.round(v.r));
      const cell = (SIDE * v.r) / grid;
      tiles.forEach((tile, i) => {
        const row = Math.floor(i / 3);
        const place = i % 3;
        tile.visible = row < grid && place < grid;
        tile.position.set(
          x,
          O[1] + (row - (grid - 1) / 2) * cell,
          (place - (grid - 1) / 2) * cell,
        );
        tile.scale.set(1, cell / SIDE, cell / SIDE);
      });
      const bright = v.p / 100 / v.r ** 2;
      paints.forEach((paint, i) =>
        paint.color
          .set(i ? "#B45309" : "#92400E")
          .lerp(
            new THREE.Color(i ? "#FDE047" : "#FEF3C7"),
            Math.min(1, 0.12 + Math.sqrt(bright) * 0.88),
          ),
      );
      lumps.forEach(({ a, b, at, ball }) => {
        const u = (t * 0.32 + at) % 1;
        const r = u * v.r;
        ball.position.set(O[0] + r * UNIT, O[1] + a * SIDE * r, b * SIDE * r);
        ball.visible = r > 0.18;
        ball.scale.setScalar(0.6 + (v.p / 100) * 0.6);
      });
      shells.forEach((shell, i) => {
        const r = ((t * 0.32 + i / 3) % 1) * 1.6;
        shell.scale.setScalar(Math.max(0.01, r));
      });
      show(v.p / 100 / v.r ** 2);
      tag(`${num(v.p / (4 * Math.PI * v.r ** 2), 2)} W/m²`);
    };
  },
};

export default function SpreadingLight() {
  return <Stage lab={lab} />;
}
