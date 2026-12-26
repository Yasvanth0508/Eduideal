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
import {
  CH,
  charged,
  dipoleLines,
  fieldAt,
  fieldLines,
  long,
  plus,
  size,
  times,
} from "../../shared/charges";
import { dashes, span } from "../../shared/optics";

const A = 0.6;
/** Field in kN/C of a dipole of 50 nC m with a = 1 cm at r in cm. */
const equator = (r: number) => 450 / ((r * r + 1) ** 1.5 * 1e-6) / 1e3;
const onAxis = (r: number) => (900 * r) / ((r * r - 1) ** 2 * 1e-6) / 1e3;

const lab: Lab = {
  title: "The Field of a Dipole",
  badge: "Axis: 2kp/r³ · Equator: kp/r³",
  night: "storm",
  view: { position: [0.3, 2.9, 8.8], target: [0.2, 2.05, 0] },
  controls: [
    {
      id: "r",
      label: "Distance r from the centre",
      unit: "cm",
      min: 2.5,
      max: 6,
      step: 0.1,
      initial: 3.5,
    },
  ],
  readouts: (v, mode) => [
    ...(mode === "equator"
      ? []
      : ([["Field on the axis", `${num(onAxis(v.r) / 1000, 1)} MN/C`]] as [
          string,
          string,
        ][])),
    ...(mode === "axis"
      ? []
      : ([["Field on the equator", `${num(equator(v.r) / 1000, 1)} MN/C`]] as [
          string,
          string,
        ][])),
    ...(mode === "compare"
      ? ([["Ratio", num(onAxis(v.r) / equator(v.r), 2)]] as [string, string][])
      : []),
  ],
  modes: [
    {
      id: "axis",
      label: "On the axis",
      steps: [
        {
          title: "Two fields on one line",
          text: "At P the field of +q points away from the dipole. The field of −q points back towards it.",
          set: { r: 3.5 },
        },
        {
          title: "The nearer charge wins",
          text: "The charge +q is nearer to P, so its field is stronger. The difference points in the direction of p.",
          equation: "E = 2kp r / (r² − a²)²",
          set: { r: 3.5 },
        },
        {
          title: "Farther away",
          text: "Both arrows become nearly equal and the difference becomes very small.",
          equation: "r ≫ a: E = 2kp / r³",
          set: { r: 5.5 },
        },
      ],
      legend: [
        [CH.plus, "Field of +q"],
        [CH.minus, "Field of −q"],
        [CH.total, "Total field"],
      ],
      takeaway: "On the axis the field has the direction of p.",
    },
    {
      id: "equator",
      label: "On the equator",
      steps: [
        {
          title: "Two equal fields",
          text: "P is equally far from both charges. The two arrows have the same length, but different directions.",
          set: { r: 3.2 },
        },
        {
          title: "Up and down cancel",
          text: "The upward and the downward part cancel. The parts along the axis add up. The total field points against p.",
          equation: "E = kp / (r² + a²)^(3/2)",
          set: { r: 3.2 },
        },
        {
          title: "Farther away",
          text: "The two arrows become nearly opposite, so very little is left.",
          equation: "r ≫ a: E = −kp / r³",
          set: { r: 5 },
        },
      ],
      legend: [
        [CH.plus, "Field of +q"],
        [CH.minus, "Field of −q"],
        [CH.total, "Total field"],
      ],
      takeaway: "On the equatorial line the field is antiparallel to p.",
    },
    {
      id: "compare",
      label: "Compare",
      steps: [
        {
          title: "Same distance, two places",
          text: "The point on the axis has the stronger field. Far from the dipole it is exactly twice as strong.",
          equation: "E(axis) = 2 E(equator)",
          set: { r: 4 },
        },
        {
          title: "Double the distance",
          text: "From 3 cm to 6 cm the field falls to about one eighth. A single charge would fall only to one fourth.",
          equation: "2³ = 8",
          set: { r: 6 },
        },
      ],
      legend: [
        [CH.total, "Field on the axis"],
        [CH.force, "Field on the equator"],
      ],
      takeaway: "The dipole field falls as 1/r³.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.6, 2.8);
    const compare = mode === "compare";
    const O: V3 = compare
      ? [-2.1, 1.55, 0]
      : mode === "axis"
        ? [-2, 2.1, 0]
        : [-0.2, 1.05, 0];
    const scale = compare ? 0.42 : mode === "axis" ? 0.72 : 0.5;
    const places: V3[] = [
      [O[0] - A, O[1], 0],
      [O[0] + A, O[1], 0],
    ];
    const sources = places.map((at, i) => ({ q: i ? 1 : -1, at }));
    places.forEach((at, i) => {
      const ball = charged(kit, 0.27);
      ball.group.position.set(...at);
      ball.set(i ? 4 : -4);
    });
    const p = vector(kit, "#F8FAFC", 0.04);
    p([O[0] - 0.38, O[1] - 0.55, 0], [O[0] + 0.38, O[1] - 0.55, 0]);
    kit.label("p", [O[0], O[1] - 0.82, 0]);
    const lines = fieldLines(kit, 28, {
      radius: 0.009,
      heads: 2,
      opacity: 0.4,
      color: "#6FA8C9",
    });
    lines.draw("bg", () =>
      dipoleLines(
        places[1],
        places[0],
        18,
        0.27,
        (q) => Math.abs(q[0] - O[0]) > 4 || q[1] < 0.1 || q[1] > 4.5,
      ),
    );
    const parts = [vector(kit, CH.minus, 0.05), vector(kit, CH.plus, 0.05)];
    const total = vector(kit, CH.total, 0.075);
    const other = vector(kit, CH.force, 0.075);
    const point = kit.ion("", "#FFFFFF", 0.1);
    const second = kit.ion("", "#FFFFFF", 0.1);
    kit.label("P", [0.05, -0.32, 0.2], { parent: point });
    const guide = [dashes(kit, "#8FA7BF"), dashes(kit, "#8FA7BF")];
    const ruler = span(kit, "#F8FAFC");
    const holder = kit.group();
    const word = kit.label("r", [0, 0, 0], { parent: holder });
    word("r");
    if (compare) {
      const graph = plot(
        kit,
        [1.3, 1.1, -0.2],
        2.5,
        2.3,
        ["Distance r (cm)", "Field (MN/C)"],
        [0, 6.4],
        [0, 45],
      );
      graph.curve(CH.total, 0.04)(
        (r) => Math.min(46, onAxis(r) / 1000),
        "a",
        6.3,
        2.95,
      );
      graph.curve(CH.force, 0.04)(
        (r) => Math.min(46, equator(r) / 1000),
        "e",
        6.3,
        2.15,
      );
      const dots = [graph.dot(CH.total, 0.1), graph.dot(CH.force, 0.1)];
      return ({ t, v }) => {
        lines.flow(t * 0.1);
        const r = v.r * scale;
        const side: V3 = [O[0] + r, O[1], 0];
        const top: V3 = [O[0], O[1] + r, 0];
        point.position.set(...side);
        second.position.set(...top);
        guide[0](O, side);
        guide[1](O, top);
        const e = clamp(Math.sqrt(onAxis(v.r) / 1000) * 0.26, 0.08, 1.3);
        const f = clamp(Math.sqrt(equator(v.r) / 1000) * 0.26, 0.08, 1.3);
        total(plus(side, [0.06, 0.14, 0.3]), plus(side, [0.06 + e, 0.14, 0.3]));
        other(plus(top, [0, 0, 0.3]), plus(top, [-f, 0, 0.3]));
        dots[0](v.r, Math.min(45, onAxis(v.r) / 1000));
        dots[1](v.r, Math.min(45, equator(v.r) / 1000));
        ruler([O[0], O[1] - 1.05, 0], [side[0], O[1] - 1.05, 0]);
        holder.position.set(O[0] + r / 2, O[1] - 1.3, 0);
      };
    }
    second.visible = false;
    return ({ t, v, step }) => {
      lines.flow(t * 0.1);
      const r = v.r * scale;
      const axis = mode === "axis";
      const P: V3 = axis ? [O[0] + r, O[1], 0] : [O[0], O[1] + r, 0];
      point.position.set(...P);
      guide[0](places[0], P);
      guide[1](places[1], P);
      const fields = sources.map((source) => fieldAt([source], P));
      const most = Math.max(...fields.map(size));
      const unit = axis
        ? 1.35 / Math.max(most, 0.42)
        : 1.25 / Math.max(most, 0.22);
      fields.forEach((e, i) => {
        const lift: V3 = axis ? [0, i ? 0.16 : -0.16, 0.3] : [0, 0, 0.3];
        const from = plus(P, lift);
        parts[i](from, plus(from, times(e, unit)));
      });
      const sum = plus(fields[0], fields[1]);
      const lift: V3 = axis ? [0, 0.42, 0.3] : [0, 0, 0.45];
      total(
        plus(P, lift),
        plus(plus(P, lift), long(sum, Math.max(0.1, size(sum) * unit))),
        step > 0,
      );
      if (axis) {
        ruler([O[0], O[1] - 1.05, 0], [P[0], O[1] - 1.05, 0]);
        holder.position.set((O[0] + P[0]) / 2, O[1] - 1.32, 0);
      } else {
        ruler([O[0] + 1.5, O[1], 0], [O[0] + 1.5, P[1], 0]);
        holder.position.set(O[0] + 1.75, (O[1] + P[1]) / 2, 0);
      }
    };
  },
};

export default function DipoleField() {
  return <Stage lab={lab} />;
}
