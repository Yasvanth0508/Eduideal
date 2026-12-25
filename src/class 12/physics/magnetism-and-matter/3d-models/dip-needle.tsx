"use client";

import React from "react";
import * as THREE from "three";
import {
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { globe, POLE } from "../../shared/magnets";

const rad = (a: number) => (a * Math.PI) / 180;
const deg = (a: number) => (a * 180) / Math.PI;
const EQUATOR = 31; // µT on the magnetic equator
const at = (latitude: number) => {
  const h = EQUATOR * Math.cos(rad(latitude));
  const v = 2 * EQUATOR * Math.sin(rad(latitude));
  return { h, v, total: Math.hypot(h, v), dip: deg(Math.atan2(v, h)) };
};
const lab: Lab = {
  title: "The Needle That Bows Down",
  badge: "tan δ = V / H",
  view: { position: [0.3, 3, 9.3], target: [0, 2, 0] },
  controls: [
    {
      id: "l",
      label: "Magnetic latitude (south is minus)",
      unit: "°",
      min: -90,
      max: 90,
      step: 5,
      initial: 0,
    },
  ],
  readouts: ({ l }) => {
    const { h, v, total, dip } = at(l);
    return [
      [
        "Angle of dip δ",
        `${num(Math.abs(dip), 0)}° ${dip > 1 ? "(north end down)" : dip < -1 ? "(south end down)" : ""}`,
      ],
      ["Horizontal part H = R cosδ", `${num(h, 0)} µT`],
      ["Vertical part V = R sinδ", `${num(Math.abs(v), 0)} µT`],
      ["Total field R", `${num(total, 0)} µT`],
    ];
  },
  modes: [
    {
      id: "walk",
      label: "From the equator to the pole",
      steps: [
        {
          title: "At the magnetic equator",
          text: "This needle can turn up and down. Here the field of the earth is horizontal, so the needle rests level.",
          equation: "δ = 0°",
          set: { l: 0 },
        },
        {
          title: "Go north",
          text: "The north end begins to dip. The angle between the needle and the horizontal is the angle of dip.",
          set: { l: 30 },
        },
        {
          title: "Split the field",
          text: "The total field R has a horizontal part H and a vertical part V.",
          equation: "H = R cosδ, V = R sinδ, tanδ = V / H",
        },
        {
          title: "Equal parts",
          text: "When V equals H, the dip is 45°.",
          equation: "tan 45° = 1",
          set: { l: 26.6 },
        },
        {
          title: "At the magnetic pole",
          text: "The needle stands upright. There is no horizontal part, so an ordinary compass is useless here.",
          equation: "δ = 90°, H = 0",
          set: { l: 90 },
        },
      ],
      legend: [
        [POLE.N, "North end of the needle"],
        [INK.magnetic, "Total field R"],
        [INK.gold, "Horizontal part H"],
        [INK.voltage, "Vertical part V"],
      ],
      takeaway:
        "The dip is 0° at the magnetic equator and 90° at the magnetic poles.",
    },
  ],
  build(kit) {
    const G: V3 = [-3, 2.05, 0];
    kit.shadow(G[0], 0, 2.8, 2.2);
    kit.shadow(0, 0, 3, 2.2);
    globe(kit, G, 1.05, undefined, 0.85);
    const you = kit.ion("", "#16A34A", 0.12);
    const local = vector(kit, INK.magnetic, 0.04);
    kit.label("You are here", [0, 0.32, 0], { parent: you, tone: "#16A34A" });
    // Dip circle: a needle that turns in a vertical plane.
    const O: V3 = [0.25, 2.2, 0];
    kit.mesh(new THREE.TorusGeometry(1.2, 0.05, 8, 60), kit.metal(INK.gold), O);
    for (let k = 0; k < 24; k++) {
      const angle = (k * Math.PI) / 12;
      const mark = kit.box(
        [k % 6 ? 0.1 : 0.2, 0.03, 0.03],
        kit.material(INK.dark),
        [O[0] + Math.cos(angle) * 1.05, O[1] + Math.sin(angle) * 1.05, 0],
      );
      mark.rotation.z = angle;
    }
    kit.box([0.12, 1, 0.12], kit.material("#64748B"), [O[0], 0.55, 0]);
    kit.box([1.4, 0.12, 0.8], kit.material("#64748B"), [O[0], 0.08, 0]);
    rod(kit, "#94A3B8", 0.014)([O[0] - 1.1, O[1], 0], [O[0] + 1.1, O[1], 0]);
    const needle = kit.group([O[0], O[1], 0.12]);
    for (const [side, color] of [
      [1, POLE.N],
      [-1, "#CBD5E1"],
    ] as const) {
      const half = kit.mesh(
        new THREE.ConeGeometry(0.1, 0.95, 10),
        kit.material(color),
        [side * 0.48, 0, 0],
        needle,
      );
      half.rotation.z = (-side * Math.PI) / 2;
    }
    kit.ion("", INK.dark, 0.08, needle);
    const arc = Array.from({ length: 12 }, () => kit.ion("", INK.heat, 0.028));
    const tag = kit.label("", [O[0], 3.75, 0], { tone: INK.heat });
    // Triangle of the parts.
    const T: V3 = [2.25, 3.3, 0];
    const total = vector(kit, INK.magnetic, 0.055);
    const flat = vector(kit, INK.gold, 0.055);
    const down = vector(kit, INK.voltage, 0.055);
    const names = [
      ["R", INK.magnetic],
      ["H", INK.gold],
      ["V", INK.voltage],
    ].map(([name, tone]) => {
      const group = kit.group();
      kit.label(name, [0, 0, 0], { parent: group, tone });
      return group;
    });
    let shown = 0;
    return ({ dt, t, v }) => {
      const { h, v: vertical, dip } = at(v.l);
      const a = rad(v.l);
      you.position.set(
        G[0] + Math.cos(a) * 1.05,
        G[1] + Math.sin(a) * 1.05,
        0.1,
      );
      // North on the drawing is up along the edge of the globe.
      const north = [-Math.sin(a), Math.cos(a)];
      const inward = [-Math.cos(a), -Math.sin(a)];
      const size = 0.011;
      local(
        [you.position.x, you.position.y, 0.15],
        [
          you.position.x + (north[0] * h + inward[0] * vertical) * size,
          you.position.y + (north[1] * h + inward[1] * vertical) * size,
          0.15,
        ],
      );
      shown += (dip - shown) * Math.min(1, dt * 4);
      needle.rotation.z = -rad(shown) + Math.sin(t * 5) * 0.012;
      arc.forEach((dot, i) => {
        const angle = -rad(shown) * ((i + 0.5) / arc.length);
        dot.visible = Math.abs(shown) > 3;
        dot.position.set(
          O[0] + Math.cos(angle) * 0.72,
          O[1] + Math.sin(angle) * 0.72,
          0.2,
        );
      });
      tag(`dip δ = ${num(Math.abs(shown), 0)}°`);
      const scale = 0.03;
      const X = h * scale;
      const Y = -vertical * scale;
      const y0 = vertical >= 0 ? T[1] : T[1] - 1.9;
      total([T[0], y0, 0], [T[0] + X, y0 + Y, 0]);
      flat(
        [T[0], y0 + (vertical >= 0 ? 0.14 : -0.14), 0],
        [T[0] + X, y0 + (vertical >= 0 ? 0.14 : -0.14), 0],
        X > 0.05,
      );
      down(
        [T[0] + X + 0.14, y0, 0],
        [T[0] + X + 0.14, y0 + Y, 0],
        Math.abs(Y) > 0.05,
      );
      names[0].position.set(
        T[0] + X / 2 - 0.28,
        y0 + Y / 2 - Math.sign(Y || 1) * -0.18,
        0,
      );
      names[1].position.set(
        T[0] + X / 2,
        y0 + (vertical >= 0 ? 0.45 : -0.45),
        0,
      );
      names[2].position.set(T[0] + X + 0.45, y0 + Y / 2, 0);
      names[1].visible = X > 0.05;
      names[2].visible = Math.abs(Y) > 0.05;
    };
  },
};

export default function DipNeedle() {
  return <Stage lab={lab} />;
}
