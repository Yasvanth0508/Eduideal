"use client";

import React from "react";
import * as THREE from "three";
import { clamp, flow, INK, num, rod, Stage, type Lab } from "../../shared/lab";
import { currentRing } from "../../shared/coils";
import { POLE } from "../../shared/magnets";

const AREA = 0.1;
const peak = (v: Record<string, number>) =>
  v.n * v.b * AREA * 2 * Math.PI * v.f;
const lab: Lab = {
  title: "Light from Your Legs",
  badge: "ε₀ = NBA · 2πν",
  view: { position: [0.8, 3.1, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "f",
      label: "Turns of the coil in one second ν",
      unit: "Hz",
      min: 0,
      max: 3,
      step: 0.25,
      initial: 0.5,
    },
    {
      id: "n",
      label: "Number of turns N",
      min: 50,
      max: 400,
      step: 50,
      initial: 100,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.01,
      max: 0.1,
      step: 0.01,
      initial: 0.01,
    },
  ],
  readouts: (v) => [
    ["Area of the coil", "0.10 m²"],
    ["Largest emf ε₀", `${num(peak(v), 3)} V`],
    [
      "Lamp",
      peak(v) > 6 ? "bright" : peak(v) > 1.5 ? "glows" : "too little voltage",
    ],
  ],
  modes: [
    {
      id: "pedals",
      label: "Exercise bicycle",
      steps: [
        {
          title: "A coil on a bicycle",
          text: "The pedals turn a coil of 100 turns and 0.10 m² in a weak field of 0.01 T, half a turn per second.",
          equation: "ε₀ = 100 × 0.01 × 0.1 × 2π × 0.5 = 0.314 V",
          set: { f: 0.5, n: 100, b: 0.01 },
        },
        {
          title: "Pedal harder",
          text: "The emf grows with the speed. It is still too small for a lamp.",
          equation: "ε₀ ∝ ν",
          set: { f: 2 },
        },
        {
          title: "Better magnets, more turns",
          text: "Ten times the field and four times the turns: now the lamp shines.",
          set: { f: 2, n: 400, b: 0.1 },
        },
      ],
      legend: [
        [INK.copper, "Coil that turns"],
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.gold, "Lamp"],
      ],
      takeaway:
        "Your legs do the work, and electromagnetic induction turns it into electrical energy.",
    },
    {
      id: "water",
      label: "Water power",
      steps: [
        {
          title: "Water instead of legs",
          text: "In a hydro-electric power station falling water turns the wheel. The rest is the same: a coil turns in a field.",
          set: { f: 1, n: 400, b: 0.08 },
        },
        {
          title: "More water",
          text: "The wheel turns faster and the lamp is brighter.",
          set: { f: 2.5 },
        },
        {
          title: "Shut the gate",
          text: "No motion, no change of flux, no emf.",
          set: { f: 0 },
        },
      ],
      legend: [
        ["#38BDF8", "Falling water"],
        [INK.copper, "Coil that turns"],
        [INK.gold, "Lamp"],
      ],
      takeaway:
        "Water, steam or wind: every big generator needs something that keeps the coil or the magnet turning.",
    },
  ],
  build(kit, mode) {
    const water = mode === "water";
    kit.shadow(-2, 0, 4, 2.4);
    kit.shadow(1.9, 0, 4, 2.4);
    const W = -2.2;
    const wheelY = 1.75;
    const wheel = kit.group([W, wheelY, 0]);
    const rim = 1.15;
    kit.mesh(
      new THREE.TorusGeometry(rim, 0.07, 9, 56),
      kit.material(water ? "#A16207" : "#334155"),
      [0, 0, 0],
      wheel,
    );
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      rod(
        kit,
        "#94A3B8",
        0.025,
        wheel,
      )([0, 0, 0], [Math.cos(a) * rim, Math.sin(a) * rim, 0]);
      if (water) {
        const blade = kit.box(
          [0.42, 0.06, 0.62],
          kit.material("#CA8A04"),
          [Math.cos(a) * (rim + 0.12), Math.sin(a) * (rim + 0.12), 0],
          wheel,
        );
        blade.rotation.z = a;
      }
    }
    kit.ion("", INK.dark, 0.14, wheel);
    for (const z of [-0.34, 0.34]) {
      rod(kit, "#64748B", 0.05)([W, wheelY, z], [W - 0.6, 0.08, z]);
      rod(kit, "#64748B", 0.05)([W, wheelY, z], [W + 0.6, 0.08, z]);
    }
    // Pedals or water
    const crank = kit.group([W, wheelY, 0.42]);
    if (!water) {
      for (const side of [1, -1]) {
        rod(kit, "#B91C1C", 0.05, crank)([0, 0, 0], [0, side * 0.5, 0]);
      }
    }
    const pedals = water
      ? []
      : [1, -1].map(() =>
          kit.box([0.42, 0.09, 0.26], kit.material(INK.dark), [0, 0, 0]),
        );
    const stream = kit.path([
      [-4.1, 3.75, 0.1],
      [-3.4, 3.72, 0.1],
      [-3.15, 3.2, 0.1],
      [-3.3, 2, 0.1],
      [-3.25, 1, 0.1],
      [-2.9, 0.25, 0.1],
      [-1, 0.12, 0.1],
    ]);
    const drops = water
      ? flow(kit, stream, 34, () => kit.ion("", "#38BDF8", 0.13), 0.04)
      : null;
    if (water)
      kit.box([1.1, 0.12, 0.8], kit.material("#94A3B8"), [-3.85, 3.55, 0]);
    // Generator
    const Gx = 1.15;
    const Gy = 2.2;
    kit.box([0.5, 1.4, 0.9], kit.material(POLE.N), [Gx - 1.25, Gy, -0.2]);
    kit.box([0.5, 1.4, 0.9], kit.material(POLE.S), [Gx + 1.25, Gy, -0.2]);
    kit.text("N", 0.7, "#ffffff", [Gx - 1.25, Gy, 0.28]);
    kit.text("S", 0.7, "#ffffff", [Gx + 1.25, Gy, 0.28]);
    kit.box([3, 0.16, 0.9], kit.material("#475569"), [Gx, 1.32, -0.2]);
    kit.box([0.3, 1.2, 0.5], kit.material("#475569"), [Gx, 0.65, -0.2]);
    const spin = kit.group([Gx, Gy, 0]);
    const coil = currentRing(kit, [0, 0, 0], 0.68, {
      count: 9,
      thickness: 0.09,
      ball: 0.13,
      parent: spin,
    });
    rod(kit, "#64748B", 0.05)([Gx, Gy - 0.95, 0], [Gx, Gy + 1.15, 0]);
    const small = kit.group([Gx, Gy + 1.15, 0]);
    kit.cylinder(0.3, 0.1, kit.metal(INK.gold), [0, 0, 0], small);
    const mark = kit.ion("", INK.dark, 0.06, small);
    mark.position.set(0.2, 0.08, 0);
    // Belt from the wheel to the pulley
    const belt = [rod(kit, "#1F2937", 0.03), rod(kit, "#1F2937", 0.03)];
    belt[0]([W, wheelY + 0.32, -0.1], [Gx, Gy + 1.15, -0.3]);
    belt[1]([W, wheelY - 0.32, -0.1], [Gx, Gy + 1.15, 0.3]);
    const lamp = kit.bulb([3.3, 1.2, 0.2]);
    kit.wire(
      [
        [Gx + 0.1, Gy - 0.95, 0.1],
        [Gx + 0.1, 0.9, 0.5],
        [3.3, 0.9, 0.5],
        [3.3, 1.2, 0.2],
      ],
      INK.dark,
      0.03,
    );
    const tag = kit.label("", [3.1, 3.45, 0.2], { tone: INK.voltage });
    let angle = 0;
    return ({ dt, v }) => {
      angle += dt * v.f * Math.PI * 1.2;
      // The water falls on the left side, so that side moves down with it.
      // The pedals are pushed the other way round.
      const turn = water ? angle * 0.3 : -angle * 0.5;
      wheel.rotation.z = turn;
      crank.rotation.z = turn;
      pedals.forEach((pedal, i) => {
        const a = turn + (i ? -Math.PI / 2 : Math.PI / 2);
        pedal.position.set(
          W + Math.cos(a) * 0.5,
          wheelY + Math.sin(a) * 0.5,
          0.56,
        );
      });
      // A little faster than the blades it pushes.
      drops?.(dt, v.f * 0.25, v.f > 0.05);
      spin.rotation.y = angle;
      small.rotation.y = angle;
      const top = peak(v);
      const now = Math.sin(angle);
      coil.run(
        dt,
        now * clamp(0.1 + top / 30, 0, 0.7) * (v.f > 0.02 ? 0.35 : 0),
      );
      lamp.set(clamp((top - 0.8) / 24) * (0.35 + 0.65 * now * now));
      tag(`ε₀ = ${num(top, top < 1 ? 3 : 1)} V`);
    };
  },
};

export default function PedalPower() {
  return <Stage lab={lab} />;
}
