"use client";

import React from "react";
import * as THREE from "three";
import { noise, num, smooth, Stage, type Lab } from "../../shared/lab";
import { RAY } from "../../shared/optics";
import { add, fall, pool, screen } from "../../shared/ripples";

const D = 4.2;
const LONG = 0.42;
const GAP = 1.9;
const lab: Lab = {
  title: "Two Lamps in Step",
  badge: "Constant phase difference",
  night: "lagoon",
  view: { position: [0, 5.2, 7.6], target: [0, 0.5, 0.1] },
  controls: [
    {
      id: "p",
      label: "Phase difference of the sources",
      unit: "°",
      min: 0,
      max: 360,
      step: 15,
      initial: 0,
      modes: ["coherent"],
    },
  ],
  readouts: (v, mode) =>
    mode === "coherent"
      ? [
          ["Phase difference", `${num(v.p, 0)}°, stays constant`],
          ["Brightest place", "4I₀"],
          ["Darkest place", "0"],
        ]
      : [
          ["Phase difference", "jumps all the time"],
          ["Every place on the screen", "2I₀"],
        ],
  modes: [
    {
      id: "coherent",
      label: "Coherent",
      steps: [
        {
          title: "Two sources which agree",
          text: "Both sources swing with the same frequency and keep step. Their waves spread and cross. On the screen we see places with much light and places without light, and they do not move.",
          equation: "Same λ, constant phase difference",
          set: { p: 0 },
        },
        {
          title: "Late, but always equally late",
          text: "Now the right source is half a period late. The pattern shifts to the side, but it still stands still. These sources are coherent too.",
          equation: "Constant phase difference is enough",
          set: { p: 180 },
        },
      ],
      legend: [
        [RAY.sun, "Crests of the light waves"],
        ["#05222B", "No light"],
      ],
      takeaway:
        "Coherent sources give a steady pattern. We get them from one single source.",
    },
    {
      id: "lamps",
      label: "Two real lamps",
      steps: [
        {
          title: "Each lamp does what it wants",
          text: "The atoms of a lamp send short wave trains. About every 10⁻¹⁰ s the phase jumps, in each lamp at a different time. The pattern jumps with it.",
        },
        {
          title: "The eye sees the average",
          text: "The pattern moves millions of times faster than the eye can follow. So the bright and dark places mix and the screen is evenly bright. That is why two lamps never show fringes.",
          equation: "I = I₀ + I₀ = 2I₀",
        },
      ],
      legend: [
        [RAY.sun, "Crests of the light waves"],
        [RAY.red, "Phase jumps now"],
      ],
      takeaway: "Two independent sources are never coherent.",
    },
  ],
  build(kit, mode) {
    const loose = mode === "lamps";
    const field = pool(kit, { width: 6.6, depth: D + 0.5, tone: RAY.sun });
    const board = screen(kit, [6.6, 1.25], [0, 0.85, -D / 2 - 0.42]);
    kit.label("Screen", [2.7, 1.75, -D / 2 - 0.4]);
    const front = D / 2 - 0.35;
    const places = [-GAP / 2, GAP / 2];
    const lamps = places.map((x, i) => {
      const group = kit.group([x, 0.05, front]);
      kit.cylinder(0.13, 0.16, kit.metal("#64748B"), [0, 0.08, 0], group);
      const bulb = kit.mesh(
        new THREE.SphereGeometry(0.15, 20, 14),
        new THREE.MeshBasicMaterial({ color: "#FFF1BF" }),
        [0, 0.26, 0],
        group,
      );
      const glow = kit.halo(RAY.sun, 1.1, [0, 0.26, 0], group);
      const alarm = kit.halo(RAY.red, 1.3, [0, 0.26, 0], group);
      kit.label(i ? "S₂" : "S₁", [0, -0.05, 0.42], { parent: group });
      return { bulb, glow, alarm };
    });
    const phase = [0, 0];
    const flash = [9, 9];
    let round = -1;
    const parts = (x: number, z: number) =>
      places.map((at) => Math.hypot(x - at, z - front));
    return ({ t, dt, v, step }) => {
      const turns = t * 0.9;
      if (loose) {
        // Each lamp jumps at its own moments.
        const now = Math.floor(t / 0.7);
        if (now !== round) {
          round = now;
          const lamp = noise(now, 3) > 0.5 ? 1 : 0;
          phase[lamp] = noise(now, 5 + lamp);
          flash[lamp] = 0;
        }
      } else phase[1] = -v.p / 360;
      flash[0] += dt;
      flash[1] += dt;
      const key = phase.map((p) => p.toFixed(2)).join();
      field.solve(key, (x, z, wave) =>
        parts(x, z).forEach((r, i) =>
          add(wave, r, 1 / LONG, 0.85 * fall(r), -phase[i]),
        ),
      );
      field.paint(turns, turns * LONG * 2.4);
      const blur = loose ? (step ? 1 : 0.15) : 0;
      board.paint((x) => {
        const [a, b] = parts(x, -front);
        const angle = ((a - b) / LONG - phase[0] + phase[1]) * Math.PI;
        return (
          (0.5 * blur + (1 - blur) * Math.cos(angle) ** 2) * smooth(t, 1.2, 3)
        );
      });
      lamps.forEach(({ glow, alarm, bulb }, i) => {
        glow.material.opacity =
          0.75 + 0.25 * Math.sin((turns + phase[i]) * 6.283);
        alarm.visible = loose && flash[i] < 0.35;
        alarm.material.opacity = Math.max(0, 1 - flash[i] / 0.35);
        bulb.scale.setScalar(1 + 0.08 * Math.sin((turns + phase[i]) * 6.283));
      });
    };
  },
};

export default function LampsInStep() {
  return <Stage lab={lab} />;
}
