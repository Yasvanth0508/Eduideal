"use client";

import React from "react";
import { clamp, num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import {
  arrowCloud,
  CH,
  charged,
  fieldAt,
  long,
  plus,
  size,
  times,
} from "../../shared/charges";
import { dashes } from "../../shared/optics";

const HALF = 1.35;
const Y = 2.1;
const places: V3[] = [
  [-HALF, Y, 0],
  [HALF, Y, 0],
];
const COLS = 15;
const ROWS = 8;

const lab: Lab = {
  title: "Fields Add Up",
  badge: "E = E₁ + E₂ + …",
  night: "storm",
  view: { position: [0.2, 2.9, 8.7], target: [0, 2.1, 0] },
  controls: [
    {
      id: "a",
      label: "Charge q₁",
      unit: "nC",
      min: -4,
      max: 4,
      step: 1,
      initial: 3,
    },
    {
      id: "b",
      label: "Charge q₂",
      unit: "nC",
      min: -4,
      max: 4,
      step: 1,
      initial: 3,
    },
    {
      id: "x",
      label: "Move P to the side",
      min: -3,
      max: 3,
      step: 0.1,
      initial: 0,
    },
    {
      id: "y",
      label: "Move P up or down",
      min: -1.6,
      max: 1.7,
      step: 0.1,
      initial: 1.3,
    },
  ],
  readouts: (v) => {
    const at: V3 = [v.x, Y + v.y, 0];
    const parts = [v.a, v.b].map((q, i) =>
      size(fieldAt([{ q, at: places[i] }], at)),
    );
    const sum = size(
      fieldAt(
        [
          { q: v.a, at: places[0] },
          { q: v.b, at: places[1] },
        ],
        at,
      ),
    );
    return [
      ["E₁ at P", `${num(parts[0] * 9, 1)} N/C`],
      ["E₂ at P", `${num(parts[1] * 9, 1)} N/C`],
      ["Total field at P", `${num(sum * 9, 1)} N/C`],
    ];
  },
  modes: [
    {
      id: "map",
      label: "Two charges",
      steps: [
        {
          title: "Two fields at one place",
          text: "At the point P each charge makes its own field. E₁ comes from q₁ and E₂ from q₂.",
          set: { a: 3, b: 3, x: 0.4, y: 1.2 },
        },
        {
          title: "One total field",
          text: "The green arrow is their vector sum. The small arrows show the total field at many places.",
          equation: "E = E₁ + E₂",
          set: { a: 3, b: 3, x: 0.4, y: 1.2 },
        },
        {
          title: "A place without field",
          text: "Exactly in the middle of two equal charges E₁ and E₂ cancel. Here the field is zero.",
          equation: "E₁ = −E₂",
          set: { a: 3, b: 3, x: 0, y: 0 },
        },
        {
          title: "Opposite charges",
          text: "With one positive and one negative charge the fields in the middle add up. They point from + to −.",
          set: { a: 3, b: -3, x: 0, y: 0 },
        },
      ],
      legend: [
        [CH.force, "Field of q₁"],
        [CH.surface, "Field of q₂"],
        [CH.total, "Total field"],
      ],
      takeaway: "The fields of several charges add up as vectors.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 6.6, 2.4);
    const balls = places.map((at, i) => {
      const ball = charged(kit, 0.32);
      ball.group.position.set(...at);
      kit.label(i ? "q₂" : "q₁", [0, -0.56, 0], { parent: ball.group });
      return ball;
    });
    const cloud = arrowCloud(kit, COLS * ROWS, undefined, 0.014);
    const parts = [
      vector(kit, CH.force, 0.045),
      vector(kit, CH.surface, 0.045),
    ];
    const total = vector(kit, CH.total, 0.065);
    const guides = [dashes(kit, CH.total), dashes(kit, CH.total)];
    const point = kit.ion("", "#FFFFFF", 0.1);
    const lift: V3 = [0, 0, 0.35];
    kit.label("P", [0.24, -0.24, 0.4], { parent: point });
    return ({ v, step }) => {
      const charges = [v.a, v.b];
      const sources = charges.map((q, i) => ({ q, at: places[i] }));
      balls.forEach((ball, i) => ball.set(charges[i], 4));
      for (let i = 0; i < COLS * ROWS; i++) {
        const at: V3 = [
          ((i % COLS) - (COLS - 1) / 2) * 0.48,
          Y + (Math.floor(i / COLS) - (ROWS - 1) / 2) * 0.48,
          -0.1,
        ];
        const e = fieldAt(sources, at);
        const strong = size(e);
        const near = places.some(
          (place, k) =>
            Math.abs(charges[k]) > 0.1 &&
            Math.hypot(at[0] - place[0], at[1] - place[1]) < 0.4,
        );
        const length = near ? 0 : clamp(0.14 + strong * 0.09, 0, 0.36);
        const way = long(e, 1);
        cloud(
          i,
          plus(at, times(way, -length / 2)),
          way,
          strong < 0.05 ? 0 : length,
          Math.sqrt(strong / 3),
        );
      }
      const P: V3 = [v.x, Y + v.y, 0];
      point.position.set(...P);
      const shorten = (e: V3): V3 => {
        const strong = size(e);
        return long(e, clamp(strong * 0.75, 0, 1.7));
      };
      const start = plus(P, lift);
      const one = shorten(fieldAt([sources[0]], P));
      const two = shorten(fieldAt([sources[1]], P));
      const sum = plus(one, two);
      parts[0](start, plus(start, one));
      parts[1](start, plus(start, two));
      const shown = step > 0 && size(sum) > 0.05;
      guides[0](plus(start, one), plus(start, sum), shown);
      guides[1](plus(start, two), plus(start, sum), shown);
      total(
        plus(start, [0, 0, 0.1]),
        plus(plus(start, sum), [0, 0, 0.1]),
        shown,
      );
    };
  },
};

export default function FieldsAddUp() {
  return <Stage lab={lab} />;
}
