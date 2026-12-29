"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { angle, dashes, deg, rad, RAY, tag } from "../../shared/optics";

const A = "#1D74D8";
const B = "#E8590C";
const R = "#7C3AED";
const sum = (v: Record<string, number>) =>
  Math.sqrt(
    Math.max(0, v.a ** 2 + v.b ** 2 + 2 * v.a * v.b * Math.cos(rad(v.p))),
  );
const lab: Lab = {
  title: "Arrows for Amplitudes",
  badge: "R² = a² + b² + 2ab cos φ",
  night: "lagoon",
  view: { position: [0.6, 3.2, 8.8], target: [0.1, 2, 0] },
  controls: [
    {
      id: "p",
      label: "Phase difference φ",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 60,
    },
    {
      id: "a",
      label: "Amplitude a",
      min: 0.5,
      max: 2.5,
      step: 0.1,
      initial: 2,
    },
    {
      id: "b",
      label: "Amplitude b",
      min: 0.5,
      max: 2,
      step: 0.1,
      initial: 1.5,
    },
  ],
  readouts: (v, mode) =>
    mode === "arrows"
      ? [
          ["Resultant amplitude R", num(sum(v), 2)],
          ["Largest value a + b", num(v.a + v.b, 1)],
          ["Smallest value a − b", num(Math.abs(v.a - v.b), 1)],
        ]
      : [
          [
            "I₁ = a² and I₂ = b²",
            `${num(v.a ** 2, 2)} and ${num(v.b ** 2, 2)}`,
          ],
          ["2√(I₁I₂) cos φ", num(2 * v.a * v.b * Math.cos(rad(v.p)), 2)],
          ["Resultant intensity I_R", num(sum(v) ** 2, 2)],
        ],
  modes: [
    {
      id: "arrows",
      label: "Resultant amplitude",
      steps: [
        {
          title: "One arrow for each wave",
          text: "The length of an arrow shows the amplitude. The angle between the arrows is the phase difference φ. Put b at the tip of a. The line from start to end is the resultant R.",
          equation: "R² = a² + b² + 2ab cos φ",
          set: { p: 60, a: 2, b: 1.5 },
        },
        {
          title: "Largest value",
          text: "At φ = 0 both arrows point in the same direction. The amplitudes add fully.",
          equation: "R = a + b",
          set: { p: 0, a: 2, b: 1.5 },
        },
        {
          title: "Smallest value",
          text: "At φ = 180° the arrows point in opposite directions. Only the difference is left.",
          equation: "R = a − b",
          set: { p: 180, a: 2, b: 1.5 },
        },
      ],
      legend: [
        [A, "Amplitude a"],
        [B, "Amplitude b"],
        [R, "Resultant R"],
      ],
      takeaway: "Amplitudes add like vectors, with φ as the angle.",
    },
    {
      id: "light",
      label: "Resultant intensity",
      steps: [
        {
          title: "Square the amplitude",
          text: "The tiles are the squares on the arrows. Their areas show the intensities, because the intensity is proportional to the square of the amplitude. The lamp shows how bright the light is.",
          equation: "I ∝ (amplitude)²",
          set: { p: 90, a: 1.5, b: 1.5 },
        },
        {
          title: "Two equal waves in step",
          text: "Twice the amplitude gives four times the intensity. The violet tile is as large as four single tiles.",
          equation: "I = 4I₀",
          set: { p: 0, a: 1.5, b: 1.5 },
        },
        {
          title: "Light plus light gives darkness",
          text: "In opposite phase nothing is left. The lamp is dark although both waves arrive.",
          equation: "I = 4I₀ cos²(180°/2) = 0",
          set: { p: 180, a: 1.5, b: 1.5 },
        },
      ],
      legend: [
        [A, "I₁ = a²"],
        [B, "I₂ = b²"],
        [R, "I_R = R²"],
        [RAY.sun, "Brightness"],
      ],
      takeaway:
        "I_R = I₁ + I₂ + 2√(I₁I₂) cos φ. For equal waves I = 4I₀ cos²(φ/2).",
    },
  ],
  build(kit, mode) {
    const light = mode === "light";
    const unit = light ? 0.75 : 1;
    const start: V3 = light ? [-3.3, 3.05, 0] : [-2.2, 2.05, 0];
    const arrows = [A, B, R].map((tone) => vector(kit, tone, 0.06));
    const ghost = dashes(kit, B);
    const arcs = [angle(kit, INK.dark, 0.022), angle(kit, R, 0.022)];
    const names = [
      tag(kit, "a", A),
      tag(kit, "b", B),
      tag(kit, "R", R),
      tag(kit, "φ", INK.dark),
      tag(kit, "θ", R),
    ];
    const board = kit.box(
      light ? [3.9, 2.3, 0.06] : [6.6, 4.2, 0.06],
      kit.material("#F3F6FB", { roughness: 0.9 }),
      light ? [-1.8, 3.1, -0.25] : [0.3, 2.1, -0.25],
    );
    board.userData.lift = -8;
    const tiles = [A, B, R].map((tone, i) => {
      const tile = kit.box(
        [1, 1, 0.12],
        kit.material(tone, { roughness: 0.4 }),
        [0, 0, 0],
      );
      tile.visible = light;
      return {
        tile,
        name: tag(kit, ["I₁", "I₂", "I_R"][i].replace("_R", "ᵣ"), tone),
        x: [-3.4, -1.85, 0.15][i],
      };
    });
    const lamp = light ? kit.bulb([2.9, 3, 0]) : null;
    lamp?.group.scale.setScalar(1.7);
    return ({ v }) => {
      const p = rad(v.p);
      const tip: V3 = [start[0] + v.a * unit, start[1], 0.02];
      const end: V3 = [
        tip[0] + Math.cos(p) * v.b * unit,
        tip[1] + Math.sin(p) * v.b * unit,
        0.04,
      ];
      const total = sum(v);
      const theta = Math.atan2(end[1] - start[1], end[0] - start[0]);
      arrows[0](start, tip);
      arrows[1](tip, end);
      arrows[2]([start[0], start[1], 0.08], [end[0], end[1], 0.08]);
      ghost(tip, [tip[0] + 0.9, tip[1], 0], v.p > 6);
      arcs[0]([tip[0], tip[1]], 0.42, 0, v.p);
      arcs[1]([start[0], start[1]], 0.7, 0, deg(theta), !light && total > 0.3);
      names[0]([(start[0] + tip[0]) / 2, start[1] - 0.25, 0]);
      names[1]([
        (tip[0] + end[0]) / 2 + 0.25 * Math.sin(p) + 0.05,
        (tip[1] + end[1]) / 2 - 0.25 * Math.cos(p),
        0,
      ]);
      names[2](
        [(start[0] + end[0]) / 2 - 0.12, (start[1] + end[1]) / 2 + 0.28, 0.1],
        total > 0.3,
      );
      names[3](
        [tip[0] + 0.62 * Math.cos(p / 2), tip[1] + 0.62 * Math.sin(p / 2), 0],
        v.p > 15 && !light,
      );
      names[4](
        [
          start[0] + 0.95 * Math.cos(theta / 2),
          start[1] + 0.95 * Math.sin(theta / 2),
          0,
        ],
        !light && Math.abs(theta) > 0.2 && total > 0.3,
      );
      [v.a, v.b, total].forEach((size, i) => {
        const { tile, name, x } = tiles[i];
        const side = Math.max(0.02, size * unit * 0.86);
        tile.scale.set(side, side, 1);
        tile.position.set(x + side / 2, 0.12 + side / 2, 0);
        name([x + side / 2, 0.12 + side + 0.2, 0], light);
      });
      lamp?.set(clamp(total ** 2 / 9));
    };
  },
};

export default function AmplitudeArrows() {
  return <Stage lab={lab} />;
}
