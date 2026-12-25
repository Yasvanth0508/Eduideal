"use client";

import React from "react";
import * as THREE from "three";
import {
  charge,
  column,
  INK,
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { flemingHand } from "../../shared/magnets";

const sign = (value: number) => (value > 0.5 ? 1 : -1);
const lab: Lab = {
  title: "The Sideways Force",
  badge: "F = q (v × B)",
  view: { position: [2.6, 4, 8.2], target: [0, 2, 0] },
  controls: [
    {
      id: "a",
      label: "Angle θ between v and B",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 90,
      modes: ["force"],
    },
    {
      id: "s",
      label: "Speed",
      unit: "×",
      min: 0.3,
      max: 1,
      step: 0.1,
      initial: 0.8,
      modes: ["force"],
    },
    {
      id: "q",
      label: "Charge",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "Positive" : "Negative"),
      modes: ["force"],
    },
  ],
  readouts: (v, mode) =>
    mode === "force"
      ? [
          ["sin θ", num(Math.sin((v.a * Math.PI) / 180), 2)],
          [
            "Force q v B sinθ",
            `${num(v.s * Math.sin((v.a * Math.PI) / 180) * 100, 0)} % of the largest`,
          ],
          ["Work done by the force", "always 0"],
        ]
      : [
          ["Forefinger", "field B"],
          ["Middle finger", "current I"],
          ["Thumb", "force F"],
        ],
  modes: [
    {
      id: "force",
      label: "Moving charge",
      steps: [
        {
          title: "Move across the field",
          text: "The blue field points right and the charge flies towards you. The force is neither along v nor along B. It points up, at right angles to both.",
          equation: "F = q v B",
          set: { a: 90, s: 0.8, q: 1 },
        },
        {
          title: "Slant the path",
          text: "Only the part of v across the field counts. The pink area v × B becomes smaller, and so does the force.",
          equation: "F = q v B sinθ",
          set: { a: 30 },
        },
        {
          title: "Along the field: no force",
          text: "At θ = 0° or 180° the charge does not feel the field at all.",
          set: { a: 0 },
        },
        {
          title: "Negative charge",
          text: "The force turns to the opposite side.",
          set: { a: 90, q: 0 },
        },
      ],
      legend: [
        [INK.magnetic, "Magnetic field B"],
        [INK.velocity, "Velocity v"],
        [INK.force, "Force F"],
        ["#F472B6", "Area of v and B"],
      ],
      takeaway:
        "The magnetic force turns a charge but never speeds it up, because it is always perpendicular to the motion.",
    },
    {
      id: "hand",
      label: "Fleming's left hand",
      steps: [
        {
          title: "Three fingers, three directions",
          text: "Stretch the thumb, the forefinger and the middle finger of your left hand so that they stand at right angles to each other.",
        },
        {
          title: "Forefinger: field",
          text: "Point the forefinger along the magnetic field.",
        },
        {
          title: "Middle finger: current",
          text: "Point the middle finger along the current. For an electron this is opposite to its velocity.",
        },
        {
          title: "Thumb: force",
          text: "The thumb shows the force on the conductor or on the charge.",
        },
      ],
      legend: [
        [INK.magnetic, "Field: forefinger"],
        [INK.current, "Current: middle finger"],
        [INK.force, "Force: thumb"],
      ],
      takeaway:
        "Father, Mother, Child: Force, Magnetic field, Current for thumb, forefinger, middle finger.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 4);
    if (mode === "hand") {
      flemingHand(kit, [-0.4, 1.8, -0.2], 1.35);
      const O: V3 = [-0.4, 1.8, -0.2];
      const field = vector(kit, INK.magnetic, 0.075);
      const current = vector(kit, INK.current, 0.075);
      const force = vector(kit, INK.force, 0.075);
      kit.label("Magnetic field", [2.4, 2.25, -0.2], { tone: INK.magnetic });
      kit.label("Current", [0.45, 1.1, 2.9], {
        tone: INK.current,
        steps: [0, 2, 3],
      });
      kit.label("Force", [0.15, 4, -0.2], { tone: INK.force, steps: [0, 3] });
      // The steps add one direction after the other. The new arrow pulses.
      return ({ t, step }) => {
        const beat = (k: number) =>
          step === k ? Math.abs(Math.sin(t * 2.5)) * 0.3 : 0;
        field([O[0] + 2, O[1], O[2]], [O[0] + 3.4 + beat(1), O[1], O[2]]);
        current(
          [O[0], O[1] - 0.36, O[2] + 1.95],
          [O[0], O[1] - 0.36, O[2] + 3.2 + beat(2)],
          step !== 1,
        );
        force(
          [O[0] - 0.25, O[1] + 1.75, O[2]],
          [O[0] - 0.25, O[1] + 2.45 + beat(3), O[2]],
          step === 0 || step === 3,
        );
      };
    }
    const O: V3 = [-0.6, 1.9, 0];
    kit.box([5.2, 0.03, 4.4], kit.material("#DBEAFE", { opacity: 0.4 }), [
      O[0] + 0.4,
      O[1] - 0.2,
      0.3,
    ]).userData.lift = -6;
    for (const z of [-1.5, -0.6, 1.3, 2.1])
      vector(
        kit,
        "#93C5FD",
        0.024,
      )([O[0] - 2, O[1] - 0.15, z], [O[0] + 2.7, O[1] - 0.15, z]);
    const field = vector(kit, INK.magnetic, 0.07);
    const speed = vector(kit, INK.velocity, 0.07);
    const force = vector(kit, INK.force, 0.085);
    const ball = charge(kit, 0.27);
    ball.group.position.set(...O);
    const sheet = kit.mesh(
      new THREE.BufferGeometry(),
      kit.material("#F472B6", { opacity: 0.35, side: THREE.DoubleSide }),
    );
    const names = [
      ["B", INK.magnetic],
      ["v", INK.velocity],
      ["F", INK.force],
    ].map(([text, tone]) => {
      const group = kit.group();
      kit.label(text, [0, 0, 0], { parent: group, tone });
      return group;
    });
    const gauge = column(kit, [3.3, 0.6, 0], 2.6, INK.force, 0.24);
    kit.label("Size of F", [3.3, 3.6, 0], { tone: INK.force });
    let drawn = "";
    return ({ v }) => {
      const angle = (v.a * Math.PI) / 180;
      const long = 1.1 + v.s * 1.1;
      const tip: V3 = [
        O[0] + Math.cos(angle) * long,
        O[1],
        Math.sin(angle) * long,
      ];
      const end: V3 = [O[0] + 2.1, O[1], 0];
      field(O, end);
      speed(O, tip);
      const f = v.s * Math.sin(angle) * 2;
      const way = sign(v.q);
      force(O, [O[0], O[1] + way * f, 0], Math.abs(f) > 0.05);
      ball.set(way);
      names[0].position.set(end[0] + 0.25, end[1] + 0.1, 0);
      names[1].position.set(tip[0], tip[1] + 0.22, tip[2] + 0.15);
      names[2].position.set(O[0] + 0.3, O[1] + way * f, 0);
      names[2].visible = Math.abs(f) > 0.05;
      const key = `${v.a.toFixed(0)}|${v.s.toFixed(2)}`;
      if (key !== drawn) {
        drawn = key;
        const shape = new THREE.BufferGeometry();
        const far = [tip[0] + 2.1, O[1], tip[2]];
        shape.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(
            [...O, ...end, ...far, ...O, ...far, ...tip],
            3,
          ),
        );
        shape.setAttribute(
          "normal",
          new THREE.Float32BufferAttribute(
            Array.from({ length: 6 }, () => [0, 1, 0]).flat(),
            3,
          ),
        );
        shape.setAttribute(
          "uv",
          new THREE.Float32BufferAttribute(new Array(12).fill(0), 2),
        );
        sheet.geometry.dispose();
        sheet.geometry = shape;
      }
      gauge(v.s * Math.sin(angle));
    };
  },
};

export default function ForceOnACharge() {
  return <Stage lab={lab} />;
}
