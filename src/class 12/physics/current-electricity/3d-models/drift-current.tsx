"use client";

import React from "react";
import * as THREE from "three";
import {
  cell,
  clamp,
  flow,
  INK,
  num,
  scientific,
  spread,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";

const N = 8.5e28;
const E = 1.6e-19;
const speedOf = (v: Record<string, number>) => v.mu * 1e-3 * v.e;
const currentOf = (v: Record<string, number>) =>
  E * N * v.n * v.a * 1e-6 * speedOf(v);

const lab: Lab = {
  title: "Slow Electrons, Large Current",
  badge: "I = enAV_d",
  view: { position: [0.7, 3.2, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "e",
      label: "Electric field E",
      unit: "V/m",
      min: 0.01,
      max: 0.05,
      step: 0.005,
      initial: 0.02,
      modes: ["block"],
    },
    {
      id: "mu",
      label: "Mobility μ",
      unit: "× 10⁻³ m²/V s",
      min: 1,
      max: 6,
      step: 0.2,
      initial: 4.4,
      modes: ["block"],
    },
    {
      id: "a",
      label: "Area A",
      unit: "mm²",
      min: 0.4,
      max: 2,
      step: 0.1,
      initial: 1,
      modes: ["block"],
    },
    {
      id: "n",
      label: "Free electrons n",
      unit: "× 8.5 × 10²⁸ per m³",
      min: 0.3,
      max: 1,
      step: 0.1,
      initial: 1,
      modes: ["block"],
    },
    {
      id: "on",
      label: "Switch",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "On" : "Off"),
      modes: ["race"],
    },
  ],
  readouts: (v, mode) =>
    mode === "block"
      ? [
          ["Drift velocity V_d = μE", `${scientific(speedOf(v))} m/s`],
          ["Current I = enAV_d", `${num(currentOf(v))} A`],
        ]
      : [
          ["Electric field spreads at", "3 × 10⁸ m/s"],
          ["Thermal speed", "about 10⁵ m/s"],
          ["Drift speed", "about 10⁻⁴ to 10⁻³ m/s"],
        ],
  modes: [
    {
      id: "block",
      label: "The moving block",
      steps: [
        {
          title: "Mark a block of electrons",
          text: "All free electrons drift together. The blue block has length V_d × t, so its last electron just reaches the gold gate after a time t.",
          set: { e: 0.02, mu: 4.4, a: 1, n: 1 },
        },
        {
          title: "Count the charge in the block",
          text: "Its volume is A × V_d t. It holds n electrons in each cubic metre, and each carries e.",
          equation: "Q = e n A V_d t",
        },
        {
          title: "Divide by the time",
          text: "The time cancels and the current remains.",
          equation: "I = enAV_d",
        },
        {
          title: "A stronger field",
          text: "Drift velocity is mobility times field. A stronger field makes the block longer, so more charge passes in the same time.",
          equation: "V_d = μE, so I = enAμE",
          set: { e: 0.05 },
        },
        {
          title: "A thicker wire",
          text: "Twice the area holds twice as many electrons in the block. The drift velocity does not change, but the current doubles.",
          set: { e: 0.02, a: 2 },
        },
      ],
      legend: [
        [INK.electron, "Free electron"],
        [INK.negative, "Block that crosses in time t"],
        [INK.gold, "Gate"],
      ],
      takeaway:
        "The current is large although the drift is slow, because one cubic metre of copper has about 8.5 × 10²⁸ free electrons.",
    },
    {
      id: "race",
      label: "Why the bulb lights at once",
      steps: [
        {
          title: "Switch open",
          text: "The wire is already full of electrons, like a pipe full of water. They have no common direction.",
          set: { on: 0 },
        },
        {
          title: "Switch closed",
          text: "The electric field runs round the wire at nearly the speed of light. Every electron starts to drift almost at the same moment, so the bulb lights at once.",
          set: { on: 1 },
        },
        {
          title: "Three very different speeds",
          text: "Compare the columns. Each mark is a power of ten. The field is fastest, thermal motion comes next and the drift is slower than a snail.",
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.field, "Electric field"],
        [INK.heat, "Thermal speed"],
        [INK.velocity, "Drift speed"],
      ],
      takeaway:
        "The bulb does not wait for electrons from the battery. The field tells all electrons in the wire to move together.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 2.4);
    if (mode === "race") {
      const wire = kit.wire([
        [-2.75, 0.8, 0],
        [-3.7, 0.8, 0],
        [-3.7, 3.4, 0],
        [-1.3, 3.4, 0],
        [1, 3.4, 0],
        [1, 0.8, 0],
        [-1.6, 0.8, 0],
      ]);
      cell(kit, [-2.2, 0.8, 0], { flip: true });
      const bulb = kit.bulb([-1.35, 3.45, 0]);
      const lever = kit.box(
        [0.9, 0.09, 0.16],
        kit.metal(INK.gold),
        [0, 0, 0],
        kit.group([-0.45, 0.8, 0.12]),
      );
      const hinge = lever.parent!;
      lever.position.x = 0.45;
      for (const x of [-0.45, 0.45])
        kit.ion("", INK.gold, 0.12).position.set(x, 0.8, 0.05);
      const run = flow(kit, wire, 26);
      const pulse = kit.ion("", INK.field, 0.24);
      const state = kit.label("", [-1.35, 2.1, 0.2], { tone: INK.gold });
      kit.label("Bulb", [-1.35, 4.35, 0]);
      const columns = [
        ["Field", "10⁸ m/s", 8, INK.field],
        ["Thermal", "10⁵ m/s", 5, INK.heat],
        ["Drift", "10⁻³ m/s", -3, INK.velocity],
      ] as const;
      columns.forEach(([name, value, power, color], i) => {
        const height = ((power + 4) / 12) * 2.6;
        const x = 1.9 + i * 0.85;
        kit.cylinder(0.24, height, kit.material(color), [
          x,
          0.35 + height / 2,
          0,
        ]);
        kit.text(name, 0.86, INK.dark, [x, 0.12, 0.45]);
        kit.text(value, 0.86, color, [x, 0.62 + height, 0.1]);
      });
      let since = 0;
      let last = 0;
      return ({ dt, v }) => {
        const on = v.on > 0.5;
        since = on ? since + dt : 0;
        last = on ? Math.min(1, last + dt * 6) : 0;
        run(dt, last * 0.018);
        hinge.rotation.z = on ? 0 : 0.6;
        const trip = since / 0.9;
        pulse.visible = on && trip < 1;
        if (pulse.visible) wire.getPointAt(1 - clamp(trip), pulse.position);
        bulb.set(clamp((since - 0.35) * 4));
        state(on ? "Closed: all electrons drift together" : "Open: no drift");
      };
    }
    const skin = kit.material("#E7B48F", { opacity: 0.28 });
    const tube = kit.cylinder(1, 7.4, skin, [0, 2.3, 0]);
    tube.rotation.z = Math.PI / 2;
    const block = kit.cylinder(
      1,
      1,
      kit.material(INK.negative, { opacity: 0.34 }),
      [0, 2.3, 0],
    );
    block.rotation.z = Math.PI / 2;
    const GATE = 0.6;
    const gate = kit.mesh(
      new THREE.TorusGeometry(1, 0.07, 10, 40),
      kit.metal(INK.gold),
      [GATE, 2.3, 0],
    );
    gate.rotation.y = Math.PI / 2;
    const balls = Array.from({ length: 54 }, () => kit.electron());
    const size = vector(kit, INK.velocity, 0.045);
    const sizeTag = kit.group();
    kit.label("Drift in time t", [0, 0, 0], {
      parent: sizeTag,
      tone: INK.velocity,
    });
    kit.label("Gate", [GATE, 0.75, 0.4], { tone: INK.gold });
    const meter = kit.meter([-2.6, 0.72, 1]);
    const clock = kit.meter([2.9, 0.72, 1]);
    let phase = 0;
    let time = 0;
    return ({ dt, v }) => {
      const length = speedOf(v) * 1e4;
      const radius = 0.72 * Math.sqrt(v.a);
      tube.scale.set(radius, 1, radius);
      gate.scale.set(radius * 1.12, radius * 1.12, 1);
      time += dt / 4;
      if (time > 1.3) time = 0;
      const gone = Math.min(1, time);
      const right = GATE + length * gone;
      block.scale.set(radius * 0.99, length, radius * 0.99);
      block.position.x = right - length / 2;
      if (time > 0 && time < 1) phase += (dt * length) / 4 / 7.2;
      const count = Math.round(54 * v.n);
      balls.forEach((ball, i) => {
        ball.visible = i < count;
        const angle = spread(i, 1) * Math.PI * 2;
        const reach = Math.sqrt(spread(i, 2)) * radius * 0.86;
        ball.position.set(
          (wrap(phase + spread(i, 0)) - 0.5) * 7.2,
          2.3 + Math.cos(angle) * reach,
          Math.sin(angle) * reach,
        );
      });
      const y = 2.45 + radius * 1.12;
      size([right - length, y, 0], [right, y, 0]);
      sizeTag.position.set(right - length / 2, y + 0.32, 0);
      meter.set(`${currentOf(v).toFixed(2)} A`);
      clock.set(`${gone.toFixed(2)} t`);
    };
  },
};

export default function DriftCurrent() {
  return <Stage lab={lab} />;
}
