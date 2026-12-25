"use client";

import React from "react";
import { cell, clamp, INK, num, Stage, type Lab } from "../../shared/lab";

const VOLTS = 12;
const list = (v: Record<string, number>) => [v.c1, v.c2, v.c3];
const SUB = "₁₂₃";
const TONES = ["#F59E0B", "#0E9AA7", "#8B5CF6"];
const solve = (mode: string, v: Record<string, number>) => {
  const c = list(v);
  const total =
    mode === "series"
      ? 1 / (1 / c[0] + 1 / c[1] + 1 / c[2])
      : c[0] + c[1] + c[2];
  const charge = c.map((value) =>
    mode === "series" ? total * VOLTS : value * VOLTS,
  );
  return { c, total, charge, volts: c.map((value, i) => charge[i] / value) };
};

const lab: Lab = {
  title: "Capacitors in Series and Parallel",
  badge: "Same Q or same V",
  view: { position: [0.4, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [1, 2, 3].map((n, i) => ({
    id: `c${n}`,
    label: `Capacitance C${SUB[i]}`,
    unit: "µF",
    min: 1,
    max: 8,
    step: 0.5,
    initial: [2, 3, 6][i],
  })),
  readouts: (v, mode) => {
    const { total, charge, volts } = solve(mode, v);
    return [
      ["Total capacitance", `${num(total)} µF`],
      ["Charges", charge.map((q) => num(q, 1)).join(", ") + " µC"],
      ["Voltages", volts.map((x) => num(x, 1)).join(", ") + " V"],
    ];
  },
  modes: [
    {
      id: "series",
      label: "Series",
      steps: [
        {
          title: "One after the other",
          text: "The battery moves charge onto the outer plates only. The inner plates get their charge from each other. So every capacitor holds the same charge.",
          equation: "q₁ = q₂ = q₃ = q",
          set: { c1: 2, c2: 3, c3: 6 },
        },
        {
          title: "The voltage is shared",
          text: "The tall columns show the voltages. The smallest capacitor takes the largest share.",
          equation: "V = q/C₁ + q/C₂ + q/C₃",
        },
        {
          title: "The total is small",
          text: "Three gaps in a row act like one wide gap.",
          equation: "1/C_s = 1/C₁ + 1/C₂ + 1/C₃ = 1, so C_s = 1 µF",
        },
        {
          title: "Equal capacitors",
          text: "Three equal capacitors share the voltage equally. The total is one third of one of them.",
          set: { c1: 6, c2: 6, c3: 6 },
        },
      ],
      legend: [
        [INK.positive, "Positive plate"],
        [INK.negative, "Negative plate"],
        [INK.voltage, "Voltage"],
      ],
      takeaway:
        "Series: same charge, shared voltage. The total is smaller than the smallest capacitor.",
    },
    {
      id: "parallel",
      label: "Parallel",
      steps: [
        {
          title: "Side by side",
          text: "All upper plates are joined and all lower plates are joined. So each capacitor has the full 12 V.",
          equation: "V₁ = V₂ = V₃ = V",
          set: { c1: 2, c2: 3, c3: 6 },
        },
        {
          title: "The charge is shared",
          text: "The largest capacitor takes the most charge.",
          equation: "q = C₁V + C₂V + C₃V",
        },
        {
          title: "Areas add up",
          text: "Joined plates act like one large plate, so the capacitances add.",
          equation: "C = C₁ + C₂ + C₃ = 11 µF",
        },
      ],
      legend: [
        [INK.positive, "Positive plate"],
        [INK.negative, "Negative plate"],
        [INK.voltage, "Voltage"],
      ],
      takeaway:
        "Parallel: same voltage, shared charge. The total is larger than the largest capacitor.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 2.8);
    const series = mode === "series";
    const names = TONES.map((tone, i) =>
      kit.label("", [0, 0, 0], {
        parent: kit.group([(i - 1) * 2.3, series ? 3.95 : 3.75, 0]),
        tone,
      }),
    );
    if (series) {
      const X = [-2.3, 0, 2.3];
      const Y = 2.75;
      const units = X.map((x) => {
        const plus = kit.box([0.09, 1, 1.2], kit.material(INK.positive), [
          x - 0.2,
          Y,
          0,
        ]);
        const minus = kit.box([0.09, 1, 1.2], kit.material(INK.negative), [
          x + 0.2,
          Y,
          0,
        ]);
        const dots = [0, 1].map((k) =>
          Array.from({ length: 8 }, () =>
            kit.ion(k ? "−" : "+", k ? INK.negative : INK.positive, 0.09),
          ),
        );
        const bar = kit.cylinder(0.2, 1, kit.material(INK.voltage), [
          x,
          1.2,
          0,
        ]);
        kit.cylinder(0.32, 0.05, kit.metal(INK.steel), [x, 1.12, 0]);
        return {
          x,
          plus,
          minus,
          dots,
          bar,
          tag: kit.label("", [0, 0, 0], {
            parent: kit.group([x + 0.66, 1.35, 0]),
            tone: INK.voltage,
          }),
        };
      });
      const lead = (from: number, to: number) => {
        const rod = kit.cylinder(0.04, to - from, kit.material("#475569"), [
          (from + to) / 2,
          Y,
          0,
        ]);
        rod.rotation.z = Math.PI / 2;
      };
      lead(-2.05, -0.25);
      lead(0.25, 2.05);
      kit.wire([
        [-2.55, Y, 0],
        [-3.7, Y, 0],
        [-3.7, 0.42, 0],
        [-0.7, 0.42, 0],
      ]);
      kit.wire([
        [2.55, Y, 0],
        [3.7, Y, 0],
        [3.7, 0.42, 0],
        [0.7, 0.42, 0],
      ]);
      cell(kit, [0, 0.42, 0], { size: 0.9, flip: true });
      return ({ v }) => {
        const { c, charge, volts } = solve(mode, v);
        const shown = clamp(Math.round(charge[0] / 4) + 1, 1, 8);
        units.forEach(({ x, plus, minus, dots, bar, tag }, i) => {
          const tall = 0.45 + c[i] * 0.155;
          plus.scale.y = minus.scale.y = tall;
          dots.forEach((set, k) =>
            set.forEach((ball, j) => {
              ball.visible = j < shown;
              ball.position.set(
                x + (k ? 0.26 : -0.26),
                Y + ((j + 0.5) / shown - 0.5) * tall * 0.85,
                0.35 - (j % 2) * 0.5,
              );
            }),
          );
          bar.scale.y = Math.max(0.02, volts[i] * 0.085);
          bar.position.y = 1.14 + bar.scale.y / 2;
          tag(`${num(volts[i], 1)} V`);
          names[i](`C${SUB[i]} = ${num(c[i], 1)} µF`);
        });
      };
    }
    const X = [-2.3, 0, 2.3];
    const units = X.map((x) => {
      const plus = kit.box([1, 0.1, 1.3], kit.material(INK.positive), [
        x,
        2.75,
        0,
      ]);
      const minus = kit.box([1, 0.1, 1.3], kit.material(INK.negative), [
        x,
        2.15,
        0,
      ]);
      const dots = [0, 1].map((k) =>
        Array.from({ length: 13 }, () =>
          kit.ion(k ? "−" : "+", k ? INK.negative : INK.positive, 0.09),
        ),
      );
      kit.cylinder(0.035, 0.6, kit.material("#475569"), [x, 3.05, 0]);
      kit.cylinder(0.035, 0.7, kit.material("#475569"), [x, 1.8, 0]);
      return {
        x,
        plus,
        minus,
        dots,
        tag: kit.label("", [x, 1.1, 0], { tone: INK.positive }),
      };
    });
    kit.wire([
      [2.3, 3.35, 0],
      [-3.8, 3.35, 0],
      [-3.8, 0.42, 0],
      [-0.7, 0.42, 0],
    ]);
    kit.wire([
      [-2.3, 1.45, 0],
      [3.8, 1.45, 0],
      [3.8, 0.42, 0],
      [0.7, 0.42, 0],
    ]);
    cell(kit, [0, 0.42, 0], { size: 0.9, flip: true });
    return ({ v }) => {
      const { c, charge } = solve(mode, v);
      units.forEach(({ x, plus, minus, dots, tag }, i) => {
        const wide = 0.45 + c[i] * 0.19;
        plus.scale.x = minus.scale.x = wide;
        const shown = clamp(Math.round(charge[i] / 7), 1, 13);
        dots.forEach((set, k) =>
          set.forEach((ball, j) => {
            ball.visible = j < shown;
            ball.position.set(
              x + ((j + 0.5) / shown - 0.5) * wide * 0.9,
              k ? 2.08 : 2.82,
              0.5 - (j % 3) * 0.4,
            );
          }),
        );
        names[i](`C${SUB[i]} = ${num(c[i], 1)} µF`);
        tag(`q${SUB[i]} = ${num(charge[i], 0)} µC`);
      });
    };
  },
};

export default function CapacitorCombinations() {
  return <Stage lab={lab} />;
}
