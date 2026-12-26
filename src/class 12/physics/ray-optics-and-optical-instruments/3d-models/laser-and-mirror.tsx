"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  bar,
  beam,
  bounce,
  dashes,
  direction,
  pointer,
  RAY,
  sparks,
  tag,
  type P,
} from "../../shared/optics";

const GROUND = 0.75;
const ROUND = 2.55;
const wave = (x: number) =>
  0.1 * Math.sin(x * 4.1 + 0.6) + 0.07 * Math.sin(x * 7.3 + 2);
const slope = (x: number) =>
  0.41 * Math.cos(x * 4.1 + 0.6) + 0.511 * Math.cos(x * 7.3 + 2);

const lab: Lab = {
  title: "Laser and Mirror",
  badge: "∠i = ∠r",
  night: true,
  view: { position: [0.9, 3.3, 8.8], target: [0, 1.75, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 0,
      max: 80,
      step: 1,
      initial: 45,
      modes: ["law", "plane"],
    },
    {
      id: "p",
      label: "Turn the laser round the normal",
      unit: "°",
      min: -70,
      max: 70,
      step: 5,
      initial: 0,
      modes: ["plane"],
    },
    {
      id: "a",
      label: "Roughness of the surface",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      modes: ["surface"],
      display: (value) =>
        value < 0.05 ? "polished" : value > 0.6 ? "rough" : "uneven",
    },
  ],
  readouts: (v, mode) =>
    mode === "surface"
      ? [
          ["Reflected rays", v.a < 0.05 ? "parallel" : "in all directions"],
          ["Mirror image", v.a < 0.05 ? "yes" : "no"],
        ]
      : [
          ["Angle of incidence i", `${num(v.i, 0)}°`],
          ["Angle of reflection r", `${num(v.i, 0)}°`],
          ["Speed, frequency, wavelength", "unchanged"],
        ],
  modes: [
    {
      id: "law",
      label: "Equal angles",
      steps: [
        {
          title: "Light comes back",
          text: "The laser sends a ray to the mirror. The ray returns into the air. This is reflection of light.",
          set: { i: 45 },
        },
        {
          title: "Measure from the normal",
          text: "The dashed line is the normal. It stands at right angles on the mirror. The angles i and r are measured from the normal and not from the mirror.",
          equation: "∠i = ∠r",
          set: { i: 35 },
        },
        {
          title: "Try a flat angle",
          text: "Move the laser. The reflected ray always answers with the same angle on the other side.",
          equation: "i = 70°  →  r = 70°",
          set: { i: 70 },
        },
        {
          title: "Straight down",
          text: "Along the normal the angle of incidence is zero. The ray goes back on its own path.",
          equation: "i = 0  →  r = 0",
          set: { i: 0 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.orange, "Reflected ray"],
        [RAY.normal, "Normal"],
      ],
      takeaway:
        "The angle of incidence is always equal to the angle of reflection.",
    },
    {
      id: "plane",
      label: "One plane",
      steps: [
        {
          title: "A sheet of glass",
          text: "The incident ray, the normal and the reflected ray fit on one flat sheet. They lie in the same plane.",
          set: { i: 45, p: 0 },
        },
        {
          title: "Turn the laser",
          text: "Turn the laser round the normal. The whole sheet turns with it, and the reflected ray never leaves the sheet.",
          set: { i: 45, p: 50 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.orange, "Reflected ray"],
        [RAY.glass, "Plane of incidence"],
      ],
      takeaway:
        "Incident ray, reflected ray and normal always lie in the same plane.",
    },
    {
      id: "surface",
      label: "Mirror or wall",
      steps: [
        {
          title: "Polished surface",
          text: "Parallel rays fall on a smooth, polished surface. They are still parallel after reflection, so we see a clear image. This is a mirror.",
          set: { a: 0 },
        },
        {
          title: "Rough surface",
          text: "On a rough surface the normal points in another direction at each place. Every ray obeys ∠i = ∠r, but the rays leave in all directions. A wall or paper reflects like this.",
          equation: "Same law, many normals",
          set: { a: 1 },
        },
      ],
      legend: [
        [RAY.red, "Incident rays"],
        [RAY.orange, "Reflected rays"],
        [RAY.normal, "Normals"],
      ],
      takeaway:
        "A mirror must be smooth and highly polished. A rough surface scatters the light, but it lets us see the object from every side.",
    },
  ],
  build(kit, mode) {
    if (mode === "surface") {
      const paint = kit.metal("#C9DCF2");
      const body = kit.mesh(new THREE.BufferGeometry(), paint);
      body.userData.lift = -0.5;
      const rays = Array.from({ length: 7 }, (_, i) => ({
        x: -1.55 + i * 0.5,
        inward: beam(kit, RAY.red, { parts: 1, radius: 0.017 }),
        outward: beam(kit, RAY.orange, { parts: 1, radius: 0.017 }),
        normal: dashes(kit, RAY.normal, { radius: 0.009 }),
        run: sparks(kit, "#FFC9A0", 2, 0.2),
      }));
      const name = tag(kit, "Smooth surface");
      let shown = -1;
      return ({ t, v }) => {
        const rough = Math.round(v.a * 50) / 50;
        if (rough !== shown) {
          shown = rough;
          const top: P[] = Array.from({ length: 71 }, (_, i) => {
            const x = 2.6 - (i * 5.2) / 70;
            return [x, GROUND + rough * wave(x)];
          });
          body.geometry.dispose();
          body.geometry = bar([[-2.6, 0.3], [2.6, 0.3], ...top], 1.7);
        }
        const d = direction(-52);
        rays.forEach(({ x, inward, outward, normal, run }, i) => {
          const at: P = [x, GROUND + 0.01 + rough * wave(x)];
          const tilt = Math.atan(rough * slope(x));
          const n: P = [-Math.sin(tilt), Math.cos(tilt)];
          const from = along(at, d, -(4.15 - at[1]) / -d[1]);
          const to = along(at, bounce(d, n), 2.6);
          inward([from, at]);
          outward([at, to]);
          normal(at, along(at, n, 0.75), rough > 0.3 && i % 2 === 0);
          run([from, at, to], t * 0.35 + i * 0.07);
        });
        name(
          [0, 0.05, 1.2],
          true,
          rough < 0.05 ? "Smooth surface" : "Rough surface",
        );
      };
    }

    const board = kit.group([0, GROUND, 0]);
    kit.box([5.4, 0.1, 2.2], kit.metal("#DCEBFA"), [
      0,
      GROUND - 0.06,
      0,
    ]).userData.lift = -1;
    kit.box([5.5, 0.16, 2.3], kit.material("#7A5230"), [
      0,
      GROUND - 0.2,
      0,
    ]).userData.lift = -1.2;
    kit.label("Plane mirror", [1.9, 0.35, 1.2]);
    const sheet = kit.mesh(
      new THREE.CircleGeometry(ROUND, 48, 0, Math.PI),
      kit.material(RAY.glass, {
        opacity: mode === "plane" ? 0.3 : 0.12,
        side: THREE.DoubleSide,
      }),
      [0, 0, 0],
      board,
    );
    sheet.userData.lift = -0.4;
    const ticks = new THREE.MeshBasicMaterial({ color: "#8FA6CC" });
    for (let a = 0; a <= 180; a += 10) {
      const [x, y] = direction(a);
      const long = a % 30 === 0 ? 0.2 : 0.11;
      const tick = kit.box(
        [long, 0.02, 0.01],
        ticks,
        [x * (ROUND - long / 2), y * (ROUND - long / 2), 0],
        board,
      );
      tick.rotation.z = (a * Math.PI) / 180;
    }
    const normal = dashes(kit, RAY.normal, { parent: board });
    const inward = beam(kit, RAY.red, { parts: 1, parent: board });
    const outward = beam(kit, RAY.orange, { parts: 1, parent: board });
    const flying = sparks(kit, "#FFC9A0", 3, 0.28, board);
    const torch = pointer(kit, RAY.red, board);
    const arcs = [
      angle(kit, RAY.red, 0.02, board),
      angle(kit, RAY.orange, 0.02, board),
    ];
    const iName = tag(kit, "i", RAY.red, undefined, board);
    const rName = tag(kit, "r", RAY.orange, undefined, board);
    kit.label("Normal", [0.55, ROUND + 0.2, 0], { parent: board });
    const flash = kit.halo("#FFD9C2", 0.5, [0, 0, 0], board);
    return ({ t, v, step }) => {
      board.rotation.y = mode === "plane" ? (v.p * Math.PI) / 180 : 0;
      const from = direction(90 + v.i);
      const to = direction(90 - v.i);
      const start = along([0, 0], from, ROUND - 0.15);
      const end = along([0, 0], to, ROUND + 0.15);
      normal([0, 0], [0, ROUND + 0.1]);
      inward([start, [0, 0]]);
      outward([[0, 0], end]);
      flying([start, [0, 0], end], t * 0.4);
      torch.aim(start, [-from[0], -from[1]]);
      const marked = (step > 0 || mode === "plane") && v.i > 4;
      arcs[0]([0, 0], 0.85, 90, 90 + v.i, marked);
      arcs[1]([0, 0], 0.85, 90 - v.i, 90, marked);
      const half = v.i / 2;
      iName(
        along([0, 0], direction(90 + half), 1.2),
        marked,
        `i = ${num(v.i, 0)}°`,
      );
      rName(
        along([0, 0], direction(90 - half), 1.2),
        marked,
        `r = ${num(v.i, 0)}°`,
      );
      flash.scale.setScalar(0.5 + 0.08 * Math.sin(t * 8));
    };
  },
};

export default function LaserAndMirror() {
  return <Stage lab={lab} />;
}
