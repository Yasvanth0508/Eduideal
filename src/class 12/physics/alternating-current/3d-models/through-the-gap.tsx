"use client";

import React from "react";
import { clamp, INK, num, Stage, vector, type Lab } from "../../shared/lab";
import {
  acFrame,
  acPlot,
  AMP,
  clock,
  clockControls,
  rad,
  VOLT,
} from "../../shared/ac";

const lab: Lab = {
  title: "A Current Across a Gap",
  badge: "Capacitor in an AC circuit",
  view: { position: [0.4, 3, 9.3], target: [0, 2.05, 0] },
  controls: [
    ...clockControls.map((control) => ({ ...control, modes: ["ac"] })),
    {
      id: "k",
      label: "Key",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["dc"],
      display: (value) => (value > 0.5 ? "closed" : "open"),
    },
  ],
  readouts: (v, mode) =>
    mode === "dc"
      ? [
          ["Frequency", "f = 0"],
          ["Reactance 1/2πfC", "infinite"],
          ["Final current", "0"],
        ]
      : [
          ["Phase difference", "current leads by 90°"],
          ...(v.run > 0.5
            ? []
            : ([
                [
                  "Charge on the plates",
                  `${num(Math.sin(rad(v.u)) * 100, 0)} % of the largest`,
                ],
                [
                  "Current",
                  `${num(Math.cos(rad(v.u)) * 100, 0)} % of the largest`,
                ],
              ] as [string, string][])),
        ],
  modes: [
    {
      id: "ac",
      label: "With AC",
      steps: [
        {
          title: "ωt = 0°: empty plates",
          text: "No charge sits on the plates, so nothing holds the electrons back. The current is at its peak while the emf is still zero.",
          equation: "ε = 0, I = I₀",
          set: { run: 0, u: 0 },
        },
        {
          title: "ωt = 90°: full plates",
          text: "The crowd on the plate pushes back as strongly as the source pushes. The current has stopped, the emf is at its peak.",
          equation: "ε = ε₀, I = 0",
          set: { run: 0, u: 90 },
        },
        {
          title: "ωt = 180°: empty again",
          text: "The plates have emptied. The current is at its peak in the other direction.",
          equation: "ε = 0, I = −I₀",
          set: { run: 0, u: 180 },
        },
        {
          title: "ωt = 270°: charged the other way",
          text: "Now the plates have changed their signs.",
          set: { run: 0, u: 270 },
        },
        {
          title: "Let it run",
          text: "No electron ever crosses the gap. Still the electrons in the wires swing to and fro: this is the alternating current.",
          equation: "I = I₀ sin(ωt + π/2)",
          set: { run: 1 },
        },
      ],
      legend: [
        [VOLT, "Emf"],
        [AMP, "Current"],
        [INK.electron, "Electrons"],
        [INK.positive, "Missing electrons on a plate"],
        [INK.field, "Electric field in the gap"],
      ],
      takeaway:
        "First the current flows, then the plates are charged. So the current leads the emf by 90°.",
    },
    {
      id: "dc",
      label: "With DC",
      steps: [
        {
          title: "A battery instead",
          text: "The key is open and the plates are empty.",
          set: { k: 0 },
        },
        {
          title: "Close the key",
          text: "Electrons rush onto one plate. After a short time the plate is full and the current stops for good. The lamp goes out.",
          equation: "f = 0 → X_C = ∞",
          set: { k: 1 },
        },
      ],
      legend: [
        [INK.electron, "Electrons"],
        [INK.positive, "Missing electrons on a plate"],
        [INK.field, "Electric field in the gap"],
      ],
      takeaway: "A capacitor blocks DC, but it lets AC work through it.",
    },
  ],
  build(kit, mode) {
    const dc = mode === "dc";
    kit.shadow(-1.7, 0, 5, 2.2);
    if (dc) kit.label("Current", [2.6, 3.05, 0], { tone: AMP });
    const X = -1.7;
    const Y = 3;
    const gap: [number, number] = [X - 0.55, X + 0.55];
    const frame = acFrame(kit, {
      left: -3.8,
      right: 0.4,
      top: Y,
      low: 0.7,
      gap,
      ac: !dc,
    });
    for (const side of [-1, 1])
      kit.box([0.12, 1.7, 1.2], kit.metal("#94A3B8"), [X + side * 0.55, Y, 0]);
    const spots = Array.from({ length: 15 }, (_, i) => ({
      y: Y - 0.68 + (i % 5) * 0.34,
      z: -0.4 + Math.floor(i / 5) * 0.42,
      order: (i * 7) % 15,
    }));
    const charges = [-1, 1].map((side) =>
      spots.map(({ y, z, order }) => {
        const minus = kit.electron();
        const plus = kit.ion("+", INK.positive, 0.1);
        for (const ball of [minus, plus])
          ball.position.set(X + side * 0.42, y, z);
        return { minus, plus, order };
      }),
    );
    const field = [-0.5, 0, 0.5].map((y) => ({
      y,
      draw: vector(kit, INK.field, 0.035),
    }));
    const arrow = vector(kit, AMP, 0.06);
    const word = kit.label("", [X, 4.2, 0], { tone: AMP });
    /** Fills the plates: `q` runs from −1 to 1, positive on the left plate. */
    const fill = (q: number) => {
      charges.forEach((list, k) =>
        list.forEach(({ minus, plus, order }) => {
          const here = k ? -q : q;
          const shown = Math.abs(here) * 15 > order + 0.5;
          plus.visible = shown && here > 0;
          minus.visible = shown && here < 0;
        }),
      );
      field.forEach(({ y, draw }) => {
        const reach = Math.abs(q) * 0.36;
        draw(
          [X - Math.sign(q) * reach, Y + y, 0.25],
          [X + Math.sign(q) * reach, Y + y, 0.25],
          Math.abs(q) > 0.12,
        );
      });
    };
    if (dc) {
      kit.box([1.3, 0.75, 0.5], kit.material("#334155"), [
        frame.middle,
        0.7,
        0.05,
      ]).userData.lift = 1.2;
      kit.text("+   −", 1, "#ffffff", [
        frame.middle,
        0.7,
        0.36,
      ]).plane.userData.lift = 2;
      const lamp = kit.bulb([0.4, 1.75, 0]);
      const key = kit.label("", [frame.middle, 1.35, 0.3]);
      const meter = kit.meter([2.6, 2.3, 0]);
      let q = 0;
      return ({ dt, v }) => {
        const on = v.k > 0.5;
        const before = q;
        q = on
          ? q + (1 - q) * Math.min(1, dt * 0.9)
          : q + (0 - q) * Math.min(1, dt * 3);
        const current = dt > 0 && on ? clamp(((q - before) / dt) * 1.15) : 0;
        frame.run(dt, current * 1.3);
        fill(q);
        arrow(
          [X - 1.7, Y + 0.62, 0],
          [X - 1.7 + 0.35 + current * 0.6, Y + 0.62, 0],
          current > 0.05,
        );
        lamp.set(current * current);
        meter.set(`${num(current * 2, 2)} A`);
        key(on ? "Key closed" : "Key open");
        word(
          !on
            ? "No charge"
            : current > 0.05
              ? "The plates fill up"
              : "Full: no current",
        );
      };
    }
    const draw = acPlot(kit, 90);
    const tick = clock(55);
    return ({ dt, v }) => {
      const angle = tick(dt, v);
      const current = Math.cos(rad(angle));
      const q = Math.sin(rad(angle));
      frame.run(dt, current * 1.4);
      fill(q);
      arrow(
        [X - 1.2 - current * 0.55, Y + 0.62, 0],
        [X - 1.2 + current * 0.55, Y + 0.62, 0],
        Math.abs(current) > 0.08,
      );
      word(
        Math.abs(q) > 0.97
          ? "Plates full, current zero"
          : Math.abs(q) < 0.12
            ? "Plates empty, current largest"
            : q * current > 0
              ? "Charging"
              : "Discharging",
      );
      draw(angle);
    };
  },
};

export default function ThroughTheGap() {
  return <Stage lab={lab} />;
}
