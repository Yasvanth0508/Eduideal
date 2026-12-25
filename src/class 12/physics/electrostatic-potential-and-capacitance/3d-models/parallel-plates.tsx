"use client";

import React from "react";
import * as THREE from "three";
import { column, INK, num, Stage, vector, type Lab } from "../../shared/lab";

const E0 = 8.854e-12;
const cap = (a: number, d: number) => ((E0 * a * 1e-4) / (d * 1e-3)) * 1e12; // pF for cm² and mm
const lab: Lab = {
  title: "The Parallel Plate Capacitor",
  badge: "C = ε₀A / d",
  view: { position: [1.6, 3.5, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "Area of each plate",
      unit: "cm²",
      min: 20,
      max: 120,
      step: 5,
      initial: 60,
    },
    {
      id: "d",
      label: "Distance between the plates",
      unit: "mm",
      min: 1,
      max: 5,
      step: 0.25,
      initial: 3,
    },
  ],
  readouts: (v, mode) =>
    mode === "field"
      ? [
          ["Between the plates", "E = σ / ε₀"],
          ["Outside", "E = 0"],
        ]
      : [
          ["Capacitance", `${num(cap(v.a, v.d), 1)} pF`],
          ["Charge from a 100 V battery", `${num(cap(v.a, v.d) / 10, 2)} nC`],
          ["Field V / d", `${num(100 / v.d, 0)} kV/m`],
        ],
  modes: [
    {
      id: "field",
      label: "Two fields add",
      steps: [
        {
          title: "The positive plate",
          text: "Red arrows show the field of the positive plate alone. It points away from the plate on both sides.",
          equation: "E = σ / 2ε₀",
          set: { a: 80, d: 4 },
        },
        {
          title: "The negative plate",
          text: "Blue arrows show the field of the negative plate alone. It points towards the plate on both sides.",
          equation: "E = σ / 2ε₀",
        },
        {
          title: "Add them",
          text: "Between the plates both arrows point the same way, so the field doubles. Outside they cancel.",
          equation: "E = σ / ε₀ inside, 0 outside",
        },
      ],
      legend: [
        [INK.positive, "Field of the + plate"],
        [INK.negative, "Field of the − plate"],
        [INK.field, "Total field"],
      ],
      takeaway:
        "The field of a parallel plate capacitor is uniform and stays between the plates.",
    },
    {
      id: "capacity",
      label: "Change C",
      steps: [
        {
          title: "Joined to 100 V",
          text: "The plates store equal and opposite charges.",
          equation: "C = ε₀A / d",
          set: { a: 60, d: 3 },
        },
        {
          title: "Larger plates",
          text: "Twice the area has room for twice the charge at the same voltage.",
          set: { a: 120 },
        },
        {
          title: "Closer plates",
          text: "The opposite charges attract each other more strongly, so the battery can push more charge onto the plates.",
          set: { a: 60, d: 1 },
        },
      ],
      legend: [
        [INK.positive, "Positive charge"],
        [INK.negative, "Negative charge"],
        [INK.field, "Electric field"],
        [INK.gold, "Capacitance"],
      ],
      takeaway:
        "C grows with the plate area and falls with the distance. It does not depend on Q or V.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-0.6, 0, 6.4, 4);
    const X = -0.6;
    const Y = 2.1;
    const plates = [INK.positive, INK.negative].map((color) =>
      kit.box([3.4, 0.12, 1], kit.material(color, { opacity: 0.75 }), [
        X,
        Y,
        0,
      ]),
    );
    const dots = [0, 1].map((k) =>
      Array.from({ length: 28 }, () =>
        kit.ion(k ? "−" : "+", k ? INK.negative : INK.positive, 0.1),
      ),
    );
    if (mode === "field") {
      const XS = [-1.75, -0.6, 0.55];
      const set = (color: string, dx: number) =>
        XS.flatMap((x) =>
          [0, 1, 2].map((zone) => ({
            x: x + dx,
            zone,
            draw: vector(kit, color, 0.045),
          })),
        );
      const red = set(INK.positive, -0.18);
      const blue = set(INK.negative, 0.18);
      const total = XS.map((x) => ({ x, draw: vector(kit, INK.field, 0.075) }));
      kit.label("Outside: they cancel", [2.9, 3.85, 0], {
        steps: [2],
        tone: INK.field,
      });
      kit.label("Inside: they add", [3, Y, 0], { steps: [2], tone: INK.field });
      kit.label("Outside: they cancel", [2.9, 0.5, 0], {
        steps: [2],
        tone: INK.field,
      });
      return ({ v, step }) => {
        const half = v.d * 0.21;
        const wide = Math.sqrt(v.a / 80);
        plates.forEach((plate, i) => {
          plate.position.y = Y + (i ? -half : half);
          plate.scale.set(wide, 1, wide * 1.9);
        });
        place(dots, half, wide);
        const size = 0.5;
        // Zones: above both plates, between them, below both.
        const mid = [Y + half + 0.62, Y, Y - half - 0.62];
        const arrow = (
          draw: ReturnType<typeof vector>,
          x: number,
          zone: number,
          way: number,
          shown: boolean,
        ) =>
          draw(
            [x, mid[zone] - (way * size) / 2, 0.9],
            [x, mid[zone] + (way * size) / 2, 0.9],
            shown,
          );
        red.forEach(({ x, zone, draw }) =>
          arrow(draw, x, zone, zone === 0 ? 1 : -1, step !== 1),
        );
        blue.forEach(({ x, zone, draw }) =>
          arrow(draw, x, zone, zone === 2 ? 1 : -1, step !== 0),
        );
        total.forEach(({ x, draw }) =>
          draw([x, mid[1] + 0.52, 1.15], [x, mid[1] - 0.52, 1.15], step === 2),
        );
      };
    }
    const lines = Array.from({ length: 12 }, () =>
      vector(kit, INK.field, 0.03),
    );
    const gauge = column(kit, [3.4, 0.5, 0], 2.9, INK.gold, 0.28);
    const tag = kit.label("", [3.4, 3.85, 0], { tone: INK.gold });
    return ({ v }) => {
      const half = v.d * 0.21;
      const wide = Math.sqrt(v.a / 80);
      plates.forEach((plate, i) => {
        plate.position.y = Y + (i ? -half : half);
        plate.scale.set(wide, 1, wide * 1.9);
      });
      const c = cap(v.a, v.d);
      place(dots, half, wide, Math.round(3 + Math.min(25, c * 0.42)));
      lines.forEach((draw, i) => {
        const x = X + ((i % 4) - 1.5) * 0.85 * wide;
        const z = (Math.floor(i / 4) - 1) * 0.6 * wide;
        draw([x, Y + half - 0.06, z], [x, Y - half + 0.08, z]);
      });
      gauge(c / 110);
      tag(`C = ${num(c, 1)} pF`);
    };

    function place(
      sets: THREE.Object3D[][],
      half: number,
      wide: number,
      shown = 28,
    ) {
      sets.forEach((balls, k) =>
        balls.forEach((ball, i) => {
          ball.visible = i < shown;
          const u = (i * 0.618034 + 0.31) % 1;
          const w = (i + 0.5) / Math.max(1, shown);
          ball.position.set(
            X + (w - 0.5) * 3.2 * wide,
            Y + (k ? -half - 0.02 : half + 0.02),
            (u - 0.5) * 1.75 * wide,
          );
        }),
      );
    }
  },
};

export default function ParallelPlates() {
  return <Stage lab={lab} />;
}
