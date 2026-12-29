"use client";

import React from "react";
import * as THREE from "three";
import { Stage, vector, type Lab, type V3 } from "../../../physics/shared/lab";
import { connect, pictureOf } from "../../shared/model-parts";
import { SKY } from "../../shared/sky";
import { paths } from "./controls";

const [BLUE, GREEN, RED] = ["#2563EB", "#15803D", "#C0222E"];
type Point = [x: number, y: number];
const PATH: Record<
  keyof typeof paths,
  {
    at: (t: number) => Point;
    speed: (t: number) => Point;
    range: Point;
    shift: Point;
    size: number;
  }
> = {
  wheel: {
    at: (t) => [t - Math.sin(t), 1 + Math.cos(t)],
    speed: (t) => [1 - Math.cos(t), -Math.sin(t)],
    range: [0.15, 6.1],
    shift: [-3.14, 0.9],
    size: 1.15,
  },
  thread: {
    at: (t) => [Math.cos(t) + t * Math.sin(t), Math.sin(t) - t * Math.cos(t)],
    speed: (t) => [t * Math.cos(t), t * Math.sin(t)],
    range: [0.1, 5],
    shift: [1.4, 2.6],
    size: 0.82,
  },
};
const legend: [string, string][] = [
  [BLUE, "speed to the right: dx/dθ"],
  [GREEN, "speed upwards: dy/dθ"],
  [RED, "direction: slope dy/dx"],
];
export const lab: Lab = {
  title: "Wheel and Thread",
  badge: "green ÷ blue = slope of red",
  sky: SKY,
  view: { position: [1.6, 4, 9.2], target: [0, 2, 0] },
  ...connect(paths),
  modes: [
    {
      id: "wheel",
      label: "Rolling wheel",
      steps: [
        {
          title: "A nail in a wheel",
          text: "The wheel rolls below a rail. The red nail begins at the rail.",
          set: { wheel: 0.6 },
        },
        {
          title: "Two speeds",
          text: "Blue shows how fast the nail goes to the right, green shows how fast it goes up or down.",
          equation: "dx/dθ = 1 − cos θ,  dy/dθ = −sin θ",
          set: { wheel: 1.7 },
        },
        {
          title: "Lowest place",
          text: "Here the nail goes only to the right. The slope is 0.",
          equation: "−cot 90° = 0",
          set: { wheel: 3.14 },
        },
        {
          title: "The slope",
          text: "Green divided by blue gives the slope of the path.",
          equation: "dy/dx = −cot (θ/2)",
          set: { wheel: 4.6 },
        },
      ],
      legend,
      takeaway: "You do not need y as a formula of x. Two speeds are enough.",
    },
    {
      id: "thread",
      label: "Thread and spool",
      steps: [
        {
          title: "The thread comes off",
          text: "Hold the end of the thread and unwind it. The thread is always tight.",
          set: { thread: 1 },
        },
        {
          title: "Two speeds",
          text: "Many parts cancel. Only θ cos θ and θ sin θ are left.",
          equation: "dx/dθ = θ cos θ,  dy/dθ = θ sin θ",
          set: { thread: 2.2 },
        },
        {
          title: "The slope",
          text: "The end of the thread always moves at a right angle to the thread.",
          equation: "dy/dx = tan θ",
          set: { thread: 4.2 },
        },
      ],
      legend,
      takeaway: "θ cancels in the quotient. The slope is just tan θ.",
    },
  ],
  build(kit, mode) {
    const spec = PATH[mode as keyof typeof PATH] ?? PATH.wheel;
    const { at, speed, range, shift, size } = spec;
    const put = ([x, y]: Point, z = 0): V3 => [
      (x + shift[0]) * size,
      (y + shift[1]) * size,
      z,
    ];
    kit.shadow(0, 0, 9, 3.4);
    const wood = kit.material("#E8D9C3", { roughness: 0.8 });
    kit.box([9, 0.12, 2.6], wood, [0, -0.06, 0]);
    const spots = Array.from(
      { length: 121 },
      (_, i) =>
        new THREE.Vector3(
          ...put(at(range[0] + ((range[1] - range[0]) * i) / 120)),
        ),
    );
    const tube = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(spots),
      240,
      0.045,
      8,
    );
    kit.mesh(tube, kit.material("#F97316", { clearcoat: 1 }));
    const nail = kit.mesh(
      new THREE.SphereGeometry(0.13, 28, 20),
      kit.material(RED, { clearcoat: 1 }),
    );
    const [right, up, slope] = [
      vector(kit, BLUE, 0.04),
      vector(kit, GREEN, 0.04),
      vector(kit, RED, 0.05),
    ];
    const steel = kit.metal("#94A3B8");
    const wheel = kit.group();
    const thread = kit.cylinder(0.02, 1, kit.material("#7F1D1D"), [0, 0, 0]);
    if (mode === "thread") {
      const drum = kit.group(put([0, 0]));
      const body = kit.cylinder(
        size,
        0.7,
        kit.material(RED, { roughness: 0.6 }),
        [0, 0, 0],
        drum,
      );
      body.rotation.x = Math.PI / 2;
      for (const z of [-0.4, 0.4]) {
        const side = kit.cylinder(
          size * 0.55,
          0.12,
          kit.material("#FDE68A"),
          [0, 0, z],
          drum,
        );
        side.rotation.x = Math.PI / 2;
      }
      kit.box([0.16, put([0, 0])[1], 0.16], steel, [
        put([0, 0])[0],
        put([0, 0])[1] / 2,
        -0.7,
      ]);
    } else {
      thread.visible = false;
      const rail = put([0, 2])[1];
      kit.box([8.4, 0.14, 0.5], kit.material("#475569"), [0, rail + 0.07, 0]);
      for (const x of [-4.1, 4.1])
        kit.box([0.14, rail, 0.14], steel, [x, rail / 2, -0.3]);
      const rim = kit.mesh(
        new THREE.TorusGeometry(size - 0.05, 0.07, 12, 60),
        kit.material("#1E293B"),
        [0, 0, 0],
        wheel,
      );
      rim.position.z = 0;
      for (let i = 0; i < 4; i++) {
        const rod = kit.cylinder(0.03, 2 * size - 0.1, steel, [0, 0, 0], wheel);
        rod.rotation.z = (i * Math.PI) / 4;
      }
      kit.mesh(
        new THREE.SphereGeometry(0.12, 24, 18),
        kit.material("#F59E0B", { clearcoat: 1 }),
        [0, 0, 0],
        wheel,
      );
    }
    return ({ v }) => {
      const t = Math.min(range[1], Math.max(range[0], v[mode] ?? range[0]));
      const p = put(at(t), 0.12);
      const [dx, dy] = speed(t);
      const far = 1.5 / Math.max(0.6, Math.hypot(dx, dy));
      const corner: V3 = [p[0] + dx * far, p[1], p[2]];
      const tip: V3 = [corner[0], p[1] + dy * far, p[2]];
      nail.position.set(...p);
      right(p, corner);
      up(corner, tip);
      slope(p, tip);
      if (mode === "thread") {
        const from = put([Math.cos(t), Math.sin(t)], 0.12);
        const [ax, ay] = [p[0] - from[0], p[1] - from[1]];
        thread.position.set((p[0] + from[0]) / 2, (p[1] + from[1]) / 2, 0.12);
        thread.scale.y = Math.max(0.001, Math.hypot(ax, ay));
        thread.rotation.z = Math.atan2(ay, ax) - Math.PI / 2;
      } else {
        wheel.position.set(...put([t, 1]));
        wheel.rotation.z = t;
      }
    };
  },
};
export default function MovingPoint() {
  return <Stage lab={lab} />;
}
export const Wheel = pictureOf(lab, "wheel");
export const Thread = pictureOf(lab, "thread");
