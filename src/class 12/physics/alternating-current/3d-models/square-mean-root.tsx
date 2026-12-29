"use client";

import React from "react";
import {
  clamp,
  column,
  glow,
  INK,
  mixColor,
  num,
  rod,
  Stage,
  type Lab,
} from "../../shared/lab";
import { AMP } from "../../shared/ac";

const WHITE = mixColor("#ffffff", "#ffffff", 0);
/** Colour of the bars: current, square, rms. */
const tone = (s: number, shade: number) => {
  const stops = [AMP, INK.heat, INK.heat, INK.good];
  const k = Math.min(2, Math.floor(s));
  return mixColor(stops[k], stops[k + 1], s - k).lerp(WHITE, shade * 0.3);
};
const lab: Lab = {
  title: "The Value That Heats",
  badge: "I_RMS = I₀ / √2",
  view: { position: [0.7, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "s",
      label: "Follow the name: square, mean, root",
      min: 0,
      max: 3,
      step: 0.05,
      initial: 0,
      modes: ["name"],
      display: (value) =>
        ["the current", "squared", "mean of the squares", "square root"][
          Math.min(3, Math.round(value))
        ],
    },
    {
      id: "d",
      label: "Direct current in the left heater",
      unit: "A",
      min: 2,
      max: 5,
      step: 0.1,
      initial: 2.5,
      modes: ["heaters"],
    },
  ],
  readouts: (v, mode) =>
    mode === "name"
      ? [
          ["Peak current I₀", "5 A"],
          ["Mean of I²", "12.5 A²"],
          ["RMS current", "√12.5 = 3.54 A"],
        ]
      : [
          ["Heat per second with DC, I²R", `${num(v.d ** 2 * 10, 0)} W`],
          ["Heat per second with AC, I₀²R/2", "125 W"],
          ["Peak current of the AC", "5 A"],
        ],
  modes: [
    {
      id: "name",
      label: "Square – mean – root",
      steps: [
        {
          title: "Start with the current",
          text: "Half of the time the current is negative. A simple mean would give zero, but the wire gets hot all the time.",
          set: { s: 0 },
        },
        {
          title: "Square it",
          text: "Heat depends on I². All squares are positive: the hole flips up and becomes a second hill.",
          equation: "dH = I²R dt",
          set: { s: 1 },
        },
        {
          title: "Take the mean",
          text: "Level the two hills. They fill exactly half of the height.",
          equation: "mean of I² = I₀²/2",
          set: { s: 2 },
        },
        {
          title: "Take the root",
          text: "The square root brings us back from A² to A. This is the rms value.",
          equation: "I_RMS = I₀/√2 = 0.707 I₀",
          set: { s: 3 },
        },
      ],
      legend: [
        [AMP, "Current I"],
        [INK.heat, "Square of the current"],
        [INK.good, "RMS value"],
      ],
      takeaway:
        "Root of the mean of the square: read the name backwards and you have the recipe.",
    },
    {
      id: "heaters",
      label: "Two equal heaters",
      steps: [
        {
          title: "Which DC is as good as this AC?",
          text: "Two equal heaters stand in equal beakers. The right one gets AC with a peak of 5 A. The left one gets only 2.5 A of DC and falls behind.",
          set: { d: 2.5 },
        },
        {
          title: "Too much",
          text: "5 A of DC heat twice as much as the AC with the same peak.",
          set: { d: 5 },
        },
        {
          title: "Just right",
          text: "At 3.5 A both beakers warm up together. This is the rms value of the AC.",
          equation: "I_RMS = 5 A / √2 = 3.54 A",
          set: { d: 3.5 },
        },
      ],
      legend: [
        [INK.gold, "Heater with DC"],
        [AMP, "Heater with AC"],
        [INK.heat, "Temperature"],
      ],
      takeaway:
        "The rms value of an AC is the direct current that gives the same heat.",
    },
  ],
  build(kit, mode) {
    if (mode === "heaters") {
      kit.shadow(0, 0, 8, 3);
      const sides = [-1, 1].map((side) => {
        const x = side * 1.9;
        const { liquid } = kit.beaker([x, 0.35, 0], 0.95, 1.9, "#7DD3FC", 1.45);
        kit.box([2.2, 0.16, 1.6], kit.material("#475569"), [x, 0.2, 0]);
        const paint = kit.material("#64748B");
        const coil = kit.box([0.95, 0.72, 0.1], paint, [x, 1.08, 0.12]);
        coil.userData.lift = 0.4;
        const meter = kit.meter([x, 3.35, 0]);
        kit.wire(
          [
            [x - 0.45, 3, 0],
            [x - 0.45, 1.1, 0.1],
          ],
          side < 0 ? INK.gold : AMP,
          0.04,
        );
        kit.wire(
          [
            [x + 0.45, 3, 0],
            [x + 0.45, 1.1, 0.1],
          ],
          side < 0 ? INK.gold : AMP,
          0.04,
        );
        const show = column(kit, [x + side * 1.55, 0.5, 0], 2, INK.heat, 0.16);
        const tag = kit.label("", [x + side * 1.55, 2.85, 0], {
          tone: INK.heat,
        });
        const steam = Array.from({ length: 6 }, () =>
          kit.ion("", "#E2E8F0", 0.09),
        );
        return { x, liquid, paint, meter, show, tag, steam, heat: 0 };
      });
      let clock = 0;
      let was = 0;
      return ({ dt, t, v }) => {
        const key = Math.round(v.d * 10);
        clock += dt;
        if (key !== was || clock > 7.5) {
          was = key;
          clock = 0;
          sides.forEach((side) => (side.heat = 0));
        }
        sides.forEach((side, k) => {
          const wave = Math.sin(t * 5);
          const power = k ? 25 * wave * wave : v.d ** 2;
          side.heat += power * dt * 0.008;
          const part = clamp(side.heat);
          side.liquid.setColor(mixColor("#7DD3FC", "#FB923C", part), 0.34);
          side.paint.color.copy(glow(power / 32, "#64748B"));
          side.show(part);
          side.tag(`${num(20 + part * 80, 0)} °C`);
          side.meter.set(k ? `${num(wave * 5, 1)} A` : `${num(v.d, 1)} A`);
          side.steam.forEach((puff, i) => {
            const u = (t * 0.5 + i / 6) % 1;
            puff.visible = part > 0.45;
            puff.position.set(
              side.x - 0.5 + (i % 3) * 0.5 + Math.sin(u * 6 + i) * 0.1,
              2.1 + u * 0.8,
              0,
            );
            puff.scale.setScalar(Math.max(0.01, (1 - u) * part));
          });
        });
      };
    }
    const COUNT = 40;
    const WIDE = 6.4;
    const base = 1.75;
    const tall = 1.95;
    kit.shadow(0, 0, 8.6, 2.6);
    const ground = kit.box([WIDE + 0.5, 0.05, 1.2], kit.material("#94A3B8"), [
      0,
      base - 0.02,
      0,
    ]);
    ground.userData.lift = -1;
    const bars = Array.from({ length: COUNT }, (_, i) => {
      const paint = kit.material(AMP, { roughness: 0.45 });
      return {
        a: ((i + 0.5) / COUNT) * 2 * Math.PI,
        paint,
        shade: i % 2,
        mesh: kit.box([WIDE / COUNT, 1, 0.9], paint, [
          -WIDE / 2 + ((i + 0.5) / COUNT) * WIDE,
          base,
          0,
        ]),
      };
    });
    const outline = Array.from({ length: 60 }, () => rod(kit, AMP, 0.03));
    outline.forEach((draw, k) => {
      const at = (u: number): [number, number, number] => [
        -WIDE / 2 + u * WIDE,
        base + Math.sin(u * 2 * Math.PI) * tall,
        0.52,
      ];
      draw(at(k / 60), at((k + 1) / 60));
    });
    const level = rod(kit, INK.good, 0.05);
    const tag = kit.label("", [2.4, 4.15, 0.4], { tone: INK.good });
    return ({ v }) => {
      const s = clamp(v.s, 0, 3);
      bars.forEach(({ a, mesh, paint, shade }) => {
        const one = Math.sin(a);
        const stages = [one, one * one, 0.5, Math.SQRT1_2];
        const k = Math.min(2, Math.floor(s));
        const height =
          (stages[k] + (stages[k + 1] - stages[k]) * (s - k)) * tall;
        mesh.scale.y = Math.max(0.01, Math.abs(height));
        mesh.position.y = base + height / 2;
        paint.color.copy(tone(s, shade));
      });
      level(
        [-WIDE / 2 - 0.3, base + tall * Math.SQRT1_2, 0.54],
        [WIDE / 2 + 0.3, base + tall * Math.SQRT1_2, 0.54],
        s > 2.6,
      );
      tag(
        s > 2.6
          ? "RMS current 3.54 A"
          : s > 1.6
            ? "Mean of I² = 12.5 A²"
            : s > 0.6
              ? "I² : never negative"
              : "I: peak 5 A",
      );
    };
  },
};

export default function SquareMeanRoot() {
  return <Stage lab={lab} />;
}
