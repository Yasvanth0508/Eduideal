"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  flow,
  INK,
  num,
  signed,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { galvanometer, hand } from "../../shared/coils";

/** Ellipse in the floor plane, turning like the fingers of a right hand round +y. */
class Oval extends THREE.Curve<THREE.Vector3> {
  constructor(
    public wide: number,
    public deep: number,
  ) {
    super();
  }
  getPoint(u: number, target = new THREE.Vector3()) {
    const angle = u * Math.PI * 2;
    return target.set(
      Math.cos(angle) * this.wide,
      0,
      -Math.sin(angle) * this.deep,
    );
  }
}
const lab: Lab = {
  title: "Three Ways to Make an EMF",
  badge: "Change B, A or θ",
  view: { position: [2.2, 4.4, 8.4], target: [0.2, 1.8, 0] },
  controls: [
    {
      id: "b",
      label: "Magnetic field B",
      unit: "T",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 1,
      modes: ["field"],
    },
    {
      id: "a",
      label: "Area of the loop",
      unit: "%",
      min: 15,
      max: 100,
      step: 5,
      initial: 100,
      modes: ["area"],
    },
    {
      id: "q",
      label: "Angle θ",
      unit: "°",
      min: 0,
      max: 360,
      step: 10,
      initial: 0,
      modes: ["angle"],
    },
    {
      id: "s",
      label: "Speed of the change",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 2,
      display: (value) => (value < 2 ? "slow" : value < 4 ? "medium" : "fast"),
    },
  ],
  modes: [
    {
      id: "field",
      label: "Change the field",
      steps: [
        {
          title: "A steady field",
          text: "Field lines pass through a loop. Nothing changes, so there is no emf.",
          set: { b: 1, s: 2 },
        },
        {
          title: "Turn the field down",
          text: "The field gets weaker, the flux falls and an emf appears. The loop itself does not move.",
          equation: "B changes → φ changes",
          set: { b: 0.1, s: 1 },
        },
        {
          title: "Turn it up again",
          text: "The flux grows. The emf now has the other direction.",
          set: { b: 1, s: 1 },
        },
      ],
      legend: [
        [INK.magnetic, "Field B"],
        [INK.copper, "Loop"],
        [INK.current, "Induced current"],
      ],
      takeaway: "First way: change the magnetic field.",
    },
    {
      id: "area",
      label: "Change the area",
      steps: [
        {
          title: "A soft loop",
          text: "The loop is made of a flexible wire. The field stays the same all the time.",
          set: { a: 100, s: 2 },
        },
        {
          title: "Squeeze it",
          text: "The loop gets narrow and loses field lines. While it is squeezed, an emf is induced.",
          equation: "A changes → φ changes",
          set: { a: 15, s: 1 },
        },
        {
          title: "Open it again",
          text: "The area grows and the current runs the other way.",
          set: { a: 100, s: 1 },
        },
      ],
      legend: [
        [INK.magnetic, "Field B"],
        [INK.copper, "Loop"],
        [INK.current, "Induced current"],
      ],
      takeaway: "Second way: change the area in the field.",
    },
    {
      id: "angle",
      label: "Change the angle",
      steps: [
        {
          title: "Face to the field",
          text: "The area vector points along B. The flux is as large as it can be.",
          set: { q: 0, s: 2 },
        },
        {
          title: "Turn the loop by 90°",
          text: "Field and area stay the same, but fewer and fewer lines pass through.",
          equation: "θ changes → φ changes",
          set: { q: 90, s: 1.5 },
        },
        {
          title: "Go on turning",
          text: "The lines now enter from the other side. A loop that keeps turning is a generator.",
          set: { q: 360, s: 1.5 },
        },
      ],
      legend: [
        [INK.magnetic, "Field B"],
        [INK.velocity, "Area vector"],
        [INK.current, "Induced current"],
      ],
      takeaway:
        "Third way: change the orientation. This is how generators work.",
    },
  ],
  build(kit, mode) {
    kit.shadow(-0.9, 0, 4.6, 3.6);
    const stage = kit.group([-0.9, 2, 0]);
    const field = Array.from({ length: 21 }, (_, i) => ({
      x: ((i % 7) - 3) * 0.52,
      z: (Math.floor(i / 7) - 1) * 0.85,
      draw: vector(kit, "#93C5FD", 0.022, stage),
    }));
    const loop = kit.group([0, 0, 0], stage);
    const wire = kit.mesh(
      new THREE.TorusGeometry(1, 0.055, 9, 64),
      kit.metal(INK.copper),
      [0, 0, 0],
      loop,
    );
    wire.rotation.x = Math.PI / 2;
    const skin = kit.mesh(
      new THREE.CircleGeometry(1, 44),
      kit.material("#FED7AA", { opacity: 0.4, side: THREE.DoubleSide }),
      [0, 0, 0],
      loop,
    );
    skin.rotation.x = -Math.PI / 2;
    const oval = new Oval(1.35, 1.2);
    const run = flow(
      kit,
      oval,
      14,
      () => kit.ion("", INK.current, 0.095, loop),
      0.001,
    );
    const area = vector(kit, INK.velocity, 0.055, loop);
    const meter = galvanometer(kit, [2.65, 0.95, 0.4], 0.95);
    const level = signed(kit, [2.65, 2.85, 0], 0.95, {
      up: INK.magnetic,
      down: INK.heat,
      radius: 0.17,
    });
    kit.label("Flux", [3.45, 3.1, 0], { tone: INK.magnetic });
    const tag = kit.label("", [-0.9, 4.15, 0]);
    const steer = hand(mode === "angle" ? 0 : 1);
    let before: number | null = null;
    return ({ dt, v }) => {
      const goal =
        mode === "field" ? v.b : mode === "area" ? v.a / 100 : v.q / 360;
      const { at } = steer(goal, v.s * (mode === "angle" ? 0.075 : 0.16), dt);
      const b = mode === "field" ? at : 1;
      const share = mode === "area" ? at : 1;
      const angle = mode === "angle" ? at * Math.PI * 2 : 0;
      const flux = b * share * Math.cos(angle);
      const emf = before === null || dt <= 0 ? 0 : -(flux - before) / dt;
      before = flux;
      loop.rotation.z = -angle;
      oval.wide = 1.35 * share;
      oval.deep = 1.2;
      wire.scale.set(oval.wide, oval.deep, 1);
      skin.scale.set(oval.wide, oval.deep, 1);
      area([0, 0, 0], [0, 1.15, 0], mode === "angle");
      // Seen from above the loop, a positive emf drives the current anticlockwise.
      run(dt, clamp(emf, -1.4, 1.4) * 0.35);
      meter.set(emf * 1.5, dt);
      level(flux);
      for (const { x, z, draw } of field) {
        const tall = 0.35 + b * 1.35;
        draw([x, -tall, z], [x, tall, z], b > 0.03);
      }
      const still = Math.abs(emf) < 0.004;
      tag(
        mode === "field"
          ? `B = ${num(b, 2)} T${still ? "" : emf > 0 ? ", falling" : ", growing"}`
          : mode === "area"
            ? `Area ${num(share * 100, 0)} %${still ? "" : emf > 0 ? ", falling" : ", growing"}`
            : `θ = ${num((angle * 180) / Math.PI, 0)}°`,
      );
    };
  },
};

export default function ThreeWays() {
  return <Stage lab={lab} />;
}
