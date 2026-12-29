"use client";

import React from "react";
import * as THREE from "three";
import {
  flow,
  INK,
  num,
  plot,
  rod,
  spread,
  Stage,
  vector,
  wrap,
  zigzag,
  type Lab,
} from "../../shared/lab";

const EMF = 10;
const INNER = 3;
const V2 = 4; // step at the negative electrode
const state = (mode: string, v: Record<string, number>) => {
  const current =
    mode === "open" ? 0 : mode === "supply" ? EMF / (v.R + INNER) : v.i;
  return {
    current,
    terminal: EMF + (mode === "charge" ? 1 : -1) * current * INNER,
  };
};

const lab: Lab = {
  title: "The Potential Staircase in a Cell",
  badge: "V = ε − I r",
  view: { position: [0.3, 3.1, 9.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "R",
      label: "External resistance R",
      unit: "Ω",
      min: 1,
      max: 50,
      step: 1,
      initial: 17,
      modes: ["supply"],
    },
    {
      id: "i",
      label: "Charging current",
      unit: "A",
      min: 0,
      max: 1.6,
      step: 0.1,
      initial: 0.8,
      modes: ["charge"],
    },
  ],
  readouts: (v, mode) => {
    const { current, terminal } = state(mode, v);
    return [
      ["emf ε", `${EMF} V`],
      ["Current I", `${num(current)} A`],
      [
        "Lost inside, I r",
        mode === "charge"
          ? "0 V, but I r is added"
          : `${num(current * INNER)} V`,
      ],
      ["Terminal voltage V", `${num(terminal)} V`],
    ];
  },
  modes: [
    {
      id: "open",
      label: "No current",
      steps: [
        {
          title: "Two steps up",
          text: "The negative plate sits 4 V below the liquid. The positive plate sits 6 V above it. Climb both steps from left to right.",
        },
        {
          title: "Their sum is the emf",
          text: "No current flows, so the liquid is flat. The total climb between the plates is the emf.",
          equation: "ε = V₁ + V₂ = 6 V + 4 V = 10 V",
        },
      ],
      legend: [
        [INK.negative, "Negative plate"],
        [INK.positive, "Positive plate"],
        ["#0E9AA7", "Potential in the electrolyte"],
      ],
      takeaway:
        "emf is the potential difference of a cell when no current flows. It is a voltage, not a force.",
    },
    {
      id: "supply",
      label: "Supplying current",
      steps: [
        {
          title: "Connect a resistor",
          text: "Now 0.5 A flows. The liquid itself resists the current, so the potential drops a little inside it.",
          equation: "I = ε / (R + r) = 10 / 20 = 0.5 A",
          set: { R: 17 },
        },
        {
          title: "The top step is lower",
          text: "The two chemical steps are unchanged, but the slope in the liquid takes away I r.",
          equation: "V = ε − I r = 10 − 1.5 = 8.5 V",
        },
        {
          title: "Draw a large current",
          text: "With a small R the current is large. The slope becomes steep and the terminal voltage falls.",
          set: { R: 1 },
        },
        {
          title: "Largest possible current",
          text: "If R were zero, only r would limit the current.",
          equation: "I_max = ε / r = 3.33 A",
        },
      ],
      legend: [
        [INK.electron, "Electron in the wire"],
        [INK.positive, "Positive ion"],
        ["#0E9AA7", "Potential in the electrolyte"],
      ],
      takeaway:
        "While a cell supplies current, its terminal voltage is less than its emf.",
    },
    {
      id: "charge",
      label: "Being charged",
      steps: [
        {
          title: "Push the current backwards",
          text: "A stronger supply drives current into the positive plate. Now the liquid slopes the other way.",
          set: { i: 0.8 },
        },
        {
          title: "The climb is higher than the emf",
          text: "The supply must give ε and also push the charge through r.",
          equation: "V = ε + I r",
          set: { i: 1.6 },
        },
      ],
      legend: [
        [INK.electron, "Electron in the wire"],
        [INK.positive, "Positive ion"],
        ["#0E9AA7", "Potential in the electrolyte"],
      ],
      takeaway: "During charging the terminal voltage is larger than the emf.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-2.1, 0, 4.4, 2.4);
    kit.box(
      [3.3, 1.7, 1.5],
      kit.material("#A7E3E8", { opacity: 0.3 }),
      [-2.1, 1.15, 0],
    );
    const plates = [
      [-3.2, INK.negative, "−"],
      [-1, INK.positive, "+"],
    ] as const;
    plates.forEach(([x, color, sign]) => {
      kit.box([0.2, 2, 1], kit.material(color), [x, 1.5, 0]);
      kit.ion(sign, color, 0.24).position.set(x, 2.72, 0);
    });
    const ions = Array.from({ length: 12 }, (_, i) =>
      kit.ion(i % 2 ? "−" : "+", i % 2 ? "#5B8DEF" : "#E2557A", 0.13),
    );
    const meter = kit.meter([-2.1, 3.05, -0.2]);
    let run: ReturnType<typeof flow> | undefined;
    if (mode !== "open") {
      const wire = kit.wire([
        [-3.2, 2.9, 0],
        [-3.2, 3.95, 0],
        [-1, 3.95, 0],
        [-1, 2.9, 0],
      ]);
      if (mode === "supply")
        zigzag(kit, [-2.1, 3.95, 0.05], 1, "#64748B", undefined, 0.06);
      else kit.supply([-2.1, 4.05, 0]).scale.setScalar(0.6);
      run = flow(kit, wire, 9);
    }
    const graph = plot(
      kit,
      [0.75, 0.75, 0],
      3.1,
      2.8,
      ["Across the cell", "Potential (V)"],
      [0, 10],
      [0, 16],
    );
    const paint = {
      low: rod(kit, INK.negative, 0.06, graph.group),
      slope: rod(kit, "#0E9AA7", 0.07, graph.group),
      high: rod(kit, INK.positive, 0.06, graph.group),
      base: rod(kit, INK.negative, 0.06, graph.group),
      top: rod(kit, INK.positive, 0.06, graph.group),
    };
    const total = vector(kit, INK.voltage, 0.045, graph.group);
    const at = (x: number, y: number) => graph.place(x, y);
    for (let i = 0; i < 12; i++)
      kit.box(
        [0.12, 0.03, 0.03],
        kit.material(INK.gold),
        [0.12 + i * 0.26, at(0, EMF)[1], -0.05],
        graph.group,
      );
    kit.label("emf 10 V", [0.55, at(0, EMF)[1] + 0.24, 0.1], {
      parent: graph.group,
      tone: INK.gold,
    });
    const totalTag = kit.group([0, 0, 0], graph.group);
    const showTotal = kit.label("", [0, 0, 0], {
      parent: totalTag,
      tone: INK.voltage,
    });
    const climber = kit.mesh(
      new THREE.SphereGeometry(0.13, 18, 12),
      kit.material(INK.gold, { clearcoat: 1 }),
      [0, 0, 0],
      graph.group,
    );
    let phase = 0;
    return ({ dt, t, v }) => {
      const { current, terminal } = state(mode, v);
      const slope = terminal - EMF;
      paint.base(at(0, 0), at(2, 0));
      paint.low(at(2, 0), at(2, V2));
      paint.slope(at(2, V2), at(7.4, V2 + slope));
      paint.high(at(7.4, V2 + slope), at(7.4, terminal));
      paint.top(at(7.4, terminal), at(9.6, terminal));
      total(at(9, 0), at(9, terminal - 0.2));
      totalTag.position.set(at(9, 0)[0] - 0.62, at(0, terminal)[1] + 0.3, 0.2);
      showTotal(`V = ${num(terminal, 1)} V`);
      const u = (t * 0.22) % 1;
      const path = [
        at(0.3, 0),
        at(2, 0),
        at(2, V2),
        at(7.4, V2 + slope),
        at(7.4, terminal),
        at(9.4, terminal),
      ];
      const leg = Math.min(4, Math.floor(u * 5));
      const part = u * 5 - leg;
      climber.position.set(
        path[leg][0] + (path[leg + 1][0] - path[leg][0]) * part,
        path[leg][1] + (path[leg + 1][1] - path[leg][1]) * part + 0.18,
        0.15,
      );
      const way = mode === "charge" ? -1 : 1;
      phase += dt * current * 0.16 * way;
      ions.forEach((ball, i) => {
        const u = wrap((i % 2 ? -1 : 1) * phase + spread(i, 0));
        ball.position.set(
          -3 + u * 1.8,
          0.6 + spread(i, 1) * 1.15 + Math.sin(t * 1.5 + i) * 0.04,
          (spread(i, 2) - 0.5) * 1,
        );
      });
      run?.(dt, current * 0.16 * way);
      meter.set(`${terminal.toFixed(1)} V`);
    };
  },
};

export default function InsideACell() {
  return <Stage lab={lab} />;
}
