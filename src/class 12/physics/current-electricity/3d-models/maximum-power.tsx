"use client";

import React from "react";
import {
  cell,
  clamp,
  column,
  flow,
  glow,
  INK,
  num,
  plot,
  rod,
  Stage,
  zigzag,
  type Lab,
} from "../../shared/lab";

const EMF = 12;
const run = (R: number, r: number) => {
  const current = EMF / (R + r);
  return {
    current,
    useful: current * current * R,
    lost: current * current * r,
    share: R / (R + r),
  };
};

const lab: Lab = {
  title: "The Hill of Maximum Power",
  badge: "P = ε²R / (R + r)²",
  view: { position: [0.3, 3.1, 9.5], target: [0, 1.95, 0] },
  controls: [
    {
      id: "R",
      label: "External resistance R",
      unit: "Ω",
      min: 0.1,
      max: 12,
      step: 0.1,
      initial: 0.5,
    },
    {
      id: "r",
      label: "Internal resistance r",
      unit: "Ω",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 2,
    },
  ],
  readouts: (v) => {
    const { current, useful, lost, share } = run(v.R, v.r);
    return [
      ["Current", `${num(current)} A`],
      ["Useful power in R", `${num(useful, 1)} W`],
      ["Lost inside the battery", `${num(lost, 1)} W`],
      ["Efficiency", `${num(share * 100, 0)} %`],
    ];
  },
  modes: [
    {
      id: "power",
      label: "Output power",
      steps: [
        {
          title: "Very small R",
          text: "The current is large, but most of the energy heats the battery itself. The bulb gets little.",
          set: { R: 0.5, r: 2 },
        },
        {
          title: "Climb to the top",
          text: "Raise R until it equals r. The point stands on the top of the hill.",
          equation: "P is largest when R = r",
          set: { R: 2 },
        },
        {
          title: "Down the other side",
          text: "With a large R the current becomes small, so the output falls again.",
          set: { R: 10 },
        },
        {
          title: "Another battery",
          text: "With r = 4 Ω the top moves to R = 4 Ω and becomes lower.",
          equation: "P_max = ε² / 4r = 9 W",
          set: { R: 4, r: 4 },
        },
      ],
      legend: [
        [INK.good, "Useful power"],
        [INK.heat, "Power lost in the battery"],
        [INK.current, "Output power against R"],
      ],
      takeaway:
        "A source gives its greatest output when the external resistance equals its internal resistance.",
    },
    {
      id: "efficiency",
      label: "Efficiency",
      steps: [
        {
          title: "At maximum power",
          text: "R equals r, so both use the same power. Only half of the energy is useful.",
          equation: "η = 50 %",
          set: { R: 2, r: 2 },
        },
        {
          title: "High efficiency",
          text: "Make R much larger than r. Most of the energy now goes to the bulb, although the power is small.",
          equation: "η = V / ε = R / (R + r)",
          set: { R: 12 },
        },
        {
          title: "Nearly a short circuit",
          text: "With a tiny R almost everything is wasted inside the battery.",
          set: { R: 0.3 },
        },
      ],
      legend: [
        [INK.good, "Useful power"],
        [INK.heat, "Power lost in the battery"],
        [INK.voltage, "Efficiency against R"],
      ],
      takeaway: "Maximum power and maximum efficiency are different goals.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-2, 0, 4.6, 2.2);
    const bulb = kit.bulb([-2.5, 3, 0]);
    const wire = kit.wire([
      [-1.62, 0.75, 0],
      [-0.75, 0.75, 0],
      [-0.75, 3.02, 0],
      [-3.95, 3.02, 0],
      [-3.95, 0.75, 0],
      [-3.3, 0.75, 0],
    ]);
    kit.box(
      [2.5, 0.95, 0.9],
      kit.material(INK.gold, { opacity: 0.2 }),
      [-2.35, 0.78, 0],
    );
    cell(kit, [-2.85, 0.75, 0], { size: 0.72 });
    const inner = zigzag(
      kit,
      [-1.75, 0.75, 0],
      0.8,
      INK.steel,
      undefined,
      0.05,
    );
    kit.label("Battery with r", [-2.35, 0.12, 0.5], { tone: INK.gold });
    kit.label("Load R", [-2.5, 4.05, 0], { tone: INK.good });
    const electrons = flow(kit, wire, 20);
    const useful = column(kit, [-2.85, 1.45, 0.1], 1.1, INK.good, 0.17);
    const lost = column(kit, [-1.9, 1.45, 0.1], 1.1, INK.heat, 0.17);
    kit.text("useful", 0.62, INK.good, [-2.85, 1.35, 0.5]);
    kit.text("lost", 0.62, INK.heat, [-1.9, 1.35, 0.5]);
    const power = mode === "power";
    const graph = plot(
      kit,
      [0.45, 0.75, 0],
      3.4,
      2.75,
      [
        "External resistance R (Ω)",
        power ? "Output power (W)" : "Efficiency (%)",
      ],
      [0, 12],
      [0, power ? 38 : 100],
    );
    const trace = graph.curve(power ? INK.current : INK.voltage, 0.055);
    const dot = graph.dot(INK.gold, 0.16);
    const mark = rod(kit, "#94A3B8", 0.02, graph.group);
    const tag = kit.group([0, 0, 0], graph.group);
    const top = kit.label("", [0, 0, 0.1], { parent: tag, tone: INK.gold });
    return ({ dt, v }) => {
      const state = run(v.R, v.r);
      const height = (R: number) =>
        power ? run(R, v.r).useful : run(R, v.r).share * 100;
      trace(height, v.r.toFixed(2));
      dot(v.R, height(v.R));
      const peak = graph.place(v.r, height(v.r));
      mark(graph.place(v.r, 0), peak);
      tag.position.set(
        peak[0] + (power ? 0.65 : 0.75),
        peak[1] + (power ? 0.32 : -0.42),
        0,
      );
      top(power ? `R = r: ${num(height(v.r), 1)} W` : "R = r: 50 %");
      electrons(dt, state.current * 0.028);
      useful(state.useful / 40);
      lost(state.lost / 40);
      bulb.set(clamp(state.useful / 20));
      inner.paint(glow(state.lost / 75));
    };
  },
};

export default function MaximumPower() {
  return <Stage lab={lab} />;
}
