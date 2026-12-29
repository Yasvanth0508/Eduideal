"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import { CH, fieldLines, flat, plus, times } from "../../shared/charges";
import { angle } from "../../shared/optics";
import { swarm } from "../../shared/nuclei";

const O: V3 = [0, 2.15, 0];
const ROWS = 10;
const DEEP = 5;
const GAP = 0.41;
const rows = Array.from({ length: ROWS * DEEP }, (_, i): [number, number] => [
  ((i % ROWS) - (ROWS - 1) / 2) * GAP,
  (Math.floor(i / ROWS) - (DEEP - 1) / 2) * 0.46,
]);

const lab: Lab = {
  title: "Flux Through a Window",
  badge: "φ = EA cos θ",
  night: "storm",
  view: { position: [2.9, 3.7, 7.9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "w",
      label: "Angle θ between E and the area vector",
      unit: "°",
      min: 0,
      max: 90,
      step: 5,
      initial: 0,
      modes: ["window"],
    },
    {
      id: "A",
      label: "Area",
      unit: "m²",
      min: 0.5,
      max: 2,
      step: 0.1,
      initial: 2,
      modes: ["window"],
    },
  ],
  readouts: (v, mode) =>
    mode === "window"
      ? [
          ["cos θ", num(Math.cos((v.w * Math.PI) / 180), 2)],
          [
            "Flux for E = 100 N/C",
            `${num(100 * v.A * Math.cos((v.w * Math.PI) / 180), 0)} N m²/C`,
          ],
        ]
      : [
          ["Flux into the box", "−EA"],
          ["Flux out of the box", "+EA"],
          ["Total flux", "0"],
        ],
  modes: [
    {
      id: "window",
      label: "Turn the window",
      steps: [
        {
          title: "Straight through",
          text: "The purple arrow is the area vector. It stands at right angles on the window. Here it points along the field, so the most lines pass through.",
          equation: "φ = EA",
          set: { w: 0, A: 2 },
        },
        {
          title: "Tilt the window",
          text: "At 60° the window catches only half as many lines. Lines that pass through are bright.",
          equation: "cos 60° = 0.5",
          set: { w: 60, A: 2 },
        },
        {
          title: "Edge on",
          text: "At 90° the lines only slide along the window. No line passes through, so the flux is zero.",
          equation: "cos 90° = 0",
          set: { w: 90, A: 2 },
        },
        {
          title: "A smaller window",
          text: "Half the area catches half the lines.",
          set: { w: 0, A: 1 },
        },
      ],
      legend: [
        [CH.field, "Lines through the window"],
        ["#41607C", "Lines that miss it"],
        [CH.surface, "Area vector"],
      ],
      takeaway: "Flux counts the field lines through an area.",
    },
    {
      id: "box",
      label: "A closed box",
      steps: [
        {
          title: "Area vectors point outwards",
          text: "A closed box has six faces. For each face the area vector points out of the box.",
        },
        {
          title: "In and out",
          text: "On the left the lines enter: field and area vector are opposite, so the flux is negative. On the right they leave: the flux is positive. The other faces have no flux.",
          equation: "−EA + EA = 0",
        },
      ],
      legend: [
        [CH.surface, "Area vectors"],
        [CH.plus, "Lines enter: negative flux"],
        [CH.total, "Lines leave: positive flux"],
      ],
      takeaway: "Without a charge inside, as many lines leave as enter.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.4, 3);
    const bright = fieldLines(kit, rows.length, {
      radius: 0.016,
      heads: 2,
      opacity: 0.95,
    });
    const dull = fieldLines(kit, rows.length, {
      color: "#41607C",
      radius: 0.01,
      heads: 1,
      opacity: 0.6,
    });
    const straight = ([y, z]: [number, number]): V3[] =>
      Array.from({ length: 9 }, (_, k): V3 => [
        (k / 8 - 0.5) * 7.4,
        O[1] + y,
        z,
      ]);
    if (mode === "box") {
      const side = 2;
      const shape = new THREE.BoxGeometry(side, side, side);
      const box = kit.mesh(
        shape,
        kit.material("#C79BFF", { opacity: 0.14 }),
        O,
      );
      box.userData.silhouette = true;
      box.userData.lift = 2.4;
      const frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(shape),
        new THREE.LineBasicMaterial({ color: "#E8D9FF" }),
      );
      frame.position.set(...O);
      kit.root.add(frame);
      const inside = ([y, z]: [number, number]) =>
        Math.abs(y) < side / 2 && Math.abs(z) < side / 2;
      const few = rows;
      bright.draw("box", () => few.filter(inside).map(straight));
      dull.draw("box", () => few.filter((row) => !inside(row)).map(straight));
      const hits = few.filter(inside);
      const marks = swarm(kit, hits.length * 2, 0.07);
      const ways: V3[] = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1],
      ];
      ways.forEach((way) => {
        const from = plus(O, times(way, side / 2));
        kit.arrow(from, plus(from, times(way, 0.8)), CH.surface, 0.045);
      });
      kit.label("Lines enter: −", [-1.9, 3.75, 0], {
        tone: CH.plus,
        steps: [1],
      });
      kit.label("Lines leave: +", [1.9, 3.75, 0], {
        tone: CH.total,
        steps: [1],
      });
      return ({ t, step }) => {
        bright.flow(t * 0.14);
        dull.flow(t * 0.14);
        hits.forEach(([y, z], i) => {
          const s = step === 1 ? 1 + 0.25 * Math.sin(t * 4 + i) : 0;
          marks.paint(i * 2, CH.plus);
          marks.paint(i * 2 + 1, CH.total);
          marks.put(i * 2, -side / 2, O[1] + y, z, s);
          marks.put(i * 2 + 1, side / 2, O[1] + y, z, s);
        });
      };
    }
    const holder = kit.group(O);
    const pane = kit.mesh(
      new THREE.PlaneGeometry(1, 1),
      flat("#C79BFF", {
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      [0, 0, 0],
      holder,
    );
    pane.rotation.y = Math.PI / 2;
    const paint = kit.material("#E8D9FF");
    const bars = Array.from({ length: 4 }, () =>
      kit.box([0.07, 0.07, 1], paint, [0, 0, 0], holder),
    );
    const normal = vector(kit, CH.surface, 0.06);
    const arc = angle(kit, "#F8FAFC");
    const tag = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: tag, tone: CH.surface });
    const count = kit.label("", [-2.6, 4.45, 0], { tone: CH.field });
    const theta = kit.group();
    kit.label("θ", [0, 0, 0], { parent: theta });
    return ({ t, v }) => {
      const a = (v.w * Math.PI) / 180;
      const deep = 1.9;
      const high = (v.A * 3.3) / 2;
      holder.rotation.z = a;
      pane.scale.set(deep, high, 1);
      bars.forEach((bar, i) => {
        if (i < 2) {
          bar.position.set(0, (i ? 1 : -1) * (high / 2), 0);
          bar.scale.set(1, 1, deep + 0.07);
        } else {
          bar.position.set(0, 0, (i === 3 ? 1 : -1) * (deep / 2));
          bar.scale.set(1, high / 0.07, 0.07);
        }
      });
      const reach = (high / 2) * Math.cos(a);
      const through = ([y, z]: [number, number]) =>
        Math.abs(y) < reach - 0.01 && Math.abs(z) < deep / 2;
      const key = `${rows.filter(through).length}`;
      bright.draw(key, () => rows.filter(through).map(straight));
      dull.draw(key, () => rows.filter((row) => !through(row)).map(straight));
      bright.flow(t * 0.14);
      dull.flow(t * 0.14);
      const way: V3 = [Math.cos(a), Math.sin(a), 0];
      normal(O, plus(O, times(way, 1.75)));
      tag.position.set(...plus(O, times(way, 2.05)));
      word("Area vector");
      arc([O[0], O[1]], 0.85, 0, v.w);
      theta.visible = v.w > 12;
      theta.position.set(
        O[0] + Math.cos(a / 2) * 1.12,
        O[1] + Math.sin(a / 2) * 1.12,
        0.2,
      );
      count(`${key} lines pass through`);
    };
  },
};

export default function FluxWindow() {
  return <Stage lab={lab} />;
}
