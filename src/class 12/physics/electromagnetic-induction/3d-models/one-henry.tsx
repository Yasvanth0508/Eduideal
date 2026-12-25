"use client";

import React from "react";
import { INK, num, plot, Stage, vector, type Lab } from "../../shared/lab";
import { currentCoil } from "../../shared/coils";

const RISE = 2;
const REST = 1;
const CYCLE = RISE * 2 + REST * 2;
/** Current as a share of its peak, and its change per second. */
const wave = (t: number): [current: number, change: number] =>
  t < RISE
    ? [t / RISE, 1]
    : t < RISE + REST
      ? [1, 0]
      : t < CYCLE - REST
        ? [1 - (t - RISE - REST) / RISE, -1]
        : [0, 0];
const controls: Lab["controls"] = [
  {
    id: "r",
    label: "Rate of change of the current",
    unit: "A/s",
    min: 0.5,
    max: 2,
    step: 0.25,
    initial: 1,
  },
  {
    id: "l",
    label: "Inductance",
    unit: "H",
    min: 0.5,
    max: 2,
    step: 0.25,
    initial: 1,
  },
];
const lab: Lab = {
  title: "What Does One Henry Mean?",
  badge: "1 H = 1 V per 1 A/s",
  view: { position: [0.4, 3.1, 9.3], target: [0, 2.05, 0] },
  controls,
  readouts: (v, mode) => [
    [
      mode === "self" ? "Self inductance L" : "Mutual inductance M",
      `${num(v.l, 2)} H`,
    ],
    [
      "Size of the emf",
      `${num(v.l, 2)} × ${num(v.r, 2)} = ${num(v.l * v.r, 2)} V`,
    ],
  ],
  modes: [
    {
      id: "self",
      label: "One coil: L",
      steps: [
        {
          title: "One ampere more each second",
          text: "The current grows steadily by 1 A in each second. The coil answers with a steady emf of 1 V. So its self inductance is 1 henry.",
          equation: "1 H = 1 V / (1 A/s)",
          set: { r: 1, l: 1 },
        },
        {
          title: "Current steady, emf zero",
          text: "At the top the current is large but constant. There the emf is zero.",
          set: { r: 1, l: 1 },
        },
        {
          title: "Current falls",
          text: "On the way down the emf has the other sign.",
          equation: "ε = −L dI/dt",
          set: { r: 2, l: 1 },
        },
        {
          title: "A coil of 2 H",
          text: "The same change of current now gives twice the emf.",
          set: { r: 1, l: 2 },
        },
      ],
      legend: [
        [INK.current, "Current I"],
        [INK.voltage, "Induced emf ε"],
        [INK.magnetic, "Field of the coil"],
      ],
      takeaway:
        "The inductance tells how many volts you get for a change of one ampere per second.",
    },
    {
      id: "mutual",
      label: "Two coils: M",
      steps: [
        {
          title: "Current here, emf there",
          text: "The current changes in the primary coil. The meter is joined to the secondary coil.",
          equation: "ε₂ = −M dI₁/dt",
          set: { r: 1, l: 1 },
        },
        {
          title: "One henry again",
          text: "1 V in the secondary coil for 1 A/s in the primary coil means M = 1 H.",
          equation: "1 H = 1 V / (1 A/s)",
          set: { r: 1, l: 1 },
        },
        {
          title: "Change it faster",
          text: "Twice the rate gives twice the emf.",
          set: { r: 2, l: 1 },
        },
      ],
      legend: [
        [INK.current, "Primary current I₁"],
        [INK.voltage, "Emf ε₂ in the secondary coil"],
        ["#0E9AA7", "Secondary coil"],
      ],
      takeaway:
        "L belongs to one coil, M belongs to a pair of coils. Both are measured in henry.",
    },
  ],
  build(kit, mode) {
    const mutual = mode === "mutual";
    kit.shadow(-2.2, 0, 4, 2.4);
    const coil = currentCoil(
      kit,
      [mutual ? -3.05 : -2.2, 3, 0],
      0.7,
      mutual ? 1.2 : 2.4,
      mutual ? 5 : 8,
      { count: 16 },
    );
    const second = mutual
      ? currentCoil(kit, [-1.35, 3, 0], 0.7, 1.2, 5, {
          count: 14,
          color: "#0E9AA7",
        })
      : null;
    const field = [-0.32, 0, 0.32].map((y) => ({
      y,
      draw: vector(kit, INK.magnetic, 0.04),
    }));
    const meter = kit.meter([mutual ? -1.35 : -2.2, 1.15, 0.2]);
    const middle = mutual ? -1.35 : -2.2;
    const half = mutual ? 0.6 : 1.2;
    for (const side of [-1, 1])
      kit.wire(
        [
          [middle + side * half, 3, 0.7],
          [middle + side * half, 1.9, 0.7],
          [middle + side * 0.45, 1.75, 0.3],
          [middle + side * 0.45, 1.5, 0.2],
        ],
        mutual ? "#0E9AA7" : INK.copper,
        0.035,
      );
    kit.label(mutual ? "Primary" : "Coil", [mutual ? -3.05 : -2.2, 4.1, 0], {
      tone: INK.current,
    });
    if (mutual) kit.label("Secondary", [-1.35, 4.1, 0], { tone: "#0E9AA7" });
    const top = plot(
      kit,
      [0.7, 2.65, 0],
      3,
      1.25,
      ["Time", "Current (A)"],
      [0, CYCLE],
      [0, 4.4],
    );
    const bottom = plot(
      kit,
      [0.7, 0.5, 0],
      3,
      1.25,
      ["", "Emf (V)"],
      [0, CYCLE],
      [-4.3, 4.3],
    );
    const guides = [top.curve("#F3B4B8", 0.02), bottom.curve("#C4B5FD", 0.02)];
    const traces = [
      top.curve(INK.current, 0.04),
      bottom.curve(INK.voltage, 0.04),
    ];
    const dots = [top.dot(INK.current, 0.11), bottom.dot(INK.voltage, 0.11)];
    let clock = 0;
    return ({ dt, v }) => {
      clock += dt;
      if (clock > CYCLE) clock = 0;
      const [share, change] = wave(clock);
      const peak = v.r * RISE;
      const e = -change * v.r * v.l;
      const current = (t: number) => wave(t)[0] * peak;
      const emf = (t: number) => -wave(t)[1] * v.r * v.l;
      const key = `${v.r.toFixed(2)}|${v.l.toFixed(2)}`;
      guides[0](current, key);
      guides[1](emf, key);
      traces[0](current, key, clock);
      traces[1](emf, key, clock);
      dots[0](clock, share * peak);
      dots[1](clock, e);
      coil.run(dt, share * peak * 0.05, share > 0.01);
      second?.run(dt, e * 0.04, Math.abs(e) > 0.01);
      const reach = (share * peak) / 4;
      field.forEach(({ y, draw }) =>
        draw(
          [-2.2 - 0.3 - reach * 1.4, 3 + y, 0],
          [-2.2 + 0.3 + reach * 1.4, 3 + y, 0],
          share > 0.02,
        ),
      );
      meter.set(`${e < 0 ? "−" : ""}${num(Math.abs(e), 2)} V`);
    };
  },
};

export default function OneHenry() {
  return <Stage lab={lab} />;
}
