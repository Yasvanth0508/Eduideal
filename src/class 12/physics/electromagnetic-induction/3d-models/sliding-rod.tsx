"use client";

import React from "react";
import {
  INK,
  noise,
  num,
  rod,
  Stage,
  vector,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { aroundBox, fieldMarks } from "../../shared/coils";

const OHM = 2;
const LEFT = -2.7;
const emf = (v: Record<string, number>) => v.b * v.l * v.s;
const sliders = ["flux", "energy"];
const lab: Lab = {
  title: "The Rod on Rails",
  badge: "|ε| = B l v",
  view: { position: [0.7, 3.1, 9.1], target: [0, 2.05, 0] },
  controls: [
    {
      id: "s",
      label: "Speed of the rod v",
      unit: "m/s",
      min: 0,
      max: 6,
      step: 0.5,
      initial: 3,
    },
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0.1,
      max: 1,
      step: 0.1,
      initial: 0.5,
    },
    {
      id: "l",
      label: "Length of the rod l",
      unit: "m",
      min: 0.3,
      max: 0.8,
      step: 0.1,
      initial: 0.6,
      modes: sliders,
    },
  ],
  readouts: (v, mode) => {
    const e = emf(mode === "force" ? { ...v, l: 0.7 } : v);
    const i = e / OHM;
    const l = mode === "force" ? 0.7 : v.l;
    return mode === "force"
      ? [
          ["Length of the rod", "0.7 m"],
          ["Force on one electron evB", `${num(1.6 * v.b * v.s, 2)} × 10⁻¹⁹ N`],
          ["Emf Blv", `${num(e, 2)} V`],
        ]
      : [
          ["Emf Blv", `${num(e, 2)} V`],
          ["Current ε/R, R = 2 Ω", `${num(i, 2)} A`],
          ...(mode === "energy"
            ? ([
                ["Force needed BIl", `${num(v.b * i * l, 3)} N`],
                ["Power of the hand Fv", `${num(v.b * i * l * v.s, 2)} W`],
                ["Power in the lamp I²R", `${num(i * i * OHM, 2)} W`],
              ] as [string, string][])
            : []),
        ];
  },
  modes: [
    {
      id: "flux",
      label: "The flux grows",
      steps: [
        {
          title: "A frame with a moving side",
          text: "The rod XY slides on the metal frame PQRT. The field points into the page (×). The blue area is the closed loop.",
          equation: "φ = B x l",
          set: { s: 1.5, b: 0.5, l: 0.6 },
        },
        {
          title: "The area grows",
          text: "In each second the rod sweeps the area l × v. The flux changes and an emf is induced.",
          equation: "|ε| = dφ/dt = B l v",
          set: { s: 3 },
        },
        {
          title: "Twice as fast",
          text: "The area grows twice as fast, so the emf doubles. When the rod turns back, the current turns too.",
          set: { s: 6 },
        },
        {
          title: "Longer rod, stronger field",
          text: "All three factors count in the same way.",
          set: { s: 3, b: 1, l: 0.8 },
        },
      ],
      legend: [
        ["#60A5FA", "Field into the page"],
        [INK.velocity, "Velocity"],
        [INK.current, "Induced current"],
      ],
      takeaway:
        "Motional emf: a wire that cuts across field lines acts like a cell.",
    },
    {
      id: "force",
      label: "Look inside the rod",
      steps: [
        {
          title: "A rod at rest",
          text: "The free electrons are spread evenly over the rod.",
          set: { s: 0, b: 0.5 },
        },
        {
          title: "Now it moves to the right",
          text: "We travel with the rod, so the field marks run past. The electrons move with the rod and the field pushes them down.",
          equation: "F = e v B",
          set: { s: 3 },
        },
        {
          title: "The rod becomes a cell",
          text: "The lower end is negative and the upper end is positive. The work done on a unit charge along the rod is the emf.",
          equation: "ε = W/q = B v l",
          set: { s: 6 },
        },
      ],
      legend: [
        [INK.electron, "Free electrons"],
        [INK.positive, "Positive end"],
        [INK.velocity, "Velocity of the rod"],
        [INK.force, "Magnetic force on an electron"],
      ],
      takeaway:
        "The emf comes from the magnetic force on the charges inside the moving rod.",
    },
    {
      id: "energy",
      label: "Who pays for the light?",
      steps: [
        {
          title: "Pull the rod",
          text: "The lamp glows. But the current in the rod feels a force of the field, and it points against the motion.",
          equation: "F = B I l",
          set: { s: 3, b: 0.8, l: 0.7 },
        },
        {
          title: "Pull faster",
          text: "More light, but also a stronger drag. The hand must work harder.",
          set: { s: 6 },
        },
        {
          title: "The balance",
          text: "The power of the hand is just as large as the power in the lamp.",
          equation: "F v = I² R",
          set: { s: 4.5 },
        },
      ],
      legend: [
        [INK.velocity, "Force of the hand"],
        [INK.force, "Magnetic drag"],
        [INK.current, "Induced current"],
      ],
      takeaway:
        "Electrical energy is not free: it comes from the work of the hand.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.2);
    if (mode === "force") {
      const marks = fieldMarks(
        kit,
        Array.from(
          { length: 36 },
          (_, i): V3 => [(i % 9) - 4, 0.8 + Math.floor(i / 9) * 0.86, -0.6],
        ),
      );
      const body = kit.cylinder(
        0.42,
        3,
        kit.material("#CBD5E1", { opacity: 0.35 }),
        [0, 2.1, 0],
      );
      body.userData.lift = -1;
      const electrons = kit.electrons(18);
      const plus = Array.from({ length: 5 }, () =>
        kit.ion("+", INK.positive, 0.13),
      );
      const big = kit.ion("−", INK.electron, 0.2, undefined, "#713f12");
      const push = vector(kit, INK.force, 0.055);
      const go = vector(kit, INK.velocity, 0.055);
      const whole = vector(kit, INK.velocity, 0.08);
      const ends = [
        kit.label("", [1.05, 3.5, 0], { tone: INK.positive }),
        kit.label("", [1.05, 0.7, 0], { tone: INK.electron }),
      ];
      const meter = kit.meter([2.9, 2.1, 0]);
      let shift = 0;
      let gone = 0;
      return ({ dt, t, v }) => {
        const wanted = Math.min(1, (v.s * v.b) / 3);
        shift += (wanted - shift) * Math.min(1, dt * 2.5);
        gone = wrap(gone + dt * v.s * 0.22);
        marks.forEach((mark, i) => {
          mark.position.x = (i % 9) - 4 - gone;
          mark.scale.setScalar(0.6 + v.b * 0.7);
        });
        electrons.forEach((electron, i) => {
          const even = (i + 0.5) / 18;
          const low = even ** (1 + shift * 1.8) * (1 - shift * 0.12);
          electron.position.set(
            Math.sin(i * 2.4) * 0.24 + Math.sin(t * 5 + i) * 0.03,
            0.75 + low * 2.7 + Math.sin(t * 6 + i * 1.7) * 0.03,
            Math.cos(i * 2.4) * 0.2 + 0.1,
          );
        });
        plus.forEach((ion, i) => {
          ion.visible = shift > 0.12 + i * 0.12;
          ion.position.set((noise(i, 2) - 0.5) * 0.4, 3.4 - i * 0.2, 0.42);
        });
        big.position.set(-1.6, 2.1, 0.2);
        const f = v.b * v.s;
        push([-1.6, 2.1, 0.3], [-1.6, 2.1 - 0.3 - f * 0.18, 0.3], f > 0.02);
        go([-1.6, 2.1, 0.3], [-1.25 + v.s * 0.09, 2.1, 0.3], v.s > 0.02);
        whole([-0.3, 4, 0], [0.1 + v.s * 0.14, 4, 0], v.s > 0.02);
        ends[0](shift > 0.1 ? "Positive end" : "");
        ends[1](shift > 0.1 ? "Negative end" : "");
        meter.set(`${num(v.b * 0.7 * v.s, 2)} V`);
      };
    }
    const middle = 2.15;
    fieldMarks(
      kit,
      Array.from(
        { length: 32 },
        (_, i): V3 => [
          (i % 8) * 0.92 - 3.1,
          0.75 + Math.floor(i / 8) * 0.93,
          -0.35,
        ],
      ),
    ).forEach((mark) => {
      mark.children[0].userData.lift = -1;
    });
    const rails = [
      rod(kit, "#94A3B8", 0.05),
      rod(kit, "#94A3B8", 0.05),
      rod(kit, "#94A3B8", 0.05),
    ];
    const bar = rod(kit, INK.copper, 0.085);
    const sheet = kit.box(
      [1, 1, 0.02],
      kit.material("#93C5FD", { opacity: 0.4 }),
      [0, 0, -0.1],
    );
    sheet.userData.lift = -0.5;
    const balls = Array.from({ length: 14 }, () =>
      kit.ion("", INK.current, 0.09),
    );
    const go = vector(kit, INK.velocity, 0.065);
    const drag = vector(kit, INK.force, 0.065);
    const energy = mode === "energy";
    const lamp = energy ? kit.bulb([LEFT - 0.75, middle - 0.3, 0.1]) : null;
    const letters = ["P", "Q", "R", "T", "X", "Y"].map(
      (name) => kit.text(name, 0.46, INK.dark, [0, 0, 0.1]).holder,
    );
    const tag = kit.label("", [0, 4.2, 0], { tone: INK.voltage });
    let x = -1.6;
    let sense = 1;
    let phase = 0;
    return ({ dt, v }) => {
      x += sense * v.s * 0.3 * dt;
      if (x > 2.55) sense = -1;
      if (x < -1.7) sense = 1;
      const tall = v.l * 3.2;
      const low = middle - tall / 2;
      const high = middle + tall / 2;
      rails[0]([LEFT, low, 0], [3.2, low, 0]);
      rails[1]([LEFT, high, 0], [3.2, high, 0]);
      rails[2]([LEFT, low, 0], [LEFT, high, 0]);
      bar([x, low - 0.16, 0.08], [x, high + 0.16, 0.08]);
      sheet.position.set((LEFT + x) / 2, middle, -0.1);
      sheet.scale.set(x - LEFT, tall, 1);
      const e = emf(v);
      const long = 2 * (x - LEFT + tall);
      // Flux into the page grows: the current runs anticlockwise to oppose it.
      phase += (sense * e * 0.75 * dt) / long;
      balls.forEach((ball, i) => {
        const [bx, by] = aroundBox(
          phase + i / balls.length,
          [LEFT, x],
          [low, high],
        );
        ball.position.set(bx, by, 0.12);
        ball.visible = e > 0.001;
      });
      go(
        [x, middle + (energy ? 0.25 : 0), 0.25],
        [
          x + sense * (energy ? 0.35 + e * 0.45 : 0.35 + v.s * 0.13),
          middle + (energy ? 0.25 : 0),
          0.25,
        ],
        v.s > 0.01,
      );
      drag(
        [x, middle - 0.25, 0.25],
        [x - sense * (0.35 + e * 0.45), middle - 0.25, 0.25],
        energy && v.s > 0.01,
      );
      if (lamp) lamp.set(Math.min(1, (e * e) / 5));
      [
        [3.2, high + 0.3],
        [LEFT, high + 0.3],
        [LEFT, low - 0.3],
        [3.2, low - 0.3],
        [x, high + 0.38],
        [x, low - 0.38],
      ].forEach(([lx, ly], i) => letters[i].position.set(lx, ly, 0.1));
      tag(`ε = ${num(e, 2)} V`);
    };
  },
};

export default function SlidingRod() {
  return <Stage lab={lab} />;
}
