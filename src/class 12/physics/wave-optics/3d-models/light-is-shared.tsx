"use client";

import React from "react";
import { num, Stage, type Lab } from "../../shared/lab";
import { RAY, tag } from "../../shared/optics";
import { screen } from "../../shared/ripples";

const COUNT = 41;
const WIDE = 7;
const lab: Lab = {
  title: "Light Is Shared, Not Lost",
  badge: "Average = 2I₀",
  night: "lagoon",
  view: { position: [1.4, 4, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "c",
      label: "Coherence of the two slits",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 0,
      display: (value) => `${Math.round(value * 100)}%`,
    },
  ],
  readouts: (v) => [
    ["Bright places", `${num(2 + 2 * v.c, 2)} I₀`],
    ["Dark places", `${num(2 - 2 * v.c, 2)} I₀`],
    ["Average of the screen", "2 I₀, always"],
  ],
  modes: [
    {
      id: "share",
      label: "Energy of the fringes",
      steps: [
        {
          title: "Without interference",
          text: "Two independent lamps light the screen. Each column shows the light at one place. Every place gets the same amount: I₀ from each lamp.",
          equation: "I₀ + I₀ = 2I₀",
          set: { c: 0 },
        },
        {
          title: "With interference",
          text: "Now the sources are coherent. The columns at some places sink and the columns next to them rise. The light moves from the dark places to the bright places.",
          equation: "I = 4I₀ cos²(φ/2)",
          set: { c: 1 },
        },
        {
          title: "Cut the peaks",
          text: "The green line marks 2I₀. The parts of the columns above it would exactly fill the gaps below it. No energy is made and none is lost.",
          equation: "Energy is only redistributed",
          set: { c: 1 },
        },
      ],
      legend: [
        [RAY.sun, "Light at one place"],
        [RAY.red, "More than the average"],
        [RAY.green, "Average 2I₀"],
      ],
      takeaway:
        "Interference is a redistribution of light energy. The total amount stays the same.",
    },
  ],
  build(kit) {
    const step = WIDE / COUNT;
    const gold = kit.material("#F5B82E", { roughness: 0.3 });
    const extra = kit.material("#FF6B5E", { roughness: 0.3 });
    const columns = Array.from({ length: COUNT }, (_, i) => {
      const x = -WIDE / 2 + (i + 0.5) * step;
      return {
        x,
        wave: Math.cos((x / WIDE) * 4 * Math.PI * 2),
        low: kit.box([step * 0.8, 1, 0.55], gold, [x, 0, 0]),
        high: kit.box([step * 0.8, 1, 0.55], extra, [x, 0, 0]),
      };
    });
    const tray = kit.box(
      [WIDE + 0.3, 0.08, 0.8],
      kit.material("#0C4550"),
      [0, 0.32, 0],
    );
    tray.userData.lift = -3;
    const fringes = screen(kit, [WIDE, 0.75], [0, 3.65, -0.7]);
    kit.label("What we see on the screen", [0, 4.22, -0.7]);
    const unit = 0.68;
    const base = 0.37;
    const line = kit.box([WIDE + 0.5, 0.035, 0.035], kit.material(RAY.green), [
      0,
      base + 2 * unit,
      0.34,
    ]);
    line.userData.lift = 0.6;
    const average = tag(kit, "2I₀", RAY.green);
    const top = tag(kit, "4I₀", RAY.red, [1, 2]);
    return ({ t, v, step: stage }) => {
      columns.forEach(({ wave, low, high }) => {
        const level = 2 + 2 * v.c * wave;
        const body = Math.max(0.01, Math.min(2, level) * unit);
        const rest = Math.max(0, level - 2) * unit;
        low.scale.y = body;
        low.position.y = base + body / 2;
        high.visible = rest > 0.01;
        high.scale.y = Math.max(0.01, rest);
        high.position.y = base + 2 * unit + rest / 2;
      });
      fringes.paint(
        (x) => 0.5 + 0.5 * v.c * Math.cos((x / WIDE) * 4 * Math.PI * 2),
        v.c.toFixed(2),
      );
      average([WIDE / 2 + 0.42, base + 2 * unit, 0.3]);
      top([0, base + 4 * unit + 0.18, 0.3], v.c > 0.9);
      line.scale.y = stage === 2 ? 1.4 + 0.6 * Math.sin(t * 5) : 1;
    };
  },
};

export default function LightIsShared() {
  return <Stage lab={lab} />;
}
