"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  noise,
  num,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { CH, charged, fieldAt, long, plus, times } from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const COUNT = 46;
const Y = 2.05;

const lab: Lab = {
  title: "Charges in a Medium",
  badge: "Fₘ = F₀ / K",
  night: "storm",
  view: { position: [0.3, 3.5, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "K",
      label: "Dielectric constant K",
      min: 1,
      max: 80,
      step: 1,
      initial: 1,
      modes: ["tank"],
    },
  ],
  readouts: (v, mode) =>
    mode === "tank"
      ? [
          ["Force in vacuum", "16 N"],
          ["Force in the medium", `${num(16 / v.K, 2)} N`],
        ]
      : [
          ["Force between the ions in water", "80 times weaker"],
          ["Dielectric constant of water", "80"],
        ],
  modes: [
    {
      id: "tank",
      label: "Fill the tank",
      steps: [
        {
          title: "Vacuum",
          text: "The tank is empty. The two charges attract each other with the full force of 16 N.",
          equation: "K = 1",
          set: { K: 1 },
        },
        {
          title: "A medium",
          text: "Now there are molecules between the charges. Each molecule has a positive and a negative end. The field turns them.",
          set: { K: 8 },
        },
        {
          title: "Water",
          text: "The negative ends gather round the positive charge and the positive ends round the negative charge. They hide most of it. Only one eightieth of the force is left.",
          equation: "16 N / 80 = 0.2 N",
          set: { K: 80 },
        },
      ],
      legend: [
        [CH.plus, "Positive charge or end"],
        [CH.minus, "Negative charge or end"],
        [CH.force, "Force between the charges"],
      ],
      takeaway: "A medium makes the force K times weaker.",
    },
    {
      id: "salt",
      label: "Why salt dissolves",
      steps: [
        {
          title: "A crystal of salt",
          text: "In dry salt the ions Na⁺ and Cl⁻ hold each other with strong electric forces.",
        },
        {
          title: "Water comes in",
          text: "In water the attraction is 80 times weaker. The molecules crowd round an ion at the corner and pull it off.",
        },
        {
          title: "Dissolved",
          text: "One ion after the other leaves. Each one swims away in a coat of water molecules.",
        },
      ],
      legend: [
        [CH.plus, "Na⁺ ion"],
        [CH.total, "Cl⁻ ion"],
        ["#E2F1FF", "Water molecule"],
      ],
      takeaway:
        "Water has K = 80, so the ions of a salt no longer hold each other.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7.4, 3.4);
    const box = new THREE.BoxGeometry(7, 3, 2.2);
    const tank = kit.mesh(
      box,
      kit.material("#3BA7F0", { opacity: 0.1 }),
      [0, 1.7, 0],
    );
    tank.userData.silhouette = true;
    tank.userData.lift = 3;
    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(box),
      new THREE.LineBasicMaterial({ color: "#BFE4FF" }),
    );
    frame.position.set(0, 1.7, 0);
    kit.root.add(frame);

    if (mode === "salt") {
      const seats: V3[] = [];
      for (let x = 0; x < 4; x++)
        for (let y = 0; y < 3; y++)
          for (let z = 0; z < 3; z++) seats.push([x, y, z]);
      const order = seats
        .map(([x, y, z], i) => ({
          i,
          key: -y * 3 + x * 0.6 + z * 0.3 + noise(i) * 2,
        }))
        .sort((a, b) => a.key - b.key)
        .map(({ i }) => i);
      const rank = order.reduce<number[]>((list, i, k) => {
        list[i] = k;
        return list;
      }, []);
      const small = swarm(kit, seats.length, 0.19);
      const big = swarm(kit, seats.length, 0.27);
      const coats = 4;
      const red = swarm(kit, seats.length * coats, 0.1);
      const white = swarm(kit, seats.length * coats * 2, 0.06);
      seats.forEach((_, i) => {
        small.paint(i, CH.plus);
        big.paint(i, CH.total);
      });
      for (let i = 0; i < seats.length * coats; i++) red.paint(i, "#FF7B7B");
      for (let i = 0; i < seats.length * coats * 2; i++)
        white.paint(i, "#F1F8FF");
      const word = kit.label("", [0, 3.55, 0], { tone: "#3BA7F0" });
      let time = 0;
      return ({ dt, t, step }) => {
        const goal = step === 0 ? 0 : step === 1 ? 9 : 40;
        const pace = Math.min(0.05, dt || 0.016) * (step === 2 ? 7 : 3);
        time =
          time < goal
            ? Math.min(goal, time + pace)
            : goal < time - 1
              ? 0
              : time;
        const wet = step > 0;
        tank.material.opacity = wet ? 0.17 : 0.05;
        word(wet ? "Water, K = 80" : "Air: the crystal is stable");
        seats.forEach(([x, y, z], i) => {
          const home: V3 = [
            (x - 1.5) * 0.47 - 0.2,
            0.5 + y * 0.47,
            (z - 1) * 0.47,
          ];
          const gone = smooth(time - rank[i], 0, 5);
          const goal: V3 = [
            (noise(i, 1) - 0.5) * 6 + 0.2 * Math.sin(t * 0.5 + i),
            0.65 + noise(i, 2) * 2.1 + 0.15 * Math.sin(t * 0.7 + i * 2),
            (noise(i, 3) - 0.5) * 1.5,
          ];
          const p: V3 = [
            home[0] + (goal[0] - home[0]) * gone,
            home[1] +
              (goal[1] - home[1]) * gone +
              Math.sin(Math.PI * gone) * 0.4,
            home[2] + (goal[2] - home[2]) * gone,
          ];
          const sodium = (x + y + z) % 2 === 0;
          small.put(i, ...p, sodium ? 1 : 0);
          big.put(i, ...p, sodium ? 0 : 1);
          const near = wet ? smooth(time - rank[i], -2, 0.8) : 0;
          for (let k = 0; k < coats; k++) {
            const a = (k / coats) * Math.PI * 2 + t * 0.4 + i;
            const far = 0.4 + (1 - near) * 1.1;
            const o: V3 = [
              p[0] + Math.cos(a) * far,
              p[1] + Math.sin(a) * far,
              p[2] + 0.12 * Math.sin(a * 2),
            ];
            const shown = near > 0.03 ? near : 0;
            // The oxygen end looks at Na⁺, the hydrogen ends look at Cl⁻.
            const inwards = sodium ? 1 : -1;
            const out: V3 = [Math.cos(a) * inwards, Math.sin(a) * inwards, 0];
            red.put(i * coats + k, ...o, shown);
            for (const side of [0, 1]) {
              const b = side ? 0.9 : -0.9;
              white.put(
                (i * coats + k) * 2 + side,
                o[0] + (out[0] * Math.cos(b) - out[1] * Math.sin(b)) * 0.12,
                o[1] + (out[0] * Math.sin(b) + out[1] * Math.cos(b)) * 0.12,
                o[2],
                shown,
              );
            }
          }
        });
      };
    }

    const places: V3[] = [
      [-1.45, Y, 0],
      [1.45, Y, 0],
    ];
    const balls = places.map((at, i) => {
      const ball = charged(kit, 0.38);
      ball.set(i ? -4 : 4);
      ball.group.position.set(...at);
      return ball;
    });
    const pulls = [vector(kit, CH.force, 0.06), vector(kit, CH.force, 0.06)];
    const heads = swarm(kit, COUNT, 0.1);
    const tails = swarm(kit, COUNT, 0.1);
    for (let i = 0; i < COUNT; i++) {
      heads.paint(i, CH.plus);
      tails.paint(i, CH.minus);
    }
    // The first molecules sit close round the two charges.
    const seats = Array.from({ length: COUNT }, (_, i): V3 => {
      if (i < 20) {
        const a = ((i % 10) / 10) * Math.PI * 2 + 0.3;
        const centre = places[i < 10 ? 0 : 1];
        return [
          centre[0] + Math.cos(a) * 0.66,
          centre[1] + Math.sin(a) * 0.66,
          0.18 * (i % 2 ? 1 : -1),
        ];
      }
      const k = i - 20;
      return [
        ((k % 9) - 4) * 0.74,
        k % 3 === 0 ? 0.6 : k % 3 === 1 ? 2.95 : 1.05 + (k % 4) * 0.5,
        k % 2 ? 0.75 : -0.75,
      ];
    });
    const word = kit.label("", [0, 3.55, 0], { tone: "#3BA7F0" });
    const holder = kit.group([0, 1.35, 0.4]);
    const value = kit.label("", [0, 0, 0], { parent: holder, tone: CH.force });
    return ({ t, v }) => {
      const K = v.K;
      const wet = smooth(K, 1.5, 6);
      const order = smooth(Math.log(K) / Math.log(80), 0.2, 1);
      tank.material.opacity = 0.05 + 0.16 * wet;
      word(
        K < 1.5
          ? "Vacuum, K = 1"
          : K > 78
            ? "Water, K = 80"
            : `Medium, K = ${num(K, 0)}`,
      );
      const reach = clamp(1.02 / Math.sqrt(K) + 0.02, 0.1, 1);
      places.forEach((at, i) => {
        const way = i ? -1 : 1;
        pulls[i](
          [at[0] + way * 0.42, Y, 0.5],
          [at[0] + way * (0.42 + reach), Y, 0.5],
        );
        balls[i].group.scale.setScalar(1);
      });
      value(`${num(16 / K, K > 9 ? 2 : 1)} N`);
      seats.forEach((seat, i) => {
        const e = fieldAt(
          [
            { q: 1, at: places[0] },
            { q: -1, at: places[1] },
          ],
          seat,
        );
        const loose = i * 1.9 + t * (0.6 + noise(i));
        const free: V3 = [
          Math.cos(loose),
          Math.sin(loose),
          0.3 * Math.sin(loose),
        ];
        const way = long(
          plus(times(free, 1 - order * 0.93), times(long(e, 1), order * 1.4)),
          0.1,
        );
        const shake = 0.03 * (1 - 0.5 * order);
        const p: V3 = [
          seat[0] + Math.sin(t * 2 + i) * shake,
          seat[1] + Math.sin(t * 2.3 + i * 2) * shake,
          seat[2],
        ];
        const shown = wet > i / COUNT - 0.02 ? wet : 0;
        heads.put(i, p[0] + way[0], p[1] + way[1], p[2] + way[2], shown);
        tails.put(i, p[0] - way[0], p[1] - way[1], p[2] - way[2], shown);
      });
    };
  },
};

export default function ChargesInWater() {
  return <Stage lab={lab} />;
}
