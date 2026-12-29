"use client";

import React from "react";
import * as THREE from "three";
import {
  charge,
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

const M = 1.67e-27;
const Q = 1.6e-19;
const period = (b: number) => (2 * Math.PI * M) / (Q * b);
const lab: Lab = {
  title: "Circles and Springs in a Magnetic Field",
  badge: "r = mv / qB, T = 2πm / qB",
  view: { position: [0.6, 3.1, 9.2], target: [0, 2.05, 0] },
  controls: [
    {
      id: "b",
      label: "Magnetic field",
      unit: "T",
      min: 0.3,
      max: 1.2,
      step: 0.1,
      initial: 0.6,
    },
    {
      id: "v",
      label: "Speed of the red proton",
      unit: "× 10⁶ m/s",
      min: 1,
      max: 6,
      step: 0.5,
      initial: 5,
      modes: ["circle"],
    },
    {
      id: "a",
      label: "Angle θ between v and B",
      unit: "°",
      min: 0,
      max: 90,
      step: 5,
      initial: 90,
      modes: ["helix"],
    },
  ],
  readouts: (v, mode) => {
    const T = period(v.b);
    if (mode === "circle")
      return [
        [
          "Radius of the red proton",
          `${num(((M * v.v * 1e6) / (Q * v.b)) * 100, 1)} cm`,
        ],
        [
          "Radius of the blue proton (2.5 × 10⁶ m/s)",
          `${num(((M * 2.5e6) / (Q * v.b)) * 100, 1)} cm`,
        ],
        ["Time for one circle, both", `${num(T * 1e9, 0)} ns`],
      ];
    const angle = (v.a * Math.PI) / 180;
    return [
      [
        "Radius",
        `${num(((M * 4e6 * Math.sin(angle)) / (Q * v.b)) * 100, 1)} cm`,
      ],
      ["Time for one turn", `${num(T * 1e9, 0)} ns`],
      ["Pitch", `${num(4e6 * Math.cos(angle) * T * 100, 1)} cm`],
    ];
  },
  modes: [
    {
      id: "circle",
      label: "A race in circles",
      steps: [
        {
          title: "Always pulled to the centre",
          text: "The field points towards you. The green force stands at right angles to the velocity all the time, so the path is a circle.",
          equation: "qvB = mv² / r",
          set: { b: 0.6, v: 5 },
        },
        {
          title: "Faster means wider",
          text: "The red proton is twice as fast as the blue one. Its circle is twice as large.",
          equation: "r = mv / qB",
        },
        {
          title: "But they finish together",
          text: "The longer way takes the faster proton just as long. The time for one circle does not depend on the speed.",
          equation: "T = 2πm / qB",
        },
        {
          title: "Stronger field",
          text: "The circles shrink and both protons go round more quickly.",
          set: { b: 1.2 },
        },
      ],
      legend: [
        [INK.positive, "Fast proton"],
        [INK.negative, "Slow proton"],
        [INK.force, "Magnetic force"],
        [INK.velocity, "Velocity"],
      ],
      takeaway: "Radius depends on the speed. The time period does not.",
    },
    {
      id: "helix",
      label: "Helix",
      view: { position: [5, 4.4, 7], target: [0, 1.9, 0] },
      steps: [
        {
          title: "Straight across the field",
          text: "At 90° the whole velocity is across the field. The path is a plain circle.",
          set: { a: 90, b: 0.6 },
        },
        {
          title: "A slanted start",
          text: "The part v sinθ makes the circle. The part v cosθ is not changed by the field and carries the charge forward. Together they draw a helix.",
          equation: "v₁ = v cosθ, v₂ = v sinθ",
          set: { a: 70 },
        },
        {
          title: "The pitch",
          text: "The gold bar shows how far the charge moves along the field during one turn.",
          equation: "pitch = 2πmv cosθ / qB",
          set: { a: 55 },
        },
        {
          title: "Along the field",
          text: "At 0° there is no force. The charge flies straight on.",
          set: { a: 0 },
        },
      ],
      legend: [
        [INK.positive, "Proton"],
        [INK.magnetic, "Magnetic field"],
        [INK.gold, "Pitch"],
      ],
      takeaway:
        "Circle plus steady forward motion gives a helix. Charged particles from the Sun spiral along the field of the Earth in this way.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    if (mode === "circle") {
      const C: V3 = [0, 2.1, 0];
      for (let i = 0; i < 28; i++) {
        const dot = kit.group([
          -3.3 + (i % 7) * 1.1,
          0.75 + Math.floor(i / 7) * 0.9,
          -0.5,
        ]);
        kit.mesh(
          new THREE.TorusGeometry(0.1, 0.018, 6, 20),
          kit.material("#93C5FD"),
          [0, 0, 0],
          dot,
        );
        kit.ion("", "#60A5FA", 0.035, dot);
      }
      kit.label("Field towards you", [-2.6, 4.05, 0], { tone: INK.magnetic });
      const racers = [INK.positive, INK.negative].map((color) => {
        const ball = kit.ion("+", color, 0.2);
        const track = kit.mesh(
          new THREE.TorusGeometry(1, 0.022, 6, 72),
          kit.material(color),
          C,
        );
        return {
          ball,
          track,
          speed: vector(kit, INK.velocity, 0.04),
          force: vector(kit, INK.force, 0.045),
        };
      });
      const finish = rod(kit, INK.gold, 0.02);
      finish([C[0], C[1], 0], [C[0], C[1] + 2, 0]);
      kit.label("Start", [0.45, 4.05, 0], { tone: INK.gold });
      let angle = 0;
      return ({ dt, v }) => {
        angle -= dt * v.b * 2.6;
        racers.forEach(({ ball, track, speed, force }, i) => {
          const pace = i ? 2.5 : v.v;
          const r = (pace / v.b) * 0.215;
          track.scale.set(r, r, 1);
          const a = angle + Math.PI / 2;
          const at: V3 = [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r, 0.1];
          ball.position.set(...at);
          const long = 0.3 + pace * 0.14;
          speed(at, [
            at[0] + Math.sin(a) * long,
            at[1] - Math.cos(a) * long,
            0.1,
          ]);
          const pull = Math.min(r * 0.8, 0.25 + pace * v.b * 0.13);
          force(at, [
            at[0] - Math.cos(a) * pull,
            at[1] - Math.sin(a) * pull,
            0.1,
          ]);
        });
      };
    }
    const Y = 2.1;
    for (const [y, z] of [
      [1.2, -1.2],
      [1.2, 1.2],
      [-1.25, -1.2],
      [-1.25, 1.2],
    ])
      vector(kit, "#93C5FD", 0.028)([-3.7, Y + y, z], [3.7, Y + y, z]);
    kit.label("Field B", [3.1, 3.65, 0], { tone: INK.magnetic });
    const paint = kit.material("#F87171", { roughness: 0.4 });
    const path = kit.mesh(new THREE.BufferGeometry(), paint, [0, Y, 0]);
    const ball = charge(kit, 0.22);
    const speed = vector(kit, INK.velocity, 0.05);
    const pitchBar = rod(kit, INK.gold, 0.05);
    const pitchTag = kit.group();
    const name = kit.label("", [0, 0, 0], { parent: pitchTag, tone: INK.gold });
    let drawn = "";
    let time = 0;
    return ({ dt, v }) => {
      const angle = (v.a * Math.PI) / 180;
      const r = (Math.sin(angle) / v.b) * 0.62;
      const omega = v.b * 3.6;
      const drift = Math.cos(angle) * 2.2;
      const flat = drift < 0.05;
      const start = flat ? 0 : -3.5;
      const total = flat ? (Math.PI * 2) / omega : 7 / drift;
      time += dt;
      if (time > total) time = flat ? time % total : 0;
      const spot = (t: number): V3 => [
        start + drift * t,
        Math.sin(omega * t) * r,
        Math.cos(omega * t) * r,
      ];
      const key = `${v.a.toFixed(0)}|${v.b.toFixed(2)}`;
      if (key !== drawn) {
        drawn = key;
        const turns = (omega * total) / (2 * Math.PI);
        const count = Math.min(420, Math.max(24, Math.round(turns * 26)));
        const points = Array.from(
          { length: count + 1 },
          (_, k) => new THREE.Vector3(...spot((total * k) / count)),
        );
        path.geometry.dispose();
        path.geometry = new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(points),
          count,
          0.028,
          6,
          false,
        );
      }
      const [x, y, z] = spot(time);
      ball.group.position.set(x, Y + y, z);
      const f = 0.9;
      speed(
        [x, Y + y, z],
        [
          x + Math.cos(angle) * f,
          Y + y + Math.cos(omega * time) * Math.sin(angle) * f,
          z - Math.sin(omega * time) * Math.sin(angle) * f,
        ],
      );
      const pitch = (drift * 2 * Math.PI) / omega;
      const show = !flat && v.a > 4;
      pitchBar(
        [-pitch / 2, 0.45, 0.6],
        [pitch / 2, 0.45, 0.6],
        show && pitch < 7,
      );
      pitchTag.position.set(0, 0.18, 0.7);
      name(
        show
          ? `pitch ${num(4e6 * Math.cos(angle) * period(v.b) * 100, 0)} cm`
          : flat
            ? "pitch 0"
            : "no turns",
      );
    };
  },
};

export default function CircleAndHelix() {
  return <Stage lab={lab} />;
}
