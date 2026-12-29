"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  noise,
  num,
  plot,
  Stage,
  vector,
  winding,
  type Lab,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const HC = 250;
const TOP = 1000;
const BS = 1.2;
const K = Math.log((1 + 0.8 / BS) / (1 - 0.8 / BS)) / 2 / HC; // retentivity 0.8 T
const upper = (h: number) => BS * Math.tanh((h + HC) * K);
const lower = (h: number) => BS * Math.tanh((h - HC) * K);
/** One tour: 0–20 first magnetisation, then once round the closed loop. */
const state = (u: number): { h: number; b: number; leg: number } => {
  if (u <= 20) {
    const h = (u / 20) * TOP;
    const tip = upper(TOP);
    // First curve starts at the origin and joins the loop at A.
    const b =
      tip *
      (Math.tanh((h / TOP) * 2.6 - 1.05 + 1.05 * (1 - h / TOP) ** 1.5) /
        Math.tanh(1.55));
    return { h, b: h < 1 ? 0 : Math.max(0, b), leg: 0 };
  }
  if (u <= 60) {
    const h = TOP - ((u - 20) / 40) * 2 * TOP;
    return { h, b: upper(h), leg: h > 0 ? 1 : h > -HC ? 2 : 3 };
  }
  const h = -TOP + ((u - 60) / 40) * 2 * TOP;
  return { h, b: lower(h), leg: h < 0 ? 4 : 5 };
};
const NAMES = [
  "O → A: magnetising",
  "A → B: switching off",
  "B → C: reverse current",
  "C → D: reverse saturation",
  "D → E: switching off again",
  "E → A: back to saturation",
];

const lab: Lab = {
  title: "Walk Around the Hysteresis Loop",
  badge: "B lags behind H",
  view: { position: [0.3, 3, 9.3], target: [0, 1.95, 0] },
  controls: [
    {
      id: "u",
      label: "Follow the cycle",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: ({ u }) => {
    const { h, b, leg } = state(u);
    return [
      ["Part of the cycle", NAMES[leg]],
      ["Magnetising intensity H", `${num(h, 0)} A/m`],
      ["Field in the iron B", `${num(b, 2)} T`],
    ];
  },
  modes: [
    {
      id: "loop",
      label: "One full cycle",
      steps: [
        {
          title: "O: not magnetised",
          text: "The sample sits in a coil. No current flows and its domains point in all directions.",
          set: { u: 0 },
        },
        {
          title: "A: saturation",
          text: "Raise the current. B climbs and then hardly grows any more, because all domains are in line.",
          set: { u: 20 },
        },
        {
          title: "B: retentivity",
          text: "Switch the current off. H is zero, but B is not. The iron has become a magnet.",
          equation: "H = 0, B = retentivity",
          set: { u: 40 },
        },
        {
          title: "C: coercivity",
          text: "Reverse the current. Only at this reverse H does B become zero.",
          equation: "B = 0, H = coercivity",
          set: { u: 45 },
        },
        {
          title: "D: saturation the other way",
          text: "A stronger reverse current lines up all domains in the opposite direction.",
          set: { u: 60 },
        },
        {
          title: "E and back to A",
          text: "Switch off and reverse again. The curve closes. Its area is the energy that becomes heat in every cycle.",
          set: { u: 100 },
        },
      ],
      legend: [
        [INK.voltage, "B–H curve"],
        [INK.gold, "Present state"],
        [POLE.N, "Domains along +H"],
        [INK.current, "Current in the coil"],
      ],
      takeaway:
        "Retentivity is the B that remains at H = 0. Coercivity is the reverse H that removes it.",
    },
  ],
  build(kit) {
    kit.shadow(-2.35, 0, 3.8, 2.4);
    const stage = kit.group([-2.35, 2.2, 0]);
    kit.mesh(
      winding(0.98, 3.1, 8, 0.05),
      kit.metal(INK.copper),
      [0, 0, 0],
      stage,
    );
    const bar = kit.box(
      [3.1, 1.1, 0.7],
      kit.material("#94A3B8", { opacity: 0.55 }),
      [0, 0, 0],
      stage,
    );
    bar.renderOrder = 1;
    bar.userData.lift = -1.5;
    const atoms = Array.from({ length: 24 }, (_, i) => ({
      x: -1.3 + (i % 8) * 0.37,
      y: -0.34 + Math.floor(i / 8) * 0.34,
      start:
        noise(Math.floor((i % 8) / 2) + Math.floor(i / 16) * 4, 3) *
          Math.PI *
          2 -
        Math.PI,
      turn: 0.7 + noise(i, 6) * 0.6,
      draw: vector(kit, POLE.N, 0.03, stage),
    }));
    const current = vector(kit, INK.current, 0.06, stage);
    const tag = kit.label("", [-2.35, 0.55, 0.4], { tone: INK.current });
    const graph = plot(
      kit,
      [-0.15, 0.6, 0],
      3.9,
      3.1,
      ["H (A/m)", "B (T)"],
      [-TOP * 1.08, TOP * 1.08],
      [-1.35, 1.35],
    );
    const thin = (
      points: [number, number][],
      color: string,
      radius: number,
    ) => {
      const curve = new THREE.CatmullRomCurve3(
        points.map(([h, b]) => new THREE.Vector3(...graph.place(h, b))),
      );
      return kit.mesh(
        new THREE.TubeGeometry(curve, 90, radius, 7, false),
        kit.material(color, { roughness: 0.4 }),
        [0, 0, 0],
        graph.group,
      );
    };
    const span = Array.from({ length: 41 }, (_, k) => -TOP + (k * TOP) / 20);
    thin(
      span.map((h) => [h, upper(h)]),
      "#C4B5FD",
      0.03,
    );
    thin(
      span.map((h) => [h, lower(h)]),
      "#C4B5FD",
      0.03,
    );
    thin(
      Array.from({ length: 21 }, (_, k) => [state(k).h, state(k).b]),
      "#CBD5E1",
      0.022,
    );
    const trail = Array.from({ length: 90 }, () =>
      kit.ion("", INK.voltage, 0.045, graph.group),
    );
    const spots: [string, number, number, number, number][] = [
      ["A", TOP, upper(TOP), 0.05, 0.25],
      ["B", 0, upper(0), -0.24, 0.18],
      ["C", -HC, 0, -0.18, 0.24],
      ["D", -TOP, upper(-TOP), -0.02, -0.25],
      ["E", 0, lower(0), 0.26, -0.18],
    ];
    spots.forEach(([name, h, b, dx, dy]) => {
      const [x, y] = graph.place(h, b);
      kit.ion("", INK.dark, 0.07, graph.group).position.set(x, y, 0.05);
      kit.text(name, 0.5, INK.dark, [x + dx, y + dy, 0.1], graph.group);
    });
    const [bx, by] = graph.place(0, upper(0));
    kit.label("Retentivity", [bx - 0.85, by + 0.12, 0.2], {
      parent: graph.group,
      tone: INK.gold,
      steps: [2],
    });
    const [cx, cy] = graph.place(-HC, 0);
    kit.label("Coercivity", [cx - 0.55, cy - 0.3, 0.2], {
      parent: graph.group,
      tone: INK.gold,
      steps: [3],
    });
    const dot = graph.dot(INK.gold, 0.16);
    return ({ t, v }) => {
      const { h, b } = state(v.u);
      dot(h, b);
      trail.forEach((ball, k) => {
        const u = (k / (trail.length - 1)) * 100;
        ball.visible = u <= v.u && v.u > 1;
        const past = state(u);
        ball.position.set(...graph.place(past.h, past.b));
      });
      const m = clamp(b / BS, -1, 1);
      atoms.forEach(({ x, y, start, turn, draw }, i) => {
        // Each atom flips when the magnetisation passes its own threshold.
        const share = clamp(Math.abs(m) * 1.15 * turn + Math.abs(m) * 0.2);
        const target = m >= 0 ? 0 : Math.PI;
        const angle =
          start * (1 - share) + target * share + Math.sin(t * 3 + i) * 0.05;
        draw(
          [x - Math.cos(angle) * 0.14, y - Math.sin(angle) * 0.14, 0.42],
          [x + Math.cos(angle) * 0.14, y + Math.sin(angle) * 0.14, 0.42],
        );
      });
      const size = (h / TOP) * 1.35;
      current([-size, 1.35, 0], [size, 1.35, 0], Math.abs(size) > 0.06);
      tag(
        Math.abs(h) < 15
          ? "Coil current: off"
          : `H ${h > 0 ? "to the right" : "to the left"}`,
      );
    };
  },
};

export default function HysteresisWalk() {
  return <Stage lab={lab} />;
}
