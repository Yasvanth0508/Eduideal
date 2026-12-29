"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  plot,
  rod,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { aroundBox } from "../../shared/coils";
import { POLE } from "../../shared/magnets";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const peak = (v: Record<string, number>) =>
  v.n * v.b * 0.02 * 2 * Math.PI * v.f;
const WIDE = 0.95;
const DEEP = 0.95;
const lab: Lab = {
  title: "A Coil That Makes Waves",
  badge: "ε = NBAω sin ωt",
  view: { position: [2.3, 3.5, 8.8], target: [0, 2.1, 0] },
  controls: [
    {
      id: "q",
      label: "Turn the coil: θ",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 0,
      modes: ["hand"],
    },
    {
      id: "f",
      label: "Turns in one second ν",
      unit: "Hz",
      min: 10,
      max: 60,
      step: 5,
      initial: 50,
    },
    {
      id: "n",
      label: "Number of turns N",
      min: 20,
      max: 200,
      step: 10,
      initial: 100,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.1,
      max: 0.8,
      step: 0.05,
      initial: 0.5,
    },
  ],
  readouts: (v, mode) => [
    ["Largest emf ε₀ = NBAω", `${num(peak(v), 0)} V`],
    ...(mode === "hand"
      ? ([
          [
            "Flux NBA cosθ",
            `${num(v.n * v.b * 0.02 * Math.cos(rad(v.q)), 2)} Wb`,
          ],
          ["Emf ε₀ sinθ", `${num(peak(v) * Math.sin(rad(v.q)), 0)} V`],
        ] as [string, string][])
      : ([["Time for one turn", `${num(1000 / v.f, 1)} ms`]] as [
          string,
          string,
        ][])),
    ["Area of the coil", "0.02 m²"],
  ],
  modes: [
    {
      id: "hand",
      label: "One turn, step by step",
      steps: [
        {
          title: "θ = 0°: full flux, no emf",
          text: "All the field lines pass through the coil. But its two long sides move along the lines at this moment and cut none.",
          equation: "ε = ε₀ sin 0° = 0",
          set: { q: 0, f: 50, n: 100, b: 0.5 },
        },
        {
          title: "θ = 90°: no flux, largest emf",
          text: "The coil stands edge-on. Its sides cut straight across the lines, so the flux changes fastest now.",
          equation: "ε = ε₀",
          set: { q: 90 },
        },
        {
          title: "θ = 180°: zero again",
          text: "The coil is upside down. The flux has its largest negative value and the emf is zero.",
          set: { q: 180 },
        },
        {
          title: "θ = 270°: the other way",
          text: "The two sides have changed places, so the current runs in the opposite direction.",
          equation: "ε = −ε₀",
          set: { q: 270 },
        },
      ],
      legend: [
        [INK.voltage, "Emf"],
        [INK.magnetic, "Flux"],
        [INK.velocity, "Area vector"],
        [INK.current, "Current in the coil"],
      ],
      takeaway:
        "The emf is largest when the flux is zero, because the flux changes fastest there.",
    },
    {
      id: "run",
      label: "Let it run",
      steps: [
        {
          title: "An alternating emf",
          text: "The coil turns steadily. Slip rings and brushes lead the current out. The emf follows a sine curve. Shown in slow motion.",
          equation: "ε = ε₀ sin ωt",
          set: { f: 50, n: 100, b: 0.5 },
        },
        {
          title: "Turn faster",
          text: "The waves come closer together and also get higher, because ε₀ contains ω.",
          equation: "ε₀ = NBAω",
          set: { f: 60 },
        },
        {
          title: "More turns, stronger field",
          text: "These raise the peak, but the time of one turn stays the same.",
          set: { f: 40, n: 150, b: 0.7 },
        },
      ],
      legend: [
        [INK.voltage, "Emf"],
        [INK.magnetic, "Flux"],
        [INK.gold, "Slip rings and brushes"],
        [INK.current, "Current in the coil"],
      ],
      takeaway:
        "In India the generators turn so that ν = 50 Hz: the current changes its direction 100 times in a second.",
    },
  ],
  build(kit, mode) {
    const X = -2.15;
    const Y = 2.15;
    kit.shadow(X, 0, 4.4, 3);
    // Field from the lower north pole to the upper south pole.
    kit.box([2.5, 0.5, 1.9], kit.material(POLE.N), [X, 0.42, 0]);
    kit.box([2.5, 0.5, 1.9], kit.material(POLE.S), [X, 3.95, 0]);
    kit.text("N", 0.9, "#ffffff", [X, 0.42, 1]);
    kit.text("S", 0.9, "#ffffff", [X, 3.95, 1]);
    for (const x of [-0.95, 0, 0.95])
      for (const z of [-0.7, 0.7]) {
        const line = vector(kit, "#93C5FD", 0.02);
        line([X + x, 0.72, z], [X + x, 3.65, z]);
      }
    const coil = kit.group([X, Y, 0]);
    const sides = Array.from({ length: 4 }, () =>
      rod(kit, INK.copper, 0.07, coil),
    );
    sides[0]([-WIDE, 0, DEEP], [WIDE, 0, DEEP]);
    sides[1]([-WIDE, 0, -DEEP], [WIDE, 0, -DEEP]);
    sides[2]([-WIDE, 0, -DEEP], [-WIDE, 0, DEEP]);
    sides[3]([WIDE, 0, -DEEP], [WIDE, 0, DEEP]);
    const area = vector(kit, INK.velocity, 0.05, coil);
    area([0, 0, 0], [0, 0.95, 0]);
    const shaft = kit.cylinder(
      0.06,
      1.1,
      kit.metal("#64748B"),
      [WIDE + 0.55, 0, 0],
      coil,
    );
    shaft.rotation.z = Math.PI / 2;
    for (const x of [WIDE + 0.45, WIDE + 0.85]) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.2, 0.06, 8, 28),
        kit.metal(INK.gold),
        [x, 0, 0],
        coil,
      );
      ring.rotation.y = Math.PI / 2;
      kit.box([0.12, 0.34, 0.16], kit.material(INK.dark), [X + x, Y - 0.4, 0]);
    }
    const lamp = kit.bulb([X + WIDE + 0.65, 0.75, 0]);
    kit.wire(
      [
        [X + WIDE + 0.45, Y - 0.55, 0],
        [X + WIDE + 0.45, 0.8, 0],
      ],
      INK.dark,
      0.03,
    );
    kit.wire(
      [
        [X + WIDE + 0.85, Y - 0.55, 0],
        [X + WIDE + 0.85, 0.8, 0],
      ],
      INK.dark,
      0.03,
    );
    const balls = Array.from({ length: 12 }, () =>
      kit.ion("", INK.current, 0.09, coil),
    );
    const moves = [1, -1].map(() => vector(kit, "#F59E0B", 0.05));
    const graph = plot(
      kit,
      [0.75, 0.95, 0],
      3,
      2.6,
      [mode === "hand" ? "Angle θ (°)" : "Time (ms)", "Emf and flux"],
      [0, mode === "hand" ? 360 : 60],
      [-1.1, 1.1],
    );
    const curves = [
      graph.curve(INK.magnetic, 0.041, mode === "run" ? 130 : 60),
      graph.curve(INK.voltage, 0.05, mode === "run" ? 130 : 60),
    ];
    const dots = [graph.dot(INK.magnetic, 0.11), graph.dot(INK.voltage, 0.13)];
    let angle = 0;
    let time = 0;
    let phase = 0;
    return ({ dt, v }) => {
      const hand = mode === "hand";
      const height = Math.min(1, 0.25 + peak(v) / 900);
      if (hand) {
        angle += (rad(v.q) - angle) * Math.min(1, dt * 4);
      } else {
        time += dt * 6; // ms of real time for each second of the film
        if (time > 60) time = 0;
        angle = (2 * Math.PI * v.f * time) / 1000;
      }
      coil.rotation.x = angle;
      const e = Math.sin(angle);
      phase = wrap(phase + e * height * dt * 0.28);
      balls.forEach((ball, i) => {
        const [px, py] = aroundBox(
          phase + i / 12,
          [-WIDE, WIDE],
          [-DEEP, DEEP],
        );
        ball.position.set(px, 0, -py);
      });
      // Speed of the two long sides, always at right angles to the coil.
      [1, -1].forEach((side, k) => {
        const y = Y - side * Math.sin(angle) * DEEP;
        const z = side * Math.cos(angle) * DEEP;
        const vy = -side * Math.cos(angle) * 0.6;
        const vz = -side * Math.sin(angle) * 0.6;
        moves[k]([X + WIDE * 0.5, y, z], [X + WIDE * 0.5, y + vy, z + vz]);
      });
      lamp.set(e * e * height);
      const key = `${v.f.toFixed(1)}|${height.toFixed(2)}`;
      const shape = hand
        ? (x: number) => rad(x)
        : (x: number) => (2 * Math.PI * v.f * x) / 1000;
      const flux = Math.min(1, 0.25 + (v.n * v.b * 0.02) / 2.6);
      curves[0]((x) => Math.cos(shape(x)) * flux, `${key}|${flux.toFixed(2)}`);
      curves[1]((x) => Math.sin(shape(x)) * height, key);
      const at = hand ? (angle * 180) / Math.PI : time;
      dots[0](at, Math.cos(angle) * flux);
      dots[1](at, e * height);
    };
  },
};

export default function AcGenerator() {
  return <Stage lab={lab} />;
}
