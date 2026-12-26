"use client";

import React from "react";
import {
  clamp,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { CH, charged } from "../../shared/charges";

const LONG = 2.4;
const TOP: V3 = [0, 4.25, 0];
const HANG = 0.8;
/** Little stops keep the balls from touching. */
const STOP = -0.26;
/** Distance of the two balls when gravity and electric force balance. */
function settle(product: number) {
  // F/mg = tan(angle), found by halving the interval.
  const push = product * 0.06;
  let [low, high] = [STOP, 2.1];
  for (let i = 0; i < 30; i++) {
    const out = (low + high) / 2;
    const gap = 2 * (HANG + out);
    const pull = out / Math.sqrt(LONG * LONG - out * out);
    if (push / Math.max(0.08, gap * gap) > pull) low = out;
    else high = out;
  }
  return (low + high) / 2;
}
const say = (q: number) =>
  q > 0 ? "positive" : q < 0 ? "negative" : "neutral";

const lab: Lab = {
  title: "Attract or Repel?",
  badge: "Like charges repel, unlike charges attract",
  night: "storm",
  view: { position: [0.3, 3.1, 8.6], target: [0, 2.35, 0] },
  controls: [
    {
      id: "a",
      label: "Charge of the left ball",
      unit: "nC",
      min: -5,
      max: 5,
      step: 1,
      initial: 3,
    },
    {
      id: "b",
      label: "Charge of the right ball",
      unit: "nC",
      min: -5,
      max: 5,
      step: 1,
      initial: 3,
    },
  ],
  readouts: (v) => [
    ["Left ball", say(v.a)],
    ["Right ball", say(v.b)],
    [
      "Force",
      v.a * v.b > 0 ? "repulsion" : v.a * v.b < 0 ? "attraction" : "none",
    ],
  ],
  modes: [
    {
      id: "hang",
      label: "Two balls on threads",
      steps: [
        {
          title: "Both positive",
          text: "Two light balls hang on silk threads. Both have a positive charge. They push each other apart.",
          set: { a: 3, b: 3 },
        },
        {
          title: "Both negative",
          text: "The same happens with two negative charges. Like charges always repel.",
          set: { a: -4, b: -4 },
        },
        {
          title: "One of each kind",
          text: "Now one ball is positive and the other is negative. They swing towards each other. Unlike charges attract.",
          set: { a: 4, b: -3 },
        },
        {
          title: "More charge, more force",
          text: "With more charge on the balls the threads open wider. The arrows show equal and opposite forces, even when the charges are different.",
          equation: "F(on left) = F(on right)",
          set: { a: 5, b: 4 },
        },
      ],
      legend: [
        [CH.plus, "Positive charge"],
        [CH.minus, "Negative charge"],
        [CH.force, "Electric force"],
      ],
      takeaway: "Like charges repel and unlike charges attract each other.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 5, 2.4);
    const wood = kit.material("#8A5A34");
    for (const x of [-3.2, 3.2])
      kit.cylinder(0.08, 4.35, wood, [x, 2.17, -0.3]);
    kit.box([6.7, 0.16, 0.24], wood, [0, 4.35, -0.1]);
    const threads = [rod(kit, "#E8F1FA", 0.014), rod(kit, "#E8F1FA", 0.014)];
    const balls = [charged(kit, 0.32), charged(kit, 0.32)];
    const pulls = [vector(kit, CH.force, 0.05), vector(kit, CH.force, 0.05)];
    const tags = balls.map(({ group }) =>
      kit.label("", [0, -0.62, 0], { parent: group }),
    );
    let out = 0;
    let speed = 0;
    return ({ dt, v }) => {
      const product = v.a * v.b;
      const goal = settle(product);
      // A little swing before the balls come to rest.
      const step = Math.min(0.04, dt || 0.016);
      speed += ((goal - out) * 26 - speed * 3.2) * step;
      out = clamp(out + speed * step, STOP - 0.05, 2.2);
      const y = TOP[1] - Math.sqrt(LONG * LONG - out * out);
      const force = clamp(Math.abs(product) / 25, 0, 1) * 1.1 + 0.35;
      [-1, 1].forEach((side, i) => {
        const q = i ? v.b : v.a;
        const at: V3 = [side * (HANG + out), y, 0];
        threads[i]([side * HANG, TOP[1], 0], at);
        balls[i].group.position.set(...at);
        balls[i].set(Math.round(q));
        tags[i](`${q > 0 ? "+" : ""}${num(q, 0).replace("-", "−")} nC`);
        const way = Math.sign(product) * side;
        pulls[i](
          product > 0 ? [at[0] + way * 0.36, y, 0.1] : [at[0], y + 0.5, 0.1],
          product > 0
            ? [at[0] + way * (0.36 + force), y, 0.1]
            : [at[0] + way * Math.min(HANG + out - 0.04, force), y + 0.5, 0.1],
          Math.abs(product) > 0.5,
        );
      });
    };
  },
};

export default function AttractOrRepel() {
  return <Stage lab={lab} />;
}
