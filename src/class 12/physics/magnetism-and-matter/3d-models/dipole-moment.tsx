"use client";

import React from "react";
import * as THREE from "three";
import {
  Circle,
  flow,
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "The Arrow of a Magnet",
  badge: "M = m × 2l = I A",
  view: { position: [1, 3.6, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "m",
      label: "Pole strength m",
      unit: "A m",
      min: 2,
      max: 12,
      step: 1,
      initial: 8,
      modes: ["bar"],
    },
    {
      id: "l",
      label: "Length of the bar",
      unit: "cm",
      min: 4,
      max: 14,
      step: 1,
      initial: 12,
      modes: ["bar"],
    },
    {
      id: "i",
      label: "Current in the loop",
      unit: "A",
      min: -10,
      max: 10,
      step: 1,
      initial: 5,
      modes: ["loop"],
    },
    {
      id: "a",
      label: "Area of the loop",
      unit: "cm²",
      min: 20,
      max: 120,
      step: 10,
      initial: 80,
      modes: ["loop"],
    },
  ],
  readouts: (v, mode) =>
    mode === "bar"
      ? [
          [
            "Magnetic length 2l ≈ 5/6 of the bar",
            `${num((v.l * 5) / 6, 1)} cm`,
          ],
          ["Dipole moment M = m × 2l", `${num((v.m * v.l * 5) / 600, 2)} A m²`],
        ]
      : [
          [
            "Dipole moment M = I A",
            `${num(Math.abs(v.i * v.a) / 10000, 3)} A m²`,
          ],
          [
            "Upper face acts like",
            v.i > 0 ? "a north pole" : v.i < 0 ? "a south pole" : "no pole",
          ],
        ],
  modes: [
    {
      id: "bar",
      label: "Bar magnet",
      steps: [
        {
          title: "Two equal poles",
          text: "A bar magnet is a magnetic dipole: a north pole +m and a south pole −m at a small distance.",
          set: { m: 8, l: 12 },
        },
        {
          title: "Magnetic length",
          text: "The poles lie a little inside the ends. The distance between them is about 5/6 of the length of the bar.",
          equation: "2l ≈ (5/6) × length",
        },
        {
          title: "Multiply",
          text: "Pole strength times magnetic length is the dipole moment. Its arrow points from S to N.",
          equation: "M = m × 2l",
        },
        {
          title: "Short but strong",
          text: "A shorter magnet needs stronger poles for the same moment.",
          set: { m: 12, l: 8 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.voltage, "Dipole moment M"],
      ],
      takeaway:
        "The dipole moment is a vector from the south pole to the north pole. Unit: A m².",
    },
    {
      id: "loop",
      label: "Current loop",
      steps: [
        {
          title: "A loop is a magnet",
          text: "A current loop has the same kind of field as a thin magnet. Its moment stands at right angles to the loop.",
          equation: "M = I A",
          set: { i: 5, a: 80 },
        },
        {
          title: "Larger loop, larger moment",
          text: "The moment grows with the area and with the current.",
          set: { i: 8, a: 120 },
        },
        {
          title: "Reverse the current",
          text: "The arrow turns over, and so do the two faces.",
          set: { i: -5, a: 80 },
        },
      ],
      legend: [
        [INK.current, "Current"],
        [INK.voltage, "Dipole moment M"],
        [POLE.N, "North face"],
        [POLE.S, "South face"],
      ],
      takeaway:
        "Curl the right hand along the current. The thumb shows M and the north face.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7.6, 3.4);
    if (mode === "loop") {
      const stage = kit.group([0, 1.75, 0]);
      const ring = kit.mesh(
        new THREE.TorusGeometry(1, 0.06, 9, 60),
        kit.metal(INK.copper),
        [0, 0, 0],
        stage,
      );
      ring.rotation.x = Math.PI / 2;
      const path = new Circle(1);
      const run = flow(
        kit,
        path,
        14,
        () => kit.ion("+", INK.current, 0.12, stage),
        0.001,
      );
      const faces = [0.05, -0.05].map((y) => {
        const paint = kit.material(POLE.N, {
          opacity: 0.55,
          side: THREE.DoubleSide,
        });
        kit.cylinder(1, 0.06, paint, [0, y, 0], stage);
        return paint;
      });
      const discs = stage.children.slice(-2);
      const names = [0.75, -0.65].map((y) =>
        kit.label("", [1.2, y, 0.4], { parent: stage }),
      );
      const arrow = vector(kit, INK.voltage, 0.1, stage);
      return ({ dt, v }) => {
        const r = Math.sqrt(v.a / 80) * 1.35;
        ring.scale.set(r, r, 1);
        discs.forEach((disc) => disc.scale.set(r, 1, r));
        path.radius = r;
        run(dt, v.i * 0.014, Math.abs(v.i) > 0.3);
        const up = v.i > 0;
        faces[0].color.set(up ? POLE.N : POLE.S);
        faces[1].color.set(up ? POLE.S : POLE.N);
        names[0](up ? "North face" : "South face");
        names[1](up ? "South face" : "North face");
        const size = Math.abs(v.i * v.a) / 1200;
        const reach = 0.35 + size * 1.7;
        arrow(
          [0, up ? 0.08 : -0.08, 0],
          [0, up ? reach : -reach, 0],
          Math.abs(v.i) > 0.3,
        );
      };
    }
    const bar = kit.group([0, 2.05, 0]);
    const halves = [POLE.N, POLE.S].map((color, k) => ({
      side: k ? -1 : 1,
      mesh: kit.box(
        [1, 1, 1],
        kit.material(color, { opacity: 0.55 }),
        [0, 0, 0],
        bar,
      ),
    }));
    const poles = [
      kit.ion("+m", POLE.N, 0.3, bar),
      kit.ion("−m", POLE.S, 0.3, bar),
    ];
    const arrow = vector(kit, INK.voltage, 0.09);
    const measure = [
      rod(kit, INK.gold, 0.02),
      rod(kit, INK.gold, 0.02),
      rod(kit, INK.gold, 0.02),
    ];
    const whole = rod(kit, "#94A3B8", 0.02);
    const tag = kit.label("", [0, 0.72, 0.7], { tone: INK.gold });
    const wholeTag = kit.label("", [0, 0.18, 0.7]);
    const moment = kit.label("", [0, 4, 0], { tone: INK.voltage });
    return ({ v, step }) => {
      const long = v.l * 0.42;
      const thick = 0.45 + v.m * 0.045;
      halves.forEach(({ side, mesh }) => {
        mesh.scale.set(long / 2, thick, 0.75);
        mesh.position.x = (side * long) / 4;
      });
      const reach = (long * 5) / 12;
      poles[0].position.set(reach, 0, 0.42);
      poles[1].position.set(-reach, 0, 0.42);
      poles.forEach((ball) => ball.scale.setScalar(0.6 + v.m * 0.045));
      measure[0]([-reach, 1, 0.5], [reach, 1, 0.5], step > 0);
      measure[1]([-reach, 0.9, 0.5], [-reach, 1.5, 0.5], step > 0);
      measure[2]([reach, 0.9, 0.5], [reach, 1.5, 0.5], step > 0);
      whole([-long / 2, 0.45, 0.5], [long / 2, 0.45, 0.5], step > 0);
      tag(step > 0 ? `2l = ${num((v.l * 5) / 6, 1)} cm` : "");
      wholeTag(step > 0 ? `bar: ${num(v.l, 0)} cm` : "");
      const M = (v.m * v.l * 5) / 600;
      const size = 0.4 + M * 1.9;
      arrow([-size / 2, 3.45, 0], [size / 2, 3.45, 0], step > 1);
      moment(step > 1 ? `M = ${num(M, 2)} A m²` : "");
    };
  },
};

export default function DipoleMoment() {
  return <Stage lab={lab} />;
}
