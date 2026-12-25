"use client";

import React from "react";
import {
  cell,
  clamp,
  INK,
  num,
  plot,
  rod,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const C0 = 18; // pF with air
const VOLTS = 100;
const GAP = 3; // mm
const state = (mode: string, v: Record<string, number>) => {
  const t = mode === "slab" ? v.t : GAP;
  const share = mode === "slab" ? 1 : v.in;
  const full = GAP / (GAP - t + t / v.K);
  const c = C0 * (1 + (full - 1) * share);
  const volts = mode === "off" ? (VOLTS * C0) / c : VOLTS;
  return {
    c,
    volts,
    q: (c * volts) / 1000,
    energy: (0.5 * c * volts * volts) / 1000,
  };
};
const slide = {
  id: "in",
  label: "Slab pushed in",
  unit: "%",
  min: 0,
  max: 1,
  step: 0.05,
  initial: 0,
  display: (value: number) => String(Math.round(value * 100)),
  modes: ["on", "off"],
};

const lab: Lab = {
  title: "Pushing in a Dielectric Slab",
  badge: "C = ε₀A / (d − t + t/K)",
  view: { position: [0.3, 3.2, 9.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "t",
      label: "Thickness of the slab",
      unit: "mm",
      min: 0,
      max: 3,
      step: 0.1,
      initial: 1,
      modes: ["slab"],
    },
    slide,
    {
      id: "K",
      label: "Dielectric constant K",
      min: 1,
      max: 10,
      step: 0.5,
      initial: 6,
    },
  ],
  readouts: (v, mode) => {
    const { c, volts, q, energy } = state(mode, v);
    return [
      ["Capacitance", `${num(c, 1)} pF`],
      ["Voltage", `${num(volts, 1)} V`],
      ["Charge", `${num(q, 2)} nC`],
      ["Energy", `${num(energy, 1)} nJ`],
    ];
  },
  modes: [
    {
      id: "slab",
      label: "Thickness",
      steps: [
        {
          title: "A thin slab",
          text: "The gap is 3 mm wide. In the air part the potential falls steeply. In the slab the field is K times weaker, so it falls gently.",
          equation: "V = E₁(d − t) + E₂ t",
          set: { t: 1, K: 6 },
        },
        {
          title: "Thicker slab",
          text: "Less of the gap is air. The same charge needs less voltage, so the capacitance is larger.",
          set: { t: 2.2 },
        },
        {
          title: "Gap completely full",
          text: "Now the capacitance is K times the value with air.",
          equation: "C = K ε₀A / d",
          set: { t: 3 },
        },
      ],
      legend: [
        ["#38BDF8", "Dielectric slab"],
        [INK.voltage, "Potential across the gap"],
        [INK.field, "Electric field"],
      ],
      takeaway:
        "A dielectric makes the field weaker and the capacitance larger.",
    },
    {
      id: "on",
      label: "Battery connected",
      steps: [
        {
          title: "Joined to 100 V",
          text: "An 18 pF air capacitor holds 1.8 nC.",
          set: { in: 0, K: 6 },
        },
        {
          title: "Slide in the mica",
          text: "The battery keeps the voltage at 100 V. It pumps more charge onto the plates.",
          equation: "Q = CV",
          set: { in: 0.5 },
        },
        {
          title: "All the way in",
          text: "C and Q are now 6 times larger: 108 pF and 10.8 nC.",
          equation: "C = 18 pF × 6 = 108 pF",
          set: { in: 1 },
        },
      ],
      legend: [
        ["#38BDF8", "Mica slab, K = 6"],
        [INK.positive, "Positive charge"],
        [INK.negative, "Negative charge"],
      ],
      takeaway:
        "Battery connected: V stays the same, C and Q become K times larger.",
    },
    {
      id: "off",
      label: "Battery removed",
      steps: [
        {
          title: "Charge, then disconnect",
          text: "The plates keep 1.8 nC. The charge has no way to leave.",
          set: { in: 0, K: 6 },
        },
        {
          title: "Slide in the mica",
          text: "The slab weakens the field, so the voltage drops while the charge stays.",
          equation: "V = Q / C",
          set: { in: 0.5 },
        },
        {
          title: "All the way in",
          text: "The voltage is one sixth of 100 V.",
          equation: "V = 1.8 nC / 108 pF = 16.7 V",
          set: { in: 1 },
        },
      ],
      legend: [
        ["#38BDF8", "Mica slab, K = 6"],
        [INK.positive, "Positive charge"],
        [INK.negative, "Negative charge"],
      ],
      takeaway:
        "Battery removed: Q stays the same, V and E become K times smaller.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-1.6, 0, 5.6, 3);
    const X = -1.7;
    const Y = 2.35;
    const HALF = 0.75;
    kit.box([3.4, 0.12, 1.6], kit.material(INK.positive, { opacity: 0.85 }), [
      X,
      Y + HALF,
      0,
    ]);
    kit.box([3.4, 0.12, 1.6], kit.material(INK.negative, { opacity: 0.85 }), [
      X,
      Y - HALF,
      0,
    ]);
    const slab = kit.box(
      [3.3, 1, 1.5],
      kit.material("#38BDF8", { opacity: 0.5 }),
      [X, Y, 0],
    );
    const plus = Array.from({ length: 24 }, () =>
      kit.ion("+", INK.positive, 0.11),
    );
    const minus = Array.from({ length: 24 }, () =>
      kit.ion("−", INK.negative, 0.11),
    );
    const lines = Array.from({ length: 5 }, () =>
      vector(kit, INK.field, 0.035),
    );
    if (mode !== "slab") {
      if (mode === "on")
        kit.wire([
          [X - 1.7, Y + HALF, 0],
          [X - 2.35, Y + HALF, 0],
          [X - 2.35, 0.5, 0],
          [X - 0.75, 0.5, 0],
        ]);
      else {
        // The wire is cut, so no charge can leave the plate.
        kit.wire([
          [X - 1.7, Y + HALF, 0],
          [X - 2.35, Y + HALF, 0],
          [X - 2.35, 1.75, 0],
        ]);
        kit.wire([
          [X - 2.35, 1.1, 0],
          [X - 2.35, 0.5, 0],
          [X - 0.75, 0.5, 0],
        ]);
        kit.label("Cut", [X - 1.95, 1.42, 0], { tone: INK.current });
      }
      kit.wire([
        [X + 1.7, Y - HALF, 0],
        [X + 2.1, Y - HALF, 0],
        [X + 2.1, 0.5, 0],
        [X + 0.75, 0.5, 0],
      ]);
      cell(kit, [X, 0.5, 0], { flip: true, size: 0.9 });
    }
    const meter = kit.meter([X, 3.8, 0]);
    const graph = plot(
      kit,
      [1.2, 0.75, 0],
      2.7,
      2.7,
      ["Across the gap (mm)", "Potential (V)"],
      [0, 3],
      [0, 110],
    );
    const falls = [INK.voltage, "#38BDF8", INK.voltage].map((color) =>
      rod(kit, color, 0.055, graph.group),
    );
    return ({ v }) => {
      const { volts, q } = state(mode, v);
      const t = mode === "slab" ? v.t : GAP * 0.94;
      const share = mode === "slab" ? 1 : v.in;
      const height = Math.max(0.02, (t / GAP) * (2 * HALF - 0.14));
      slab.visible = t > 0.03 && share > 0.005;
      slab.scale.y = height;
      // It slides in from the front.
      slab.position.set(X, Y, (1 - share) * 2.3);
      const shown = clamp(Math.round(q * 2.1 + 2), 1, 24);
      plus.forEach((ball, i) => {
        const x = X + ((i + 0.5) / shown - 0.5) * 3.2;
        const z = (((i * 0.618) % 1) - 0.5) * 1.35;
        ball.visible = minus[i].visible = i < shown;
        ball.position.set(x, Y + HALF + 0.06, z);
        minus[i].position.set(x, Y - HALF - 0.06, z);
      });
      lines.forEach((draw, i) =>
        draw(
          [X - 1.3 + i * 0.65, Y + HALF - 0.08, 0.85],
          [X - 1.3 + i * 0.65, Y - HALF + 0.08, 0.85],
        ),
      );
      meter.set(`${volts.toFixed(1)} V`);
      // Potential across the gap, along a line through the slab.
      const k = mode === "slab" ? v.K : 1;
      const air = (GAP - t) / 2;
      const field = volts / (GAP - t + t / k);
      const levels = [
        volts,
        volts - field * air,
        volts - field * air - (field * t) / k,
        0,
      ];
      const xs = [0, air, air + t, GAP];
      falls.forEach((draw, i) =>
        draw(
          graph.place(xs[i], levels[i]),
          graph.place(xs[i + 1], levels[i + 1]),
        ),
      );
    };
  },
};

export default function DielectricSlab() {
  return <Stage lab={lab} />;
}
