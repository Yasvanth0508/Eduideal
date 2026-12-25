"use client";

import React from "react";
import { Circle, flow, INK, Stage, vector, type Lab } from "../../shared/lab";
import { fieldRing, gripHand } from "../../shared/magnets";

const way = {
  id: "up",
  label: "Direction of the current",
  min: 0,
  max: 1,
  step: 1,
  initial: 1,
};
const lab: Lab = {
  title: "Your Right Hand Knows the Field",
  badge: "Right hand rules",
  view: { position: [0.9, 5, 8], target: [0, 2.05, 0] },
  controls: [
    {
      ...way,
      display: (value) => (value > 0.5 ? "Up" : "Down"),
      modes: ["wire"],
    },
    {
      ...way,
      id: "anti",
      display: (value) =>
        value > 0.5 ? "Anticlockwise from above" : "Clockwise from above",
      modes: ["loop"],
    },
  ],
  modes: [
    {
      id: "wire",
      label: "Straight wire",
      steps: [
        {
          title: "Hold the wire",
          text: "Grip the wire with your right hand so that the thumb points along the current.",
          set: { up: 1 },
        },
        {
          title: "Look at your fingers",
          text: "They curl round the wire in the same way as the blue field lines.",
          equation: "thumb = current, fingers = field",
        },
        {
          title: "Turn the current round",
          text: "The thumb must point down now. The hand turns over and the field lines run the other way.",
          set: { up: 0 },
        },
        {
          title: "Seen from above",
          text: "A current that comes up towards you has anticlockwise field lines. A current that goes down has clockwise ones.",
          set: { up: 1 },
        },
      ],
      legend: [
        [INK.current, "Current"],
        [INK.magnetic, "Magnetic field"],
      ],
      takeaway:
        "Maxwell's rule: thumb along the current, curled fingers along the field.",
    },
    {
      id: "loop",
      label: "Circular loop",
      steps: [
        {
          title: "Fingers along the current",
          text: "For a loop, let the fingers curl with the current.",
          set: { anti: 1 },
        },
        {
          title: "The thumb shows the field",
          text: "The thumb points along the field at the centre of the loop, at right angles to its plane.",
          equation: "fingers = current, thumb = field",
        },
        {
          title: "Clockwise current",
          text: "Now the field at the centre points down, away from you when you look from above.",
          set: { anti: 0 },
        },
      ],
      legend: [
        [INK.current, "Current in the loop"],
        [INK.magnetic, "Field at the centre"],
      ],
      takeaway:
        "Anticlockwise current: the field comes towards you. Clockwise current: it goes away from you.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.4, 4);
    const turner = kit.group([0, 2.1, 0]);
    if (mode === "wire") {
      kit.cylinder(0.15, 4, kit.metal(INK.copper), [0, 0, 0], turner);
      gripHand(kit, [0, 0, 0], 1.05, turner);
      const rings = [
        [-1.35, 1],
        [-1.35, 1.55],
        [1.5, 0.8],
        [1.5, 1.35],
      ].map(([y, radius]) =>
        fieldRing(kit, [0, y, 0], radius, INK.magnetic, turner, 0.032),
      );
      vector(
        kit,
        INK.current,
        0.07,
        turner,
      )([-0.38, 0.7, 0.3], [-0.38, 1.95, 0.3]);
      const run = flow(
        kit,
        kit.path([
          [0, 1.95, 0.05],
          [0, 0, 0.05],
          [0, -1.95, 0.05],
        ]),
        10,
        () => kit.electron(turner),
      );
      kit.label("Current", [-1.05, 1.3, 0.3], {
        parent: turner,
        tone: INK.current,
      });
      kit.label("Field", [-1.75, -1.35, 0.4], {
        parent: turner,
        tone: INK.magnetic,
      });
      let turned = 0;
      return ({ dt, v }) => {
        turned += ((v.up > 0.5 ? 0 : Math.PI) - turned) * Math.min(1, dt * 4);
        turner.rotation.z = turned;
        run(dt, 0.09);
        rings.forEach(
          ({ group }, i) => (group.rotation.y += dt * (0.5 - (i % 2) * 0.15)),
        );
      };
    }
    const loop = fieldRing(
      kit,
      [0, -0.25, 0],
      1.75,
      INK.current,
      turner,
      0.075,
    );
    gripHand(kit, [0, -0.35, 0], 0.95, turner);
    const field = vector(kit, INK.magnetic, 0.085, turner);
    const sides = [-0.42, 0.62].map((x) => ({
      x,
      draw: vector(kit, INK.magnetic, 0.045, turner),
    }));
    const balls = flow(
      kit,
      new Circle(1.75),
      14,
      () => kit.ion("+", "#F87171", 0.13, loop.group),
      0.001,
    );
    kit.label("Field", [0.55, 1.75, 0], { parent: turner, tone: INK.magnetic });
    kit.label("Current", [-1.9, -0.55, 0.4], {
      parent: turner,
      tone: INK.current,
    });
    let turned = 0;
    return ({ dt, v }) => {
      turned += ((v.anti > 0.5 ? 0 : Math.PI) - turned) * Math.min(1, dt * 4);
      turner.rotation.z = turned;
      field([0, 1.05, 0], [0, 2.05, 0]);
      sides.forEach(({ x, draw }) =>
        draw([x * 1.8, 0.75, -0.3], [x * 1.8, 1.45, -0.3]),
      );
      balls(dt, 0.07);
    };
  },
};

export default function RightHandRules() {
  return <Stage lab={lab} />;
}
