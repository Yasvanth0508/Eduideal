"use client";

import React from "react";
import * as THREE from "three";
import {
  Stage,
  type Kit,
  type Lab,
  type V3,
} from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { school } from "./controls";

const BLUE = "#2563EB";
const ORANGE = "#F97316";
/** Side of the square: 100 % of the students. */
const S = 4.4;
/** Depth of the bar at the end. */
const D = 1.05;
const soft = (t: number) => {
  const s = Math.min(1, Math.max(0, t));
  return s * s * (3 - 2 * s);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const GROUPS = [
  {
    name: "hostel 60 %",
    share: 0.6,
    grade: 0.3,
    part: "18 %",
    tone: BLUE,
    pale: "#BFDBFE",
  },
  {
    name: "day scholars 40 %",
    share: 0.4,
    grade: 0.2,
    part: "8 %",
    tone: ORANGE,
    pale: "#FED7AA",
  },
];
function house(kit: Kit, at: V3, tone: string) {
  const group = kit.group(at);
  kit.box([1, 0.7, 0.6], kit.material("#FDE9C3"), [0, 0.35, 0], group);
  const roof = kit.mesh(
    new THREE.ConeGeometry(0.82, 0.5, 4),
    kit.material(tone, { clearcoat: 1 }),
    [0, 0.95, 0],
    group,
  );
  roof.rotation.y = Math.PI / 4;
  roof.scale.z = 0.72;
  kit.box([0.2, 0.36, 0.04], kit.material("#92400E"), [0, 0.18, 0.31], group);
  const light = kit.material("#FACC15");
  for (const x of [-0.32, 0.32])
    kit.box([0.2, 0.2, 0.04], light, [x, 0.42, 0.31], group);
}

export const lab: Lab = {
  title: "Areas of a School",
  badge: "area = probability",
  sky: SKY,
  view: { position: [2.6, 6.2, 6.6], target: [0, 0.4, 0.2] },
  ...connect({ school }),
  modes: [
    {
      id: "school",
      label: "Hostel and A grade",
      steps: [
        {
          title: "Two groups",
          text: "The square is all students. The width of a block is the size of its group: 60 % and 40 %.",
          equation: "0.6 + 0.4 = 1",
          set: { school: 1 },
        },
        {
          title: "Only the A grades",
          text: "30 % of the hostel students and 20 % of the day scholars have an A grade. These parts rise. The others go down.",
          equation: "0.6 · 0.3 = 0.18 and 0.4 · 0.2 = 0.08",
          set: { school: 2 },
        },
        {
          title: "Side by side",
          text: "Both blocks change their shape, but not their area. Now they form one bar. The blue part is the answer.",
          equation: "0.18/0.26 = 9/13",
          set: { school: 3 },
        },
      ],
      legend: [
        [BLUE, "hostel with A grade"],
        [ORANGE, "day scholars with A grade"],
        ["#CBD5E1", "all the others"],
      ],
      takeaway:
        "Multiply: the area of one block. Add: all A grades. Divide: the share of one block.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8, 7);
    kit.box(
      [S + 1.6, 0.08, S + 1.6],
      kit.material("#DCFCE7", { roughness: 0.9 }),
      [0, -0.08, 0],
    );
    const total = GROUPS.reduce(
      (s, g) => s + (g.share * g.grade * S * S) / D,
      0,
    );
    let left = -S / 2;
    let start = -total / 2;
    const blocks = GROUPS.map(({ name, share, grade, part, tone, pale }) => {
      const wide = share * S;
      const deep = grade * S;
      const x = left + wide / 2;
      left += wide;
      const long = (wide * deep) / D;
      const goal = start + long / 2;
      start += long;
      house(kit, [x, 0, -S / 2 - 0.42], tone);
      kit.label(name, [x, 1.75, -S / 2 - 0.42], { tone });
      const rest = kit.box(
        [wide - 0.05, 1, S - deep - 0.05],
        kit.material(pale),
        [x, 0, -S / 2 + (S - deep) / 2],
      );
      const top = kit.box([1, 1, 1], kit.material(tone, { clearcoat: 1 }), [
        x,
        0,
        0,
      ]);
      const sign = kit.group();
      const say = kit.label("", [0, 0, 0], { parent: sign, tone });
      return { x, wide, deep, long, goal, rest, top, sign, say, part };
    });
    return ({ v }) => {
      const now = v.school ?? 0;
      const grow = soft(now);
      const rise = soft(now - 1);
      const join = soft(now - 2);
      blocks.forEach(
        ({ x, wide, deep, long, goal, rest, top, sign, say, part }, i) => {
          const low = Math.max(0.02, 0.42 * grow * (1 - rise * 0.9));
          rest.scale.y = low;
          rest.position.y = low / 2;
          const high = Math.max(0.02, 0.42 * grow + 0.5 * rise);
          const w = mix(wide - 0.05, long - 0.03, join);
          const d = mix(deep, D, join);
          top.scale.set(w, high, d);
          const at = mix(x, goal, join);
          const z = mix(S / 2 - deep / 2, 1.9, join);
          top.position.set(at, high / 2 + join * 0.1, z);
          sign.position.set(at, high + 0.5, z);
          say(
            join > 0.9
              ? ["9 of 13", "4 of 13"][i]
              : rise > 0.5
                ? `A grade ${part}`
                : "",
          );
        },
      );
    };
  },
};
export default function GradeBlocks() {
  return <Stage lab={lab} />;
}
export const School = pictureOf(lab, "school");
