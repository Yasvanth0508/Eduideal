"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, wrap, type Lab, type V3 } from "../../shared/lab";
import { beam, RAY, span, tag, type P } from "../../shared/optics";
import { string } from "../../shared/waves";

const Y = 2.1;
const MOST = 25;
const lab: Lab = {
  title: "Huygens' Wavelet Machine",
  badge: "Every point is a new source",
  night: "lagoon",
  view: { position: [1.2, 3, 8.4], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Points on the wavefront",
      min: 3,
      max: MOST,
      step: 2,
      initial: 5,
      modes: ["plane", "curved"],
    },
  ],
  readouts: (v, mode) =>
    mode === "back"
      ? [
          ["Strength in forward direction", "maximum"],
          ["Strength in backward direction", "zero"],
        ]
      : [
          ["Radius of each wavelet", "r = ct"],
          ["Secondary sources drawn", num(v.n, 0)],
        ],
  modes: [
    {
      id: "plane",
      label: "Plane wavefront",
      steps: [
        {
          title: "Five points on AB",
          text: "AB is a plane wavefront. Huygens said: every point of it acts like a tiny new lamp. We draw five of these points.",
          set: { n: 5 },
        },
        {
          title: "Small waves grow",
          text: "Each point sends out a small round wave, a secondary wavelet. After the time t all wavelets have the same radius ct.",
          equation: "r = ct",
          set: { n: 5 },
        },
        {
          title: "Touch them all",
          text: "Draw the surface that touches all wavelets in front. This common tangent is the new wavefront A′B′. Then the same game starts again from there.",
          equation: "Common tangent = new wavefront",
          set: { n: 9 },
        },
        {
          title: "Every point counts",
          text: "In truth all points send out wavelets. With more points their front edge becomes a perfect flat surface.",
          set: { n: 25 },
        },
      ],
      legend: [
        [RAY.cyan, "Wavefront now"],
        [RAY.orange, "Secondary wavelets"],
        [RAY.white, "New wavefront"],
      ],
      takeaway:
        "Wavelets from every point, then the common tangent in front: this gives the next wavefront.",
    },
    {
      id: "curved",
      label: "Curved wavefront",
      steps: [
        {
          title: "Start from a curved wavefront",
          text: "This wavefront comes from the point O. Again every point sends out a wavelet of the radius ct.",
          set: { n: 9 },
        },
        {
          title: "A larger sphere",
          text: "The surface which touches all wavelets is again a sphere round O. Its radius has grown by ct.",
          equation: "New radius = old radius + ct",
          set: { n: 17 },
        },
      ],
      legend: [
        [RAY.cyan, "Wavefront now"],
        [RAY.orange, "Secondary wavelets"],
        [RAY.white, "New wavefront"],
      ],
      takeaway:
        "A spherical wavefront stays spherical and only becomes larger.",
    },
    {
      id: "back",
      label: "No wave backwards",
      steps: [
        {
          title: "Two tangents?",
          text: "Round wavelets also touch a second surface A″B″ behind them. Then light would run back to the lamp. Nobody has ever seen this backwave.",
        },
        {
          title: "Strong in front, zero behind",
          text: "The wavelets are not equally strong in all directions. They are strongest in front and have no strength at the back. Their shape here shows this strength.",
          equation: "Backward amplitude = 0",
        },
      ],
      legend: [
        [RAY.orange, "Secondary wavelets"],
        [RAY.white, "New wavefront"],
        [RAY.red, "Backwave, does not exist"],
      ],
      takeaway: "Only the forward tangent is a real wavefront.",
    },
  ],
  build(kit, mode) {
    const curved = mode === "curved";
    const back = mode === "back";
    const high = 1.15;
    const spread = 0.78;
    const centre = -2.9;
    /** Point of the wavefront number k. `u` runs from −1 to 1. */
    const point = (k: number, u: number, extra = 0): P => {
      if (!curved) return [(back ? 0 : -1.9 + k * 1.3) + extra, Y + u * high];
      const r = 1.3 + k * 1.15 + extra;
      return [centre + Math.cos(u * spread) * r, Y + Math.sin(u * spread) * r];
    };
    const now = string(kit, RAY.cyan, 0.045);
    const old = [0, 1].map(() => string(kit, "#2F7F9E", 0.026));
    const next = string(kit, RAY.white, 0.05);
    const ghost = string(kit, RAY.red, 0.03);
    const sources = Array.from({ length: MOST }, () => ({
      dot: kit.halo("#FFB35C", 0.34),
      ring: string(kit, RAY.orange, 0.017),
      ball: kit.mesh(
        new THREE.SphereGeometry(1, 26, 18),
        kit.material(RAY.orange, { opacity: 0.1 }),
      ),
    }));
    const arrows = Array.from({ length: 3 }, () =>
      beam(kit, RAY.sun, { parts: 1, radius: 0.018 }),
    );
    const letters = ["A", "B"].map((name) => tag(kit, name, RAY.cyan));
    const later = ["A′", "B′"].map((name) => tag(kit, name));
    const behind = ["A″", "B″"].map((name) => tag(kit, name, RAY.red));
    const ruler = span(kit, RAY.sun);
    const ct = tag(kit, "ct", RAY.sun);
    if (curved) {
      kit.halo(RAY.sun, 0.8, [centre, Y, 0]);
      kit.label("O", [centre, Y - 0.35, 0], { tone: RAY.sun });
    }
    const line = (f: (u: number) => P): V3[] =>
      Array.from({ length: 25 }, (_, i) => {
        const [x, y] = f(i / 12 - 1);
        return [x, y, 0];
      });
    return ({ t, v, step }) => {
      const pace = back ? 6 : 4.6;
      const turn = t / pace;
      const k = back ? 0 : Math.floor(turn) % 3;
      const g = wrap(turn);
      const full = curved ? 1.15 : 1.3;
      const r = full * Math.min(1, g / 0.62);
      const ready = g > 0.62;
      const count = back ? 7 : Math.round((v.n - 1) / 2) * 2 + 1;
      const shaped = back && step === 1;
      now.draw(line((u) => point(k, u)));
      old.forEach((front, n) =>
        front.draw(
          line((u) => point(n, u)),
          n < k,
        ),
      );
      next.draw(
        line((u) => point(k, u, r)),
        ready,
      );
      ghost.draw(
        line((u) => point(k, u, -r)),
        ready && back && !shaped,
      );
      sources.forEach(({ dot, ring, ball }, i) => {
        const shown = i < count;
        dot.visible = shown;
        ball.visible = shown && !shaped && r > 0.05 && count < 14;
        const u = count > 1 ? (2 * i) / (count - 1) - 1 : 0;
        const [x, y] = point(k, u);
        dot.position.set(x, y, 0.02);
        ball.position.set(x, y, 0);
        ball.scale.setScalar(Math.max(0.01, r));
        ring.draw(
          Array.from({ length: 37 }, (_, n): V3 => {
            const a = (n / 36) * Math.PI * 2;
            const size = shaped ? (r * (1 + Math.cos(a))) / 2 : r;
            return [x + Math.cos(a) * size, y + Math.sin(a) * size, 0];
          }),
          shown && r > 0.04,
        );
      });
      arrows.forEach((arrow, i) => {
        const u = [-0.5, 0, 0.5][i];
        const [ax, ay] = point(k, u);
        const [bx, by] = point(k, u, r);
        arrow(
          [
            [ax, ay, 0.04],
            [bx, by, 0.04],
          ],
          ready,
        );
      });
      letters.forEach((put, i) => {
        const [x, y] = point(k, i ? -1 : 1);
        put([x, y + (i ? -0.25 : 0.25), 0]);
      });
      later.forEach((put, i) => {
        const [x, y] = point(k, i ? -1 : 1, r);
        put([x + 0.1, y + (i ? -0.25 : 0.25), 0], ready);
      });
      behind.forEach((put, i) => {
        const [x, y] = point(k, i ? -1 : 1, -r);
        put([x, y + (i ? -0.25 : 0.25), 0], ready && back && !shaped);
      });
      const [x0, y0] = point(k, -1);
      const [x1] = point(k, -1, r);
      const show = r > 0.3 && !curved && step > 0 && !shaped;
      ruler([x0, y0 - 0.45, 0.05], [x1, y0 - 0.45, 0.05], show);
      ct([(x0 + x1) / 2, y0 - 0.7, 0.05], show);
    };
  },
};

export default function HuygensWavelets() {
  return <Stage lab={lab} />;
}
