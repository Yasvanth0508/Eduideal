"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  flow,
  INK,
  num,
  scientific,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const force = (v: Record<string, number>) => (2e-7 * v.a * v.b) / (v.r / 100);
const lab: Lab = {
  title: "Wires That Pull and Push",
  badge: "F / L = μ₀ i₁ i₂ / 2πr",
  view: { position: [0.9, 4, 8.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "a",
      label: "Current i₁",
      unit: "A",
      min: -50,
      max: 50,
      step: 5,
      initial: 40,
    },
    {
      id: "b",
      label: "Current i₂",
      unit: "A",
      min: -50,
      max: 50,
      step: 5,
      initial: 40,
    },
    {
      id: "r",
      label: "Distance",
      unit: "cm",
      min: 2,
      max: 10,
      step: 0.5,
      initial: 6,
    },
  ],
  readouts: (v) => {
    const f = force(v);
    return [
      [
        "Field of wire 1 at wire 2",
        `${num((Math.abs(2e-7 * v.a) / (v.r / 100)) * 1e6, 0)} µT`,
      ],
      [
        "Force on each metre",
        Math.abs(f) < 1e-9 ? "0" : `${scientific(Math.abs(f))} N`,
      ],
      ["The wires", f > 1e-9 ? "attract" : f < -1e-9 ? "repel" : "do nothing"],
    ];
  },
  modes: [
    {
      id: "wires",
      label: "Two parallel wires",
      steps: [
        {
          title: "Each wire sits in the field of the other",
          text: "The blue rings are the field of wire 1. At wire 2 this field stands across the wire, so it pushes the current there.",
          equation: "B₁ = μ₀ i₁ / 2πr",
          set: { a: 40, b: 40, r: 6 },
        },
        {
          title: "Same direction: attraction",
          text: "Both wires bend towards each other. The two forces are equal and opposite.",
          equation: "F = i₂ B₁ L",
        },
        {
          title: "Opposite directions: repulsion",
          text: "Turn one current round and the wires bend apart.",
          set: { b: -40 },
        },
        {
          title: "Closer wires",
          text: "Half the distance gives twice the force.",
          set: { b: 40, r: 3 },
        },
        {
          title: "The ampere",
          text: "Two endless thin wires with 1 A each, 1 m apart in vacuum, push or pull with exactly this force on every metre.",
          equation: "F / L = 2 × 10⁻⁷ N/m",
          set: { a: 10, b: 10, r: 10 },
        },
      ],
      legend: [
        [INK.current, "Current"],
        [INK.magnetic, "Field of wire 1"],
        [INK.force, "Force"],
      ],
      takeaway:
        "Parallel currents attract, antiparallel currents repel. This is opposite to the rule for charges.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 6.4, 3.4);
    kit.box([5.2, 0.16, 1.5], kit.material("#475569"), [0, 0.2, 0]);
    kit.box([5.2, 0.16, 1.5], kit.material("#475569"), [0, 4, 0]);
    const wires = [0, 1].map(() => {
      const mesh = kit.mesh(new THREE.BufferGeometry(), kit.metal(INK.copper));
      const balls = Array.from({ length: 8 }, () =>
        kit.ion("", "#F87171", 0.13),
      );
      return {
        mesh,
        balls,
        arrow: vector(kit, INK.current, 0.055),
        push: vector(kit, INK.force, 0.075),
        phase: 0,
      };
    });
    const rings = [1.35, 2.9].map((y) => ({
      y,
      mesh: kit.mesh(new THREE.BufferGeometry(), kit.material(INK.magnetic)),
      heads: [0, 1, 2, 3].map(() => vector(kit, INK.magnetic, 0.035)),
    }));
    const local = vector(kit, INK.magnetic, 0.055);
    const names = [0, 1].map((k) => {
      const group = kit.group();
      return {
        group,
        set: kit.label("", [0, 0, 0], { parent: group, tone: INK.current }),
        k,
      };
    });
    let bend = 0;
    let drawn = "";
    let drawnRing = 0;
    return ({ dt, v }) => {
      const f = force(v);
      const goal = clamp(f / 0.0167, -1, 1) * 0.42;
      bend += (goal - bend) * Math.min(1, dt * 5);
      const half = v.r * 0.2;
      const spot = (k: number, u: number): V3 => [
        (k ? 1 : -1) *
          (half - Math.sin(Math.PI * u) * bend * Math.min(1, half / 0.7)),
        0.28 + u * 3.64,
        0,
      ];
      const key = `${bend.toFixed(3)}|${half.toFixed(3)}`;
      if (key !== drawn) {
        drawn = key;
        wires.forEach(({ mesh }, k) => {
          mesh.geometry.dispose();
          mesh.geometry = new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(
              Array.from(
                { length: 9 },
                (_, i) => new THREE.Vector3(...spot(k, i / 8)),
              ),
            ),
            30,
            0.085,
            9,
            false,
          );
        });
      }
      const currents = [v.a, v.b];
      wires.forEach((wire, k) => {
        const i = currents[k];
        const way = Math.sign(i);
        const on = Math.abs(i) > 2;
        wire.phase = (((wire.phase + dt * i * 0.006) % 1) + 1) % 1;
        wire.balls.forEach((ball, n) => {
          ball.visible = on;
          ball.position.set(...spot(k, (wire.phase + n / 8) % 1));
        });
        const side = k ? 1 : -1;
        const x = side * (half + 0.42);
        wire.arrow([x, 2.9 - way * 0.4, 0], [x, 2.9 + way * 0.4, 0], on);
        names[k].group.position.set(side * (half + 0.95), 3.45, 0);
        names[k].set(
          `i${k ? "₂" : "₁"} = ${num(Math.abs(i), 0)} A ${way > 0 ? "up" : way < 0 ? "down" : ""}`,
        );
        const at = spot(k, 0.5);
        const size = 0.25 + Math.min(0.95, Math.abs(f) / 0.0167);
        const towards = -side * Math.sign(f);
        wire.push(
          [at[0] + towards * 0.12, at[1], 0.12],
          [at[0] + towards * (0.12 + size), at[1], 0.12],
          Math.abs(f) > 2e-5,
        );
      });
      const sense = Math.abs(v.a) > 2 ? Math.sign(v.a) : 0;
      const round = half * 2;
      rings.forEach(({ y, mesh, heads }) => {
        mesh.visible = sense !== 0;
        if (Math.abs(round - drawnRing) > 0.004) {
          mesh.geometry.dispose();
          mesh.geometry = new THREE.TorusGeometry(round, 0.028, 6, 72);
          mesh.rotation.x = Math.PI / 2;
        }
        mesh.position.set(-half, y, 0);
        heads.forEach((draw, k) => {
          const angle = (k * Math.PI) / 2 + 0.75;
          const x = -half + Math.cos(angle) * round;
          const z = -Math.sin(angle) * round;
          const size = 0.17 * sense;
          draw(
            [x + Math.sin(angle) * size, y, z + Math.cos(angle) * size],
            [x - Math.sin(angle) * size, y, z - Math.cos(angle) * size],
            sense !== 0,
          );
        });
      });
      drawnRing = round;
      // Field of wire 1 at wire 2: away from the viewer for a current up.
      const b = Math.sign(v.a) * (0.35 + Math.min(1, Math.abs(v.a) / v.r / 14));
      local([half, 1.35, 0], [half, 1.35, -b], Math.abs(v.a) > 2);
    };
  },
};

export default function ParallelCurrents() {
  return <Stage lab={lab} />;
}
