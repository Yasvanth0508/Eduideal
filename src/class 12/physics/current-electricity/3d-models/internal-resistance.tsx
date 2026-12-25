"use client";

import React from "react";
import {
  clamp,
  column,
  INK,
  mixColor,
  num,
  spread,
  Stage,
  wrap,
  type Lab,
} from "../../shared/lab";

/** Simple model: r grows with distance and falls with area, ions and warmth. */
const inner = ({ d, a, T, c }: Record<string, number>) =>
  (1.2 * d) / (a * c * (1 + 0.02 * (T - 25)));

const lab: Lab = {
  title: "What Makes Internal Resistance?",
  badge: "r of a cell",
  view: { position: [0.7, 3.3, 9], target: [0, 1.9, 0] },
  controls: [
    {
      id: "d",
      label: "Distance between the plates",
      unit: "cm",
      min: 1,
      max: 4,
      step: 0.1,
      initial: 2,
    },
    {
      id: "a",
      label: "Area of the plates in the liquid",
      unit: "×",
      min: 0.4,
      max: 1.6,
      step: 0.1,
      initial: 1,
    },
    {
      id: "T",
      label: "Temperature",
      unit: "°C",
      min: 5,
      max: 75,
      step: 5,
      initial: 25,
    },
    {
      id: "c",
      label: "Ions in the electrolyte",
      unit: "×",
      min: 0.4,
      max: 1.6,
      step: 0.1,
      initial: 1,
    },
  ],
  readouts: (v) => [
    ["Internal resistance r", `${num(inner(v))} Ω`],
    ["Largest current of a 2 V cell", `${num(2 / inner(v))} A`],
  ],
  modes: [
    {
      id: "factors",
      label: "Four things matter",
      steps: [
        {
          title: "Ions must cross the liquid",
          text: "Inside a cell the current is carried by ions. The liquid resists them. This is the internal resistance r.",
          set: { d: 2, a: 1, T: 25, c: 1 },
        },
        {
          title: "Move the plates apart",
          text: "The ions have a longer way to go, so r increases.",
          equation: "d ↑ → r ↑",
          set: { d: 4 },
        },
        {
          title: "Use bigger plates",
          text: "A wider road lets more ions cross side by side, so r decreases.",
          equation: "A ↑ → r ↓",
          set: { d: 2, a: 1.6 },
        },
        {
          title: "Warm the cell",
          text: "Warm liquid flows more easily and ions move faster. So r decreases.",
          equation: "temperature ↑ → r ↓",
          set: { a: 1, T: 75 },
        },
        {
          title: "Change the electrolyte",
          text: "The kind and the concentration of the electrolyte decide how many ions are ready to move. With few ions r is large.",
          set: { T: 25, c: 0.4 },
        },
      ],
      legend: [
        ["#E2557A", "Positive ion"],
        ["#5B8DEF", "Negative ion"],
        [INK.voltage, "Internal resistance"],
      ],
      takeaway:
        "Close, large plates in a warm electrolyte with many ions give a small internal resistance.",
    },
  ],
  build(kit) {
    kit.shadow(-0.9, 0, 6.6, 3);
    const liquid = kit.material("#A7E3E8", { opacity: 0.3 });
    kit.box([5.3, 2.4, 2], liquid, [-0.9, 1.6, 0]);
    kit.box([5.6, 0.14, 2.2], kit.material("#64748B"), [-0.9, 0.32, 0]);
    const plate = (color: string, sign: string) => {
      const group = kit.group();
      const slab = kit.box(
        [0.18, 1, 1.4],
        kit.material(color),
        [0, 0, 0],
        group,
      );
      kit.box([0.1, 1.2, 0.14], kit.metal("#94A3B8"), [0, 3, 0], group);
      kit.ion(sign, color, 0.26, group).position.set(0, 3.75, 0);
      return { group, slab };
    };
    const minus = plate(INK.negative, "−");
    const plus = plate(INK.positive, "+");
    const ions = Array.from({ length: 34 }, (_, i) =>
      kit.ion(i % 2 ? "−" : "+", i % 2 ? "#5B8DEF" : "#E2557A", 0.13),
    );
    const gauge = column(kit, [2.9, 0.45, 0], 2.8, INK.voltage, 0.3);
    const tag = kit.group([2.9, 0, 0]);
    const value = kit.label("", [0, 0, 0.3], {
      parent: tag,
      tone: INK.voltage,
    });
    kit.label("Internal resistance r", [2.9, 3.9, 0]);
    let phase = 0;
    return ({ dt, t, v }) => {
      const r = inner(v);
      const half = v.d * 0.55;
      const height = 0.9 + v.a * 0.65;
      [minus, plus].forEach(({ group, slab }, i) => {
        group.position.x = -0.9 + (i ? half : -half);
        slab.scale.y = height;
        slab.position.y = 0.55 + height / 2;
      });
      liquid.color.copy(mixColor("#A7E3E8", "#FBBF77", (v.T - 25) / 60));
      const speed = (0.9 * v.a) / r / v.d;
      phase += dt * clamp(speed, 0.05, 1.2) * 0.16;
      const shown = Math.round(8 + v.c * 16);
      ions.forEach((ball, i) => {
        ball.visible = i < shown;
        const u = wrap((i % 2 ? -phase : phase) + spread(i, 0));
        const jitter = 0.02 + ((v.T - 5) / 70) * 0.05;
        ball.position.set(
          -0.9 + (u - 0.5) * 2 * (half - 0.2),
          0.65 +
            spread(i, 1) * (height - 0.2) +
            Math.sin(t * 7 + i * 2) * jitter,
          (spread(i, 2) - 0.5) * 1.2,
        );
      });
      gauge(r / 6.5);
      tag.position.y = 0.75 + clamp(r / 6.5) * 2.8;
      value(`${num(r)} Ω`);
    };
  },
};

export default function InternalResistance() {
  return <Stage lab={lab} />;
}
