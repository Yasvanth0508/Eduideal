"use client";

import React from "react";
import {
  clamp,
  INK,
  outline,
  plot,
  Stage,
  vector,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { aroundBox, fieldMarks, hand } from "../../shared/coils";

const EDGE = 1.35;
const R = 0.62;
/** Share of the loop on the left side of a line at distance d from its centre. */
const covered = (d: number, round: boolean) => {
  const u = clamp(d, -R, R);
  return round
    ? 0.5 +
        (u * Math.sqrt(R * R - u * u) + R * R * Math.asin(u / R)) /
          (Math.PI * R * R)
    : 0.5 + u / (2 * R);
};
const width = (d: number, round: boolean) =>
  Math.abs(d) >= R
    ? 0
    : round
      ? (2 * Math.sqrt(R * R - d * d)) / (Math.PI * R * R)
      : 1 / (2 * R);
const flux = (x: number, round: boolean) =>
  covered(EDGE - x, round) - covered(-EDGE - x, round);
/** Emf for a steady motion to the right. Anticlockwise counts as positive. */
const emf = (x: number, round: boolean) =>
  width(-EDGE - x, round) - width(EDGE - x, round);
const steps = [
  {
    title: "Before the field",
    text: "The loop moves, but no field line passes through it. There is no flux and no current.",
    set: { x: -2.9, s: 1.2 },
  },
  {
    title: "Going in",
    text: "The front part is inside the field. The flux grows, so a current starts. It runs anticlockwise and makes a field out of the page.",
    equation: "φ grows → ε",
    set: { x: -0.75, s: 0.6 },
  },
  {
    title: "Fully inside",
    text: "The loop is still moving, but the flux stays the same. No emf at all!",
    equation: "φ constant → ε = 0",
    set: { x: 0.7, s: 1.2 },
  },
  {
    title: "Going out",
    text: "The flux falls. The current now runs clockwise to keep the field alive.",
    equation: "φ falls → −ε",
    set: { x: 2.9, s: 1 },
  },
];
const legend: [string, string][] = [
  [INK.magnetic, "Flux through the loop"],
  [INK.voltage, "Emf for a steady motion to the right"],
  [INK.current, "Induced current"],
  [INK.force, "Force of the field on the loop"],
];
const lab: Lab = {
  title: "The Loop That Crosses a Field",
  badge: "Only a change counts",
  view: { position: [0, 2.9, 9.3], target: [0, 2, 0] },
  controls: [
    {
      id: "x",
      label: "Position of the loop",
      min: -2.9,
      max: 2.9,
      step: 0.05,
      initial: -2.9,
      display: (x) =>
        Math.abs(x) > EDGE + R
          ? "outside"
          : Math.abs(x) < EDGE - R
            ? "fully inside"
            : "across the edge",
    },
    {
      id: "s",
      label: "Speed of the hand",
      min: 0.4,
      max: 2.4,
      step: 0.1,
      initial: 1.2,
      display: (value) =>
        value < 0.9 ? "slow" : value < 1.7 ? "medium" : "fast",
    },
  ],
  modes: [
    {
      id: "square",
      label: "Square loop",
      steps,
      legend,
      takeaway:
        "A loop in a uniform field needs a change of flux. Motion alone is not enough.",
    },
    {
      id: "circle",
      label: "Round loop",
      steps: [
        steps[0],
        {
          title: "The edge cuts a circle",
          text: "The part of the edge inside a round loop is first short, then long, then short again. So the emf is not constant.",
          set: { x: -0.75, s: 0.6 },
        },
        steps[2],
        {
          title: "Going out",
          text: "Again a rounded peak, now with the other sign. The square loop gives a flat step instead.",
          set: { x: 2.9, s: 1 },
        },
      ],
      legend,
      takeaway:
        "Square loop: constant emf at the edge. Round loop: the emf rises and falls.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 2);
    const round = mode === "circle";
    const zone = kit.box(
      [EDGE * 2, 2, 0.04],
      kit.material("#DBEAFE", { opacity: 0.7 }),
      [0, 3.1, -0.4],
    );
    zone.userData.lift = -3;
    fieldMarks(
      kit,
      Array.from(
        { length: 24 },
        (_, i): V3 => [
          ((i % 6) - 2.5) * 0.45,
          2.42 + Math.floor(i / 6) * 0.45,
          -0.35,
        ],
      ),
      true,
      "#2563EB",
    ).forEach((mark) => {
      mark.children[0].userData.lift = -2;
    });
    kit.label("Field into the page", [0, 4.3, 0], { tone: INK.magnetic });
    const loop = kit.group([0, 3.1, 0]);
    const edge = (u: number): V3 => {
      if (round) {
        const a = u * Math.PI * 2;
        return [Math.cos(a) * R, Math.sin(a) * R, 0];
      }
      const [x, y] = aroundBox(u, [-R, R], [-R, R]);
      return [x, y, 0];
    };
    if (round)
      outline(
        kit,
        Array.from({ length: 24 }, (_, i) => edge(i / 24)),
        INK.copper,
        0.06,
        true,
        loop,
      );
    else
      for (let i = 0; i < 4; i++) {
        const side = kit.cylinder(
          0.06,
          R * 2 + 0.1,
          kit.metal(INK.copper),
          [0, 0, 0],
          loop,
        );
        if (i % 2) side.position.x = i === 1 ? R : -R;
        else {
          side.rotation.z = Math.PI / 2;
          side.position.y = i ? R : -R;
        }
      }
    const balls = Array.from({ length: 12 }, () =>
      kit.ion("", INK.current, 0.09, loop),
    );
    const go = vector(kit, INK.velocity, 0.055);
    const drag = vector(kit, INK.force, 0.055);
    const graph = plot(
      kit,
      [-3.6, 0.5, 0],
      7.2,
      1.3,
      ["Position of the loop", ""],
      [-3.6, 3.6],
      [-1.2, 1.2],
    );
    const curves = [
      graph.curve(INK.magnetic, 0.035 + 0.006),
      graph.curve(INK.voltage, 0.041),
    ];
    const dots = [graph.dot(INK.magnetic, 0.12), graph.dot(INK.voltage, 0.12)];
    curves[0]((x) => flux(x, round), 1, 3.5, -3.5);
    curves[1]((x) => emf(x, round), 1, 3.5, -3.5);
    const word = kit.label("", [0, 2, 0], { tone: INK.current });
    const steer = hand(-2.9);
    let phase = 0;
    return ({ dt, v }) => {
      const { at, speed } = steer(v.x, v.s, dt);
      loop.position.x = at;
      const e = emf(at, round) * speed;
      phase = wrap(phase + e * dt * 0.22);
      balls.forEach((ball, i) =>
        ball.position.set(...edge(wrap(phase + i / balls.length))),
      );
      balls.forEach((ball) => (ball.position.z = 0.06));
      const moving = Math.abs(speed) > 0.02;
      const way = Math.sign(speed);
      go(
        [at + way * (R + 0.1), 3.1, 0.1],
        [at + way * (R + 0.45 + v.s * 0.15), 3.1, 0.1],
        moving,
      );
      const pull = Math.abs(e) * 0.5;
      drag(
        [at, 3.1, 0.2],
        [at - way * (0.25 + pull), 3.1, 0.2],
        moving && pull > 0.02,
      );
      dots[0](at, flux(at, round));
      dots[1](at, emf(at, round));
      word(
        Math.abs(e) < 0.01
          ? "No current"
          : e > 0
            ? "Anticlockwise"
            : "Clockwise",
      );
    };
  },
};

export default function FieldEdge() {
  return <Stage lab={lab} />;
}
