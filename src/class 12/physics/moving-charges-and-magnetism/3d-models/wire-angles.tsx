"use client";

import React from "react";
import {
  column,
  INK,
  num,
  rod,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";

const X = -2.1;
const Y = 2.1;
const angles = (v: Record<string, number>) => [
  Math.atan(v.d / v.a),
  Math.atan(v.u / v.a),
];
const field = (v: Record<string, number>) => {
  const [low, high] = angles(v);
  return ((1e-7 * 5) / (v.a / 100)) * (Math.sin(low) + Math.sin(high)) * 1e6; // µT for 5 A
};
const degrees = (angle: number) => `${num((angle * 180) / Math.PI, 0)}°`;

const lab: Lab = {
  title: "How Much of the Wire Do You See?",
  badge: "B = μ₀I (sinφ₁ + sinφ₂) / 4πa",
  view: { position: [0.4, 3, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "u",
      label: "Wire above the foot point",
      unit: "cm",
      min: 0,
      max: 40,
      step: 1,
      initial: 4,
    },
    {
      id: "d",
      label: "Wire below the foot point",
      unit: "cm",
      min: 0,
      max: 40,
      step: 1,
      initial: 4,
    },
    {
      id: "a",
      label: "Distance a of the point P",
      unit: "cm",
      min: 4,
      max: 12,
      step: 0.5,
      initial: 8,
    },
  ],
  readouts: (v) => {
    const [low, high] = angles(v);
    return [
      ["Angles φ₁ and φ₂", `${degrees(low)} and ${degrees(high)}`],
      ["Field for 5 A", `${num(field(v), 1)} µT`],
      ["Very long wire μ₀I / 2πa", `${num((2e-7 * 5 * 1e8) / v.a, 1)} µT`],
    ];
  },
  modes: [
    {
      id: "angles",
      label: "Build up a long wire",
      steps: [
        {
          title: "A short wire",
          text: "From P you see the wire between two lines. The angles φ₁ and φ₂ tell how far it reaches down and up.",
          set: { u: 4, d: 4, a: 8 },
        },
        {
          title: "Every element helps",
          text: "All elements give a field in the same direction at P, into the picture. Near elements help more than far ones.",
          equation: "dB = (μ₀/4π) I cosφ dφ / a",
        },
        {
          title: "Make it longer",
          text: "The angles open and the field grows, but more and more slowly.",
          equation: "B = (μ₀I / 4πa)(sinφ₁ + sinφ₂)",
          set: { u: 16, d: 16 },
        },
        {
          title: "Endless wire",
          text: "For a very long wire both angles become 90°. The field reaches its limit.",
          equation: "B = μ₀I / 2πa",
          set: { u: 40, d: 40 },
        },
        {
          title: "Come closer",
          text: "Half the distance gives twice the field.",
          set: { a: 4 },
        },
      ],
      legend: [
        [INK.copper, "Wire"],
        [INK.gold, "Angle φ₁"],
        [INK.heat, "Angle φ₂"],
        [INK.magnetic, "Field at P, into the picture"],
      ],
      takeaway:
        "The field of a straight wire depends on the current, the distance and the two angles.",
    },
  ],
  build(kit) {
    kit.shadow(-0.8, 0, 6, 2.4);
    const wire = rod(kit, INK.copper, 0.09);
    const pieces = Array.from({ length: 18 }, () =>
      kit.ion("", INK.electron, 0.09),
    );
    const sight = [rod(kit, INK.gold, 0.02), rod(kit, INK.heat, 0.02)];
    const base = rod(kit, "#94A3B8", 0.02);
    const arcs = [0, 1].map((k) =>
      Array.from({ length: 10 }, () =>
        kit.ion("", k ? INK.heat : INK.gold, 0.035),
      ),
    );
    const point = kit.ion("P", "#16A34A", 0.22);
    const cross = kit.group();
    const ring = kit.cylinder(
      0.3,
      0.05,
      kit.material(INK.magnetic),
      [0, 0, 0],
      cross,
    );
    ring.rotation.x = Math.PI / 2;
    kit.text("×", 0.95, "#ffffff", [0, 0, 0.06], cross);
    const rays = pieces.map(() => rod(kit, "#93C5FD", 0.01));
    const tags = [kit.group(), kit.group()].map((group, k) => ({
      group,
      set: kit.label("", [0, 0, 0], {
        parent: group,
        tone: k ? INK.heat : INK.gold,
      }),
    }));
    const gauge = column(kit, [3.1, 0.6, 0], 2.8, INK.magnetic, 0.28);
    kit.label("Field at P", [3.1, 3.8, 0], { tone: INK.magnetic });
    const limit = rod(kit, INK.current, 0.03);
    const limitTag = kit.group();
    kit.label("Endless wire", [0, 0, 0], {
      parent: limitTag,
      tone: INK.current,
    });
    return ({ t, v }) => {
      const scale = 0.215;
      const top = Math.min(1.95, v.u * scale);
      const low = Math.min(1.95, v.d * scale);
      const P: V3 = [X + v.a * 0.3, Y, 0];
      wire([X, Y - Math.max(0.03, low), 0], [X, Y + Math.max(0.03, top), 0]);
      point.position.set(...P);
      cross.position.set(P[0] + 0.62, Y, 0);
      base([X, Y, 0.02], P);
      const [down, up] = angles(v);
      sight[0](P, [X, Y - low, 0]);
      sight[1](P, [X, Y + top, 0]);
      // The drawn wire ends at the edge of the picture, so the arcs use the drawn angle.
      [Math.atan(low / (P[0] - X)), Math.atan(top / (P[0] - X))].forEach(
        (shown, k) => {
          arcs[k].forEach((dot, i) => {
            const angle = (k ? 1 : -1) * shown * ((i + 0.5) / 10);
            dot.position.set(
              P[0] - Math.cos(angle) * 0.85,
              Y + Math.sin(angle) * 0.85,
              0.05,
            );
          });
          tags[k].group.position.set(P[0] - 0.62, Y + (k ? 0.55 : -0.55), 0.2);
          tags[k].set(`φ${k ? "₂" : "₁"} = ${degrees(k ? up : down)}`);
        },
      );
      const active = Math.floor(t * 5) % pieces.length;
      pieces.forEach((piece, i) => {
        const y = Y - low + ((low + top) * (i + 0.5)) / pieces.length;
        piece.position.set(X, y, 0.06);
        rays[i]([X, y, 0], P, i === active);
        piece.scale.setScalar(i === active ? 1.8 : 1);
      });
      const most = 28;
      gauge(field(v) / most);
      const line = 0.63 + Math.min(1, (2e-7 * 5 * 1e8) / v.a / most) * 2.8;
      limit([2.7, line, 0.1], [3.5, line, 0.1]);
      limitTag.position.set(2.2, line + 0.22, 0.2);
    };
  },
};

export default function WireAngles() {
  return <Stage lab={lab} />;
}
