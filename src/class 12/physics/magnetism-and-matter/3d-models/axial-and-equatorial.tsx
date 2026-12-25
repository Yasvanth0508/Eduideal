"use client";

import React from "react";
import {
  INK,
  num,
  rod,
  signed,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { barMagnet, POLE } from "../../shared/magnets";

const L = 5; // cm, half of the magnetic length
const M = 1; // A m²
const parts = (mode: string, r: number) => {
  const pole = (M / 0.1) * 1e-7 * 1e6; // µT m² of one pole
  if (mode === "axis") {
    const n = pole / ((r - L) / 100) ** 2;
    const s = pole / ((r + L) / 100) ** 2;
    return { n, s, total: n - s };
  }
  const each = pole / ((r * r + L * L) / 10000);
  return { n: each, s: each, total: (2 * each * L) / Math.hypot(r, L) };
};
const lab: Lab = {
  title: "Two Special Places Around a Magnet",
  badge: "Axial = 2 × equatorial",
  view: { position: [0.4, 3.1, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "r",
      label: "Distance r from the centre",
      unit: "cm",
      min: 9,
      max: 20,
      step: 0.5,
      initial: 11,
    },
  ],
  readouts: ({ r }, mode) => {
    const { n, s, total } = parts(mode, r);
    const short = ((mode === "axis" ? 2 : 1) * 1e-7 * M * 1e6) / (r / 100) ** 3;
    return [
      ["Field of the north pole", `${num(n, 0)} µT`],
      ["Field of the south pole", `${num(s, 0)} µT`],
      ["Total field at P", `${num(total, 0)} µT`],
      ["Short magnet formula", `${num(short, 0)} µT`],
    ];
  },
  modes: [
    {
      id: "axis",
      label: "On the axis",
      steps: [
        {
          title: "P lies in line with the magnet",
          text: "The north pole pushes a test pole away. The south pole pulls it back, but it is farther away and weaker.",
          equation: "B = B₁ − B₂",
          set: { r: 11 },
        },
        {
          title: "The difference remains",
          text: "The total points along M, away from the north pole.",
          equation: "B = (μ₀/4π) · 2Mr / (r² − l²)²",
        },
        {
          title: "Go further away",
          text: "For a distant point the magnet looks like a tiny dipole.",
          equation: "B = (μ₀/4π) · 2M / r³",
          set: { r: 20 },
        },
      ],
      legend: [
        [POLE.N, "Field of the north pole"],
        [POLE.S, "Field of the south pole"],
        [INK.voltage, "Total field"],
      ],
      takeaway: "On the axis the field points in the direction of M.",
    },
    {
      id: "equator",
      label: "On the equator",
      steps: [
        {
          title: "P stands above the middle",
          text: "Both poles are equally far away, so both arrows have the same length.",
          equation: "B_N = B_S",
          set: { r: 11 },
        },
        {
          title: "Upright parts cancel",
          text: "One arrow leans up, the other leans down. Only the parts along the magnet add up. The total points opposite to M.",
          equation: "B = 2 B_N cosθ",
        },
        {
          title: "Half as strong",
          text: "At the same large distance this field is only half of the field on the axis.",
          equation: "B = (μ₀/4π) · M / r³",
          set: { r: 20 },
        },
      ],
      legend: [
        [POLE.N, "Field of the north pole"],
        [POLE.S, "Field of the south pole"],
        [INK.voltage, "Total field"],
      ],
      takeaway:
        "On the equator the field points opposite to M and is half as large as on the axis.",
    },
  ],
  build(kit, mode) {
    const axis = mode === "axis";
    const C: V3 = axis ? [-2.6, 2.1, 0] : [-1, 1.15, 0];
    const SCALE = axis ? 0.21 : 0.118;
    kit.shadow(C[0], 0, 5, 2.4);
    barMagnet(kit, C, [2 * L * SCALE * 1.2, axis ? 0.6 : 0.45, 0.5]);
    vector(
      kit,
      INK.gold,
      0.045,
    )(
      [C[0] - 0.6, C[1] - (axis ? 0.65 : 0.55), 0.3],
      [C[0] + 0.6, C[1] - (axis ? 0.65 : 0.55), 0.3],
    );
    kit.label("M", [C[0] + 0.85, C[1] - (axis ? 0.65 : 0.55), 0.3], {
      tone: INK.gold,
    });
    const point = kit.ion("P", "#16A34A", 0.2);
    const sight = [rod(kit, "#CBD5E1", 0.015), rod(kit, "#CBD5E1", 0.015)];
    const line = rod(kit, "#94A3B8", 0.018);
    const north = vector(kit, POLE.N, 0.055);
    const south = vector(kit, POLE.S, 0.055);
    const total = vector(kit, INK.voltage, 0.075);
    const rTag = kit.group();
    const showR = kit.label("", [0, 0, 0], { parent: rTag });
    const bars = [2.2, 2.85, 3.6].map((x, i) =>
      signed(kit, [x, axis ? 1.6 : 1.1, 0], 2, {
        radius: i === 2 ? 0.24 : 0.18,
        up: i === 0 ? POLE.N : i === 1 ? POLE.S : INK.voltage,
        down: POLE.S,
      }),
    );
    ["N", "S", "total"].forEach((name, i) =>
      kit.text(name, i === 2 ? 0.72 : 0.55, [POLE.N, POLE.S, INK.voltage][i], [
        [2.2, 2.85, 3.6][i],
        0.4,
        0.4,
      ]),
    );
    return ({ v }) => {
      const { n, s, total: sum } = parts(mode, v.r);
      const length = (value: number) => Math.min(1.9, value / 260);
      if (axis) {
        const x = C[0] + v.r * SCALE;
        const P: V3 = [x, C[1], 0];
        point.position.set(...P);
        line([C[0], C[1] - 1.05, 0.2], [x, C[1] - 1.05, 0.2]);
        rTag.position.set((C[0] + x) / 2, C[1] - 1.3, 0.2);
        north([x, C[1] + 0.55, 0.1], [x + length(n) * 0.85, C[1] + 0.55, 0.1]);
        south([x, C[1] + 0.85, 0.1], [x - length(s) * 0.85, C[1] + 0.85, 0.1]);
        total([x, C[1], 0.25], [x + length(sum) * 0.85, C[1], 0.25]);
        sight[0](C, C, false);
        sight[1](C, C, false);
        bars[0](n / 320);
        bars[1](-s / 320);
        bars[2](sum / 320);
      } else {
        const y = C[1] + v.r * SCALE;
        const P: V3 = [C[0], y, 0];
        const reach = L * SCALE;
        point.position.set(...P);
        sight[0]([C[0] + reach, C[1], 0.2], P);
        sight[1]([C[0] - reach, C[1], 0.2], P);
        line([C[0], C[1], 0.28], P);
        rTag.position.set(C[0] + 0.55, (C[1] + y) / 2, 0.2);
        const far = Math.hypot(reach, y - C[1]);
        const e = 0.35 + length(n) * 2.6;
        const ux = reach / far;
        const uy = (y - C[1]) / far;
        north([P[0], y, 0.15], [P[0] - ux * e, y + uy * e, 0.15]);
        south([P[0], y, 0.15], [P[0] - ux * e, y - uy * e, 0.15]);
        total([P[0], y, 0.3], [P[0] - 2 * ux * e, y, 0.3]);
        bars[0](n / 120);
        bars[1](s / 120);
        bars[2](sum / 120);
      }
      showR(`r = ${num(v.r, 1)} cm`);
    };
  },
};

export default function AxialAndEquatorial() {
  return <Stage lab={lab} />;
}
