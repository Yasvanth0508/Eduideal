"use client";

import React from "react";
import {
  charge,
  INK,
  num,
  plot,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const rad = (a: number) => (a * Math.PI) / 180;
const lab: Lab = {
  title: "Dipole in a Field: Turn and Settle",
  badge: "U = −pE cosθ",
  view: { position: [0.3, 3, 9.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "Angle θ between p and E",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 60,
    },
    {
      id: "e",
      label: "Field strength",
      unit: "×",
      min: 0.3,
      max: 1,
      step: 0.1,
      initial: 0.8,
    },
    {
      id: "free",
      label: "Hold or let go",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Free to swing" : "Held"),
      modes: ["energy"],
    },
  ],
  readouts: (v) => [
    ["Torque pE sinθ", `${num(v.e * Math.sin(rad(v.a)), 2)} pE₀`],
    ["Energy −pE cosθ", `${num(-v.e * Math.cos(rad(v.a)), 2)} pE₀`],
    [
      "State",
      v.a < 3 ? "stable" : v.a > 177 ? "unstable" : "turning towards E",
    ],
  ],
  modes: [
    {
      id: "torque",
      label: "Torque",
      steps: [
        {
          title: "Two opposite forces",
          text: "The field pushes +q along E and −q against E. The forces are equal, so the dipole does not move away. It turns.",
          equation: "F = qE",
          set: { a: 60, e: 0.8 },
        },
        {
          title: "The lever arm",
          text: "The gold line is the distance between the two force lines, 2a sinθ. Torque is force times this distance.",
          equation: "τ = qE × 2a sinθ = pE sinθ",
        },
        {
          title: "Largest at 90°",
          text: "Now the lever arm is as long as the dipole itself.",
          set: { a: 90 },
        },
        {
          title: "No torque at 0°",
          text: "The forces pull along the same line. The dipole points along the field and rests.",
          set: { a: 0 },
        },
      ],
      legend: [
        [INK.field, "Electric field"],
        [INK.force, "Force"],
        [INK.gold, "Lever arm"],
        [INK.voltage, "Dipole moment"],
      ],
      takeaway: "In a uniform field a dipole feels a torque but no net force.",
    },
    {
      id: "energy",
      label: "Energy",
      steps: [
        {
          title: "Work is stored",
          text: "Turn the dipole away from the field. Your work is stored as potential energy, and the ball climbs the curve.",
          equation: "U = −pE cosθ",
          set: { a: 60, free: 0 },
        },
        {
          title: "Zero at 90°",
          text: "We choose the energy to be zero when the dipole is perpendicular to the field.",
          set: { a: 90 },
        },
        {
          title: "Balanced on the hilltop",
          text: "At 180° the energy is highest. The torque is zero, but the smallest push makes the dipole turn over. This is unstable.",
          set: { a: 180 },
        },
        {
          title: "Let it go",
          text: "From 150° it swings through the valley at 0°, the stable position, again and again.",
          set: { a: 150, free: 1 },
        },
      ],
      legend: [
        [INK.voltage, "Energy curve"],
        [INK.gold, "Present state"],
        [INK.field, "Electric field"],
      ],
      takeaway:
        "0° is the bottom of the valley: stable. 180° is the top of the hill: unstable.",
    },
  ],
  build(kit, mode) {
    const C: V3 = [-2, 2.15, 0];
    kit.shadow(-2, 0, 4.6, 2.2);
    for (const [x, color] of [
      [-4.05, INK.positive],
      [0.05, INK.negative],
    ] as const)
      kit.box([0.12, 3.1, 0.9], kit.material(color, { opacity: 0.6 }), [
        x,
        C[1],
        0,
      ]);
    const fields = Array.from({ length: 6 }, () =>
      vector(kit, INK.field, 0.026),
    );
    const plus = charge(kit, 0.25);
    const minus = charge(kit, 0.25);
    minus.set(-1);
    const bar = rod(kit, INK.steel, 0.06);
    const moment = vector(kit, INK.voltage, 0.05);
    const push = vector(kit, INK.force, 0.055);
    const pull = vector(kit, INK.force, 0.055);
    const lever = rod(kit, INK.gold, 0.045);
    const guide = rod(kit, "#FCD34D", 0.018);
    const graph = plot(
      kit,
      [0.95, 0.75, 0],
      2.95,
      2.8,
      ["Angle θ (°)", mode === "torque" ? "Torque" : "Energy U"],
      [0, 180],
      mode === "torque" ? [0, 1.1] : [-1.1, 1.1],
    );
    const value = (a: number, e: number) =>
      mode === "torque" ? e * Math.sin(rad(a)) : -e * Math.cos(rad(a));
    const trace = graph.curve(
      mode === "torque" ? INK.force : INK.voltage,
      0.05,
    );
    const dot = graph.dot(INK.gold, 0.16);
    if (mode === "energy") {
      kit.label("Stable", [0.45, 0.22, 0.2], {
        parent: graph.group,
        tone: "#16A34A",
      });
      kit.label("Unstable", [2.6, 3.02, 0.2], {
        parent: graph.group,
        tone: INK.current,
      });
    }
    let swing = 0;
    let speed = 0;
    let wasFree = false;
    return ({ dt, v }) => {
      const free = mode === "energy" && v.free > 0.5;
      if (free && !wasFree) {
        swing = Math.min(172, v.a);
        speed = 0;
      }
      wasFree = free;
      if (free) {
        for (let k = 0; k < 4; k++) {
          speed -= 330 * v.e * Math.sin(rad(swing)) * (dt / 4);
          speed *= 1 - 0.12 * (dt / 4);
          swing += speed * (dt / 4);
        }
      } else swing = v.a;
      const a = rad(swing);
      const L = 0.92;
      const tip: V3 = [C[0] + Math.cos(a) * L, C[1] + Math.sin(a) * L, 0.1];
      const tail: V3 = [C[0] - Math.cos(a) * L, C[1] - Math.sin(a) * L, 0.1];
      plus.group.position.set(...tip);
      minus.group.position.set(...tail);
      bar(tail, tip);
      moment(
        [C[0] - Math.cos(a) * 0.42, C[1] - Math.sin(a) * 0.42, 0.3],
        [C[0] + Math.cos(a) * 0.42, C[1] + Math.sin(a) * 0.42, 0.3],
      );
      const f = v.e * 0.95;
      push([tip[0], tip[1], 0.35], [tip[0] + f, tip[1], 0.35]);
      pull([tail[0], tail[1], 0.35], [tail[0] - f, tail[1], 0.35]);
      const showArm = mode === "torque" && Math.abs(Math.sin(a)) > 0.06;
      lever([tip[0], tail[1], 0.12], [tip[0], tip[1], 0.12], showArm);
      guide(tail, [tip[0], tail[1], 0.12], showArm);
      fields.forEach((draw, i) => {
        const y = 0.95 + Math.floor(i / 2) * 1.2;
        const size = 0.8 + v.e * 0.95;
        draw(
          [C[0] - size, y, i % 2 ? -0.75 : -0.55],
          [C[0] + size, y, i % 2 ? -0.75 : -0.55],
        );
      });
      trace((x) => value(x, v.e), v.e.toFixed(2));
      dot(
        Math.min(180, Math.abs(swing)),
        value(swing, v.e) * (mode === "torque" ? Math.sign(swing || 1) : 1),
      );
    };
  },
};

export default function DipoleInAField() {
  return <Stage lab={lab} />;
}
