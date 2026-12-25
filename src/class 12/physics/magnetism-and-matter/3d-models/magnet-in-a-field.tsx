"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import { barMagnet } from "../../shared/magnets";

const rad = (a: number) => (a * Math.PI) / 180;
const R = 2.25;
const lab: Lab = {
  title: "The Energy Track of a Magnet",
  badge: "τ = MB sinθ, U = −MB cosθ",
  view: { position: [2.6, 5.4, 8.2], target: [0, 1.5, 0] },
  controls: [
    {
      id: "a",
      label: "Angle θ between M and B",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 60,
    },
    {
      id: "b",
      label: "Magnetic field",
      unit: "×",
      min: 0.2,
      max: 1,
      step: 0.1,
      initial: 0.8,
    },
    {
      id: "free",
      label: "Hold or let go",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Free to turn" : "Held"),
    },
  ],
  readouts: (v) => [
    ["Torque MB sinθ", `${num(v.b * Math.sin(rad(v.a)), 2)} MB₀`],
    ["Energy −MB cosθ", `${num(-v.b * Math.cos(rad(v.a)), 2)} MB₀`],
    ["Equilibrium", v.a < 3 ? "stable" : v.a > 177 ? "unstable" : "none"],
  ],
  modes: [
    {
      id: "track",
      label: "Turn and release",
      steps: [
        {
          title: "Two equal forces",
          text: "The field pushes the north pole along B and the south pole against B. The forces cancel, but they turn the magnet.",
          equation: "F = mB on each pole",
          set: { a: 60, b: 0.8, free: 0 },
        },
        {
          title: "Torque",
          text: "Force times the distance between the two force lines gives the torque. It is largest when the magnet stands across the field.",
          equation: "τ = mB × 2l sinθ = MB sinθ",
          set: { a: 90 },
        },
        {
          title: "The energy track",
          text: "The height of the ring under the magnet shows its energy for each direction. The ball marks the present one.",
          equation: "U = −MB cosθ",
          set: { a: 120 },
        },
        {
          title: "On the hilltop",
          text: "At 180° the torque is zero, but the slightest touch sends the magnet round. This is unstable equilibrium.",
          set: { a: 180 },
        },
        {
          title: "Let go",
          text: "The magnet swings through the valley at θ = 0, the stable position.",
          set: { a: 150, free: 1 },
        },
      ],
      legend: [
        [INK.magnetic, "Field B"],
        [INK.force, "Force on a pole"],
        [INK.voltage, "Energy track"],
        [INK.gold, "Present energy"],
      ],
      takeaway:
        "A magnet always turns towards lower energy, into the direction of the field.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 7.4, 5.4);
    const magnet = barMagnet(kit, [0, 2.35, 0], [2.3, 0.42, 0.5]);
    kit.cylinder(0.05, 2.2, kit.material("#94A3B8"), [0, 1.1, 0]);
    for (const z of [-2.7, -0.95, 0.95, 2.7])
      vector(kit, "#93C5FD", 0.028)([-3.6, 2.35, z], [3.6, 2.35, z]);
    kit.label("Field B", [3.3, 2.75, -0.95], { tone: INK.magnetic });
    const paint = kit.material(INK.voltage, { roughness: 0.4 });
    const track = kit.mesh(new THREE.BufferGeometry(), paint);
    const ball = kit.ion("", INK.gold, 0.2);
    const forces = [vector(kit, INK.force, 0.06), vector(kit, INK.force, 0.06)];
    const height = (angle: number, b: number) =>
      0.95 - Math.cos(angle) * 0.72 * b;
    const spot = (angle: number, b: number): V3 => [
      Math.cos(angle) * R,
      height(angle, b),
      -Math.sin(angle) * R,
    ];
    const posts = Array.from({ length: 12 }, () =>
      kit.cylinder(0.02, 1, kit.material("#C4B5FD"), [0, 0, 0]),
    );
    kit.label("Stable", [2.7, 0.25, 0.3], { tone: "#16A34A" });
    kit.label("Unstable", [-2.75, 2, 0.4], { tone: INK.current });
    let drawn = "";
    let angle = 60;
    let speed = 0;
    let was = false;
    return ({ dt, v }) => {
      const free = v.free > 0.5;
      if (free && !was) {
        angle = v.a;
        speed = 0;
      }
      was = free;
      if (free) {
        for (let k = 0; k < 4; k++) {
          speed -= 380 * v.b * Math.sin(rad(angle)) * (dt / 4);
          speed *= 1 - 0.14 * (dt / 4);
          angle += speed * (dt / 4);
        }
      } else angle = v.a;
      const a = rad(angle);
      magnet.rotation.y = a;
      const key = v.b.toFixed(2);
      if (key !== drawn) {
        drawn = key;
        track.geometry.dispose();
        track.geometry = new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(
            Array.from(
              { length: 40 },
              (_, k) => new THREE.Vector3(...spot((k * Math.PI) / 20, v.b)),
            ),
            true,
          ),
          110,
          0.06,
          7,
          true,
        );
        posts.forEach((post, k) => {
          const [x, y, z] = spot((k * Math.PI) / 6, v.b);
          post.position.set(x, y / 2, z);
          post.scale.y = y;
        });
      }
      const [x, y, z] = spot(a, v.b);
      ball.position.set(x, y + 0.24, z);
      const f = 0.35 + v.b * 0.95;
      for (const [k, side] of [
        [0, 1],
        [1, -1],
      ] as const) {
        const px = Math.cos(a) * 0.95 * side;
        const pz = -Math.sin(a) * 0.95 * side;
        forces[k]([px, 2.72, pz], [px + side * f, 2.72, pz]);
      }
    };
  },
};

export default function MagnetInAField() {
  return <Stage lab={lab} />;
}
