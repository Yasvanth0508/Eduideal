"use client";

import React from "react";
import {
  clamp,
  flow,
  INK,
  num,
  smooth,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { tag } from "../../shared/optics";
import { core, hole, roam, SOLID, source } from "../../shared/solid";

const HALF = 1.95;
const Y = 2.85;
const HIGH = 1.55;
const DEEP = 1;
const VB = 0.7;
const R = 100;
const amps = (volts: number) => Math.max(0, volts - VB) / R;
/** Half width of the depletion region in the drawing. */
const region = (volts: number) =>
  volts > 0
    ? 0.5 * Math.sqrt(clamp(1 - volts / VB, 0.02, 1))
    : 0.5 + 0.75 * (1 - Math.exp(volts / 3.2));

const lab: Lab = {
  title: "Forward and Reverse Bias",
  badge: "I = (V − V_B)/R",
  view: { position: [0.3, 3.1, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "f",
      label: "Battery voltage",
      unit: "V",
      min: 0,
      max: 3,
      step: 0.1,
      initial: 0,
      modes: ["forward"],
      display: (value) => num(value, 1),
    },
    {
      id: "r",
      label: "Battery voltage",
      unit: "V",
      min: 0,
      max: 10,
      step: 0.5,
      initial: 0,
      modes: ["reverse"],
      display: (value) => num(value, 1),
    },
  ],
  readouts: (v, mode) =>
    mode === "forward"
      ? [
          ["Barrier V_B − V", v.f < VB ? `${num(VB - v.f, 1)} V` : "overcome"],
          [
            "Current",
            v.f > VB ? `${num(amps(v.f) * 1000, 0)} mA` : "almost zero",
          ],
          ["Resistance of the diode", v.f > VB ? "small" : "large"],
        ]
      : [
          ["Barrier V_B + V", `${num(VB + v.r, 1)} V`],
          ["Current", v.r > 0 ? "some μA, minority carriers" : "zero"],
          ["Resistance of the diode", "very large"],
        ],
  modes: [
    {
      id: "forward",
      label: "Forward bias",
      steps: [
        {
          title: "Plus to p, minus to n",
          text: "The positive pole is joined to the p-side, the negative pole to the n-side. This is forward bias. At 0 V the depletion region has its normal width.",
          set: { f: 0 },
        },
        {
          title: "Below the barrier",
          text: "The battery pushes holes and electrons towards the junction. The depletion region becomes narrower. But 0.4 V is not enough to cross, so the lamp stays dark.",
          equation: "V < V_B → no current",
          set: { f: 0.4 },
        },
        {
          title: "Above the barrier",
          text: "Now holes and electrons cross the junction, meet and recombine. The battery sends new ones without a break. A large current flows and the lamp shines.",
          equation: "V > V_B → I = (V − V_B)/R",
          set: { f: 3 },
        },
      ],
      legend: [
        [SOLID.hole, "Holes"],
        [SOLID.electron, "Electrons"],
        ["#FDE68A", "Depletion region"],
        [INK.current, "Current"],
      ],
      takeaway:
        "Forward bias: narrow depletion region, low barrier, large current.",
    },
    {
      id: "reverse",
      label: "Reverse bias",
      steps: [
        {
          title: "Turn the battery round",
          text: "Now the negative pole is joined to the p-side and the positive pole to the n-side. This is reverse bias.",
          set: { r: 0 },
        },
        {
          title: "Carriers are pulled away",
          text: "The holes are pulled to the negative pole and the electrons to the positive pole. More ions lose their carriers, and the depletion region becomes wide.",
          equation: "Barrier = V_B + V",
          set: { r: 5 },
        },
        {
          title: "Only a tiny leak",
          text: "The majority carriers cannot cross. Only a few minority carriers are swept across by the field. This current is some millionths of an ampere, and the lamp stays dark.",
          equation: "Reverse current ~ μA",
          set: { r: 10 },
        },
      ],
      legend: [
        [SOLID.hole, "Holes"],
        [SOLID.electron, "Electrons"],
        ["#FDE68A", "Depletion region"],
      ],
      takeaway:
        "Reverse bias: wide depletion region, high barrier, almost no current.",
    },
  ],
  build(kit, mode) {
    const forward = mode === "forward";
    kit.shadow(0, 0.2, 9, 3);
    for (const side of [-1, 1]) {
      const block = kit.box(
        [HALF, HIGH, DEEP],
        kit.material(side < 0 ? SOLID.p : SOLID.n, { opacity: 0.32 }),
        [(side * HALF) / 2, Y, 0],
      );
      block.userData.lift = -1.5;
      kit.box([0.14, HIGH, DEEP], kit.metal("#94A3B8"), [
        side * (HALF + 0.07),
        Y,
        0,
      ]);
    }
    kit.label("p-side", [-1.45, Y + HIGH / 2 + 0.28, 0], { tone: SOLID.hole });
    kit.label("n-side", [1.45, Y + HIGH / 2 + 0.28, 0], { tone: "#2563EB" });
    const wall = kit.box(
      [1, HIGH + 0.02, DEEP + 0.02],
      kit.material("#FDE68A", { opacity: 0.45 }),
      [0, Y, 0],
    );
    wall.userData.lift = -1.2;
    const wallName = tag(kit, "", "#B45309");
    const ions = [-1, 1].flatMap((side) =>
      Array.from({ length: 8 }, (_, i) => {
        const x = side * (0.2 + (i % 4) * 0.36);
        const ball = core(kit, side < 0 ? -1 : 1, 0.14);
        ball.position.set(x, Y - 0.34 + Math.floor(i / 4) * 0.68, 0.24);
        return { x: Math.abs(x), ball };
      }),
    );
    // Circuit: left wire, battery, resistor with lamp, right wire.
    const left = kit.wire(
      [
        [-HALF - 0.1, Y, 0],
        [-3.55, Y, 0],
        [-3.55, 0.62, 0],
        [-1.45, 0.62, 0],
      ],
      "#475569",
      0.05,
    );
    const right = kit.wire(
      [
        [-0.16, 0.62, 0],
        [3.55, 0.62, 0],
        [3.55, 1.35, 0],
      ],
      "#475569",
      0.05,
    );
    const up = kit.wire(
      [
        [3.55, 1.72, 0],
        [3.55, Y, 0],
        [HALF + 0.1, Y, 0],
      ],
      "#475569",
      0.05,
    );
    const turnBattery = source(kit, [-0.75, 0.62, 0], 0.95);
    turnBattery(!forward);
    const lamp = kit.bulb([3.55, 1.55, 0]);
    const plus = tag(kit, "+", INK.positive);
    const minus = tag(kit, "−", INK.negative);
    const volts = tag(kit, "");
    const wires = [left, right, up].map((line, i) =>
      flow(kit, line, i === 1 ? 7 : 6),
    );
    const holes = Array.from({ length: 11 }, () => hole(kit, 0.11));
    const electrons = kit.electrons(11);
    const flashes = Array.from({ length: 3 }, () => kit.halo("#FDBA3B", 0.8));
    const arrow = vector(kit, INK.current, 0.06);
    const arrowName = tag(kit, "current", INK.current);
    const leak = [kit.electron(), hole(kit, 0.11)];
    let run = 0;
    return ({ t, dt, v }) => {
      const value = forward ? v.f : -v.r;
      const w = region(value);
      const strong = clamp(amps(value) / 0.023);
      run += dt * (0.08 + 0.32 * strong);
      wall.scale.x = 2 * w;
      ions.forEach(({ x, ball }) => {
        const bare = smooth((w - x) / 0.14, -0.4, 0.8);
        ball.visible = bare > 0.05;
        ball.scale.setScalar(Math.max(0.05, bare));
      });
      const crossing = strong > 0.02;
      const room = HALF - w - 0.2;
      const pull = forward ? 0 : clamp(v.r / 10);
      const move = (i: number, side: number) => {
        const [x, y, z] = roam(
          i + (side > 0 ? 50 : 0),
          t,
          [side * (w + 0.1 + room / 2 + pull * 0.06), Y, 0.05],
          [room, 1.25, 0.65],
          1.8,
        );
        if (!crossing) return [x, y, z] as const;
        // A stream from the metal contact to the junction.
        const u = wrap(run + i * 0.618);
        return [side * (HALF - 0.08 - (HALF - 0.1) * u), y, z] as const;
      };
      holes.forEach((ball, i) => {
        ball.position.set(...move(i, -1));
      });
      electrons.forEach((ball, i) => {
        ball.position.set(...move(i, 1));
      });
      flashes.forEach((flash, i) => {
        const beat = wrap(run * 2.4 + i / 3);
        flash.visible = crossing;
        flash.position.set(0, Y - 0.45 + i * 0.45, 0.45);
        flash.scale.setScalar(0.35 + 0.55 * beat);
        flash.material.opacity = strong * (1 - beat);
      });
      leak.forEach((ball, i) => {
        ball.visible = !forward && v.r > 0.4;
        const u = wrap(t * 0.16 + i * 0.5);
        const from = i ? 1.5 : -1.5;
        ball.position.set(from - 2 * from * u, Y + (i ? -0.55 : 0.55), 0.55);
      });
      lamp.set(strong);
      // Electrons go from the negative pole to the n-side.
      wires.forEach((go, i) =>
        go(dt, (i === 0 ? 0.13 : i === 1 ? 0.13 : 0.2) * strong, crossing),
      );
      arrow(
        [-0.8, Y + HIGH / 2 + 0.62, 0],
        [0.8, Y + HIGH / 2 + 0.62, 0],
        crossing,
      );
      arrowName(
        [1.5, Y + HIGH / 2 + 0.62, 0],
        crossing,
        `${num(amps(value) * 1000, 0)} mA`,
      );
      wallName(
        [0, Y - HIGH / 2 - 0.3, 0.5],
        true,
        w > 0.62
          ? "wide depletion region"
          : w < 0.3
            ? "narrow depletion region"
            : "depletion region",
      );
      plus([forward ? -2.55 : 2.55, Y + 0.3, 0.2]);
      minus([forward ? 2.55 : -2.55, Y + 0.3, 0.2]);
      volts([-0.75, 0.05, 0.4], true, `${num(Math.abs(value), 1)} V`);
    };
  },
};

export default function BiasedDiode() {
  return <Stage lab={lab} />;
}
