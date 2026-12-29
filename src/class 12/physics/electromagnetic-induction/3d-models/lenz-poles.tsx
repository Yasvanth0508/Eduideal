"use client";

import React from "react";
import * as THREE from "three";
import { INK, Stage, vector, type Lab } from "../../shared/lab";
import { currentRing, ringSlope } from "../../shared/coils";
import { barMagnet, POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "The Ring That Always Says No",
  badge: "Lenz's law",
  view: { position: [-5.4, 3.7, 7.4], target: [0.1, 2, 0] },
  controls: [
    {
      id: "pole",
      label: "Pole near the ring",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "South" : "North"),
    },
    {
      id: "way",
      label: "Motion of the magnet",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) =>
        value > 0.5 ? "Away from the ring" : "Towards the ring",
    },
  ],
  readouts: (v) => {
    const north = v.pole > 0.5 === v.way > 0.5;
    return [
      ["Flux through the ring", v.way > 0.5 ? "falls" : "grows"],
      ["Near face of the ring", north ? "north pole" : "south pole"],
      ["Current seen from the magnet", north ? "anticlockwise" : "clockwise"],
      ["Force on the magnet", v.way > 0.5 ? "pulls it back" : "pushes it back"],
    ];
  },
  modes: [
    {
      id: "poles",
      label: "Four cases",
      steps: [
        {
          title: "North pole comes near",
          text: "The ring does not want more flux. Its near face becomes a north pole and pushes the magnet back.",
          equation: "N → current anticlockwise",
          set: { pole: 0, way: 0 },
        },
        {
          title: "North pole goes away",
          text: "Now the ring wants to keep the flux. Its near face becomes a south pole and pulls the magnet back.",
          equation: "S → current clockwise",
          set: { pole: 0, way: 1 },
        },
        {
          title: "South pole comes near",
          text: "Like poles again: the near face is a south pole and repels.",
          set: { pole: 1, way: 0 },
        },
        {
          title: "South pole goes away",
          text: "The near face becomes a north pole and holds the magnet back.",
          set: { pole: 1, way: 1 },
        },
      ],
      legend: [
        [INK.current, "Induced current"],
        [INK.velocity, "Motion of the magnet"],
        [INK.force, "Force of the ring on the magnet"],
        [INK.magnetic, "Field made by the ring"],
      ],
      takeaway:
        "Coming near is answered by repulsion, going away by attraction. The ring always opposes the change.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 7.6, 2.8);
    const X = 1.35;
    const Y = 2.25;
    const ring = currentRing(kit, [X, Y, 0], 1.15, {
      count: 14,
      thickness: 0.09,
      ball: 0.12,
    });
    const face = kit.material(POLE.N, {
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const disc = kit.mesh(new THREE.CircleGeometry(1.1, 44), face, [X, Y, 0]);
    disc.rotation.y = -Math.PI / 2;
    const names = ["N", "S"].map(
      (name) => kit.text(name, 1.5, "#ffffff", [X - 0.14, Y, 0]).holder,
    );
    kit.cylinder(0.06, 1, kit.material("#94A3B8"), [X, 0.6, 0]);
    kit.cylinder(0.5, 0.1, kit.material("#64748B"), [X, 0.08, 0]);
    const magnet = barMagnet(kit, [0, Y, 0], [1.9, 0.62, 0.62]);
    const go = vector(kit, INK.velocity, 0.07);
    const force = vector(kit, INK.force, 0.07);
    const own = vector(kit, "#93C5FD", 0.06);
    const word = kit.label("", [X, 3.95, 0], { tone: INK.current });
    kit.label("Motion", [-2.6, 3.55, 0], { tone: INK.velocity });
    let clock = 0;
    let was = "";
    return ({ dt, v }) => {
      const key = `${v.pole > 0.5}|${v.way > 0.5}`;
      if (key !== was) {
        was = key;
        clock = 0;
      }
      clock += dt;
      if (clock > 3.6) clock = 0;
      const away = v.way > 0.5;
      const part = Math.min(1, clock / 3);
      const distance = away ? 0.5 + part * 2.1 : 2.6 - part * 2.1;
      // The magnet fades out and starts again.
      const size = Math.min(1, clock * 5, (3.6 - clock) * 5);
      magnet.scale.setScalar(Math.max(0.01, size));
      const south = v.pole > 0.5;
      magnet.rotation.y = south ? Math.PI : 0;
      const x = X - distance - 0.95;
      magnet.position.set(x, Y, 0);
      const moving = clock < 3;
      const near = south === away; // near face is north
      const strength = moving ? 0.35 + Math.abs(ringSlope(distance, 1.3)) : 0;
      ring.run(dt, (near ? -1 : 1) * strength * 0.16);
      face.color.set(near ? POLE.N : POLE.S);
      face.opacity = moving ? 0.5 : 0.18;
      names[0].visible = near && moving;
      names[1].visible = !near && moving;
      const way = away ? -1 : 1;
      go([x - way * 0.4, Y + 0.75, 0], [x + way * 0.6, Y + 0.75, 0], moving);
      force(
        [x, Y - 0.72, 0],
        [x - way * (0.35 + strength * 0.7), Y - 0.72, 0],
        moving,
      );
      own(
        [X + (near ? 0.75 : -0.75), Y - 1.35, 0.3],
        [X + (near ? -0.75 : 0.75), Y - 1.35, 0.3],
        moving,
      );
      word(
        moving
          ? near
            ? "Anticlockwise"
            : "Clockwise"
          : "No change, no current",
      );
    };
  },
};

export default function LenzPoles() {
  return <Stage lab={lab} />;
}
