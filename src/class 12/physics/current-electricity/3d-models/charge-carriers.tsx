"use client";

import React from "react";
import * as THREE from "three";
import { INK, spread, Stage, wrap, type Lab } from "../../shared/lab";

const field = {
  id: "e",
  label: "Battery voltage",
  min: -1,
  max: 1,
  step: 0.1,
  initial: 0.7,
  display: (value: number) =>
    Math.abs(value) < 0.05
      ? "Off"
      : value > 0
        ? `Right side + (${Math.round(value * 100)} %)`
        : `Left side + (${Math.round(-value * 100)} %)`,
};
const HOLE = "#E11D48";

const lab: Lab = {
  title: "Who Carries the Current?",
  badge: "Four kinds of conductor",
  view: { position: [0.4, 3.1, 9.1], target: [0, 2, 0] },
  controls: [field],
  modes: [
    {
      id: "metal",
      label: "Metal",
      steps: [
        {
          title: "A sea of free electrons",
          text: "The metal ions stay in place. Only the free electrons move, and they drift to the positive side.",
          set: { e: 0.7 },
        },
        {
          title: "Turn the battery round",
          text: "The electrons turn at once. The ions still do not travel.",
          set: { e: -0.7 },
        },
      ],
      legend: [
        [INK.electron, "Free electron"],
        [INK.ion, "Fixed metal ion"],
      ],
      takeaway: "In metals the charge carriers are free electrons.",
    },
    {
      id: "gas",
      label: "Ionised gas",
      steps: [
        {
          title: "Atoms split into two carriers",
          text: "A high voltage knocks electrons off the gas atoms. Electrons run to the positive plate and positive ions go to the negative plate.",
          set: { e: 0.7 },
        },
        {
          title: "Two streams, one current",
          text: "The two streams move in opposite directions, but they carry current the same way. The light electrons are much faster.",
          set: { e: 1 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.positive, "Positive gas ion"],
      ],
      takeaway:
        "In ionised gases both electrons and positive ions carry the current. A neon lamp works this way.",
    },
    {
      id: "electrolyte",
      label: "Electrolyte",
      steps: [
        {
          title: "Salt in water",
          text: "The salt has split into ions. Positive Na⁺ ions move to the negative plate and Cl⁻ ions move to the positive plate.",
          set: { e: 0.7 },
        },
        {
          title: "Reverse the plates",
          text: "Both kinds of ion change direction. No free electrons swim in the solution.",
          set: { e: -0.7 },
        },
      ],
      legend: [
        ["#8B5CF6", "Na⁺ ion"],
        ["#2E9E5B", "Cl⁻ ion"],
      ],
      takeaway:
        "In electrolytes, positive and negative ions are the charge carriers.",
    },
    {
      id: "semiconductor",
      label: "Semiconductor",
      steps: [
        {
          title: "A missing electron",
          text: "Each dish is a place for one bond electron. One place is empty. This vacancy is a hole.",
          set: { e: 0 },
        },
        {
          title: "Neighbours fill the gap",
          text: "An electron jumps into the hole and leaves a new hole behind. Electrons step to the right, so the hole moves to the left.",
          set: { e: 0.6 },
        },
        {
          title: "A positive carrier",
          text: "The hole behaves like a positive charge. Free electrons above also drift, so both carry current.",
          set: { e: 1 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [HOLE, "Hole (acts as +)"],
        ["#94A3B8", "Place in a bond"],
      ],
      takeaway:
        "In silicon and germanium, electrons and holes both carry the current. They move in opposite directions.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 2.4);
    const signs = [-1, 1].map((side) => {
      kit.box([0.2, 2.7, 1.7], kit.metal("#94A3B8"), [side * 3.6, 2.05, 0]);
      const mark = (text: string, color: string) => kit.ion(text, color, 0.3);
      const plus = mark("+", INK.positive);
      const minus = mark("−", INK.negative);
      for (const ball of [plus, minus]) ball.position.set(side * 3.6, 3.75, 0);
      return { plus, minus };
    });
    const polarity = (e: number) =>
      signs.forEach(({ plus, minus }, i) => {
        const positive = i ? e > 0.05 : e < -0.05;
        const negative = i ? e < -0.05 : e > 0.05;
        plus.visible = positive;
        minus.visible = negative;
      });
    const stream = (
      count: number,
      make: () => THREE.Object3D,
      salt: number,
      height = 2.3,
      middle = 2.05,
    ) => {
      const items = Array.from({ length: count }, make);
      let phase = 0;
      return (dt: number, speed: number, t: number) => {
        phase += dt * speed;
        items.forEach((ball, i) => {
          const u = wrap(phase + spread(i, 0) + salt * 0.31);
          ball.position.set(
            (u - 0.5) * 6.7,
            middle +
              (spread(i + salt * 5, 1) - 0.5) * height +
              Math.sin(t * 2 + i) * 0.05,
            (spread(i + salt * 3, 2) - 0.5) * 1.2,
          );
        });
      };
    };
    if (mode === "metal") {
      kit.box(
        [7, 2.6, 1.6],
        kit.material("#E7B48F", { opacity: 0.22 }),
        [0, 2.05, 0],
      );
      for (let i = 0; i < 21; i++) {
        const ion = kit.ion("+", INK.ion, 0.24);
        ion.position.set(
          -2.9 + (i % 7) * 0.97,
          1.15 + Math.floor(i / 7) * 0.9,
          -0.25,
        );
      }
      const run = stream(
        22,
        () => kit.ion("−", INK.electron, 0.13, undefined, "#713f12"),
        1,
      );
      return ({ dt, t, v }) => {
        polarity(v.e);
        run(dt, v.e * 0.12, t);
      };
    }
    if (mode === "gas") {
      const glass = kit.cylinder(
        1.25,
        7,
        kit.material("#F9A8D4", { opacity: 0.24 }),
        [0, 2.05, 0],
      );
      glass.rotation.z = Math.PI / 2;
      const electrons = stream(14, () => kit.electron(), 1, 1.7);
      const ions = stream(10, () => kit.ion("+", INK.positive, 0.22), 2, 1.6);
      kit.label("Electrons: light and fast", [-1.6, 3.75, 0], {
        tone: INK.electron,
      });
      kit.label("Ions: heavy and slow", [1.6, 3.75, 0], { tone: INK.positive });
      return ({ dt, t, v }) => {
        polarity(v.e);
        electrons(dt, v.e * 0.3, t);
        ions(dt, -v.e * 0.07, t);
      };
    }
    if (mode === "electrolyte") {
      kit.box(
        [7, 2.5, 1.8],
        kit.material("#7CC4F5", { opacity: 0.25 }),
        [0, 2, 0],
      );
      const plus = stream(9, () => kit.ion("Na⁺", "#8B5CF6", 0.26), 1);
      const minus = stream(9, () => kit.ion("Cl⁻", "#2E9E5B", 0.31), 2);
      return ({ dt, t, v }) => {
        polarity(v.e);
        plus(dt, -v.e * 0.09, t);
        minus(dt, v.e * 0.09, t);
      };
    }
    kit.box(
      [7, 2.6, 1.5],
      kit.material("#CBD5E1", { opacity: 0.24 }),
      [0, 2.05, 0],
    );
    const SEATS = 9;
    const seat = (i: number) => -2.88 + i * 0.72;
    const dish = kit.material("#94A3B8");
    for (let i = 0; i < SEATS; i++) {
      kit.cylinder(0.27, 0.1, dish, [seat(i), 1.32, 0.2]);
      kit.cylinder(0.05, 0.3, dish, [seat(i), 1.12, 0.2]);
    }
    const bound = Array.from({ length: SEATS - 1 }, () =>
      kit.ion("−", INK.electron, 0.2, undefined, "#713f12"),
    );
    const hole = kit.ion("+", HOLE, 0.24);
    const free = stream(
      4,
      () => kit.ion("−", INK.electron, 0.16, undefined, "#713f12"),
      1,
      0.7,
      2.85,
    );
    kit.label("Free electrons", [-1.6, 3.65, 0], { tone: INK.electron });
    const tag = kit.group();
    kit.label("Hole", [0, 0.62, 0], { parent: tag, tone: HOLE });
    let phase = 4;
    return ({ dt, t, v }) => {
      polarity(v.e);
      phase = wrap((phase - dt * v.e * 1.3) / SEATS) * SEATS;
      // The hole sits between two places while an electron jumps across.
      const near = Math.floor(phase);
      const part = phase - near;
      const jump = part * part * (3 - 2 * part);
      const holeX =
        near >= SEATS - 1 ? seat(SEATS - 1) : seat(near) + jump * 0.72;
      hole.position.set(holeX, 1.58, 0.2);
      tag.position.copy(hole.position);
      let k = 0;
      for (let i = 0; i < SEATS && k < bound.length; i++) {
        if (i === near) continue;
        const ball = bound[k++];
        const jumping = i === near + 1;
        ball.position.set(
          jumping ? seat(i) - jump * 0.72 : seat(i),
          1.58 + (jumping ? Math.sin(Math.PI * jump) * 0.5 : 0),
          0.2,
        );
      }
      free(dt, v.e * 0.13, t);
    };
  },
};

export default function ChargeCarriers() {
  return <Stage lab={lab} />;
}
