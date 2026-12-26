"use client";

import React from "react";
import * as THREE from "three";
import { num, spread, Stage, type Lab, type V3 } from "../../shared/lab";
import { CH, directions, stand } from "../../shared/charges";
import { inBall } from "../../shared/atom";
import { swarm } from "../../shared/nuclei";

const MOST = 90;
const Y = 2.3;

const lab: Lab = {
  title: "Spread the Charge",
  badge: "λ = q/l · σ = q/S · ρ = q/V",
  night: "storm",
  view: { position: [0.4, 3.4, 8.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "q",
      label: "Charge",
      unit: "nC",
      min: 10,
      max: 90,
      step: 5,
      initial: 45,
    },
    {
      id: "l",
      label: "Length of the wire",
      unit: "m",
      min: 1,
      max: 3,
      step: 0.1,
      initial: 2,
      modes: ["line"],
    },
    {
      id: "R",
      label: "Radius of the sphere",
      unit: "m",
      min: 0.5,
      max: 1,
      step: 0.05,
      initial: 0.8,
      modes: ["surface", "volume"],
    },
  ],
  readouts: (v, mode) =>
    mode === "line"
      ? [["Linear density λ", `${num(v.q / v.l, 1)} nC/m`]]
      : mode === "surface"
        ? [
            ["Surface of the sphere", `${num(4 * Math.PI * v.R ** 2, 2)} m²`],
            [
              "Surface density σ",
              `${num(v.q / (4 * Math.PI * v.R ** 2), 1)} nC/m²`,
            ],
          ]
        : [
            ["Volume", `${num((4 / 3) * Math.PI * v.R ** 3, 2)} m³`],
            [
              "Volume density ρ",
              `${num(v.q / ((4 / 3) * Math.PI * v.R ** 3), 1)} nC/m³`,
            ],
          ],
  modes: [
    {
      id: "line",
      label: "On a wire",
      steps: [
        {
          title: "Charge along a line",
          text: "The charge is spread evenly along a thin wire. We ask: how much charge is on each metre?",
          equation: "λ = dq / dl",
          set: { q: 45, l: 2 },
        },
        {
          title: "Stretch the wire",
          text: "The charge stays the same, but it has more space. The density becomes smaller.",
          set: { q: 45, l: 3 },
        },
      ],
      legend: [
        [CH.plus, "Charge"],
        [CH.total, "Small piece dl with the charge dq"],
      ],
      takeaway: "Linear charge density λ: charge per length, in C/m.",
    },
    {
      id: "surface",
      label: "On a surface",
      steps: [
        {
          title: "A charged metal sphere",
          text: "In a conductor the extra charges repel each other. All of them move to the surface. The inside is empty.",
          equation: "σ = dq / dS",
          set: { q: 60, R: 0.8 },
        },
        {
          title: "A larger sphere",
          text: "The same charge on a larger surface gives a smaller density.",
          set: { q: 60, R: 1 },
        },
      ],
      legend: [
        [CH.plus, "Charge on the surface"],
        [CH.total, "Small area dS with the charge dq"],
      ],
      takeaway: "Surface charge density σ: charge per area, in C/m².",
    },
    {
      id: "volume",
      label: "Inside a body",
      steps: [
        {
          title: "A charged plastic ball",
          text: "In an insulator the charges cannot move. They can sit everywhere inside the ball.",
          equation: "ρ = dq / dV",
          set: { q: 80, R: 0.8 },
        },
        {
          title: "More charge",
          text: "More charge in the same volume gives a larger density.",
          set: { q: 90, R: 0.6 },
        },
      ],
      legend: [
        [CH.plus, "Charge in the volume"],
        [CH.total, "Small volume dV with the charge dq"],
      ],
      takeaway: "Volume charge density ρ: charge per volume, in C/m³.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 3);
    const balls = swarm(kit, MOST, 0.075);
    const glow = kit.halo(CH.plus, 5, [0, Y, 0]);
    glow.userData.lift = -3;
    const holder = kit.group();
    const word = kit.label("dq", [0, 0, 0], { parent: holder, tone: CH.total });
    word("dq");
    if (mode === "line") {
      const wire = kit.cylinder(0.05, 1, kit.metal("#C98A4B"), [0, Y, 0]);
      wire.rotation.z = Math.PI / 2;
      const piece = kit.cylinder(
        0.17,
        0.42,
        kit.material(CH.total, { opacity: 0.42 }),
        [0.6, Y, 0],
      );
      piece.rotation.z = Math.PI / 2;
      piece.userData.lift = 0.6;
      const ends = [-1, 1].map((side) => {
        const group = kit.group([side, 0, 0]);
        stand(kit, [0, 0, 0], Y - 0.05, group);
        return { group, side };
      });
      holder.position.set(0.6, Y + 0.5, 0);
      return ({ t, v }) => {
        const wide = v.l * 1.95;
        const n = Math.round(v.q / 1.5);
        wire.scale.y = wide;
        ends.forEach(
          ({ group, side }) => (group.position.x = (side * wide) / 2),
        );
        glow.scale.set(wide * 1.5, 1.5 + v.q / v.l / 30, 1);
        glow.material.opacity = Math.min(0.6, v.q / v.l / 45);
        for (let i = 0; i < MOST; i++) {
          const x = ((i + 0.5) / n - 0.5) * wide;
          const a = i * 2.1;
          const on = i < n;
          if (on) balls.paint(i, Math.abs(x - 0.6) < 0.21 ? CH.total : CH.plus);
          balls.put(
            i,
            x,
            Y + 0.08 * Math.sin(a) + 0.008 * Math.sin(t * 7 + i),
            0.08 * Math.cos(a),
            on ? 1 : 0,
          );
        }
      };
    }
    const metal = mode === "surface";
    const body = kit.mesh(
      new THREE.SphereGeometry(1, 40, 28),
      kit.material(metal ? "#C9D6E6" : "#7DD3FC", { opacity: 0.22 }),
      [0, Y, 0],
    );
    body.userData.silhouette = true;
    body.userData.lift = 1.4;
    const foot = kit.group();
    stand(kit, [0, 0, 0], 0.9, foot);
    const seats = metal
      ? directions(MOST)
      : Array.from({ length: MOST }, (_, i): V3 => inBall(i, MOST));
    // Smaller amounts of charge use evenly chosen seats.
    const order = seats
      .map((_, i) => ({ i, key: spread(i) }))
      .sort((a, b) => a.key - b.key)
      .map(({ i }) => i);
    const spot: V3 = metal ? [0.42, 0.34, 0.84] : [0.38, 0.18, 0.5];
    return ({ t, v }) => {
      const size = v.R * 1.55;
      const n = Math.round(v.q);
      body.scale.setScalar(size);
      foot.scale.y = Math.max(0.2, (Y - size) / 0.9);
      const thick = metal ? v.q / v.R ** 2 : v.q / v.R ** 3;
      glow.scale.setScalar(size * 3.6);
      glow.material.opacity = Math.min(0.55, thick / 330);
      holder.position.set(
        spot[0] * size + 0.55,
        Y + spot[1] * size + 0.45,
        spot[2] * size,
      );
      order.forEach((seat, k) => {
        const [x, y, z] = seats[seat];
        const on = k < n;
        const near = Math.hypot(x - spot[0], y - spot[1], z - spot[2]) < 0.36;
        const shake = 0.01 * Math.sin(t * 6 + k);
        balls.paint(seat, near ? CH.total : CH.plus);
        balls.put(
          seat,
          x * size + shake,
          Y + y * size + shake,
          z * size,
          on ? 1 : 0,
        );
      });
    };
  },
};

export default function SpreadTheCharge() {
  return <Stage lab={lab} />;
}
