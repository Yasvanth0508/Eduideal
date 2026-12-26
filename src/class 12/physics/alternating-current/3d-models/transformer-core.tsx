"use client";

import React from "react";
import {
  clamp,
  Helix,
  INK,
  num,
  Stage,
  vector,
  winding,
  wrap,
  type Lab,
} from "../../shared/lab";
import { rad, source } from "../../shared/ac";

const UP = 220;
const second = (v: Record<string, number>) => (UP * v.s) / v.p;
const lab: Lab = {
  title: "The Endless Ring of Flux",
  badge: "ε_S / ε_P = N_S / N_P",
  view: { position: [0.5, 3, 9.5], target: [0, 2.05, 0] },
  controls: [
    {
      id: "p",
      label: "Turns of the primary N_P",
      min: 4,
      max: 12,
      step: 1,
      initial: 5,
      modes: ["ac"],
      display: (value) => num(value * 20, 0),
    },
    {
      id: "s",
      label: "Turns of the secondary N_S",
      min: 4,
      max: 12,
      step: 1,
      initial: 10,
      modes: ["ac"],
      display: (value) => num(value * 20, 0),
    },
    {
      id: "k",
      label: "Battery key",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["dc"],
      display: (value) => (value > 0.5 ? "closed" : "open"),
    },
    {
      id: "a",
      label: "Arrangement of the coils",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["build"],
      display: (value) =>
        value > 0.5 ? "on top of each other" : "on separate limbs",
    },
  ],
  readouts: (v, mode) => {
    if (mode !== "ac")
      return mode === "dc"
        ? [["Output with steady DC", "0 V"]]
        : [["Core", "soft iron, laminated"]];
    const k = v.s / v.p;
    return [
      ["Transformation ratio k = N_S/N_P", num(k, 2)],
      ["Input", "220 V, 10 A"],
      ["Output (ideal)", `${num(second(v), 0)} V, ${num(10 / k, 1)} A`],
      [
        "Kind",
        k > 1.01 ? "step up" : k < 0.99 ? "step down" : "voltage unchanged",
      ],
    ];
  },
  modes: [
    {
      id: "ac",
      label: "Step up, step down",
      steps: [
        {
          title: "Flux in a ring",
          text: "The alternating current in the primary makes a flux that swings to and fro in the iron core. The core leads nearly all of it through the secondary.",
          set: { p: 7, s: 7 },
        },
        {
          title: "Step up",
          text: "Every turn feels the same changing flux, so every turn gives the same small emf. Twice as many turns give twice the emf.",
          equation: "ε_S / ε_P = N_S / N_P",
          set: { p: 5, s: 10 },
        },
        {
          title: "What about the current?",
          text: "Energy is not made here. When the voltage is doubled, the current is halved.",
          equation: "ε_S I_S = ε_P I_P",
          set: { p: 5, s: 10 },
        },
        {
          title: "Step down",
          text: "With fewer turns on the secondary the voltage goes down and the current goes up. The thick wire carries the larger current.",
          equation: "k < 1",
          set: { p: 12, s: 4 },
        },
      ],
      legend: [
        [INK.copper, "Primary coil"],
        ["#0E9AA7", "Secondary coil"],
        [INK.magnetic, "Flux in the core"],
        [INK.voltage, "Emf"],
      ],
      takeaway:
        "The turns decide the voltage. The power stays the same in an ideal transformer.",
    },
    {
      id: "dc",
      label: "Why not DC?",
      steps: [
        {
          title: "A battery instead",
          text: "The key is open. No current, no flux.",
          set: { k: 0 },
        },
        {
          title: "Close the key",
          text: "While the flux builds up, the lamp flashes once. Then the flux is steady and nothing more is induced.",
          equation: "dφ/dt = 0 → ε_S = 0",
          set: { k: 1 },
        },
        {
          title: "Open the key",
          text: "The flux dies away: one more flash.",
          set: { k: 0 },
        },
      ],
      legend: [
        [INK.copper, "Primary coil"],
        ["#0E9AA7", "Secondary coil"],
        [INK.magnetic, "Flux in the core"],
      ],
      takeaway:
        "A transformer needs a changing flux. That is why it works only with AC.",
    },
    {
      id: "build",
      label: "Two ways to build it",
      steps: [
        {
          title: "Separate limbs",
          text: "The primary sits on one limb and the secondary on the other limb of the core.",
          set: { a: 0 },
        },
        {
          title: "On top of each other",
          text: "Both coils sit on the central limb. Less flux gets lost, because one coil surrounds the other.",
          set: { a: 1 },
        },
      ],
      legend: [
        [INK.copper, "Primary coil"],
        ["#0E9AA7", "Secondary coil"],
        ["#94A3B8", "Soft iron core"],
      ],
      takeaway:
        "Both arrangements work on the same principle: mutual induction.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7.4, 2.6);
    const iron = kit.material("#94A3B8", { opacity: 0.55 });
    const [low, high] = [0.75, 3.35];
    const W = 1.55;
    const core = kit.group();
    const plate = (
      size: [number, number, number],
      at: [number, number, number],
    ) => {
      const box = kit.box(size, iron, at, core);
      box.userData.lift = -1.2;
      return box;
    };
    plate([W * 2 + 0.6, 0.6, 0.8], [0, low, 0]);
    plate([W * 2 + 0.6, 0.6, 0.8], [0, high, 0]);
    plate([0.6, high - low - 0.6, 0.8], [-W, (low + high) / 2, 0]);
    plate([0.6, high - low - 0.6, 0.8], [W, (low + high) / 2, 0]);
    const Y = (low + high) / 2;
    const wind = (
      x: number,
      r: number,
      turns: number,
      tall: number,
      color: string,
      thick = 0.055,
    ) => {
      const group = kit.group([x, Y, 0]);
      group.rotation.z = Math.PI / 2;
      const mesh = kit.mesh(
        winding(r, tall, turns, thick),
        kit.metal(color),
        [0, 0, 0],
        group,
      );
      return { group, mesh };
    };
    if (mode === "build") {
      const left = wind(-W, 0.58, 8, 1.5, INK.copper);
      const right = wind(W, 0.58, 8, 1.5, "#0E9AA7");
      const middle = plate([0.6, high - low - 0.6, 0.8], [0, Y, 0]);
      const inner = wind(0, 0.58, 8, 1.6, INK.copper);
      const outer = wind(0, 0.86, 7, 1.6, "#0E9AA7");
      kit.label("Primary", [-W - 0.1, 0.2, 0.5], { tone: INK.copper });
      kit.label("Secondary", [W + 0.1, 0.2, 0.5], { tone: "#0E9AA7" });
      kit.label("Laminated soft iron core", [0, 4.05, 0]);
      for (let i = 0; i < 5; i++) {
        const cut = kit.box(
          [W * 2 + 0.61, 0.61, 0.012],
          kit.material("#64748B"),
          [0, high, -0.27 + i * 0.135],
        );
        cut.userData.lift = -1.6;
      }
      let part = 0;
      return ({ dt, v }) => {
        part += ((v.a > 0.5 ? 1 : 0) - part) * Math.min(1, dt * 3);
        const apart = 1 - part;
        for (const { group } of [left, right]) {
          group.visible = apart > 0.03;
          group.scale.setScalar(Math.max(0.01, apart));
        }
        for (const { group } of [inner, outer]) {
          group.visible = part > 0.03;
          group.scale.setScalar(Math.max(0.01, part));
        }
        middle.visible = part > 0.03;
        middle.scale.x = Math.max(0.01, part);
      };
    }
    const first = wind(-W, 0.6, 5, 1.6, INK.copper);
    const other = wind(W, 0.6, 10, 1.6, "#0E9AA7");
    const flux = Array.from({ length: 22 }, () =>
      vector(kit, INK.magnetic, 0.045),
    );
    const around = (u: number): [number, number] => {
      const wide = 2 * W;
      const tall = high - low;
      let way = wrap(u) * 2 * (wide + tall);
      if (way < tall) return [-W, low + way];
      way -= tall;
      if (way < wide) return [-W + way, high];
      way -= wide;
      if (way < tall) return [W, high - way];
      return [W - (way - tall), low];
    };
    const dc = mode === "dc";
    if (dc) {
      kit.box([0.95, 0.6, 0.5], kit.material("#334155"), [-3.35, Y, 0]);
      kit.text("+ −", 0.9, "#ffffff", [-3.35, Y, 0.28]);
    } else source(kit, [-3.35, Y, 0], 0.45);
    kit.wire(
      [
        [-3.35, Y + 0.42, 0],
        [-3.35, Y + 0.95, 0],
        [-W, Y + 0.95, 0.6],
        [-W, Y + 0.8, 0.6],
      ],
      INK.copper,
      0.04,
    );
    kit.wire(
      [
        [-3.35, Y - 0.42, 0],
        [-3.35, Y - 0.95, 0],
        [-W, Y - 0.95, 0.6],
        [-W, Y - 0.8, 0.6],
      ],
      INK.copper,
      0.04,
    );
    const lamp = kit.bulb([3.35, Y - 0.35, 0]);
    kit.wire(
      [
        [W, Y + 0.8, 0.6],
        [W, Y + 0.95, 0.6],
        [3.35, Y + 0.95, 0],
        [3.9, Y + 0.95, 0],
        [3.9, Y - 0.4, 0],
        [3.45, Y - 0.4, 0],
      ],
      "#0E9AA7",
      0.04,
    );
    kit.wire(
      [
        [W, Y - 0.8, 0.6],
        [W, Y - 0.95, 0.6],
        [3.35, Y - 0.95, 0],
        [3.35, Y - 0.45, 0],
      ],
      "#0E9AA7",
      0.04,
    );
    const pushes = [
      vector(kit, INK.voltage, 0.07),
      vector(kit, INK.voltage, 0.07),
    ];
    const tags = [
      kit.label("", [-3.35, 0.45, 0], { tone: INK.copper }),
      kit.label("", [3.35, 0.45, 0], { tone: "#0E9AA7" }),
    ];
    const balls = [first, other].map(({ group }) =>
      Array.from({ length: 12 }, () => kit.ion("", INK.current, 0.08, group)),
    );
    let drawn = "";
    let paths = [new Helix(0.6, 1.6, 5), new Helix(0.6, 1.6, 10)];
    const phase = [0, 0];
    let angle = 0;
    let steady = 0;
    return ({ dt, v }) => {
      const p = dc ? 7 : Math.round(v.p);
      const s = dc ? 7 : Math.round(v.s);
      const key = `${p}|${s}`;
      if (key !== drawn) {
        drawn = key;
        first.mesh.geometry.dispose();
        other.mesh.geometry.dispose();
        // Fewer turns are drawn with thicker wire: they carry more current.
        first.mesh.geometry = winding(
          0.6,
          1.6,
          p,
          clamp(0.36 / p, 0.035, 0.085),
        );
        other.mesh.geometry = winding(
          0.6,
          1.6,
          s,
          clamp(0.36 / s, 0.035, 0.085),
        );
        paths = [new Helix(0.6, 1.6, p), new Helix(0.6, 1.6, s)];
      }
      let level = 0;
      let change = 0;
      if (dc) {
        const before = steady;
        steady += ((v.k > 0.5 ? 1 : 0) - steady) * Math.min(1, dt * 1.8);
        level = steady;
        change = dt > 0 ? (steady - before) / dt / 1.8 : 0;
      } else {
        angle = (angle + dt * 75) % 360;
        level = Math.sin(rad(angle));
        change = Math.cos(rad(angle));
      }
      flux.forEach((draw, i) => {
        const u = i / flux.length;
        const half = 0.028 * level;
        const [ax, ay] = around(u - half);
        const [bx, by] = around(u + half);
        draw([ax, ay, 0.42], [bx, by, 0.42], Math.abs(level) > 0.1);
      });
      const ratio = s / p;
      const now = [dc ? level : change, change];
      balls.forEach((list, k) => {
        const strength = k ? now[1] / ratio : now[0];
        phase[k] = wrap(phase[k] + strength * dt * (k ? -0.12 : 0.12));
        list.forEach((ball, i) => {
          paths[k].getPoint(wrap(phase[k] + i / 12), ball.position);
          ball.visible = Math.abs(strength) > 0.02;
        });
      });
      pushes[0](
        [-3.95, Y - 0.05, 0.2],
        [-3.95, Y - 0.05 + change * 0.55, 0.2],
        !dc && Math.abs(change) > 0.08,
      );
      pushes[1](
        [2.65, Y - 0.05, 0.2],
        [2.65, Y - 0.05 + clamp(change * 0.55 * ratio, -1.5, 1.5), 0.2],
        Math.abs(change) > 0.08,
      );
      lamp.set(clamp(change * change * (dc ? 0.9 : 0.25 + ratio * 0.35)));
      tags[0](dc ? (v.k > 0.5 ? "Key closed" : "Key open") : "220 V, 10 A");
      tags[1](
        dc
          ? Math.abs(change) > 0.06
            ? "A short flash"
            : "0 V"
          : `${num((UP * s) / p, 0)} V, ${num((10 * p) / s, 1)} A`,
      );
    };
  },
};

export default function TransformerCore() {
  return <Stage lab={lab} />;
}
