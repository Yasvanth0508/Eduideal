"use client";

import React from "react";
import * as THREE from "three";
import { alpha, ATOM, shine } from "../../shared/atom";
import {
  clamp,
  INK,
  mixColor,
  num,
  plot,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";

const rad = Math.PI / 180;
/** Counted particles at one angle, as Rutherford calculated them. */
const count = (degrees: number) => 20 / Math.sin((degrees * rad) / 2) ** 4;
const power = (degrees: number) => Math.log10(count(degrees));
const ANGLES = Array.from({ length: 17 }, (_, i) => 10 + i * 10);
const FAR = 2.5;
const paint = (degrees: number) => {
  const heat = clamp((power(degrees) - 1.2) / 4.4);
  return heat > 0.5
    ? mixColor("#FF9A3D", "#FFE98A", (heat - 0.5) * 2)
    : mixColor("#6C72FF", "#FF9A3D", heat * 2);
};
const lab: Lab = {
  title: "Counting the Flashes",
  badge: "Number against angle",
  night: "space",
  view: { position: [0.6, 5.2, 8.4], target: [0.1, 1.45, 0.4] },
  controls: [
    {
      id: "a",
      label: "Scattering angle",
      unit: "°",
      min: 10,
      max: 170,
      step: 10,
      initial: 20,
    },
    {
      id: "s",
      label: "Height of the towers",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "powers of ten" : "true numbers"),
      modes: ["towers"],
    },
  ],
  readouts: (v) => [
    ["Angle", `${num(v.a, 0)}°`],
    ["Particles counted", Math.round(count(v.a)).toLocaleString("en-IN")],
    ["As a power of ten", `10^(${num(power(v.a), 1)})`],
  ],
  modes: [
    {
      id: "towers",
      label: "Towers",
      steps: [
        {
          title: "One tower for each angle",
          text: "Around the foil stand 17 counters. Each tower shows how many α-particles arrived at its angle.",
          set: { a: 20, s: 1 },
        },
        {
          title: "The true heights",
          text: "With true numbers you see only the first tower. All others are far too low. The number falls extremely fast.",
          set: { a: 10, s: 0 },
        },
        {
          title: "Use powers of ten",
          text: "Now every step upwards means ten times more particles. So we can see large and small numbers together.",
          set: { a: 60, s: 1 },
        },
        {
          title: "Large angles",
          text: "Beyond 120° the towers are almost equal. Only about 20 to 40 particles arrive, but never zero.",
          set: { a: 150, s: 1 },
        },
      ],
      legend: [
        ["#FFE98A", "Very many particles"],
        ["#FF9A3D", "Fewer"],
        ["#6C72FF", "Very few"],
      ],
      takeaway:
        "Very many particles at small angles, very few at large angles. The numbers differ by a factor of ten thousand.",
    },
    {
      id: "graph",
      label: "Graph",
      view: { position: [0.3, 3, 9.6], target: [0, 2.1, 0] },
      steps: [
        {
          title: "The same numbers as a graph",
          text: "The line is Rutherford's calculation for an atom with a tiny nucleus. The dots are measured numbers.",
          set: { a: 20 },
        },
        {
          title: "Theory and experiment agree",
          text: "The dots lie on the line. This is the proof that the nucleus exists.",
          set: { a: 90 },
        },
      ],
      legend: [
        [INK.current, "Calculated for a tiny nucleus"],
        [ATOM.gold, "Measured points"],
        [INK.velocity, "Your angle"],
      ],
      takeaway:
        "The curve is very steep at small angles and nearly flat at large angles.",
    },
  ],
  build(kit, mode) {
    if (mode === "graph") {
      const board = plot(
        kit,
        [-3.1, 0.6, 0],
        6.2,
        3.2,
        ["Scattering angle θ (°)", "Number of particles"],
        [0, 180],
        [0, 7],
      );
      for (let p = 1; p <= 7; p++) {
        const [, y] = board.place(0, p);
        const line = kit.box(
          [6.2, 0.012, 0.01],
          shine("#C9D5E4"),
          [3.1, y, -0.1],
          board.group,
        );
        line.userData.lift = 0.2;
        kit.label(`10${"¹²³⁴⁵⁶⁷"[p - 1]}`, [-0.42, y, 0.1], {
          parent: board.group,
        });
      }
      for (const x of [60, 120, 180])
        kit.label(`${x}°`, [board.place(x, 0)[0], -0.05, 0.15], {
          parent: board.group,
        });
      board.curve(INK.current, 0.05, 90)(power, 0, 178, 9);
      for (let a = 15; a <= 165; a += 10) {
        const dot = board.dot(ATOM.gold, 0.075);
        dot(a, power(a) + 0.11 * Math.sin(a * 1.7));
      }
      const here = board.dot(INK.velocity, 0.15);
      const holder = kit.group([0, 0, 0], board.group);
      const word = kit.label("", [0, 0, 0], {
        parent: holder,
        tone: INK.velocity,
      });
      return ({ v }) => {
        const y = power(v.a);
        here(v.a, y);
        const [x, h] = board.place(v.a, y);
        holder.position.set(Math.min(5, x + 0.75), h + 0.42, 0.2);
        word(
          `${num(v.a, 0)}°: ${Math.round(count(v.a)).toLocaleString("en-IN")}`,
        );
      };
    }
    // The beam comes from the left. The towers stand in front in a half circle.
    const spot = (degrees: number, far = FAR): V3 => [
      Math.cos(degrees * rad) * far,
      0,
      Math.sin(degrees * rad) * far - 0.6,
    ];
    kit.box([0.05, 0.8, 0.7], kit.metal("#FFCB4D"), [0, 0.75, -0.6]);
    kit.cylinder(0.04, 0.36, kit.metal("#CBD5E1"), [0, 0.18, -0.6]);
    kit.label("Gold foil", [0, 1.5, -0.6], { tone: ATOM.gold });
    const towers = ANGLES.map((degrees) => {
      const [x, , z] = spot(degrees);
      kit.cylinder(0.215, 0.07, kit.metal("#64748B"), [x, 0.03, z]);
      const color = paint(degrees);
      const body = kit.cylinder(
        0.165,
        1,
        kit.material(`#${color.getHexString()}`),
        [x, 0.5, z],
      );
      const top = kit.halo(`#${color.getHexString()}`, 0.7, [x, 1, z]);
      top.material.opacity = 0.7;
      return { degrees, x, z, body, top };
    });
    for (const a of [10, 90, 170]) {
      const [x, , z] = spot(a, FAR + 0.62);
      kit.label(`${a}°`, [x, 0.08, z]);
    }
    const holder = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: holder, tone: ATOM.gold });
    const circle = kit.mesh(
      new THREE.TorusGeometry(0.29, 0.03, 8, 30),
      shine("#FFFFFF"),
    );
    circle.rotation.x = Math.PI / 2;
    const flying = Array.from({ length: 14 }, (_, i) => ({
      item: alpha(kit, 0.075),
      // Nearly all of them go to the first towers.
      to: i === 6 ? 100 : i === 11 ? 50 : 10 + (i % 3) * 5,
      delay: i / 14,
    }));
    const size = ANGLES.map((a) => power(a) * 0.62);
    let mixed = 1;
    return ({ t, dt, v }) => {
      mixed += ((v.s > 0.5 ? 1 : 0) - mixed) * Math.min(1, dt * 4);
      towers.forEach(({ degrees, x, z, body, top }, i) => {
        const plain = 3.45 * (count(degrees) / count(10));
        const h = Math.max(0.02, size[i] * mixed + plain * (1 - mixed));
        body.scale.y = h;
        body.position.y = 0.06 + h / 2;
        top.position.set(x, 0.1 + h, z);
        const chosen = Math.abs(degrees - v.a) < 5;
        top.scale.setScalar(chosen ? 1.15 + 0.12 * Math.sin(t * 6) : 0.6);
        if (chosen) {
          holder.position.set(x, h + 0.62, z);
          circle.position.set(x, 0.08, z);
          word(
            `${degrees}°: ${Math.round(count(degrees)).toLocaleString("en-IN")}`,
          );
        }
      });
      flying.forEach(({ item, to, delay }) => {
        const share = wrap(t * 0.42 + delay);
        if (share < 0.5) item.position.set(-4 + share * 8, 0.8, -0.6);
        else {
          const [x, , z] = spot(to, (share - 0.5) * 2 * FAR);
          item.position.set(x, 0.8, z);
        }
      });
    };
  },
};

export default function AngleCounter() {
  return <Stage lab={lab} />;
}
