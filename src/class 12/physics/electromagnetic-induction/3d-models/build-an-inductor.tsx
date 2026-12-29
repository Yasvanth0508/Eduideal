"use client";

import React from "react";
import {
  column,
  INK,
  num,
  Stage,
  vector,
  winding,
  type Lab,
} from "../../shared/lab";
import { currentRing } from "../../shared/coils";

const MU = 4e-7 * Math.PI;
const inductance = (v: Record<string, number>) =>
  (MU * (v.c > 0.5 ? 500 : 1) * (v.n * 50) ** 2 * (v.a / 1e4)) / (v.l / 100);
const lab: Lab = {
  title: "Build Your Own Inductor",
  badge: "L = μ₀μ_r N²A / l",
  view: { position: [1, 3.3, 9], target: [0.1, 1.95, 0] },
  controls: [
    {
      id: "n",
      label: "Turns N (each drawn turn stands for 50)",
      min: 4,
      max: 16,
      step: 1,
      initial: 8,
      display: (value) => `${num(value * 50, 0)}`,
      modes: ["build"],
    },
    {
      id: "a",
      label: "Area A",
      unit: "cm²",
      min: 10,
      max: 40,
      step: 5,
      initial: 20,
      modes: ["build"],
    },
    {
      id: "l",
      label: "Length l",
      unit: "cm",
      min: 20,
      max: 50,
      step: 5,
      initial: 40,
      modes: ["build"],
    },
    {
      id: "c",
      label: "Core",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) =>
        value > 0.5 ? "soft iron, μ_r = 500 (example)" : "air",
      modes: ["build"],
    },
    {
      id: "k",
      label: "Number of turns",
      min: 1,
      max: 6,
      step: 1,
      initial: 2,
      modes: ["square"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "square")
      return [
        ["Flux made by each turn", `${v.k} × more than one turn`],
        ["Turns that feel it", `${v.k}`],
        ["Self inductance", `${v.k} × ${v.k} = ${v.k * v.k} times`],
      ];
    const value = inductance(v);
    return [
      ["Turns", num(v.n * 50, 0)],
      [
        "Self inductance L",
        value >= 1 ? `${num(value, 2)} H` : `${num(value * 1000, 2)} mH`,
      ],
      ["Emf for 100 A/s", `${num(value * 100, 2)} V`],
    ];
  },
  modes: [
    {
      id: "build",
      label: "Change the coil",
      steps: [
        {
          title: "A coil with air inside",
          text: "400 turns, 40 cm long, 20 cm². The column shows its self inductance.",
          equation: "L = μ₀N²A / l",
          set: { n: 8, a: 20, l: 40, c: 0 },
        },
        {
          title: "Double the turns",
          text: "L becomes four times as large, not twice!",
          equation: "L ∝ N²",
          set: { n: 16 },
        },
        {
          title: "Double the area",
          text: "A thicker coil holds more flux. L doubles.",
          equation: "L ∝ A",
          set: { n: 8, a: 40 },
        },
        {
          title: "Make it shorter",
          text: "The same turns on half the length give a stronger field, so L doubles.",
          equation: "L ∝ 1/l",
          set: { a: 20, l: 20 },
        },
        {
          title: "Push in an iron core",
          text: "Iron multiplies the field and also L, here by 500. The column is full; read the value above.",
          equation: "L = μ₀μ_r N²A / l",
          set: { l: 40, c: 1 },
        },
      ],
      legend: [
        [INK.copper, "Winding"],
        ["#64748B", "Iron core"],
        [INK.voltage, "Self inductance L"],
      ],
      takeaway: "L depends only on the coil and its core, not on the current.",
    },
    {
      id: "square",
      label: "Why N squared?",
      steps: [
        {
          title: "One turn",
          text: "One turn makes one unit of flux and feels it once. One tile.",
          set: { k: 1 },
        },
        {
          title: "Two turns",
          text: "Two turns make twice the flux. And each of the two turns feels all of it. 2 × 2 = 4 tiles.",
          set: { k: 2 },
        },
        {
          title: "Five turns",
          text: "Five times the flux, felt by five turns: 25 tiles.",
          equation: "L ∝ N × N",
          set: { k: 5 },
        },
      ],
      legend: [
        [INK.copper, "Turns"],
        [INK.voltage, "One tile: flux of one turn through one turn"],
      ],
      takeaway:
        "More turns make more flux, and more turns feel it. That gives N².",
    },
  ],
  build(kit, mode) {
    if (mode === "square") {
      kit.shadow(-1.8, 0, 4, 2.6);
      const rings = Array.from({ length: 6 }, () =>
        currentRing(kit, [0, 2.2, 0], 0.95, { count: 9, ball: 0.08 }),
      );
      const arrows = Array.from({ length: 6 }, (_, i) => ({
        y: 2.2 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 0.24,
        draw: vector(kit, INK.magnetic, 0.04),
      }));
      const colors = [kit.material(INK.voltage), kit.material("#A78BFA")];
      const tiles = Array.from({ length: 36 }, (_, i) => ({
        row: Math.floor(i / 6),
        place: i % 6,
        size: 0,
        mesh: kit.box([0.42, 0.42, 0.16], colors[(Math.floor(i / 6) + i) % 2], [
          1.2 + (i % 6) * 0.46,
          0.85 + Math.floor(i / 6) * 0.46,
          0,
        ]),
      }));
      kit.label("Flux made: N", [2.35, 0.3, 0.2]);
      const tag = kit.label("", [2.35, 3.95, 0], { tone: INK.voltage });
      return ({ dt, v }) => {
        const n = Math.round(v.k);
        rings.forEach((ring, i) => {
          ring.group.visible = i < n;
          ring.group.position.x = -1.8 + (i - (n - 1) / 2) * 0.42;
          ring.run(dt, 0.08);
        });
        arrows.forEach(({ y, draw }, i) =>
          draw([-3.6, y, 0], [0.1, y, 0], i < n),
        );
        tiles.forEach((tile) => {
          const wanted = tile.row < n && tile.place < n ? 1 : 0;
          tile.size +=
            (wanted - tile.size) *
            Math.min(1, dt * (7 - (tile.row + tile.place) * 0.4));
          tile.mesh.visible = tile.size > 0.03;
          tile.mesh.scale.setScalar(Math.max(0.01, tile.size));
        });
        tag(`${n} × ${n} = ${n * n}`);
      };
    }
    kit.shadow(-0.9, 0, 6.4, 2.8);
    const X = -0.9;
    const Y = 2.3;
    const coil = kit.mesh(winding(0.8, 4, 8), kit.metal(INK.copper), [X, Y, 0]);
    const core = kit.cylinder(1, 1, kit.metal("#64748B"), [X, Y, 0]);
    core.rotation.z = Math.PI / 2;
    const show = column(kit, [3.2, 0.7, 0], 2.9, INK.voltage, 0.3);
    kit.label("L", [3.2, 0.3, 0.4], { tone: INK.voltage });
    const tag = kit.label("", [3.2, 4.05, 0], { tone: INK.voltage });
    const size = [kit.label("", [X, 3.9, 0]), kit.label("", [X, 0.55, 0.4])];
    let drawn = "";
    let inside = 0;
    let shown = 0;
    return ({ dt, v }) => {
      const r = 0.42 * Math.sqrt(v.a / 10);
      const long = v.l * 0.095;
      const key = `${v.n.toFixed(1)}|${v.a.toFixed(0)}|${v.l.toFixed(0)}`;
      if (key !== drawn) {
        drawn = key;
        coil.geometry.dispose();
        coil.geometry = winding(r, long, v.n, 0.05);
      }
      inside += ((v.c > 0.5 ? 1 : 0) - inside) * Math.min(1, dt * 2.5);
      core.visible = inside > 0.02;
      core.scale.set(r * 0.72, long * 1.12, r * 0.72);
      core.position.x = X - (1 - inside) * 6;
      const value = inductance(v);
      shown += (value - shown) * Math.min(1, dt * 5);
      show(Math.min(1, (shown * 1000) / 5.2));
      tag(value >= 1 ? `${num(value, 2)} H` : `${num(value * 1000, 2)} mH`);
      size[0](`N = ${num(v.n * 50, 0)}`);
      size[1](`l = ${num(v.l, 0)} cm, A = ${num(v.a, 0)} cm²`);
    };
  },
};

export default function BuildAnInductor() {
  return <Stage lab={lab} />;
}
