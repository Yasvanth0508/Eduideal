"use client";

import React from "react";
import { clamp, INK, Stage, vector, type Lab } from "../../shared/lab";
import { barMagnet, POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "Four Powers of a Magnet",
  badge: "Attract, repel, point, induce",
  view: { position: [0.7, 3.3, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "flip",
      label: "Right magnet",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Turned round" : "Same way round"),
      modes: ["poles"],
    },
    {
      id: "push",
      label: "Turn the hanging magnet",
      unit: "°",
      min: 0,
      max: 170,
      step: 10,
      initial: 90,
      modes: ["point"],
    },
    {
      id: "gap",
      label: "Distance of the magnet from the nail",
      unit: "cm",
      min: 0,
      max: 10,
      step: 0.5,
      initial: 10,
      modes: ["induce"],
    },
    {
      id: "kind",
      label: "Mystery bar",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Bar B" : "Bar A"),
      modes: ["test"],
    },
    {
      id: "end",
      label: "Which end do you test?",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) =>
        value > 0.5
          ? "Left end turned to the magnet"
          : "Right end turned to the magnet",
      modes: ["test"],
    },
  ],
  modes: [
    {
      id: "poles",
      label: "Attract or repel",
      steps: [
        {
          title: "Unlike poles",
          text: "A north pole faces a south pole. The two carts roll together.",
          set: { flip: 0 },
        },
        {
          title: "Like poles",
          text: "Turn one magnet round. Now two north poles face each other and the carts are pushed apart.",
          set: { flip: 1 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.force, "Force"],
      ],
      takeaway: "Like poles repel each other. Unlike poles attract each other.",
    },
    {
      id: "point",
      label: "Point north",
      steps: [
        {
          title: "Hang it on a thread",
          text: "Turn the magnet away from the north and let it swing.",
          set: { push: 90 },
        },
        {
          title: "It always comes back",
          text: "After some swings it rests in the north–south direction, whatever the start was. This makes a compass.",
          set: { push: 160 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.magnetic, "Field of the earth"],
      ],
      takeaway:
        "Directive property: a free magnet rests in the north–south direction.",
    },
    {
      id: "induce",
      label: "Make a new magnet",
      view: { position: [0.7, 3.6, 10.6], target: [0, 2.5, 0] },
      steps: [
        {
          title: "An ordinary nail",
          text: "The iron nail does not attract the pins.",
          set: { gap: 10 },
        },
        {
          title: "Bring a magnet near",
          text: "The nail becomes a magnet too. Its near end gets the opposite pole, and the pins hang on.",
          set: { gap: 1 },
        },
        {
          title: "Take it away",
          text: "Soft iron loses its magnetism at once and the pins fall.",
          set: { gap: 10 },
        },
      ],
      legend: [
        ["#94A3B8", "Iron nail and pins"],
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
      ],
      takeaway:
        "Magnetic induction: a magnet makes magnets of iron things near it. That is why it attracts them.",
    },
    {
      id: "test",
      label: "The sure test",
      steps: [
        {
          title: "Attraction proves nothing",
          text: "Bar A jumps to the magnet. It may be a magnet or only iron.",
          set: { kind: 0, end: 0 },
        },
        {
          title: "Test the other end",
          text: "Bar A is attracted again. A magnet would be repelled at one end, so bar A is plain iron.",
          set: { end: 1 },
        },
        {
          title: "Now bar B",
          text: "One end is attracted.",
          set: { kind: 1, end: 1 },
        },
        {
          title: "Repulsion: that is the proof",
          text: "The other end is pushed away. Only a magnet can be repelled, so bar B is a magnet.",
          set: { end: 0 },
        },
      ],
      legend: [
        [POLE.N, "North pole of the test magnet"],
        ["#94A3B8", "Mystery bar"],
        [INK.force, "Force"],
      ],
      takeaway: "Repulsion is the surer test of magnetism.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 2.8);
    if (mode === "point") {
      const hang = kit.group([0, 1.9, 0]);
      const bar = barMagnet(kit, [0, 0, 0], [2.6, 0.5, 0.5], hang);
      bar.rotation.y = Math.PI / 2;
      kit.cylinder(0.02, 1.9, kit.material("#64748B"), [0, 3.1, 0]);
      kit.box([3.4, 0.12, 0.3], kit.material("#A97C4E"), [0, 4.1, 0]);
      for (const x of [-1.65, 1.65])
        kit.box([0.14, 4, 0.3], kit.material("#A97C4E"), [x, 2.05, 0]);
      for (const x of [-2.9, -2.3, 2.3, 2.9])
        vector(kit, "#93C5FD", 0.03)([x, 0.7, 1.6], [x, 0.7, -1.8]);
      kit.text("N", 0.7, INK.positive, [0, 0.6, -2.3]);
      kit.text("S", 0.7, INK.dark, [0, 0.75, 1.5]);
      let angle = 90;
      let speed = 0;
      let last = -1;
      return ({ dt, v }) => {
        if (Math.abs(v.push - last) > 0.5) {
          last = v.push;
          angle = v.push;
          speed = 0;
        }
        speed += (-420 * Math.sin((angle * Math.PI) / 180) - speed * 0.7) * dt;
        angle += speed * dt;
        hang.rotation.y = (angle * Math.PI) / 180;
      };
    }
    if (mode === "induce") {
      const holder = kit.group();
      const magnet = barMagnet(
        kit,
        [0, 0, 0],
        [1.9, 0.62, 0.62],
        holder,
        Math.PI / 2,
      );
      magnet.rotation.z = -Math.PI / 2;
      kit.cylinder(0.11, 1.3, kit.metal("#94A3B8"), [0, 1.95, 0]);
      kit.cylinder(0.26, 0.1, kit.metal("#94A3B8"), [0, 2.62, 0]);
      kit.box([0.9, 0.12, 0.5], kit.material("#A97C4E"), [0.75, 2.05, -0.1]);
      kit.box([0.14, 2, 0.5], kit.material("#A97C4E"), [1.15, 1, -0.1]);
      const poles = [
        ["S", POLE.S, 2.45],
        ["N", POLE.N, 1.4],
      ] as const;
      const signs = poles.map(([name, color, y]) => {
        const ion = kit.ion(name, color, 0.2);
        ion.position.set(-0.42, y, 0.1);
        return ion;
      });
      const pins = Array.from({ length: 7 }, (_, i) => {
        const pin = kit.group();
        kit.cylinder(0.022, 0.42, kit.metal("#CBD5E1"), [0, 0, 0], pin);
        kit.ion("", i % 2 ? POLE.N : POLE.S, 0.05, pin).position.y = 0.22;
        return { pin, up: 0 };
      });
      const tag = kit.label("", [-2.3, 1.9, 0], { tone: INK.gold });
      return ({ dt, v }) => {
        const strength = clamp((4 - v.gap) / 3.5);
        holder.position.set(0, 3.75 + v.gap * 0.055, 0);
        signs.forEach((ion) => {
          ion.visible = strength > 0.12;
          ion.scale.setScalar(Math.max(0.01, strength));
        });
        pins.forEach((item, i) => {
          const wanted = strength > 0.2 + i * 0.09 ? 1 : 0;
          item.up += (wanted - item.up) * Math.min(1, dt * 5);
          const angle = ((i - 3) / 3) * 0.9;
          const hang = [Math.sin(angle) * 0.32, 1.12 - Math.cos(angle) * 0.1];
          const lie = [(i - 3) * 0.42, 0.12];
          item.pin.position.set(
            lie[0] + (hang[0] - lie[0]) * item.up,
            lie[1] + (hang[1] - lie[1]) * item.up,
            0.12 + (1 - item.up) * 0.5,
          );
          item.pin.rotation.z =
            (1 - item.up) * (Math.PI / 2 + i * 0.4) + item.up * angle * 0.8;
        });
        tag(
          strength > 0.2 ? "The nail is a magnet now" : "Only a piece of iron",
        );
      };
    }
    const cart = (color: string) => {
      const group = kit.group([0, 1.45, 0]);
      kit.box([2.2, 0.14, 0.9], kit.material(color), [0, -0.42, 0], group);
      for (const x of [-0.75, 0.75])
        for (const z of [-0.42, 0.42]) {
          const wheel = kit.cylinder(
            0.2,
            0.09,
            kit.material(INK.dark),
            [x, -0.62, z],
            group,
          );
          wheel.rotation.x = Math.PI / 2;
        }
      return group;
    };
    kit.box([8, 0.1, 1.4], kit.material("#CBD5E1"), [0, 0.58, 0]);
    const left = cart("#64748B");
    barMagnet(kit, [0, 0, 0], [2, 0.6, 0.6], left);
    const right = cart("#64748B");
    const forces = [vector(kit, INK.force, 0.07), vector(kit, INK.force, 0.07)];
    const turner = kit.group([0, 0, 0], right);
    const test = mode === "test";
    const real = barMagnet(kit, [0, 0, 0], [2, 0.6, 0.6], turner);
    const plain = kit.group([0, 0, 0], turner);
    if (test) {
      kit.box([2, 0.6, 0.6], kit.metal("#94A3B8"), [0, 0, 0], plain);
      kit.text("?", 0.9, "#334155", [0, 0, 0.33], plain);
      kit.text("?", 0.9, "#334155", [0, 0, -0.33], plain);
      const dot = kit.ion("", INK.gold, 0.09, plain);
      dot.position.set(0.8, 0.12, 0.31);
    }
    real.visible = !test;
    const verdict = kit.label("", [0, 3.35, 0], { tone: INK.force });
    const name = kit.label("", [0, 1.15, 0.4], { parent: right });
    let gap = 1.5;
    let turned = 0;
    return ({ dt, v }) => {
      const flip = test ? v.end > 0.5 : v.flip > 0.5;
      turned += ((flip ? Math.PI : 0) - turned) * Math.min(1, dt * 5);
      turner.rotation.y = turned;
      const settled = Math.abs(turned - (flip ? Math.PI : 0)) < 0.25;
      // Plain iron is always attracted. The hidden poles of bar B are: north on the left.
      const repel = test ? v.kind > 0.5 && !flip : flip;
      const goal = settled ? (repel ? 2.9 : 0.02) : 1.7;
      gap += (goal - gap) * Math.min(1, dt * (repel ? 2 : 1.6));
      left.position.x = -1.05 - gap / 2;
      right.position.x = 1.05 + gap / 2;
      const way = repel ? -1 : 1;
      const size = 0.35 + 0.6 / (1 + gap);
      forces[0](
        [left.position.x, 2.05, 0.2],
        [left.position.x + way * size, 2.05, 0.2],
        settled,
      );
      forces[1](
        [right.position.x, 2.05, 0.2],
        [right.position.x - way * size, 2.05, 0.2],
        settled,
      );
      verdict(!settled ? "" : repel ? "Repulsion" : "Attraction");
      name(
        test
          ? `Bar ${v.kind > 0.5 ? "B" : "A"}`
          : `Poles facing: N and ${flip ? "N" : "S"}`,
      );
    };
  },
};

export default function MagnetPowers() {
  return <Stage lab={lab} />;
}
