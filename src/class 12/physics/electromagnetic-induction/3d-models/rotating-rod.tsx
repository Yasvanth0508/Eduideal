"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, rod, Stage, vector, wrap, type Lab } from "../../shared/lab";

const SCALE = 2; // scene units for one metre
const omega = (v: Record<string, number>) => 2 * Math.PI * v.f;
const emf = (v: Record<string, number>) => 0.5 * v.b * v.l * v.l * omega(v);
const lab: Lab = {
  title: "The Spinning Rod",
  badge: "ε = ½ B l² ω",
  view: { position: [0.9, 5.6, 8], target: [0, 1.35, 0] },
  controls: [
    {
      id: "f",
      label: "Turns in one second ν",
      unit: "Hz",
      min: 0,
      max: 5,
      step: 0.5,
      initial: 2,
    },
    {
      id: "l",
      label: "Length of the rod l",
      unit: "m",
      min: 0.4,
      max: 1,
      step: 0.1,
      initial: 1,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.1,
      max: 1,
      step: 0.1,
      initial: 0.5,
    },
  ],
  readouts: (v) => [
    ["Angular velocity ω = 2πν", `${num(omega(v), 1)} rad/s`],
    ["Speed of the outer end v = ωl", `${num(omega(v) * v.l, 1)} m/s`],
    ["Average speed v/2", `${num((omega(v) * v.l) / 2, 1)} m/s`],
    ["Emf ½Bl²ω", `${num(emf(v), 2)} V`],
  ],
  modes: [
    {
      id: "speed",
      label: "Average speed",
      steps: [
        {
          title: "One end is fixed",
          text: "The rod turns about its inner end across a field that points up. The outer end slides on a metal ring. Drawn in slow motion.",
          set: { f: 1, l: 1, b: 0.5 },
        },
        {
          title: "Not every part is equally fast",
          text: "The arrows show the speed along the rod: zero at the axle and v at the outer end. The average is v/2.",
          equation: "V_avg = (0 + v)/2",
          set: { f: 2 },
        },
        {
          title: "Blv with the average speed",
          text: "So the emf is half as large as for a rod that moves with the speed v everywhere.",
          equation: "ε = B l v/2 = ½ B l² ω",
          set: { f: 4 },
        },
      ],
      legend: [
        ["#93C5FD", "Field B, upwards"],
        [INK.velocity, "Speed of each part"],
        [INK.copper, "Rod"],
      ],
      takeaway: "Use the average speed v/2 in ε = Blv.",
    },
    {
      id: "sweep",
      label: "Swept area",
      steps: [
        {
          title: "A brush over the floor",
          text: "In each turn the rod sweeps the whole circle and cuts all of its flux.",
          equation: "φ = B × πl²",
          set: { f: 1, l: 1, b: 0.5 },
        },
        {
          title: "Flux per second",
          text: "ν circles in one second give the emf.",
          equation: "ε = B πl² ν = ½ B l² ω",
          set: { f: 2 },
        },
        {
          title: "Half the length",
          text: "A rod of half the length sweeps only a quarter of the area. The emf falls to a quarter.",
          equation: "ε ∝ l²",
          set: { l: 0.5 },
        },
      ],
      legend: [
        ["#93C5FD", "Field B, upwards"],
        [INK.gold, "Area swept in this turn"],
        [INK.copper, "Rod"],
      ],
      takeaway: "Both ways of thinking give the same formula.",
    },
  ],
  build(kit, mode) {
    const X = -0.8;
    const Y = 1.1;
    kit.shadow(X, 0, 5.6, 5.2);
    const field = Array.from({ length: 25 }, (_, i) => {
      const x = ((i % 5) - 2) * 0.95;
      const z = (Math.floor(i / 5) - 2) * 0.95;
      return { x, z, draw: vector(kit, "#93C5FD", 0.022) };
    }).filter(({ x, z }) => Math.hypot(x, z) < 2.2);
    const ring = kit.mesh(
      new THREE.TorusGeometry(1, 0.05, 8, 64),
      kit.metal("#94A3B8"),
      [X, Y, 0],
    );
    ring.rotation.x = Math.PI / 2;
    kit.cylinder(0.12, 1.4, kit.metal("#64748B"), [X, 0.75, 0]);
    const arm = kit.group([X, Y + 0.08, 0]);
    const bar = rod(kit, INK.copper, 0.085, arm);
    const speeds = [1, 2, 3, 4, 5].map((k) => ({
      k,
      draw: vector(kit, INK.velocity, 0.045, arm),
    }));
    const swept = kit.mesh(
      new THREE.BufferGeometry(),
      kit.material(INK.gold, { opacity: 0.45, side: THREE.DoubleSide }),
      [X, Y + 0.02, 0],
    );
    swept.rotation.x = -Math.PI / 2;
    swept.userData.lift = -0.6;
    const ends = [
      kit.ion("+", INK.positive, 0.16, arm),
      kit.ion("−", INK.negative, 0.16, arm),
    ];
    const meter = kit.meter([2.75, 1.5, 0]);
    // Brush leads to the meter: one from the axle, one from the ring.
    kit.wire(
      [
        [X, 0.12, 0],
        [X, 0.12, 1.2],
        [2.35, 0.12, 1.2],
        [2.35, 1.1, 0],
      ],
      "#334155",
      0.03,
    );
    const side = rod(kit, "#94A3B8", 0.03);
    let angle = 0;
    let drawn = -1;
    return ({ dt, v }) => {
      angle = wrap(angle + dt * v.f * 0.1);
      const turn = angle * Math.PI * 2;
      const long = v.l * SCALE;
      ring.scale.set(long, long, 1);
      arm.rotation.y = turn;
      bar([0, 0, 0], [long, 0, 0]);
      field.forEach(({ x, z, draw }) =>
        draw([X + x, 0.15, z], [X + x, 0.9 + v.b * 1.6, z]),
      );
      // Turning anticlockwise from above: the end on +x moves towards −z.
      speeds.forEach(({ k, draw }) => {
        const r = (long * k) / 5;
        draw(
          [r, 0.05, -0.05],
          [r, 0.05, -0.05 - (omega(v) * v.l * k) / 5 / 17],
          mode === "speed" && v.f > 0.1,
        );
      });
      swept.visible = mode === "sweep";
      const mark = Math.round(angle * 60);
      if (swept.visible && mark !== drawn) {
        drawn = mark;
        swept.geometry.dispose();
        swept.geometry = new THREE.CircleGeometry(
          1,
          40,
          0,
          Math.max(0.05, turn),
        );
      }
      swept.scale.set(long, long, 1);
      // v × B points outwards, so the rim is the positive end.
      ends[0].position.set(long, 0.16, 0);
      ends[1].position.set(0, 0.16, 0);
      ends.forEach((ion) => (ion.visible = v.f > 0.1));
      side([X + long, Y, 0], [2.0, 1.5, 0]);
      meter.set(`${num(emf(v), 2)} V`);
    };
  },
};

export default function RotatingRod() {
  return <Stage lab={lab} />;
}
