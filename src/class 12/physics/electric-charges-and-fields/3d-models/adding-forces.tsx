"use client";

import React from "react";
import { clamp, num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import {
  CH,
  charged,
  fieldAt,
  long,
  plus,
  size,
  times,
} from "../../shared/charges";
import { angle, dashes } from "../../shared/optics";

const SIDE = 2;
const O: V3 = [0, 2.05, 0];
const corners = [90, 210, 330].map((d): V3 => {
  const a = (d * Math.PI) / 180;
  return [O[0] + Math.cos(a) * SIDE, O[1] - 0.2 + Math.sin(a) * SIDE, 0];
});
const net = (one: number, two: number, degrees: number) =>
  Math.sqrt(
    one * one + two * two + 2 * one * two * Math.cos((degrees * Math.PI) / 180),
  );

const lab: Lab = {
  title: "Add the Forces",
  badge: "F₁ = F₁₂ + F₁₃ + …",
  night: "storm",
  view: { position: [0.2, 2.9, 8.9], target: [0, 2.1, 0] },
  controls: [
    {
      id: "w",
      label: "Angle between the forces",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 60,
      modes: ["two"],
    },
    {
      id: "a",
      label: "First force",
      unit: "N",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 3,
      modes: ["two"],
    },
    {
      id: "b",
      label: "Second force",
      unit: "N",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 4,
      modes: ["two"],
    },
    {
      id: "x",
      label: "Move Q to the side",
      min: -1,
      max: 1,
      step: 0.05,
      initial: 0,
      modes: ["triangle"],
    },
    {
      id: "y",
      label: "Move Q up or down",
      min: -0.8,
      max: 1,
      step: 0.05,
      initial: 0,
      modes: ["triangle"],
    },
  ],
  readouts: (v, mode) =>
    mode === "two"
      ? [
          ["Total force", `${num(net(v.a, v.b, v.w), 2)} N`],
          ["Sum of the numbers", `${num(v.a + v.b, 1)} N`],
        ]
      : [
          [
            "Total force on Q",
            Math.hypot(v.x, v.y) < 0.04 ? "zero" : "not zero",
          ],
        ],
  modes: [
    {
      id: "two",
      label: "Two forces",
      steps: [
        {
          title: "Two charges push q₁",
          text: "The force of q₂ does not change when q₃ is there. Each charge acts as if it were alone.",
          set: { w: 60, a: 3, b: 4 },
        },
        {
          title: "The parallelogram",
          text: "Complete the parallelogram. Its diagonal is the total force.",
          equation: "F = √(F₁₂² + F₁₃² + 2F₁₂F₁₃ cos θ)",
          set: { w: 60, a: 3, b: 4 },
        },
        {
          title: "At a right angle",
          text: "3 N and 4 N make 5 N, not 7 N. Forces are vectors.",
          equation: "√(3² + 4²) = 5",
          set: { w: 90, a: 3, b: 4 },
        },
        {
          title: "In opposite directions",
          text: "At 180° the forces work against each other. Only 1 N is left.",
          set: { w: 180, a: 3, b: 4 },
        },
      ],
      legend: [
        [CH.force, "Force of each charge"],
        [CH.total, "Total force"],
      ],
      takeaway: "The total force is the vector sum of all forces.",
    },
    {
      id: "triangle",
      label: "Three equal charges",
      steps: [
        {
          title: "Q in the middle",
          text: "Three equal charges sit at the corners of a triangle. In the centre the three pushes cancel. The total force on Q is zero.",
          equation: "F₁ + F₂ + F₃ = 0",
          set: { x: 0, y: 0 },
        },
        {
          title: "Out of the middle",
          text: "Move Q to one side. The nearest charge pushes harder than the others, and a total force appears.",
          set: { x: 0.6, y: 0.1 },
        },
      ],
      legend: [
        [CH.plus, "Equal positive charges"],
        [CH.force, "Forces on Q"],
        [CH.total, "Total force"],
      ],
      takeaway: "Three equal forces at 120° to each other add up to zero.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 2.4);
    const total = vector(kit, CH.total, 0.07);
    const holder = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: holder, tone: CH.total });
    if (mode === "triangle") {
      const sides = corners.map(() => dashes(kit, "#8FA7BF"));
      corners.forEach((at) => {
        const ball = charged(kit, 0.36);
        ball.group.position.set(...at);
        ball.set(4);
        kit.label("q", [0, 0.58, 0], { parent: ball.group });
      });
      const test = charged(kit, 0.27);
      kit.label("Q", [0, -0.5, 0], { parent: test.group });
      const pushes = corners.map(() => vector(kit, CH.force, 0.045));
      return ({ v }) => {
        const centre: V3 = [O[0], O[1] - 0.2, 0];
        const at = plus(centre, [v.x, v.y, 0]);
        test.group.position.set(...at);
        test.set(2);
        corners.forEach((corner, i) => {
          sides[i](corner, corners[(i + 1) % 3]);
          const e = fieldAt([{ q: 1, at: corner }], at);
          const length = clamp(size(e) * 3.4, 0, 1.9);
          const from = plus(at, long(e, 0.28));
          pushes[i](from, plus(from, long(e, length)));
        });
        const sum = fieldAt(
          corners.map((corner) => ({ q: 1, at: corner })),
          at,
        );
        const strong = size(sum);
        const lift: V3 = [0, 0, 0.35];
        total(
          plus(at, lift),
          plus(plus(at, long(sum, clamp(strong * 3.4 + 0.3, 0, 2))), lift),
          strong > 0.02,
        );
        holder.position.set(2.5, 3, 0);
        word(strong > 0.02 ? "Total force" : "Total force: zero");
      };
    }
    const one: V3 = [-0.8, 2.1, 0];
    /** Middle direction of the two forces. */
    const MID = 0.55;
    const balls = [charged(kit, 0.3), charged(kit, 0.36), charged(kit, 0.36)];
    balls[0].group.position.set(...one);
    kit.label("q₁", [0, -0.52, 0], { parent: balls[0].group });
    kit.label("q₂", [0, -0.6, 0], { parent: balls[1].group });
    kit.label("q₃", [0, -0.6, 0], { parent: balls[2].group });
    const pushes = [vector(kit, CH.force, 0.05), vector(kit, CH.force, 0.05)];
    const rays = [dashes(kit, "#6F87A0"), dashes(kit, "#6F87A0")];
    const edges = [dashes(kit, CH.total), dashes(kit, CH.total)];
    const arc = angle(kit, "#F8FAFC");
    const names = ["F₁₂", "F₁₃", "θ"].map((name, i) => {
      const group = kit.group();
      kit.label(name, [0, 0, 0], {
        parent: group,
        tone: i < 2 ? CH.force : undefined,
      });
      return group;
    });
    return ({ v, step }) => {
      const half = (v.w / 2) * (Math.PI / 180);
      const ways: V3[] = [
        [Math.cos(half + MID), Math.sin(half + MID), 0],
        [Math.cos(MID - half), Math.sin(MID - half), 0],
      ];
      const forces = [v.a * 0.38, v.b * 0.38];
      balls[0].set(2);
      const tips = ways.map((way, i) => {
        const from = plus(one, times(way, 0));
        const tip = plus(one, times(way, forces[i]));
        pushes[i](plus(from, times(way, 0.3)), tip);
        // The pushing charge stands on the other side.
        const back = 1.95 - 0.06 * (i ? v.b : v.a);
        const place = plus(one, times(way, -back));
        balls[i + 1].group.position.set(...place);
        balls[i + 1].set(i ? v.b : v.a);
        rays[i](place, one);
        names[i].position.set(...plus(tip, times(way, 0.28)));
        return tip;
      });
      const end = plus(tips[0], plus(tips[1], times(one, -1)));
      const shown = step >= 1;
      edges[0](tips[0], end, shown);
      edges[1](tips[1], end, shown);
      const way = plus(end, times(one, -1));
      const f = net(v.a, v.b, v.w);
      const lift: V3 = [0, 0, 0.32];
      total(
        plus(plus(one, long(way, 0.2)), lift),
        plus(end, lift),
        shown && f > 0.05,
      );
      holder.visible = shown;
      holder.position.set(...plus(end, [0.45, 0.5, 0]));
      word(`F = ${num(f, 2)} N`);
      const centre: [number, number] = [one[0], one[1]];
      const low = (MID - half) * (180 / Math.PI);
      arc(centre, 0.62, low, low + v.w);
      names[2].position.set(
        one[0] + Math.cos(MID) * 0.85,
        one[1] + Math.sin(MID) * 0.85,
        0.4,
      );
      names[2].visible = step !== 1;
    };
  },
};

export default function AddingForces() {
  return <Stage lab={lab} />;
}
