"use client";

import React from "react";
import { num, smooth, Stage, type Lab } from "../../shared/lab";
import {
  axis,
  beam,
  candle,
  dashes,
  dish,
  mark,
  RAY,
  sag,
  towards,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 10 cm. */
const TALL = 0.75;
const HALF = 1.75;
const image = (u: number, f: number) => (u * f) / (u - f);
const far = (u: number, f: number) => Math.abs(u - f) < 0.4;
const focal = (mode: string) => (mode === "convex" ? 15 : -15);

const lab: Lab = {
  title: "Mirror Bench",
  badge: "1/f = 1/v + 1/u",
  night: true,
  view: { position: [-2.4, 3.1, 9.9], target: [0, 1.9, 0] },
  controls: [
    {
      id: "u",
      label: "Object distance from the mirror",
      unit: "cm",
      min: 6,
      max: 48,
      step: 1,
      initial: 42,
    },
  ],
  readouts: (v, mode) => {
    const f = focal(mode);
    const u = -v.u;
    const distant = far(u, f);
    const at = image(u, f);
    const m = -at / u;
    return [
      ["u and f", `${num(u, 0)} cm, ${f > 0 ? "+" : ""}${f} cm`],
      [
        "Image distance v",
        distant ? "infinity" : `${at > 0 ? "+" : ""}${num(at, 1)} cm`,
      ],
      ["Magnification m = −v/u", distant ? "very large" : num(m, 2)],
      [
        "Image",
        distant
          ? "real, inverted, at infinity"
          : `${m < 0 ? "real, inverted" : "virtual, erect"}, ${
              Math.abs(Math.abs(m) - 1) < 0.03
                ? "same size"
                : Math.abs(m) > 1
                  ? "enlarged"
                  : "diminished"
            }`,
      ],
    ];
  },
  modes: [
    {
      id: "concave",
      label: "Concave mirror",
      steps: [
        {
          title: "Object beyond C",
          text: "Two rays leave the flame. The ray parallel to the axis is reflected through the focus F. The ray through F comes back parallel to the axis. Where they meet, a small inverted image stands.",
          equation: "1/f = 1/v + 1/u",
          set: { u: 42 },
        },
        {
          title: "Object at C",
          text: "At the centre of curvature, object and image are equally far away and equally large. The image is still inverted.",
          equation: "u = v = 2f,  m = −1",
          set: { u: 30 },
        },
        {
          title: "Object between C and F",
          text: "Come nearer. The image runs away beyond C and grows. It is real, so a screen can catch it.",
          set: { u: 23 },
        },
        {
          title: "Object at F",
          text: "Now the reflected rays are parallel. They meet only at infinity. A head light works in this way.",
          equation: "u = f  →  v = ∞",
          set: { u: 15 },
        },
        {
          title: "Object inside F",
          text: "The reflected rays spread out. Extend them backwards (dashed) and they seem to come from behind the mirror. The image is virtual, erect and enlarged, as in a shaving mirror.",
          equation: "m > 0: virtual and erect",
          set: { u: 8 },
        },
      ],
      legend: [
        [RAY.sun, "Ray parallel to the axis"],
        [RAY.green, "Ray through the focus"],
        [RAY.image, "Image and extended rays"],
      ],
      takeaway:
        "The nearer the object comes to the focus, the larger and farther the image. Inside the focus the image jumps behind the mirror.",
    },
    {
      id: "convex",
      label: "Convex mirror",
      steps: [
        {
          title: "Far object",
          text: "The mirror bulges towards the light and spreads the rays. Extended backwards, they meet behind the mirror. There we see a small erect image.",
          equation: "1/f = 1/v + 1/u, f positive",
          set: { u: 42 },
        },
        {
          title: "Come nearer",
          text: "The image grows a little and moves towards the pole. But it always stays between the pole and the focus.",
          set: { u: 20 },
        },
        {
          title: "Very near",
          text: "Even here the image is smaller than the object, virtual and erect. No position gives a real image of an object.",
          equation: "0 < m < 1 always",
          set: { u: 8 },
        },
      ],
      legend: [
        [RAY.sun, "Ray parallel to the axis"],
        [RAY.green, "Ray aimed at the focus"],
        [RAY.image, "Image and extended rays"],
      ],
      takeaway:
        "A convex mirror always gives a small, erect, virtual image. So it shows a wide view in a small mirror.",
    },
  ],
  build(kit, mode) {
    const f = focal(mode) / 10;
    const pole = mode === "convex" ? 1.35 : 2.55;
    const y0 = 1.95;
    dish(kit, 2 * f, HALF, [pole, y0, 0]);
    axis(kit, -4.4, 4.6, y0);
    kit.box([0.5, 0.2, 0.9], kit.metal("#64748B"), [
      pole + sag(1 / (2 * f), HALF),
      0.1,
      -0.3,
    ]);
    mark(kit, "P")(pole + 0.04, y0);
    mark(kit, "F", RAY.sun)(pole + f, y0);
    mark(kit, "C", RAY.violet)(pole + 2 * f, y0);
    const object = candle(kit);
    const picture = candle(kit, true);
    const objectName = kit.group();
    kit.label("Object", [0, 0, 0], { parent: objectName });
    const imageName = kit.group();
    kit.label("Image", [0, 0, 0], { parent: imageName, tone: RAY.image });
    const inward = [
      beam(kit, RAY.sun, { parts: 1 }),
      beam(kit, RAY.green, { parts: 1 }),
    ];
    const outward = [
      beam(kit, RAY.sun, { parts: 1 }),
      beam(kit, RAY.green, { parts: 1 }),
    ];
    const behind = [dashes(kit, RAY.image), dashes(kit, RAY.image)];
    let clock = 0;
    let before = -1;
    return ({ t, dt, v, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const u = -v.u / 10;
      const v0 = far(u * 10, f * 10) ? NaN : image(u, f);
      const distant = Number.isNaN(v0);
      const m = distant ? 0 : -v0 / u;
      const top: P = [pole + u, y0 + TALL];
      object.set(pole + u, y0, TALL, true, t);
      objectName.position.set(pole + u, y0 + TALL + 0.35, 0);
      // The drawing uses the plane through the pole, as the formula does.
      const tip: P = [pole + (distant ? 0 : v0), y0 + TALL * m];
      // A ray that would miss the mirror is replaced by the ray to the pole.
      const low = distant || Math.abs(TALL * m) > HALF ? 0 : TALL * m;
      const strikes = [TALL, low];
      const real = !distant && v0 < 0;
      strikes.forEach((height, i) => {
        const shown = Math.abs(height) < HALF + 0.1;
        // The ray stops at the curved silver, a little before the pole plane.
        const bow = sag(1 / (2 * f), height);
        const part = 1 - bow / u;
        const hit: P = [pole + bow, y0 + TALL + (height - TALL) * part];
        const way: P = distant
          ? towards([pole, y0 + TALL], [pole + f, y0])
          : real
            ? towards(hit, tip)
            : towards(tip, hit);
        const first = smooth(clock, 0.1 + i * 0.5, 1 + i * 0.5);
        const second = smooth(clock, 1 + i * 0.5, 2 + i * 0.5);
        inward[i]([top, hit], shown, first);
        const reach = way[0] < 0 ? Math.min(7, (4.5 + pole) / -way[0]) : 3;
        const stop = Math.min(
          reach,
          way[1] < 0
            ? (hit[1] - 0.05) / -way[1]
            : (4.35 - hit[1]) / (way[1] || 1e-6),
        );
        outward[i](
          [hit, [hit[0] + way[0] * stop, hit[1] + way[1] * stop]],
          shown,
          second,
        );
        behind[i](hit, tip, shown && !distant && !real && second > 0.8);
      });
      const ready = smooth(clock, 1.9, 2.6);
      const height = TALL * m * ready;
      const seen = !distant && Math.abs(v0) < 7 && ready > 0.02;
      picture.set(pole + (seen ? v0 : 0), y0, height, seen, t);
      imageName.visible = seen;
      imageName.position.set(tip[0], tip[1] + (m < 0 ? -0.32 : 0.35), 0);
    };
  },
};

export default function MirrorBench() {
  return <Stage lab={lab} />;
}
