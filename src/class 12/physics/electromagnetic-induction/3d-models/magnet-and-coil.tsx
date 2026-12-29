"use client";

import React from "react";
import { clamp, INK, num, Stage, vector, type Lab } from "../../shared/lab";
import {
  currentCoil,
  galvanometer,
  hand,
  lead,
  ringFlux,
  ringSlope,
} from "../../shared/coils";
import { barMagnet, POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "The Experiment That Lit the World",
  badge: "Changing flux → emf",
  view: { position: [0.5, 3.3, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "x",
      label: "Move it yourself: distance from the coil",
      unit: "cm",
      min: 0,
      max: 30,
      step: 1,
      initial: 30,
    },
    {
      id: "s",
      label: "Speed of the hand",
      unit: "cm/s",
      min: 4,
      max: 24,
      step: 1,
      initial: 8,
    },
    {
      id: "flip",
      label: "Pole that faces the coil",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "South pole" : "North pole"),
    },
  ],
  modes: [
    {
      id: "magnet",
      label: "Move the magnet",
      steps: [
        {
          title: "No battery here",
          text: "A coil is joined to a galvanometer. The magnet is at rest and the needle shows zero.",
          set: { x: 30, s: 8, flip: 0 },
        },
        {
          title: "Push the magnet in",
          text: "More and more field lines pass through the coil. While the flux changes, an emf drives a current.",
          equation: "flux changes → emf",
          set: { x: 0, s: 6 },
        },
        {
          title: "Hold it still",
          text: "The magnet is inside and the flux is large, but it does not change any more. The needle is back at zero.",
          equation: "steady flux → no emf",
          set: { x: 0, s: 24 },
        },
        {
          title: "Pull it out",
          text: "The flux falls and the needle swings to the other side.",
          set: { x: 30, s: 6 },
        },
        {
          title: "Use the other pole",
          text: "Turn the magnet round and push again. The deflection is reversed too.",
          set: { flip: 1, x: 0, s: 6 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.current, "Charges in the wire"],
        [INK.velocity, "Velocity of the hand"],
      ],
      takeaway:
        "An emf is induced only while the flux through the coil changes.",
    },
    {
      id: "coil",
      label: "Move the coil",
      steps: [
        {
          title: "The magnet rests",
          text: "This time the magnet is fixed on a stand and the coil moves.",
          set: { x: 30, s: 8, flip: 0 },
        },
        {
          title: "Bring the coil",
          text: "The needle swings just as before. Only the relative motion of magnet and coil matters.",
          set: { x: 0, s: 6 },
        },
        {
          title: "Take it away",
          text: "The needle swings to the other side.",
          set: { x: 30, s: 6 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        [INK.current, "Charges in the wire"],
        [INK.velocity, "Velocity of the coil"],
      ],
      takeaway:
        "It does not matter which of the two moves. The change of flux is the same.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.8);
    const coilMoves = mode === "coil";
    const bench = kit.group([0, 0, 0]);
    const coil = currentCoil(kit, [0, 2.75, 0], 0.78, 1.9, 7, {
      parent: bench,
      count: 22,
    });
    const meter = galvanometer(kit, [0, 0.82, 0.35], 0.95, bench);
    for (const side of [-1, 1]) {
      lead(
        kit,
        [
          [side * 0.95, 2.75, 0.78],
          [side * 0.95, 2.05, 0.78],
          [side * 0.55, 1.75, 0.5],
          [side * 0.55, 1.4, 0.4],
        ],
        bench,
      );
    }
    const magnet = barMagnet(kit, [0, 2.75, 0], [1.8, 0.62, 0.62]);
    const way = vector(kit, INK.velocity, 0.06);
    const tag = kit.label("", [0, 4.35, 0], { tone: INK.magnetic });
    const steer = hand(3);
    let turned = 0;
    return ({ dt, v }) => {
      const { at, speed } = steer(v.x / 10, v.s / 10, dt);
      turned += ((v.flip > 0.5 ? Math.PI : 0) - turned) * Math.min(1, dt * 6);
      const facing = Math.cos(turned);
      magnet.rotation.y = turned;
      const base = coilMoves ? 1.1 : 1.35;
      const coilX = coilMoves ? -1.75 + at : base;
      const magnetX = coilMoves ? -1.75 : base - at;
      bench.position.x = coilX;
      magnet.position.x = magnetX;
      // Flux along +x; the distance falls when `speed` is negative.
      const change = facing * ringSlope(at, 1.05) * speed;
      const emf = -change;
      meter.set(emf * 1.6, dt);
      coil.run(dt, emf * 0.12);
      const moving = Math.abs(speed) > 0.05;
      const mover = coilMoves ? coilX : magnetX;
      const sense = coilMoves ? Math.sign(speed) : -Math.sign(speed);
      const y = coilMoves ? 3.85 : 3.35;
      way(
        [mover - sense * 0.45, y, 0.2],
        [mover + sense * (0.15 + v.s / 40), y, 0.2],
        moving,
      );
      tag(
        moving
          ? `Flux ${speed < 0 ? "grows" : "falls"}: ${num(clamp(ringFlux(at, 1.05)) * 100, 0)} %`
          : `Flux steady: ${num(ringFlux(at, 1.05) * 100, 0)} %`,
      );
    };
  },
};

export default function MagnetAndCoil() {
  return <Stage lab={lab} />;
}
