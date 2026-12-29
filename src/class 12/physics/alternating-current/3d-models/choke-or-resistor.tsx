"use client";

import React from "react";
import {
  clamp,
  column,
  glow,
  INK,
  num,
  Stage,
  winding,
  wrap,
  zigzag,
  type Lab,
} from "../../shared/lab";
import { source } from "../../shared/ac";

const LAMP = 100; // Ω
const V = 220;
/** Values that leave the share `s` of the full current. */
const parts = (s: number) => {
  const current = (V / LAMP) * s;
  const ohm = LAMP * (1 / s - 1);
  const x = LAMP * Math.sqrt(1 / (s * s) - 1);
  return {
    current,
    ohm,
    x,
    heat: current * current * ohm,
    light: current * current * LAMP,
  };
};
const lab: Lab = {
  title: "Dim the Lamp Without Waste",
  badge: "Choke coil: I = ε / ωL",
  view: { position: [0.4, 3.1, 9.3], target: [0, 2, 0] },
  controls: [
    {
      id: "s",
      label: "Current left for the lamp",
      unit: "%",
      min: 40,
      max: 100,
      step: 5,
      initial: 60,
      modes: ["compare"],
    },
    {
      id: "c",
      label: "Iron core pushed in",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
      modes: ["core"],
    },
    {
      id: "f",
      label: "Frequency of the current",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["core"],
      display: (value) => (value > 0.5 ? "radio frequency" : "50 Hz"),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "core")
      return [
        ["Rule", "X_L = ωL"],
        ["Iron core", "for low (audio) frequency"],
        ["Air core", "for high (radio) frequency"],
      ];
    const { current, heat, light, ohm, x } = parts(v.s / 100);
    return [
      ["Current in both circuits", `${num(current, 2)} A`],
      ["Series resistor / choke", `${num(ohm, 0)} Ω / X_L ${num(x, 0)} Ω`],
      ["Lamp gets, in both circuits", `${num(light, 0)} W`],
      ["Wasted in the resistor", `${num(heat, 0)} W`],
      ["Wasted in an ideal choke", "0 W"],
    ];
  },
  modes: [
    {
      id: "compare",
      label: "Resistor or choke",
      steps: [
        {
          title: "Full brightness",
          text: "Both lamps get the full current of the AC mains.",
          set: { s: 100 },
        },
        {
          title: "Dim both lamps equally",
          text: "The upper circuit uses a resistor, the lower one a choke coil. The lamps look the same, but the resistor gets very hot.",
          equation: "heat = I²R",
          set: { s: 60 },
        },
        {
          title: "Dim them more",
          text: "The resistor wastes more energy than the lamp uses. In the coil the energy only goes to and fro: wattless current.",
          equation: "P = εI cos 90° = 0",
          set: { s: 45 },
        },
      ],
      legend: [
        [INK.heat, "Heat wasted"],
        [INK.copper, "Choke coil"],
        [INK.current, "Current"],
      ],
      takeaway: "A choke coil reduces AC with almost no loss of energy.",
    },
    {
      id: "core",
      label: "Iron core or air core",
      steps: [
        {
          title: "A coil without a core",
          text: "At 50 Hz the reactance of the empty coil is small. The lamp is bright.",
          equation: "X_L = ωL",
          set: { c: 0, f: 0 },
        },
        {
          title: "Push in soft iron",
          text: "The inductance grows many times, so the current falls and the lamp gets dark. This is an audio frequency choke.",
          equation: "L large → X_L large",
          set: { c: 100, f: 0 },
        },
        {
          title: "Radio frequency",
          text: "At a very high frequency even the empty coil has a large reactance. So radio frequency chokes have an air core.",
          equation: "ω large → X_L large",
          set: { c: 0, f: 1 },
        },
      ],
      legend: [
        [INK.copper, "Choke coil"],
        ["#64748B", "Laminated soft iron core"],
        [INK.gold, "Lamp"],
      ],
      takeaway:
        "Low frequency needs an iron core. High frequency works with an air core.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    if (mode === "core") {
      const Y = 2.5;
      kit.wire(
        [
          [-3.1, 0.9, 0],
          [-3.1, Y, 0],
          [-1.7, Y, 0],
        ],
        "#94A3B8",
        0.05,
      );
      kit.wire(
        [
          [1.1, Y, 0],
          [3.1, Y, 0],
          [3.1, 1.75, 0],
        ],
        "#94A3B8",
        0.05,
      );
      kit.wire(
        [
          [3.1, 1.25, 0],
          [3.1, 0.9, 0],
          [-3.1, 0.9, 0],
        ],
        "#94A3B8",
        0.05,
      );
      source(kit, [-3.1, 1.7, 0.02], 0.48);
      kit.mesh(winding(0.62, 2.8, 11, 0.07), kit.metal(INK.copper), [
        -0.3,
        Y,
        0,
      ]);
      const core = kit.group([0, Y, 0]);
      for (let i = 0; i < 5; i++)
        kit.box(
          [3.3, 0.72, 0.11],
          kit.metal("#64748B"),
          [0, 0, -0.28 + i * 0.14],
          core,
        );
      const lamp = kit.bulb([3.1, 1.3, 0]);
      const show = column(kit, [1.15, 0.9, 0.8], 1.2, INK.voltage, 0.2);
      kit.label("Reactance", [0.35, 1.2, 0.8], { tone: INK.voltage });
      const tag = kit.label("", [-0.3, 4, 0], { tone: INK.copper });
      const dots = Array.from({ length: 10 }, () =>
        kit.ion("", INK.current, 0.09),
      );
      let phase = 0;
      return ({ dt, v }) => {
        const part = v.c / 100;
        const fast = clamp(v.f);
        // Reactance against the lamp: 0.25 empty, about 4 with the core or at radio frequency.
        const x = 0.25 + part * 3.8 + fast * 4.2;
        const current = 1 / Math.hypot(1, x);
        core.position.x = -0.3 + (1 - part) * 5.2;
        core.visible = part > 0.02;
        lamp.set(clamp(current * current * 1.05));
        show(x / 4.6);
        phase += dt * (5 + fast * 14);
        dots.forEach((dot, i) =>
          dot.position.set(
            -2.5 + (i % 10) * 0.55 + Math.sin(phase) * current * 0.2,
            0.9,
            0.08,
          ),
        );
        tag(
          fast > 0.5
            ? "Radio frequency, air core"
            : part > 0.5
              ? "50 Hz, iron core"
              : "50 Hz, air core",
        );
      };
    }
    const rows = [3.05, 1.15].map((y, k) => {
      kit.wire(
        [
          [-3.45, y - 0.55, 0],
          [-3.45, y, 0],
          [-2.1, y, 0],
        ],
        "#94A3B8",
        0.045,
      );
      kit.wire(
        [
          [-0.5, y, 0],
          [1.25, y, 0],
        ],
        "#94A3B8",
        0.045,
      );
      kit.wire(
        [
          [1.25, y, 0],
          [1.75, y, 0],
          [1.75, y - 0.75, 0],
          [-3.45, y - 0.75, 0],
          [-3.45, y - 0.55, 0],
        ],
        "#94A3B8",
        0.045,
      );
      source(kit, [-3.45, y - 0.36, 0.04], 0.36);
      const resistor = k
        ? null
        : zigzag(kit, [-1.3, y, 0], 1.6, "#64748B", undefined, 0.085);
      if (k) {
        const iron = kit.cylinder(0.2, 1.75, kit.metal("#64748B"), [
          -1.3,
          y,
          0,
        ]);
        iron.rotation.z = Math.PI / 2;
        kit.mesh(winding(0.36, 1.6, 9, 0.055), kit.metal(INK.copper), [
          -1.3,
          y,
          0,
        ]);
      }
      kit.label(k ? "Choke coil" : "Resistor", [-1.3, y + 0.68, 0], {
        tone: k ? INK.copper : INK.dark,
      });
      const lamp = kit.bulb([0.75, y - 0.02, 0]);
      const heat = column(kit, [2.95, y - 0.75, 0], 1.45, INK.heat, 0.24);
      const tag = kit.label("", [2.95, y + 0.95, 0], { tone: INK.heat });
      const dots = Array.from({ length: 9 }, () =>
        kit.ion("", INK.current, 0.08),
      );
      return {
        y,
        resistor,
        lamp,
        heat,
        tag,
        dots,
        waves: Array.from({ length: 5 }, () => kit.ion("", "#FDBA74", 0.09)),
      };
    });
    let phase = 0;
    return ({ dt, t, v }) => {
      const share = v.s / 100;
      const { heat, light } = parts(Math.min(0.999, share));
      phase += dt * 5;
      rows.forEach(({ y, resistor, lamp, heat: show, tag, dots, waves }, k) => {
        lamp.set(clamp(light / 484));
        const lost = k ? 0 : heat;
        show(lost / 130);
        tag(`${num(lost, 0)} W wasted`);
        resistor?.paint(glow(clamp(lost / 125) * 0.75, "#64748B"));
        dots.forEach((dot, i) =>
          dot.position.set(
            -2.9 + i * 0.52 + Math.sin(phase) * share * 0.2,
            y - 0.75,
            0.08,
          ),
        );
        waves.forEach((puff, i) => {
          const u = wrap(t * 0.5 + i / 5);
          puff.visible = lost > 12;
          puff.position.set(-1.9 + i * 0.3, y + 0.25 + u * 0.45, 0.2);
          puff.scale.setScalar(Math.max(0.01, (1 - u) * clamp(lost / 90)));
        });
      });
    };
  },
};

export default function ChokeOrResistor() {
  return <Stage lab={lab} />;
}
