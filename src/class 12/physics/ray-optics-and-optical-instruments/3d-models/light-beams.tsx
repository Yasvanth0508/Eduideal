"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  mixColor,
  num,
  smooth,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";
import { beam, candle, eye, rad, RAY, sparks } from "../../shared/optics";

const kind = (spread: number) =>
  spread > 1
    ? "Divergent beam"
    : spread < -1
      ? "Convergent beam"
      : "Parallel beam";

const lab: Lab = {
  title: "Rays and Beams of Light",
  badge: "Ray → beam",
  night: true,
  view: { position: [1.2, 3.3, 9.4], target: [0, 1.85, 0] },
  controls: [
    {
      id: "s",
      label: "Spread of the beam",
      min: -14,
      max: 14,
      step: 1,
      initial: 0,
      modes: ["beams"],
      display: (value) => `${value > 0 ? "+" : ""}${value}°`,
    },
    {
      id: "on",
      label: "Sun",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      modes: ["sources"],
      display: (value) => (value ? "shining" : "hidden"),
    },
  ],
  readouts: (v, mode) =>
    mode === "beams"
      ? [
          ["Kind of beam", kind(v.s)],
          [
            "Rays meet",
            v.s < -1
              ? `${num(50 / Math.tan(rad(-v.s)), 0)} cm from the lamp`
              : v.s > 1
                ? "never, they spread"
                : "never, they stay side by side",
          ],
        ]
      : [
          ["Sun and candle", "luminous"],
          ["Moon", v.on ? "seen by reflected light" : "dark"],
        ],
  modes: [
    {
      id: "beams",
      label: "Three kinds of beams",
      steps: [
        {
          title: "One ray",
          text: "This single line shows the path of the light. A straight line in the direction in which light travels is called a ray.",
          set: { s: 0 },
        },
        {
          title: "Many rays make a beam",
          text: "A bundle of rays side by side is a beam. Here the rays stay at the same distance from each other: a parallel beam. The spot on the screen is as large as the lamp.",
          equation: "Beam = bundle of rays",
          set: { s: 0 },
        },
        {
          title: "Divergent beam",
          text: "Now the rays spread out from each other. The spot grows and becomes dim. The light of a small lamp does this.",
          set: { s: 11 },
        },
        {
          title: "Convergent beam",
          text: "The rays come together at one point. There the light is very bright. A magnifying glass does this with sunlight.",
          set: { s: -7 },
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.white, "Point where the rays meet"],
      ],
      takeaway:
        "Parallel rays never meet, divergent rays spread out, convergent rays come together at one point.",
    },
    {
      id: "sources",
      label: "Luminous or not",
      steps: [
        {
          title: "The sun makes its own light",
          text: "The sun and the candle send out light of their own. Such objects are called luminous objects.",
          set: { on: 1 },
        },
        {
          title: "The moon only reflects",
          text: "Follow the packets of light. They leave the sun, bounce off the moon and then enter the eye. The moon has no light of its own.",
          equation: "Sun → moon → eye",
          set: { on: 1 },
        },
        {
          title: "Hide the sun",
          text: "Without sunlight the moon disappears in the dark. The candle still shines, because it is luminous.",
          set: { on: 0 },
        },
      ],
      legend: [
        [RAY.sun, "Light from the sun"],
        [RAY.white, "Light reflected by the moon"],
      ],
      takeaway:
        "We see luminous objects by their own light and all other objects by the light which they reflect.",
    },
  ],
  build(kit, mode) {
    if (mode === "beams") {
      const y = 1.9;
      const front = -2.55;
      const wall = 3.1;
      const lamp = kit.group([front, y, 0]);
      const housing = kit.cylinder(
        0.62,
        0.9,
        kit.metal("#475569"),
        [-0.5, 0, 0],
        lamp,
        0.4,
      );
      housing.rotation.z = Math.PI / 2;
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.6, 0.07, 8, 36),
        kit.metal("#CBD5E1"),
        [0, 0, 0],
        lamp,
      );
      ring.rotation.y = Math.PI / 2;
      kit.cylinder(0.06, 1.35, kit.metal("#64748B"), [-0.5, -1.2, 0], lamp);
      kit.cylinder(0.5, 0.08, kit.metal("#475569"), [-0.5, -1.86, 0], lamp);
      const shine = kit.halo(RAY.sun, 1.9, [0.05, 0, 0], lamp);
      kit.box([0.06, 3.5, 3], kit.material("#33415C"), [wall + 0.07, y, 0]);
      const disc = kit.mesh(
        new THREE.CylinderGeometry(1, 1, 0.02, 36),
        new THREE.MeshBasicMaterial({ color: RAY.sun, transparent: true }),
        [wall + 0.02, y, 0],
      );
      disc.rotation.z = Math.PI / 2;
      disc.userData.lift = 0.3;
      const name = kit.label("Ray", [0.2, 3.55, 0], { tone: RAY.sun });
      kit.label("Lamp", [front - 0.5, 2.95, 0]);
      kit.label("Screen", [wall, 3.95, 0]);
      const meeting = kit.group([0, y, 0]);
      const point = kit.halo("#FFFFFF", 0.7, [0, 0, 0], meeting);
      kit.label("Rays meet here", [0, -0.5, 0], {
        parent: meeting,
        steps: [3],
      });
      const rays = Array.from({ length: 9 }, () => ({
        line: beam(kit, RAY.sun, { parts: 1, radius: 0.022 }),
        run: sparks(kit, RAY.sun, 2, 0.24),
      }));
      return ({ t, v, step }) => {
        const slope = Math.tan(rad(v.s));
        const reach = (x: number) => 0.5 + slope * (x - front);
        const bundle = step > 0 ? smooth(t, 0, 0.6) : 0;
        rays.forEach(({ line, run }, i) => {
          const a = (i / 8) * Math.PI * 2;
          const size = (x: number) => (i ? reach(x) : 0);
          const at = (x: number): V3 => [
            x,
            y + Math.sin(a) * size(x),
            Math.cos(a) * size(x),
          ];
          const shown = i === 0 || bundle > 0.5;
          line([at(front), at(wall)], shown);
          run([at(front), at(wall)], t * 0.35 + (i % 3) * 0.13, shown);
        });
        const spot = step ? Math.max(0.05, Math.abs(reach(wall))) : 0.07;
        disc.scale.set(spot, 1, spot);
        (disc.material as THREE.MeshBasicMaterial).opacity = clamp(
          0.5 / (0.3 + spot * spot),
          0.34,
          1,
        );
        const meet = slope < -0.02 ? front - 0.5 / slope : 99;
        meeting.visible = step > 0 && meet < wall;
        meeting.position.x = Math.min(meet, wall);
        point.scale.setScalar(0.75 + 0.12 * Math.sin(t * 5));
        shine.material.opacity = step ? 0.85 : 0.35;
        name(step ? kind(v.s) : "One ray");
      };
    }

    const sun = kit.group([-3.1, 3.1, -0.4]);
    const surface = kit.mesh(
      new THREE.SphereGeometry(0.62, 28, 20),
      new THREE.MeshBasicMaterial({ color: "#FFC43A" }),
      [0, 0, 0],
      sun,
    );
    const corona = kit.halo("#FFB52E", 3.4, [0, 0, 0], sun);
    corona.userData.lift = -1;
    kit.label("Sun: luminous", [0, -0.95, 0], { parent: sun, tone: RAY.sun });
    const cloud = kit.group([-3.1, 3.1, 0.7]);
    for (const [x, h, r] of [
      [-0.62, -0.05, 0.46],
      [0, 0.12, 0.66],
      [0.64, -0.04, 0.5],
      [0.2, -0.24, 0.5],
    ])
      kit.mesh(
        new THREE.SphereGeometry(r, 20, 14),
        kit.material("#64748B", { roughness: 0.9 }),
        [x, h, 0],
        cloud,
      );
    const moon = kit.group([2.35, 3.15, -0.3]);
    const rock = kit.material("#DDE3EC", { roughness: 0.9 });
    kit.mesh(new THREE.SphereGeometry(0.66, 28, 20), rock, [0, 0, 0], moon);
    const craters = [
      [-0.3, 0.2, 0.52, 0.12],
      [0.06, -0.26, 0.58, 0.15],
      [0.26, 0.24, 0.54, 0.09],
      [-0.22, -0.18, 0.58, 0.07],
    ].map(([x, h, z, r]) => {
      const pit = kit.material("#AEB8C8", { roughness: 0.9 });
      kit.mesh(
        new THREE.SphereGeometry(r, 14, 10),
        pit,
        [x, h, z],
        moon,
      ).scale.z = 0.4;
      return pit;
    });
    const gleam = kit.halo("#DCE8FF", 2.3, [0, 0, -0.5], moon);
    gleam.userData.lift = -1.5;
    kit.label("Moon: not luminous", [0, 0.98, 0], { parent: moon });
    const watcher = eye(kit, [0.2, 0.75, 1.1], 0.36);
    watcher.rotation.z = -Math.PI * 0.72;
    kit.label("Eye", [0.2, 0.2, 1.1]);
    const light = candle(kit);
    kit.cylinder(0.32, 0.12, kit.metal("#B08D57"), [-1.9, 0.06, 1.1]);
    kit.label("Candle: luminous", [-1.9, 1.7, 1.1], { tone: "#FFB02E" });
    const going = beam(kit, RAY.sun, { parts: 1 });
    const coming = beam(kit, RAY.white, { parts: 1 });
    const flying = sparks(kit, RAY.sun, 4, 0.34);
    const back = sparks(kit, "#C9DAFF", 4, 0.28);
    return ({ t, v }) => {
      const day = v.on;
      cloud.visible = day < 0.98;
      cloud.position.x = -3.1 - day * 2.2;
      surface.visible = day > 0.05;
      corona.material.opacity = day;
      const dark = mixColor("#1C2740", "#DDE3EC", day);
      rock.color.copy(dark);
      craters.forEach((pit) =>
        pit.color.copy(mixColor("#182238", "#AEB8C8", day)),
      );
      gleam.material.opacity = 0.5 * day;
      light.set(-1.9, 0.12, 1.35, true, t);
      light.group.position.z = 1.1;
      const lit = day > 0.6;
      const a: V3 = [-2.5, 3.12, -0.4];
      const b: V3 = [1.75, 3.16, 0.05];
      const c: V3 = [0.42, 1.02, 1.05];
      going([a, b], lit);
      coming([b, c], lit);
      flying([a, b], t * 0.32, lit);
      back([b, c], t * 0.45, lit);
    };
  },
};

export default function LightBeams() {
  return <Stage lab={lab} />;
}
