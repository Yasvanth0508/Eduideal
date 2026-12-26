"use client";

import React from "react";
import { clamp, flow, num, plot, Stage, type Lab } from "../../shared/lab";
import { tag } from "../../shared/optics";
import { diode, source } from "../../shared/solid";

/** Both halves of the graph have their own scale, as in every textbook. */
const FORWARD = { volts: 1, amps: 30 };
const REVERSE = { volts: 60, amps: 100 };
const BREAK = 50;
const milli = (volts: number, knee: number) =>
  5 * Math.exp((volts - knee) / 0.045);
const micro = (volts: number, leak: number) =>
  leak * (1 - Math.exp(-volts / 1.6) + Math.exp((volts - BREAK) / 1.1));
const curve = (x: number, knee: number, leak: number) =>
  x >= 0
    ? milli(x * FORWARD.volts, knee) / FORWARD.amps
    : -micro(-x * REVERSE.volts, leak) / REVERSE.amps;

const lab: Lab = {
  title: "The Curve of a Diode",
  badge: "V-I characteristic",
  view: { position: [0.2, 2.9, 9.5], target: [0, 2.05, 0] },
  controls: [
    {
      id: "f",
      label: "Forward voltage",
      unit: "V",
      min: 0,
      max: 0.78,
      step: 0.01,
      initial: 0,
      modes: ["forward"],
      display: (value) => num(value, 2),
    },
    {
      id: "r",
      label: "Reverse voltage",
      unit: "V",
      min: 0,
      max: 52,
      step: 1,
      initial: 0,
      modes: ["reverse"],
    },
    {
      id: "g",
      label: "Diode",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["forward"],
      display: (value) => (value ? "germanium" : "silicon"),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "reverse") {
      const current = micro(v.r, 10);
      return [
        [
          "Reverse current",
          `${num(Math.min(current, 100), 0)} μA${current > 100 ? " and more" : ""}`,
        ],
        ["Region", v.r >= 48 ? "breakdown" : "saturation, nearly constant"],
        ["Breakdown voltage here", "50 V"],
      ];
    }
    const knee = v.g > 0.5 ? 0.3 : 0.7;
    const current = milli(v.f, knee);
    return [
      ["Knee voltage", `${knee} V`],
      [
        "Forward current",
        current > 30 ? "more than 30 mA" : `${num(current, 1)} mA`,
      ],
      [
        "Dynamic resistance ΔV/ΔI",
        current < 0.05
          ? "very large"
          : `${num(45 / current, current > 5 ? 1 : 0)} Ω`,
      ],
    ];
  },
  modes: [
    {
      id: "forward",
      label: "Forward bias",
      steps: [
        {
          title: "Below the knee",
          text: "The p-side is positive. Increase the voltage slowly from zero. The point moves to the right, but the current stays almost zero: the barrier is still too high.",
          set: { f: 0.45, g: 0 },
        },
        {
          title: "The knee",
          text: "At about 0.7 V the silicon diode begins to conduct. The curve bends upwards like a knee. This is the knee voltage.",
          equation: "Silicon: about 0.7 V",
          set: { f: 0.7, g: 0 },
        },
        {
          title: "Steep rise",
          text: "Now a very small extra voltage gives a large extra current. So the dynamic resistance of the diode is only a few ohms.",
          equation: "r_d = ΔV/ΔI",
          set: { f: 0.77, g: 0 },
        },
        {
          title: "Germanium starts earlier",
          text: "The pale curve belongs to a germanium diode. Its barrier is lower, so it conducts from about 0.3 V.",
          equation: "Germanium: about 0.3 V",
          set: { f: 0.33, g: 1 },
        },
      ],
      legend: [
        ["#C0222E", "Curve of silicon"],
        ["#7C3AED", "Curve of germanium"],
        ["#0EA5E9", "Present state"],
      ],
      takeaway:
        "In forward bias nothing happens below the knee voltage. Above it the current rises exponentially.",
    },
    {
      id: "reverse",
      label: "Reverse bias",
      steps: [
        {
          title: "A tiny constant current",
          text: "The battery is turned round. Only the few minority carriers cross. The current is some microampere and does not grow when the voltage grows. It is the reverse saturation current.",
          equation: "I_s: some μA",
          set: { r: 20 },
        },
        {
          title: "Still the same",
          text: "Even at 40 V all minority carriers were already collected. More voltage cannot collect more of them.",
          set: { r: 40 },
        },
        {
          title: "Breakdown",
          text: "At the breakdown voltage the current suddenly shoots up. If nothing limits it, the diode becomes hot and is destroyed.",
          equation: "V = V_br → sudden large current",
          set: { r: 52 },
        },
      ],
      legend: [
        ["#C0222E", "Curve of the diode"],
        ["#0EA5E9", "Present state"],
        ["#F97316", "Danger: heat"],
      ],
      takeaway:
        "Note the scales: forward current in mA and forward voltage below 1 V, reverse current in μA and reverse voltage in tens of volts.",
    },
  ],
  build(kit, mode) {
    const forward = mode === "forward";
    const [w, h] = [4.1, 3.2];
    const board = plot(
      kit,
      [-0.15, 0.75, -0.3],
      w,
      h,
      ["Voltage V", "Current I"],
      [-1, 1],
      [-1, 1],
    );
    board.curve("#C0222E", 0.04, 220)(
      (x) => curve(x, 0.7, 10),
      "si",
      0.79,
      -0.88,
    );
    if (forward)
      board.curve("#7C3AED", 0.028, 160)(
        (x) => curve(x, 0.3, 20),
        "ge",
        0.39,
        0,
      );
    const notes: [string, number, number][] = [
      ["mA", 0.14, 0.86],
      ["μA", 0.14, -0.9],
      ["1 V", 0.93, -0.13],
      ["60 V", -0.9, 0.13],
    ];
    for (const [text, x, y] of notes) {
      const [px, py] = board.place(x, y);
      kit.label(text, [px, py, 0.05], { parent: board.group });
    }
    const dot = board.dot("#0EA5E9", 0.12);
    const name = tag(kit, "", undefined, undefined, board.group);

    // Small circuit with real meters on the left.
    kit.shadow(-2.6, 0.3, 4.4, 2.6);
    const wire = (points: [number, number][]) =>
      kit.wire(
        points.map(([x, y]): [number, number, number] => [x, y, 0]),
        "#475569",
        0.045,
      );
    const loop = [
      wire([
        [-2.05, 3.55],
        [-1.05, 3.55],
        [-1.05, 0.55],
        [-1.95, 0.55],
      ]),
      wire([
        [-3.05, 0.55],
        [-4.15, 0.55],
        [-4.15, 3.55],
        [-3.05, 3.55],
      ]),
    ];
    const part = diode(kit, [-2.55, 3.55, 0], { size: 1.35 });
    kit.wire(
      [
        [-3.1, 3.55, 0],
        [-2.55, 3.55, 0],
        [-2, 3.55, 0],
      ],
      "#475569",
      0.045,
    );
    source(kit, [-2.5, 0.55, 0], 0.85)(!forward);
    const voltmeter = kit.meter([-2.6, 2.42, 0.1]);
    voltmeter.group.scale.setScalar(0.8);
    const ammeter = kit.meter([-2.6, 1.5, 0.1]);
    ammeter.group.scale.setScalar(0.8);
    kit.label("Voltage", [-3.72, 2.42, 0.4]);
    kit.label("Current", [-3.72, 1.5, 0.4]);
    const heat = kit.halo("#F97316", 2.2, [-2.55, 3.55, -0.1]);
    heat.userData.lift = -0.4;
    const runs = loop.map((line) => flow(kit, line, 8));
    return ({ t, dt, v }) => {
      const knee = v.g > 0.5 ? 0.3 : 0.7;
      const x = forward ? v.f / FORWARD.volts : -v.r / REVERSE.volts;
      const y = clamp(curve(x, forward ? knee : 0.7, 10), -1, 1);
      dot(x, y);
      const [px, py] = board.place(x, y);
      const danger = !forward && v.r > 48;
      name(
        [
          clamp(px + (forward ? -0.62 : 0.55), 0.5, w - 0.4),
          clamp(py + (forward ? 0.3 : 0.32), 0.2, h),
          0.2,
        ],
        true,
        forward
          ? v.f >= knee - 0.01
            ? "conducts"
            : "blocks"
          : danger
            ? "breakdown"
            : "leak only",
      );
      voltmeter.set(forward ? `${v.f.toFixed(2)} V` : `-${v.r.toFixed(0)} V`);
      const current = forward ? milli(v.f, knee) : micro(v.r, 10);
      ammeter.set(
        forward
          ? `${Math.min(current, 99).toFixed(1)} mA`
          : current > 100
            ? "> 100 μA"
            : `-${current.toFixed(0)} μA`,
      );
      const strong = forward ? clamp(current / 24) : danger ? 1 : 0;
      part.set(strong);
      heat.material.opacity = danger ? 0.7 + 0.25 * Math.sin(t * 9) : 0;
      // Electrons leave the negative pole, on the right in forward bias.
      const way = forward ? -1 : 1;
      runs.forEach((run) => run(dt, way * 0.17 * strong, strong > 0.02));
    };
  },
};

export default function DiodeCurve() {
  return <Stage lab={lab} />;
}
