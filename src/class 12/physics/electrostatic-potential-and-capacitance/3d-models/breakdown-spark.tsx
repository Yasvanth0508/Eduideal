"use client";

import React from "react";
import {
  clamp,
  INK,
  noise,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const STUFF = [
  { name: "Air", limit: 3, color: "#DBEAFE" },
  { name: "Glass", limit: 10, color: "#99F6E4" },
  { name: "Paper", limit: 16, color: "#FDE9C8" },
];
const pick = (value: number) => STUFF[clamp(Math.round(value), 0, 2)];
const lab: Lab = {
  title: "When an Insulator Gives Up",
  badge: "Dielectric strength",
  view: { position: [0.4, 3.1, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "m",
      label: "Material in the gap",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      display: (value) => pick(value).name,
    },
    {
      id: "v",
      label: "Voltage",
      unit: "kV",
      min: 0,
      max: 60,
      step: 1,
      initial: 3,
    },
    {
      id: "d",
      label: "Width of the gap",
      unit: "mm",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 2,
    },
  ],
  readouts: (v) => {
    const { name, limit } = pick(v.m);
    return [
      ["Field now, V / d", `${num(v.v / v.d, 1)} kV/mm`],
      [`Limit of ${name.toLowerCase()}`, `about ${limit} kV/mm`],
      ["Largest safe voltage", `${num(limit * v.d, 0)} kV`],
    ];
  },
  modes: [
    {
      id: "spark",
      label: "Raise the voltage",
      steps: [
        {
          title: "Safe so far",
          text: "The field in the 2 mm air gap is 1.5 kV/mm. The molecules are stretched but keep their electrons.",
          set: { m: 0, v: 3, d: 2 },
        },
        {
          title: "Breakdown",
          text: "Above about 3 kV/mm the field tears electrons away from the air molecules. They hit others and a spark jumps across. Lightning works in the same way.",
          equation: "E > 3 × 10⁶ V/m",
          set: { v: 7 },
        },
        {
          title: "Use a stronger insulator",
          text: "Paper withstands a much larger field. The same voltage is now safe.",
          set: { m: 2, v: 7 },
        },
        {
          title: "A thin layer is weak",
          text: "Make the gap narrow. The field V/d grows and even paper breaks down.",
          set: { v: 20, d: 1 },
        },
      ],
      legend: [
        [INK.gold, "Spark"],
        [INK.field, "Electric field"],
        ["#94A3B8", "Dielectric"],
      ],
      takeaway:
        "Dielectric strength is the largest field that a material can stand before it starts to conduct.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 6.6, 2.8);
    const Y = 2.3;
    const plates = [INK.positive, INK.negative].map((color, i) => {
      const group = kit.group([0, Y, 0]);
      kit.cylinder(1.35, 0.14, kit.metal("#A9B7C6"), [0, 0, 0], group);
      kit.cylinder(
        0.11,
        0.7,
        kit.material(color),
        [0, i ? -0.42 : 0.42, 0],
        group,
      );
      return group;
    });
    const fill = kit.material("#DBEAFE", { opacity: 0.45 });
    const block = kit.cylinder(1.2, 1, fill, [0, Y, 0]);
    const lines = Array.from({ length: 5 }, () => vector(kit, INK.field, 0.03));
    const bolts = Array.from({ length: 16 }, () => rod(kit, INK.gold, 0.045));
    const meter = kit.meter([2.9, 2.3, 0]);
    const state = kit.label("", [0, 0.35, 1.2]);
    const bar = kit.cylinder(0.22, 1, kit.material(INK.good), [-3.1, 1, 0]);
    kit.box([0.9, 0.05, 0.5], kit.material(INK.current), [-3.1, 3.05, 0]);
    kit.label("Limit of the material", [-3.1, 3.4, 0], { tone: INK.current });
    kit.label("Field", [-3.1, 0.35, 0.4]);
    return ({ t, v }) => {
      const { limit, color, name } = pick(v.m);
      const half = 0.28 + v.d * 0.17;
      plates[0].position.y = Y + half + 0.07;
      plates[1].position.y = Y - half - 0.07;
      block.scale.y = half * 2;
      fill.color.set(color);
      const strain = v.v / v.d / limit;
      const broken = strain > 1;
      const height = Math.min(3.2, strain * 2.6);
      bar.scale.y = Math.max(0.02, height);
      bar.position.y = 0.45 + height / 2;
      (bar.material as typeof fill).color.set(broken ? INK.heat : INK.good);
      lines.forEach((draw, i) => {
        const x = (i - 2) * 0.5;
        draw(
          [x, Y + half - 0.03, 0.5],
          [x, Y - half + 0.05, 0.5],
          v.v > 0.4 && !broken,
        );
      });
      // The path of the spark changes many times each second.
      const beat = Math.floor(t * 11);
      const lit = broken && beat % 4 !== 3;
      bolts.forEach((draw, i) => {
        const arm = Math.floor(i / 8);
        const k = i % 8;
        const spot = (n: number): V3 => [
          (noise(n, beat + arm * 7) - 0.5) * (n % 8 === 0 ? 0.3 : 0.75) +
            (arm - 0.5) * 0.7,
          Y + half - (2 * half * n) / 8,
          0.75 + (noise(n, beat + 3) - 0.5) * 0.3,
        ];
        draw(spot(k), spot(k + 1), lit);
      });
      meter.set(`${num(v.v, 0)} kV`);
      state(broken ? `${name}: breakdown!` : `${name}: insulates`);
    };
  },
};

export default function BreakdownSpark() {
  return <Stage lab={lab} />;
}
