"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  mixColor,
  noise,
  num,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { string } from "../../shared/waves";

/** Share of the germs that survive; a dose of 1 leaves about one in ten. */
const alive = (v: Record<string, number>) => 10 ** ((-(v.p / 100) * 3) / v.f);
const lab: Lab = {
  title: "Light That Kills Germs",
  badge: "Ultraviolet rays",
  view: { position: [0.6, 3.2, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "p",
      label: "Power of the UV lamp",
      unit: "%",
      min: 0,
      max: 100,
      step: 10,
      initial: 100,
    },
    {
      id: "f",
      label: "Speed of the water",
      min: 0.5,
      max: 3,
      step: 0.25,
      initial: 1,
      display: (value) => `${num(value, 2)} ×`,
    },
  ],
  readouts: (v) => [
    ["UV dose of the water", `${num((v.p / 100 / v.f) * 100, 0)} %`],
    [
      "Germs that survive (example)",
      `${num(alive(v) * 100, alive(v) < 0.05 ? 2 : 0)} %`,
    ],
    ["Wavelength of the lamp", "about 254 nm"],
  ],
  modes: [
    {
      id: "water",
      label: "Water purifier",
      steps: [
        {
          title: "Water with germs",
          text: "The water looks clean, but it carries bacteria. The lamp in the middle is still off, and all of them pass alive.",
          set: { p: 0, f: 1 },
        },
        {
          title: "Switch the lamp on",
          text: "Ultraviolet rays carry much energy. They damage the inside of the germs, so they cannot multiply any more.",
          equation: "short λ → harmful to germs",
          set: { p: 100, f: 1 },
        },
        {
          title: "Too fast",
          text: "When the water rushes through, each germ gets too little light. Some survive.",
          set: { p: 100, f: 3 },
        },
        {
          title: "Slow is safe",
          text: "Slow water gets a large dose. No chemicals are needed.",
          set: { p: 100, f: 0.5 },
        },
      ],
      legend: [
        ["#16A34A", "Living germ"],
        ["#94A3B8", "Dead germ"],
        ["#8B5CF6", "Ultraviolet rays"],
      ],
      takeaway:
        "UV lamps clean water, air and surgical instruments. Never look into them: UV also harms the eyes and the skin.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 2.8);
    const Y = 2.15;
    const pipe = kit.cylinder(
      1.12,
      6.4,
      kit.material("#BAE6FD", { opacity: 0.26 }),
      [0, Y, 0],
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.userData.lift = 1.4;
    for (const x of [-3.2, 3.2]) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(1.14, 0.09, 10, 48),
        kit.metal("#94A3B8"),
        [x, Y, 0],
      );
      ring.rotation.y = Math.PI / 2;
    }
    for (const x of [-2.4, 2.4])
      kit.box([0.35, 1.1, 0.9], kit.material("#64748B"), [x, 0.55, 0]);
    const paint = new THREE.MeshBasicMaterial({ color: "#475569" });
    const lamp = kit.mesh(
      new THREE.CylinderGeometry(0.17, 0.17, 4.2, 24),
      paint,
      [0, Y, 0],
    );
    lamp.rotation.z = Math.PI / 2;
    for (const x of [-2.2, 2.2])
      kit.cylinder(0.2, 0.25, kit.metal("#94A3B8"), [x, Y, 0]).rotation.z =
        Math.PI / 2;
    kit.label("UV lamp", [0, 3.65, 0], { tone: "#8B5CF6" });
    kit.label("Water in", [-3.55, 3.7, 0]);
    const out = kit.label("", [3.35, 3.7, 0]);
    const rays = Array.from({ length: 14 }, (_, i) => ({
      x: -1.85 + (i % 7) * 0.62,
      up: i < 7 ? 1 : -1,
      z: i % 2 ? 0.25 : -0.1,
      line: string(kit, "#8B5CF6", 0.024),
    }));
    const germs = Array.from({ length: 24 }, (_, i) => {
      const group = kit.group();
      const skin = kit.material("#16A34A");
      const body = kit.mesh(
        new THREE.SphereGeometry(0.13, 16, 12),
        skin,
        [0, 0, 0],
        group,
      );
      body.scale.set(1.7, 0.95, 0.95);
      const tail = string(kit, "#16A34A", 0.016);
      const angle = noise(i, 5) * Math.PI * 2;
      return {
        group,
        skin,
        tail,
        start: i / 24,
        angle,
        r: 0.42 + noise(i, 8) * 0.48,
        luck: noise(i, 13),
        seed: 0,
        dead: 0,
      };
    });
    const bubbles = Array.from({ length: 9 }, (_, i) => ({
      at: i / 9,
      y: (noise(i, 21) - 0.5) * 1.6,
      ball: kit.ion("", "#E0F2FE", 0.05),
    }));
    let phase = 0;
    return ({ dt, t, v }) => {
      phase += dt * v.f * 0.075;
      const power = v.p / 100;
      paint.color.copy(mixColor("#475569", "#C4B5FD", power));
      rays.forEach(({ x, up, z, line }, i) => {
        line.draw(
          Array.from({ length: 31 }, (_, k): V3 => {
            const r = 0.2 + (k / 30) * 0.85;
            return [x + Math.sin(r * 24 - t * 10 + i) * 0.05, Y + up * r, z];
          }),
          power > 0.05,
        );
        line.material.opacity = power;
        line.material.transparent = true;
      });
      const survive = alive(v);
      germs.forEach((germ, i) => {
        const u = phase + germ.start;
        const round = Math.floor(u);
        if (round !== germ.seed) {
          germ.seed = round;
          germ.dead = 0;
        }
        const p = wrap(u);
        const x = -3.3 + p * 6.6;
        // The dose grows along the lamp; every germ has its own limit.
        const dose = clamp((x + 2.1) / 4.2);
        const luck = wrap(germ.luck + round * 0.37);
        const dies = power > 0.02 && luck > survive ** dose;
        germ.dead += ((dies ? 1 : 0) - germ.dead) * Math.min(1, dt * 4);
        const wobble = (1 - germ.dead) * Math.sin(t * 6 + i) * 0.05;
        const y = Y + Math.sin(germ.angle) * germ.r + wobble - germ.dead * 0.1;
        const z = Math.cos(germ.angle) * germ.r;
        germ.group.position.set(x, y, z);
        germ.group.rotation.z =
          (1 - germ.dead) * Math.sin(t * 3 + i * 2) * 0.35 + germ.dead * 1.3;
        germ.group.scale.setScalar(
          Math.max(0.01, Math.min(1, p * 14, (1 - p) * 14)),
        );
        germ.skin.color.copy(mixColor("#16A34A", "#94A3B8", germ.dead));
        germ.tail.draw(
          Array.from({ length: 13 }, (_, k): V3 => [
            x - 0.22 - k * 0.028,
            y + Math.sin(k * 0.9 - t * 14) * 0.045 * (1 - germ.dead),
            z,
          ]),
          germ.dead < 0.6 && p > 0.05 && p < 0.95,
        );
      });
      bubbles.forEach(({ at, y, ball }) => {
        const u = wrap(phase * 1.15 + at);
        ball.position.set(-3.2 + u * 6.4, Y + y, 0.45);
      });
      out(
        power < 0.02
          ? "Out: all alive"
          : survive < 0.0005
            ? "Out: nearly none alive"
            : `Out: ${num(survive * 100, survive < 0.05 ? 1 : 0)} % alive`,
      );
    };
  },
};

export default function UvPurifier() {
  return <Stage lab={lab} />;
}
