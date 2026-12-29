"use client";

import React from "react";
import { ATOM, nucleus, ring, shine, trace } from "../../shared/atom";
import { clamp, column, num, Stage, type Lab, type V3 } from "../../shared/lab";

const LONG = Math.PI * 2 * 1.75;
const HIGH = 0.42;
const fits = (n: number) => Math.abs(n - Math.round(n)) < 0.03;
/** What is left of the wave after twelve turns that overlap. */
const left = (n: number) => {
  const turns = 12;
  const below = Math.sin(Math.PI * n);
  if (Math.abs(below) < 1e-3) return 1;
  return Math.abs(Math.sin(Math.PI * n * turns) / (turns * below));
};
const lab: Lab = {
  title: "The Electron Wave",
  badge: "2πr = nλ",
  night: "space",
  view: { position: [0.6, 4.5, 8], target: [0.3, 1.75, 0] },
  controls: [
    {
      id: "n",
      label: "Waves in the orbit",
      min: 1,
      max: 6,
      step: 0.1,
      initial: 4,
    },
    {
      id: "b",
      label: "Bend the string to a circle",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 100,
    },
  ],
  readouts: (v) => [
    ["Circumference ÷ λ", num(v.n, 1)],
    ["The wave", fits(v.n) ? "closes on itself" : "does not fit"],
    ["Orbit", fits(v.n) ? "allowed" : "not allowed"],
  ],
  modes: [
    {
      id: "wave",
      label: "Wave in an orbit",
      steps: [
        {
          title: "Start with a string",
          text: "An electron is also a wave. On a string we can see it easily: here are exactly 4 waves.",
          view: { position: [0, 3.4, 13.4], target: [-0.4, 1.9, 0] },
          set: { n: 4, b: 0 },
        },
        {
          title: "Bend it to a circle",
          text: "Now join both ends around the nucleus. The end of the wave meets its beginning. The wave closes on itself.",
          equation: "2πr = nλ",
          set: { n: 4, b: 100 },
        },
        {
          title: "Now it does not fit",
          text: "With 4.5 waves the end does not meet the beginning. Turn after turn the wave works against itself and dies out.",
          set: { n: 4.5, b: 100 },
        },
        {
          title: "Only whole numbers survive",
          text: "Five waves fit again. With λ = h/mv this gives exactly Bohr's second postulate.",
          equation: "mvr = nh / 2π",
          set: { n: 5, b: 100 },
        },
        {
          title: "The first orbit",
          text: "In the smallest orbit there is just one wave around the nucleus.",
          set: { n: 1, b: 100 },
        },
      ],
      legend: [
        ["#FFD75E", "Electron wave"],
        ["#7FB4FF", "The next turns"],
        [ATOM.forbidden, "Gap: the wave does not fit"],
        [ATOM.proton, "Nucleus"],
      ],
      takeaway:
        "An orbit is allowed only if a whole number of electron waves fits into it.",
    },
  ],
  build(kit) {
    const world = kit.group([-0.5, 1.7, 0]);
    const core = nucleus(kit, 1, 0, 0.16, world, 6);
    const base = trace(kit, "#7FB4FF", 0.012, 0.6, world);
    const later = [0, 1].map(() => trace(kit, "#7FB4FF", 0.015, 0.45, world));
    const glow = trace(kit, "#FFD75E", 0.085, 0.2, world);
    const main = trace(kit, "#FFE48A", 0.034, 1, world);
    const gap = trace(kit, ATOM.forbidden, 0.045, 1, world);
    const good = ring(kit, 1.75, ATOM.allowed, {
      parent: world,
      thick: 0.03,
      opacity: 0.7,
    });
    const ends = [0, 1].map(() => {
      const halo = kit.halo(ATOM.forbidden, 0.5, [0, 0, 0], world);
      halo.userData.lift = 0.6;
      return halo;
    });
    const side = kit.group();
    const strength = column(kit, [3.5, 0.25, 0], 2.7, "#FFD75E", 0.21, side);
    kit.label("Wave after", [3.5, 3.55, 0], { parent: side });
    kit.label("many turns", [3.5, 3.25, 0], { parent: side });
    const word = kit.label("", [-0.5, 3.5, 0]);
    // Marks between the waves of the straight string.
    const posts = Array.from({ length: 7 }, () => {
      const post = kit.box(
        [0.02, 0.9, 0.02],
        shine("#5B7199"),
        [0, 0, 0],
        world,
      );
      return post;
    });
    return ({ t, v }) => {
      const bend = clamp(v.b / 100, 0.002, 1);
      const curve = (bend * Math.PI * 2) / LONG;
      const fit = fits(v.n);
      const rest = left(v.n);
      /** Place at the length s, measured from the front of the circle. */
      const place = (s: number, up: number): V3 => {
        const flat = Math.sin(curve * s) / curve;
        const deep = (1 - Math.cos(curve * s)) / curve;
        return [flat, up, 1.75 * bend - deep];
      };
      const swing = Math.cos(t * 3.2);
      const wave = (turn: number, count: number, size: number) =>
        Array.from({ length: count + 1 }, (_, i) => {
          const u = i / count;
          const phase = (u + turn) * v.n * Math.PI * 2;
          return place((u - 0.5) * LONG, Math.sin(phase) * swing * HIGH * size);
        });
      const points = wave(0, 150, 1);
      main.draw(points);
      glow.draw(points, fit);
      glow.paint.opacity = 0.16 + 0.07 * Math.sin(t * 3);
      base.draw(
        Array.from({ length: 61 }, (_, i) => place((i / 60 - 0.5) * LONG, 0)),
      );
      const closed = v.b > 97;
      later.forEach((line, i) =>
        line.draw(wave(i + 1, 120, 0.94 - i * 0.1), closed && !fit),
      );
      const first = points[0];
      const last = points[points.length - 1];
      const open = closed && !fit && Math.abs(first[1] - last[1]) > 0.02;
      gap.draw(
        [first, [first[0], (first[1] + last[1]) / 2, first[2]], last],
        open,
      );
      ends.forEach((halo, i) => {
        halo.visible = closed && !fit;
        halo.position.set(...(i ? last : first));
      });
      good.visible = closed && fit;
      core.scale.setScalar(clamp((bend - 0.4) * 2.2, 0.001, 1));
      core.visible = bend > 0.42;
      posts.forEach((post, i) => {
        post.visible = v.b < 3 && i <= v.n + 0.01;
        post.position.set((i / v.n - 0.5) * LONG, 0, 0);
      });
      side.visible = closed;
      strength(rest);
      word(
        !closed
          ? `${num(v.n, 1)} waves on a string`
          : fit
            ? `n = ${num(v.n, 0)}: the wave closes`
            : `${num(v.n, 1)} waves: does not fit`,
      );
    };
  },
};

export default function StandingWave() {
  return <Stage lab={lab} />;
}
