"use client";

import React from "react";
import * as THREE from "three";
import { noise, num, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import { balance, comet, NUC } from "../../shared/nuclei";

const THINGS = [
  { name: "Electron", mass: 0.00055, color: NUC.electron, size: 0.09 },
  { name: "Proton", mass: 1.00727, color: NUC.proton, size: 0.3 },
  { name: "Neutron", mass: 1.00866, color: NUC.neutron, size: 0.3 },
];
const average = (p: number) => (p * 34.98 + (100 - p) * 36.98) / 100;

const lab: Lab = {
  title: "How to Weigh an Atom",
  badge: "1 u = 1/12 of carbon-12",
  night: true,
  view: { position: [0.7, 3.4, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "k",
      label: "On the right pan",
      min: 0,
      max: 2,
      step: 1,
      initial: 1,
      modes: ["unit"],
      display: (value) => THINGS[Math.round(value)].name,
    },
    {
      id: "p",
      label: "Share of chlorine-35",
      unit: "%",
      min: 0,
      max: 100,
      step: 0.2,
      initial: 75.4,
      modes: ["spectrometer"],
    },
  ],
  readouts: (v, mode) =>
    mode === "unit"
      ? [
          ["1 u", "1.6605 × 10⁻²⁷ kg"],
          [
            `Mass of the ${THINGS[Math.round(v.k)].name.toLowerCase()}`,
            `${THINGS[Math.round(v.k)].mass.toFixed(5)} u`,
          ],
        ]
      : [
          ["Chlorine-35", `34.98 u, ${num(v.p, 1)} %`],
          ["Chlorine-37", `36.98 u, ${num(100 - v.p, 1)} %`],
          ["Average atomic mass", `${average(v.p).toFixed(2)} u`],
        ],
  modes: [
    {
      id: "unit",
      label: "The unit u",
      steps: [
        {
          title: "Cut carbon into 12",
          text: "One atom of carbon-12 is divided into 12 equal parts. The mass of one part is the atomic mass unit u.",
          equation: "1 u = m(¹²C) / 12",
          set: { k: 1 },
        },
        {
          title: "Neutron",
          text: "A neutron is almost equal to 1 u. It is a tiny bit heavier than the proton.",
          equation: "m_n = 1.00866 u",
          set: { k: 2 },
        },
        {
          title: "Electron",
          text: "An electron has nearly no mass. You need more than 1800 of them for one proton.",
          equation: "m_e = 0.00055 u",
          set: { k: 0 },
        },
      ],
      legend: [
        ["#8FD8C2", "Parts of the carbon atom"],
        [NUC.proton, "Proton"],
        [NUC.neutron, "Neutron"],
      ],
      takeaway: "1 u = 1.660539 × 10⁻²⁷ kg.",
    },
    {
      id: "spectrometer",
      label: "Mass spectrometer",
      steps: [
        {
          title: "Sort the ions",
          text: "Chlorine ions fly into a magnetic field, which bends their path into a circle. Heavy ions make a larger circle. So the isotopes land at different places.",
          set: { p: 75.4 },
        },
        {
          title: "Count them",
          text: "Natural chlorine has 75.4 % light atoms and 24.6 % heavy atoms. The average mass is therefore not a whole number.",
          equation: "M = (75.4 × 34.98 + 24.6 × 36.98) / 100 = 35.47 u",
          set: { p: 75.4 },
        },
        {
          title: "Change the mixture",
          text: "With equal parts the average would lie exactly in the middle.",
          equation: "M = 35.98 u",
          set: { p: 50 },
        },
      ],
      legend: [
        ["#5BE38B", "Chlorine-35"],
        ["#FFB347", "Chlorine-37"],
        ["#4C9DFF", "Magnetic field"],
      ],
      takeaway:
        "The atomic mass of an element is the weighted average of its isotopes. The difference of the circles is drawn larger than it is.",
    },
  ],
  build(kit, mode) {
    if (mode === "spectrometer") {
      const O: V3 = [-1.55, 2.75, 0];
      const pole = kit.cylinder(
        2.35,
        0.16,
        kit.material("#2C5DB5", { opacity: 0.35 }),
        [0.35, 2.2, -0.42],
      );
      pole.rotation.x = Math.PI / 2;
      pole.userData.lift = -2;
      const rim = kit.mesh(
        new THREE.TorusGeometry(2.35, 0.03, 6, 72),
        new THREE.MeshBasicMaterial({ color: "#4C9DFF" }),
        [0.35, 2.2, -0.32],
      );
      rim.userData.lift = -1.5;
      for (let i = 0; i < 21; i++) {
        const x = 0.35 + ((i % 5) - 2) * 0.82;
        const y = 2.2 + (Math.floor(i / 5) - 2) * 0.82;
        if (Math.hypot(x - 0.35, y - 2.2) < 2.1)
          kit.text("×", 0.32, "#6FA8F5", [x, y, -0.3]).plane.userData.lift = -1;
      }
      kit.label("Magnetic field", [2.1, 4.2, 0], { tone: "#4C9DFF" });
      const gun = kit.cylinder(0.3, 1.1, kit.metal("#7C8FB0"), [-3.6, 3.95, 0]);
      gun.rotation.z = Math.PI / 2;
      const tip = kit.cylinder(
        0.12,
        0.3,
        kit.metal(NUC.energy),
        [-2.95, 3.95, 0],
      );
      tip.rotation.z = Math.PI / 2;
      kit.label("Chlorine ions", [-3.4, 4.5, 0]);
      const kinds = [
        { r: 1.35, color: "#5BE38B", name: "³⁵Cl" },
        { r: 1.68, color: "#FFB347", name: "³⁷Cl" },
      ];
      const start: V3 = [-2.8, 3.95, 0];
      const enter: V3 = [0, 3.95, 0];
      const route =
        (r: number) =>
        (u: number): V3 => {
          const line = enter[0] - start[0];
          const total = line + Math.PI * r + 1.15;
          let s = u * total;
          if (s < line) return [start[0] + s, start[1], 0];
          s -= line;
          if (s < Math.PI * r) {
            const a = s / r;
            return [Math.sin(a) * r, start[1] - r + Math.cos(a) * r, 0];
          }
          return [-(s - Math.PI * r), start[1] - 2 * r, 0];
        };
      kinds.forEach(({ r, color, name }) => {
        const path = route(r);
        const curve = kit.path(
          Array.from({ length: 34 }, (_, i) => path(i / 33)),
        );
        const line = kit.mesh(
          new THREE.TubeGeometry(curve, 70, 0.012, 5),
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.45,
          }),
        );
        line.userData.lift = -0.4;
        kit.box([0.1, 0.32, 0.6], kit.metal("#A9B8CF"), [
          -1.2,
          start[1] - 2 * r,
          0,
        ]);
        kit.label(name, [-1.75, start[1] - 2 * r + 0.02, 0], { tone: color });
      });
      const ions = Array.from({ length: 10 }, (_, i) => ({
        lot: 100 * noise(i, 5),
        light: comet(kit, kinds[0].color, { ball: 0.1, tail: 5 }),
        heavy: comet(kit, kinds[1].color, { ball: 0.1, tail: 5 }),
      }));
      const bars = kinds.map(({ color }, i) => {
        const bar = kit.box([0.42, 1, 0.42], kit.material(color), [
          -3.6 + i * 0.75,
          0.5,
          0.2,
        ]);
        return bar;
      });
      const tags = kinds.map(({ color }, i) =>
        kit.label("", [-3.6 + i * 0.75, 0.25, 0.6], { tone: color }),
      );
      const mean = kit.label("", [-3.2, 2.95, 0.2], { tone: NUC.energy });
      return ({ t, v }) => {
        ions.forEach(({ lot, light, heavy }, i) => {
          const run = t * 0.17 + i / 10;
          const u = wrap(run);
          // Every tenth place of the mixture is one ion of the row.
          const share = (lot + Math.floor(run) * 38.2) % 100;
          const isLight = share < v.p;
          light(route(kinds[0].r), u, isLight);
          heavy(route(kinds[1].r), u, !isLight);
        });
        [v.p, 100 - v.p].forEach((value, i) => {
          const high = Math.max(0.02, value * 0.021);
          bars[i].scale.y = high;
          bars[i].position.y = 0.45 + high / 2;
          tags[i](`${num(value, 0)} %`);
        });
        mean(`average ${average(v.p).toFixed(2)} u`);
      };
    }

    const scale = balance(kit, [0.4, 0, 0], 1.75, 2.75);
    const jade = kit.material("#8FD8C2", { roughness: 0.3, clearcoat: 1 });
    const slices = Array.from({ length: 12 }, (_, i) => {
      // One twelfth of a ball, like a piece of an orange.
      const wedge = kit.mesh(
        new THREE.SphereGeometry(0.72, 5, 14, (i * Math.PI) / 6, Math.PI / 6),
        i % 2 ? jade : kit.material("#6CC4AC", { clearcoat: 1 }),
      );
      const a = ((i + 0.5) * Math.PI) / 6;
      return { wedge, way: [-Math.cos(a), 0, Math.sin(a)] as V3 };
    });
    kit.label("¹²C, cut into 12 parts", [-3.05, 3.6, 0], { tone: "#8FD8C2" });
    const piece = kit.group([0, -0.92, 0], scale.left);
    const part = kit.mesh(
      new THREE.SphereGeometry(0.72, 6, 14, 0, Math.PI / 6),
      jade,
      [0, 0, 0],
      piece,
    );
    part.rotation.set(0, -1.85, 0);
    piece.position.set(0, -0.6, -0.42);
    kit.label("1 u", [0, -1.6, 0.4], { parent: scale.left, tone: "#8FD8C2" });
    const things = THINGS.map(({ color, size }) => {
      const ball = kit.ion("", color, size, scale.right);
      ball.position.set(0, -1.2 + size, 0);
      return ball;
    });
    const name = kit.label("", [0, -1.6, 0.4], { parent: scale.right });
    const word = kit.label("", [0.4, 3.35, 0]);
    return ({ t, dt, v }) => {
      const open = 0.1 + 0.09 * Math.sin(t * 0.9);
      slices.forEach(({ wedge, way }, i) => {
        wedge.visible = i !== 3;
        wedge.position.set(-3.05 + way[0] * open, 2.35, way[2] * open);
      });
      const k = Math.round(v.k);
      things.forEach((ball, i) => (ball.visible = i === k));
      const { name: title, mass } = THINGS[k];
      name(title);
      // Small differences are shown larger, so the eye can see them.
      scale.set(
        Math.sign(1 - mass) * Math.min(1, Math.abs(1 - mass) * 18),
        dt || 0.016,
      );
      word(k ? "nearly balanced" : "the electron is far lighter");
    };
  },
};

export default function WeighAnAtom() {
  return <Stage lab={lab} />;
}
