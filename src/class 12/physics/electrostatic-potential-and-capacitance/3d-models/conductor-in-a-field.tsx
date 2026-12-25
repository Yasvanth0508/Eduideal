"use client";

import React from "react";
import * as THREE from "three";
import {
  charge,
  clamp,
  fieldLine,
  INK,
  lineOfForce,
  num,
  spread,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const R = 1.15;
/** Field round a conducting ball in a uniform field, or of a hollow one. */
const around = (x: number, y: number): [number, number] => {
  const r = Math.hypot(x, y);
  const c = x / r;
  const s = y / r;
  const k = (R / r) ** 3;
  const radial = (1 + 2 * k) * c;
  const turn = -(1 - k) * s;
  return [radial * c - turn * s, radial * s + turn * c];
};

const lab: Lab = {
  title: "Why the Field Is Zero in a Conductor",
  badge: "E = 0 inside",
  view: { position: [0.4, 3, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "e",
      label: "Outside field",
      unit: "×",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      modes: ["solid", "hollow"],
    },
    {
      id: "s",
      label: "Shape",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      display: (value) =>
        value < 0.15 ? "Round ball" : value > 0.7 ? "Long and pointed" : "Egg",
      modes: ["skin"],
    },
  ],
  readouts: (v, mode) =>
    mode === "skin"
      ? [
          ["Potential on the whole surface", "the same"],
          [
            "Field at the tips",
            v.s < 0.1
              ? "same as at the sides"
              : `${num(1 / (1 - v.s * 0.5), 1)} times that at the sides`,
          ],
        ]
      : [
          ["Field outside, far away", `${num(v.e, 1)} E₀`],
          ["Field of the moved charges", `−${num(v.e, 1)} E₀`],
          ["Total field inside", "0"],
        ],
  modes: [
    {
      id: "solid",
      label: "Metal ball",
      steps: [
        {
          title: "No field yet",
          text: "The free electrons are spread evenly. Positive and negative charges balance everywhere.",
          set: { e: 0 },
        },
        {
          title: "Switch on a field",
          text: "Electrons move against the field and collect on the left. The right side is left positive.",
          set: { e: 0.5 },
        },
        {
          title: "They stop when E is zero",
          text: "The moved charges make their own field inside, opposite to the outer one. Electrons keep moving until the two fields cancel.",
          equation: "E inside = E₀ − E₀ = 0",
          set: { e: 1 },
        },
        {
          title: "Straight onto the surface",
          text: "Outside, every field line meets the surface at a right angle. A slanted field would still push charges along the surface.",
        },
      ],
      legend: [
        [INK.field, "Field line"],
        [INK.negative, "Extra electrons"],
        [INK.positive, "Missing electrons"],
      ],
      takeaway:
        "Inside a conductor at rest E is zero, so the whole conductor has one potential.",
    },
    {
      id: "hollow",
      label: "Safe inside a hollow",
      steps: [
        {
          title: "A hollow conductor",
          text: "A small test charge hangs in the cavity.",
          set: { e: 0 },
        },
        {
          title: "A strong field outside",
          text: "The charges on the outer surface rearrange. In the cavity there is still no field, so the test charge feels no force.",
          set: { e: 1 },
        },
        {
          title: "Electrostatic shielding",
          text: "This is why a car is a safe place in a thunderstorm and why sensitive circuits sit in metal boxes.",
        },
      ],
      legend: [
        [INK.field, "Field line"],
        [INK.gold, "Test charge in the cavity"],
      ],
      takeaway: "The field is zero in the cavity of a hollow conductor.",
    },
    {
      id: "skin",
      label: "Charge on the skin",
      steps: [
        {
          title: "All extra charge is outside",
          text: "Equal charges push each other as far apart as they can. They end up on the surface, and the interior stays neutral.",
          set: { s: 0 },
        },
        {
          title: "Crowded at the tips",
          text: "On a pointed shape the charge gathers at the sharp ends. The field is strongest there.",
          equation: "E = σ / ε₀",
          set: { s: 0.8 },
        },
        {
          title: "Always at a right angle",
          text: "The arrows leave the surface at 90° everywhere.",
        },
      ],
      legend: [
        [INK.positive, "Extra charge"],
        [INK.field, "Field at the surface"],
      ],
      takeaway:
        "The field just outside a conductor is normal to the surface and proportional to the surface charge density.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 2.8);
    const C: V3 = [0, 2.15, 0];
    const stage = kit.group(C);
    if (mode === "skin") {
      const body = kit.mesh(
        new THREE.SphereGeometry(1, 36, 24),
        kit.material("#A9B7C6", { opacity: 0.6 }),
        [0, 0, 0],
        stage,
      );
      const dots = Array.from({ length: 30 }, () =>
        kit.ion("+", INK.positive, 0.1, stage),
      );
      const arrows = Array.from({ length: 16 }, () =>
        vector(kit, INK.field, 0.035, stage),
      );
      return ({ v }) => {
        const a = 1.25 + v.s * 1.05;
        const b = 1.25 - v.s * 0.55;
        body.scale.set(a, b, b);
        // Surface charge of an ellipsoid grows where the surface is far from its middle plane.
        dots.forEach((dot, i) => {
          const u = 1 - (2 * (i + 0.5)) / dots.length;
          const turn = i * 2.39996;
          const flat = Math.sqrt(1 - u * u);
          dot.position.set(
            u * a,
            Math.cos(turn) * flat * b,
            Math.sin(turn) * flat * b,
          );
        });
        arrows.forEach((draw, i) => {
          const angle = (i * Math.PI) / 8;
          const x = Math.cos(angle) * a;
          const y = Math.sin(angle) * b;
          const nx = x / (a * a);
          const ny = y / (b * b);
          const n = Math.hypot(nx, ny);
          const size = 0.55 / (n * Math.sqrt(a * b));
          draw([x, y, 0.05], [x + (nx / n) * size, y + (ny / n) * size, 0.05]);
        });
      };
    }
    const hollow = mode === "hollow";
    const body = kit.mesh(
      new THREE.SphereGeometry(R, 36, 24),
      kit.material("#A9B7C6", { opacity: hollow ? 0.35 : 0.6 }),
      [0, 0, 0],
      stage,
    );
    body.renderOrder = 1;
    if (hollow)
      kit.mesh(
        new THREE.SphereGeometry(R * 0.68, 32, 20),
        kit.material("#FFFFFF", { opacity: 0.55 }),
        [0, 0, 0],
        stage,
      );
    const lines = kit.group([0, 0, 0], stage);
    for (const y of [0.28, 0.75, 1.2, 1.7]) {
      for (const side of [1, -1]) {
        const left = fieldLine(
          around,
          [-3.7, y * side],
          (x, yy) => Math.hypot(x, yy) < R + 0.02 || x > 3.7,
        );
        lineOfForce(kit, left, INK.field, {
          radius: 0.024,
          heads: [0.35],
          parent: lines,
        });
        const [endX] = left[left.length - 1];
        if (endX < 0)
          lineOfForce(
            kit,
            left.map(([x, yy]): V3 => [-x, yy, 0]).reverse(),
            INK.field,
            { radius: 0.024, heads: [0.65], parent: lines },
          );
      }
    }
    const moved = [-1, 1].flatMap((side) =>
      [-60, -36, -12, 12, 36, 60].map((degrees) => {
        const ball = kit.ion(
          side < 0 ? "−" : "+",
          side < 0 ? INK.negative : INK.positive,
          0.12,
          stage,
        );
        const angle = (degrees * Math.PI) / 180;
        ball.position.set(
          side * Math.cos(angle) * R,
          Math.sin(angle) * R,
          0.12,
        );
        return ball;
      }),
    );
    const electrons = hollow
      ? []
      : Array.from({ length: 16 }, (_, i) => ({
          ball: kit.electron(stage),
          x: spread(i, 0) * 1.6 - 0.8,
          y: spread(i, 1) * 1.4 - 0.7,
        }));
    const outer = vector(kit, INK.field, 0.055, stage);
    const inner = vector(kit, INK.current, 0.055, stage);
    if (!hollow) {
      kit.label("E₀", [0.75, 0.52, 0.5], {
        parent: stage,
        tone: INK.field,
        steps: [2],
      });
      kit.label("Field of moved charges", [0, -0.6, 0.5], {
        parent: stage,
        tone: INK.current,
        steps: [2],
      });
    }
    const guest = charge(kit, 0.2, stage);
    guest.group.visible = hollow;
    if (hollow)
      kit.label("No force here", [0, -0.45, 0.3], {
        parent: stage,
        tone: INK.gold,
      });
    return ({ t, v, step }) => {
      lines.visible = v.e > 0.08;
      moved.forEach((ball) => ball.scale.setScalar(Math.max(0.01, clamp(v.e))));
      electrons.forEach(({ ball, x, y }, i) =>
        ball.position.set(
          x - v.e * 0.28 + Math.sin(t * 2 + i) * 0.05,
          y + Math.cos(t * 2.3 + i) * 0.05,
          0.1,
        ),
      );
      const show = !hollow && step === 2;
      outer([-0.6, 0.22, 0.45], [0.6, 0.22, 0.45], show);
      inner([0.6, -0.22, 0.45], [-0.6, -0.22, 0.45], show);
      guest.group.position.set(0, Math.sin(t) * 0.03, 0.1);
    };
  },
};

export default function ConductorInAField() {
  return <Stage lab={lab} />;
}
