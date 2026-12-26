"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  rod,
  smooth,
  Stage,
  type Lab,
} from "../../shared/lab";

const MEAN = 2 / Math.PI;
const lab: Lab = {
  title: "Level the Hill",
  badge: "I_m = 2I₀ / π",
  view: { position: [0.7, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "m",
      label: "Level the charge",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
    {
      id: "i",
      label: "Peak current I₀",
      unit: "A",
      min: 2,
      max: 10,
      step: 0.5,
      initial: 5,
    },
  ],
  readouts: (v, mode) => [
    ["Peak current I₀", `${num(v.i, 1)} A`],
    ["Mean over half a cycle 2I₀/π", `${num(MEAN * v.i, 2)} A`],
    [
      "Mean over a full cycle",
      mode === "full" ? "0" : "0 (see the second mode)",
    ],
  ],
  modes: [
    {
      id: "half",
      label: "Half a cycle",
      steps: [
        {
          title: "A hill of charge",
          text: "Each bar is the charge that passes in one short moment dt. All the bars together are the charge of half a cycle.",
          equation: "dq = I dt",
          set: { m: 0, i: 5 },
        },
        {
          title: "Level it",
          text: "Take the charge from the top and fill the sides. The amount of charge stays the same.",
          set: { m: 60 },
        },
        {
          title: "A flat block",
          text: "A steady current of this height would bring the same charge in the same time. This is the mean value.",
          equation: "I_m = 2I₀/π = 0.637 I₀",
          set: { m: 100 },
        },
        {
          title: "A larger peak",
          text: "The mean value grows in the same proportion. It is always 63.7 % of the peak.",
          set: { i: 9 },
        },
      ],
      legend: [
        [INK.gold, "Charge in each moment"],
        [INK.current, "Curve of the current"],
        [INK.voltage, "Mean value"],
      ],
      takeaway:
        "The mean value of AC is the steady current that carries the same charge in half a cycle.",
    },
    {
      id: "full",
      label: "Full cycle",
      steps: [
        {
          title: "A hill and a hole",
          text: "In the first half the charge flows one way, in the second half it flows back.",
          set: { m: 0, i: 5 },
        },
        {
          title: "Fill the hole with the hill",
          text: "Both have exactly the same size.",
          set: { m: 50 },
        },
        {
          title: "Nothing is left",
          text: "The total charge in one full cycle is zero. So the mean value over a full cycle is zero.",
          equation: "I_m (full cycle) = 0",
          set: { m: 100 },
        },
      ],
      legend: [
        [INK.positive, "Charge that flows forwards"],
        [INK.negative, "Charge that flows back"],
        [INK.current, "Curve of the current"],
      ],
      takeaway:
        "Over a full cycle the mean value of AC is always zero. That is why we use half a cycle.",
    },
  ],
  build(kit, mode) {
    const full = mode === "full";
    const COUNT = full ? 40 : 30;
    const WIDE = 6.4;
    const base = full ? 2.05 : 0.6;
    const span = full ? 2 * Math.PI : Math.PI;
    kit.shadow(0, 0, 8.6, 2.6);
    const ground = kit.box([WIDE + 0.5, 0.06, 1.2], kit.material("#94A3B8"), [
      0,
      base - 0.03,
      0,
    ]);
    ground.userData.lift = -1;
    const paints = {
      up: kit.material(full ? INK.positive : INK.gold, { roughness: 0.45 }),
      light: kit.material(full ? "#F28B8F" : "#F7C95C", { roughness: 0.45 }),
      down: kit.material(INK.negative, { roughness: 0.45 }),
      pale: kit.material("#8FB4F5", { roughness: 0.45 }),
    };
    const bars = Array.from({ length: COUNT }, (_, i) => {
      const a = ((i + 0.5) / COUNT) * span;
      const below = full && a > Math.PI;
      const paint = below
        ? i % 2
          ? paints.down
          : paints.pale
        : i % 2
          ? paints.up
          : paints.light;
      return {
        a,
        mesh: kit.box([WIDE / COUNT, 1, 0.9], paint, [
          -WIDE / 2 + ((i + 0.5) / COUNT) * WIDE,
          base,
          0,
        ]),
      };
    });
    // Outline of the current in front of the bars.
    const outline = Array.from({ length: 48 }, () =>
      rod(kit, INK.current, 0.035),
    );
    const level = rod(kit, INK.voltage, 0.045);
    const tag = kit.label("", [WIDE / 2 - 0.2, 3.9, 0], { tone: INK.voltage });
    const peak = kit.label("", [full ? -1.6 : 0, 4.2, 0.5], {
      tone: INK.current,
    });
    if (full) kit.label("Forwards", [-3.1, 3.7, 0.5], { tone: INK.positive });
    if (full) kit.label("Backwards", [2.9, 0.45, 0.5], { tone: INK.negative });
    return ({ v }) => {
      const tall = (full ? 1.45 : 3.1) * (v.i / 10) ** 0.6;
      const part = smooth(clamp(v.m / 100), 0, 1);
      const goal = full ? 0 : MEAN;
      bars.forEach(({ a, mesh }) => {
        const height = (Math.sin(a) + (goal - Math.sin(a)) * part) * tall;
        mesh.visible = Math.abs(height) > 0.012;
        mesh.scale.y = Math.max(0.01, Math.abs(height));
        mesh.position.y = base + height / 2;
      });
      outline.forEach((draw, k) => {
        const at = (u: number): [number, number, number] => [
          -WIDE / 2 + u * WIDE,
          base + Math.sin(u * span) * tall,
          0.5,
        ];
        draw(at(k / 48), at((k + 1) / 48));
      });
      const y = base + goal * tall;
      level(
        [-WIDE / 2 - 0.25, y, 0.52],
        [WIDE / 2 + 0.25, y, 0.52],
        part > 0.5,
      );
      tag(
        part > 0.5 ? (full ? "Mean = 0" : `Mean ${num(MEAN * v.i, 2)} A`) : "",
      );
      peak(`Peak I₀ = ${num(v.i, 1)} A`);
    };
  },
};

export default function LevelTheHill() {
  return <Stage lab={lab} />;
}
