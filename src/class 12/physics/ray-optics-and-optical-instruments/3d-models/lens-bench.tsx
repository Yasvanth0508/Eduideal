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
  lensShape,
  mark,
  RAY,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 10 cm. */
const TALL = 0.85;
const HALF = 1.55;
const image = (u: number, f: number) => (u * f) / (u + f);
const focal = (mode: string) => (mode === "concave" ? -15 : 15);
const far = (u: number, f: number) => Math.abs(u + f) < 0.4;

const lab: Lab = {
  title: "Lens Bench",
  badge: "1/f = 1/v − 1/u",
  night: true,
  view: { position: [-0.9, 3, 10.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "u",
      label: "Object distance from the lens",
      unit: "cm",
      min: 6,
      max: 42,
      step: 1,
      initial: 38,
    },
  ],
  readouts: (v, mode) => {
    const f = focal(mode);
    const u = -v.u;
    const distant = far(u, f);
    const at = image(u, f);
    const m = at / u;
    return [
      ["u and f", `${num(u, 0)} cm, ${f > 0 ? "+" : ""}${f} cm`],
      [
        "Image distance v",
        distant ? "infinity" : `${at > 0 ? "+" : ""}${num(at, 1)} cm`,
      ],
      ["Magnification m = v/u", distant ? "very large" : num(m, 2)],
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
      id: "convex",
      label: "Convex lens",
      steps: [
        {
          title: "Object beyond 2F",
          text: "The ray parallel to the axis is bent through the focus F. The ray through the centre O goes straight on. They meet and form a small inverted image. A camera works like this.",
          equation: "1/f = 1/v − 1/u",
          set: { u: 38 },
        },
        {
          title: "Object at 2F",
          text: "Object and image are equally far from the lens and equally large.",
          equation: "|u| = v = 2f,  m = −1",
          set: { u: 30 },
        },
        {
          title: "Object between 2F and F",
          text: "The image moves away beyond 2F and becomes larger than the object. A projector uses this position.",
          set: { u: 24 },
        },
        {
          title: "Object at F",
          text: "The rays leave the lens parallel to each other. They meet only at infinity.",
          equation: "|u| = f  →  v = ∞",
          set: { u: 15 },
        },
        {
          title: "Object inside F",
          text: "The rays spread out. The eye extends them backwards and sees a large erect image on the same side as the object. This is a magnifying glass.",
          equation: "m > 0: virtual and erect",
          set: { u: 9 },
        },
      ],
      legend: [
        [RAY.sun, "Ray parallel to the axis"],
        [RAY.green, "Ray through the centre O"],
        [RAY.image, "Image and extended rays"],
      ],
      takeaway:
        "Outside F a convex lens gives a real, inverted image. Inside F it is virtual, erect and enlarged.",
    },
    {
      id: "concave",
      label: "Concave lens",
      steps: [
        {
          title: "Far object",
          text: "The parallel ray is bent outwards, as if it came from the focus on the object's side. Extended backwards, the rays meet on that side. The image is small, erect and virtual.",
          equation: "f negative",
          set: { u: 38 },
        },
        {
          title: "Nearer",
          text: "The image grows a little and moves towards the lens, but it always stays between F and the lens.",
          set: { u: 20 },
        },
        {
          title: "Very near",
          text: "Even now the image is smaller than the object. A concave lens never gives a real image of an object.",
          equation: "0 < m < 1 always",
          set: { u: 9 },
        },
      ],
      legend: [
        [RAY.sun, "Ray parallel to the axis"],
        [RAY.green, "Ray through the centre O"],
        [RAY.image, "Image and extended rays"],
      ],
      takeaway:
        "A concave lens always gives a virtual, erect and diminished image.",
    },
  ],
  build(kit, mode) {
    const f = focal(mode) / 10;
    const y0 = 1.95;
    const at = mode === "concave" ? 0.7 : -0.15;
    const bow = mode === "concave" ? -0.2 : 0.33;
    axis(kit, -4.6, 4.7, y0);
    crystal(kit, lensShape(bow, -bow, HALF), [at, y0, 0], { opacity: 0.26 });
    kit.box([0.5, 0.16, 0.8], kit.metal("#475569"), [at, 0.1, 0]);
    kit.cylinder(0.05, 0.28, kit.metal("#64748B"), [at, 0.28, 0]);
    mark(kit, "O")(at, y0);
    for (const side of [-1, 1]) {
      mark(kit, "F", RAY.sun)(at + side * Math.abs(f), y0);
      mark(kit, "2F", RAY.violet)(at + 2 * side * Math.abs(f), y0);
    }
    const object = candle(kit);
    const picture = candle(kit, true);
    const objectName = tag(kit, "Object");
    const imageName = tag(kit, "Image", RAY.image);
    const rays = [RAY.sun, RAY.green].map((tone) => ({
      inward: beam(kit, tone, { parts: 1 }),
      outward: beam(kit, tone, { parts: 1 }),
      run: sparks(kit, tone, 3, 0.24),
      behind: dashes(kit, RAY.image),
    }));
    let clock = 0;
    let before = -1;
    return ({ t, dt, v, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const u = -v.u / 10;
      const distant = far(u * 10, f * 10);
      const goal = distant ? NaN : image(u, f);
      const m = distant ? 0 : goal / u;
      const top: P = [at + u, y0 + TALL];
      const tip: P = [at + (distant ? 0 : goal), y0 + TALL * m];
      const real = !distant && goal > 0;
      object.set(at + u, y0, TALL, true, t);
      objectName([at + u, y0 + TALL + 0.35]);
      rays.forEach(({ inward, outward, run, behind }, i) => {
        const hit: P = [at, y0 + (i ? 0 : TALL)];
        const way = distant
          ? towards(top, [at, y0])
          : real
            ? towards(hit, tip)
            : towards(tip, hit);
        const reach = Math.min(
          (4.6 - hit[0]) / way[0],
          way[1] < 0 ? (hit[1] - 0.06) / -way[1] : 9,
          way[1] > 0 ? (4.3 - hit[1]) / way[1] : 9,
        );
        const end = along(hit, way, reach);
        const first = smooth(clock, 0.1 + i * 0.4, 0.9 + i * 0.4);
        const second = smooth(clock, 0.9 + i * 0.4, 1.8 + i * 0.4);
        inward([top, hit], true, first);
        outward([hit, end], true, second);
        run([top, hit, end], t * 0.25 + i * 0.1, second > 0.95);
        behind(hit, tip, !distant && !real && second > 0.85);
      });
      const ready = smooth(clock, 1.8, 2.4);
      const seen = !distant && Math.abs(goal) < 6 && ready > 0.02;
      picture.set(
        at + (seen ? goal : 0),
        y0,
        clamp(TALL * m, -3, 3) * ready,
        seen,
        t,
      );
      imageName(
        [tip[0], clamp(tip[1] + (m < 0 ? -0.32 : 0.35), 0.25, 4.3)],
        seen,
      );
    };
  },
};

export default function LensBench() {
  return <Stage lab={lab} />;
}
