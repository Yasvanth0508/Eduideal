"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, plot, rod, Stage, vector, type Lab } from "../../shared/lab";
import { AMP, clock, clockControls, rad, VOLT } from "../../shared/ac";

const legend: [string, string][] = [
  [VOLT, "Emf ε"],
  [AMP, "Current I"],
  ["#94A3B8", "Height carried over to the graph"],
];
const LEAD: Record<string, number> = { r: 0, c: 90, l: -90 };
const lab: Lab = {
  title: "Arrows That Draw Waves",
  badge: "Phasors",
  view: { position: [0.2, 2.7, 9.6], target: [0, 2.05, 0] },
  controls: [
    ...clockControls,
    {
      id: "i",
      label: "Peak current",
      unit: "%",
      min: 30,
      max: 100,
      step: 5,
      initial: 70,
    },
  ],
  readouts: (v, mode) => {
    const lead = LEAD[mode];
    return [
      ["Phase difference", lead ? "90° = π/2" : "0°"],
      [
        "Who is first?",
        lead > 0 ? "the current" : lead < 0 ? "the emf" : "both together",
      ],
      ...(v.run > 0.5
        ? []
        : ([
            ["Emf now", `${num(Math.sin(rad(v.u)) * 100, 0)} % of ε₀`],
            [
              "Current now",
              `${num(Math.sin(rad(v.u + lead)) * 100, 0)} % of I₀`,
            ],
          ] as [string, string][])),
    ];
  },
  modes: [
    {
      id: "r",
      label: "Resistor",
      steps: [
        {
          title: "An arrow that turns",
          text: "A phasor is an arrow that turns anticlockwise once in each cycle. Its height is the value at this moment.",
          equation: "ε = ε₀ sin ωt",
          set: { run: 0, u: 40, i: 70 },
        },
        {
          title: "In step",
          text: "In a resistor both arrows point the same way. Both waves reach the top together.",
          equation: "φ = 0°",
          set: { run: 0, u: 90 },
        },
        {
          title: "Watch them turn",
          text: "While the arrows turn, their heights draw the two waves.",
          set: { run: 1 },
        },
      ],
      legend,
      takeaway: "Resistor: emf and current are in the same phase.",
    },
    {
      id: "c",
      label: "Capacitor",
      steps: [
        {
          title: "The current is ahead",
          text: "At ωt = 0° the emf is zero, but the current is already at its peak.",
          equation: "I = I₀ sin(ωt + π/2)",
          set: { run: 0, u: 0, i: 70 },
        },
        {
          title: "A quarter turn later",
          text: "Now the emf is at its peak and the current is zero.",
          set: { run: 0, u: 90 },
        },
        {
          title: "Always 90° ahead",
          text: "Both arrows turn together and keep the right angle between them.",
          equation: "I leads ε by π/2",
          set: { run: 1 },
        },
      ],
      legend,
      takeaway: "Capacitor: the current leads the emf by 90°.",
    },
    {
      id: "l",
      label: "Inductor",
      steps: [
        {
          title: "The current is late",
          text: "At ωt = 90° the emf is at its peak, but the current is still zero.",
          equation: "I = I₀ sin(ωt − π/2)",
          set: { run: 0, u: 90, i: 70 },
        },
        {
          title: "A quarter turn later",
          text: "The current reaches its peak when the emf is back at zero.",
          set: { run: 0, u: 180 },
        },
        {
          title: "Always 90° behind",
          text: "The current arrow follows the emf arrow at a right angle.",
          equation: "I lags ε by π/2",
          set: { run: 1 },
        },
      ],
      legend,
      takeaway: "Inductor: the current lags behind the emf by 90°.",
    },
  ],
  build(kit, mode) {
    const lead = LEAD[mode];
    const X = -2.55;
    const Y = 2.1;
    kit.shadow(X, 0, 3.6, 2);
    const disc = kit.cylinder(1.32, 0.08, kit.material("#EFF4FA"), [
      X,
      Y,
      -0.16,
    ]);
    disc.rotation.x = Math.PI / 2;
    disc.userData.lift = -3;
    const rim = kit.mesh(
      new THREE.TorusGeometry(1.32, 0.04, 8, 64),
      kit.metal("#94A3B8"),
      [X, Y, -0.1],
    );
    rim.userData.lift = -2;
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI) / 6;
      rod(
        kit,
        "#CBD5E1",
        0.02,
      )(
        [X + Math.cos(a) * 1.18, Y + Math.sin(a) * 1.18, -0.08],
        [X + Math.cos(a) * 1.3, Y + Math.sin(a) * 1.3, -0.08],
      );
    }
    rod(kit, "#CBD5E1", 0.015)([X - 1.3, Y, -0.09], [X + 1.3, Y, -0.09]);
    const arrows = [vector(kit, VOLT, 0.065), vector(kit, AMP, 0.065)];
    kit.ion("", INK.dark, 0.1).position.set(X, Y, 0.06);
    const tips = [kit.group(), kit.group()];
    kit.label("ε", [0, 0, 0], { tone: VOLT, parent: tips[0] });
    kit.label("I", [0, 0, 0], { tone: AMP, parent: tips[1] });
    const corner = [rod(kit, INK.gold, 0.025), rod(kit, INK.gold, 0.025)];
    const graph = plot(
      kit,
      [-0.55, Y - 1.3, 0],
      4.3,
      2.6,
      ["ωt (°)", "Values"],
      [0, 360],
      [-1.08, 1.08],
    );
    const unit = 2.6 / 2.16;
    const curves = [graph.curve(VOLT, 0.045), graph.curve(AMP, 0.045)];
    const dots = [graph.dot(VOLT, 0.12), graph.dot(AMP, 0.12)];
    const carry = [rod(kit, "#94A3B8", 0.016), rod(kit, "#94A3B8", 0.016)];
    const tick = clock(48);
    curves[0]((x) => Math.sin(rad(x)), 1);
    return ({ dt, v }) => {
      const angle = tick(dt, v);
      const size = v.i / 100;
      curves[1]((x) => size * Math.sin(rad(x + lead)), size.toFixed(2));
      [
        { a: angle, r: 1 },
        { a: angle + lead, r: size },
      ].forEach(({ a, r }, k) => {
        const tip: [number, number, number] = [
          X + Math.cos(rad(a)) * r * unit,
          Y + Math.sin(rad(a)) * r * unit,
          k * 0.08,
        ];
        arrows[k]([X, Y, k * 0.08], tip);
        tips[k].position.set(
          X + (tip[0] - X) * 0.62 + (k ? -0.22 : 0.22),
          Y + (tip[1] - Y) * 0.62 + 0.18,
          0.1,
        );
        const px = -0.55 + (angle / 360) * 4.3;
        dots[k](angle, r * Math.sin(rad(a)));
        carry[k]([tip[0], tip[1], 0.05], [px, tip[1], 0.05]);
      });
      // Small square that marks the right angle.
      const q = 0.24;
      const u = [Math.cos(rad(angle)) * q, Math.sin(rad(angle)) * q];
      const w = [
        Math.cos(rad(angle + lead)) * q,
        Math.sin(rad(angle + lead)) * q,
      ];
      corner[0](
        [X + u[0], Y + u[1], 0.1],
        [X + u[0] + w[0], Y + u[1] + w[1], 0.1],
        lead !== 0,
      );
      corner[1](
        [X + w[0], Y + w[1], 0.1],
        [X + u[0] + w[0], Y + u[1] + w[1], 0.1],
        lead !== 0,
      );
    };
  },
};

export default function PhasorWheel() {
  return <Stage lab={lab} />;
}
