"use client";

import React from "react";
import * as THREE from "three";
import {
  charge,
  INK,
  mixColor,
  num,
  signed,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const Q = 1; // nC
const HALF = 0.02; // m, half the length of the dipole
const SCALE = 22; // scene units for one metre
const CENTRE: V3 = [-0.9, 2.15, 0];
const parts = (r: number, angle: number) => {
  const x = r * Math.cos(angle);
  const y = r * Math.sin(angle);
  const plus = (9 * Q) / Math.hypot(x - HALF, y);
  const minus = (-9 * Q) / Math.hypot(x + HALF, y);
  return { plus, minus, total: plus + minus };
};
const fixed: Record<string, number> = { axis: 0, equator: 90 };
const angleOf = (mode: string, v: Record<string, number>) =>
  mode === "axis" ? (v.side > 0.5 ? 180 : 0) : (fixed[mode] ?? v.a);
const legend: [string, string][] = [
  [INK.positive, "+q and positive potential"],
  [INK.negative, "−q and negative potential"],
  [INK.voltage, "Dipole moment p"],
];

const lab: Lab = {
  title: "Walk Around a Dipole",
  badge: "V = kp cosθ / r²",
  view: { position: [0.3, 3, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "r",
      label: "Distance from the centre",
      unit: "cm",
      min: 5,
      max: 9,
      step: 0.5,
      initial: 6,
    },
    {
      id: "side",
      label: "Side of the dipole",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Near −q" : "Near +q"),
      modes: ["axis"],
    },
    {
      id: "a",
      label: "Angle θ from p",
      unit: "°",
      min: 0,
      max: 360,
      step: 5,
      initial: 50,
      modes: ["any"],
    },
  ],
  readouts: (v, mode) => {
    const angle = (angleOf(mode, v) * Math.PI) / 180;
    const { plus, minus, total } = parts(v.r / 100, angle);
    return [
      ["From +q", `${num(plus, 0)} V`],
      ["From −q", `${num(minus, 0)} V`],
      ["Total potential", `${num(Math.abs(total) < 0.5 ? 0 : total, 0)} V`],
      [
        "Short dipole rule kp cosθ / r²",
        `${num((9 * 2 * HALF * Q * Math.cos(angle)) / (v.r / 100) ** 2 + 0, 0)} V`,
      ],
    ];
  },
  modes: [
    {
      id: "axis",
      label: "On the axis",
      steps: [
        {
          title: "Closer to +q",
          text: "The point M lies on the axis. It is nearer to +q, so the positive part is a little larger than the negative part.",
          set: { r: 5, side: 0 },
        },
        {
          title: "Move away",
          text: "The two parts almost cancel. The rest falls quickly, as 1/r².",
          equation: "V = kp / (r² − l²) ≈ kp / r²",
          set: { r: 9 },
        },
        {
          title: "The other side",
          text: "Near −q the potential has the same size but a minus sign.",
          equation: "V = −kp / r²",
          set: { r: 6, side: 1 },
        },
      ],
      legend,
      takeaway: "On the axis the potential of a dipole has its largest size.",
    },
    {
      id: "equator",
      label: "On the equator",
      steps: [
        {
          title: "Equal distances",
          text: "Every point of the green plane is equally far from both charges.",
          set: { r: 6 },
        },
        {
          title: "The parts cancel",
          text: "The two potentials are equal and opposite. Their sum is zero at every distance.",
          equation: "V = 0",
          set: { r: 9 },
        },
      ],
      legend,
      takeaway:
        "On the equatorial plane V is zero, but the electric field is not zero.",
    },
    {
      id: "any",
      label: "Any direction",
      steps: [
        {
          title: "A point at an angle",
          text: "Split p into two parts. The part along OM is p cosθ. M lies on the axis of this part.",
          set: { r: 6, a: 50 },
        },
        {
          title: "The other part gives nothing",
          text: "M lies on the equator of the part p sinθ, so that part adds zero.",
          equation: "V = kp cosθ / r²",
        },
        {
          title: "Walk right round",
          text: "Change the angle. The colour of the ring shows the potential: red is positive, blue is negative and grey is zero.",
          set: { a: 130 },
        },
        {
          title: "Back to zero",
          text: "At 90° the cosine is zero, and so is the potential.",
          set: { a: 90 },
        },
      ],
      legend,
      takeaway:
        "The potential of a dipole depends on the distance and also on the direction.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-0.6, 0, 7, 2.6);
    const place = (r: number, angle: number, z = 0): V3 => [
      CENTRE[0] + Math.cos(angle) * r * SCALE,
      CENTRE[1] + Math.sin(angle) * r * SCALE,
      z,
    ];
    const plus = charge(kit, 0.27);
    const minus = charge(kit, 0.27);
    plus.group.position.set(...place(HALF, 0));
    minus.group.position.set(...place(HALF, Math.PI));
    minus.set(-1);
    const bar = kit.cylinder(
      0.05,
      HALF * 2 * SCALE,
      kit.metal(INK.steel),
      CENTRE,
    );
    bar.rotation.z = Math.PI / 2;
    const plane = kit.box(
      [0.03, 3.9, 1.9],
      kit.material("#86EFAC", { opacity: mode === "equator" ? 0.4 : 0.2 }),
      CENTRE,
    );
    plane.renderOrder = 1;
    const ring = Array.from({ length: 40 }, (_, i) => ({
      angle: (i * Math.PI) / 20,
      material: kit.material("#94A3B8"),
    })).map(({ angle, material }) => ({
      angle,
      material,
      ball: kit.mesh(new THREE.SphereGeometry(0.075, 12, 9), material),
    }));
    const probe = kit.ion("M", "#16A34A", 0.24);
    const arm = vector(kit, "#94A3B8", 0.02);
    const moment = vector(kit, INK.voltage, 0.06);
    const along = vector(kit, INK.gold, 0.05);
    const across = vector(kit, "#94A3B8", 0.035);
    kit.label("p", [CENTRE[0], CENTRE[1] - 0.42, 0.3], { tone: INK.voltage });
    const alongTag = kit.group();
    if (mode === "any")
      kit.label("p cosθ", [0, 0.28, 0], { parent: alongTag, tone: INK.gold });
    const bars = [2.35, 3.05, 3.85].map((x) => signed(kit, [x, 2.15, 0], 1.6));
    kit.text("+q", 0.75, INK.positive, [2.35, 0.32, 0.3]);
    kit.text("−q", 0.75, INK.negative, [3.05, 0.32, 0.3]);
    kit.text("sum", 0.75, INK.dark, [3.85, 0.32, 0.3]);
    return ({ v }) => {
      const r = v.r / 100;
      const angle = (angleOf(mode, v) * Math.PI) / 180;
      ring.forEach(({ angle: at, ball, material }) => {
        ball.position.set(...place(r, at));
        const strength = Math.cos(at);
        material.color.copy(
          mixColor(
            "#A8B3C2",
            strength > 0 ? INK.positive : INK.negative,
            Math.abs(strength) * 1.15,
          ),
        );
      });
      const at = place(r, angle, 0.12);
      probe.position.set(...at);
      arm([CENTRE[0], CENTRE[1], 0.1], at);
      const size = 1.15;
      moment(
        [CENTRE[0] - size / 2, CENTRE[1], 0.32],
        [CENTRE[0] + size / 2, CENTRE[1], 0.32],
        mode !== "any",
      );
      if (mode === "any") {
        moment(
          [CENTRE[0], CENTRE[1], 0.32],
          [CENTRE[0] + size, CENTRE[1], 0.32],
        );
        const c = Math.cos(angle) * size;
        const tip: V3 = [
          CENTRE[0] + Math.cos(angle) * c,
          CENTRE[1] + Math.sin(angle) * c,
          0.34,
        ];
        along([CENTRE[0], CENTRE[1], 0.34], tip);
        across(tip, [CENTRE[0] + size, CENTRE[1], 0.34]);
        alongTag.position.set(...tip);
      }
      const { plus: a, minus: b, total } = parts(r, angle);
      bars[0](a / 340);
      bars[1](b / 340);
      bars[2](total / 340);
    };
  },
};

export default function DipolePotential() {
  return <Stage lab={lab} />;
}
