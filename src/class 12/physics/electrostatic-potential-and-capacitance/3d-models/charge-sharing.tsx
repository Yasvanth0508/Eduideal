"use client";

import React from "react";
import { clamp, INK, num, smooth, Stage, type Lab } from "../../shared/lab";

const common = (v: Record<string, number>) =>
  (v.c1 * v.v1 + v.c2 * v.v2) / (v.c1 + v.c2);
const energy = (c: number, volts: number) => 0.5 * c * volts * volts * 1e-3; // nJ for pF
const lab: Lab = {
  title: "Two Conductors Share Their Charge",
  badge: "V = (C₁V₁ + C₂V₂) / (C₁ + C₂)",
  view: { position: [0.3, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "open",
      label: "Connecting wire",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Joined" : "Not joined"),
    },
    {
      id: "v1",
      label: "First potential V₁",
      unit: "V",
      min: 0,
      max: 120,
      step: 10,
      initial: 100,
    },
    {
      id: "v2",
      label: "Second potential V₂",
      unit: "V",
      min: 0,
      max: 120,
      step: 10,
      initial: 0,
    },
    {
      id: "c1",
      label: "Capacitance C₁",
      unit: "pF",
      min: 300,
      max: 1500,
      step: 100,
      initial: 900,
    },
    {
      id: "c2",
      label: "Capacitance C₂",
      unit: "pF",
      min: 300,
      max: 1500,
      step: 100,
      initial: 900,
    },
  ],
  readouts: (v) => {
    const before = energy(v.c1, v.v1) + energy(v.c2, v.v2);
    const after = energy(v.c1 + v.c2, common(v));
    return [
      ["Common potential", `${num(common(v), 1)} V`],
      [
        "Total charge (never changes)",
        `${num((v.c1 * v.v1 + v.c2 * v.v2) / 1000, 1)} nC`,
      ],
      ["Energy before", `${num(before / 1000, 2)} µJ`],
      ["Energy after", `${num(after / 1000, 2)} µJ`],
    ];
  },
  modes: [
    {
      id: "share",
      label: "Join them",
      steps: [
        {
          title: "Different levels",
          text: "The width of each vessel is its capacitance and the height of the water is its potential. The first one is charged to 100 V, the second one is empty.",
          equation: "q₁ = C₁V₁, q₂ = C₂V₂",
          set: { open: 0, v1: 100, v2: 0, c1: 900, c2: 900 },
        },
        {
          title: "Join them with a wire",
          text: "Charge flows from the high potential to the low one until both levels are equal.",
          equation: "V = (q₁ + q₂) / (C₁ + C₂) = 50 V",
          set: { open: 1 },
        },
        {
          title: "Where did the energy go?",
          text: "The charge is all there, but only half of the energy is left: 2.25 µJ of 4.5 µJ. The rest became heat in the wire and a small spark.",
          equation: "ΔU = ½ · C₁C₂ / (C₁ + C₂) · (V₁ − V₂)²",
        },
        {
          title: "Unequal vessels",
          text: "With a large and a small capacitor the common level stays close to that of the large one.",
          set: { c1: 1500, c2: 300 },
        },
      ],
      legend: [
        ["#3B9BE0", "Charge (water)"],
        [INK.voltage, "Potential (height)"],
        [INK.good, "Stored energy"],
        [INK.heat, "Energy lost as heat"],
      ],
      takeaway:
        "Charge flows until the potentials are equal. Charge is conserved, but stored energy is lost.",
    },
  ],
  build(kit) {
    kit.shadow(-1, 0, 7, 3);
    const make = (x: number, name: string) => {
      const glass = kit.cylinder(
        1,
        3.1,
        kit.material(INK.glass, { opacity: 0.24 }),
        [x, 2, 0],
      );
      glass.renderOrder = 4;
      const floor = kit.cylinder(1, 0.1, kit.material(INK.gold), [x, 0.42, 0]);
      const water = kit.cylinder(
        1,
        1,
        kit.material("#3B9BE0", { opacity: 0.6 }),
        [x, 1, 0],
      );
      const mark = kit.group([x, 1, 0]);
      const tag = kit.label("", [0, 0.28, 0], {
        parent: mark,
        tone: INK.voltage,
      });
      const foot = kit.label("", [x, 0.08, 0.9], { tone: INK.gold });
      return { x, parts: [glass, floor, water], water, mark, tag, foot, name };
    };
    const vessels = [make(-2.85, "C₁"), make(0.35, "C₂")];
    const pipe = kit.cylinder(
      0.1,
      1,
      kit.material("#94A3B8", { opacity: 0.7 }),
      [-1.25, 0.68, 0],
    );
    pipe.rotation.z = Math.PI / 2;
    const tap = kit.box(
      [0.12, 0.5, 0.3],
      kit.material(INK.current),
      [-1.25, 0.9, 0],
    );
    const drops = Array.from({ length: 6 }, () =>
      kit.ion("+", INK.positive, 0.1),
    );
    const good = kit.box([0.62, 1, 0.62], kit.material(INK.good), [3.2, 1, 0]);
    const heat = kit.box([0.62, 1, 0.62], kit.material(INK.heat), [3.2, 2, 0]);
    kit.label("Energy", [3.2, 3.95, 0]);
    const lost = kit.label("", [0, 0, 0.4], { parent: heat, tone: INK.heat });
    let mix = 0;
    return ({ dt, t, v }) => {
      const joined = v.open > 0.5;
      mix = clamp(mix + (joined ? dt * 0.45 : -dt * 2));
      const share = smooth(mix);
      const end = common(v);
      const now = [v.v1 + (end - v.v1) * share, v.v2 + (end - v.v2) * share];
      const caps = [v.c1, v.c2];
      const radii = caps.map((c) => 0.95 * Math.sqrt(c / 1500));
      vessels.forEach((vessel, i) => {
        vessel.parts.forEach((part) => {
          part.scale.x = radii[i] * 1.15;
          part.scale.z = radii[i] * 1.15;
        });
        const level = Math.max(0.02, now[i] * 0.024);
        vessel.water.scale.y = level;
        vessel.water.position.y = 0.47 + level / 2;
        vessel.mark.position.y = 0.47 + level;
        vessel.tag(`${num(now[i], 0)} V`);
        vessel.foot(`${vessel.name} = ${num(caps[i], 0)} pF`);
      });
      const left = vessels[0].x + radii[0] * 1.15;
      const right = vessels[1].x - radii[1] * 1.15;
      pipe.scale.y = right - left;
      pipe.position.x = (left + right) / 2;
      tap.position.set((left + right) / 2, joined ? 1.05 : 0.72, 0);
      const way = Math.sign(v.v1 - v.v2);
      const busy = joined && share < 0.98 && way !== 0;
      drops.forEach((drop, i) => {
        drop.visible = busy;
        const u = (t * 0.9 + i / 6) % 1;
        drop.position.set(
          left + (right - left) * (way > 0 ? u : 1 - u),
          0.68,
          0.14,
        );
      });
      const before = energy(v.c1, v.v1) + energy(v.c2, v.v2);
      const stored = energy(v.c1, now[0]) + energy(v.c2, now[1]);
      const scale = 0.00033;
      const a = Math.max(0.02, stored * scale);
      const b = Math.max(0.01, (before - stored) * scale);
      good.scale.y = Math.min(2.8, a);
      good.position.y = 0.45 + good.scale.y / 2;
      heat.scale.y = b;
      heat.position.y = 0.45 + good.scale.y + b / 2;
      heat.visible = b > 0.03;
      lost(`lost ${num((before - stored) / 1000, 2)} µJ`);
    };
  },
};

export default function ChargeSharing() {
  return <Stage lab={lab} />;
}
