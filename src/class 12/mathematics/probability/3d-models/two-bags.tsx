"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { ball, connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { bags } from "./controls";

const BLUE = "#1D4ED8";
const ORANGE = "#EA580C";
const R = 0.25;
const soft = (t: number) => {
  const s = Math.min(1, Math.max(0, t));
  return s * s * (3 - 2 * s);
};
const mix = (a: V3, b: V3, t: number, hop = 0): V3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * hop,
  a[2] + (b[2] - a[2]) * t,
];

export const lab: Lab = {
  title: "Which Bag Was It?",
  badge: "Bayes with 16 balls",
  sky: SKY,
  view: { position: [0.6, 5.6, 7.9], target: [0, 0.45, 0.55] },
  ...connect({ bags }),
  modes: [
    {
      id: "bags",
      label: "4 red + 2 red",
      steps: [
        {
          title: "Open both bags",
          text: "Bag I has 4 red and 4 black balls. Bag II has 2 red and 6 black balls. Both bags have 8 balls, so each of the 16 balls has the same chance.",
          equation: "8 + 8 = 16 balls",
          set: { bags: 1 },
        },
        {
          title: "The ball is red",
          text: "This has happened. So no black ball is possible any more. All black balls go away.",
          equation: "4 + 2 = 6 red balls",
          set: { bags: 2 },
        },
        {
          title: "Line up the red balls",
          text: "The ring shows the bag. 4 of the 6 red balls come from bag I.",
          equation: "P(bag I | red) = 4/6 = 2/3",
          set: { bags: 3 },
        },
      ],
      legend: [
        ["#DC2626", "red ball"],
        ["#1E293B", "black ball"],
        [BLUE, "ring: from bag I"],
        [ORANGE, "ring: from bag II"],
      ],
      takeaway:
        "Bayes: from all red balls take the part that comes from bag I. Counting balls works here because both bags have the same number of balls.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0.3, 9, 7);
    kit.box(
      [7.6, 0.1, 5.6],
      kit.material("#FDE9C3", { roughness: 0.9 }),
      [0, -0.05, 0.4],
    );
    const glass = kit.material("#DBEAFE", { opacity: 0.3, clearcoat: 1 });
    const red = kit.material("#DC2626", { clearcoat: 1 });
    const black = kit.material("#1E293B", { clearcoat: 1 });
    const round = ball();
    const ring = new THREE.TorusGeometry(0.34, 0.05, 8, 32);
    const line: V3[] = Array.from({ length: 6 }, (_, i) => [
      (i - 2.5) * 0.84,
      R,
      2.45,
    ]);
    let place = 0;
    const balls = [
      { x: -1.9, reds: 4, tone: BLUE, name: "bag I" },
      { x: 1.9, reds: 2, tone: ORANGE, name: "bag II" },
    ].flatMap(({ x, reds, tone, name }) => {
      const rim = kit.material(tone, { clearcoat: 1 });
      kit.cylinder(0.92, 1.5, glass, [x, 0.75, -1.35]);
      const edge = kit.mesh(new THREE.TorusGeometry(0.92, 0.055, 8, 48), rim, [
        x,
        1.5,
        -1.35,
      ]);
      edge.rotation.x = Math.PI / 2;
      kit.label(name, [x, 2.15, -1.35], { tone });
      return Array.from({ length: 8 }, (_, i) => {
        const isRed = i < reds;
        const turn = ((i % 4) / 4) * Math.PI * 2 + (i > 3 ? 0.8 : 0.1);
        const inside: V3 = [
          x + Math.cos(turn) * 0.45,
          R + 0.02 + (i > 3 ? 0.5 : 0),
          -1.35 + Math.sin(turn) * 0.45,
        ];
        const tray: V3 = [
          x + ((i % 4) - 1.5) * 0.72,
          R,
          0.45 + Math.floor(i / 4) * 0.72,
        ];
        const group = kit.group();
        const body = kit.mesh(round, isRed ? red : black, [0, 0, 0], group);
        body.scale.setScalar(R);
        let mark: THREE.Object3D | undefined;
        if (isRed) {
          mark = kit.mesh(ring, rim, [0, 0.06 - R, 0], group);
          mark.rotation.x = Math.PI / 2;
        }
        return {
          group,
          mark,
          isRed,
          inside,
          tray,
          end: isRed ? line[place++] : tray,
          wait: i / 8,
        };
      });
    });
    const sign = kit.group([0, 1.15, 2.45]);
    const say = kit.label("", [0, 0, 0], { parent: sign, tone: BLUE });
    return ({ v }) => {
      const now = v.bags ?? 0;
      const gone = soft(now - 1);
      const lined = soft(now - 2);
      for (const { group, mark, isRed, inside, tray, end, wait } of balls) {
        const out = soft(now * 1.8 - wait * 0.8);
        const spot =
          lined > 0 && isRed
            ? mix(tray, end, lined, 0.5)
            : mix(inside, tray, out, 1.7);
        group.position.set(...spot);
        const size = isRed ? 1 : Math.max(0.001, 1 - gone);
        group.scale.setScalar(size);
        group.visible = size > 0.01;
        if (mark) mark.visible = lined > 0.05;
      }
      say(lined > 0.85 ? "4 of 6 are from bag I" : "");
    };
  },
};
export default function TwoBags() {
  return <Stage lab={lab} />;
}
export const Bags = pictureOf(lab, "bags");
