"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  column,
  glow,
  INK,
  num,
  spread,
  Stage,
  wrap,
  type Lab,
} from "../../shared/lab";

const lab: Lab = {
  title: "Why a Current Makes Heat",
  badge: "H = I² R t",
  view: { position: [0.5, 3.1, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 0,
      max: 4,
      step: 0.5,
      initial: 1,
      modes: ["inside"],
    },
    {
      id: "k",
      label: "Current I",
      unit: "A",
      min: 1,
      max: 4,
      step: 1,
      initial: 1,
      modes: ["block"],
    },
    {
      id: "h",
      label: "R × t",
      unit: "Ω s",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      modes: ["block"],
    },
  ],
  readouts: (v, mode) =>
    mode === "inside"
      ? [
          ["Resistance", "2 Ω"],
          ["Heat each second, I² R", `${num(v.i * v.i * 2, 1)} J`],
          ["Heat in one minute", `${num(v.i * v.i * 120, 0)} J`],
        ]
      : [
          [
            "H = I² × R t",
            `${Math.round(v.k)}² × ${Math.round(v.h)} = ${Math.round(v.k) ** 2 * Math.round(v.h)} J`,
          ],
          [
            "In calories (÷ 4.18)",
            `${num((Math.round(v.k) ** 2 * Math.round(v.h)) / 4.18)} cal`,
          ],
        ],
  modes: [
    {
      id: "inside",
      label: "Inside the wire",
      steps: [
        {
          title: "A small current",
          text: "The field speeds up the electrons. At every collision they pass this energy to an ion.",
          set: { i: 1 },
        },
        {
          title: "The ions shake",
          text: "The ions vibrate more strongly. That is what we call heat, and the wire becomes warm.",
          equation: "electric energy → heat",
          set: { i: 2.5 },
        },
        {
          title: "Glowing hot",
          text: "With 4 A the heat each second is 16 times that of 1 A. The wire glows like the filament of a lamp.",
          equation: "P = I² R",
          set: { i: 4 },
        },
        {
          title: "No way back",
          text: "Reverse the battery and the wire still gets hot. Joule heating is irreversible.",
          set: { i: 3 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.ion, "Metal ion"],
        [INK.heat, "Energy given to an ion"],
      ],
      takeaway:
        "Heating by a current happens because electrons lose energy in collisions with the ions.",
    },
    {
      id: "block",
      label: "Build H = I²Rt",
      view: { position: [3.4, 4.2, 5.8], target: [0, 1.25, 0] },
      steps: [
        {
          title: "One cube is one joule",
          text: "A current of 1 A in 1 Ω for 1 s gives one joule of heat.",
          set: { k: 1, h: 1 },
        },
        {
          title: "Double the current",
          text: "The floor grows in both directions: 2 × 2 = 4 cubes. Heat depends on the square of the current.",
          equation: "H ∝ I²",
          set: { k: 2 },
        },
        {
          title: "Three times the current",
          text: "3 × 3 = 9 cubes.",
          set: { k: 3 },
        },
        {
          title: "More resistance or more time",
          text: "This only adds layers. Heat grows in proportion to R and to t.",
          equation: "H = I² R t",
          set: { h: 3 },
        },
      ],
      legend: [[INK.heat, "1 joule of heat"]],
      takeaway:
        "Doubling R or t doubles the heat. Doubling I makes it four times as large.",
    },
  ],
  build(kit, mode) {
    if (mode === "block") {
      kit.shadow(0, 0, 6, 5);
      const size = 0.62;
      const shape = new THREE.BoxGeometry(
        size * 0.94,
        size * 0.94,
        size * 0.94,
      );
      const paints = ["#F2590D", "#F97B22", "#FB9A3C"].map((color) =>
        kit.material(color, { roughness: 0.4 }),
      );
      const cubes = Array.from({ length: 48 }, (_, i) => ({
        x: i % 4,
        z: Math.floor(i / 4) % 4,
        y: Math.floor(i / 16),
        mesh: kit.mesh(shape, paints[Math.floor(i / 16)]),
        grown: 0,
      }));
      const across = kit.group();
      const deep = kit.group();
      const up = kit.group();
      const tagI = kit.label("", [0, 0, 0], {
        parent: across,
        tone: INK.current,
      });
      const tagJ = kit.label("", [0, 0, 0], {
        parent: deep,
        tone: INK.current,
      });
      const tagR = kit.label("", [0, 0, 0], { parent: up, tone: INK.heat });
      return ({ dt, v }) => {
        const n = Math.round(v.k);
        const h = Math.round(v.h);
        const start = (-(n - 1) * size) / 2;
        cubes.forEach((cube, i) => {
          const wanted = cube.x < n && cube.z < n && cube.y < h ? 1 : 0;
          cube.grown += (wanted - cube.grown) * Math.min(1, dt * (4 + (i % 7)));
          cube.mesh.visible = cube.grown > 0.03;
          cube.mesh.scale.setScalar(Math.max(0.01, cube.grown));
          cube.mesh.position.set(
            start + cube.x * size,
            0.75 + cube.y * size,
            start + cube.z * size,
          );
        });
        const edge = (n * size) / 2;
        across.position.set(0, 0.3, edge + 0.5);
        deep.position.set(edge + 0.75, 0.55, 0);
        up.position.set(-edge - 0.75, 0.5 + (h * size) / 2, edge);
        tagI(`I = ${n}`);
        tagJ(`I = ${n}`);
        tagR(`R t = ${h}`);
      };
    }
    kit.shadow(-0.7, 0, 7.4, 2.4);
    const skin = kit.material("#94A3B8", { opacity: 0.4 });
    kit.cylinder(1.15, 5.6, skin, [-0.8, 2.1, 0]).rotation.z = Math.PI / 2;
    const homes = Array.from(
      { length: 18 },
      (_, i) =>
        new THREE.Vector3(
          -3.2 + (i % 6) * 0.95 + (Math.floor(i / 6) % 2) * 0.3,
          1.4 + Math.floor(i / 6) * 0.7,
          0,
        ),
    );
    const ions = homes.map(() => kit.ion("+", INK.ion, 0.22));
    const sparks = homes.map(() => kit.ion("", "#FDBA3A", 0.3));
    const electrons = Array.from({ length: 14 }, () =>
      kit.ion("−", INK.electron, 0.13, undefined, "#713f12"),
    );
    const gauge = column(kit, [3.1, 0.6, 0], 2.7, INK.heat, 0.26);
    kit.label("Heat each second", [3.1, 3.75, 0], { tone: INK.heat });
    const meter = kit.meter([-0.8, 0.42, 1.1]);
    meter.group.scale.setScalar(0.8);
    let phase = 0;
    let heat = 0;
    return ({ dt, t, v }) => {
      const wanted = (v.i * v.i) / 16;
      heat += (wanted - heat) * Math.min(1, dt * 0.9);
      skin.color.copy(glow(heat * 0.78));
      skin.opacity = 0.34 + heat * 0.18;
      phase += dt * v.i * 0.05;
      const shake = 0.012 + heat * 0.14;
      ions.forEach((ball, i) =>
        ball.position.set(
          homes[i].x + Math.sin(t * 13 + i * 1.7) * shake,
          homes[i].y + Math.cos(t * 12 + i * 2.3) * shake,
          0,
        ),
      );
      electrons.forEach((ball, i) => {
        const u = wrap(phase + spread(i, 0));
        const lane = i % 3;
        ball.position.set(
          -3.5 + u * 5.4,
          1.62 + lane * 0.62 + Math.sin(u * 34 + i) * 0.14,
          0.3,
        );
      });
      sparks.forEach((ball, i) => {
        const beat = wrap(t * (0.35 + v.i * 0.35) + spread(i, 1));
        const size = v.i > 0.1 ? Math.max(0, 1 - beat * 3) : 0;
        ball.visible = size > 0.03;
        ball.scale.setScalar(Math.max(0.01, size * (0.7 + v.i * 0.12)));
        ball.position.copy(ions[i].position);
        ball.position.z = -0.12;
      });
      gauge(wanted);
      meter.set(`${num(clamp(v.i, 0, 9), 1)} A`);
    };
  },
};

export default function JouleHeating() {
  return <Stage lab={lab} />;
}
