"use client";

import React from "react";
import { ABOUT } from "./about";
import type { V3 } from "../../electrochemistry/3d-models/kit";
import { Stage, type Lab } from "../../electrochemistry/3d-models/stage";
import { grow } from "../../biomolecules/3d-models/mol";
import { pace } from "../../electrochemistry/3d-models/reaction";
import { board, gauge, rule, swarm, tube, TONE } from "./parts";

/** Illustrative first order reaction, starting at 1.00 mol L⁻¹. */
const K = 0.04;
const END = 60;
const COUNT = 36;
const HALF = Math.LN2 / K;
const left = (time: number) => Math.exp(-K * time);
const W = 3.9;
const H = 2.6;
const spot = (time: number, value: number, z = 0.02): V3 => [
  (time / END) * W,
  value * H,
  z,
];

const graph = {
  position: [2.75, 2.6, 7.4] as V3,
  target: [2.65, 1.85, 0] as V3,
};
const legend: [string, string][] = [
  [TONE.reactant, "Reactant R"],
  [TONE.product, "Product P"],
];

export const lab: Lab = {
  title: "Rate of Reaction",
  badge: "1.2–2.5 · R → P",
  view: { position: [0.3, 3.6, 10.2], target: [0.25, 1.75, 0] },
  controls: [
    {
      id: "time",
      label: "Time",
      unit: "s",
      min: 0,
      max: END,
      step: 1,
      initial: 0,
      display: (value) => value.toFixed(0),
    },
  ],
  readouts: ({ time }, mode) => [
    ["[R]", `${left(time).toFixed(2)} mol L⁻¹`],
    ["[P]", `${(1 - left(time)).toFixed(2)} mol L⁻¹`],
    ...(mode === "half"
      ? ([["Half-lives passed", (time / HALF).toFixed(1)]] as [
          string,
          string,
        ][])
      : ([
          [
            "Average rate from 0 s",
            time < 1
              ? "Needs an interval"
              : `${((1 - left(time)) / time).toFixed(3)} mol L⁻¹ s⁻¹`,
          ],
          ["Rate at this moment", `${(K * left(time)).toFixed(3)} mol L⁻¹ s⁻¹`],
        ] as [string, string][])),
  ],
  modes: [
    {
      id: "beaker",
      label: "Rate",
      steps: [
        {
          title: "Only reactant at the start",
          text: "Every ball in the beaker is reactant R. No product has formed yet.",
          equation: "R → P",
          set: { time: 0 },
        },
        {
          title: "R falls, P rises",
          text: "Blue molecules turn red one by one. The blue curve goes down while the red curve goes up by the same amount.",
          set: { time: 20 },
        },
        {
          title: "Average rate",
          text: "Join two points on the curve. The slope of this straight line gives the average rate over that interval. The minus sign keeps the rate positive because [R] is falling.",
          equation: "Average rate = −Δ[R]/Δt = +Δ[P]/Δt",
          set: { time: 40 },
          view: graph,
        },
        {
          title: "Instantaneous rate",
          text: "The gold line just touches the curve at one moment. Its slope gives the rate at that instant. Move the time slider and watch it tilt.",
          equation: "Rate = −d[R]/dt = +d[P]/dt",
          set: { time: 12 },
          view: graph,
        },
        {
          title: "The reaction slows down",
          text: "Few blue molecules are left, so fewer react each second. The curve flattens and the tangent is almost level.",
          set: { time: 60 },
        },
      ],
      legend: [...legend, ["#E9A20B", "Slope of the curve"]],
      takeaway:
        "Rate is the change in concentration per unit time. Its unit is mol L⁻¹ s⁻¹ and it is always positive.",
    },
    {
      id: "half",
      label: "First order",
      steps: [
        {
          title: "Start with all of R",
          text: "In a first order reaction the rate depends on the concentration of only one reactant.",
          equation: "Rate = k[R]",
          set: { time: 0 },
        },
        {
          title: "One half-life",
          text: "After 17 s half of the reactant is left. This time is the half-life.",
          equation: "t½ = 0.693 / k",
          set: { time: HALF },
        },
        {
          title: "Two half-lives",
          text: "The next half takes the same 17 s. One quarter is left.",
          set: { time: 2 * HALF },
        },
        {
          title: "Three half-lives",
          text: "One eighth is left. The half-life stays the same however much reactant you begin with.",
          set: { time: 3 * HALF },
        },
      ],
      legend,
      takeaway:
        "A first order reaction loses the same fraction in equal times: 1, ½, ¼, ⅛.",
    },
  ],
  build(kit, mode) {
    const X = -2.75;
    kit.beaker([X, 0, 0], 1.35, 2.9, "#BFE0F7", 2.35);
    const mix = swarm(
      kit,
      [X, 0, 0],
      1.27,
      2.35,
      Array.from({ length: COUNT }, () => TONE.reactant),
    );
    const axes = board(kit, [0.45, 0.62, 0], W, H, ["Time", "Concentration"]);
    const times = Array.from({ length: 31 }, (_, i) => (i / 30) * END);
    tube(
      kit,
      times.map((s) => spot(s, left(s))),
      TONE.reactant,
      0.05,
      axes,
    );
    if (mode === "beaker") {
      tube(
        kit,
        times.map((s) => spot(s, 1 - left(s))),
        TONE.product,
        0.05,
        axes,
      );
    }
    const now = kit.ion("", TONE.reactant, 0.13, axes);
    const made = kit.ion("", TONE.product, 0.13, axes);
    const chord = rule(kit, "#E9A20B", axes, 0.07);
    const across = rule(kit, "#94A3B8", axes);
    const down = rule(kit, "#94A3B8", axes);
    const tangent = rule(kit, "#E9A20B", axes, 0.07);
    kit.label("Δt", spot(24, left(40) - 0.09), {
      parent: axes,
      steps: mode === "beaker" ? [2] : [],
    });
    kit.label("Δ[R]", spot(3.4, 0.58), {
      parent: axes,
      steps: mode === "beaker" ? [2] : [],
    });
    kit.label("[R]", spot(47, 0.31), { parent: axes, tone: TONE.reactant });
    if (mode === "beaker")
      kit.label("[P]", spot(47, 0.98), { parent: axes, tone: TONE.product });

    const bars =
      mode === "half"
        ? [0, 1, 2, 3].map((n) => {
            const x = spot(n * HALF, 0)[0] + 0.45;
            const set = gauge(kit, [x, 0.62, 0.55], 2.6, TONE.reactant, 0.17);
            if (n)
              kit.label(["1", "½", "¼", "⅛"][n], [
                x,
                0.95 + 2.6 * 0.5 ** n,
                0.6,
              ]);
            return set;
          })
        : [];

    const clock = pace(9);
    return ({ dt, v, step }) => {
      const time = clock(v.time, dt);
      mix.move(dt, 0.95);
      const changed = (1 - left(time)) * COUNT;
      mix.items.forEach(({ paint }, i) =>
        paint(i < changed - 0.5 ? TONE.product : TONE.reactant),
      );
      now.position.set(...spot(time, left(time), 0.12));
      made.position.set(...spot(time, 1 - left(time), 0.12));
      grow(made, mode === "beaker" ? 1 : 0);

      const average = mode === "beaker" && step === 2;
      chord(spot(0, 1, 0.1), spot(time, left(time), 0.1), average);
      across(spot(0, left(time), 0.06), spot(time, left(time), 0.06), average);
      down(spot(0, 1, 0.06), spot(0, left(time), 0.06), average);
      const slope = -K * left(time);
      const reach = Math.min(13, 0.5 / Math.abs(slope));
      const from = Math.max(0, time - reach);
      const to = Math.min(END, time + reach);
      tangent(
        spot(from, left(time) + slope * (from - time), 0.1),
        spot(to, left(time) + slope * (to - time), 0.1),
        mode === "beaker" && step >= 3,
      );
      bars.forEach((set, n) => set(time >= n * HALF - 0.4 ? 0.5 ** n : 0));
    };
  },
};

export default function ReactionRate() {
  return <Stage lab={lab} about={ABOUT["reaction-rate"]} />;
}
