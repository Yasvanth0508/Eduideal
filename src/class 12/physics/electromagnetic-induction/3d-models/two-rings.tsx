"use client";

import React from "react";
import * as THREE from "three";
import { clamp, INK, Stage, vector, type Lab } from "../../shared/lab";
import { currentRing, hand, ringSlope } from "../../shared/coils";
import { barMagnet } from "../../shared/magnets";

const ARM = 2;
const lab: Lab = {
  title: "The Ring That Runs Away",
  badge: "Closed or open?",
  view: { position: [2.4, 5.2, 9], target: [0, 1.75, 0.5] },
  controls: [
    {
      id: "z",
      label: "Distance of the magnet",
      unit: "cm",
      min: 2,
      max: 30,
      step: 1,
      initial: 30,
    },
    {
      id: "s",
      label: "Speed of the hand",
      unit: "cm/s",
      min: 4,
      max: 30,
      step: 1,
      initial: 14,
    },
  ],
  modes: [
    {
      id: "closed",
      label: "Closed ring",
      steps: [
        {
          title: "Two light rings",
          text: "Two aluminium rings hang on a bar that turns easily. The left ring is closed, the right one has a cut. Aluminium is not attracted by a magnet at rest.",
          set: { z: 30, s: 14 },
        },
        {
          title: "Push into the closed ring",
          text: "The ring runs away from the magnet! A current is induced and its field repels the magnet.",
          set: { z: 2, s: 12 },
        },
        {
          title: "Pull the magnet out",
          text: "Now the ring follows the magnet. It wants to keep the flux.",
          set: { z: 30, s: 12 },
        },
      ],
      legend: [
        ["#94A3B8", "Aluminium ring"],
        [INK.current, "Induced current"],
        [INK.force, "Force on the ring"],
      ],
      takeaway:
        "The ring moves so that its flux changes less. That is Lenz's law.",
    },
    {
      id: "open",
      label: "Ring with a cut",
      steps: [
        {
          title: "Now the other ring",
          text: "The magnet waits in front of the ring with the cut.",
          set: { z: 30, s: 14 },
        },
        {
          title: "Push again",
          text: "Nothing moves. An emf is there, and charge gathers at the cut, but no current can go round.",
          equation: "open circuit → I = 0",
          set: { z: 2, s: 12 },
        },
        {
          title: "Pull it out",
          text: "Again nothing. Without a current there is no force.",
          set: { z: 30, s: 12 },
        },
      ],
      legend: [
        ["#94A3B8", "Aluminium ring"],
        [INK.positive, "Positive end"],
        [INK.negative, "Negative end"],
      ],
      takeaway:
        "The emf needs only a changing flux. The current also needs a closed path.",
    },
  ],
  build(kit, mode) {
    const open = mode === "open";
    kit.shadow(0, 0, 6.4, 4.6);
    kit.cylinder(0.75, 0.12, kit.material("#475569"), [0, 0.08, 0]);
    kit.cylinder(0.07, 1.9, kit.metal("#94A3B8"), [0, 1.05, 0]);
    kit.mesh(
      new THREE.SphereGeometry(0.13, 16, 12),
      kit.metal(INK.gold),
      [0, 2.05, 0],
    );
    const arm = kit.group([0, 2.05, 0]);
    const bar = kit.cylinder(
      0.05,
      ARM * 2 - 1.3,
      kit.metal("#94A3B8"),
      [0, 0, 0],
      arm,
    );
    bar.rotation.z = Math.PI / 2;
    // Left: closed ring with its axis along z.
    const holder = kit.group([-ARM, 0, 0], arm);
    holder.rotation.y = -Math.PI / 2;
    const ring = currentRing(kit, [0, 0, 0], 0.66, {
      parent: holder,
      color: "#B6C2D1",
      thickness: 0.08,
      count: 10,
      ball: 0.1,
    });
    // Right: the same ring with a gap at its outer side.
    const gap = 0.42;
    const cut = kit.mesh(
      new THREE.TorusGeometry(0.66, 0.08, 9, 52, Math.PI * 2 - gap),
      kit.metal("#B6C2D1"),
      [ARM, 0, 0],
      arm,
    );
    cut.rotation.z = gap / 2;
    const ends = [1, -1].map((side) => {
      const angle = (side * (gap / 2 + 0.12)) as number;
      return [
        kit.ion("+", INK.positive, 0.14, arm),
        kit.ion("−", INK.negative, 0.14, arm),
      ].map((ion) => {
        ion.position.set(
          ARM + Math.cos(angle) * 0.72,
          Math.sin(angle) * 0.72,
          0.14,
        );
        return ion;
      });
    });
    const side = open ? 1 : -1;
    const magnet = barMagnet(kit, [side * ARM, 2.05, 2.5], [1.5, 0.46, 0.46]);
    magnet.rotation.y = Math.PI / 2; // north pole towards the ring
    const go = vector(kit, INK.velocity, 0.055);
    const force = vector(kit, INK.force, 0.065);
    const word = kit.label("", [side * ARM, 3.35, 0], { tone: INK.current });
    kit.label("Closed", [-ARM, 0.95, 0]);
    kit.label("Cut", [ARM, 0.95, 0]);
    const steer = hand(30 / 14);
    let angle = 0;
    let spin = 0;
    let sparks = 0;
    return ({ dt, v }) => {
      const { at, speed } = steer(v.z / 14, v.s / 11, dt);
      const tip = 0.15 + at;
      magnet.position.z = tip + 0.75;
      const ringZ = Math.sin(angle) * ARM * (open ? -1 : 1);
      const away = tip - ringZ + 0.35;
      // Closing speed of magnet and ring.
      const closing = -(speed - (open ? 0 : Math.cos(angle) * ARM * spin));
      const slope = ringSlope(away, 0.75);
      const emf = -slope * closing; // positive when the flux grows
      const push = open ? 0 : clamp(slope * slope * closing * 9, -6, 6);
      spin += (-push * 0.9 - spin * 0.55 - angle * 0.05) * dt;
      angle = clamp(angle + spin * dt, -0.95, 0.95);
      arm.rotation.y = angle;
      // The magnet field points along −z here, so a growing flux needs a field along +z.
      ring.run(dt, open ? 0 : emf * 0.2);
      sparks +=
        ((open ? clamp(emf * 1.4, -1, 1) : 0) - sparks) * Math.min(1, dt * 8);
      // The current would run anticlockwise (seen from the front) while the flux
      // grows, so positive charge gathers at the lower end of the cut.
      ends[0][0].visible = sparks < -0.08;
      ends[0][1].visible = sparks > 0.08;
      ends[1][1].visible = sparks < -0.08;
      ends[1][0].visible = sparks > 0.08;
      const moving = Math.abs(speed) > 0.05;
      const way = Math.sign(speed);
      go(
        [side * ARM + side * 0.55, 2.05, tip + 0.75],
        [side * ARM + side * 0.55, 2.05, tip + 0.75 + way * 0.8],
        moving,
      );
      force(
        [side * ARM, 2.9, ringZ],
        [
          side * ARM,
          2.9,
          ringZ - Math.sign(push) * (0.4 + Math.min(1, Math.abs(push) * 0.5)),
        ],
        Math.abs(push) > 0.05,
      );
      word(
        !moving
          ? "No change, no current"
          : open
            ? "Emf, but no current"
            : speed < 0
              ? "Pushed away"
              : "Pulled along",
      );
    };
  },
};

export default function TwoRings() {
  return <Stage lab={lab} />;
}
