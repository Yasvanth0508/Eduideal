"use client";

import React from "react";
import * as THREE from "three";
import { Stage, type Lab, type V3 } from "../../shared/lab";
import {
  CH,
  charged,
  dipoleLines,
  directions,
  fieldAt,
  fieldLines,
  follow,
  plus,
  size,
  times,
  type Source,
} from "../../shared/charges";

const O: V3 = [0, 2.15, 0];
const HALF = 1.25;
const left: V3 = [-HALF, O[1], 0];
const right: V3 = [HALF, O[1], 0];
const outside = (p: V3) =>
  Math.abs(p[0]) > 3.7 || p[1] < 0.12 || p[1] > 4.35 || Math.abs(p[2]) > 2.3;

const lab: Lab = {
  title: "Field Lines in Space",
  badge: "From + to −, never crossing",
  night: "storm",
  view: { position: [0.7, 3.6, 8.7], target: [0, 2.1, 0] },
  modes: [
    {
      id: "one",
      label: "One charge",
      steps: [
        {
          title: "Positive charge",
          text: "The lines start at the charge and run straight out to infinity, in all directions of space. Turn the picture with your finger.",
        },
        {
          title: "Negative charge",
          text: "Here the lines come from infinity and end at the charge.",
        },
        {
          title: "Close together means strong",
          text: "Compare the two equal rings. Many lines pass through the ring near the charge and only a few through the far one. So the field is stronger near the charge.",
          view: { position: [1.8, 3, 7.4], target: [0.6, 2.1, 0] },
        },
      ],
      legend: [
        [CH.field, "Electric field line"],
        [CH.total, "Two equal rings"],
      ],
      takeaway: "Dense lines: strong field. Lines far apart: weak field.",
    },
    {
      id: "pair",
      label: "Two charges",
      steps: [
        {
          title: "Plus and minus",
          text: "The lines start at the positive charge and end at the negative one. They seem to pull the charges together like stretched rubber bands.",
        },
        {
          title: "Two equal charges",
          text: "The lines of two positive charges bend away from each other. They press against each other sideways, and this shows the repulsion. In the middle there is no field.",
        },
      ],
      legend: [
        [CH.field, "Electric field line"],
        [CH.plus, "Positive charge"],
        [CH.minus, "Negative charge"],
      ],
      takeaway: "Lines never cross and never form closed loops.",
    },
    {
      id: "cross",
      label: "Why they never cross",
      steps: [
        {
          title: "A forbidden picture",
          text: "Imagine two lines that cross. At the crossing point the field would have two directions at the same time.",
        },
        {
          title: "Only one direction",
          text: "But a test charge at this point feels only one total force. So there is only one direction, and only one line through each point.",
        },
      ],
      legend: [
        ["#FF7A7A", "Forbidden lines"],
        [CH.total, "The one true direction"],
      ],
      takeaway: "At each point the field has exactly one direction.",
    },
    {
      id: "metal",
      label: "At a conductor",
      steps: [
        {
          title: "Right angles",
          text: "A positive charge stands in front of a metal plate. The lines meet the metal at 90°. A slanted line would push the free electrons along the surface until it is upright again.",
        },
        {
          title: "Nothing inside",
          text: "The lines end at the negative charges on the surface. Inside the metal there is no field.",
        },
      ],
      legend: [
        [CH.field, "Electric field line"],
        [CH.electron, "Electrons on the surface"],
      ],
      takeaway: "Field lines are normal to the surface of a conductor.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.6, 3.6);
    if (mode === "cross") {
      const lines = fieldLines(kit, 2, {
        color: "#FF7A7A",
        radius: 0.035,
        heads: 4,
      });
      const one = fieldLines(kit, 1, {
        color: CH.total,
        radius: 0.035,
        heads: 4,
      });
      lines.draw("x", () =>
        [1, -1].map((side) =>
          Array.from({ length: 60 }, (_, i): V3 => {
            const x = (i / 59 - 0.5) * 6;
            return [x, O[1] + side * (0.42 * x - 0.02 * x * x * x), 0];
          }),
        ),
      );
      one.draw("y", () => [
        Array.from({ length: 60 }, (_, i): V3 => {
          const x = (i / 59 - 0.5) * 6;
          return [x, O[1] + 0.03 * x * x, 0];
        }),
      ]);
      const ways = [1, -1].map((side) =>
        kit.arrow(
          [0, O[1], 0.3],
          [1.2, O[1] + side * 0.5, 0.3],
          CH.force,
          0.05,
        ),
      );
      const truth = kit.arrow([0, O[1], 0.3], [1.4, O[1], 0.3], CH.total, 0.06);
      kit.ion("", "#FFFFFF", 0.13).position.set(0, O[1], 0.3);
      const word = kit.label("", [0, 3.7, 0]);
      return ({ t, step }) => {
        const wrong = step === 0;
        lines.lines.forEach((line) => (line.mesh.visible = wrong));
        lines.flow(t * 0.12, wrong);
        one.lines[0].mesh.visible = !wrong;
        one.flow(t * 0.12, !wrong);
        ways.forEach((way) => (way.visible = wrong));
        truth.visible = !wrong;
        word(
          wrong
            ? "Two directions at one point: impossible"
            : "One direction: allowed",
        );
      };
    }
    const bundle = fieldLines(kit, mode === "metal" ? 26 : 36, { heads: 3 });
    if (mode === "metal") {
      const X = 1.7;
      const at: V3 = [-0.9, O[1], 0];
      const ball = charged(kit, 0.36);
      ball.group.position.set(...at);
      ball.set(4);
      const plate = kit.box(
        [0.5, 3.7, 3],
        kit.material("#A9BACD", { roughness: 0.4 }),
        [X + 0.25, O[1], 0],
      );
      plate.userData.lift = -1.5;
      kit.label("Metal plate", [X + 0.55, 4.35, 0], { tone: "#A9BACD" });
      // The plate acts like a mirror charge behind its surface.
      const mirror: V3 = [2 * X - at[0], at[1], 0];
      const sources: Source[] = [
        { q: 1, at },
        { q: -1, at: mirror },
      ];
      const spots: V3[] = [];
      bundle.draw("metal", () =>
        directions(26).map((way) => {
          const path = follow(
            (p) => fieldAt(sources, p),
            plus(at, times(way, 0.36)),
            1,
            (p) => p[0] >= X || outside(p),
          );
          const end = path[path.length - 1];
          const onPlate =
            end[0] >= X - 0.02 &&
            Math.abs(end[1] - O[1]) < 1.8 &&
            Math.abs(end[2]) < 1.45;
          if (onPlate) spots.push([X - 0.05, end[1], end[2]]);
          return path;
        }),
      );
      spots.forEach((spot) => {
        const electron = kit.electron();
        electron.position.set(...spot);
      });
      return ({ t }) => bundle.flow(t * 0.16);
    }
    const balls = [charged(kit, 0.36), charged(kit, 0.36)];
    const rings = [0.95, 2.1].map((x) => {
      const loop = kit.mesh(
        new THREE.TorusGeometry(0.42, 0.025, 8, 48),
        new THREE.MeshBasicMaterial({ color: CH.total }),
        [O[0] + x, O[1], 0],
      );
      loop.rotation.y = Math.PI / 2;
      return loop;
    });
    return ({ t, step }) => {
      const single = mode === "one";
      const charges = single
        ? [step === 1 ? -1 : 1, 0]
        : [1, step === 0 ? -1 : 1];
      const at = single ? [O, right] : [left, right];
      balls.forEach((ball, i) => {
        ball.group.position.set(...at[i]);
        ball.group.visible = charges[i] !== 0;
        ball.set(charges[i] * 4);
      });
      rings.forEach((loop) => (loop.visible = single && step === 2));
      bundle.draw(`${mode}|${charges}|${step === 2}`, () => {
        const sources: Source[] = charges
          .map((q, i) => ({ q, at: at[i] }))
          .filter(({ q }) => q);
        const paths: V3[][] = [];
        const field = (p: V3) => fieldAt(sources, p);
        const stop = (p: V3) =>
          outside(p) ||
          sources.some(
            ({ q, at: s }) =>
              q < 0 && size([p[0] - s[0], p[1] - s[1], p[2] - s[2]]) < 0.36,
          );
        const starts = sources.filter(({ q }) => q > 0);
        for (const { at: s } of starts)
          for (const way of directions(30 / starts.length))
            paths.push(follow(field, plus(s, times(way, 0.37)), 1, stop));
        const sink = sources.find(({ q }) => q < 0);
        if (starts.length && sink) {
          return dipoleLines(starts[0].at, sink.at, 24, 0.36, outside);
        }
        if (!starts.length)
          for (const way of directions(30))
            paths.push(
              follow(
                (p) => times(field(p), -1),
                plus(sources[0].at, times(way, 0.37)),
                1,
                outside,
              ).reverse(),
            );
        return paths;
      });
      bundle.flow(t * 0.14);
    };
  },
};

export default function FieldLines() {
  return <Stage lab={lab} />;
}
