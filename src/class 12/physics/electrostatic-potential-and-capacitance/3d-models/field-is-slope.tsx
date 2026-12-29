"use client";

import React from "react";
import {
  clamp,
  INK,
  num,
  plot,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const lab: Lab = {
  title: "The Field Is a Slope",
  badge: "E = −dV / dr",
  view: { position: [0.3, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "v",
      label: "Voltage between the plates",
      unit: "V",
      min: 20,
      max: 200,
      step: 10,
      initial: 100,
      modes: ["even"],
    },
    {
      id: "d",
      label: "Distance between the plates",
      unit: "cm",
      min: 2,
      max: 6,
      step: 0.5,
      initial: 5,
      modes: ["even"],
    },
    {
      id: "r",
      label: "Distance from the charge",
      unit: "cm",
      min: 8,
      max: 38,
      step: 1,
      initial: 12,
      modes: ["curve"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "even")
      return [
        ["Potential falls by", `${num(v.v, 0)} V in ${num(v.d, 1)} cm`],
        ["Field E = V / d", `${num((v.v / v.d) * 100, 0)} V/m`],
      ];
    const r = v.r / 100;
    return [
      ["Potential V = kq / r", `${num(36 / r, 0)} V`],
      ["Slope dV / dr", `−${num(36 / (r * r), 0)} V/m`],
      ["Field E", `${num(36 / (r * r), 0)} V/m`],
    ];
  },
  modes: [
    {
      id: "even",
      label: "Even slope",
      steps: [
        {
          title: "A ramp between two plates",
          text: "The left plate has the high potential. The ramp shows how the potential falls from plate to plate.",
          set: { v: 100, d: 5 },
        },
        {
          title: "The field points downhill",
          text: "Field arrows point towards the lower potential. A positive charge rolls down the ramp.",
          equation: "E = −dV / dr",
        },
        {
          title: "Steeper ramp, stronger field",
          text: "Bring the plates closer with the same voltage. The slope and the field both grow.",
          set: { d: 2.5 },
        },
        {
          title: "Raise the voltage",
          text: "A higher step over the same distance is also steeper.",
          equation: "E = V / d",
          set: { v: 200, d: 5 },
        },
      ],
      legend: [
        [INK.voltage, "Potential"],
        [INK.field, "Electric field"],
        ["#16A34A", "Positive charge"],
      ],
      takeaway:
        "In a uniform field the potential falls evenly, so E is the same everywhere.",
    },
    {
      id: "curve",
      label: "Changing slope",
      steps: [
        {
          title: "Close to a charge",
          text: "The potential of a point charge falls along a curve. The gold line touches the curve and shows its slope here.",
          set: { r: 10 },
        },
        {
          title: "Further out",
          text: "The slope becomes gentle, so the field is weak.",
          set: { r: 32 },
        },
        {
          title: "Add up small steps",
          text: "Where the slope changes, add E times dr over many small steps to get the change of V.",
          equation: "ΔV = −∫ E dr",
          set: { r: 18 },
        },
      ],
      legend: [
        [INK.voltage, "Potential V"],
        [INK.gold, "Slope at the point"],
        [INK.field, "Electric field"],
      ],
      takeaway: "The field is strong where the potential changes quickly.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 2.6);
    if (mode === "curve") {
      const graph = plot(
        kit,
        [-3.2, 0.75, 0],
        6.4,
        2.9,
        ["Distance r (cm)", "Potential V"],
        [0, 40],
        [0, 480],
      );
      graph.curve(INK.voltage, 0.06)((r) => (r < 7.6 ? 999 : 3600 / r));
      const dot = graph.dot("#16A34A", 0.17);
      const tangent = rod(kit, INK.gold, 0.04, graph.group);
      const core = kit.ion("+", INK.positive, 0.32);
      core.position.set(-3.2, 0.75, 0.2);
      const field = vector(kit, INK.field, 0.08, graph.group);
      const tag = kit.group([0, 0, 0], graph.group);
      const name = kit.label("", [0.2, 0.42, 0.1], {
        parent: tag,
        tone: INK.field,
      });
      return ({ v }) => {
        const r = v.r;
        const value = 3600 / r;
        dot(r, value);
        const [x, y] = graph.place(r, value);
        const slope = -(3600 / (r * r)) * (2.9 / 480 / (6.4 / 40));
        const reach = 1.1 / Math.hypot(1, slope);
        tangent(
          [x - reach, y - slope * reach, 0.08],
          [x + reach, y + slope * reach, 0.08],
        );
        const e = 0.3 + (3600 / (r * r) / 56) * 2.6;
        const base: V3 = [x, 0.35, 0.3];
        field(base, [x + e, 0.35, 0.3]);
        tag.position.set(x, y, 0);
        name(`slope ${num(-3600 / (r * r), 1)} V per cm`);
      };
    }
    const plates = [INK.positive, INK.negative].map((color) => {
      const plate = kit.group();
      kit.box(
        [0.14, 3.3, 1.9],
        kit.material(color, { opacity: 0.55 }),
        [0, 1.85, 0],
        plate,
      );
      return plate;
    });
    kit.label("Higher potential", [-0.2, 3.85, 0], {
      parent: plates[0],
      tone: INK.positive,
    });
    kit.label("Lower potential", [0.2, 3.85, 0], {
      parent: plates[1],
      tone: INK.negative,
    });
    const ramp = kit.box(
      [1, 0.08, 1.1],
      kit.material(INK.voltage, { opacity: 0.75 }),
      [0, 0, 0],
    );
    const fields = Array.from({ length: 6 }, () =>
      vector(kit, INK.field, 0.045),
    );
    const ball = kit.ion("+", "#16A34A", 0.2);
    const drop = kit.label("", [0, 0.45, 0], {
      parent: ball,
      tone: INK.voltage,
    });
    let u = 0;
    return ({ dt, v }) => {
      const half = v.d * 0.52;
      plates[0].position.x = -half;
      plates[1].position.x = half;
      const high = 0.7 + v.v * 0.0125;
      const low = 0.7;
      const length = 2 * half - 0.14;
      const angle = Math.atan2(low - high, length);
      ramp.scale.x = Math.hypot(length, high - low);
      ramp.position.set(0, (high + low) / 2, 0);
      ramp.rotation.z = angle;
      const strength = v.v / v.d;
      fields.forEach((draw, i) => {
        const y = 0.85 + Math.floor(i / 2) * 1.05;
        const size = Math.min(length * 0.86, 0.45 + strength * 0.042);
        draw(
          [-size / 2, y, i % 2 ? 0.8 : -0.8],
          [size / 2, y, i % 2 ? 0.8 : -0.8],
        );
      });
      u += dt * clamp(0.12 + strength * 0.012, 0, 1.2);
      if (u > 1.15) u = 0;
      const along = clamp(u) ** 2;
      ball.position.set(
        -length / 2 + along * length,
        high + (low - high) * along + 0.25,
        0.1,
      );
      drop(`${num(v.v * (1 - along), 0)} V`);
    };
  },
};

export default function FieldIsSlope() {
  return <Stage lab={lab} />;
}
