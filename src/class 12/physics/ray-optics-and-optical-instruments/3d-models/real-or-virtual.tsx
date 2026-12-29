"use client";

import React from "react";
import { clamp, num, smooth, Stage, type Lab } from "../../shared/lab";
import {
  along,
  axis,
  beam,
  candle,
  crystal,
  dashes,
  eye,
  lensShape,
  RAY,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 10 cm. */
const OBJECT = -3.1;
const LENS = -0.5;
const FOCUS = 1.2;
const TALL = 1.05;
const U = OBJECT - LENS;
const V = (U * FOCUS) / (U + FOCUS);
const SIZE = (V / U) * TALL;
const MIRROR = 0.55;

const lab: Lab = {
  title: "Real Image or Virtual Image?",
  badge: "Do the rays really meet?",
  night: true,
  view: { position: [-3.2, 3.3, 9.3], target: [0.1, 1.75, 0] },
  controls: [
    {
      id: "s",
      label: "Screen, distance from the lens",
      unit: "cm",
      min: 10,
      max: 38,
      step: 1,
      initial: 12,
      modes: ["real"],
    },
    {
      id: "b",
      label: "Screen behind the mirror",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["virtual"],
      display: (value) => (value ? "in place" : "away"),
    },
  ],
  readouts: (v, mode) =>
    mode === "real"
      ? [
          ["Sharp image at", `${num(V * 10, 0)} cm`],
          [
            "Picture on the screen",
            Math.abs(v.s / 10 - V) < 0.12 ? "sharp" : "blurred",
          ],
          ["Kind of image", "real, inverted"],
        ]
      : [
          ["Picture on the screen", v.b ? "nothing at all" : "no screen"],
          ["Kind of image", "virtual, erect"],
        ],
  modes: [
    {
      id: "real",
      label: "Real image",
      view: { position: [-6.4, 3.5, 6.9], target: [0.1, 1.75, 0] },
      steps: [
        {
          title: "Rays from one point",
          text: "The tip of the flame sends rays in all directions. The lens collects some of them. The screen stands too near, so the rays make only a blurred patch.",
          set: { s: 12 },
        },
        {
          title: "The rays really meet",
          text: "Move the screen. At 22 cm all rays from the tip come together in one point, and the picture becomes sharp. This is a real image. It stands upside down.",
          equation: "Rays really meet → real image",
          set: { s: 22 },
        },
        {
          title: "Behind the image",
          text: "Here the rays have already crossed and spread out again. The picture is blurred once more.",
          set: { s: 36 },
        },
      ],
      legend: [
        [RAY.sun, "Rays from the tip of the flame"],
        [RAY.image, "Image on the screen"],
      ],
      takeaway:
        "A real image can be caught on a screen. Cinema projectors and cameras use real images.",
    },
    {
      id: "virtual",
      label: "Virtual image",
      steps: [
        {
          title: "Look into a mirror",
          text: "The rays bounce off the mirror and enter the eye. The eye follows them straight back (dashed lines) and sees a candle behind the mirror.",
          equation: "Rays appear to meet → virtual image",
          set: { b: 0 },
        },
        {
          title: "Try to catch it",
          text: "Put a screen exactly at the place of the image. It stays dark. No light ever goes behind the mirror. The rays only appear to come from there.",
          set: { b: 1 },
        },
      ],
      legend: [
        [RAY.sun, "Real rays"],
        [RAY.image, "Extended rays, no light here"],
      ],
      takeaway:
        "A virtual image can be seen by the eye, but it can never be caught on a screen.",
    },
  ],
  build(kit, mode) {
    const y0 = 1.75;
    const screen = kit.group([0, y0, 0]);
    kit.box(
      [0.06, 2.9, 2.4],
      kit.material("#5F6E88"),
      [0.05, 0, 0],
      screen,
    ).userData.lift = -0.6;
    kit.box([0.5, 0.12, 1.4], kit.metal("#475569"), [0.05, -1.6, 0], screen);
    const screenName = tag(kit, "Screen");
    const object = candle(kit);
    const picture = candle(
      kit,
      true,
      undefined,
      mode === "real" ? "#FFE3B0" : RAY.image,
    );
    kit.label(
      "Object",
      mode === "real" ? [OBJECT, y0 + TALL + 0.35, 0] : [-1.7, y0 - 0.25, 0],
    );

    if (mode === "real") {
      axis(kit, -4, 3.9, y0);
      crystal(kit, lensShape(1 / 2.4, -1 / 2.4, 1.35), [LENS, y0, 0]);
      kit.cylinder(0.05, 0.45, kit.metal("#64748B"), [LENS, 0.2, 0]);
      kit.label("Lens", [LENS, y0 + 1.68, 0]);
      const rays = [1, 0.35, -0.35, -0.95].map((height) => ({
        height,
        line: beam(kit, RAY.sun, { parts: 2 }),
        run: sparks(kit, RAY.sun, 2, 0.24),
      }));
      const patch = kit.halo("#FFC35A", 1);
      patch.userData.lift = 0.5;
      const tip: P = [OBJECT, y0 + 0.82 * TALL];
      const meet: P = [LENS + V, y0 + 0.82 * SIZE];
      return ({ t, v }) => {
        const at = LENS + v.s / 10;
        screen.position.x = at;
        object.set(OBJECT, y0, TALL, true, t);
        rays.forEach(({ height, line, run }) => {
          const hit: P = [LENS, y0 + height];
          const way = towards(hit, meet);
          const end = along(hit, way, (at - LENS - 0.02) / way[0]);
          line([tip, hit, end]);
          run([tip, hit, end], t * 0.4 + height);
        });
        const off = Math.abs(at - LENS - V);
        const sharp = clamp(1 - off / 0.45);
        picture.fade(0.4 + 1.2 * sharp);
        picture.set(at - 0.03, y0, (SIZE * (at - LENS)) / V, sharp > 0.05, t);
        picture.group.scale.x = 0.08;
        picture.group.scale.z = 1.5;
        patch.visible = sharp < 0.95;
        patch.position.set(at - 0.06, y0 + (SIZE * 0.62 * (at - LENS)) / V, 0);
        patch.scale.setScalar(0.5 + off * 1.1);
        patch.material.opacity = 0.75 * (1 - sharp);
        screenName(
          [at + 0.1, y0 + 1.75],
          true,
          sharp > 0.7 ? "Sharp image" : "Blurred",
        );
      };
    }

    const place = -1.7;
    const back = 2 * MIRROR - place;
    kit.box([0.1, 3.1, 2.4], kit.metal("#D6E6F7"), [MIRROR + 0.05, y0, 0]);
    kit.box([0.08, 3.3, 2.6], kit.material("#7A5230"), [MIRROR + 0.14, y0, 0]);
    kit.label("Mirror", [MIRROR, y0 + 1.95, 0]);
    const look = eye(kit, [-3.5, y0 + 1.55, 0], 0.32);
    kit.label("Eye", [-3.5, y0 + 2.12, 0]);
    const tip: P = [place, y0 + 0.82 * TALL];
    const ghost: P = [back, tip[1]];
    const pairs = [0.12, -0.12].map((shift) => {
      const goal: P = [-3.28, y0 + 1.48 + shift];
      const way = towards(ghost, goal);
      const hit = along(ghost, way, (MIRROR - ghost[0]) / way[0]);
      return {
        goal,
        hit,
        line: beam(kit, RAY.sun, { parts: 2 }),
        run: sparks(kit, RAY.sun, 2, 0.24),
        extended: dashes(kit, RAY.image),
      };
    });
    const turn = towards(pairs[0].goal, ghost);
    look.rotation.z = Math.atan2(turn[1], turn[0]) + Math.PI;
    const imageName = tag(kit, "Image", RAY.image);
    let clock = 0;
    return ({ t, dt, v }) => {
      clock += dt;
      object.set(place, y0, TALL, true, t);
      const share = smooth(clock, 0, 1.6);
      pairs.forEach(({ goal, hit, line, run, extended }, i) => {
        line([tip, hit, goal], true, share);
        run([tip, hit, goal], t * 0.35 + i * 0.2, share > 0.95);
        extended(hit, ghost, share > 0.95);
      });
      picture.fade(0.85);
      picture.set(back, y0, TALL, share > 0.95, t);
      imageName([back, y0 + TALL + 0.35], share > 0.95);
      screen.visible = v.b > 0.03;
      screen.position.set(back + 0.12, y0 + (1 - v.b) * 2.6, 0);
      screenName([back + 0.2, y0 - 1.05], v.b > 0.9, "Screen: no light");
    };
  },
};

export default function RealOrVirtual() {
  return <Stage lab={lab} />;
}
