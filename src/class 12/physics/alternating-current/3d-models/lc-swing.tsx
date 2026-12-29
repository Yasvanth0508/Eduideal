"use client";

import React from "react";
import {
  column,
  INK,
  num,
  plot,
  rod,
  Stage,
  vector,
  winding,
  wrap,
  type Lab,
} from "../../shared/lab";
import { clock, clockControls, rad } from "../../shared/ac";
import { aroundBox } from "../../shared/coils";

const clocks = clockControls.map((control) => ({
  ...control,
  modes: ["circuit", "spring"],
}));
const lab: Lab = {
  title: "The Electric Swing",
  badge: "ω = 1 / √(LC)",
  view: { position: [0.4, 3, 9.3], target: [0, 2.05, 0] },
  controls: [
    ...clocks,
    {
      id: "b",
      label: "Resistance in the circuit",
      min: 0,
      max: 5,
      step: 0.5,
      initial: 0,
      modes: ["damped"],
      display: (value) => (value < 0.25 ? "none" : `${num(value, 1)} × R`),
    },
  ],
  readouts: (v, mode) =>
    mode === "damped"
      ? [
          ["Kind of oscillation", v.b < 0.25 ? "undamped" : "damped"],
          [
            "Energy lost as heat",
            v.b < 0.25 ? "none" : "a part in every swing",
          ],
        ]
      : v.run > 0.5
        ? [["Total energy", "always the same"]]
        : [
            [
              "Energy in the capacitor",
              `${num(100 * Math.cos(rad(v.u)) ** 2, 0)} %`,
            ],
            [
              "Energy in the inductor",
              `${num(100 * Math.sin(rad(v.u)) ** 2, 0)} %`,
            ],
          ],
  modes: [
    {
      id: "circuit",
      label: "Coil and capacitor",
      steps: [
        {
          title: "Capacitor full",
          text: "All the energy is in the electric field between the plates. The current is still zero.",
          equation: "U = q₀²/2C, I = 0",
          set: { run: 0, u: 0 },
        },
        {
          title: "Discharging",
          text: "Electrons stream through the coil. The electric field gets weaker and the magnetic field grows.",
          set: { run: 0, u: 45 },
        },
        {
          title: "Coil full",
          text: "The plates are empty and the current is largest. All the energy is in the magnetic field.",
          equation: "U = ½LI₀²",
          set: { run: 0, u: 90 },
        },
        {
          title: "Charged the other way",
          text: "The coil keeps the current going until the plates are full again, now with opposite signs.",
          set: { run: 0, u: 180 },
        },
        {
          title: "On and on",
          text: "Without loss this never ends.",
          equation: "ω = 1/√(LC)",
          set: { run: 1 },
        },
      ],
      legend: [
        [INK.field, "Electric field and its energy"],
        [INK.magnetic, "Magnetic field and its energy"],
        [INK.electron, "Electrons"],
      ],
      takeaway:
        "The energy swings between the electric field of C and the magnetic field of L.",
    },
    {
      id: "spring",
      label: "Like a spring",
      steps: [
        {
          title: "Stretched spring",
          text: "The charge q is like the stretch x of the spring. Full plates are like a fully stretched spring.",
          equation: "q ↔ x",
          set: { run: 0, u: 0 },
        },
        {
          title: "Fastest in the middle",
          text: "The current is like the speed of the block. In the middle the block is fastest and the spring is relaxed.",
          equation: "I ↔ v",
          set: { run: 0, u: 90 },
        },
        {
          title: "Swing together",
          text: "L is like the mass: it keeps things going. 1/C is like the stiffness of the spring.",
          equation: "L ↔ m, 1/C ↔ k",
          set: { run: 1 },
        },
      ],
      legend: [
        [INK.field, "Charge ↔ stretch"],
        [INK.magnetic, "Current ↔ speed"],
        [INK.electron, "Electrons"],
      ],
      takeaway:
        "d²q/dt² + q/LC = 0 has the same form as the equation of a mass on a spring.",
    },
    {
      id: "damped",
      label: "With resistance",
      steps: [
        {
          title: "Undamped",
          text: "No resistance, no loss. All swings are equally large.",
          set: { b: 0 },
        },
        {
          title: "Damped",
          text: "A real wire has a resistance. In every swing some energy becomes heat, and the swings get smaller.",
          set: { b: 1.5 },
        },
        {
          title: "Strongly damped",
          text: "A large resistance stops the oscillation soon.",
          set: { b: 5 },
        },
      ],
      legend: [
        [INK.voltage, "Charge on the plates"],
        [INK.heat, "Energy turned into heat"],
        [INK.electron, "Electrons"],
      ],
      takeaway:
        "Undamped: the amplitude stays the same. Damped: the amplitude gradually decreases.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.8, 0, 4.8, 2.2);
    const [left, right, low, high] = [-3.5, -0.2, 1, 3.15];
    const X = (left + right) / 2;
    kit.wire(
      [
        [X - 0.4, high, 0],
        [left, high, 0],
        [left, low, 0],
        [X - 0.95, low, 0],
      ],
      "#94A3B8",
      0.05,
    );
    kit.wire(
      [
        [X + 0.4, high, 0],
        [right, high, 0],
        [right, low, 0],
        [X + 0.95, low, 0],
      ],
      "#94A3B8",
      0.05,
    );
    for (const side of [-1, 1])
      kit.box([0.1, 1.25, 1], kit.metal("#94A3B8"), [X + side * 0.4, high, 0]);
    kit.mesh(winding(0.42, 1.9, 7, 0.055), kit.metal(INK.copper), [X, low, 0]);
    kit.label("C", [X, 4.05, 0], { tone: INK.field });
    kit.label("L", [X, 0.35, 0.3], { tone: INK.copper });
    const electrons = kit.electrons(18);
    const plates = [-1, 1].map((side) =>
      Array.from({ length: 9 }, (_, i) => {
        const at: [number, number, number] = [
          X + side * 0.28,
          high - 0.42 + (i % 3) * 0.42,
          -0.28 + Math.floor(i / 3) * 0.28,
        ];
        const plus = kit.ion("+", INK.positive, 0.1);
        const minus = kit.electron();
        plus.position.set(...at);
        minus.position.set(...at);
        return { plus, minus, order: (i * 5) % 9 };
      }),
    );
    const electric = [-0.3, 0.05, 0.4].map((y) => ({
      y,
      draw: vector(kit, INK.field, 0.03),
    }));
    const magnetic = [-0.2, 0, 0.2].map((y) => ({
      y,
      draw: vector(kit, INK.magnetic, 0.045),
    }));
    /**
     * `q` is the charge of the left plate. A positive current runs through the
     * coil from left to right, so the electrons go the other way.
     */
    const show = (q: number, current: number, phase: number) => {
      plates.forEach((list, k) =>
        list.forEach(({ plus, minus, order }) => {
          const here = k ? -q : q;
          const on = Math.abs(here) * 9 > order + 0.5;
          plus.visible = on && here > 0;
          minus.visible = on && here < 0;
        }),
      );
      electric.forEach(({ y, draw }) => {
        const reach = 0.2 * Math.abs(q);
        draw(
          [X - Math.sign(q) * reach, high + y, 0.35],
          [X + Math.sign(q) * reach, high + y, 0.35],
          Math.abs(q) > 0.15,
        );
      });
      magnetic.forEach(({ y, draw }) =>
        draw(
          [X + current * 0.8, low + y, 0.05],
          [X - current * 0.8, low + y, 0.05],
          Math.abs(current) > 0.08,
        ),
      );
      electrons.forEach((ball, i) => {
        const [x, y] = aroundBox(phase + i / 18, [left, right], [low, high]);
        const inGap = y > high - 0.05 && Math.abs(x - X) < 0.42;
        const inCoil = y < low + 0.05 && Math.abs(x - X) < 0.98;
        ball.visible = !inGap;
        ball.position.set(x, inCoil ? low + 0.42 : y, 0.05);
      });
    };
    let phase = 0;
    if (mode === "damped") {
      const graph = plot(
        kit,
        [0.75, 1.95, 0],
        3.15,
        1.9,
        ["Time", "Charge"],
        [0, 12],
        [-1.1, 1.1],
      );
      const guide = graph.curve("#C4B5FD", 0.018, 150);
      const trace = graph.curve(INK.voltage, 0.045, 150);
      const dot = graph.dot(INK.voltage, 0.12);
      const heat = column(kit, [3.4, 0.25, 0.4], 1.1, INK.heat, 0.2);
      kit.label("Heat", [2.6, 0.7, 0.4], { tone: INK.heat });
      let time = 0;
      let was = -1;
      return ({ dt, v }) => {
        const key = Math.round(v.b * 2);
        if (key !== was) {
          was = key;
          time = 0;
        }
        time += dt * 1.5;
        if (time > 13) time = 0;
        const now = Math.min(time, 12);
        const loss = v.b * 0.075;
        const charge = (x: number) => Math.exp(-loss * x) * Math.cos(x * 2.4);
        const q = charge(now);
        const current = Math.exp(-loss * now) * Math.sin(now * 2.4);
        phase = wrap(phase - current * dt * 0.16);
        show(q, current, phase);
        guide(charge, key);
        trace(charge, key, now);
        dot(now, q);
        heat(1 - Math.exp(-2 * loss * now));
      };
    }
    const spring = mode === "spring";
    const bars = spring
      ? null
      : [
          { x: 1.6, tone: INK.field, name: "Electric" },
          { x: 3, tone: INK.magnetic, name: "Magnetic" },
        ].map(({ x, tone, name }) => {
          kit.label(name, [x, 0.42, 0.3], { tone });
          return column(kit, [x, 0.85, 0], 2.7, tone, 0.36);
        });
    if (!spring) kit.label("Total energy: constant", [2.3, 4.05, 0]);
    let block = null as ReturnType<typeof kit.group> | null;
    const coils = Array.from({ length: spring ? 16 : 0 }, () =>
      rod(kit, "#64748B", 0.035),
    );
    const speed = vector(kit, INK.magnetic, 0.055);
    const stretch = vector(kit, INK.field, 0.055);
    if (spring) {
      kit.shadow(2.3, 0, 3.6, 2.2);
      kit.box([3.4, 0.1, 1], kit.material("#CBD5E1"), [2.3, 1.45, 0]);
      kit.box([0.12, 1.3, 1], kit.material("#64748B"), [0.6, 2.05, 0]);
      block = kit.group([2.6, 1.92, 0]);
      kit.box([0.78, 0.78, 0.8], kit.material("#A16207"), [0, 0, 0], block);
      kit.text("m", 0.7, "#ffffff", [0, 0, 0.42], block);
      kit.label("Middle position", [2.4, 1.05, 0.4]);
    }
    const tick = clock(52);
    return ({ dt, v }) => {
      const angle = tick(dt, v);
      const q = Math.cos(rad(angle));
      const current = Math.sin(rad(angle));
      phase = wrap(phase - current * dt * 0.16);
      show(q, current, phase);
      bars?.[0](q * q);
      bars?.[1](current * current);
      if (block) {
        const x = 2.4 + q * 0.85;
        block.position.x = x;
        const from = 0.66;
        const to = x - 0.39;
        coils.forEach((draw, i) => {
          const at = (k: number): [number, number, number] => [
            from + ((to - from) * k) / 16,
            1.92 + (k === 0 || k === 16 ? 0 : k % 2 ? 0.2 : -0.2),
            0,
          ];
          draw(at(i), at(i + 1));
        });
        stretch([2.4, 2.75, 0], [2.4 + q * 0.85, 2.75, 0], Math.abs(q) > 0.08);
        speed(
          [x, 3.15, 0],
          [x - current * 0.9, 3.15, 0],
          Math.abs(current) > 0.08,
        );
      }
    };
  },
};

export default function LcSwing() {
  return <Stage lab={lab} />;
}
