"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  noise,
  num,
  spread,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { lamp, photons } from "../../shared/photons";
import { string } from "../../shared/waves";

const power = (v: Record<string, number>) => (v.u / 100) * (1 - v.g);
const lab: Lab = {
  title: "Hertz and the Stronger Spark",
  badge: "Discovered in 1887",
  night: "neon",
  view: { position: [0.9, 3.4, 9.2], target: [0, 1.9, 0] },
  controls: [
    {
      id: "u",
      label: "Ultraviolet light of the arc lamp",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
    },
    {
      id: "g",
      label: "Glass plate in front of the lamp",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "in the way" : "removed"),
    },
  ],
  readouts: (v) => [
    ["Ultraviolet light on the metal", `${num(power(v) * 100, 0)} %`],
    [
      "Spark of the detector loop",
      power(v) > 0.5 ? "strong" : power(v) > 0.1 ? "stronger" : "weak",
    ],
  ],
  modes: [
    {
      id: "spark",
      label: "The experiment",
      steps: [
        {
          title: "Waves from a spark",
          text: "At the left a high voltage makes sparks between two balls. The sparks send out electromagnetic waves. The loop at the right catches them, and a tiny spark jumps across its gap.",
          set: { u: 0, g: 0 },
        },
        {
          title: "Switch on the arc lamp",
          text: "Ultraviolet light falls on the metal at the gap. The spark becomes much stronger. Hertz noticed this by chance.",
          equation: "ultraviolet light → stronger spark",
          set: { u: 100, g: 0 },
        },
        {
          title: "Put glass in the way",
          text: "Ordinary glass lets visible light pass, but it stops ultraviolet light. The spark is weak again. So the ultraviolet light is the cause.",
          set: { u: 100, g: 1 },
        },
        {
          title: "What we know today",
          text: "The light frees electrons from the metal. These charged particles help the spark to jump. The electron itself was discovered only in 1897.",
          equation: "light + metal → free electrons",
          set: { u: 100, g: 0 },
          view: { position: [2.4, 2.9, 6.2], target: [1.7, 1.9, 0] },
        },
      ],
      legend: [
        ["#D0A6FF", "Ultraviolet light"],
        ["#7FD4FF", "Electromagnetic waves and sparks"],
        [INK.electron, "Electrons, known only later"],
      ],
      takeaway:
        "Hertz discovered the photoelectric effect in 1887: light helps charged particles to leave a metal.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 3);
    const Y = 1.9;
    // Transmitter
    const LEFT = -2.7;
    kit.box([1.5, 0.5, 0.9], kit.material("#43356E"), [LEFT, 0.28, 0]);
    for (const side of [-1, 1]) {
      kit.cylinder(0.05, 1.35, kit.metal("#94A3B8"), [
        LEFT + side * 0.55,
        1.15,
        0,
      ]);
      const arm = kit.cylinder(0.045, 0.4, kit.metal("#94A3B8"), [
        LEFT + side * 0.42,
        Y,
        0,
      ]);
      arm.rotation.z = Math.PI / 2;
      const ball = kit.ion("", "#D8A24A", 0.2);
      ball.position.set(LEFT + side * 0.34, Y, 0);
    }
    kit.label("Spark sender", [LEFT, 2.65, 0]);
    // Detector loop with a gap at the left side
    const RIGHT = 2.35;
    const loop = kit.mesh(
      new THREE.TorusGeometry(0.85, 0.055, 10, 60, Math.PI * 2 - 0.44),
      kit.metal(INK.copper),
      [RIGHT, Y, 0],
    );
    loop.rotation.z = Math.PI + 0.22;
    const gap: V3[] = [-1, 1].map((side) => [
      RIGHT + Math.cos(Math.PI + side * 0.21) * 0.85,
      Y - Math.sin(Math.PI + side * 0.21) * 0.85 * 1,
      0,
    ]);
    gap.forEach((place) => {
      kit.ion("", "#E5A56B", 0.095).position.set(...place);
    });
    kit.cylinder(0.05, 1, kit.material("#7A6BB0"), [RIGHT, 0.5, 0]);
    kit.label("Detector loop", [RIGHT + 0.15, 3.05, 0]);
    // Lamp
    const from: V3 = [-0.35, 3.75, 0.9];
    const middle: V3 = [RIGHT - 0.85, Y, 0];
    const shine = lamp(kit, from, middle, { spot: 0.42 });
    kit.label("Arc lamp", [-1.25, 3.85, 0.9]);
    const rays = photons(kit, 6, { size: 0.5 });
    const glass = kit.box(
      [0.06, 1.1, 1.1],
      kit.material("#A7D8FF", { opacity: 0.45 }),
      [0.62, 2.78, 0.42],
    );
    glass.rotation.z = 0.85;
    const word = kit.group([0.55, 2.1, 0.6]);
    kit.label("Glass", [0, 0, 0], { parent: word });
    // Sparks
    const jag = (a: V3, b: V3, seed: number, wild: number) =>
      Array.from({ length: 9 }, (_, i): V3 => {
        const u = i / 8;
        const off = Math.sin(Math.PI * u) * wild;
        return [
          a[0] + (b[0] - a[0]) * u + (noise(i, seed) - 0.5) * off,
          a[1] + (b[1] - a[1]) * u + (noise(i, seed + 5) - 0.5) * off,
          a[2] + (noise(i, seed + 9) - 0.5) * off,
        ];
      });
    const flash = (radius: number, tone: string) => {
      const line = string(kit, tone, radius);
      line.mesh.material = new THREE.MeshBasicMaterial({ color: tone });
      line.mesh.userData.lift = 0.5;
      return line;
    };
    const sender = [flash(0.022, "#DDF1FF"), flash(0.014, "#7FD4FF")];
    const weak = flash(0.008, "#7FD4FF");
    const strong = [
      flash(0.026, "#F2ECFF"),
      flash(0.016, "#C6B5FF"),
      flash(0.016, "#7FD4FF"),
    ];
    const shineA = kit.halo("#7FD4FF", 1, [LEFT, Y, 0]);
    const shineB = kit.halo("#B9A6FF", 1, middle);
    // Waves as growing rings
    const rings = Array.from({ length: 5 }, () => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(1, 0.012, 6, 40, Math.PI * 0.5),
        new THREE.MeshBasicMaterial({ color: "#4C8DC8", transparent: true }),
        [LEFT, Y, 0],
      );
      ring.rotation.z = -Math.PI / 4;
      return ring;
    });
    const free = kit.electrons(6);
    return ({ t, v, step }) => {
      const on = v.u / 100;
      const reach = power(v);
      const seed = Math.floor(t * 16);
      shine(9.5, on);
      rays.look(9.5);
      for (let i = 0; i < 6; i++) {
        const u = wrap(t * 0.5 + i / 6);
        rays.fly(
          i,
          from,
          middle,
          u,
          (i + 0.5) / 6 <= on && (v.g < 0.5 || u < 0.36),
        );
      }
      glass.visible = word.visible = v.g > 0.5;
      sender.forEach((line, i) =>
        line.draw(
          jag([LEFT - 0.16, Y, 0], [LEFT + 0.16, Y, 0], seed + i * 31, 0.3),
        ),
      );
      shineA.scale.setScalar(0.7 + noise(seed) * 0.4);
      rings.forEach((ring, i) => {
        const u = wrap(t * 0.4 + i / 5);
        ring.scale.setScalar(0.4 + u * 3.6);
        (ring.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - u);
      });
      const [a, b] = gap;
      weak.draw(jag(a, b, seed + 7, 0.06), reach < 0.12 && seed % 3 !== 0);
      strong.forEach((line, i) =>
        line.draw(
          jag(a, b, seed + 40 + i * 17, 0.12 + reach * 0.34),
          reach >= 0.12 && i / 3 < reach,
        ),
      );
      shineB.scale.setScalar(0.22 + reach * (0.85 + noise(seed, 3) * 0.4));
      free.forEach((ball, i) => {
        const s = wrap(t * 0.7 + i * 0.618);
        ball.visible = step === 3 && (i + 0.5) / 6 <= reach;
        const side = i % 2 ? 0 : 1;
        ball.position.set(
          gap[side][0] - s * 0.7,
          gap[side][1] + (spread(i, 0) - 0.5) * s,
          s * 0.5,
        );
        ball.scale.setScalar(0.6 * Math.max(0.02, 1 - s));
      });
    };
  },
};

export default function HertzSpark() {
  return <Stage lab={lab} />;
}
