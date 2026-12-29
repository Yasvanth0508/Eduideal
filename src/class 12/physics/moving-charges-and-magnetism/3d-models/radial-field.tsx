"use client";

import React from "react";
import * as THREE from "three";
import { column, INK, num, Stage, vector, type Lab } from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "Why the Poles Are Curved",
  badge: "Radial field: θ is always 90°",
  view: { position: [0.3, 3, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "a",
      label: "Coil has turned by",
      unit: "°",
      min: 0,
      max: 80,
      step: 5,
      initial: 0,
    },
  ],
  readouts: ({ a }, mode) => [
    [
      "Angle between m and B",
      mode === "radial" ? "90° in every position" : `${num(90 - a, 0)}°`,
    ],
    [
      "Torque",
      mode === "radial"
        ? "100 % of NIAB"
        : `${num(Math.cos((a * Math.PI) / 180) * 100, 0)} % of NIAB`,
    ],
  ],
  modes: [
    {
      id: "flat",
      label: "Flat poles",
      steps: [
        {
          title: "A uniform field",
          text: "Between flat poles the field lines are parallel. At the start the plane of the coil lies along the field and the torque is largest.",
          set: { a: 0 },
        },
        {
          title: "The torque fades",
          text: "When the coil turns, the forces keep their direction but their lever arm shrinks. The same current gives less and less torque.",
          equation: "τ = NIAB sinθ",
          set: { a: 60 },
        },
      ],
      legend: [
        [INK.magnetic, "Field line"],
        [INK.copper, "Coil, seen from the end"],
        [INK.force, "Force"],
      ],
      takeaway:
        "With flat poles the scale of a galvanometer would be crowded and uneven.",
    },
    {
      id: "radial",
      label: "Curved poles and iron core",
      steps: [
        {
          title: "Lines like spokes",
          text: "Curved poles and a soft iron cylinder make the lines run along the radii. The plane of the coil always lies along them.",
          set: { a: 0 },
        },
        {
          title: "The torque stays",
          text: "Turn the coil. The forces turn with it and always act at right angles to the coil.",
          equation: "τ = NIAB at every angle",
          set: { a: 60 },
        },
      ],
      legend: [
        [INK.magnetic, "Field line"],
        ["#94A3B8", "Soft iron core"],
        [INK.copper, "Coil, seen from the end"],
        [INK.force, "Force"],
      ],
      takeaway:
        "In a radial field the torque depends only on the current, so the scale is uniform.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-0.5, 0, 6.6, 2.4);
    const radial = mode === "radial";
    const X = -0.6;
    const Y = 2.1;
    const stage = kit.group([X, Y, 0]);
    const pole = (side: number, color: string, name: string) => {
      const shape = new THREE.Shape();
      const R = 1.5;
      if (radial) {
        shape.moveTo(side * 2.75, -1.45);
        const count = 14;
        for (let k = 0; k <= count; k++) {
          const angle = -1.05 + (2.1 * k) / count;
          shape.lineTo(side * Math.cos(angle) * R, Math.sin(angle) * R);
        }
        shape.lineTo(side * 2.75, 1.45);
      } else {
        shape.moveTo(side * 2.75, -1.45);
        shape.lineTo(side * R, -1.45);
        shape.lineTo(side * R, 1.45);
        shape.lineTo(side * 2.75, 1.45);
      }
      shape.closePath();
      const block = kit.mesh(
        new THREE.ExtrudeGeometry(shape, { depth: 0.6, bevelEnabled: false }),
        kit.material(color, { side: THREE.DoubleSide }),
        [0, 0, -0.65],
        stage,
      );
      block.userData.lift = -1;
      kit.text(name, 1, "#ffffff", [side * 2.2, 0, 0.1], stage);
    };
    pole(-1, POLE.N, "N");
    pole(1, POLE.S, "S");
    if (radial) {
      const core = kit.cylinder(
        0.72,
        0.6,
        kit.metal("#A9B7C6"),
        [0, 0, -0.35],
        stage,
      );
      core.rotation.x = Math.PI / 2;
      for (const degrees of [-52, -30, -10, 10, 30, 52]) {
        const angle = (degrees * Math.PI) / 180;
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        vector(
          kit,
          INK.magnetic,
          0.028,
          stage,
        )([-c * 1.46, s * 1.46, 0.05], [-c * 0.76, s * 0.76, 0.05]);
        vector(
          kit,
          INK.magnetic,
          0.028,
          stage,
        )([c * 0.76, s * 0.76, 0.05], [c * 1.46, s * 1.46, 0.05]);
      }
    } else
      for (const y of [-1.2, -0.72, -0.24, 0.24, 0.72, 1.2])
        vector(
          kit,
          INK.magnetic,
          0.028,
          stage,
        )([-1.46, y, -0.1], [1.46, y, -0.1]);
    const coil = kit.group([0, 0, 0.25], stage);
    const frame = kit.box(
      [2.2, 0.09, 0.1],
      kit.metal(INK.copper),
      [0, 0, 0],
      coil,
    );
    frame.userData.lift = 0.5;
    const ends = [
      ["×", 1.1],
      ["•", -1.1],
    ] as const;
    ends.forEach(([sign, x]) => {
      const ball = kit.cylinder(
        0.17,
        0.14,
        kit.material(INK.current),
        [x, 0, 0],
        coil,
      );
      ball.rotation.x = Math.PI / 2;
      ball.userData.lift = 0.6;
      kit.text(sign, 0.5, "#ffffff", [x, 0, 0.75], coil).plane.position.z =
        -0.6;
    });
    const forces = [
      vector(kit, INK.force, 0.06, stage),
      vector(kit, INK.force, 0.06, stage),
    ];
    const gauge = column(kit, [3.55, 0.65, 0], 2.7, INK.force, 0.24);
    kit.label("Torque", [3.55, 3.8, 0], { tone: INK.force });
    return ({ v }) => {
      const a = (v.a * Math.PI) / 180;
      coil.rotation.z = -a;
      const x = Math.cos(a) * 1.1;
      const y = -Math.sin(a) * 1.1;
      const f = 0.85;
      // Current into the picture on the right: the push is down for flat poles.
      const push = radial ? [-Math.sin(a) * f, -Math.cos(a) * f] : [0, -f];
      forces[0]([x, y, 0.5], [x + push[0], y + push[1], 0.5]);
      forces[1]([-x, -y, 0.5], [-x - push[0], -y - push[1], 0.5]);
      gauge(radial ? 0.92 : 0.92 * Math.cos(a));
    };
  },
};

export default function RadialField() {
  return <Stage lab={lab} />;
}
