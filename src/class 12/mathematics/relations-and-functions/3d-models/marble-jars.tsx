"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { jars } from "./controls";

interface Plan {
  from: string[];
  to: string[];
  map: number[];
}
const PLANS: Record<keyof typeof jars, Plan> = {
  square: {
    from: ["1", "2", "3"],
    to: ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
    map: [0, 3, 8],
  },
  integers: {
    from: ["−2", "−1", "0", "1", "2"],
    to: ["−1", "0", "1", "2", "3", "4"],
    map: [5, 2, 1, 2, 5],
  },
  halves: {
    from: ["1", "2", "3", "4", "5", "6", "7", "8"],
    to: ["1", "2", "3", "4"],
    map: [0, 0, 1, 1, 2, 2, 3, 3],
  },
  small: { from: ["1", "2", "3"], to: ["4", "5", "6", "7"], map: [0, 1, 2] },
};
const COLORS = [
  "#2563EB",
  "#C0222E",
  "#15803D",
  "#B45309",
  "#7C3AED",
  "#0E7490",
  "#BE185D",
  "#4D7C0F",
];
const legend: [string, string][] = [
  ["#22C55E", "Jar with one marble"],
  ["#EF4444", "Jar with two marbles"],
  ["#94A3B8", "Empty jar"],
];
const steps = (id: string, one: string, onto: string, equation: string) => [
  {
    title: "Drop the marbles",
    text: "Each marble is a number of the domain. It falls through its tube into exactly one jar.",
    equation,
    set: { [id]: 1 },
  },
  {
    title: "One-one?",
    text: one,
    set: { [id]: 2 },
  },
  {
    title: "Onto?",
    text: onto,
    set: { [id]: 3 },
  },
];
export const lab: Lab = {
  title: "Marbles and Jars",
  badge: "every x has exactly one f(x)",
  sky: SKY,
  view: { position: [0, 3.6, 10.6], target: [0, 1.95, 0] },
  ...connect(jars),
  modes: [
    {
      id: "square",
      label: "f(x) = x² on N",
      steps: steps(
        "square",
        "No jar holds two marbles. Different numbers have different squares: one-one.",
        "The jars 2, 3, 5, 6, 7 and 8 stay empty: not onto.",
        "f(3) = 9",
      ),
      legend,
      takeaway:
        "Look at the jars: two marbles break one-one, an empty jar breaks onto.",
    },
    {
      id: "integers",
      label: "f(x) = x² on Z",
      steps: steps(
        "integers",
        "The marbles −1 and 1 lie in the same jar: not one-one.",
        "The jar −1 stays empty, because a square is never negative: not onto.",
        "f(−2) = f(2) = 4",
      ),
      legend,
      takeaway: "The rule is the same as on N. The sets make the difference.",
    },
    {
      id: "halves",
      label: "(n + 1)/2 and n/2",
      steps: steps(
        "halves",
        "Every jar holds two marbles: not one-one.",
        "No jar is empty: onto.",
        "f(1) = f(2) = 1",
      ),
      legend,
      takeaway: "A function can be onto without being one-one.",
    },
    {
      id: "small",
      label: "{(1, 4), (2, 5), (3, 6)}",
      steps: steps(
        "small",
        "Three marbles, three different jars: one-one.",
        "Jar 7 stays empty: not onto.",
        "f(1) = 4",
      ),
      legend,
      takeaway:
        "One-one looks at jars with two marbles, onto looks at empty jars.",
    },
  ],
  build(kit, mode) {
    const { from, to, map } = PLANS[mode as keyof typeof PLANS] ?? PLANS.square;
    const gap = Math.min(1.7, 8.6 / to.length);
    const top = Math.min(1.5, 8 / from.length);
    const jarX = (h: number) => (h - (to.length - 1) / 2) * gap;
    const ballX = (i: number) => (i - (from.length - 1) / 2) * top;
    kit.shadow(0, 0, 10.4, 4);
    kit.box(
      [9.6, 0.18, 2.4],
      kit.material("#D6B58A", { roughness: 0.7 }),
      [0, -0.09, 0],
    );
    kit.box(
      [9, 0.16, 1.1],
      kit.material("#64748B", { roughness: 0.5 }),
      [0, 4.1, -0.1],
    );
    const radius = Math.min(0.5, gap * 0.42);
    const guests = to.map((_, h) =>
      map.flatMap((m, i) => (m === h ? [i] : [])),
    );
    const rings = to.map((name, h) => {
      kit.cylinder(radius, 1.05, kit.material("#DCEBFA", { opacity: 0.34 }), [
        jarX(h),
        0.53,
        0,
      ]);
      const rim = kit.mesh(
        new THREE.TorusGeometry(radius, 0.045, 10, 40),
        kit.material("#94A3B8", { clearcoat: 1 }),
        [jarX(h), 1.06, 0],
      );
      rim.rotation.x = Math.PI / 2;
      kit.text(name, 0.8, "#0F172A", [jarX(h), -0.42, 1.25]);
      const cap = kit.mesh(
        new THREE.TorusGeometry(radius + 0.02, 0.07, 10, 40),
        kit.material(
          guests[h].length > 1
            ? "#EF4444"
            : guests[h].length
              ? "#22C55E"
              : "#F59E0B",
          { clearcoat: 1 },
        ),
        [jarX(h), 1.07, 0],
      );
      cap.rotation.x = Math.PI / 2;
      cap.visible = false;
      return { cap, many: guests[h].length };
    });
    const marble = Math.min(0.3, radius * 0.62);
    const paths = map.map((h, i) => {
      const seat = guests[h].indexOf(i) - (guests[h].length - 1) / 2;
      const points: V3[] = [
        [ballX(i), 4, 0],
        [ballX(i), 3.4, 0],
        [jarX(h), 1.9, 0],
        [jarX(h), 1.15, 0],
      ];
      const way = kit.path(points, 0.35);
      kit.mesh(
        new THREE.TubeGeometry(way, 40, marble * 1.18, 12),
        kit.material(COLORS[i], { opacity: 0.17 }),
      );
      const holder = kit.group([ballX(i), 4.5, 0]);
      kit.mesh(
        new THREE.SphereGeometry(marble, 28, 20),
        kit.material(COLORS[i], { clearcoat: 1, roughness: 0.2 }),
        [0, 0, 0],
        holder,
      );
      kit.text(from[i], marble * 2.5, "#FFFFFF", [0, 0, marble + 0.02], holder);
      return {
        way,
        holder,
        end: [jarX(h) + seat * marble * 1.7, marble + 0.05, 0.02] as V3,
        x: ballX(i),
      };
    });
    return ({ v }) => {
      const now = v[mode] ?? 0;
      paths.forEach(({ way, holder, end, x }, i) => {
        const t = Math.min(
          1,
          Math.max(0, (now - (i / from.length) * 0.7) / 0.28),
        );
        if (t <= 0) holder.position.set(x, 4.5, 0);
        else if (t < 0.8) holder.position.copy(way.getPoint(t / 0.8));
        else {
          const s = (t - 0.8) / 0.2;
          holder.position.set(
            way.getPoint(1).x + (end[0] - way.getPoint(1).x) * s,
            1.15 + (end[1] - 1.15) * s,
            end[2] * s,
          );
        }
      });
      rings.forEach(({ cap, many }) => {
        cap.visible = now > 2.02 ? true : now > 1.02 && many > 1;
      });
    };
  },
};
export default function MarbleJars() {
  return <Stage lab={lab} />;
}
export const Square = pictureOf(lab, "square");
export const Integers = pictureOf(lab, "integers");
export const Halves = pictureOf(lab, "halves");
export const Small = pictureOf(lab, "small");
