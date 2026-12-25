"use client";

import React from "react";
import { clamp, INK, num, Stage, type Lab } from "../../shared/lab";

const ITEMS = [
  { id: "bulb", name: "Bulb 60 W", power: 60, x: -3.1 },
  { id: "fan", name: "Fan 75 W", power: 75, x: -1.5 },
  { id: "heater", name: "Heater 1500 W", power: 1500, x: 0.1 },
];
/** Fan from midnight, heater from six, bulb until midnight. */
const start = (id: string, hours: number) =>
  id === "fan" ? 0 : id === "heater" ? Math.min(6, 24 - hours) : 24 - hours;
const units = (v: Record<string, number>) =>
  ITEMS.map(({ id, power }) => (power * v[id]) / 1000);

const lab: Lab = {
  title: "A Day at the Electricity Meter",
  badge: "1 unit = 1 kWh",
  view: { position: [0.3, 3, 9.2], target: [0, 1.95, 0] },
  controls: [
    ...[8, 10, 1].map((initial, i) => ({
      id: ITEMS[i].id,
      label: `${ITEMS[i].name} is on for`,
      unit: "hours",
      min: 0,
      max: 24,
      step: 0.5,
      initial,
    })),
    {
      id: "price",
      label: "Price of one unit",
      unit: "₹",
      min: 1,
      max: 12,
      step: 0.5,
      initial: 6,
    },
  ],
  readouts: (v) => {
    const parts = units(v);
    const total = parts[0] + parts[1] + parts[2];
    return [
      ["Bulb, fan, heater", parts.map((p) => num(p)).join(", ") + " units"],
      ["Units in one day", `${num(total)} kWh`],
      ["In joules", `${num(total * 3.6, 1)} × 10⁶ J`],
      ["Cost for 30 days", `₹ ${num(total * 30 * v.price, 0)}`],
    ];
  },
  modes: [
    {
      id: "day",
      label: "One day",
      steps: [
        {
          title: "Watch the disc",
          text: "One day runs by in 12 seconds. The disc turns faster when more power is used, and the counter adds up the energy.",
          equation: "W = P t",
          set: { bulb: 8, fan: 10, heater: 1 },
        },
        {
          title: "The heater is hungry",
          text: "In one hour the heater uses 1.5 units. The bulb needs 25 hours for the same energy.",
          set: { bulb: 0, fan: 0, heater: 1 },
        },
        {
          title: "What is one unit?",
          text: "One kilowatt used for one hour is one unit, also called one kilowatt-hour.",
          equation: "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J",
        },
        {
          title: "Power is a rate",
          text: "Power says how fast energy is used. Energy depends on power and on time. A small bulb left on all day also costs money.",
          equation: "P = V I = W / t",
          set: { bulb: 24, fan: 24, heater: 0 },
        },
      ],
      legend: [
        [INK.gold, "Bulb"],
        [INK.negative, "Fan"],
        [INK.heat, "Heater"],
        [INK.voltage, "Energy used so far"],
      ],
      takeaway: "The meter counts energy in kilowatt-hours, not power.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 9, 2.6);
    kit.box([5.2, 0.14, 1.5], kit.material("#C89B6A"), [-1.5, 0.75, 0]);
    for (const x of [-3.8, 0.8])
      kit.box([0.14, 0.7, 1.2], kit.material("#A97C4E"), [x, 0.38, 0]);
    const bulb = kit.bulb([ITEMS[0].x, 1.05, 0]);
    bulb.group.scale.setScalar(1.45);
    kit.cylinder(0.08, 0.9, kit.metal(INK.steel), [ITEMS[1].x, 1.25, 0]);
    kit.cylinder(0.34, 0.09, kit.material(INK.dark), [ITEMS[1].x, 0.86, 0]);
    const fan = kit.group([ITEMS[1].x, 1.85, 0.12]);
    for (let i = 0; i < 4; i++) {
      const arm = kit.group([0, 0, 0], fan);
      arm.rotation.z = (i * Math.PI) / 2;
      const blade = kit.box(
        [0.2, 0.52, 0.03],
        kit.material(INK.negative),
        [0, 0.36, 0],
        arm,
      );
      blade.rotation.y = 0.5;
    }
    kit.ion("", INK.dark, 0.12, fan);
    kit.box([1.1, 0.95, 0.4], kit.material(INK.dark), [ITEMS[2].x, 1.32, 0]);
    const bars = [0, 1, 2].map((i) => {
      const paint = kit.material("#7C3A25");
      kit.cylinder(0.06, 0.85, paint, [
        ITEMS[2].x,
        1.05 + i * 0.27,
        0.24,
      ]).rotation.z = Math.PI / 2;
      return paint;
    });
    ITEMS.forEach(({ name, x }, i) =>
      kit.label(name, [x, i === 1 ? 0.05 : 0.42, 1]),
    );
    const clock = kit.label("", [-1.5, 3.55, 0], { tone: INK.gold });
    kit.box([2, 2.9, 0.35], kit.material("#E2E8F0"), [2.75, 2.05, -0.2]);
    const count = kit.meter([2.75, 2.85, 0.15]);
    kit.box([1.5, 0.5, 0.1], kit.material("#475569"), [2.75, 1.9, 0]);
    const disc = kit.group([2.75, 1.9, 0.15]);
    kit.cylinder(0.62, 0.05, kit.metal("#CBD5E1"), [0, 0, 0], disc);
    const mark = kit.box(
      [0.12, 0.07, 0.12],
      kit.material(INK.current),
      [0, 0, 0.58],
      disc,
    );
    mark.userData.lift = 0.3;
    disc.rotation.x = 0.2;
    kit.label("Energy in kWh", [2.75, 3.65, 0.2], { tone: INK.voltage });
    const cost = kit.label("", [2.75, 1.05, 0.2], { tone: INK.gold });
    let hour = 0;
    let angle = 0;
    return ({ dt, v }) => {
      hour += dt * 2;
      if (hour > 27) hour = 0;
      const now = Math.min(24, hour);
      const used = ITEMS.map(({ id }) =>
        clamp(now - start(id, v[id]), 0, v[id]),
      );
      const on = used.map(
        (hours, i) => hour < 24 && hours > 0 && hours < v[ITEMS[i].id],
      );
      const power = ITEMS.reduce(
        (sum, { power: p }, i) => sum + (on[i] ? p : 0),
        0,
      );
      const energy = ITEMS.reduce(
        (sum, { power: p }, i) => sum + (p * used[i]) / 1000,
        0,
      );
      bulb.set(on[0] ? 0.85 : 0);
      if (on[1]) fan.rotation.z -= dt * 11;
      bars.forEach((paint) => paint.color.set(on[2] ? "#FF6A1A" : "#7C3A25"));
      angle += dt * clamp(0.4 + power / 260, 0, 7) * (power > 0 ? 1 : 0);
      disc.rotation.y = angle;
      mark.visible = Math.cos(angle) > -0.2;
      count.set(energy.toFixed(2));
      clock(`Hour ${Math.floor(now)} · using ${power} W`);
      cost(`₹ ${num(energy * v.price, 1)} so far`);
    };
  },
};

export default function ElectricityMeter() {
  return <Stage lab={lab} />;
}
