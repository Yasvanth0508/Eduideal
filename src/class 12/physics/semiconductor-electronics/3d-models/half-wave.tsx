"use client";

import React from "react";
import { flow, glow, num, Stage, zigzag, type Lab } from "../../shared/lab";
import { tag } from "../../shared/optics";
import { diode } from "../../shared/solid";
import { pointerOnWire, screen, sine, TONE, transformer } from "./bench";

const PEAK = 10;
const input = (angle: number) => PEAK * sine(angle);
const output = (angle: number) => Math.max(0, input(angle));

const lab: Lab = {
  title: "Half Wave Rectifier",
  badge: "V_dc = V_m/π",
  view: { position: [-0.1, 2.95, 10.4], target: [-0.15, 2.05, 0] },
  controls: [
    {
      id: "a",
      label: "Moment in the cycle ωt",
      unit: "°",
      min: 0,
      max: 720,
      step: 10,
      initial: 90,
      modes: ["slow"],
    },
  ],
  readouts: (v, mode) =>
    mode === "slow"
      ? [
          ["Input voltage", `${num(input(v.a), 1)} V`],
          ["Diode", input(v.a) > 0.01 ? "forward biased" : "reverse biased"],
          ["Output voltage", `${num(output(v.a), 1)} V`],
        ]
      : [
          ["Average output V_m/π", `${num(PEAK / Math.PI, 1)} V of 10 V`],
          ["Output frequency", "50 Hz, like the input"],
          ["Highest efficiency", "40.6%"],
        ],
  modes: [
    {
      id: "slow",
      label: "Step by step",
      steps: [
        {
          title: "Positive half cycle",
          text: "End A of the coil is positive. The diode is forward biased and conducts. Current flows through the load, and the output follows the input.",
          equation: "A positive → diode conducts",
          set: { a: 90 },
        },
        {
          title: "Negative half cycle",
          text: "Now end A is negative. The diode is reverse biased and blocks. No current flows, so the output voltage is zero.",
          equation: "A negative → diode blocks",
          set: { a: 270 },
        },
        {
          title: "The next cycle",
          text: "The same story starts again. Each cycle gives one pulse and one gap. Move the slider to draw the curves yourself.",
          equation: "One pulse in each cycle",
          set: { a: 450 },
        },
      ],
      legend: [
        [TONE.input, "Input voltage"],
        [TONE.output, "Output voltage, current"],
        [TONE.electron, "Electrons"],
      ],
      takeaway: "One diode cuts away every negative half cycle.",
    },
    {
      id: "run",
      label: "Let it run",
      steps: [
        {
          title: "Pulsating DC",
          text: "The current through the load has only one direction now. But it comes in pulses with gaps. This is pulsating direct current.",
          equation: "V_dc = V_m/π",
        },
        {
          title: "Half is wasted",
          text: "During the gaps no energy reaches the load. So the average voltage is low, and the efficiency is at best 40.6%.",
          equation: "η = 40.6% at most",
        },
      ],
      legend: [
        [TONE.input, "Input voltage"],
        [TONE.output, "Output voltage, current"],
        [TONE.electron, "Electrons"],
      ],
      takeaway:
        "The half wave rectifier is simple and cheap, but it uses only one half of the wave.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.9, 0.2, 5.6, 2.6);
    const [high, low] = [3.35, 1.15];
    const edge = transformer(kit, [-3.55, 2.25], 2.5);
    const wire = (points: [number, number][]) =>
      kit.wire(
        points.map(([x, y]): [number, number, number] => [x, y, 0]),
        "#475569",
        0.045,
      );
    const top = wire([
      [edge, 2.95],
      [edge + 0.2, 2.95],
      [edge + 0.2, high],
      [0.05, high],
      [0.05, 2.98],
    ]);
    const bottom = wire([
      [0.05, 1.52],
      [0.05, low],
      [edge + 0.2, low],
      [edge + 0.2, 1.55],
      [edge, 1.55],
    ]);
    const part = diode(kit, [-1.35, high, 0], { size: 1.15 });
    const load = zigzag(kit, [0.05, 2.25, 0], 1.46);
    load.mesh.rotation.z = Math.PI / 2;
    kit.label("Load R_L".replace("_L", "ʟ"), [-0.62, 2.25, 0.2]);
    kit.label("Transformer", [-3.55, 0.62, 0.3]);
    const ends = [tag(kit, "A"), tag(kit, "B")];
    const state = tag(kit, "");
    const arrows = [
      pointerOnWire(kit, [-0.45, high, 0.05], 0),
      pointerOnWire(kit, [-1.3, low, 0.05], Math.PI),
    ];
    const hot = kit.halo("#FBBF24", 1.6, [0.05, 2.25, -0.1]);
    hot.userData.lift = -0.5;
    const runs = [flow(kit, top, 8), flow(kit, bottom, 7)];
    const inputScreen = screen(
      kit,
      [1.25, 2.9, 0],
      [2.7, 1.15],
      "Input",
      [-11, 11],
      TONE.input,
    );
    const outputScreen = screen(
      kit,
      [1.25, 0.72, 0],
      [2.7, 1.15],
      "Output",
      [-2, 11],
      TONE.output,
    );
    let angle = 0;
    return ({ dt, v }) => {
      angle = mode === "run" ? (angle + dt * 110) % 760 : v.a;
      const now = Math.min(720, angle);
      const u = input(now);
      const out = output(now) / PEAK;
      inputScreen(input, now);
      outputScreen(output, now);
      part.set(out);
      load.paint(glow(out * 0.42, "#64748B"));
      hot.material.opacity = 0.6 * out;
      for (const cone of arrows) cone.visible = out > 0.06;
      // Electrons run against the direction of the current.
      runs.forEach((run) => run(dt, -0.22 * out, out > 0.03));
      const positive = u > 0.2;
      const negative = u < -0.2;
      ends[0](
        [edge + 0.02, high - 0.02, 0.2],
        true,
        positive ? "A: +" : negative ? "A: −" : "A: 0",
      );
      ends[1](
        [edge + 0.02, low + 0.02, 0.2],
        true,
        positive ? "B: −" : negative ? "B: +" : "B: 0",
      );
      state(
        [-1.35, high + 0.68, 0.1],
        true,
        positive ? "forward: conducts" : "reverse: blocks",
      );
    };
  },
};

export default function HalfWave() {
  return <Stage lab={lab} />;
}
