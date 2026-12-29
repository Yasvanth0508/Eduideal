"use client";

import React from "react";
import {
  clamp,
  num,
  plot,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { CH, charged, long, plus, size, times } from "../../shared/charges";
import { dashes, span } from "../../shared/optics";

/** Force in newtons for charges in μC and a distance in metres. */
const force = (a: number, b: number, r: number) => (9e-3 * a * b) / (r * r);

const lab: Lab = {
  title: "The Force Between Two Charges",
  badge: "F = k |q₁q₂| / r²",
  night: "storm",
  view: { position: [0.3, 3.4, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "Charge q₁",
      unit: "μC",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 2,
    },
    {
      id: "b",
      label: "Charge q₂",
      unit: "μC",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 2,
    },
    {
      id: "r",
      label: "Distance r",
      unit: "m",
      min: 0.5,
      max: 2,
      step: 0.05,
      initial: 1,
      modes: ["law"],
    },
    {
      id: "w",
      label: "Move q₂ around q₁",
      unit: "°",
      min: -20,
      max: 60,
      step: 1,
      initial: 20,
      modes: ["vector"],
    },
  ],
  readouts: (v, mode) => {
    const f = force(v.a, v.b, mode === "law" ? v.r : 1) * 1000;
    return [
      ["Force", `${num(Math.abs(f), 1)} mN`],
      ["Kind", f > 0 ? "repulsion" : f < 0 ? "attraction" : "no force"],
    ];
  },
  modes: [
    {
      id: "law",
      label: "Change it",
      steps: [
        {
          title: "Two charges, 1 m apart",
          text: "Both charges have 2 μC. Each one pushes the other with 36 mN. Both forces are equally large.",
          equation: "F = 9 × 10⁹ × (2 × 10⁻⁶)² / 1²",
          set: { a: 2, b: 2, r: 1 },
        },
        {
          title: "Double one charge",
          text: "The force becomes two times larger, on both charges.",
          equation: "F ∝ q₁q₂",
          set: { a: 4, b: 2, r: 1 },
        },
        {
          title: "Double the distance",
          text: "The force falls to one fourth. Watch the point slide down the curve.",
          equation: "F ∝ 1/r²",
          set: { a: 2, b: 2, r: 2 },
        },
        {
          title: "Half the distance",
          text: "Now the force is four times larger than at 1 m.",
          set: { a: 2, b: 2, r: 0.5 },
        },
        {
          title: "Opposite charges",
          text: "The size of the force follows the same law. Only the direction changes: the charges attract each other.",
          set: { a: 2, b: -2, r: 0.8 },
        },
      ],
      legend: [
        [CH.plus, "Positive charge"],
        [CH.minus, "Negative charge"],
        [CH.force, "Force"],
      ],
      takeaway:
        "The force is proportional to the product of the charges and falls with the square of the distance.",
    },
    {
      id: "vector",
      label: "Vector form",
      view: { position: [0.2, 2.9, 9], target: [0, 2.2, 0] },
      steps: [
        {
          title: "Position vectors",
          text: "From the origin O the vectors r₁ and r₂ lead to the two charges.",
          set: { a: 3, b: 3, w: 20 },
        },
        {
          title: "From charge 1 to charge 2",
          text: "The vector r₂₁ leads from q₁ to q₂. It gives the direction of the force on q₂.",
          equation: "r₂₁ = r₂ − r₁",
          set: { a: 3, b: 3, w: 20 },
        },
        {
          title: "Equal and opposite",
          text: "F₂₁ is the force on q₂ and F₁₂ is the force on q₁. They have the same length and opposite directions.",
          equation: "F₂₁ = −F₁₂",
          set: { a: 3, b: 3, w: 32 },
        },
        {
          title: "One formula for both signs",
          text: "With unlike charges the product q₁q₂ is negative. The formula turns both arrows round by itself.",
          equation: "F₂₁ = k q₁q₂ r̂₂₁ / r₂₁²",
          set: { a: 3, b: -3, w: 32 },
        },
      ],
      legend: [
        ["#C9D6E6", "Position vectors"],
        [CH.total, "r₂₁, from 1 to 2"],
        [CH.force, "Forces"],
      ],
      takeaway:
        "Both forces act along the line that joins the charges. They are equal and opposite.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 3);
    const balls = [charged(kit, 0.32), charged(kit, 0.32)];
    const pulls = [vector(kit, CH.force, 0.055), vector(kit, CH.force, 0.055)];
    if (mode === "vector") {
      const O: V3 = [-2.5, 0.35, 0];
      const one: V3 = [-1.7, 1.95, 0];
      kit.ion("", "#F8FAFC", 0.08).position.set(...O);
      kit.label("O", [O[0] - 0.3, O[1], 0]);
      const guides = [
        vector(kit, "#C9D6E6", 0.028),
        vector(kit, "#C9D6E6", 0.028),
      ];
      const join = vector(kit, CH.total, 0.035);
      const holders = ["r₁", "r₂", "r₂₁", "F₁₂", "F₂₁", "q₁", "q₂"].map(
        (name, i) => {
          const holder = kit.group();
          const write = kit.label(name, [0, 0, 0], {
            parent: holder,
            tone:
              i < 2
                ? "#C9D6E6"
                : i === 2
                  ? CH.total
                  : i < 5
                    ? CH.force
                    : undefined,
          });
          return { holder, write };
        },
      );
      return ({ v, step }) => {
        const a = (v.w * Math.PI) / 180;
        const two: V3 = [
          one[0] + 3.1 * Math.cos(a),
          one[1] + 3.1 * Math.sin(a) - 0.5,
          0,
        ];
        const way: V3 = [two[0] - one[0], two[1] - one[1], 0];
        balls[0].group.position.set(...one);
        balls[1].group.position.set(...two);
        balls[0].set(v.a);
        balls[1].set(v.b);
        const cut = (from: V3, to: V3, end = 0.36): V3 => {
          const d: V3 = [to[0] - from[0], to[1] - from[1], 0];
          return plus(from, long(d, size(d) - end));
        };
        guides[0](O, cut(O, one));
        guides[1](O, cut(O, two));
        const from = plus(one, long(way, 0.36));
        join(from, cut(one, two, 0.4), step >= 1);
        const f = force(v.a, v.b, 1);
        const reach = clamp(Math.abs(f) * 14, 0, 1) * Math.sign(f);
        const forces = step >= 2 && Math.abs(reach) > 0.05;
        const start = 0.38 * Math.sign(reach);
        const lift: V3 = [0, 0, 0.3];
        pulls[1](
          plus(plus(two, long(way, start)), lift),
          plus(plus(two, long(way, start + reach)), lift),
          forces,
        );
        pulls[0](
          plus(plus(one, long(way, -start)), lift),
          plus(plus(one, long(way, -start - reach)), lift),
          forces,
        );
        const side = long([-way[1], way[0], 0], 0.32);
        const at: V3[] = [
          plus(times(plus(O, one), 0.5), [-0.3, 0.05, 0]),
          plus(times(plus(O, two), 0.5), [0.15, -0.3, 0]),
          plus(times(plus(one, two), 0.5), side),
          plus(plus(one, long(way, -start - reach * 0.7)), side),
          plus(plus(two, long(way, start + reach * 0.7)), side),
          plus(one, [-0.45, -0.35, 0]),
          plus(two, [0.35, -0.48, 0]),
        ];
        holders.forEach(({ holder }, i) => {
          holder.position.set(...at[i]);
          holder.visible =
            i === 2 ? step >= 1 : i === 3 || i === 4 ? forces : true;
        });
      };
    }
    const Y = 2.35;
    const line = dashes(kit, "#8FA7BF");
    const ruler = span(kit, "#F8FAFC");
    const holder = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: holder });
    const tags = balls.map(({ group }) =>
      kit.label("", [0, 0.62, 0], { parent: group }),
    );
    const graph = plot(
      kit,
      [1.55, 0.95, -0.2],
      2.5,
      2.4,
      ["Distance (m)", "Force (mN)"],
      [0, 2.1],
      [0, 160],
    );
    const curve = graph.curve(CH.minus, 0.04);
    const dot = graph.dot(CH.force, 0.12);
    return ({ v }) => {
      const half = (v.r * 1.4) / 2;
      const X = -1.75;
      const places: V3[] = [
        [X - half, Y, 0],
        [X + half, Y, 0],
      ];
      const f = force(v.a, v.b, v.r) * 1000;
      const strength = Math.abs(f);
      const reach = clamp(0.25 + Math.sqrt(strength) * 0.072, 0, 1.15);
      const way = Math.sign(f);
      places.forEach((at, i) => {
        balls[i].group.position.set(...at);
        const q = i ? v.b : v.a;
        balls[i].set(q);
        tags[i](`${q > 0 ? "+" : ""}${num(q, 1).replace("-", "−")} μC`);
        const side = i ? way : -way;
        pulls[i](
          way > 0
            ? [at[0] + side * 0.36, at[1], 0.3]
            : [at[0], at[1] - 0.48, 0.3],
          way > 0
            ? [at[0] + side * (0.36 + reach), at[1], 0.3]
            : [at[0] + side * Math.min(half - 0.04, reach), at[1] - 0.48, 0.3],
          strength > 0.2,
        );
      });
      line(places[0], places[1]);
      ruler([places[0][0], 1.45, 0], [places[1][0], 1.45, 0]);
      holder.position.set(X, 1.12, 0);
      word(`r = ${num(v.r, 2)} m`);
      const product = Math.abs(v.a * v.b);
      curve(
        (r) => Math.min(170, 9 * (product / (r * r))),
        product.toFixed(2),
        2.1,
        Math.max(0.12, Math.sqrt((9 * product) / 158)),
      );
      dot(v.r, Math.min(160, strength));
    };
  },
};

export default function CoulombForce() {
  return <Stage lab={lab} />;
}
