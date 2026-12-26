"use client";

import React from "react";
import {
  INK,
  num,
  noise,
  plot,
  Stage,
  vector,
  wrap,
  type Lab,
} from "../../shared/lab";
import { AMP, clock, clockControls, rad } from "../../shared/ac";

const lab: Lab = {
  title: "Electrons That Go Nowhere",
  badge: "AC and DC inside a wire",
  view: { position: [0.6, 3.1, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "f",
      label: "Speed of the slow motion",
      min: 0.4,
      max: 3,
      step: 0.2,
      initial: 1,
      display: (value) => `${num(value, 1)} ×`,
    },
    ...clockControls.map((control) => ({ ...control, modes: ["cycle"] })),
  ],
  readouts: (v, mode) =>
    mode === "cycle"
      ? [
          [
            "Current I = I₀ sin ωt",
            v.run > 0.5
              ? "runs through all values"
              : `${num(Math.sin(rad(v.u)) * 100, 0)} % of I₀`,
          ],
          ["Real time of one cycle at 50 Hz", "0.02 s"],
        ]
      : [
          ["Direct current", "f = 0, T = ∞"],
          ["Alternating current in India", "f = 50 Hz, T = 0.02 s"],
        ],
  modes: [
    {
      id: "compare",
      label: "DC and AC",
      steps: [
        {
          title: "Upper wire: direct current",
          text: "A battery pushes the electrons always the same way. The green electron slowly travels along the wire.",
          equation: "I = constant",
          set: { f: 1 },
        },
        {
          title: "Lower wire: alternating current",
          text: "The electrons only swing to and fro around their places. The green one never gets away. Still its lamp glows.",
          equation: "I = I₀ sin ωt",
          set: { f: 1.4 },
        },
        {
          title: "Faster and faster",
          text: "The lamp on AC flickers. At 50 Hz the flicker is so fast that your eye does not see it any more.",
          set: { f: 3 },
        },
      ],
      legend: [
        [INK.electron, "Electrons"],
        ["#22C55E", "One marked electron"],
        [INK.copper, "Fixed metal ions"],
        [AMP, "Current"],
      ],
      takeaway:
        "Energy can be carried by electrons that only shake. They need not travel through the wire.",
    },
    {
      id: "cycle",
      label: "One full cycle",
      steps: [
        {
          title: "ωt = 0°",
          text: "The current is zero for a moment. The electrons are about to start.",
          set: { run: 0, u: 0, f: 1 },
        },
        {
          title: "ωt = 90°: positive peak",
          text: "Now the current is largest: I = I₀. The current points to the right, so the electrons rush to the left.",
          equation: "I = I₀",
          set: { run: 0, u: 90 },
        },
        {
          title: "ωt = 180°: zero again",
          text: "After half the time T/2 the current stops and turns round.",
          equation: "t = T/2",
          set: { run: 0, u: 180 },
        },
        {
          title: "ωt = 270°: negative peak",
          text: "Same size, opposite direction. The electrons rush to the right.",
          equation: "I = −I₀",
          set: { run: 0, u: 270 },
        },
        {
          title: "Let it run",
          text: "The dot runs along the wave while the electrons swing.",
          set: { run: 1 },
        },
      ],
      legend: [
        [INK.electron, "Electrons"],
        ["#22C55E", "One marked electron"],
        [AMP, "Current"],
      ],
      takeaway:
        "The sign of the current only tells the direction. Both halves of the cycle are equally strong.",
    },
  ],
  build(kit, mode) {
    const cycle = mode === "cycle";
    kit.shadow(0, 0, 8.4, 2.4);
    const LONG = cycle ? 7 : 5.6;
    const wires = (cycle ? [3.15] : [3.05, 1.35]).map((y, w) => {
      const x0 = cycle ? 0 : -0.75;
      const tube = kit.cylinder(
        0.52,
        LONG,
        kit.material("#FBE3D0", { opacity: 0.42 }),
        [x0, y, 0],
      );
      tube.rotation.z = Math.PI / 2;
      tube.userData.lift = -1.5;
      for (let i = 0; i < 16; i++) {
        const ion = kit.ion("+", INK.copper, 0.13);
        ion.position.set(
          x0 - LONG / 2 + ((i % 8) + 0.5) * (LONG / 8),
          y + (i < 8 ? 0.27 : -0.27),
          -0.12,
        );
      }
      const electrons = Array.from({ length: 20 }, (_, i) => {
        const marked = i === 10;
        const ball = marked ? kit.ion("−", "#22C55E", 0.14) : kit.electron();
        return {
          ball,
          home: (i + 0.5) / 20,
          y: (noise(i, 4 + w) - 0.5) * 0.62,
          z: 0.1 + noise(i, 9) * 0.25,
          marked,
        };
      });
      const arrow = vector(kit, AMP, 0.06);
      const lamp = cycle ? null : kit.bulb([3.15, y - 0.25, 0]);
      if (lamp) {
        kit.wire(
          [
            [x0 + LONG / 2, y, 0],
            [3.15, y, 0],
            [3.15, y - 0.2, 0],
          ],
          "#94A3B8",
          0.05,
        );
        kit.label(w ? "AC" : "DC", [-3.95, y + 0.55, 0], {
          tone: w ? AMP : INK.dark,
        });
      }
      return { y, x0, electrons, arrow, lamp };
    });
    const graph = cycle
      ? plot(
          kit,
          [-2.6, 0.45, 0],
          5.2,
          1.6,
          ["ωt (°)", "Current"],
          [0, 360],
          [-1.1, 1.1],
        )
      : null;
    graph?.curve(AMP, 0.045)((x) => Math.sin(rad(x)), 1);
    const dot = graph?.dot(AMP, 0.14);
    const tick = clock(60);
    let drift = 0;
    let angle = 0;
    return ({ dt, v }) => {
      angle = cycle ? tick(dt, v) : (angle + dt * 80 * v.f) % 360;
      drift += dt * 0.045;
      const now = Math.sin(rad(angle));
      wires.forEach(({ y, x0, electrons, arrow, lamp }, w) => {
        const alternating = cycle || w === 1;
        electrons.forEach(({ ball, home, y: dy, z }) => {
          // The place is the integral of the current: electrons move against it.
          const swing = alternating ? Math.cos(rad(angle)) * 0.055 : -drift;
          const u = wrap(home + swing);
          ball.position.set(x0 - LONG / 2 + u * LONG, y + dy, z);
          const edge = Math.min(1, u * 14, (1 - u) * 14);
          ball.scale.setScalar(Math.max(0.01, edge));
        });
        const current = alternating ? now : 0.7;
        arrow(
          [x0 - current * 0.9, y + 0.78, 0],
          [x0 + current * 0.9, y + 0.78, 0],
          Math.abs(current) > 0.06,
        );
        lamp?.set(alternating ? now * now : 0.5);
      });
      dot?.(angle, now);
    };
  },
};

export default function AcInTheWire() {
  return <Stage lab={lab} />;
}
