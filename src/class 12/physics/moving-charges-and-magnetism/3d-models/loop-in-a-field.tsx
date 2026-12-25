"use client";

import React from "react";
import {
  flow,
  INK,
  num,
  plot,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const rad = (a: number) => (a * Math.PI) / 180;
const lab: Lab = {
  title: "A Current Loop Turns Like a Compass",
  badge: "τ = NiAB sinθ",
  view: { position: [0.8, 4, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "Angle θ between m and B",
      unit: "°",
      min: 0,
      max: 180,
      step: 5,
      initial: 90,
      modes: ["loop"],
    },
    {
      id: "i",
      label: "Current",
      unit: "A",
      min: 0,
      max: 5,
      step: 0.5,
      initial: 3,
      modes: ["loop"],
    },
    {
      id: "free",
      label: "Hold or let go",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Free to turn" : "Held"),
      modes: ["loop"],
    },
    {
      id: "w",
      label: "Speed of the electron",
      unit: "×",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0.6,
      modes: ["atom"],
    },
  ],
  readouts: (v, mode) =>
    mode === "loop"
      ? [
          ["Magnetic moment m = NiA", `${num(100 * v.i * 0.01, 1)} A m²`],
          ["Torque in 0.5 T", `${num(v.i * 0.5 * Math.sin(rad(v.a)), 2)} N m`],
          ["Net force on the loop", "0"],
        ]
      : [
          ["Angular momentum L", "up"],
          ["Magnetic moment μ", "down, because the charge is negative"],
          ["Ratio μ / L = e / 2m", "8.8 × 10¹⁰ C/kg"],
        ],
  modes: [
    {
      id: "loop",
      label: "Loop between poles",
      steps: [
        {
          title: "Two pushes, one turn",
          text: "The plane of the loop lies along the field. One vertical side is pushed towards you, the other away. The forces cancel, but they turn the loop.",
          equation: "τ = i A B",
          set: { a: 90, i: 3, free: 0 },
        },
        {
          title: "The arrow m",
          text: "The magnetic moment stands on the loop. Curl your right hand along the current and the thumb shows m.",
          equation: "m = N i A",
        },
        {
          title: "Half way round",
          text: "The forces are the same, but their distance is smaller. The torque falls with the sine of the angle.",
          equation: "τ = mB sinθ",
          set: { a: 35 },
        },
        {
          title: "Rest position",
          text: "When m points along B the forces only stretch the loop. The torque is zero.",
          set: { a: 0 },
        },
        {
          title: "Let it go",
          text: "The loop swings about the direction of the field, just like a compass needle.",
          set: { a: 120, free: 1 },
        },
      ],
      legend: [
        [INK.current, "Current"],
        [INK.force, "Force on a side"],
        [INK.voltage, "Magnetic moment m"],
        [INK.magnetic, "Field B"],
      ],
      takeaway:
        "A current loop in a uniform field feels no net force, only a torque that turns m towards B.",
    },
    {
      id: "atom",
      label: "The smallest loop",
      steps: [
        {
          title: "An electron in an atom",
          text: "The electron runs round the nucleus. This is a tiny current loop.",
          set: { w: 0.6 },
        },
        {
          title: "Two arrows",
          text: "The angular momentum L points up. The electron is negative, so the current and the magnetic moment μ point the other way.",
          equation: "μ = −(e / 2m) L",
          set: { w: 1 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.positive, "Nucleus"],
        [INK.gold, "Angular momentum L"],
        [INK.voltage, "Magnetic moment μ"],
      ],
      takeaway: "Atoms are magnets because their electrons move.",
    },
  ],
  build(kit, mode) {
    if (mode === "atom") {
      kit.shadow(0, 0, 5, 4);
      const stage = kit.group([0, 2.1, 0]);
      stage.rotation.x = 0.12;
      kit.ion("+", INK.positive, 0.42, stage);
      for (let k = 0; k < 72; k++) {
        const dot = kit.ion("", "#CBD5E1", 0.03, stage);
        dot.position.set(
          Math.cos((k * Math.PI) / 36) * 1.9,
          0,
          Math.sin((k * Math.PI) / 36) * 1.9,
        );
      }
      const electron = kit.ion("−", INK.electron, 0.2, stage, "#713f12");
      const speed = vector(kit, INK.velocity, 0.045, stage);
      const up = vector(kit, INK.gold, 0.085, stage);
      const down = vector(kit, INK.voltage, 0.085, stage);
      kit.label("L", [0.35, 1.7, 0], { parent: stage, tone: INK.gold });
      kit.label("μ", [0.35, -1.6, 0], { parent: stage, tone: INK.voltage });
      let angle = 0;
      return ({ dt, v }) => {
        angle += dt * v.w * 2.6;
        // Anticlockwise from above, so L points up.
        const x = Math.cos(angle) * 1.9;
        const z = -Math.sin(angle) * 1.9;
        electron.position.set(x, 0, z);
        speed(
          [x, 0, z],
          [x - Math.sin(angle) * v.w * 1.1, 0, z - Math.cos(angle) * v.w * 1.1],
          v.w > 0.04,
        );
        up([0, 0.5, 0], [0, 0.5 + v.w * 1.45, 0], v.w > 0.04);
        down([0, -0.5, 0], [0, -0.5 - v.w * 1.3, 0], v.w > 0.04);
      };
    }
    const C: V3 = [-1.6, 2.1, 0];
    kit.shadow(C[0], 0, 5.4, 3.4);
    kit.box([0.6, 2.1, 1.6], kit.material(POLE.N), [C[0] - 1.9, C[1], 0]);
    kit.box([0.6, 2.1, 1.6], kit.material(POLE.S), [C[0] + 1.9, C[1], 0]);
    kit.text("N", 1, "#ffffff", [C[0] - 1.9, C[1], 0.83]);
    kit.text("S", 1, "#ffffff", [C[0] + 1.9, C[1], 0.83]);
    for (const [y, z] of [
      [1.25, -0.6],
      [1.25, 0.6],
      [-1.25, -0.6],
      [-1.25, 0.6],
    ])
      vector(
        kit,
        "#60A5FA",
        0.024,
      )([C[0] - 1.55, C[1] + y * 0.95, z], [C[0] + 1.55, C[1] + y * 0.95, z]);
    const loop = kit.group(C);
    const W = 0.85;
    const H = 0.95;
    // Seen along m, the current runs anticlockwise.
    const frame = kit.wire(
      [
        [0, -H, 0.01],
        [0, -H, -W],
        [0, H, -W],
        [0, H, W],
        [0, -H, W],
        [0, -H, 0],
      ],
      INK.copper,
      0.06,
    );
    const last = kit.root.children[kit.root.children.length - 1];
    loop.add(last);
    const run = flow(
      kit,
      frame,
      16,
      () => kit.ion("+", INK.current, 0.11, loop),
      0.01,
    );
    const m = vector(kit, INK.voltage, 0.065, loop);
    kit.cylinder(0.03, 3.7, kit.material("#94A3B8"), C);
    const forces = [vector(kit, INK.force, 0.07), vector(kit, INK.force, 0.07)];
    const graph = plot(
      kit,
      [1.35, 0.75, 0],
      2.6,
      2.6,
      ["Angle θ (°)", "Torque"],
      [0, 180],
      [0, 1.1],
    );
    const trace = graph.curve(INK.force, 0.05);
    const dot = graph.dot(INK.gold, 0.15);
    let swing = 90;
    let speed = 0;
    let was = false;
    return ({ dt, v }) => {
      const free = v.free > 0.5;
      if (free && !was) {
        swing = v.a;
        speed = 0;
      }
      was = free;
      if (free) {
        for (let k = 0; k < 4; k++) {
          speed -= 110 * v.i * Math.sin(rad(swing)) * (dt / 4);
          speed *= 1 - 0.18 * (dt / 4);
          swing += speed * (dt / 4);
        }
      } else swing = v.a;
      const a = rad(swing);
      loop.rotation.y = a;
      run(dt, v.i * 0.03, v.i > 0.05);
      m([0, 0, 0], [0.35 + v.i * 0.22, 0, 0], v.i > 0.05);
      // The side at local +z carries the current down, the other one up.
      const f = v.i * 0.32;
      const side = [Math.sin(a) * W, Math.cos(a) * W];
      forces.forEach((draw, k) => {
        const s = k ? -1 : 1;
        const x = C[0] + side[0] * s;
        const z = side[1] * s;
        draw([x, C[1], z], [x, C[1], z + s * f], v.i > 0.05);
      });
      const scale = v.i / 5;
      trace((x) => Math.sin(rad(x)) * scale, v.i.toFixed(1));
      dot(Math.min(180, Math.abs(swing)), Math.abs(Math.sin(a)) * scale);
    };
  },
};

export default function LoopInAField() {
  return <Stage lab={lab} />;
}
