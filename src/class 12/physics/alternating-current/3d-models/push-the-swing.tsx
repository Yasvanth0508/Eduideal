"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  plot,
  rod,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const NATURAL = 1; // swings per second of the film
const lab: Lab = {
  title: "Push at the Right Moment",
  badge: "Resonance",
  view: { position: [0.5, 3, 9.3], target: [0, 2.05, 0] },
  controls: [
    {
      id: "f",
      label: "How often do you push?",
      unit: "% of the natural frequency",
      min: 40,
      max: 180,
      step: 5,
      initial: 60,
    },
    {
      id: "b",
      label: "Friction ↔ resistance R",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 1,
      display: (value) =>
        value < 2 ? "small" : value < 3.6 ? "medium" : "large",
    },
  ],
  readouts: (v) => {
    const r = v.f / 100;
    const b = v.b * 0.13;
    return [
      [
        "Size of the swing",
        `${num(100 * (0.13 / Math.hypot(1 - r * r, b * r)), 0)} % of the best case`,
      ],
      ["In the circuit this is", "the current"],
      ["Natural frequency ↔", "1 / 2π√(LC)"],
    ];
  },
  modes: [
    {
      id: "swing",
      label: "Swing and circuit",
      steps: [
        {
          title: "Pushing too slowly",
          text: "A child sits on a swing. You push at your own rhythm, not at the rhythm of the swing. The swing stays small.",
          set: { f: 60, b: 1 },
        },
        {
          title: "The right rhythm",
          text: "Push once in each swing. Every small push adds up and the swing goes very high. This is resonance.",
          equation: "f = natural frequency",
          set: { f: 100 },
        },
        {
          title: "Pushing too fast",
          text: "Half of your pushes work against the motion.",
          set: { f: 160 },
        },
        {
          title: "More friction",
          text: "The best rhythm stays the same, but the swing is much smaller. In a circuit the resistance does this.",
          set: { f: 100, b: 4 },
        },
      ],
      legend: [
        [INK.force, "Your push ↔ the source"],
        [INK.velocity, "Size of the swing ↔ the current"],
        [INK.gold, "Your rhythm"],
      ],
      takeaway:
        "An LCR circuit behaves like a swing: a small push of the right frequency gives a very large answer.",
    },
  ],
  build(kit) {
    kit.shadow(-1.9, 0, 4.4, 2.6);
    const X = -1.9;
    const TOP = 3.9;
    const wood = kit.material("#A97C4E");
    kit.box([3.2, 0.13, 0.2], wood, [X, TOP + 0.05, 0]);
    for (const side of [-1, 1])
      for (const z of [-0.7, 0.7])
        rod(
          kit,
          "#8B5E34",
          0.06,
        )([X + side * 1.55, TOP, 0], [X + side * 1.75, 0.05, z]);
    const seat = kit.group([X, TOP, 0]);
    for (const z of [-0.28, 0.28])
      rod(kit, "#64748B", 0.025, seat)([0, 0, z], [0, -2.45, z]);
    kit.box([0.7, 0.08, 0.72], kit.material("#B91C1C"), [0, -2.48, 0], seat);
    kit.mesh(
      new THREE.SphereGeometry(0.2, 20, 14),
      kit.material("#EDBB95"),
      [0, -1.42, 0],
      seat,
    );
    kit
      .mesh(
        new THREE.SphereGeometry(0.21, 20, 14),
        kit.material("#4A2F1B"),
        [-0.05, -1.36, -0.02],
        seat,
      )
      .scale.set(0.95, 0.85, 1);
    kit.box([0.3, 0.62, 0.36], kit.material("#2F6FE0"), [0, -1.98, 0], seat);
    const leg = kit.box(
      [0.62, 0.15, 0.3],
      kit.material("#334155"),
      [0.3, -2.33, 0],
      seat,
    );
    leg.rotation.z = 0.06;
    const push = vector(kit, INK.force, 0.075);
    const graph = plot(
      kit,
      [0.95, 0.95, 0],
      2.95,
      2.6,
      ["Rhythm (% of natural)", "Size of the swing"],
      [40, 180],
      [0, 1.1],
    );
    const curve = graph.curve(INK.velocity, 0.045, 100);
    const dot = graph.dot(INK.gold, 0.14);
    const tag = kit.label("", [X, 4.35, 0], { tone: INK.velocity });
    let angle = 0;
    let speed = 0;
    let phase = 0;
    return ({ dt, v }) => {
      const b = v.b * 0.13;
      const best = 0.13;
      const answer = (percent: number) => {
        const r = percent / 100;
        return best / Math.hypot(1 - r * r, b * r);
      };
      const w0 = NATURAL * 3.2;
      const w = (w0 * v.f) / 100;
      // A real driven swing, in small steps. Its full height is 0.95 rad.
      const drive = 0.95 * best * w0 * w0;
      const steps = 6;
      for (let k = 0; k < steps; k++) {
        const h = dt / steps;
        phase += w * h;
        speed +=
          (drive * Math.sin(phase) - b * w0 * speed - w0 * w0 * angle) * h;
        angle += speed * h;
      }
      angle = clamp(angle, -1.15, 1.15);
      seat.rotation.z = angle;
      const p = Math.sin(phase);
      const sx = X + Math.sin(angle) * 2.45;
      const sy = TOP - Math.cos(angle) * 2.45;
      const way = Math.sign(p);
      push(
        [sx - way * 1.05, sy + 0.55, 0.45],
        [sx - way * (1.05 - 0.25 - Math.abs(p) * 0.45), sy + 0.55, 0.45],
        Math.abs(p) > 0.25,
      );
      curve(answer, b.toFixed(3));
      dot(v.f, answer(v.f));
      tag(`Swing: ${num(Math.min(100, answer(v.f) * 100), 0)} %`);
    };
  },
};

export default function PushTheSwing() {
  return <Stage lab={lab} />;
}
