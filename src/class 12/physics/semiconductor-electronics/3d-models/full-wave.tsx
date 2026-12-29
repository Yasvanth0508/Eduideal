"use client";

import React from "react";
import { flow, glow, num, Stage, zigzag, type Lab } from "../../shared/lab";
import { tag } from "../../shared/optics";
import { diode } from "../../shared/solid";
import { pointerOnWire, screen, sine, TONE, transformer } from "./bench";

const PEAK = 10;
const input = (angle: number) => PEAK * sine(angle);
const output = (angle: number) => Math.abs(input(angle));

const lab: Lab = {
  title: "Full Wave Rectifier",
  badge: "V_dc = 2V_m/π",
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
          [
            "Conducting diode",
            Math.abs(input(v.a)) < 0.01 ? "none" : input(v.a) > 0 ? "D₁" : "D₂",
          ],
          [
            "Blocking diode",
            Math.abs(input(v.a)) < 0.01 ? "both" : input(v.a) > 0 ? "D₂" : "D₁",
          ],
          ["Output voltage", `${num(output(v.a), 1)} V`],
        ]
      : [
          [
            "Average output 2V_m/π",
            `${num((2 * PEAK) / Math.PI, 1)} V of 10 V`,
          ],
          ["Output frequency", "100 Hz for 50 Hz input"],
          ["Highest efficiency", "81.2%"],
        ],
  modes: [
    {
      id: "slow",
      label: "Step by step",
      steps: [
        {
          title: "Positive half cycle: D₁ works",
          text: "The centre tap divides the coil into two halves. Now A is positive and B is negative. D₁ conducts, D₂ blocks. The current flows through the load to the centre tap.",
          equation: "A positive → D₁ conducts",
          set: { a: 90 },
        },
        {
          title: "Negative half cycle: D₂ works",
          text: "The coil has changed its poles. B is positive, so D₂ conducts and D₁ blocks. Look at the load: the current has the same direction as before.",
          equation: "B positive → D₂ conducts",
          set: { a: 270 },
        },
        {
          title: "No gaps",
          text: "The two diodes take turns. Every half cycle gives a pulse, so there are two pulses in each cycle.",
          equation: "f_out = 2f",
          set: { a: 630 },
        },
      ],
      legend: [
        [TONE.input, "Voltage of A against the centre tap"],
        [TONE.output, "Output voltage, current"],
        [TONE.electron, "Electrons"],
      ],
      takeaway:
        "Two diodes work in turn. The current in the load never changes its direction.",
    },
    {
      id: "run",
      label: "Let it run",
      steps: [
        {
          title: "Both halves are used",
          text: "Watch how the current jumps from the upper to the lower diode, while the load always gets the same direction.",
          equation: "V_dc = 2V_m/π",
        },
        {
          title: "Twice as good",
          text: "The average voltage is twice that of the half wave rectifier, and the efficiency rises to 81.2%. The price is one more diode and a coil with a centre tap.",
          equation: "η = 81.2% at most",
        },
      ],
      legend: [
        [TONE.input, "Voltage of A against the centre tap"],
        [TONE.output, "Output voltage, current"],
        [TONE.electron, "Electrons"],
      ],
      takeaway:
        "The output is still pulsating, but without gaps. A filter can now make it smooth.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.9, 0.2, 5.6, 2.6);
    const [high, mid, low] = [3.55, 2.15, 0.75];
    const edge = transformer(kit, [-3.6, mid], 2.7);
    const wire = (points: [number, number][]) =>
      kit.wire(
        points.map(([x, y]): [number, number, number] => [x, y, 0]),
        "#475569",
        0.045,
      );
    const node = 0.1;
    const upper = wire([
      [edge, 2.95],
      [edge + 0.18, 2.95],
      [edge + 0.18, high],
      [node, high],
      [node, mid + 0.03],
    ]);
    const lower = wire([
      [edge, 1.35],
      [edge + 0.18, 1.35],
      [edge + 0.18, low],
      [node, low],
      [node, mid - 0.03],
    ]);
    const right = wire([
      [node, mid],
      [-0.2, mid],
      [-0.52, mid],
    ]);
    const left = wire([
      [-1.88, mid],
      [-2.3, mid],
      [edge, mid],
    ]);
    const joint = kit.ion("", "#475569", 0.09);
    joint.position.set(node, mid, 0);
    const parts = [
      diode(kit, [-1.3, high, 0], { size: 1.1 }),
      diode(kit, [-1.3, low, 0], { size: 1.1 }),
    ];
    const load = zigzag(kit, [-1.2, mid, 0], 1.36);
    kit.label("Load", [-1.2, mid - 0.42, 0.2]);
    kit.label("Centre tap", [edge + 0.42, mid + 0.28, 0.25]);
    const names = [tag(kit, ""), tag(kit, "")];
    const ends = [tag(kit, "A"), tag(kit, "B")];
    const arrows = [
      pointerOnWire(kit, [-0.45, high, 0.05], 0),
      pointerOnWire(kit, [-0.45, low, 0.05], 0),
      pointerOnWire(kit, [-0.32, mid, 0.05], Math.PI),
      pointerOnWire(kit, [-2.1, mid, 0.05], Math.PI),
    ];
    const hot = kit.halo("#FBBF24", 1.6, [-1.2, mid, -0.1]);
    hot.userData.lift = -0.5;
    const runs = [upper, lower, right, left].map((line, i) =>
      flow(kit, line, i < 2 ? 9 : 2),
    );
    const inputScreen = screen(
      kit,
      [1.35, 2.9, 0],
      [2.65, 1.15],
      "Input at A",
      [-11, 11],
      TONE.input,
    );
    const outputScreen = screen(
      kit,
      [1.35, 0.72, 0],
      [2.65, 1.15],
      "Output",
      [-2, 11],
      TONE.output,
    );
    let angle = 0;
    return ({ dt, v }) => {
      angle = mode === "run" ? (angle + dt * 110) % 760 : v.a;
      const now = Math.min(720, angle);
      const u = input(now) / PEAK;
      const out = Math.abs(u);
      inputScreen(input, now);
      outputScreen(output, now);
      const shares = [Math.max(0, u), Math.max(0, -u)];
      parts.forEach((part, i) => part.set(shares[i]));
      load.paint(glow(out * 0.42, "#64748B"));
      hot.material.opacity = 0.6 * out;
      arrows.forEach(
        (cone, i) => (cone.visible = (i < 2 ? shares[i] : out) > 0.06),
      );
      // Electrons run against the direction of the current.
      runs.forEach((run, i) => {
        const share = i < 2 ? shares[i] : out;
        run(dt, (i < 2 ? -0.2 : -0.9) * share, share > 0.03);
      });
      names[0](
        [-1.3, high + 0.6, 0.1],
        true,
        shares[0] > 0.02 ? "D₁ conducts" : "D₁ blocks",
      );
      names[1](
        [-1.3, low - 0.6, 0.1],
        true,
        shares[1] > 0.02 ? "D₂ conducts" : "D₂ blocks",
      );
      const sign = (value: number) =>
        value > 0.02 ? "+" : value < -0.02 ? "−" : "0";
      ends[0]([edge + 0.05, high, 0.2], true, `A: ${sign(u)}`);
      ends[1]([edge + 0.05, low, 0.2], true, `B: ${sign(-u)}`);
    };
  },
};

export default function FullWave() {
  return <Stage lab={lab} />;
}
