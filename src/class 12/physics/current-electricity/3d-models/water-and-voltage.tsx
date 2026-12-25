"use client";

import React from "react";
import {
  cell,
  flow,
  INK,
  num,
  Stage,
  zigzag,
  type Lab,
} from "../../shared/lab";

const lab: Lab = {
  title: "Water Twin of Ohm's Law",
  badge: "V = I R",
  view: { position: [0.2, 3.2, 9.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "v",
      label: "Voltage V (height of water)",
      unit: "V",
      min: 1,
      max: 12,
      step: 0.5,
      initial: 6,
    },
    {
      id: "r",
      label: "Resistance R (narrow pipe)",
      unit: "Ω",
      min: 2,
      max: 12,
      step: 0.5,
      initial: 4,
    },
  ],
  readouts: ({ v, r }) => [
    ["Current I = V / R", `${num(v / r)} A`],
    ["Check: I × R", `${num(v)} V`],
  ],
  modes: [
    {
      id: "twin",
      label: "Two matching circuits",
      steps: [
        {
          title: "Two machines, one idea",
          text: "Left: a pump keeps the water in one tank high. Right: a battery keeps one end of a wire at a high potential. Follow both loops.",
          set: { v: 6, r: 4 },
        },
        {
          title: "Height pushes water, voltage pushes charge",
          text: "Raise the voltage. The water stands higher, so it is pushed harder. Water and charge both flow faster.",
          equation: "I ∝ V",
          set: { v: 12, r: 4 },
        },
        {
          title: "A narrow pipe resists",
          text: "Now make the pipe narrow. The push is the same, but the flow is small. This opposition is resistance.",
          equation: "R = V / I",
          set: { v: 12, r: 12 },
        },
        {
          title: "Double both",
          text: "If V and R both double, the current stays the same. Try it with the sliders.",
          equation: "V = I R",
          set: { v: 8, r: 8 },
        },
      ],
      legend: [
        ["#3B9BE0", "Water"],
        [INK.current, "Current (positive charge)"],
        [INK.gold, "Battery, like the pump"],
        ["#64748B", "Resistor, like the narrow pipe"],
      ],
      takeaway:
        "At constant temperature the current in a conductor is proportional to the voltage across it. Resistance tells how many volts are needed for each ampere.",
    },
  ],
  build(kit) {
    kit.shadow(-2.2, 0, 4.4, 2.2);
    kit.shadow(2.3, 0, 4, 2);
    const water = "#3B9BE0";
    const high = kit.beaker([-3.4, 0.2, 0], 0.5, 3.1, water, 1).liquid;
    kit.beaker([-1, 0.2, 0], 0.5, 1.2, water, 0.62);
    const glass = kit.material("#BBD7EC", { opacity: 0.35 });
    const pipe = (x: number, length: number) => {
      const part = kit.cylinder(0.17, length, glass, [x, 0.5, 0]);
      part.rotation.z = Math.PI / 2;
      return part;
    };
    pipe(-2.72, 0.5);
    pipe(-1.68, 0.5);
    const neck = kit.cylinder(
      0.17,
      0.6,
      kit.material("#64748B", { opacity: 0.6 }),
      [-2.2, 0.5, 0],
    );
    neck.rotation.z = Math.PI / 2;
    const lift = kit.wire(
      [
        [-1, 0.7, 0],
        [-1, 3.72, 0],
        [-3.4, 3.72, 0],
        [-3.4, 3.2, 0],
      ],
      "#94A3B8",
      0.05,
    );
    kit.cylinder(
      0.34,
      0.3,
      kit.material(INK.gold),
      [-2.2, 3.72, 0],
    ).rotation.x = Math.PI / 2;
    const fan = kit.group([-2.2, 3.72, 0.2]);
    for (let i = 0; i < 3; i++) {
      const blade = kit.box(
        [0.44, 0.09, 0.05],
        kit.material("#ffffff"),
        [0, 0, 0],
        fan,
      );
      blade.rotation.z = (i * Math.PI) / 3;
    }
    const drop = () => kit.ion("", water, 0.09);
    const through = flow(
      kit,
      kit.path([
        [-3.4, 0.5, 0.1],
        [-2.6, 0.5, 0.1],
        [-1.8, 0.5, 0.1],
        [-1, 0.5, 0.1],
      ]),
      8,
      drop,
      0.08,
    );
    const up = flow(kit, lift, 14, drop);
    kit.label("Pump", [-2.2, 4.2, 0], { tone: INK.gold });
    const level = kit.label("Height", [-2.35, 2.1, 0.2], { tone: water });
    kit.label("Narrow pipe", [-2.2, 0.02, 0.5]);

    const wire = kit.wire([
      [1.68, 3.3, 0],
      [0.95, 3.3, 0],
      [0.95, 0.6, 0],
      [3.65, 0.6, 0],
      [3.65, 3.3, 0],
      [2.9, 3.3, 0],
    ]);
    cell(kit, [2.3, 3.3, 0], { flip: true });
    const resistor = zigzag(
      kit,
      [2.3, 0.6, 0.05],
      1.5,
      "#64748B",
      undefined,
      0.07,
    );
    const charges = flow(kit, wire, 20, () => kit.ion("+", INK.current, 0.12));
    const volt = kit.label("Voltage", [2.3, 3.95, 0], { tone: INK.gold });
    kit.label("Resistor", [2.3, 0.02, 0.5]);
    const meter = kit.meter([2.3, 1.95, 0]);
    return ({ dt, v }) => {
      const current = v.v / v.r;
      const width = Math.min(1.1, 2.2 / v.r);
      neck.scale.set(width, 1, width);
      high.setLevel(0.62 + v.v * 0.19);
      through(dt, current * 0.14);
      up(dt, current * 0.08);
      fan.rotation.z -= dt * (0.6 + current * 1.6);
      charges(dt, current * 0.05);
      meter.set(`${current.toFixed(2)} A`);
      level(`Height ↔ ${num(v.v, 1)} V`);
      volt(`Battery ${num(v.v, 1)} V`);
      resistor.mesh.scale.y = 0.7 + v.r * 0.06;
    };
  },
};

export default function WaterAndVoltage() {
  return <Stage lab={lab} />;
}
