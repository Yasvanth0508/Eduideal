"use client";

import React from "react";
import * as THREE from "three";
import { clamp, INK, num, spread, Stage, type Lab } from "../../shared/lab";

const lab: Lab = {
  title: "Capacitance as the Width of a Vessel",
  badge: "C = Q / V",
  view: { position: [0.3, 3.2, 9], target: [0, 1.9, 0] },
  controls: [
    {
      id: "q",
      label: "Charge given to each",
      unit: "µC",
      min: 0,
      max: 12,
      step: 1,
      initial: 4,
      modes: ["vessel"],
    },
    {
      id: "c",
      label: "Capacitance of the right one",
      unit: "µF",
      min: 1,
      max: 4,
      step: 0.5,
      initial: 3,
      modes: ["vessel"],
    },
    {
      id: "r",
      label: "Radius of the sphere",
      unit: "cm",
      min: 5,
      max: 30,
      step: 1,
      initial: 10,
      modes: ["sphere"],
    },
  ],
  readouts: (v, mode) =>
    mode === "vessel"
      ? [
          ["Left, C = 1 µF", `V = ${num(v.q, 1)} V`],
          [`Right, C = ${num(v.c, 1)} µF`, `V = ${num(v.q / v.c, 1)} V`],
        ]
      : [
          ["Capacitance 4πε₀R", `${num(1.113 * v.r, 1)} pF`],
          ["Potential with 1 nC", `${num(900 / v.r, 0)} V`],
          ["Same rule for the Earth", "about 710 µF"],
        ],
  modes: [
    {
      id: "vessel",
      label: "Vessel picture",
      steps: [
        {
          title: "Charge is like water",
          text: "Pour the same charge into two conductors. The height of the water shows the potential.",
          set: { q: 4, c: 3 },
        },
        {
          title: "The wide one stays low",
          text: "A wide vessel needs much more water to rise by one step. A large capacitance needs much charge for one volt.",
          equation: "C = Q / V",
        },
        {
          title: "Pour in more",
          text: "Three times the charge gives three times the potential. The capacitance itself does not change.",
          set: { q: 12 },
        },
      ],
      legend: [
        ["#3B9BE0", "Charge Q (water)"],
        [INK.voltage, "Potential V (height)"],
        [INK.gold, "Capacitance C (floor area)"],
      ],
      takeaway:
        "Capacitance is the charge that raises the potential by one volt.",
    },
    {
      id: "sphere",
      label: "Charged sphere",
      steps: [
        {
          title: "A small sphere",
          text: "The same 20 charges sit on every sphere. On a small sphere they are crowded and the potential is high.",
          equation: "V = kQ / R",
          set: { r: 8 },
        },
        {
          title: "Let it grow",
          text: "On a large sphere the charges are far apart. The potential falls, so the capacitance is larger.",
          equation: "C = 4πε₀R",
          set: { r: 30 },
        },
        {
          title: "Even the Earth is small",
          text: "One farad needs a sphere of radius 9 × 10⁹ m, far bigger than the Sun. So we use µF, nF and pF.",
          set: { r: 18 },
        },
      ],
      legend: [
        [INK.positive, "Charge"],
        [INK.voltage, "Potential"],
      ],
      takeaway:
        "The capacitance of a sphere depends only on its radius and on the medium around it.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 3);
    if (mode === "sphere") {
      const skin = kit.mesh(
        new THREE.SphereGeometry(1, 34, 24),
        kit.material("#A9B7C6", { opacity: 0.5 }),
        [-1.1, 2.1, 0],
      );
      const dots = Array.from({ length: 20 }, (_, i) => {
        const up = 1 - (2 * (i + 0.5)) / 20;
        const turn = i * 2.39996;
        const flat = Math.sqrt(1 - up * up);
        return {
          ball: kit.ion("+", INK.positive, 0.12),
          way: new THREE.Vector3(
            Math.cos(turn) * flat,
            up,
            Math.sin(turn) * flat,
          ),
        };
      });
      const bar = kit.cylinder(0.26, 1, kit.material(INK.voltage), [3, 1, 0]);
      kit.cylinder(0.4, 0.06, kit.metal(INK.steel), [3, 0.45, 0]);
      const tag = kit.label("", [3, 4, 0], { tone: INK.voltage });
      const size = kit.label("", [-1.1, 0.3, 0.8]);
      return ({ t, v }) => {
        const r = v.r * 0.058;
        skin.scale.setScalar(r);
        dots.forEach(({ ball, way }, i) => {
          ball.position.set(-1.1 + way.x * r, 2.1 + way.y * r, way.z * r);
          ball.position.y += Math.sin(t * 2 + i) * 0.01;
        });
        const height = Math.min(3.1, (900 / v.r) * 0.02);
        bar.scale.y = height;
        bar.position.y = 0.48 + height / 2;
        tag(`V = ${num(900 / v.r, 0)} V`);
        size(`R = ${num(v.r, 0)} cm, C = ${num(1.113 * v.r, 1)} pF`);
      };
    }
    const make = (x: number, name: string) => {
      const group = kit.group([x, 0.35, 0]);
      const glass = kit.cylinder(
        1,
        3,
        kit.material(INK.glass, { opacity: 0.25 }),
        [0, 1.5, 0],
        group,
      );
      glass.renderOrder = 4;
      const floor = kit.cylinder(
        1,
        0.1,
        kit.material(INK.gold),
        [0, 0, 0],
        group,
      );
      const water = kit.cylinder(
        1,
        1,
        kit.material("#3B9BE0", { opacity: 0.55 }),
        [0, 0.5, 0],
        group,
      );
      const tag = kit.label("", [0, 0, 0], {
        parent: kit.group([0, 0, 0], group),
        tone: INK.voltage,
      });
      const balls = Array.from({ length: 24 }, () =>
        kit.ion("+", INK.positive, 0.11, group),
      );
      kit.label(name, [0, -0.28, 0.9], { parent: group, tone: INK.gold });
      return {
        group,
        parts: [glass, floor, water],
        water,
        tag,
        balls,
        high: group.children[3],
      };
    };
    const left = make(-2.2, "C = 1 µF");
    const right = make(1.7, "Wider: larger C");
    return ({ t, v }) => {
      const paint = (vessel: ReturnType<typeof make>, c: number) => {
        const r = 0.62 * Math.sqrt(c);
        vessel.parts.forEach((part) => {
          part.scale.x = r;
          part.scale.z = r;
        });
        const level = Math.max(0.02, (v.q / c) * 0.235);
        vessel.water.scale.y = level;
        vessel.water.position.y = 0.05 + level / 2;
        vessel.tag(`${num(v.q / c, 1)} V`);
        vessel.high.position.y = level + 0.35;
        const shown = Math.round(v.q * 2);
        vessel.balls.forEach((ball, i) => {
          ball.visible = i < shown;
          const angle = spread(i, 1) * Math.PI * 2;
          const reach = Math.sqrt(spread(i, 2)) * (r - 0.14);
          ball.position.set(
            Math.cos(angle) * reach,
            0.16 +
              clamp(spread(i, 0)) * Math.max(0, level - 0.22) +
              Math.sin(t * 1.6 + i) * 0.03,
            Math.sin(angle) * reach,
          );
        });
      };
      paint(left, 1);
      paint(right, v.c);
    };
  },
};

export default function ChargeVessels() {
  return <Stage lab={lab} />;
}
