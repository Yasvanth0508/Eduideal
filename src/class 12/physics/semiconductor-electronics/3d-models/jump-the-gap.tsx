"use client";

import React from "react";
import { clamp, noise, Stage, wrap, type Lab } from "../../shared/lab";
import { span, tag } from "../../shared/optics";
import { band, hole, SOLID } from "../../shared/solid";

/** Three solids. Heights are not to scale for the insulator: its gap is even larger. */
const SOLIDS = [
  {
    name: "Metal",
    example: "Ag, Cu, Al",
    x: -2.75,
    gap: -0.3,
    real: 0,
    note: "bands overlap",
  },
  {
    name: "Semiconductor",
    example: "Si, Ge",
    x: 0,
    gap: 0.62,
    real: 1.1,
    note: "gap < 3 eV",
  },
  {
    name: "Insulator",
    example: "Rubber, diamond",
    x: 2.75,
    gap: 1.75,
    real: 5.4,
    note: "gap > 3 eV",
  },
];
const TOP = 1.6;
const DEEP = 0.95;
const WIDE = 1.95;
/** How many of six electrons cross the gap of silicon. The effect is enlarged. */
const crossing = (kelvin: number) => clamp((kelvin - 120) / 480) ** 1.6 * 6;

const lab: Lab = {
  title: "Can Electrons Jump the Gap?",
  badge: "Metal, semiconductor, insulator",
  view: { position: [0.2, 3.3, 9.7], target: [0, 2.05, 0] },
  controls: [
    {
      id: "t",
      label: "Temperature",
      unit: "K",
      min: 0,
      max: 600,
      step: 20,
      initial: 0,
      modes: ["heat"],
    },
    {
      id: "e",
      label: "Energy of the push",
      unit: "eV",
      min: 0,
      max: 6,
      step: 0.1,
      initial: 0.5,
      modes: ["push"],
    },
  ],
  readouts: (v, mode) =>
    mode === "heat"
      ? [
          ["Metal", "conducts at every temperature"],
          [
            "Semiconductor",
            v.t < 140
              ? "does not conduct"
              : v.t < 400
                ? "conducts a little"
                : "conducts better",
          ],
          ["Insulator", "does not conduct"],
        ]
      : [
          [
            "Silicon, gap 1.1 eV",
            v.e >= 1.1 ? "electron is free" : "falls back",
          ],
          [
            "Diamond, gap 5.4 eV",
            v.e >= 5.4 ? "electron is free" : "falls back",
          ],
        ],
  modes: [
    {
      id: "heat",
      label: "Heat all three",
      steps: [
        {
          title: "At absolute zero",
          text: "The lower band is the valence band, the upper one the conduction band. In the metal both overlap, so electrons move freely even now. In the other two the conduction band is empty.",
          equation: "Metal: E_g ≈ 0",
          set: { t: 0 },
        },
        {
          title: "Room temperature",
          text: "The gap of the semiconductor is small. Heat lifts a few electrons over it. Each one leaves a hole behind, and the solid begins to conduct.",
          equation: "Semiconductor: E_g < 3 eV",
          set: { t: 300 },
        },
        {
          title: "Hot",
          text: "More heat lifts more electrons. The semiconductor conducts better and better, but the insulator still does nothing. Its gap is too large.",
          equation: "Insulator: E_g > 3 eV",
          set: { t: 580 },
        },
      ],
      legend: [
        [SOLID.valence, "Valence band"],
        [SOLID.conduction, "Conduction band"],
        [SOLID.electron, "Electrons"],
        [SOLID.hole, "Holes"],
      ],
      takeaway:
        "The size of the energy gap decides whether a solid conducts. In reality only very few electrons cross; the model shows more.",
    },
    {
      id: "push",
      label: "Push one electron",
      steps: [
        {
          title: "A weak push",
          text: "One electron of each solid gets 0.5 eV. In silicon and in diamond it jumps, does not reach the other side and falls back.",
          set: { e: 0.5 },
        },
        {
          title: "Enough for silicon",
          text: "With 1.5 eV the electron of silicon reaches the conduction band. Visible light has this energy, so light can also make silicon conduct.",
          equation: "1.5 eV > 1.1 eV",
          set: { e: 1.5 },
        },
        {
          title: "Enough for diamond",
          text: "Diamond needs 5.4 eV for one electron. The heat of a room gives only about 0.03 eV. So diamond is an excellent insulator.",
          equation: "E_g = 5.4 eV",
          set: { e: 5.6 },
        },
      ],
      legend: [
        [SOLID.electron, "Pushed electron"],
        [SOLID.valence, "Valence band"],
        [SOLID.conduction, "Conduction band"],
      ],
      takeaway: "Compare the energy of the push with the energy gap.",
    },
  ],
  build(kit, mode) {
    const pushed = mode === "push";
    kit.shadow(0, 0, 10, 3);
    const towers = SOLIDS.map(({ name, example, x, gap, note }, k) => {
      const bottom = TOP + gap;
      band(kit, [x, TOP - DEEP / 2, 0], [WIDE, DEEP, 0.9], SOLID.valence);
      band(kit, [x, bottom + 0.42, 0], [WIDE, 0.84, 0.9], SOLID.conduction);
      kit.label(name, [x, 0.36, 0.6]);
      kit.label(example, [x, bottom + 1.08, 0.2], { tone: SOLID.conduction });
      const width = span(kit, "#C0222E");
      if (k)
        width(
          [x + WIDE / 2 + 0.16, TOP, 0.4],
          [x + WIDE / 2 + 0.16, bottom, 0.4],
        );
      kit.label(
        note,
        [x + (k ? 0.1 : 0), k ? TOP + gap / 2 : TOP + 0.02, 0.62],
        {
          tone: "#C0222E",
        },
      );
      const seats = Array.from({ length: 12 }, (_, i) => ({
        x: x - 0.78 + (i % 6) * 0.312,
        y: TOP - 0.24 - Math.floor(i / 6) * 0.42,
      }));
      return {
        x,
        gap,
        bottom,
        seats,
        balls: kit.electrons(12),
        holes: Array.from({ length: 6 }, () => hole(kit, 0.1)),
        lamp: kit.bulb([x, 0.02, -1.2]),
      };
    });
    for (const { lamp } of towers) lamp.group.visible = false;
    const conducting = towers.map(({ x }) =>
      tag(kit, "", undefined, undefined, kit.group([x, 0, 0])),
    );
    let clock = 0;
    return ({ t, dt, v }) => {
      clock += dt;
      towers.forEach(({ x, bottom, seats, balls, holes }, k) => {
        const lifted = k === 0 ? 5 : k === 1 && !pushed ? crossing(v.t) : 0;
        balls.forEach((ball, i) => {
          const { x: sx, y: sy } = seats[i];
          const shake = 0.025 * Math.sin(t * 4 + i * 2.1) * (0.3 + v.t / 400);
          // The electrons of the top row are the first to leave.
          const order = i < 6 ? [2, 4, 0, 5, 1, 3][i] : 9;
          const up = clamp(lifted - order);
          const chosen = pushed && i === 2 && k > 0;
          if (chosen) {
            const need = SOLIDS[k].real;
            const free = v.e >= need;
            const beat = wrap(clock * 0.5 + k * 0.2);
            const reach = Math.min(1.15, v.e / need);
            const height = free
              ? bottom + 0.3
              : sy + (bottom - sy) * reach * Math.sin(Math.PI * beat);
            ball.position.set(
              free ? x + 0.75 * Math.sin(t * 1.1 + k) : sx,
              height,
              0.6,
            );
            holes[0].visible = free;
            holes[0].position.set(sx, sy, 0.55);
            return;
          }
          if (up > 0.02) {
            const wander =
              x + 0.8 * Math.sin(t * (0.6 + 0.5 * noise(i, 3)) + i * 1.9);
            const high = bottom + 0.2 + 0.5 * noise(i, 5);
            const step = up * up * (3 - 2 * up);
            ball.position.set(
              sx + (wander - sx) * step,
              sy + (high - sy) * step,
              0.58,
            );
          } else ball.position.set(sx + shake, sy + shake * 0.6, 0.55);
          if (order < 6 && k === 1 && !pushed) {
            holes[order].visible = up > 0.6;
            holes[order].position.set(sx, sy, 0.55);
          }
        });
        if (k !== 1 || pushed)
          holes.forEach((item, i) => {
            if (!(pushed && k > 0 && i === 0)) item.visible = false;
          });
        const works = pushed
          ? k === 0 || v.e >= SOLIDS[k].real
          : k === 0 || (k === 1 && v.t >= 140);
        conducting[k]([0, 0.02, 0.9], true, works ? "conducts" : "no current");
      });
    };
  },
};

export default function JumpTheGap() {
  return <Stage lab={lab} />;
}
