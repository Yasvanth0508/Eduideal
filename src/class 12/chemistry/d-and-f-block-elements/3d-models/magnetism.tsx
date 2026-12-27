"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { noise, smooth, type V3 } from "../../electrochemistry/3d-models/kit";
import {
  between,
  boxes,
  DOWN,
  spinArrow,
  UP,
} from "../../inorganic/3d-models/orbitals";
import { processLab, reaction } from "../../organic/3d-models/shapes";

const none = { atoms: {}, links: [] };
const NORTH = "#C0222E";
const SOUTH = "#2F6FE0";
const moment = (n: number) => Math.sqrt(n * (n + 2));
const EXAMPLES = [
  "Zn²⁺, 3d¹⁰",
  "Cu²⁺, 3d⁹",
  "Ni²⁺, 3d⁸",
  "Cr³⁺, 3d³",
  "Cr²⁺, 3d⁴",
  "Fe³⁺, 3d⁵",
];

export const lab = processLab({
  title: "Magnetic Properties",
  badge: "6.1–6.7 · UNPAIRED ELECTRONS",
  view: { position: [0.1, 3.3, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Unpaired electrons, n",
      min: 0,
      max: 5,
      step: 1,
      initial: 0,
      modes: ["balance"],
    },
  ],
  readouts: ({ n }, mode) => {
    const count = Math.round(n);
    return mode === "balance"
      ? [
          ["Example", EXAMPLES[count]],
          ["μ = √n(n+2)", `${moment(count).toFixed(2)} BM`],
          ["Type", count ? "Paramagnetic" : "Diamagnetic"],
        ]
      : [];
  },
  modes: [
    reaction({
      ...none,
      final: 1,
      id: "spin",
      label: "Spin and pairing",
      steps: [
        {
          f: 0,
          title: "One electron is a tiny magnet",
          text: "An electron spins on its own axis and makes a magnetic field, shown by the loops. Nothing cancels it, so the substance is magnetic.",
          equation: "Spin +½",
        },
        {
          f: 1,
          title: "A pair cancels out",
          text: "The second electron in the orbital must spin the opposite way. The two fields point in opposite directions and cancel.",
          equation: "+½ and −½, so μ = 0",
        },
      ],
      legend: [
        [UP, "Spin +½"],
        [DOWN, "Spin −½"],
        ["#94A3B8", "Orbital"],
      ],
      takeaway:
        "Paired electrons give no magnetic moment. Only unpaired electrons make a substance paramagnetic.",
      extra(kit) {
        const cloud = kit.mesh(
          new THREE.SphereGeometry(1, 28, 20),
          kit.material("#B9C6D8", { opacity: 0.2 }),
          [0, 2.15, 0],
        );
        cloud.scale.set(2.5, 1.75, 1.2);
        const make = (up: boolean) => {
          const color = up ? UP : DOWN;
          const group = kit.group([0, 2.15, 0]);
          const ball = kit.ion("e⁻", color, 0.42, group);
          const arrow = kit.arrow(
            [0, up ? -0.85 : 0.85, 0],
            [0, up ? 0.95 : -0.95, 0],
            color,
            0.05,
          );
          group.add(arrow);
          arrow.position.set(0, up ? -0.85 : 0.85, 0);
          const loops = Array.from({ length: 6 }, (_, i) => {
            const holder = kit.group([0, 0, 0], group);
            holder.rotation.y = (i / 6) * Math.PI * 2;
            const loop = kit.mesh(
              new THREE.TorusGeometry(0.5, 0.02, 6, 36),
              kit.material(color, { opacity: 0.6 }),
              [0.52, 0, 0],
              holder,
            );
            loop.scale.y = 1.35;
            return holder;
          });
          const mark = Array.from({ length: 3 }, () =>
            kit.ion("", "#ffffff", 0.06, group),
          );
          return { group, ball, loops, mark, way: up ? 1 : -1 };
        };
        const first = make(true);
        const second = make(false);
        kit.label("Fields cancel: μ = 0", [0, 0.3, 0.6], {
          steps: [1],
          tone: "#64748B",
        });
        kit.label("μ is not zero", [0, 0.3, 0.6], { steps: [0], tone: UP });
        return ({ t }, u) => {
          const near = smooth(u, 0, 0.7);
          first.group.position.x = -1.05 * near;
          second.group.position.x = 3.6 - 2.55 * near;
          const field = 1 - smooth(u, 0.65, 1);
          second.group.visible = u > 0.03;
          for (const { loops, mark, way } of [first, second]) {
            loops.forEach((loop) => {
              loop.visible = field > 0.03;
              loop.scale.setScalar(Math.max(0.01, field));
            });
            mark.forEach((dot, i) => {
              const angle = way * t * 3 + (i / 3) * Math.PI * 2;
              dot.position.set(
                Math.sin(angle) * 0.62,
                0,
                Math.cos(angle) * 0.62,
              );
            });
          }
        };
      },
    }),
    reaction({
      ...none,
      final: 2,
      still: true,
      id: "balance",
      label: "Weigh in a magnet",
      steps: [
        {
          f: 0,
          title: "No unpaired electrons",
          text: "A tube of a Zn²⁺ salt hangs between the poles of a magnet. It is pushed out very slightly, so it is diamagnetic.",
          equation: "n = 0, μ = 0",
          set: { n: 0 },
        },
        {
          f: 1,
          title: "One unpaired electron",
          text: "A Cu²⁺ salt is pulled gently into the field. It is paramagnetic.",
          equation: "n = 1, μ = √3 = 1.73 BM",
          set: { n: 1 },
        },
        {
          f: 2,
          title: "Five unpaired electrons",
          text: "An Fe³⁺ salt is pulled in much more strongly. Move the slider to try other ions.",
          equation: "n = 5, μ = √35 = 5.92 BM",
          set: { n: 5 },
        },
      ],
      legend: [
        [NORTH, "North pole"],
        [SOUTH, "South pole"],
        ["#E9A20B", "Sample"],
        [UP, "Unpaired electron"],
      ],
      takeaway:
        "More unpaired electrons give a larger magnetic moment and a stronger pull.",
      extra(kit) {
        for (const [x, color, name] of [
          [-1.55, NORTH, "N"],
          [0.55, SOUTH, "S"],
        ] as const) {
          kit.box([1.05, 1, 0.9], kit.material(color), [x, 0.68, 0]);
          kit.text(name, 0.9, "#ffffff", [x, 0.72, 0.5]);
        }
        kit.box([3.2, 0.2, 1], kit.material("#475569"), [-0.5, 0.12, 0]);
        const steel = kit.metal("#64748B");
        kit.cylinder(0.09, 3.9, steel, [1.75, 2, -0.3]);
        kit.cylinder(0.7, 0.12, steel, [1.75, 0.08, -0.3]);
        const beam = kit.group([1.35, 3.85, -0.1]);
        kit.box([3.9, 0.1, 0.12], steel, [0, 0, 0], beam);
        kit.mesh(
          new THREE.SphereGeometry(0.15, 16, 12),
          kit.material("#1F2937"),
          [0, 0, 0.05],
          beam,
        );
        const line = kit.material("#94A3B8");
        const sample = kit.group();
        kit.cylinder(0.02, 1.4, line, [0, -0.7, 0], sample);
        kit.cylinder(
          0.24,
          1.1,
          kit.material("#CFE3F5", { opacity: 0.4 }),
          [0, -1.95, 0],
          sample,
        );
        kit.cylinder(
          0.2,
          0.95,
          kit.material("#E9A20B", { roughness: 0.5 }),
          [0, -1.98, 0],
          sample,
        );
        const pan = kit.group();
        kit.cylinder(0.02, 1.5, line, [0, -0.75, 0], pan);
        kit.cylinder(0.55, 0.08, steel, [0, -1.5, 0], pan);
        kit.cylinder(0.24, 0.42, kit.metal("#C8A24A"), [0, -1.26, 0], pan);
        const spot = boxes(kit, { at: [1.35, 4.62, 0], size: 0.42 });
        const arrows = Array.from({ length: 5 }, (_, i) => {
          const arrow = spinArrow(kit, true, undefined, 0.68);
          const [x, y, z] = spot(i, true);
          arrow.position.set(x + 0.08, y, z);
          return arrow;
        });
        return ({ t, v }) => {
          const n = Math.round(v.n);
          arrows.forEach((arrow, i) => {
            arrow.visible = i < n;
          });
          const pull =
            v.n < 0.3
              ? -0.05
              : 0.05 + (Math.sqrt(v.n * (v.n + 2)) / 5.92) * 0.2;
          const tilt = pull + 0.006 * Math.sin(t * 2);
          beam.rotation.z = tilt;
          sample.position.set(
            1.35 - 1.85 * Math.cos(tilt),
            3.85 - 1.85 * Math.sin(tilt),
            -0.1,
          );
          pan.position.set(
            1.35 + 1.85 * Math.cos(tilt),
            3.85 + 1.85 * Math.sin(tilt),
            -0.1,
          );
        };
      },
      view: { position: [0.6, 3.6, 10.4], target: [0.4, 2.35, 0] },
    }),
    reaction({
      ...none,
      final: 2,
      id: "ferro",
      label: "Para or ferromagnetic",
      steps: [
        {
          f: 0,
          title: "No magnet nearby",
          text: "Each arrow is a tiny magnet. On both sides they point in random directions, so there is no overall magnetism.",
        },
        {
          f: 1,
          title: "Bring a magnet close",
          text: "On the left, paramagnetic ions line up only partly. On the right, in iron, whole groups line up fully and the attraction is strong.",
        },
        {
          f: 2,
          title: "Take the magnet away",
          text: "The paramagnetic side becomes random again. Iron keeps its order and stays a magnet.",
          equation: "Fe, Co and Ni are ferromagnetic",
        },
      ],
      legend: [
        [NORTH, "North end"],
        [SOUTH, "South end"],
        ["#94A3B8", "Solid"],
      ],
      takeaway:
        "Diamagnetic: weakly repelled. Paramagnetic: attracted. Ferromagnetic: strongly attracted and stays magnetic.",
      extra(kit) {
        const blocks = [-2, 2].map((x, side) => {
          kit.box([3.3, 0.16, 1.3], kit.material("#94A3B8"), [x, 0.1, 0]);
          kit.label(
            side ? "Ferromagnetic: iron" : "Paramagnetic: Cu²⁺ salt",
            [x, 0.12, 0.95],
            {
              tone: side ? "#8A6A55" : "#1D74D8",
            },
          );
          return Array.from({ length: 12 }, (_, i) => {
            const place: V3 = [
              x + ((i % 4) - 1.5) * 0.8,
              0.75 + Math.floor(i / 4) * 0.72,
              0,
            ];
            const arrow = kit.group(place);
            const north = kit.material(NORTH);
            kit.box(
              [0.28, 0.13, 0.13],
              kit.material(SOUTH),
              [-0.14, 0, 0],
              arrow,
            );
            kit.box([0.17, 0.13, 0.13], north, [0.08, 0, 0], arrow);
            const tip = kit.mesh(
              new THREE.ConeGeometry(0.14, 0.2, 12),
              north,
              [0.26, 0, 0],
              arrow,
            );
            tip.rotation.z = -Math.PI / 2;
            // Neighbours in iron start as small groups that already agree.
            const start = side
              ? [2.2, -1.1, 0.4 + Math.PI, -2.4][
                  (i % 4 > 1 ? 1 : 0) + (i > 5 ? 2 : 0)
                ]
              : noise(i, 4) * 6.2;
            return { arrow, start, side, i };
          });
        });
        const magnet = kit.group([0, 4.7, 0]);
        kit.box([1.5, 0.5, 0.5], kit.material(SOUTH), [-0.75, 0, 0], magnet);
        kit.box([1.5, 0.5, 0.5], kit.material(NORTH), [0.75, 0, 0], magnet);
        kit.text("S", 0.7, "#ffffff", [-0.75, 0, 0.3], magnet);
        kit.text("N", 0.7, "#ffffff", [0.75, 0, 0.3], magnet);
        return ({ t }, u) => {
          const near = between([0, 1, 0], u);
          magnet.position.y = 5.4 - 1.95 * near;
          blocks.flat().forEach(({ arrow, start, side, i }) => {
            const order = side ? between([0, 1, 1], u) : near * 0.72;
            const goal = Math.round(start / (Math.PI * 2)) * Math.PI * 2;
            const shake = side ? 0.02 : 0.12;
            arrow.rotation.z =
              start +
              (goal - start) * order +
              Math.sin(t * 3 + i * 1.9) * shake;
          });
        };
      },
    }),
  ],
});

export default function Magnetism() {
  return <Stage lab={lab} about={ABOUT["magnetism"]} />;
}
