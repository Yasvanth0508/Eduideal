"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, rod, Stage, vector, type Lab } from "../../shared/lab";
import { packet, string } from "../../shared/waves";

const lab: Lab = {
  title: "Sailing on Sunlight",
  badge: "p = U/c or 2U/c",
  view: { position: [0.8, 3.5, 9.1], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Strength of the light",
      min: 1,
      max: 3,
      step: 0.25,
      initial: 1.5,
      display: (value) => `${num(value, 2)} ×`,
    },
  ],
  readouts: (v) => [
    ["Energy U in each second (example)", `${num(v.i * 300, 0)} J`],
    ["Momentum to the black sail U/c", `${num(v.i, 2)} × 10⁻⁶ kg m/s`],
    ["Momentum to the mirror 2U/c", `${num(v.i * 2, 2)} × 10⁻⁶ kg m/s`],
  ],
  modes: [
    {
      id: "race",
      label: "Black sail and mirror",
      steps: [
        {
          title: "Light gives a push",
          text: "Two equal space sails wait in the sunlight. The upper sail is black, the lower one is a mirror. Every packet of light carries momentum.",
          equation: "p = U / c",
          set: { i: 1.5 },
        },
        {
          title: "The black sail swallows the light",
          text: "The packet stops in the sail. All its momentum goes over to the sail.",
          equation: "p = U / c",
          set: { i: 1.5 },
        },
        {
          title: "The mirror sends it back",
          text: "The packet flies back with the opposite momentum. To turn it round, the mirror must take twice the momentum.",
          equation: "p = 2U / c",
          set: { i: 1.5 },
        },
        {
          title: "Stronger light",
          text: "More energy in each second gives a stronger push. The mirror is always twice as good.",
          set: { i: 3 },
        },
      ],
      legend: [
        [INK.gold, "Packets of light"],
        [INK.velocity, "Momentum of the light"],
        [INK.force, "Push on the sail"],
      ],
      takeaway:
        "Radiation pressure is tiny, but it never stops. Space probes have already sailed with it.",
    },
  ],
  build(kit) {
    for (let i = 0; i < 26; i++) {
      const star = kit.ion("", "#94A3B8", 0.02 + (i % 3) * 0.008);
      star.position.set(
        -3.9 + ((i * 37) % 78) / 10,
        0.4 + ((i * 53) % 39) / 10,
        -1.6,
      );
    }
    kit.mesh(
      new THREE.SphereGeometry(0.75, 30, 20),
      new THREE.MeshBasicMaterial({ color: "#FBBF24" }),
      [-4.25, 2.1, -0.4],
    );
    kit.label("Sunlight", [-3.35, 4.2, 0], { tone: INK.gold });
    const lanes = [3.1, 1.05].map((y, k) => {
      const ship = kit.group([0, y, 0]);
      kit.box(
        [0.06, 1.35, 1.5],
        k ? kit.metal("#E2E8F0") : kit.material("#1F2937"),
        [0, 0, 0],
        ship,
      );
      for (const [a, b] of [
        [0.62, 0.7],
        [0.62, -0.7],
        [-0.62, 0.7],
        [-0.62, -0.7],
      ])
        rod(kit, "#94A3B8", 0.012, ship)([0.03, a, b], [0.75, 0, 0]);
      kit.box([0.32, 0.24, 0.3], kit.material(INK.gold), [0.88, 0, 0], ship);
      kit.label(k ? "Mirror" : "Black sail", [-3.3, y + 0.62, 0.3]);
      const waves = Array.from({ length: 4 }, () => ({
        in: string(kit, INK.gold, 0.035),
        out: string(kit, "#F59E0B", 0.03),
      }));
      return {
        y,
        mirror: k === 1,
        ship,
        waves,
        push: vector(kit, INK.force, 0.07),
        speed: 0,
        x: -0.6,
        flash: kit.ion("", "#FDE68A", 0.2),
      };
    });
    const finish = kit.box(
      [0.03, 4, 0.03],
      kit.material("#CBD5E1"),
      [2.75, 2.1, 0],
    );
    finish.userData.lift = -1;
    let clock = 0;
    return ({ dt, v }) => {
      clock += dt;
      if (clock > 11 || lanes[1].x > 3) {
        clock = 0;
        lanes.forEach((lane) => Object.assign(lane, { x: -0.6, speed: 0 }));
      }
      lanes.forEach((lane) => {
        const gain = (lane.mirror ? 2 : 1) * v.i * 0.04;
        lane.speed += gain * dt;
        lane.x += lane.speed * dt;
        lane.ship.position.x = lane.x;
        const long = 0.75;
        let hit = 0;
        lane.waves.forEach(({ in: go, out }, i) => {
          // Packets start at the sun one after the other.
          const head = -3.6 + ((clock * 1.9 + i * 1.55) % 6.2);
          const z = i % 2 ? 0.32 : -0.32;
          const y = lane.y + (i % 2 ? 0.2 : -0.22);
          const front = Math.min(head, lane.x - 0.05);
          const tail = head - long;
          const size = 0.13 * Math.sqrt(v.i / 1.5);
          const inside = front - tail;
          go.draw(
            packet([tail, y, z], [front, y, z], {
              waves: Math.max(0.5, 3 * (inside / long)),
              height: size,
              fade: inside > long * 0.95,
            }),
            inside > 0.1 && tail > -3.75,
          );
          const back = head - lane.x;
          const turned = lane.mirror && back > 0.1;
          const from = lane.x - 0.06 - back;
          const to = Math.min(lane.x - 0.06, from + long);
          out.draw(
            packet([to, y, z + 0.16], [from, y, z + 0.16], {
              waves: Math.max(0.5, 3 * ((to - from) / long)),
              height: size,
              fade: back > long,
            }),
            turned && from > -3.7 && to - from > 0.1,
          );
          if (back > -0.05 && back < long) hit = Math.max(hit, 1 - back / long);
        });
        const strong = 0.35 + gain * 7;
        lane.push(
          [lane.x + 0.15, lane.y - 0.85, 0.3],
          [lane.x + 0.15 + strong * (0.6 + 0.4 * hit), lane.y - 0.85, 0.3],
        );
        lane.flash.position.set(lane.x - 0.1, lane.y, 0.2);
        lane.flash.scale.setScalar(Math.max(0.01, hit * 0.8));
        lane.flash.visible = hit > 0.05;
      });
    };
  },
};

export default function SolarSail() {
  return <Stage lab={lab} />;
}
