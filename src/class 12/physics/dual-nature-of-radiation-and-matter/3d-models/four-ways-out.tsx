"use client";

import React from "react";
import {
  clamp,
  flames,
  glow,
  INK,
  num,
  smooth,
  spread,
  Stage,
  vector,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  fastest,
  golden,
  lamp,
  lightLabel,
  metalBlock,
  shots,
  type Shot,
} from "../../shared/photons";

const TOP = 1.98;
const PHI = 2.75;
const lab: Lab = {
  title: "Four Ways Out of a Metal",
  badge: "Energy in → electron out",
  night: "neon",
  view: { position: [1.6, 3.6, 9], target: [0, 2, 0] },
  controls: [
    {
      id: "T",
      label: "Temperature of the metal",
      unit: "K",
      min: 300,
      max: 2700,
      step: 100,
      initial: 300,
      modes: ["heat"],
    },
    {
      id: "n",
      label: "Frequency of the light",
      min: 4,
      max: 11,
      step: 0.1,
      initial: 4.5,
      display: lightLabel,
      modes: ["light"],
    },
    {
      id: "E",
      label: "Electric field",
      min: 0,
      max: 3,
      step: 0.1,
      initial: 0,
      display: (value) => `${num(value, 1)} × 10⁸ V/m`,
      modes: ["field"],
    },
    {
      id: "p",
      label: "Energy of the primary electrons",
      unit: "eV",
      min: 0,
      max: 400,
      step: 20,
      initial: 0,
      modes: ["beam"],
    },
  ],
  readouts: (v, mode) => {
    const out =
      mode === "heat"
        ? v.T > 1500
        : mode === "light"
          ? fastest(v.n, PHI) > 0
          : mode === "field"
            ? v.E > 0.9
            : v.p > 60;
    return [
      ["Electrons leave the metal", out ? "yes" : "no"],
      [
        "Energy comes from",
        {
          heat: "heat",
          light: "light",
          field: "a strong electric field",
          beam: "a beam of fast electrons",
        }[mode]!,
      ],
      [
        "Name of the emitted electrons",
        {
          heat: "thermions",
          light: "photoelectrons",
          field: "field electrons",
          beam: "secondary electrons",
        }[mode]!,
      ],
    ];
  },
  modes: [
    {
      id: "heat",
      label: "Heat",
      steps: [
        {
          title: "Free, but not free to leave",
          text: "The yellow electrons move about inside the metal. At the surface the positive ions pull them back.",
          set: { T: 300 },
        },
        {
          title: "Heat the metal",
          text: "The electrons become faster and faster. In a glowing metal some have enough energy to escape. This is thermionic emission.",
          equation: "heat → thermions",
          set: { T: 2500 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        [INK.ion, "Positive ion"],
      ],
      takeaway: "Thermionic emission: the energy comes from heat.",
    },
    {
      id: "light",
      label: "Light",
      steps: [
        {
          title: "Red light",
          text: "Red light falls on the metal. Its packets of energy are too small. Nothing comes out.",
          set: { n: 4.5 },
        },
        {
          title: "Violet light",
          text: "Violet or ultraviolet light brings enough energy. Each packet can throw out one electron. This is photoelectric emission.",
          equation: "light → photoelectrons",
          set: { n: 9 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#D0A6FF", "Packet of light"],
      ],
      takeaway:
        "Photoelectric emission: the energy comes from light of suitable frequency.",
    },
    {
      id: "field",
      label: "Strong field",
      steps: [
        {
          title: "A positive plate above",
          text: "The plate attracts the electrons, but a weak field cannot pull them out of the metal.",
          set: { E: 0.3 },
        },
        {
          title: "Make the field very strong",
          text: "At about 10⁸ volt per metre the electrons are torn out of the cold metal. This is field emission. It helps to start the spark in a spark plug.",
          equation: "E ≈ 10⁸ V/m",
          set: { E: 2.4 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#3CDDF2", "Pull on the electrons"],
      ],
      takeaway: "Field emission: a very strong electric field pulls them out.",
    },
    {
      id: "beam",
      label: "Fast particles",
      steps: [
        {
          title: "Slow primary electrons",
          text: "A gun shoots electrons at the metal. They are called primary electrons. Slow ones knock nothing out.",
          set: { p: 40 },
        },
        {
          title: "Fast primary electrons",
          text: "A fast electron can knock out several others. The emitted ones are called secondary electrons.",
          equation: "1 primary → several secondary",
          set: { p: 340 },
        },
      ],
      legend: [
        ["#7FD4FF", "Primary electron"],
        [INK.electron, "Secondary electron"],
      ],
      takeaway:
        "Secondary emission: fast particles knock other electrons out of the solid.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 3.4);
    const block = metalBlock(kit, [0, 1.45, 0], [3.6, 1.05, 1.7]);
    for (const x of [-1.6, 1.6])
      kit.box([0.22, 0.92, 1.3], kit.material("#5B4A8A"), [x, 0.46, 0]);
    kit.label("Metal", [2.35, 1.45, 0.5]);
    /** Way of a free electron: up from the surface and a little aside. */
    const away = (i: number, s: number, height: number): V3 => [
      (spread(i, 0) - 0.5) * (3 + s * 2.2),
      TOP + 0.05 + s * height,
      (spread(i, 2) - 0.5) * (1.1 + s),
    ];

    if (mode === "heat") {
      const fire = flames(kit, [0, 0.14, 0], 5, 0.5);
      const free = kit.electrons(12);
      return ({ t, v }) => {
        const heat = (v.T - 300) / 2400;
        fire(heat, t);
        block.skin.color.copy(glow(heat * 0.72, "#9FB2CC"));
        block.move(t, 1 + heat * 4.5);
        const share = smooth(v.T, 1350, 2600);
        free.forEach((ball, i) => {
          const s = wrap(t * 0.3 + golden(i));
          ball.visible = (i + 0.5) / 12 <= share;
          ball.position.set(...away(i, s, 2.1));
          ball.scale.setScalar(Math.max(0.01, smooth(1 - s, 0, 0.15)));
        });
      };
    }

    if (mode === "light") {
      const from: V3 = [-2.7, 3.75, 0.8];
      const shine = lamp(kit, from, [0, TOP, 0], { spot: 0.75, level: true });
      kit.label("Lamp", [-3.3, 3.1, 0.8]);
      const fire = shots(
        kit,
        Array.from({ length: 12 }, (_, i): Shot => ({
          from,
          hit: [(spread(i, 0) - 0.5) * 2, TOP, (spread(i, 2) - 0.5) * 1.1],
        })),
      );
      return ({ t, v }) => {
        block.move(t);
        shine(v.n, 0.8);
        const energy = fastest(v.n, PHI);
        fire({
          phase: t * 0.28,
          nu: v.n,
          leave: (i, s) =>
            energy <= 0
              ? null
              : [
                  (spread(i, 0) - 0.5) * 2 + s * (0.8 + spread(i, 1) * 1.6),
                  TOP + s * (0.7 + Math.sqrt(energy) * 1.2),
                  (spread(i, 2) - 0.5) * (1.1 + s),
                ],
        });
      };
    }

    if (mode === "field") {
      kit.box([3.6, 0.12, 1.7], kit.metal("#E2A0A0"), [0, 4, 0]);
      for (const x of [-1.2, 0, 1.2])
        kit.text("+", 0.8, "#FF8A8A", [x, 4.24, 0.5]);
      kit.label("Positive plate", [2.5, 4.1, 0.4]);
      const arrows = [-1.35, -0.45, 0.45, 1.35].map((x) => ({
        x,
        draw: vector(kit, "#3CDDF2", 0.035),
      }));
      const free = kit.electrons(14);
      return ({ t, v }) => {
        block.move(t);
        arrows.forEach(({ x, draw }) =>
          draw([x, 2.15, 0.7], [x, 2.15 + v.E * 0.55, 0.7], v.E > 0.05),
        );
        const share = smooth(v.E, 0.7, 2.2);
        free.forEach((ball, i) => {
          const s = wrap(t * 0.45 + golden(i));
          ball.visible = (i + 0.5) / 14 <= share;
          ball.position.set(
            (spread(i, 0) - 0.5) * 3,
            TOP + 1.9 * s * s,
            (spread(i, 2) - 0.5) * 1.2,
          );
        });
      };
    }

    const gun = kit.group([-2.75, 3.95, 0]);
    gun.rotation.z = -0.65;
    const barrel = kit.cylinder(
      0.24,
      1.1,
      kit.metal("#7A6BB0"),
      [0, 0, 0],
      gun,
    );
    barrel.rotation.z = Math.PI / 2;
    const mouth = kit.cylinder(
      0.3,
      0.14,
      kit.metal("#CBD5E1"),
      [0.56, 0, 0],
      gun,
    );
    mouth.rotation.z = Math.PI / 2;
    kit.label("Electron gun", [-3, 3.2, 0]);
    const start: V3 = [-2.25, 3.6, 0];
    const COUNT = 4;
    const primary = Array.from({ length: COUNT }, () =>
      kit.ion("−", "#7FD4FF", 0.13, undefined, "#1B0F33"),
    );
    const free = kit.electrons(COUNT * 4);
    return ({ t, v }) => {
      block.move(t);
      const yieldOf = Math.round(clamp((v.p - 50) / 80, 0, 4));
      primary.forEach((ball, i) => {
        const u = wrap(t * 0.32 + i / COUNT);
        const target: V3 = [(spread(i, 0) - 0.5) * 1.6, TOP, 0.35];
        const s = u / 0.35;
        ball.visible = s < 1 && v.p > 5;
        ball.position.set(
          start[0] + (target[0] - start[0]) * s,
          start[1] + (target[1] - start[1]) * s,
          target[2] * s,
        );
        for (let k = 0; k < 4; k++) {
          const other = free[i * 4 + k];
          const out = (u - 0.35) / 0.65;
          other.visible = out > 0 && k < yieldOf;
          const turn = -0.9 + k * 0.62;
          other.position.set(
            target[0] + Math.sin(turn) * out * 2.2,
            TOP + Math.cos(turn) * out * 1.9,
            target[2] + (k % 2 ? -0.7 : 0.6) * out,
          );
          other.scale.setScalar(Math.max(0.01, smooth(1 - out, 0, 0.2)));
        }
      });
    };
  },
};

export default function FourWaysOut() {
  return <Stage lab={lab} />;
}
