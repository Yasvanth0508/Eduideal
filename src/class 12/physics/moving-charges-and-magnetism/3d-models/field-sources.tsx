"use client";

import React from "react";
import {
  charge,
  clamp,
  fieldLine,
  flow,
  INK,
  lineOfForce,
  num,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { barMagnet, fieldRing, poleField } from "../../shared/magnets";

const A = 0.85;
const field = poleField(A);

const lab: Lab = {
  title: "Three Sources of Magnetism",
  badge: "Magnet, current, moving charge",
  view: { position: [0.5, 3.6, 8.9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "a",
      label: "Place of the test pole",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 60,
      modes: ["magnet"],
    },
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 3,
      modes: ["wire"],
    },
    {
      id: "v",
      label: "Speed of the charge",
      unit: "×",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      modes: ["charge"],
    },
  ],
  modes: [
    {
      id: "magnet",
      label: "Bar magnet",
      steps: [
        {
          title: "Two poles, closed lines",
          text: "Field lines leave the north pole, bend round to the south pole and run back through the magnet.",
          set: { a: 60 },
        },
        {
          title: "Send a test pole round",
          text: "Move a small north pole round the magnet. The green arrow is the force on it, and it always points along the field line.",
          equation: "B = F / m",
          set: { a: 130 },
        },
        {
          title: "Strong near the poles",
          text: "The lines are crowded at the poles. There the arrow is longest.",
          set: { a: 10 },
        },
      ],
      legend: [
        ["#D9363E", "North pole"],
        ["#2F6FE0", "South pole"],
        [INK.magnetic, "Field line"],
        [INK.force, "Force on a north pole"],
      ],
      takeaway:
        "The field is the force on a unit north pole. It is a vector, measured in tesla.",
    },
    {
      id: "wire",
      label: "Current in a wire",
      steps: [
        {
          title: "Rings round a wire",
          text: "Around a wire with a current the field lines are circles.",
          set: { i: 3 },
        },
        {
          title: "Turn the current round",
          text: "All the circles turn the other way.",
          set: { i: -3 },
        },
        {
          title: "No current, no field",
          text: "Without a flow of charge the rings vanish.",
          set: { i: 0 },
        },
      ],
      legend: [
        [INK.magnetic, "Field line"],
        [INK.current, "Current"],
        [INK.electron, "Electron"],
      ],
      takeaway: "A current carrying wire is a magnet without poles.",
    },
    {
      id: "charge",
      label: "One moving charge",
      steps: [
        {
          title: "A charge at rest",
          text: "It has an electric field but no magnetic field.",
          set: { v: 0 },
        },
        {
          title: "Let it fly",
          text: "As soon as it moves, magnetic rings travel with it.",
          set: { v: 0.5 },
        },
        {
          title: "Faster",
          text: "A faster charge makes a stronger magnetic field. A current is nothing but many moving charges.",
          set: { v: 1 },
        },
      ],
      legend: [
        [INK.positive, "Positive charge"],
        [INK.magnetic, "Magnetic field line"],
      ],
      takeaway: "Every moving charge produces a magnetic field.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7.6, 2.6);
    if (mode === "magnet") {
      const stage = kit.group([0, 2.1, 0]);
      barMagnet(kit, [0, 0, 0], [2, 0.6, 0.6], stage);
      for (const degrees of [18, 42, 68, 98, 132]) {
        for (const side of [1, -1]) {
          const angle = (degrees * Math.PI) / 180;
          const line = fieldLine(
            field,
            [A + Math.cos(angle) * 0.24, side * Math.sin(angle) * 0.24],
            (x, y) =>
              Math.hypot(x + A, y) < 0.22 ||
              Math.abs(x) > 3.7 ||
              Math.abs(y) > 2,
          );
          lineOfForce(kit, line, INK.magnetic, {
            radius: 0.022,
            parent: stage,
          });
          if (line[line.length - 1][0] > 0)
            lineOfForce(
              kit,
              line
                .map(([x, y]): [number, number, number] => [-x, y, 0])
                .reverse(),
              INK.magnetic,
              { radius: 0.022, parent: stage },
            );
        }
      }
      const pole = kit.ion("N", "#D9363E", 0.2, stage);
      const push = vector(kit, INK.force, 0.055, stage);
      return ({ v }) => {
        const angle = (v.a * Math.PI) / 180;
        const x = Math.cos(angle) * 1.95;
        const y = Math.sin(angle) * 1.15;
        pole.position.set(x, y, 0.35);
        const [bx, by] = field(x, y);
        const size = Math.hypot(bx, by);
        const long = clamp(0.35 + size * 0.75, 0, 1.5);
        push(
          [x, y, 0.45],
          [x + (bx / size) * long, y + (by / size) * long, 0.45],
        );
      };
    }
    if (mode === "wire") {
      const rodLine = kit.cylinder(0.09, 4, kit.metal(INK.copper), [0, 2.1, 0]);
      rodLine.renderOrder = 1;
      const rings = [
        [0, 1.1],
        [0, 2.1],
        [0, 3.1],
        [1, 2.1],
        [2, 2.1],
      ].map(([i, y]) => ({
        i,
        ...fieldRing(kit, [0, y, 0], [0.75, 1.25, 1.85][i]),
      }));
      const run = flow(
        kit,
        kit.path([
          [0, 0.2, 0.02],
          [0, 2, 0.02],
          [0, 4, 0.02],
        ]),
        9,
      );
      const arrow = vector(kit, INK.current, 0.07);
      const tag = kit.label("", [0.95, 3.85, 0], { tone: INK.current });
      return ({ dt, v }) => {
        const way = Math.abs(v.i) < 0.25 ? 0 : Math.sign(v.i);
        rings.forEach(({ turn, group, i }) => {
          turn(way);
          group.visible = Math.abs(v.i) > 0.25 + i * 0.9;
        });
        run(dt, -v.i * 0.05);
        arrow(
          [0.35, way > 0 ? 2.8 : 3.8, 0],
          [0.35, way > 0 ? 3.8 : 2.8, 0],
          way !== 0,
        );
        tag(way ? `I = ${num(Math.abs(v.i), 1)} A` : "I = 0");
      };
    }
    const track = kit.cylinder(0.02, 7.4, kit.material("#CBD5E1"), [0, 2.1, 0]);
    track.rotation.z = Math.PI / 2;
    const body = kit.group([0, 2.1, 0]);
    const ball = charge(kit, 0.32, body);
    ball.set(1);
    const holder = kit.group([0, 0, 0], body);
    holder.rotation.z = -Math.PI / 2;
    const rings = [
      [0, 0.75],
      [0, 1.25],
      [0.55, 0.85],
      [-0.55, 0.85],
    ].map(([along, radius]) =>
      fieldRing(kit, [0, along, 0], radius, INK.magnetic, holder),
    );
    const speed = vector(kit, INK.velocity, 0.06, body);
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4 + 0.2;
      const spoke = vector(kit, "#F9A8D4", 0.018, body);
      spoke(
        [Math.cos(angle) * 0.4, Math.sin(angle) * 0.4, 0],
        [Math.cos(angle) * 0.95, Math.sin(angle) * 0.95, 0],
      );
    }
    let u = 0.35;
    return ({ dt, v }) => {
      u = wrap(u + dt * v.v * 0.22);
      body.position.x = (u - 0.5) * 5.6;
      rings.forEach(({ group }, i) => {
        const size = clamp(v.v * 1.6 - (i ? 0.25 : 0));
        group.visible = size > 0.05;
        group.scale.setScalar(Math.max(0.05, 0.6 + 0.4 * size));
      });
      speed([0.35, 0, 0.3], [0.35 + v.v * 1.3, 0, 0.3], v.v > 0.05);
    };
  },
};

export default function FieldSources() {
  return <Stage lab={lab} />;
}
