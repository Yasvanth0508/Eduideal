"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  spread,
  num,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";

const lab: Lab = {
  title: "Current Density in a Funnel Wire",
  badge: "J = I / A",
  view: { position: [0.6, 3.2, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 0.5,
      max: 4,
      step: 0.1,
      initial: 2,
      modes: ["funnel"],
    },
    {
      id: "a",
      label: "Area of the narrow part",
      unit: "mm²",
      min: 0.5,
      max: 4,
      step: 0.1,
      initial: 1,
      modes: ["funnel"],
    },
    {
      id: "e",
      label: "Electric field",
      unit: "V/m",
      min: 0.1,
      max: 1,
      step: 0.05,
      initial: 0.6,
      modes: ["field"],
    },
    {
      id: "s",
      label: "Conductivity (compared)",
      unit: "×",
      min: 0.2,
      max: 1,
      step: 0.05,
      initial: 0.7,
      modes: ["field"],
    },
    {
      id: "turn",
      label: "Turn the field",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 20,
      modes: ["field"],
    },
  ],
  readouts: (v, mode) =>
    mode === "funnel"
      ? [
          ["Current in both parts", `${num(v.i, 1)} A`],
          ["J in the wide part (4 mm²)", `${num(v.i / 4)} A/mm²`],
          ["J in the narrow part", `${num(v.i / v.a)} A/mm²`],
        ]
      : [
          ["Field E", `${num(v.e)} V/m`],
          ["J = σ E", `${num(v.e * v.s)} units`],
          ["Angle between J and E", "0°"],
        ],
  modes: [
    {
      id: "funnel",
      label: "Wide to narrow",
      steps: [
        {
          title: "One current, two thicknesses",
          text: "A thick wire joins a thin one. The charge that enters each second must also leave each second, so the current is the same everywhere.",
          set: { i: 2, a: 1 },
        },
        {
          title: "The crowd gets denser",
          text: "In the thin part the same current is squeezed through a small area. Current density is the current through each unit of area.",
          equation: "J = I / A",
        },
        {
          title: "Squeeze harder",
          text: "Make the thin part narrower. J rises sharply there and the electrons drift faster, but the current does not change.",
          set: { a: 0.5 },
        },
        {
          title: "Same thickness again",
          text: "When both areas are equal, both densities are equal.",
          set: { a: 4 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.current, "Current density J"],
        [INK.copper, "Wire"],
      ],
      takeaway:
        "Current is a scalar and is the same along a wire. Current density is a vector and is larger where the wire is thinner.",
    },
    {
      id: "field",
      label: "J follows E",
      steps: [
        {
          title: "A block of metal",
          text: "The teal arrow is the electric field. The red arrow is the current density that it creates.",
          set: { e: 0.6, s: 0.7, turn: 20 },
        },
        {
          title: "Turn the field",
          text: "J turns with E at once. They always point the same way. Electrons drift the opposite way.",
          set: { turn: 150 },
        },
        {
          title: "Stronger field",
          text: "A stronger field gives a larger current density.",
          equation: "J = σ E",
          set: { e: 1 },
        },
        {
          title: "Better conductor",
          text: "With the same field, a larger conductivity gives a longer J arrow.",
          equation: "E = ρ J",
          set: { e: 0.6, s: 1 },
        },
      ],
      legend: [
        [INK.field, "Electric field E"],
        [INK.current, "Current density J"],
        [INK.electron, "Electron"],
      ],
      takeaway: "J = σE is Ohm's law at every point of a conductor.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    if (mode === "field") {
      kit.box(
        [5, 3, 1.6],
        kit.material("#D8A47F", { opacity: 0.26 }),
        [0, 2.1, 0],
      );
      const balls = Array.from({ length: 16 }, () => kit.electron());
      const place = balls.map(
        (_, i) =>
          new THREE.Vector3(
            (spread(i, 0) - 0.5) * 4.6,
            (spread(i, 1) - 0.5) * 2.6,
            (spread(i, 2) - 0.5) * 1.2,
          ),
      );
      const field = vector(kit, INK.field, 0.075);
      const density = vector(kit, INK.current, 0.095);
      const tagE = kit.group();
      const tagJ = kit.group();
      kit.label("E", [0, 0, 0], { parent: tagE, tone: INK.field });
      kit.label("J", [0, 0, 0], { parent: tagJ, tone: INK.current });
      return ({ dt, v }) => {
        const angle = (v.turn * Math.PI) / 180;
        const x = Math.cos(angle);
        const y = Math.sin(angle);
        const arrow = (
          draw: ReturnType<typeof vector>,
          length: number,
          side: number,
          tag: THREE.Object3D,
        ) => {
          const ox = -y * side;
          const oy = 2.1 + x * side;
          draw(
            [ox - (x * length) / 2, oy - (y * length) / 2, 0.9],
            [ox + (x * length) / 2, oy + (y * length) / 2, 0.9],
          );
          tag.position.set(
            ox + x * (length / 2 + 0.28),
            oy + y * (length / 2 + 0.28),
            0.9,
          );
        };
        arrow(field, 0.6 + v.e * 2, 0.32, tagE);
        arrow(density, 0.3 + v.e * v.s * 2.3, -0.32, tagJ);
        const speed = v.e * v.s * 1.6;
        balls.forEach((ball, i) => {
          const p = place[i];
          p.x = (wrap((p.x - x * speed * dt) / 4.7 + 0.5) - 0.5) * 4.7;
          p.y = (wrap((p.y - y * speed * dt) / 2.7 + 0.5) - 0.5) * 2.7;
          ball.position.set(p.x, 2.1 + p.y, p.z);
        });
      };
    }
    const skin = kit.material("#D8A47F", { opacity: 0.32 });
    const WIDE = 1.05;
    const part = (x: number, length: number) => {
      const tube = kit.cylinder(1, length, skin, [x, 2.1, 0]);
      tube.rotation.z = -Math.PI / 2;
      return tube;
    };
    part(-2.05, 3.1).scale.set(WIDE, 1, WIDE);
    const thin = part(2.05, 3.1);
    const cone = kit.mesh(new THREE.BufferGeometry(), skin, [0, 2.1, 0]);
    cone.rotation.z = -Math.PI / 2;
    const balls = Array.from({ length: 26 }, () => kit.electron());
    const left = [0.55, 0, -0.55].map(() => vector(kit, INK.current, 0.05));
    const right = vector(kit, INK.current, 0.06);
    const wideTag = kit.label("", [-2.05, 3.55, 0], { tone: INK.current });
    const thinTag = kit.label("", [2.05, 3.55, 0], { tone: INK.current });
    kit.label("Same current in both parts", [0, 0.42, 0.8], { steps: [0, 3] });
    let phase = 0;
    let drawn = 0;
    return ({ dt, v }) => {
      const r = (WIDE * Math.sqrt(v.a)) / 2;
      thin.scale.set(r, 1, r);
      if (Math.abs(r - drawn) > 0.004) {
        drawn = r;
        cone.geometry.dispose();
        cone.geometry = new THREE.CylinderGeometry(r, WIDE, 1, 26);
      }
      // Time spent in each part is proportional to its area.
      const share = 4 / (4 + v.a);
      phase += (dt * v.i * 0.62) / (4 + v.a);
      balls.forEach((ball, i) => {
        const u = wrap(phase + i / balls.length);
        const angle = spread(i, 0) * Math.PI * 2;
        const reach = Math.sqrt(spread(i, 1)) * 0.78;
        const x =
          u < share
            ? -3.55 + (u / share) * 3.55
            : ((u - share) / (1 - share)) * 3.55;
        const radius =
          x < -0.5 ? WIDE : x > 0.5 ? r : WIDE + (r - WIDE) * (x + 0.5);
        ball.position.set(
          x,
          2.1 + Math.cos(angle) * reach * radius,
          Math.sin(angle) * reach * radius,
        );
      });
      // Arrows of J point against the electrons.
      const size = (j: number) => 0.25 + Math.min(2.6, j * 0.42);
      const wide = size(v.i / 4);
      left.forEach((draw, k) =>
        draw(
          [-2.05 + wide / 2, 2.1 + [0.55, 0, -0.55][k], 1.15],
          [-2.05 - wide / 2, 2.1 + [0.55, 0, -0.55][k], 1.15],
        ),
      );
      const long = size(v.i / v.a);
      right([2.05 + long / 2, 2.1, r + 0.2], [2.05 - long / 2, 2.1, r + 0.2]);
      wideTag(`J = ${num(v.i / 4)} A/mm²`);
      thinTag(`J = ${num(v.i / v.a)} A/mm²`);
    };
  },
};

export default function CurrentDensity() {
  return <Stage lab={lab} />;
}
