"use client";

import React from "react";
import {
  flow,
  INK,
  num,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";

const IN = [
  [-0.45, 0.25],
  [0.5, 0.35],
  [0.05, -0.5],
];
const OUT = [2.75, -0.35];
const STEPS = 160;
/** Point of the walk. The shape goes from a circle to a bean. */
const spot = (u: number, w: number) => {
  const angle = u * Math.PI * 2;
  const r =
    1.75 + w * (0.38 * Math.sin(3 * angle) + 0.22 * Math.cos(2 * angle));
  return [Math.cos(angle) * r, -Math.sin(angle) * r];
};
const wires = (v: Record<string, number>) => [
  ...IN.map(([x, z], i) => ({
    x,
    z,
    current:
      i < Math.round(v.up)
        ? 1
        : i < Math.round(v.up) + Math.round(v.down)
          ? -1
          : 0,
  })),
  { x: OUT[0], z: OUT[1], current: v.out > 0.5 ? 1 : 0 },
];
/** Field in units of μ₀ × 1 A for each metre of the drawing. Up current turns like a right hand round +y. */
const field = (x: number, z: number, list: ReturnType<typeof wires>) => {
  let bx = 0;
  let bz = 0;
  for (const wire of list) {
    const dx = x - wire.x;
    const dz = z - wire.z;
    const d = 2 * Math.PI * (dx * dx + dz * dz);
    bx += (wire.current * dz) / d;
    bz -= (wire.current * dx) / d;
  }
  return [bx, bz];
};
const enclosed = (v: Record<string, number>) =>
  wires(v)
    .slice(0, 3)
    .reduce((sum, { current }) => sum + current, 0);

const lab: Lab = {
  title: "Walk Around the Current",
  badge: "∮ B · dl = μ₀I",
  view: { position: [0.8, 5.6, 8.4], target: [0.1, 1.55, 0] },
  controls: [
    {
      id: "up",
      label: "Wires inside with 1 A up",
      min: 0,
      max: 3,
      step: 1,
      initial: 1,
    },
    {
      id: "down",
      label: "Wires inside with 1 A down",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
    },
    {
      id: "out",
      label: "Wire outside the loop",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "1 A up" : "No current"),
    },
    {
      id: "w",
      label: "Shape of the loop",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      display: (value) => (value < 0.15 ? "Circle" : "Bean"),
    },
  ],
  readouts: (v) => [
    ["Net current through the loop", `${enclosed(v)} A`],
    ["Full round Σ B · dl", `${num(enclosed(v) * 4 * Math.PI, 1)} × 10⁻⁷ T m`],
    ["μ₀ × net current", `${num(enclosed(v) * 4 * Math.PI, 1)} × 10⁻⁷ T m`],
  ],
  modes: [
    {
      id: "walk",
      label: "One closed walk",
      steps: [
        {
          title: "Go round one wire",
          text: "The green walker follows a circle round a wire with 1 A. At each step we multiply the field along the path by the length of the step.",
          equation: "B × 2πr = (μ₀I / 2πr) × 2πr = μ₀I",
          set: { up: 1, down: 0, out: 0, w: 0 },
        },
        {
          title: "Change the shape",
          text: "Bend the path. Some steps get a larger field and some a smaller one, but the total for a full round is the same.",
          set: { w: 1 },
        },
        {
          title: "Three wires inside",
          text: "The total becomes three times as large.",
          set: { up: 3 },
        },
        {
          title: "Up and down cancel",
          text: "Two wires up and one wire down: the net current is 1 A.",
          set: { up: 2, down: 1 },
        },
        {
          title: "A wire outside does not count",
          text: "It pushes the total up on one side of the path and pulls it down on the other. After a full round its share is zero.",
          set: { up: 0, down: 0, out: 1, w: 0 },
        },
      ],
      legend: [
        [INK.current, "Current up"],
        [INK.negative, "Current down"],
        ["#16A34A", "Walker on the closed path"],
        [INK.magnetic, "Field at the walker"],
        [INK.voltage, "Sum of B · dl"],
      ],
      takeaway:
        "The line integral of B round a closed path depends only on the net current through it.",
    },
  ],
  build(kit) {
    kit.shadow(0.3, 0, 7, 5.4);
    const FLOOR = 1.1;
    const disc = kit.cylinder(
      3.3,
      0.05,
      kit.material("#E2E8F0", { opacity: 0.6 }),
      [0.35, FLOOR - 0.08, 0],
    );
    disc.userData.lift = -9;
    const posts = [...IN, OUT].map(([x, z]) => {
      const paint = kit.material(INK.copper);
      kit.cylinder(0.085, 2.9, paint, [x, FLOOR + 0.35, z]);
      const run = flow(
        kit,
        kit.path([
          [x, FLOOR - 1.05, z],
          [x, FLOOR + 0.35, z],
          [x, FLOOR + 1.75, z],
        ]),
        5,
        () => kit.ion("", "#FECACA", 0.12),
      );
      const arrow = vector(kit, INK.current, 0.06);
      return { paint, run, arrow, x, z };
    });
    const dots = Array.from({ length: 64 }, () =>
      kit.ion("", "#86EFAC", 0.045),
    );
    const walker = kit.ion("", "#16A34A", 0.17);
    const arrow = vector(kit, INK.magnetic, 0.06);
    const total = kit.cylinder(
      0.22,
      1,
      kit.material(INK.voltage),
      [-3, 1, 0.6],
    );
    kit.cylinder(0.34, 0.06, kit.metal(INK.steel), [-3, 1, 0.6]);
    const tag = kit.label("", [-3, 0.45, 0.9], { tone: INK.voltage });
    let u = 0;
    return ({ dt, v }) => {
      const list = wires(v);
      posts.forEach(({ paint, run, arrow: way, x, z }, i) => {
        const { current } = list[i];
        paint.color.set(
          current > 0 ? INK.current : current < 0 ? INK.negative : "#CBD5E1",
        );
        run(dt, current * 0.25, current !== 0);
        way(
          [x, FLOOR + (current > 0 ? 1.6 : 2.3), z],
          [x, FLOOR + (current > 0 ? 2.3 : 1.6), z],
          current !== 0,
        );
      });
      dots.forEach((dot, i) => {
        const [x, z] = spot(i / dots.length, v.w);
        dot.position.set(x, FLOOR, z);
      });
      u = wrap(u + dt * 0.085);
      const [x, z] = spot(u, v.w);
      walker.position.set(x, FLOOR + 0.1, z);
      const [bx, bz] = field(x, z, list);
      arrow([x, FLOOR + 0.15, z], [x + bx * 6.5, FLOOR + 0.15, z + bz * 6.5]);
      // Sum of the steps that are already done.
      let sum = 0;
      const done = Math.floor(u * STEPS);
      for (let k = 0; k < done; k++) {
        const a = spot(k / STEPS, v.w);
        const b = spot((k + 1) / STEPS, v.w);
        const [fx, fz] = field((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, list);
        sum += fx * (b[0] - a[0]) + fz * (b[1] - a[1]);
      }
      total.scale.y = Math.max(0.02, Math.abs(sum) * 0.62);
      total.position.y = 1 + (sum * 0.62) / 2;
      tag(`Sum so far: ${num(sum, 2)} μ₀`);
    };
  },
};

export default function AmpereWalk() {
  return <Stage lab={lab} />;
}
