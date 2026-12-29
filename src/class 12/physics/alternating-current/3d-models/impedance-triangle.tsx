"use client";

import React from "react";
import * as THREE from "three";
import {
  num,
  rod,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const deg = (radians: number) => (radians * 180) / Math.PI;
const COLOR = {
  R: "#D9363E",
  L: "#2F6FE0",
  C: "#0E9AA7",
  X: "#7C3AED",
  Z: "#E9A20B",
};
const pick = (v: Record<string, number>, mode: string) => ({
  l: mode === "rc" ? 0 : v.l,
  c: mode === "rl" ? 0 : v.c,
});
const lab: Lab = {
  title: "The Impedance Triangle",
  badge: "Z² = R² + (X_L − X_C)²",
  view: { position: [0.3, 2.9, 8.3], target: [-0.25, 2.1, 0] },
  controls: [
    {
      id: "r",
      label: "Resistance R",
      unit: "Ω",
      min: 10,
      max: 100,
      step: 5,
      initial: 60,
    },
    {
      id: "l",
      label: "Inductive reactance X_L",
      unit: "Ω",
      min: 0,
      max: 80,
      step: 5,
      initial: 75,
      modes: ["lcr", "rl"],
    },
    {
      id: "c",
      label: "Capacitive reactance X_C",
      unit: "Ω",
      min: 0,
      max: 80,
      step: 5,
      initial: 30,
      modes: ["lcr", "rc"],
    },
    {
      id: "j",
      label: "Join the arrows",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
    },
  ],
  readouts: (v, mode) => {
    const { l, c } = pick(v, mode);
    const z = Math.hypot(v.r, l - c);
    const phi = deg(Math.atan2(l - c, v.r));
    return [
      ["Impedance Z", `${num(z, 1)} Ω`],
      ["Phase difference φ", `${num(Math.abs(phi), 1)}°`],
      [
        "Who leads?",
        Math.abs(phi) < 0.5
          ? "nobody: resonance"
          : phi > 0
            ? "the voltage"
            : "the current",
      ],
      ["Power factor R/Z", num(v.r / z, 2)],
      ["Current at 220 V", `${num(220 / z, 2)} A`],
    ];
  },
  modes: [
    {
      id: "lcr",
      label: "L, C and R",
      steps: [
        {
          title: "Three oppositions",
          text: "R points along the current. X_L points up, because the voltage of the coil is 90° ahead. X_C points down, because the voltage of the capacitor is 90° behind.",
          set: { r: 60, l: 75, c: 30, j: 0 },
        },
        {
          title: "Up against down",
          text: "X_L and X_C pull in opposite directions. Only their difference is left.",
          equation: "X_L − X_C",
          set: { j: 50 },
        },
        {
          title: "Close the triangle",
          text: "Put the difference at the tip of R. The long side is the impedance Z, and the angle is the phase difference φ.",
          equation: "Z = √(R² + (X_L − X_C)²)",
          set: { j: 100 },
        },
        {
          title: "More capacitance side",
          text: "When X_C is larger, the triangle points down. Now the current leads.",
          equation: "tanφ = (X_L − X_C) / R",
          set: { l: 25, c: 80 },
        },
        {
          title: "Equal and opposite",
          text: "X_L and X_C cancel completely. Z is as small as it can be: Z = R.",
          equation: "X_L = X_C → resonance",
          set: { l: 60, c: 60 },
        },
      ],
      legend: [
        [COLOR.R, "R"],
        [COLOR.L, "X_L"],
        [COLOR.C, "X_C"],
        [COLOR.X, "X_L − X_C"],
        [COLOR.Z, "Impedance Z"],
      ],
      takeaway: "Impedances add like arrows, not like numbers.",
    },
    {
      id: "rl",
      label: "R and L",
      steps: [
        {
          title: "No capacitor",
          text: "Only R and X_L are left.",
          set: { r: 60, l: 80, j: 0 },
        },
        {
          title: "The triangle points up",
          text: "60 Ω and 80 Ω give 100 Ω, not 140 Ω.",
          equation: "Z = √(R² + X_L²)",
          set: { j: 100 },
        },
        {
          title: "A larger coil",
          text: "The angle grows. The voltage leads more and more, and the power factor falls.",
          equation: "tanφ = X_L / R",
          set: { r: 30, l: 80 },
        },
      ],
      legend: [
        [COLOR.R, "R"],
        [COLOR.L, "X_L"],
        [COLOR.Z, "Impedance Z"],
      ],
      takeaway: "In an R-L circuit the voltage leads the current.",
    },
    {
      id: "rc",
      label: "R and C",
      steps: [
        {
          title: "No coil",
          text: "Only R and X_C are left.",
          set: { r: 60, c: 80, j: 0 },
        },
        {
          title: "The triangle points down",
          text: "The size of Z follows the same rule.",
          equation: "Z = √(R² + X_C²)",
          set: { j: 100 },
        },
        {
          title: "A small reactance",
          text: "Z is nearly R and the angle is small.",
          equation: "tanφ = X_C / R",
          set: { r: 90, c: 25 },
        },
      ],
      legend: [
        [COLOR.R, "R"],
        [COLOR.C, "X_C"],
        [COLOR.Z, "Impedance Z"],
      ],
      takeaway: "In an R-C circuit the current leads the voltage.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1, 0, 6, 2.2);
    const board = kit.box(
      [3.9, 4.1, 0.06],
      new THREE.MeshBasicMaterial({ color: "#F1F5FB" }),
      [-1.75, 2.15, -0.25],
    );
    board.userData.lift = -8;
    const O: V3 = [-3.2, 2.15, 0];
    const unit = 0.0235;
    rod(kit, "#CBD5E1", 0.015)([-3.8, O[1], -0.15], [0.1, O[1], -0.15]);
    rod(kit, "#CBD5E1", 0.015)([O[0], 0.25, -0.15], [O[0], 4.05, -0.15]);
    const R = vector(kit, COLOR.R, 0.075);
    const L = vector(kit, COLOR.L, 0.075);
    const C = vector(kit, COLOR.C, 0.075);
    const X = vector(kit, COLOR.X, 0.075);
    const Z = vector(kit, COLOR.Z, 0.09);
    const arc = Array.from({ length: 10 }, () => rod(kit, "#64748B", 0.022));
    const tag = (tone: string) => {
      const at = kit.group();
      return { at, set: kit.label("", [0, 0, 0.15], { tone, parent: at }) };
    };
    const tags = {
      r: tag(COLOR.R),
      l: tag(COLOR.L),
      c: tag(COLOR.C),
      x: tag(COLOR.X),
      z: tag(COLOR.Z),
      p: tag("#64748B"),
    };
    // The same sizes as solid bars, so the lengths can be compared.
    const bars = [
      { x: 1.05, tone: COLOR.R },
      { x: 1.75, tone: COLOR.X },
      { x: 2.55, tone: COLOR.Z },
    ].map(({ x, tone }) => {
      const mesh = kit.cylinder(0.2, 1, kit.material(tone), [x, 1, 0]);
      kit.cylinder(0.28, 0.06, kit.metal("#94A3B8"), [x, 0.62, 0]);
      return { x, mesh };
    });
    kit.text("R", 0.5, COLOR.R, [1.05, 0.38, 0.2]);
    kit.text("X", 0.5, COLOR.X, [1.75, 0.38, 0.2]);
    kit.text("Z", 0.5, COLOR.Z, [2.55, 0.38, 0.2]);
    return ({ v }) => {
      const { l, c } = pick(v, mode);
      const j = v.j / 100;
      const net = l - c;
      const both = l > 0.5 && c > 0.5;
      const melt = smooth(j, 0.1, 0.5);
      const slide = smooth(j, 0.5, 0.95);
      const tip: V3 = [O[0] + v.r * unit, O[1], 0];
      R(O, tip);
      const fade = (size: number) => size * (1 - melt);
      L(
        [O[0], O[1], 0.02],
        [
          O[0],
          O[1] +
            (both ? (net > 0 ? net + fade(c) : fade(l)) : l * (1 - slide)) *
              unit,
          0.02,
        ],
        both ? melt < 0.98 && l > 1 : l > 1 && slide < 0.02,
      );
      C(
        [O[0], O[1], 0.02],
        [
          O[0],
          O[1] -
            (both ? (net < 0 ? -net + fade(l) : fade(c)) : c * (1 - slide)) *
              unit,
          0.02,
        ],
        both ? melt < 0.98 && c > 1 : c > 1 && slide < 0.02,
      );
      const x = O[0] + (tip[0] - O[0]) * slide;
      const y = O[1] + net * unit;
      const showNet = both ? melt > 0.6 : slide > 0.02;
      X([x, O[1], 0.04], [x, y, 0.04], showNet && Math.abs(net) > 1);
      const done = slide > 0.9;
      Z([O[0], O[1], 0.06], [tip[0], y, 0.06], done);
      const phi = Math.atan2(y - O[1], tip[0] - O[0]);
      arc.forEach((draw, k) => {
        const at = (u: number): V3 => [
          O[0] + Math.cos(phi * u) * 0.75,
          O[1] + Math.sin(phi * u) * 0.75,
          0.05,
        ];
        draw(at(k / 10), at((k + 1) / 10), done && Math.abs(phi) > 0.05);
      });
      tags.r.at.position.set(
        (O[0] + tip[0]) / 2,
        O[1] - (net >= 0 ? 0.28 : -0.28),
        0,
      );
      tags.r.set(`R ${num(v.r, 0)} Ω`);
      tags.l.at.position.set(O[0] + 0.75, O[1] + l * unit * 0.8, 0);
      tags.l.set(j < 0.3 && l > 1 ? `Xʟ ${num(l, 0)} Ω` : "");
      tags.c.at.position.set(O[0] + 0.75, O[1] - c * unit * 0.8, 0);
      tags.c.set(j < 0.3 && c > 1 ? `Xc ${num(c, 0)} Ω` : "");
      tags.x.at.position.set(x + 0.75, (O[1] + y) / 2, 0);
      tags.x.set(
        showNet && Math.abs(net) > 1 ? `${num(Math.abs(net), 0)} Ω` : "",
      );
      const z = Math.hypot(v.r, net);
      tags.z.at.position.set(
        (O[0] + tip[0]) / 2 - 0.25,
        (O[1] + y) / 2 + (net >= 0 ? 0.4 : -0.4),
        0,
      );
      tags.z.set(done ? `Z ${num(z, 1)} Ω` : "");
      tags.p.at.position.set(O[0] + 1.05, O[1] + Math.sin(phi / 2) * 0.9, 0);
      tags.p.set(
        done && Math.abs(phi) > 0.12
          ? `φ ${num(deg(Math.abs(Math.atan2(net, v.r))), 0)}°`
          : "",
      );
      [v.r, Math.abs(net), z].forEach((size, k) => {
        const tall = Math.max(0.02, size * 0.0205);
        bars[k].mesh.scale.y = tall;
        bars[k].mesh.position.y = 0.65 + tall / 2;
      });
    };
  },
};

export default function ImpedanceTriangle() {
  return <Stage lab={lab} />;
}
