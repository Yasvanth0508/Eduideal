"use client";

import React from "react";
import { flow, INK, num, Stage, vector, type Lab } from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "The Jumping Wire",
  badge: "F = i B L sinθ",
  view: { position: [2.2, 3.7, 8.2], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: -10,
      max: 10,
      step: 1,
      initial: 0,
    },
    {
      id: "a",
      label: "Angle θ between wire and field",
      unit: "°",
      min: 0,
      max: 90,
      step: 5,
      initial: 90,
    },
    {
      id: "b",
      label: "Magnetic field",
      unit: "T",
      min: 0.1,
      max: 1,
      step: 0.1,
      initial: 0.5,
    },
  ],
  readouts: (v) => {
    const f = Math.abs(v.i) * v.b * 0.2 * Math.sin((v.a * Math.PI) / 180);
    return [
      ["Length in the field", "0.2 m"],
      ["Force", `${num(f, 2)} N`],
      ["Direction", f < 0.005 ? "none" : v.i > 0 ? "up" : "down"],
    ];
  },
  modes: [
    {
      id: "wire",
      label: "Wire between the poles",
      steps: [
        {
          title: "No current",
          text: "The copper rod lies between the poles of a strong magnet. Nothing happens, because its electrons do not drift.",
          set: { i: 0, a: 90, b: 0.5 },
        },
        {
          title: "Switch on",
          text: "The field pushes every drifting electron sideways. The electrons push the rod, and it jumps up.",
          equation: "F = n A L × e v_d B = i B L",
          set: { i: 6 },
        },
        {
          title: "Reverse the current",
          text: "The force points down now.",
          set: { i: -6 },
        },
        {
          title: "Turn the rod",
          text: "Only the part of the rod across the field feels the force.",
          equation: "F = i B L sinθ",
          set: { i: 6, a: 35 },
        },
        {
          title: "Along the field",
          text: "Parallel to the field there is no force at all.",
          equation: "θ = 0, F = 0",
          set: { a: 0 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.magnetic, "Field"],
        [INK.current, "Current"],
        [INK.force, "Force on the rod"],
      ],
      takeaway:
        "Largest force at 90°, no force at 0°. Every electric motor uses this push.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 6.6, 4);
    // Horse-shoe magnet with its opening to the top.
    kit.box([1, 2.2, 2.2], kit.material(POLE.N), [-2.4, 1.95, 0]);
    kit.box([1, 2.2, 2.2], kit.material(POLE.S), [2.4, 1.95, 0]);
    kit.box([5.8, 0.55, 2.2], kit.material("#64748B"), [0, 0.56, 0]);
    kit.text("N", 1.1, "#ffffff", [-2.4, 2.2, 1.14]);
    kit.text("S", 1.1, "#ffffff", [2.4, 2.2, 1.14]);
    const lines = Array.from({ length: 6 }, () =>
      vector(kit, INK.magnetic, 0.026),
    );
    const bar = kit.group([0, 2.1, 0]);
    const body = kit.cylinder(0.1, 3.4, kit.metal(INK.copper), [0, 0, 0], bar);
    body.rotation.x = Math.PI / 2;
    const run = flow(
      kit,
      kit.path([
        [0, 0.02, 1.65],
        [0, 0.02, 0],
        [0, 0.02, -1.65],
      ]),
      11,
      () => kit.electron(bar),
    );
    const current = vector(kit, INK.current, 0.05, bar);
    const force = vector(kit, INK.force, 0.085);
    const tag = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: tag, tone: INK.force });
    let height = 0;
    let speed = 0;
    return ({ dt, v }) => {
      lines.forEach((draw, i) => {
        const y = 1.35 + (i % 3) * 0.6;
        const z = i < 3 ? -0.75 : 0.75;
        draw([-1.85, y, z], [1.85, y, z], v.b > (i % 3) * 0.25);
      });
      const angle = (v.a * Math.PI) / 180;
      // At 90° the rod points to the viewer, at 0° along the field.
      bar.rotation.y = Math.PI / 2 - angle;
      const f = v.i * v.b * Math.sin(angle);
      const goal = Math.max(-0.85, Math.min(1.35, f * 0.26));
      speed += ((goal - height) * 26 - speed * 5) * dt;
      height += speed * dt;
      bar.position.y = 2.05 + height;
      run(dt, v.i * 0.028);
      const way = Math.sign(v.i);
      current(
        [0.24, 0.1, -way * 0.55],
        [0.24, 0.1, way * 0.55],
        Math.abs(v.i) > 0.4,
      );
      const long = Math.sign(f) * Math.min(1.35, 0.3 + Math.abs(f) * 0.26);
      force(
        [0, bar.position.y + Math.sign(f) * 0.12, 0],
        [0, bar.position.y + long, 0],
        Math.abs(f) > 0.05,
      );
      tag.position.set(0.75, bar.position.y + long * 0.8, 0);
      word(Math.abs(f) > 0.05 ? `F = ${num(Math.abs(f) * 0.2, 2)} N` : "F = 0");
    };
  },
};

export default function WireInAField() {
  return <Stage lab={lab} />;
}
