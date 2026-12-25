"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  column,
  glow,
  INK,
  num,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { fieldRing, POLE } from "../../shared/magnets";

const TOP = 3.75;
const FLOOR = 0.42;
const G = 5.2;
const lab: Lab = {
  title: "The Magnet That Falls in Slow Motion",
  badge: "Lenz's law and energy",
  view: { position: [0.8, 3.3, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "w",
      label: "Wall of the copper pipe",
      unit: "mm",
      min: 0.5,
      max: 4,
      step: 0.5,
      initial: 2,
    },
  ],
  readouts: (v) => [
    ["Final speed in copper", `about ${num(20 / v.w, 0)} cm/s`],
    ["Final speed in plastic", "it gets faster all the time"],
  ],
  modes: [
    {
      id: "race",
      label: "Copper against plastic",
      steps: [
        {
          title: "Two equal magnets",
          text: "They start together, one in a plastic pipe and one in a copper pipe. Copper does not attract a magnet.",
          set: { w: 2 },
        },
        {
          title: "Look at the copper",
          text: "The falling magnet changes the flux in every slice of the pipe. Rings of current start below it and above it.",
          equation: "below: repels, above: attracts",
          set: { w: 2 },
        },
        {
          title: "A thicker wall",
          text: "A thick wall has less resistance. The currents are larger and the magnet sinks even more slowly.",
          set: { w: 4 },
        },
        {
          title: "A thin wall",
          text: "Weaker currents, less braking.",
          set: { w: 1 },
        },
      ],
      legend: [
        ["#C8713A", "Copper pipe"],
        ["#F2590D", "Induced current rings"],
        [INK.velocity, "Weight"],
        [INK.force, "Magnetic braking force"],
      ],
      takeaway:
        "The induced currents oppose the fall. Soon the braking force equals the weight and the speed is constant.",
    },
    {
      id: "energy",
      label: "Where does the energy go?",
      steps: [
        {
          title: "Energy of height",
          text: "At the top the magnet has potential energy.",
          set: { w: 2 },
        },
        {
          title: "Not into speed",
          text: "The magnet stays slow, so its kinetic energy is tiny. The energy of height goes into the currents and warms the pipe.",
          equation: "mgh → electrical energy → heat",
          set: { w: 2 },
        },
        {
          title: "If Lenz's law were wrong",
          text: "The currents would pull the magnet faster and faster and still give energy. That would be energy from nothing.",
          set: { w: 4 },
        },
      ],
      legend: [
        [INK.magnetic, "Energy of height"],
        [INK.velocity, "Energy of motion"],
        [INK.heat, "Heat in the copper"],
      ],
      takeaway:
        "Lenz's law is the conservation of energy, written for magnets and coils.",
    },
  ],
  build(kit, mode) {
    const race = mode === "race";
    kit.shadow(race ? 0 : -1.4, 0, 5.4, 2.6);
    const makePipe = (x: number, color: string, opacity: number) => {
      const wall = kit.material(color, { opacity, side: THREE.DoubleSide });
      const pipe = kit.mesh(
        new THREE.CylinderGeometry(0.62, 0.62, 3.1, 40, 1, true),
        wall,
        [x, 2.05, 0],
      );
      pipe.renderOrder = 4;
      pipe.userData.lift = 1.2;
      return wall;
    };
    const makeMagnet = (x: number) => {
      const group = kit.group([x, TOP, 0]);
      kit.cylinder(0.34, 0.36, kit.material(POLE.S), [0, 0.18, 0], group);
      kit.cylinder(0.34, 0.36, kit.material(POLE.N), [0, -0.18, 0], group);
      kit.text("S", 0.5, "#ffffff", [0, 0.18, 0.36], group);
      kit.text("N", 0.5, "#ffffff", [0, -0.18, 0.36], group);
      return group;
    };
    const copperX = race ? 1.5 : -1.4;
    const wall = makePipe(copperX, "#C8713A", 0.3);
    const slow = makeMagnet(copperX);
    if (race) makePipe(-1.9, "#CBD5E1", 0.26);
    const quick = race ? makeMagnet(-1.9) : null;
    kit.label("Copper", [copperX, 4.4, 0], { tone: INK.copper });
    if (race) kit.label("Plastic", [-1.9, 4.4, 0]);
    const rings = Array.from({ length: 7 }, (_, i) => {
      const y = 0.75 + i * 0.44;
      return {
        y,
        ...fieldRing(kit, [copperX, y, 0], 0.64, "#C8713A", undefined, 0.026),
      };
    });
    const weight = vector(kit, INK.velocity, 0.055);
    const brake = vector(kit, INK.force, 0.055);
    const clocks = [
      race ? kit.label("", [-3.35, 2.1, 0]) : null,
      kit.label("", [race ? 3.1 : 0.2, 2.1, 0], { tone: INK.copper }),
    ];
    const bars = race
      ? []
      : [
          { x: 1.4, tone: INK.magnetic, name: "Height" },
          { x: 2.35, tone: INK.velocity, name: "Motion" },
          { x: 3.3, tone: INK.heat, name: "Heat" },
        ].map(({ x, tone, name }) => {
          kit.label(name, [x, 0.35, 0.3], { tone });
          return column(kit, [x, 0.75, 0], 2.7, tone, 0.25);
        });
    const state = [
      { y: TOP, v: 0, time: 0, done: false },
      { y: TOP, v: 0, time: 0, done: false },
    ];
    let pause = 0;
    let was = 0;
    let heat = 0;
    return ({ dt, v }) => {
      const wallNow = Math.round(v.w * 2) / 2;
      if (wallNow !== was) {
        was = wallNow;
        pause = 9;
      }
      const drag = 2.6 * v.w;
      if (state.every((s) => s.done) || (!race && state[1].done)) pause += dt;
      if (pause > 1.6) {
        pause = 0;
        state.forEach((s) =>
          Object.assign(s, { y: TOP, v: 0, time: 0, done: false }),
        );
      }
      state.forEach((s, i) => {
        if (s.done) return;
        // Small steps keep the braking stable.
        for (let k = 0; k < 6; k++) {
          const inside = i === 1 && s.y > 0.45 && s.y < 3.7;
          s.v += (G - (inside ? drag * s.v : 0)) * (dt / 6);
          s.y -= s.v * (dt / 6);
        }
        s.time += dt;
        if (s.y < FLOOR) {
          s.y = FLOOR;
          s.v = 0;
          s.done = true;
        }
      });
      const [fast, copper] = state;
      if (quick) quick.position.y = fast.y;
      slow.position.y = copper.y;
      rings.forEach(({ y, turn, material, group }) => {
        const d = y - copper.y;
        const strength = clamp(
          Math.abs(d * Math.exp(-d * d * 1.6)) * copper.v * v.w * 1.35,
        );
        turn(d < 0 ? 1 : -1);
        // Arrowheads only where a current really flows.
        group.children.forEach((part, k) => {
          part.visible = k === 0 || strength > 0.12;
        });
        material.color.copy(glow(strength * 0.62, "#C8713A"));
      });
      const arrow = !copper.done;
      weight(
        [copperX - 0.85, copper.y, 0.3],
        [copperX - 0.85, copper.y - 0.9, 0.3],
        arrow,
      );
      brake(
        [copperX - 0.85, copper.y + 0.05, 0.3],
        [
          copperX - 0.85,
          copper.y + 0.05 + 0.9 * clamp((drag * copper.v) / G),
          0.3,
        ],
        arrow,
      );
      clocks[0]?.(`${num(fast.time * 0.35, 2)} s`);
      clocks[1]?.(`${num(copper.time * 0.35, 2)} s`);
      const height = (copper.y - FLOOR) / (TOP - FLOOR);
      const motion = clamp((copper.v * copper.v) / (2 * G * (TOP - FLOOR)));
      heat = clamp(1 - height - motion);
      if (bars.length) {
        bars[0](height);
        bars[1](motion);
        bars[2](heat);
      }
      wall.color.copy(glow(race ? 0 : heat * 0.3, "#C8713A"));
    };
  },
};

export default function FallingMagnet() {
  return <Stage lab={lab} />;
}
