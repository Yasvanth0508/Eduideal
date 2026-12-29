"use client";

import React from "react";
import {
  cell,
  clamp,
  INK,
  num,
  plot,
  Stage,
  winding,
  type Lab,
} from "../../shared/lab";

interface Device {
  range: [number, number];
  tall: [number, number];
  unit: string;
  current: (v: number) => number;
}
const DEVICES: Record<string, Device> = {
  wire: { range: [-4, 4], tall: [-2, 2], unit: "A", current: (v) => v / 2 },
  filament: {
    range: [0, 12],
    tall: [0, 2],
    unit: "A",
    current: (v) => (0.31 * v) / (1 + 0.1 * v),
  },
  diode: {
    range: [-0.72, 0.72],
    tall: [-20, 100],
    unit: "mA",
    current: (v) => 1e-4 * (Math.exp(v / 0.052) - 1),
  },
  gaas: {
    range: [0, 9],
    tall: [0, 60],
    unit: "mA",
    current: (v) => (2 * 50 * v * 3) / (v * v + 9),
  },
  voltameter: {
    range: [0, 6],
    tall: [0, 2],
    unit: "A",
    current: (v) => Math.max(0, (v - 1.7) / 2.4),
  },
};
const at = (mode: string, x: number) => {
  const { range } = DEVICES[mode];
  return range[0] + ((range[1] - range[0]) * x) / 100;
};
const legend: [string, string][] = [
  [INK.current, "Current against voltage"],
  [INK.gold, "Present state"],
];
const slide = {
  id: "x",
  label: "Turn the voltage knob",
  unit: "%",
  min: 0,
  max: 100,
  step: 1,
  initial: 50,
};

const lab: Lab = {
  title: "The V–I Tracer",
  badge: "Ohmic or not?",
  view: { position: [0.3, 3, 9.5], target: [0, 1.95, 0] },
  controls: [slide],
  readouts: ({ x }, mode) => {
    const volts = at(mode, x);
    const amps = DEVICES[mode].current(volts);
    return [
      ["Voltage", `${num(volts)} V`],
      ["Current", `${num(amps, 2)} ${DEVICES[mode].unit}`],
      [
        "V ÷ I",
        Math.abs(amps) < 0.01
          ? "very large"
          : `${num(volts / amps, 3)} ${DEVICES[mode].unit === "A" ? "Ω" : "kΩ"}`,
      ],
    ];
  },
  modes: [
    {
      id: "wire",
      label: "Metal wire",
      steps: [
        {
          title: "Start at zero",
          text: "The device under test is a metal wire kept at constant temperature.",
          set: { x: 50 },
        },
        {
          title: "Raise the voltage",
          text: "The point climbs along a straight line. V ÷ I is always 2 Ω.",
          equation: "V = I R",
          set: { x: 90 },
        },
        {
          title: "Reverse it",
          text: "The line goes straight through the origin. This is an ohmic conductor.",
          set: { x: 12 },
        },
      ],
      legend,
      takeaway:
        "Ohmic conductors have a straight V–I graph through the origin.",
    },
    {
      id: "filament",
      label: "Hot filament",
      steps: [
        {
          title: "A cool filament",
          text: "At first the graph is almost straight.",
          set: { x: 8 },
        },
        {
          title: "It heats itself",
          text: "A larger current makes the filament hot. Its resistance grows, so the curve bends away from the straight line.",
          set: { x: 95 },
        },
      ],
      legend,
      takeaway:
        "Case 1: V and I are not proportional when a large current heats the conductor.",
    },
    {
      id: "diode",
      label: "p–n junction",
      steps: [
        {
          title: "Forward voltage",
          text: "Above about 0.6 V the current shoots up.",
          set: { x: 98 },
        },
        {
          title: "Same voltage, reversed",
          text: "Now almost nothing flows. The relation depends on the sign of V.",
          set: { x: 4 },
        },
      ],
      legend,
      takeaway:
        "Case 2: a diode lets current pass easily in one direction only.",
    },
    {
      id: "gaas",
      label: "GaAs",
      steps: [
        {
          title: "Up to the peak",
          text: "The current first rises like in a normal conductor.",
          set: { x: 33 },
        },
        {
          title: "More volts, less current",
          text: "After the peak the current falls while the voltage rises.",
          set: { x: 80 },
        },
        {
          title: "Two voltages, one current",
          text: "The dashed level cuts the curve twice. One value of current belongs to two values of voltage, so the relation is not unique.",
          set: { x: 11 },
        },
      ],
      legend,
      takeaway:
        "Case 3: in GaAs the same current can appear at more than one voltage. The curve here shows only the shape.",
    },
    {
      id: "voltameter",
      label: "Water voltameter",
      steps: [
        {
          title: "Small voltage, no current",
          text: "Below about 1.7 V water is not split, so no steady current flows.",
          set: { x: 20 },
        },
        {
          title: "Then it starts",
          text: "Bubbles of hydrogen and oxygen appear and the current grows. The graph does not begin at the origin.",
          set: { x: 85 },
        },
      ],
      legend,
      takeaway:
        "Case 4: a water voltameter needs a minimum voltage, so its graph misses the origin.",
    },
  ],
  build(kit, mode) {
    const { range, tall, unit, current } = DEVICES[mode];
    const graph = plot(
      kit,
      [-3.75, 0.72, 0],
      4.2,
      2.85,
      ["Voltage (V)", `Current (${unit})`],
      range,
      tall,
    );
    const trace = graph.curve(INK.current, 0.05);
    const ghost = graph.curve("#CBD5E1", 0.03);
    if (mode === "filament") ghost((v) => v * 0.31, 0, 6.4);
    else ghost(current);
    const dot = graph.dot(INK.gold, 0.15);
    if (mode === "gaas") {
      const level = current(1);
      const [, y] = graph.place(0, level);
      for (let i = 0; i < 14; i++)
        kit.box(
          [0.16, 0.035, 0.035],
          kit.material(INK.negative),
          [0.15 + i * 0.3, y, 0.05],
          graph.group,
        );
      kit.label("V₁", [graph.place(1, 0)[0], y + 0.3, 0.1], {
        parent: graph.group,
        steps: [2],
      });
      kit.label("V₂", [4.1, y + 0.3, 0.1], { parent: graph.group, steps: [2] });
    }
    const X = 2.55;
    kit.shadow(X, 0, 3.4, 2);
    cell(kit, [X, 0.62, 0], { size: 0.9 });
    kit.wire([
      [X + 0.7, 0.62, 0],
      [X + 1.4, 0.62, 0],
      [X + 1.4, 2.35, 0],
      [X + 0.75, 2.35, 0],
    ]);
    kit.wire([
      [X - 0.7, 0.62, 0],
      [X - 1.4, 0.62, 0],
      [X - 1.4, 2.35, 0],
      [X - 0.75, 2.35, 0],
    ]);
    const meter = kit.meter([X, 3.75, 0]);
    let react: (volts: number, share: number, t: number) => void = () =>
      undefined;
    if (mode === "wire")
      kit.mesh(winding(0.3, 1.5, 7, 0.06), kit.material(INK.copper), [
        X,
        2.35,
        0,
      ]);
    if (mode === "filament") {
      const bulb = kit.bulb([X, 1.95, 0]);
      bulb.group.scale.setScalar(1.5);
      react = (_, share) => bulb.set(share);
    }
    if (mode === "diode") {
      kit.cylinder(0.32, 1, kit.material("#1F2937", { roughness: 0.3 }), [
        X,
        2.35,
        0,
      ]).rotation.z = Math.PI / 2;
      const band = kit.cylinder(0.335, 0.16, kit.metal("#CBD5E1"), [
        X - 0.28,
        2.35,
        0,
      ]);
      band.rotation.z = Math.PI / 2;
      band.userData.lift = 1;
      const light = kit.label("", [X, 1.65, 0.3], { tone: INK.gold });
      react = (volts, share) =>
        light(volts < 0 ? "Blocked" : share > 0.05 ? "Open" : "Not yet open");
    }
    if (mode === "gaas") {
      kit.box([1.3, 0.3, 0.9], kit.material("#0F766E"), [X, 2.35, 0]);
      kit.box([0.6, 0.12, 0.45], kit.metal("#CBD5E1"), [X, 2.56, 0]);
      kit.label("GaAs chip", [X, 1.85, 0.4]);
    }
    if (mode === "voltameter") {
      kit.beaker([X, 1.45, 0], 0.72, 1.4, "#7CC4F5", 1.05);
      for (const side of [-1, 1])
        kit.box([0.1, 1.1, 0.4], kit.metal("#64748B"), [
          X + side * 0.35,
          2.15,
          0,
        ]);
      const left = kit.bubbles(9);
      const right = kit.bubbles(5);
      react = (_, share, t) => {
        left(
          t,
          [X - 0.35, 1.65, 0.2],
          0.8,
          [0.2, 0.3, 0.3],
          share > 0.02,
          0.3 + share,
        );
        right(
          t,
          [X + 0.35, 1.65, 0.2],
          0.8,
          [0.2, 0.3, 0.3],
          share > 0.02,
          0.3 + share,
        );
      };
    }
    return ({ t, v }) => {
      const volts = at(mode, v.x);
      const amps = current(volts);
      if (range[0] < 0)
        trace(current, 0, Math.max(volts, 0.001), Math.min(volts, -0.001));
      else trace(current, 0, volts);
      dot(volts, amps);
      meter.set(`${num(amps, Math.abs(tall[1]) > 5 ? 0 : 2)} ${unit}`);
      react(volts, clamp(amps / tall[1]), t);
    };
  },
};

export default function CurrentVoltageTracer() {
  return <Stage lab={lab} />;
}
