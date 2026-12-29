"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  lineOfForce,
  num,
  Stage,
  vector,
  wrap,
  fieldLine,
  type Lab,
  type V3,
} from "../../shared/lab";
import { barMagnet, fieldRing, poleField } from "../../shared/magnets";
import { B_TONE, E_TONE } from "../../shared/waves";

const lab: Lab = {
  title: "Four Laws in Four Pictures",
  badge: "Maxwell's equations",
  view: { position: [1, 3.6, 8.8], target: [0, 2.05, 0] },
  controls: [
    {
      id: "q",
      label: "Charge q",
      unit: "nC",
      min: -3,
      max: 3,
      step: 1,
      initial: 2,
      modes: ["charge"],
    },
    {
      id: "x",
      label: "Move the closed surface",
      min: 0,
      max: 3,
      step: 0.1,
      initial: 0,
      modes: ["charge", "pole"],
      display: (value) =>
        value < 0.9 ? "around the source" : "beside the source",
    },
    {
      id: "f",
      label: "How fast the field changes",
      min: 0,
      max: 3,
      step: 0.25,
      initial: 1,
      modes: ["faraday", "maxwell"],
      display: (value) => (value < 0.1 ? "not at all" : `${num(value, 2)} ×`),
    },
  ],
  readouts: (v, mode) =>
    mode === "charge"
      ? [
          ["Charge inside the surface", v.x < 0.9 ? `${num(v.q, 0)} nC` : "0"],
          [
            "Total electric flux q/ε₀",
            v.x < 0.9 ? `${num((v.q * 1e-9) / 8.854e-12, 0)} V m` : "0",
          ],
        ]
      : mode === "pole"
        ? [["Total magnetic flux", "0, always"]]
        : mode === "faraday"
          ? [
              ["Cause", "changing magnetic field"],
              ["Effect", "electric field in circles"],
            ]
          : [
              ["Cause", "changing electric field"],
              ["Effect", "magnetic field in circles"],
            ],
  modes: [
    {
      id: "charge",
      label: "1 · Electric Gauss",
      steps: [
        {
          title: "Lines begin at charges",
          text: "Field lines start on a positive charge. Count all lines that leave the closed surface: their number tells the charge inside.",
          equation: "∮E·dS = q/ε₀",
          set: { q: 2, x: 0 },
        },
        {
          title: "A negative charge",
          text: "Now the lines run inwards and end on the charge.",
          set: { q: -2, x: 0 },
        },
        {
          title: "Charge outside",
          text: "Every line that enters the surface also leaves it. The total flux is zero.",
          equation: "q inside = 0",
          set: { q: 2, x: 2.4 },
        },
      ],
      legend: [
        [E_TONE, "Electric field lines"],
        ["#A5B4FC", "Closed surface"],
        [INK.positive, "Charge"],
      ],
      takeaway:
        "First law: electric charges are the sources of electric field lines.",
    },
    {
      id: "pole",
      label: "2 · Magnetic Gauss",
      steps: [
        {
          title: "Lines without an end",
          text: "Magnetic field lines are closed loops. Put the surface round one pole: as many lines enter through the magnet as leave outside.",
          equation: "∮B·dS = 0",
          set: { x: 0 },
        },
        {
          title: "Anywhere else",
          text: "Beside the magnet the result is the same: zero.",
          set: { x: 2.2 },
        },
      ],
      legend: [
        [B_TONE, "Magnetic field lines"],
        ["#A5B4FC", "Closed surface"],
      ],
      takeaway: "Second law: there are no single magnetic poles.",
    },
    {
      id: "faraday",
      label: "3 · Faraday",
      steps: [
        {
          title: "A changing magnetic field",
          text: "The magnetic field in the middle grows and shrinks. Around it an electric field runs in circles. It pushes the electrons round the ring.",
          equation: "∮E·dl = −dφ_B/dt",
          set: { f: 1 },
        },
        {
          title: "Change it faster",
          text: "The electric field gets stronger.",
          set: { f: 2.5 },
        },
        {
          title: "Keep it steady",
          text: "A steady magnetic field makes no electric field at all.",
          set: { f: 0 },
        },
      ],
      legend: [
        [B_TONE, "Changing magnetic field"],
        [E_TONE, "Electric field in circles"],
        [INK.electron, "Electrons"],
      ],
      takeaway: "Third law: a changing magnetic field makes an electric field.",
    },
    {
      id: "maxwell",
      label: "4 · Ampere-Maxwell",
      steps: [
        {
          title: "A changing electric field",
          text: "Now the electric field between two plates grows and shrinks. Around it a magnetic field runs in circles and turns the compass needles.",
          equation: "∮B·dl = μ₀ε₀ dφ_E/dt",
          set: { f: 1 },
        },
        {
          title: "The mirror image of Faraday",
          text: "Compare it with the third law: the two fields have changed their places. This symmetry makes electromagnetic waves possible.",
          set: { f: 2.5 },
        },
        {
          title: "Keep it steady",
          text: "A steady electric field makes no magnetic field.",
          set: { f: 0 },
        },
      ],
      legend: [
        [E_TONE, "Changing electric field"],
        [B_TONE, "Magnetic field in circles"],
      ],
      takeaway:
        "Fourth law: a current and also a changing electric field make a magnetic field.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 3);
    const Y = 2.15;
    const bubble = () => {
      const ball = kit.mesh(
        new THREE.SphereGeometry(1, 36, 24),
        kit.material("#A5B4FC", { opacity: 0.3 }),
        [0, Y, 0],
      );
      ball.renderOrder = 5;
      ball.userData.lift = 1.5;
      return ball;
    };
    if (mode === "charge") {
      const plus = kit.ion("+", INK.positive, 0.3);
      const minus = kit.ion("−", INK.negative, 0.3);
      plus.position.set(-0.6, Y, 0);
      minus.position.set(-0.6, Y, 0);
      const ways = Array.from({ length: 26 }, (_, i) => {
        // Evenly spread directions on a sphere.
        const y = 1 - (2 * (i + 0.5)) / 26;
        const a = i * 2.39996;
        const r = Math.sqrt(1 - y * y);
        return {
          way: [Math.cos(a) * r, y, Math.sin(a) * r] as V3,
          order: (i * 7) % 26,
          draw: vector(kit, E_TONE, 0.026),
        };
      });
      const ball = bubble();
      const word = kit.label("", [0, 4.25, 0], { tone: E_TONE });
      return ({ v }) => {
        const q = Math.round(v.q);
        plus.visible = q > 0;
        minus.visible = q < 0;
        ways.forEach(({ way, order, draw }) => {
          const on = order < Math.abs(q) * 8.67;
          const at = (r: number): V3 => [
            -0.6 + way[0] * r,
            Y + way[1] * r,
            way[2] * r,
          ];
          if (q > 0) draw(at(0.3), at(2), on);
          else draw(at(2), at(0.34), on);
        });
        const outside = v.x > 0.9;
        ball.position.x = -0.6 + v.x * 0.52;
        ball.scale.setScalar(outside ? 0.5 : 1.12);
        word(
          q === 0
            ? "No charge, no flux"
            : outside
              ? "In = out: total flux 0"
              : q > 0
                ? "All lines leave: flux positive"
                : "All lines enter: flux negative",
        );
      };
    }
    if (mode === "pole") {
      const stage = kit.group([-0.5, Y, 0]);
      barMagnet(kit, [0, 0, 0], [2, 0.5, 0.5], stage);
      const field = poleField(0.85);
      for (const degrees of [25, 55, 90, 125])
        for (const side of [1, -1]) {
          const a = (degrees * Math.PI) / 180;
          const points = fieldLine(
            field,
            [0.85 + Math.cos(a) * 0.14, side * Math.sin(a) * 0.14],
            (x, y) =>
              Math.hypot(x + 0.85, y) < 0.13 ||
              Math.abs(x) > 3.2 ||
              Math.abs(y) > 1.95,
            0.04,
            900,
          );
          lineOfForce(kit, points, B_TONE, {
            radius: 0.022,
            heads: [0.45],
            parent: stage,
          });
          const [ex, ey] = points[points.length - 1];
          if (Math.hypot(ex + 0.85, ey) > 0.2)
            lineOfForce(
              kit,
              points.map(([x, y]): V3 => [-x, y, 0]).reverse(),
              B_TONE,
              { radius: 0.022, heads: [0.55], parent: stage },
            );
        }
      for (const y of [-0.12, 0.12])
        vector(kit, "#93C5FD", 0.03, stage)([-0.85, y, 0.3], [0.85, y, 0.3]);
      const ball = bubble();
      const word = kit.label("", [0, 4.25, 0], { tone: B_TONE });
      return ({ v }) => {
        ball.position.x = -0.5 + 0.85 + v.x * 0.85;
        ball.position.y = Y + (v.x > 0.9 ? 0.55 : 0);
        ball.scale.setScalar(v.x > 0.9 ? 0.6 : 0.85);
        word("Lines in = lines out: total flux 0");
      };
    }
    const faraday = mode === "faraday";
    const cause = faraday ? B_TONE : E_TONE;
    const effect = faraday ? E_TONE : B_TONE;
    const spots: [number, number][] = [
      [0, 0],
      [0.42, 0],
      [-0.42, 0],
      [0.21, 0.36],
      [-0.21, 0.36],
      [0.21, -0.36],
      [-0.21, -0.36],
    ];
    const middle = spots.map(([x, z]) => ({
      x,
      z,
      draw: vector(kit, cause, 0.05),
    }));
    const rings = [
      { y: Y, r: 1.45 },
      { y: Y, r: 2.1 },
    ].map(({ y, r }) => ({
      r,
      ...fieldRing(kit, [0, y, 0], r, effect, undefined, 0.036),
    }));
    const parts = Array.from({ length: 14 }, () =>
      faraday ? kit.electron() : null,
    );
    if (faraday) {
      const wire = kit.mesh(
        new THREE.TorusGeometry(1.78, 0.05, 8, 60),
        kit.metal(INK.copper),
        [0, Y, 0],
      );
      wire.rotation.x = Math.PI / 2;
    } else {
      for (const side of [-1, 1]) {
        kit.cylinder(0.85, 0.09, kit.metal("#94A3B8"), [0, Y + side * 1.25, 0]);
      }
    }
    const needles = faraday
      ? []
      : Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          const group = kit.group([Math.cos(a) * 1.78, Y, -Math.sin(a) * 1.78]);
          for (const side of [1, -1]) {
            const half = kit.mesh(
              new THREE.ConeGeometry(0.075, 0.3, 10),
              kit.material(side > 0 ? INK.positive : "#CBD5E1"),
              [side * 0.15, 0, 0],
              group,
            );
            half.rotation.z = (-side * Math.PI) / 2;
          }
          return { a, group, turn: 0 };
        });
    const word = kit.label("", [0, 4.3, 0], { tone: effect });
    let phase = 0;
    let run = 0;
    return ({ dt, t, v }) => {
      phase += dt * v.f * 1.5;
      const level = 0.62 + 0.38 * Math.sin(phase);
      const change = v.f < 0.1 ? 0 : Math.cos(phase) * v.f;
      const tall = faraday ? 1.35 : 1.05;
      middle.forEach(({ x, z, draw }) =>
        draw([x, Y - level * tall, z], [x, Y + level * tall, z]),
      );
      const sense = faraday ? -Math.sign(change) : Math.sign(change);
      const strong = clamp(Math.abs(change) / 2.4);
      rings.forEach(({ group, turn, material }) => {
        turn(strong > 0.05 ? sense : 0);
        material.color.set(effect);
        group.scale.set(1, 1, 1);
      });
      // Electrons are pushed against the electric field.
      run = wrap(run - sense * strong * dt * 0.16);
      parts.forEach((ball, i) => {
        const a = (run + i / 14) * Math.PI * 2;
        ball?.position.set(Math.cos(a) * 1.78, Y, -Math.sin(a) * 1.78);
      });
      needles.forEach((needle) => {
        const { a, group } = needle;
        // Along the ring when a field is there, otherwise all to the same side.
        const wanted = a + (sense > 0 ? Math.PI / 2 : -Math.PI / 2);
        const goal = strong > 0.05 ? wanted : 0.4;
        const gap = Math.atan2(
          Math.sin(goal - needle.turn),
          Math.cos(goal - needle.turn),
        );
        needle.turn += gap * Math.min(1, dt * 6);
        group.rotation.y = needle.turn + Math.sin(t * 7 + a) * 0.03;
      });
      word(
        strong < 0.05
          ? "Steady field: no circles"
          : change > 0
            ? "Field grows"
            : "Field shrinks",
      );
    };
  },
};

export default function FourLaws() {
  return <Stage lab={lab} />;
}
