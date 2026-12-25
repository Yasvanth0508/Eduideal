"use client";

import React from "react";
import {
  cell,
  flow,
  INK,
  num,
  plot,
  Stage,
  winding,
  zigzag,
  type Lab,
  type V3,
} from "../../shared/lab";

const TOP = 3.35;
const LOW = 2.05;
const BASE = 0.6;
const tau = (l: number) => l / 4; // the lamp branch has a resistance of 4 Ω
const lab: Lab = {
  title: "The Lamp That Wakes Up Late",
  badge: "Self induction",
  view: { position: [0.4, 3, 9.2], target: [0, 2.1, 0] },
  controls: [
    {
      id: "k",
      label: "Key",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "closed" : "open"),
    },
    {
      id: "l",
      label: "Self inductance L of the coil",
      unit: "H",
      min: 1,
      max: 8,
      step: 0.5,
      initial: 4,
    },
  ],
  readouts: (v) => [
    ["Resistance of each branch", "4 Ω"],
    ["Lamp B reaches 63 % after", `${num(tau(v.l), 2)} s`],
  ],
  modes: [
    {
      id: "lamps",
      label: "Two lamps, one coil",
      steps: [
        {
          title: "Two equal branches",
          text: "Lamp A is in series with a resistor, lamp B with a coil on an iron core. Both branches have the same resistance.",
          set: { k: 0, l: 6 },
        },
        {
          title: "Close the key",
          text: "Lamp A lights at once. Lamp B wakes up late: the growing current induces a back emf in the coil, and this opposes the growth.",
          equation: "ε = −L dI/dt",
          set: { k: 1 },
        },
        {
          title: "Equal in the end",
          text: "When the current is steady there is no back emf any more. Both lamps are equally bright.",
          set: { k: 1 },
        },
        {
          title: "Open the key",
          text: "The lamps do not go out at once! The coil keeps its current going, and it returns through lamp A, now the other way.",
          set: { k: 0 },
        },
        {
          title: "Take a smaller coil",
          text: "With less inductance the delay is short.",
          set: { k: 1, l: 1 },
        },
      ],
      legend: [
        ["#64748B", "Lamp A with a resistor"],
        [INK.copper, "Lamp B with a coil"],
        [INK.current, "Current"],
      ],
      takeaway:
        "A coil opposes every change of its own current: a rise and also a fall.",
    },
  ],
  build(kit) {
    kit.shadow(-1.4, 0, 5.4, 2);
    const wire = "#64748B";
    const frame = (y: number) => {
      kit.wire(
        [
          [-3.6, BASE, 0],
          [-3.6, y, 0],
          [0.5, y, 0],
          [0.5, BASE, 0],
        ],
        wire,
        0.035,
      );
    };
    frame(TOP);
    frame(LOW);
    kit.wire(
      [
        [-3.6, BASE, 0],
        [-2.75, BASE, 0],
      ],
      wire,
      0.035,
    );
    kit.wire(
      [
        [-1.45, BASE, 0],
        [-0.95, BASE, 0],
      ],
      wire,
      0.035,
    );
    kit.wire(
      [
        [-0.1, BASE, 0],
        [0.5, BASE, 0],
      ],
      wire,
      0.035,
    );
    cell(kit, [-2.1, BASE, 0]);
    const key = kit.group([-0.95, BASE, 0]);
    const blade = kit.cylinder(
      0.045,
      0.9,
      kit.metal(INK.gold),
      [0.45, 0, 0],
      key,
    );
    blade.rotation.z = Math.PI / 2;
    for (const x of [-0.95, -0.1])
      kit.ion("", INK.dark, 0.09).position.set(x, BASE, 0);
    zigzag(kit, [-2.4, TOP, 0], 1.5, "#475569");
    const bar = kit.cylinder(0.2, 1.9, kit.metal("#64748B"), [-2.4, LOW, 0]);
    bar.rotation.z = Math.PI / 2;
    kit.mesh(winding(0.36, 1.5, 9, 0.05), kit.metal(INK.copper), [
      -2.4,
      LOW,
      0,
    ]);
    const lamps = [kit.bulb([-0.55, TOP, 0]), kit.bulb([-0.55, LOW, 0])];
    kit.label("A", [-0.05, TOP + 0.35, 0.2]);
    kit.label("B", [-0.05, LOW + 0.35, 0.2], { tone: INK.copper });
    const path = (points: V3[]) =>
      kit.path(
        points.flatMap((p, i) => (i ? [p] : [p])),
        0.02,
      );
    const dot = () => kit.ion("", INK.current, 0.075);
    // The gold end of the cell is on the right.
    const ways = [TOP, LOW].map((y) =>
      flow(
        kit,
        path([
          [-1.45, BASE, 0.1],
          [0.5, BASE, 0.1],
          [0.5, y, 0.1],
          [-3.6, y, 0.1],
          [-3.6, BASE, 0.1],
          [-2.75, BASE, 0.1],
        ]),
        14,
        dot,
      ),
    );
    const back = flow(
      kit,
      path([
        [0.5, LOW, 0.1],
        [-3.6, LOW, 0.1],
        [-3.6, TOP, 0.1],
        [0.5, TOP, 0.1],
        [0.5, LOW + 0.01, 0.1],
      ]),
      14,
      dot,
    );
    const graph = plot(
      kit,
      [1.45, 1, 0],
      2.4,
      2.3,
      ["Time (s)", "Current (A)"],
      [0, 4],
      [0, 1.1],
    );
    const curves = [
      graph.curve("#64748B", 0.045),
      graph.curve(INK.copper, 0.045),
    ];
    const dots = [graph.dot("#64748B", 0.11), graph.dot(INK.copper, 0.11)];
    let clock = 9;
    let was = -1;
    let start = 0;
    let coil = 0;
    let blink = 0;
    return ({ dt, v }) => {
      const on = v.k > 0.5;
      if (was !== Number(on)) {
        if (was >= 0) clock = 0;
        was = Number(on);
        start = coil;
      }
      clock += dt;
      const time = tau(v.l);
      // After opening, the coil drives its current through both branches: 8 Ω.
      const rule = (t: number) =>
        on
          ? 1 - (1 - start) * Math.exp(-t / time)
          : start * Math.exp((-2 * t) / time);
      coil = clock > 8 ? (on ? 1 : 0) : rule(clock);
      const a = on ? 1 : coil;
      blink += ((on ? 0 : 0.7) - blink) * Math.min(1, dt * 14);
      key.rotation.z = blink;
      lamps[0].set(a * a);
      lamps[1].set(coil * coil);
      ways[0](dt, 0.16, on);
      ways[1](dt, 0.16 * coil, on && coil > 0.02);
      back(dt, 0.2 * coil, !on && coil > 0.03);
      const id = `${on}|${v.l.toFixed(1)}|${start.toFixed(2)}`;
      const now = Math.min(clock, 4);
      curves[0]((t) => (on ? 1 : rule(t)), id, now);
      curves[1](rule, id, now);
      dots[0](now, a);
      dots[1](now, coil);
    };
  },
};

export default function LazyLamp() {
  return <Stage lab={lab} />;
}
