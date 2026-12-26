"use client";

import React from "react";
import * as THREE from "three";
import { ATOM, nucleus, onRing, ring, spark, tail } from "../../shared/atom";
import {
  num,
  rod,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { tag } from "../../shared/optics";

/** Scene units for one ångström. */
const SIZE = 2.4;
const force = (r: number) => 23.07 / r ** 2;
const speed = (r: number) => Math.sqrt(2.533 / r);

const lab: Lab = {
  title: "What Holds the Electron?",
  badge: "Fₑ = mv²/r",
  night: "space",
  view: { position: [0.6, 4.6, 8], target: [0, 1.6, 0] },
  controls: [
    {
      id: "r",
      label: "Radius of the orbit",
      unit: "Å",
      min: 0.35,
      max: 1,
      step: 0.01,
      initial: 0.53,
      modes: ["atom"],
    },
    {
      id: "on",
      label: "Pull towards the centre",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "on" : "off"),
    },
  ],
  readouts: (v, mode) =>
    mode === "atom"
      ? [
          ["Electric force", v.on > 0.5 ? `${num(force(v.r), 0)} nN` : "0"],
          ["Speed", `${num(speed(v.r), 2)} × 10^(6) m/s`],
          ["Force ∝", "1 / r²"],
        ]
      : [
          ["The string does the job of", "the electric force"],
          ["The stone does the job of", "the electron"],
        ],
  modes: [
    {
      id: "string",
      label: "Stone on a string",
      steps: [
        {
          title: "Swing a stone",
          text: "A stone wants to fly straight on. Only the string pulls it to the centre and bends its path into a circle.",
          set: { on: 1 },
        },
        {
          title: "Let go",
          text: "Without the pull there is no circle. The stone flies away along a straight line, exactly in the direction of its velocity.",
          set: { on: 0 },
        },
      ],
      legend: [
        ["#94A3B8", "Stone"],
        [ATOM.force, "Pull to the centre"],
        [ATOM.velocity, "Velocity"],
      ],
      takeaway: "A circle needs a force to the centre: the centripetal force.",
    },
    {
      id: "atom",
      label: "Electron in the atom",
      view: { position: [0.5, 4.2, 6.6], target: [0, 1.6, 0] },
      steps: [
        {
          title: "No string, but a force",
          text: "The nucleus is positive, the electron is negative. The electric attraction is the centripetal force.",
          equation: "e² / 4πε₀r² = mv² / r",
          set: { r: 0.53, on: 1 },
        },
        {
          title: "A larger orbit",
          text: "Far away the pull is weak. The electron must move slowly, or it would fly off.",
          set: { r: 1, on: 1 },
        },
        {
          title: "A smaller orbit",
          text: "Near the nucleus the pull is strong. Only a fast electron stays in its orbit.",
          equation: "r = e² / 4πε₀mv²",
          set: { r: 0.35, on: 1 },
        },
        {
          title: "Switch the attraction off",
          text: "In thought we can do it. The electron leaves the atom at once on a straight line.",
          set: { r: 0.53, on: 0 },
        },
      ],
      legend: [
        [ATOM.proton, "Nucleus"],
        [ATOM.electron, "Electron"],
        [ATOM.force, "Electric force"],
        [ATOM.velocity, "Velocity"],
      ],
      takeaway:
        "The electric attraction is the centripetal force. A smaller orbit needs a faster electron.",
    },
  ],
  build(kit, mode) {
    const atom = mode === "atom";
    const y = atom ? 1.6 : 2.35;
    const world = kit.group([0, y, 0]);
    const pull = vector(kit, ATOM.force, 0.045, world);
    const way = vector(kit, ATOM.velocity, 0.045, world);
    const orbit = ring(kit, 1, ATOM.orbit, { parent: world, thick: 0.012 });
    const forceTag = tag(kit, "", ATOM.force, undefined, world);
    const speedTag = tag(kit, "", ATOM.velocity, undefined, world);
    let body: THREE.Object3D;
    let cord: ReturnType<typeof rod> | null = null;
    const color = atom ? ATOM.electron : "#C7D2E4";
    const wake = tail(kit, color, 10, 0.36, world);
    if (atom) {
      nucleus(kit, 1, 0, 0.17, world, 6);
      body = spark(kit, 0.13, world);
      kit.label("Nucleus", [0, -0.5, 0], { parent: world, tone: ATOM.proton });
    } else {
      // A child swings the stone above the head.
      const shirt = kit.material("#2F6FE0");
      const skin = kit.material("#EDBB95");
      const dark = kit.material("#1E293B");
      for (const x of [-0.13, 0.13]) {
        kit.cylinder(0.09, 0.75, dark, [x, 0.4, 0]);
        kit.box([0.17, 0.09, 0.3], kit.material("#0F172A"), [x, 0.05, 0.05]);
      }
      kit.cylinder(0.27, 0.78, shirt, [0, 1.12, 0], undefined, 0.2);
      kit.mesh(new THREE.SphereGeometry(0.2, 20, 14), skin, [0, 1.74, 0]);
      const hair = kit.mesh(
        new THREE.SphereGeometry(0.212, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        dark,
        [0, 1.77, -0.02],
      );
      hair.userData.lift = 0.15;
      rod(kit, "#2F6FE0", 0.075)([0.19, 1.42, 0], [0.33, 1.85, 0]);
      rod(kit, "#EDBB95", 0.06)([0.33, 1.85, 0], [0.04, 2.3, 0]);
      rod(kit, "#2F6FE0", 0.075)([-0.2, 1.42, 0], [-0.36, 1.05, 0.05]);
      rod(kit, "#EDBB95", 0.06)([-0.36, 1.05, 0.05], [-0.3, 0.75, 0.15]);
      kit.mesh(new THREE.SphereGeometry(0.085, 14, 10), skin, [0, 2.35, 0]);
      const stone = kit.mesh(
        new THREE.DodecahedronGeometry(0.2, 0),
        kit.material("#A8B4C6", { roughness: 0.6 }),
        [0, 0, 0],
        world,
      );
      body = stone;
      cord = rod(kit, "#F1D9A7", 0.018, world);
    }
    let angle = 0.6;
    let free = 0;
    let from: V3 = [0, 0, 0];
    let along: V3 = [0, 0, 0];
    return ({ dt, v }) => {
      const r = atom ? v.r * SIZE : 2;
      const pace = atom ? speed(v.r) * 1.05 : 2.4;
      const spin = pace / r;
      // Switched off: half a turn on the circle, then the free flight.
      const on = v.on > 0.5 || free < 0;
      if (on) {
        free = v.on > 0.5 ? -0.5 : free + dt;
        angle += spin * dt;
        from = onRing(r, angle);
        along = [-Math.sin(angle), 0, -Math.cos(angle)];
      } else free += dt;
      // After the flight the picture starts again.
      if (free > 2.6) {
        free = -1.1;
        angle += 1.9;
      }
      const place = (time: number): V3 => {
        if (time >= 0 && !on)
          return [
            from[0] + along[0] * pace * time,
            0,
            from[2] + along[2] * pace * time,
          ];
        return onRing(r, angle + time * spin);
      };
      const now = place(on ? 0 : free);
      body.position.set(...now);
      body.rotation.y = angle;
      body.visible = Math.hypot(now[0], now[2]) < 6;
      wake((back) => place((on ? 0 : free) - back * 0.42), body.visible);
      orbit.scale.setScalar(r);
      orbit.material.opacity = on ? 0.75 : 0.3;
      cord?.([0, 0, 0], on ? now : [now[0] * 0.98, -0.06, now[2] * 0.98], on);
      const inward: V3 = [-now[0] / r, 0, -now[2] / r];
      const strength = atom ? Math.min(0.8 * r, 0.013 * force(v.r)) : 1.1;
      pull(
        [now[0] + inward[0] * 0.17, 0, now[2] + inward[2] * 0.17],
        [
          now[0] + inward[0] * (0.2 + strength),
          0,
          now[2] + inward[2] * (0.2 + strength),
        ],
        on,
      );
      const long = atom ? 0.62 * speed(v.r) : 1.3;
      way(
        [now[0] + along[0] * 0.17, 0, now[2] + along[2] * 0.17],
        [
          now[0] + along[0] * (0.17 + long),
          0,
          now[2] + along[2] * (0.17 + long),
        ],
        body.visible,
      );
      forceTag(
        [
          now[0] + inward[0] * strength * 0.6,
          0.42,
          now[2] + inward[2] * strength * 0.6,
        ],
        on,
        atom ? "Electric force" : "Pull of the string",
      );
      speedTag(
        [
          now[0] + along[0] * (long + 0.3),
          0.3,
          now[2] + along[2] * (long + 0.3),
        ],
        body.visible && smooth(free, 1.6, 2) < 0.5,
        "Velocity",
      );
    };
  },
};

export default function OrbitBalance() {
  return <Stage lab={lab} />;
}
