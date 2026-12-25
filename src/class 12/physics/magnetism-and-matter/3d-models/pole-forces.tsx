"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  plot,
  rod,
  scientific,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const force = (v: Record<string, number>) =>
  (1e-7 * v.a * v.b) / (v.r / 100) ** 2;
const lab: Lab = {
  title: "Coulomb's Law for Magnetic Poles",
  badge: "F = (μ₀/4π) m m₀ / r²",
  view: { position: [0.3, 3, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "r",
      label: "Distance between the poles",
      unit: "cm",
      min: 4,
      max: 16,
      step: 0.5,
      initial: 12,
    },
    {
      id: "a",
      label: "First pole strength m",
      unit: "A m",
      min: 5,
      max: 40,
      step: 5,
      initial: 20,
    },
    {
      id: "b",
      label: "Second pole m₀ (minus: south)",
      unit: "A m",
      min: -40,
      max: 40,
      step: 5,
      initial: 20,
      modes: ["force"],
    },
  ],
  readouts: (v, mode) =>
    mode === "force"
      ? [
          ["Force", `${num(Math.abs(force(v)) * 1000, 2)} mN`],
          [
            "Direction",
            v.b > 0 ? "repulsion" : v.b < 0 ? "attraction" : "none",
          ],
        ]
      : [
          [
            "Field B = μ₀m / 4πr²",
            `${scientific((1e-7 * v.a) / (v.r / 100) ** 2)} T`,
          ],
          [
            "Force on a pole of 1 A m",
            `${scientific((1e-7 * v.a) / (v.r / 100) ** 2)} N`,
          ],
        ],
  modes: [
    {
      id: "force",
      label: "Force between two poles",
      steps: [
        {
          title: "Two long magnets",
          text: "Only one pole of each long magnet is near. The far poles are so distant that we can forget them.",
          set: { r: 12, a: 20, b: 20 },
        },
        {
          title: "Half the distance",
          text: "The force becomes four times as large. The spring is pushed in much further.",
          equation: "F ∝ 1 / r²",
          set: { r: 6 },
        },
        {
          title: "Stronger poles",
          text: "Double one pole strength and the force doubles.",
          equation: "F ∝ m m₀",
          set: { b: 40 },
        },
        {
          title: "A south pole",
          text: "Now the poles attract each other and the spring is stretched.",
          set: { b: -20 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.gold, "Spring that measures the force"],
        [INK.force, "Force"],
      ],
      takeaway:
        "The force between two poles follows the same law as the force between two charges.",
    },
    {
      id: "field",
      label: "Field of one pole",
      steps: [
        {
          title: "Use a unit pole",
          text: "Replace the second pole by a small test pole of 1 A m. The force on it is the field B.",
          equation: "B = F / m₀",
          set: { r: 12, a: 20 },
        },
        {
          title: "Move closer",
          text: "The field grows as 1/r².",
          equation: "B = μ₀m / 4πr²",
          set: { r: 5 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [INK.magnetic, "Field"],
        ["#16A34A", "Test pole"],
      ],
      takeaway:
        "The field at a point is the force on a unit north pole placed there.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.6, 0, 5.4, 2.4);
    const Y = 2.1;
    const X = -3.1;
    const pole = (at: number, tall: number) => {
      const group = kit.group([at, 0, 0]);
      const top = kit.cylinder(
        0.24,
        tall,
        kit.material(POLE.N),
        [0, Y + 0.12 - tall / 2, 0],
        group,
      );
      return { group, top };
    };
    const first = pole(X, 1.6);
    kit.cylinder(0.24, 0.5, kit.material(POLE.S), [0, 0.35, 0], first.group);
    const ball = kit.ion("N", POLE.N, 0.33, first.group);
    ball.position.y = Y + 0.15;
    if (mode === "field") {
      const probe = kit.ion("N", "#16A34A", 0.17);
      const field = vector(kit, INK.magnetic, 0.07);
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5 + 0.31;
        vector(
          kit,
          "#93C5FD",
          0.02,
        )(
          [X + Math.cos(angle) * 0.42, Y + 0.15 + Math.sin(angle) * 0.42, 0],
          [X + Math.cos(angle) * 0.95, Y + 0.15 + Math.sin(angle) * 0.95, 0],
        );
      }
      const line = rod(kit, "#94A3B8", 0.015);
      const graph = plot(
        kit,
        [1.1, 0.75, 0],
        2.8,
        2.6,
        ["Distance r (cm)", "Field (mT)"],
        [0, 16],
        [0, 2.6],
      );
      const trace = graph.curve(INK.magnetic, 0.05);
      const dot = graph.dot("#16A34A", 0.15);
      return ({ v }) => {
        const x = X + v.r * 0.225;
        probe.position.set(x, Y + 0.15, 0);
        line([X, Y - 0.4, 0.2], [x, Y - 0.4, 0.2]);
        const b = ((0.1 * v.a) / v.r ** 2) * 10;
        field(
          [x, Y + 0.15, 0.2],
          [x + clamp(b * 0.75, 0.15, 1.6), Y + 0.15, 0.2],
        );
        trace((r) => (r < 1 ? 999 : v.a / r ** 2), v.a.toFixed(1));
        dot(v.r, v.a / v.r ** 2);
      };
    }
    const north = kit.ion("N", POLE.N, 0.33);
    const south = kit.ion("S", POLE.S, 0.33);
    const spring = Array.from({ length: 15 }, () => rod(kit, INK.gold, 0.035));
    kit.box([0.2, 1.5, 1], kit.material("#64748B"), [1.05, Y + 0.15, 0]);
    kit.box([0.5, 1.4, 0.4], kit.material("#64748B"), [1.05, 0.72, 0]);
    const forces = [
      vector(kit, INK.force, 0.065),
      vector(kit, INK.force, 0.065),
    ];
    const line = rod(kit, "#94A3B8", 0.015);
    const distance = kit.group();
    const tag = kit.label("", [0, 0, 0], { parent: distance });
    const graph = plot(
      kit,
      [1.75, 0.75, 0],
      2.2,
      2.6,
      ["Distance r (cm)", "Force (mN)"],
      [0, 16],
      [0, 50],
    );
    const trace = graph.curve(INK.force, 0.05);
    const dot = graph.dot(INK.gold, 0.15);
    return ({ v }) => {
      const f = force(v) * 1000;
      const x = X + 0.35 + v.r * 0.15;
      north.visible = v.b > 0.5;
      south.visible = v.b < -0.5;
      for (const ion of [north, south]) ion.position.set(x, Y + 0.15, 0);
      const from = x + 0.32;
      const to = 0.95;
      spring.forEach((draw, i) => {
        const at = (k: number): [number, number, number] => [
          from + ((to - from) * k) / spring.length,
          Y +
            0.15 +
            (k === 0 || k === spring.length ? 0 : k % 2 ? 0.17 : -0.17),
          0,
        ];
        draw(at(i), at(i + 1));
      });
      const size =
        f > 0
          ? 0.15 + clamp(f / 22) * 0.7
          : Math.min(0.15 + clamp(-f / 22) * 0.7, (x - X) / 2 - 0.06);
      const way = Math.sign(f);
      forces[0](
        [x, Y + 0.75, 0],
        [x + way * size, Y + 0.75, 0],
        Math.abs(f) > 0.05,
      );
      forces[1](
        [X, Y + 0.75, 0],
        [X - way * size, Y + 0.75, 0],
        Math.abs(f) > 0.05,
      );
      line([X, 1.45, 0.3], [x, 1.45, 0.3]);
      distance.position.set((X + x) / 2, 1.18, 0.3);
      tag(`r = ${num(v.r, 1)} cm`);
      trace(
        (r) => (r < 1 ? 999 : Math.abs(v.a * v.b) / r ** 2),
        Math.abs(v.a * v.b).toFixed(0),
      );
      dot(v.r, Math.abs(f));
    };
  },
};

export default function PoleForces() {
  return <Stage lab={lab} />;
}
