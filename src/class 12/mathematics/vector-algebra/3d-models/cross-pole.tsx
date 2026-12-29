"use client";

import React from "react";
import * as THREE from "three";
import {
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { pole, turn } from "./controls";

const [A, B] = [3, 2];
/** Real parts (x, y, z) → picture: z goes up. The room is turned, so that
    the field is seen from the side of the pole. */
const TURN = (-14 * Math.PI) / 180;
const at = ([x, y, z]: V3, k = 1): V3 => [
  (y * Math.cos(TURN) - x * Math.sin(TURN)) * k,
  z * k,
  (y * Math.sin(TURN) + x * Math.cos(TURN)) * k,
];

export const lab: Lab = {
  title: "The Field and the Pole",
  badge: "|a × b| = area",
  sky: SKY,
  view: { position: [4.6, 4.4, 7.4], target: [0.2, 1.1, 0] },
  ...connect({ turn, pole }),
  modes: [
    {
      id: "turn",
      label: "Turn vector b",
      steps: [
        {
          title: "A field with 90°",
          text: "a is 3 long and b is 2 long. At 90° the field is a rectangle with the area 6. The pole is 6 long.",
          equation: "3 · 2 · sin 90° = 6",
          set: { turn: 90 },
        },
        {
          title: "A smaller angle",
          text: "At 30° the field is only half as large. So the pole is half as long.",
          equation: "3 · 2 · sin 30° = 3",
          set: { turn: 30 },
        },
        {
          title: "Parallel arrows",
          text: "At 0° there is no field and no pole.",
          equation: "3 · 2 · sin 0° = 0",
          set: { turn: 0 },
        },
      ],
      legend: [
        ["#1D4ED8", "a"],
        ["#C2410C", "b"],
        ["#C0222E", "a × b (shown half as long)"],
      ],
      takeaway:
        "The cross product is a vector. It stands at a right angle on the field, and its length is the area of the field.",
    },
    {
      id: "pole",
      label: "Exercise 10.4, question 2",
      steps: [
        {
          title: "Two arrows",
          text: "a + b = 4i + 4j and a − b = 2i + 4k make a tilted field.",
          equation: "(a + b) × (a − b) = 16i − 16j − 8k",
          set: { pole: 0.4 },
        },
        {
          title: "Length 1",
          text: "Divide by the length 24. Then the pole is a unit vector.",
          equation: "2/3 i − 2/3 j − 1/3 k",
          set: { pole: 1 },
        },
        {
          title: "The other side",
          text: "The opposite pole stands at a right angle, too. So there are two answers.",
          equation: "−2/3 i + 2/3 j + 1/3 k",
          set: { pole: -1 },
        },
      ],
      legend: [
        ["#1D4ED8", "a + b"],
        ["#C2410C", "a − b"],
        ["#C0222E", "unit vector"],
      ],
      takeaway:
        "On every plane two unit vectors are perpendicular: one on each side.",
    },
  ],
  build(kit, mode) {
    const field = (points: V3[], color: string) => {
      const shape = new THREE.BufferGeometry();
      const mesh = kit.mesh(
        shape,
        kit.material(color, { opacity: 0.75, roughness: 0.7 }),
      );
      (mesh.material as THREE.Material).side = THREE.DoubleSide;
      const draw = ([o, a, c, b]: V3[]) => {
        shape.setAttribute(
          "position",
          new THREE.Float32BufferAttribute(
            [...o, ...a, ...c, ...o, ...c, ...b],
            3,
          ),
        );
        shape.computeVertexNormals();
      };
      draw(points);
      return draw;
    };
    const right = kit.material("#15803D");
    if (mode === "pole") {
      // The field starts high enough, so that the pole may also point down.
      const o: V3 = [-0.4, 1.25, 0];
      const from = (p: V3, s = 1): V3 => [
        o[0] + p[0] * s,
        o[1] + p[1] * s,
        o[2] + p[2] * s,
      ];
      kit.shadow(0, 0, 6, 5);
      kit.cylinder(0.05, o[1], kit.metal("#94A3B8"), [o[0], o[1] / 2, o[2]]);
      kit.cylinder(0.5, 0.08, kit.material("#334155"), [o[0], 0.04, o[2]]);
      const k = 0.52;
      const [p, q]: V3[] = [at([4, 4, 0], k), at([2, 0, 4], k)];
      field(
        [o, from(p), from([p[0] + q[0], p[1] + q[1], p[2] + q[2]]), from(q)],
        "#FBBF24",
      );
      vector(kit, "#1D4ED8", 0.055)(o, from(p));
      vector(kit, "#C2410C", 0.055)(o, from(q));
      kit.label("a + b", from([p[0] + 0.25, p[1] - 0.2, p[2] + 0.25]), {
        tone: "#1D4ED8",
      });
      kit.label("a − b", from([q[0] - 0.1, q[1] + 0.3, q[2]]), {
        tone: "#C2410C",
      });
      const arrow = vector(kit, "#C0222E", 0.075);
      const n = at([2 / 3, -2 / 3, -1 / 3], 1.8);
      const place = kit.group();
      const name = kit.label("", [0, 0, 0], { parent: place, tone: "#C0222E" });
      return ({ v }) => {
        const s = v.pole ?? 1;
        const length = Math.abs(s) < 0.02 ? 0.02 : s;
        arrow(o, from(n, length));
        const spot = from(n, length * 1.1);
        place.position.set(spot[0], spot[1] + 0.26, spot[2]);
        name(`length ${num(Math.abs(s))}`);
      };
    }
    kit.shadow(0.4, 0, 7, 5);
    kit.box(
      [7.4, 0.1, 5.4],
      kit.material("#DCFCE7", { roughness: 0.9 }),
      [0.6, -0.06, 0],
    );
    const K = 0.9;
    const start: V3 = [-1, 0.02, 1.1];
    const crop = field([start, start, start, start], "#FBBF24");
    const [first, second] = [
      vector(kit, "#1D4ED8", 0.055),
      vector(kit, "#C2410C", 0.055),
    ];
    const up = vector(kit, "#C0222E", 0.07);
    const end: V3 = [start[0] + A * K, 0.02, start[2]];
    first(start, end);
    kit.label("a = 3", [start[0] + A * K * 0.6, 0.1, start[2] + 0.4], {
      tone: "#1D4ED8",
    });
    const spotB = kit.group();
    kit.label("b = 2", [0, 0, 0], { parent: spotB, tone: "#C2410C" });
    const spotUp = kit.group();
    const name = kit.label("", [0, 0, 0], { parent: spotUp, tone: "#C0222E" });
    // Small green corner: the pole makes a right angle with the field.
    kit.box([0.2, 0.03, 0.03], right, [start[0] + 0.1, 0.22, start[2]]);
    kit.box([0.03, 0.2, 0.03], right, [start[0] + 0.2, 0.12, start[2]]);
    return ({ v }) => {
      const w = ((v.turn ?? 60) * Math.PI) / 180;
      const dx = B * K * Math.cos(w);
      const dz = -B * K * Math.sin(w);
      const tip: V3 = [start[0] + dx, 0.02, start[2] + dz];
      second(start, tip);
      crop([start, end, [end[0] + dx, 0.02, end[2] + dz], tip]);
      spotB.position.set(tip[0] - 0.1, 0.35, tip[2]);
      const area = A * B * Math.sin(w);
      const high = Math.max(0.03, area * 0.5);
      up(start, [start[0], high, start[2]]);
      spotUp.position.set(start[0] - 0.5, high * 0.8 + 0.15, start[2]);
      name(`a × b: ${num(area)}`);
    };
  },
};
export default function CrossPole() {
  return <Stage lab={lab} />;
}
export const Pole = pictureOf(lab, "pole");
