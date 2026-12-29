"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  fieldLine,
  INK,
  lineOfForce,
  num,
  outline,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const SHELL = ["#7C3AED", "#8B5CF6", "#A78BFA"];
const move = {
  id: "move",
  label: "Move the test charge",
  min: 0,
  max: 1,
  step: 1,
  initial: 0,
  display: (value: number) =>
    value > 0.5 ? "Across the surfaces" : "Along one surface",
  modes: ["point", "line", "uniform"],
};
const legend: [string, string][] = [
  [SHELL[1], "Equipotential surface"],
  [INK.field, "Field line"],
  ["#16A34A", "Test charge"],
];

const lab: Lab = {
  title: "Gallery of Equipotential Surfaces",
  badge: "Same V, no work",
  view: { position: [0.6, 3.4, 9], target: [0, 2.05, 0] },
  controls: [move],
  modes: [
    {
      id: "point",
      label: "Point charge",
      steps: [
        {
          title: "Nested spheres",
          text: "All points at the same distance have the same potential. So the surfaces are spheres round the charge.",
          set: { move: 0 },
        },
        {
          title: "A free ride",
          text: "The test charge glides along one sphere. The potential does not change, so the work is zero.",
          equation: "W = q ΔV = 0",
        },
        {
          title: "Across costs work",
          text: "Now it moves from sphere to sphere, along a field line. The potential changes and work is done.",
          set: { move: 1 },
        },
      ],
      legend,
      takeaway:
        "Field lines meet every equipotential surface at a right angle.",
    },
    {
      id: "line",
      label: "Line of charge",
      steps: [
        {
          title: "Nested cylinders",
          text: "Round a long charged wire the surfaces are cylinders with the wire as their axis.",
          set: { move: 0 },
        },
        {
          title: "Field lines like spokes",
          text: "The field points straight out from the wire and crosses each cylinder at 90°.",
          set: { move: 1 },
        },
      ],
      legend,
      takeaway: "The shape of the surfaces follows the shape of the charge.",
    },
    {
      id: "dipole",
      label: "Dipole",
      steps: [
        {
          title: "Two families of ovals",
          text: "Red curves have a positive potential and blue curves a negative one. The field lines run from plus to minus.",
        },
        {
          title: "Crowded in the middle",
          text: "Between the charges the curves are close together. The field is strong there.",
          equation: "dr = −dV / E",
        },
        {
          title: "The green plane",
          text: "Midway between the charges the potential is zero everywhere. This plane is an equipotential surface too.",
        },
      ],
      legend: [
        [INK.positive, "Positive potential"],
        [INK.negative, "Negative potential"],
        ["#22C55E", "Zero potential"],
        [INK.field, "Field line"],
      ],
      takeaway:
        "Two equipotential surfaces never cross, because one point cannot have two potentials.",
    },
    {
      id: "uniform",
      label: "Uniform field",
      steps: [
        {
          title: "Parallel planes",
          text: "In a uniform field the surfaces are flat planes with equal spacing. The field lines pass straight through them.",
          set: { move: 0 },
        },
        {
          title: "Step down the planes",
          text: "Each plane has a lower potential than the one before. The field points down the steps.",
          set: { move: 1 },
        },
      ],
      legend,
      takeaway: "Equal spacing of the planes means equal field everywhere.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 3);
    const C: V3 = [0, 2.1, 0];
    const test = kit.ion("+", "#16A34A", 0.17);
    const work = kit.label("", [0, 0.42, 0], { parent: test, tone: "#16A34A" });
    if (mode === "point") {
      kit.ion("+", INK.positive, 0.27).position.set(...C);
      [0.75, 1.2, 1.85].forEach((r, i) => {
        const shell = kit.mesh(
          new THREE.SphereGeometry(r, 36, 24),
          kit.material(SHELL[i], { opacity: 0.2 - i * 0.03 }),
          C,
        );
        shell.renderOrder = 3 - i;
      });
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5 + 0.3;
        const tilt = i % 2 ? 0.45 : -0.45;
        const at = (r: number): V3 => [
          C[0] + Math.cos(angle) * Math.cos(tilt) * r,
          C[1] + Math.sin(angle) * Math.cos(tilt) * r,
          Math.sin(tilt) * r,
        ];
        vector(kit, INK.field, 0.025)(at(0.32), at(2.35));
      }
      return ({ t, v }) => {
        const across = v.move > 0.5;
        const u = (Math.sin(t * 0.8) + 1) / 2;
        const r = across ? 0.75 + u * 1.1 : 1.2;
        const angle = across ? 0.9 : t * 0.7;
        test.position.set(
          C[0] + Math.cos(angle) * r,
          C[1] + Math.sin(angle) * r,
          0.25,
        );
        work(across ? "V changes: work is done" : "V constant: W = 0");
      };
    }
    if (mode === "line") {
      const rodLine = kit.cylinder(0.09, 6.6, kit.material(INK.positive), C);
      rodLine.rotation.z = Math.PI / 2;
      [0.6, 1.05, 1.65].forEach((r, i) => {
        const shell = kit.cylinder(
          r,
          6 - i * 0.5,
          kit.material(SHELL[i], { opacity: 0.22 - i * 0.04 }),
          C,
        );
        shell.rotation.z = Math.PI / 2;
        shell.renderOrder = 3 - i;
      });
      for (let i = 0; i < 12; i++) {
        const x = -2.2 + Math.floor(i / 4) * 2.2;
        const angle = (i % 4) * (Math.PI / 2) + 0.6;
        vector(
          kit,
          INK.field,
          0.03,
        )(
          [x, C[1] + Math.sin(angle) * 0.12, Math.cos(angle) * 0.12],
          [x, C[1] + Math.sin(angle) * 2.05, Math.cos(angle) * 2.05],
        );
      }
      return ({ t, v }) => {
        const across = v.move > 0.5;
        const u = (Math.sin(t * 0.8) + 1) / 2;
        const r = across ? 0.6 + u * 1.05 : 1.05;
        const angle = across ? 1.1 : t * 0.7;
        test.position.set(
          across ? 1.1 : Math.sin(t * 0.35) * 2,
          C[1] + Math.sin(angle) * r,
          Math.cos(angle) * r,
        );
        work(across ? "V changes: work is done" : "V constant: W = 0");
      };
    }
    if (mode === "dipole") {
      test.visible = false;
      const A = 1.15;
      const potential = (x: number, y: number) =>
        1 / Math.hypot(x - A, y) - 1 / Math.hypot(x + A, y);
      const field = (x: number, y: number): [number, number] => {
        const p = Math.hypot(x - A, y) ** 3;
        const m = Math.hypot(x + A, y) ** 3;
        return [(x - A) / p - (x + A) / m, y / p - y / m];
      };
      const stage = kit.group(C);
      for (const [x, sign] of [
        [A, "+"],
        [-A, "−"],
      ] as const)
        kit
          .ion(sign, sign === "+" ? INK.positive : INK.negative, 0.25, stage)
          .position.set(x, 0, 0);
      for (const level of [1.6, 0.85, 0.45, 0.24]) {
        const points: V3[] = Array.from({ length: 40 }, (_, i) => {
          const angle = (i * Math.PI) / 20;
          let low = 0.05;
          let high = 6;
          // The potential falls steadily along a ray that starts at the charge.
          for (let k = 0; k < 40; k++) {
            const r = (low + high) / 2;
            if (potential(A + Math.cos(angle) * r, Math.sin(angle) * r) > level)
              low = r;
            else high = r;
          }
          return [A + Math.cos(angle) * low, Math.sin(angle) * low, 0];
        });
        outline(kit, points, INK.positive, 0.022, true, stage);
        outline(
          kit,
          points.map(([x, y]): V3 => [-x, y, 0]),
          INK.negative,
          0.022,
          true,
          stage,
        );
      }
      for (const start of [20, 48, 80, 115, 150]) {
        for (const side of [1, -1]) {
          const angle = ((180 - start) * Math.PI) / 180;
          const line = fieldLine(
            field,
            [A + Math.cos(angle) * 0.27, side * Math.sin(angle) * 0.27],
            (x, y) =>
              Math.hypot(x + A, y) < 0.27 ||
              Math.abs(x) > 3.6 ||
              Math.abs(y) > 1.95,
          );
          lineOfForce(kit, line, INK.field, {
            radius: 0.02,
            heads: [0.5],
            parent: stage,
          });
          // A line that leaves the picture comes back on the other side.
          const [endX] = line[line.length - 1];
          if (endX > 0)
            lineOfForce(
              kit,
              line.map(([x, y]): V3 => [-x, y, 0]).reverse(),
              INK.field,
              { radius: 0.02, heads: [0.5], parent: stage },
            );
        }
      }
      lineOfForce(
        kit,
        [
          [A - 0.27, 0, 0],
          [0.4, 0, 0],
          [0, 0, 0],
          [-0.4, 0, 0],
          [-A + 0.27, 0, 0],
        ]
          .flatMap((p) => Array.from({ length: 5 }, () => p as V3))
          .filter((_, i) => i % 5 === 0),
        INK.field,
        { radius: 0.02, heads: [0.5], parent: stage },
      );
      kit.box(
        [0.03, 3.7, 1.8],
        kit.material("#22C55E", { opacity: 0.25 }),
        [0, 0, 0],
        stage,
      );
      kit.label("V = 0", [0, 2, 0], { parent: stage, tone: "#22C55E" });
      kit.label("Close curves: strong field", [0, 0.42, 0.3], {
        parent: stage,
        tone: INK.field,
        steps: [1],
      });
      return () => undefined;
    }
    for (let i = 0; i < 5; i++) {
      kit.box([0.04, 2.7, 2], kit.material(SHELL[i % 3], { opacity: 0.32 }), [
        -2.4 + i * 1.2,
        C[1],
        0,
      ]);
      kit.label(`${100 - i * 20} V`, [-2.4 + i * 1.2, 3.75, 0], {
        tone: SHELL[1],
      });
    }
    for (let i = 0; i < 6; i++) {
      const y = 1.15 + Math.floor(i / 2) * 0.95;
      const z = i % 2 ? 0.55 : -0.55;
      vector(kit, INK.field, 0.03)([-3.3, y, z], [3.3, y, z]);
    }
    return ({ t, v }) => {
      const across = v.move > 0.5;
      const u = (t * 0.12) % 1;
      const x = across ? -2.4 + u * 4.8 : 0;
      test.position.set(
        x,
        C[1] + (across ? 0.1 : Math.sin(t * 0.9) * 0.95),
        across ? 0.1 : Math.cos(t * 0.9) * 0.7,
      );
      work(
        across ? `V = ${num(100 - clamp(u) * 80, 0)} V` : "V constant: W = 0",
      );
    };
  },
};

export default function EquipotentialSurfaces() {
  return <Stage lab={lab} />;
}
