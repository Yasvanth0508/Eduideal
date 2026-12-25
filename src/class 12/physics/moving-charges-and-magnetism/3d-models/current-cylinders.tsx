"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  plot,
  spread,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";

const field = (mode: string, x: number) =>
  x > 1 ? 1 / x : mode === "hollow" ? 0 : x;
const lab: Lab = {
  title: "Hollow Pipe and Solid Rod",
  badge: "Ampère's law at work",
  view: { position: [0.5, 4.2, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "x",
      label: "Radius r of the path",
      unit: "× R",
      min: 0.1,
      max: 3,
      step: 0.05,
      initial: 0.5,
    },
  ],
  readouts: ({ x }, mode) => [
    [
      "Current inside the path",
      mode === "hollow"
        ? x < 1
          ? "0"
          : "I"
        : x < 1
          ? `${num(x * x * 100, 0)} % of I`
          : "I",
    ],
    ["Field", `${num(field(mode, x) * 100, 0)} % of the surface value`],
  ],
  modes: [
    {
      id: "hollow",
      label: "Hollow cylinder",
      steps: [
        {
          title: "Current only on the skin",
          text: "The green path lies inside the pipe. No current passes through it, so the field is zero.",
          equation: "B = 0 for r < R",
          set: { x: 0.5 },
        },
        {
          title: "Just outside",
          text: "Now the path holds the whole current. The field jumps to its largest value.",
          equation: "B = μ₀I / 2πR",
          set: { x: 1.02 },
        },
        {
          title: "Further out",
          text: "The field falls as if all the current ran along the axis.",
          equation: "B = μ₀I / 2πr",
          set: { x: 2.4 },
        },
      ],
      legend: [
        [INK.current, "Current"],
        ["#16A34A", "Path of radius r"],
        [INK.magnetic, "Field"],
      ],
      takeaway: "Inside a hollow conductor there is no magnetic field.",
    },
    {
      id: "solid",
      label: "Solid cylinder",
      steps: [
        {
          title: "Only a part counts",
          text: "The current fills the whole rod. The gold charges run inside the path, and only they make a field on it.",
          equation: "I' = I r² / R²",
          set: { x: 0.5 },
        },
        {
          title: "Growing towards the surface",
          text: "A wider path holds more current. The field rises in a straight line.",
          equation: "B = μ₀ I r / 2πR²",
          set: { x: 0.9 },
        },
        {
          title: "Largest at the surface",
          text: "Here the path holds everything.",
          equation: "B = μ₀I / 2πR",
          set: { x: 1 },
        },
        {
          title: "Outside",
          text: "No more current is added, but the path gets longer. The field falls.",
          equation: "B = μ₀I / 2πr",
          set: { x: 2.4 },
        },
      ],
      legend: [
        [INK.current, "Current outside the path"],
        [INK.gold, "Current inside the path"],
        ["#16A34A", "Path of radius r"],
        [INK.magnetic, "Field"],
      ],
      takeaway:
        "In a solid wire B grows as r inside, is largest at the surface and falls as 1/r outside.",
    },
  ],
  build(kit, mode) {
    const X = -2;
    const Y = 1.95;
    const R = 0.62;
    kit.shadow(X, 0, 4, 4);
    const hollow = mode === "hollow";
    const skin = kit.cylinder(
      R,
      3.4,
      kit.material("#E7B48F", { opacity: 0.32 }),
      [X, Y, 0],
    );
    skin.renderOrder = 1;
    const count = hollow ? 40 : 48;
    const lanes = Array.from({ length: count }, (_, i) => {
      const reach = hollow ? R : Math.sqrt(spread(i, 1)) * R * 0.94;
      const angle = hollow
        ? (i * Math.PI * 2 * 3) / count
        : spread(i, 2) * Math.PI * 2;
      const paint = kit.material(INK.current);
      const ball = kit.mesh(new THREE.SphereGeometry(0.075, 12, 9), paint);
      return {
        reach,
        x: X + Math.cos(angle) * reach,
        z: Math.sin(angle) * reach,
        u: spread(i, 0),
        paint,
        ball,
      };
    });
    vector(kit, INK.current, 0.06)([X, 3.55, 0], [X, 4.15, 0]);
    kit.label("I", [X + 0.3, 4.05, 0], { tone: INK.current });
    const path = kit.mesh(
      new THREE.TorusGeometry(1, 0.03, 7, 64),
      kit.material("#16A34A"),
      [X, Y, 0],
    );
    path.rotation.x = Math.PI / 2;
    const arrows = [0, 1, 2, 3].map(() => vector(kit, INK.magnetic, 0.05));
    const graph = plot(
      kit,
      [1, 0.75, 0],
      2.9,
      2.65,
      ["Distance r / R", "Field B"],
      [0, 3],
      [0, 1.1],
    );
    if (hollow) {
      graph.curve(INK.magnetic, 0.055)(() => 0, "a", 1);
      const [px, top] = graph.place(1, 1);
      kit.box(
        [0.1, top, 0.09],
        kit.material(INK.magnetic),
        [px, top / 2, 0],
        graph.group,
      );
      graph.curve(INK.magnetic, 0.055)((x) => 1 / x, "b", 3, 1);
    } else {
      graph.curve(INK.magnetic, 0.055)((x) => x, "a", 1);
      graph.curve(INK.magnetic, 0.055)((x) => 1 / x, "b", 3, 1);
    }
    const dot = graph.dot("#16A34A", 0.15);
    let phase = 0;
    return ({ dt, v }) => {
      phase = wrap(phase + dt * 0.12);
      const r = v.x * R;
      lanes.forEach(({ ball, paint, x, z, u, reach }) => {
        ball.position.set(x, Y - 1.65 + wrap(phase + u) * 3.3, z);
        paint.color.set(
          reach < r + 0.01 && !(hollow && v.x < 1) ? INK.gold : INK.current,
        );
      });
      path.scale.set(r, r, 1);
      const b = field(mode, v.x);
      arrows.forEach((draw, k) => {
        const angle = (k * Math.PI) / 2 + 0.5;
        const at: [number, number] = [
          X + Math.cos(angle) * r,
          -Math.sin(angle) * r,
        ];
        draw(
          [at[0], Y, at[1]],
          [
            at[0] - Math.sin(angle) * b * 0.8,
            Y,
            at[1] - Math.cos(angle) * b * 0.8,
          ],
          b > 0.03,
        );
      });
      dot(v.x, field(mode, v.x));
    };
  },
};

export default function CurrentCylinders() {
  return <Stage lab={lab} />;
}
