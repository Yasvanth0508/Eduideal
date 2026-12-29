"use client";

import React from "react";
import { INK, Stage, vector, type Lab } from "../../shared/lab";
import { POLE } from "../../shared/magnets";

const lab: Lab = {
  title: "The Liquid That Climbs to a Magnet",
  badge: "U-tube and hanging rod",
  view: { position: [0.6, 3.1, 8.9], target: [0, 2, 0] },
  controls: [
    {
      id: "b",
      label: "Strength of the magnet",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0,
      display: (value) =>
        value < 0.05 ? "Off" : `${Math.round(value * 100)} %`,
    },
    {
      id: "k",
      label: "Sample",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Diamagnetic" : "Paramagnetic"),
    },
  ],
  readouts: (v, mode) => [
    [
      "Sample",
      v.k > 0.5
        ? mode === "tube"
          ? "water (diamagnetic)"
          : "bismuth (diamagnetic)"
        : mode === "tube"
          ? "manganese salt solution (paramagnetic)"
          : "aluminium (paramagnetic)",
    ],
    [
      "It moves",
      v.b < 0.05
        ? "not at all"
        : v.k > 0.5
          ? "to the weaker field"
          : "to the stronger field",
    ],
  ],
  modes: [
    {
      id: "tube",
      label: "U-tube",
      steps: [
        {
          title: "Equal levels",
          text: "One arm of the tube stands between the poles of a strong magnet. The magnet is still off.",
          set: { b: 0, k: 0 },
        },
        {
          title: "Paramagnetic solution",
          text: "Switch on. The solution is pulled into the strong field, so its level rises between the poles.",
          set: { b: 1 },
        },
        {
          title: "Diamagnetic liquid",
          text: "Water is pushed out of the strong field. Its level falls between the poles.",
          set: { k: 1 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        ["#EC4899", "Paramagnetic solution"],
        ["#3B9BE0", "Diamagnetic liquid"],
      ],
      takeaway:
        "Para goes to the strong field, dia goes away from it. The shift is drawn larger than real.",
    },
    {
      id: "rod",
      label: "Hanging rod",
      steps: [
        {
          title: "Free on a thread",
          text: "A small rod hangs between two pointed poles. The field is strongest right between the points.",
          set: { b: 0, k: 0 },
        },
        {
          title: "Paramagnetic rod",
          text: "It turns along the field, with its ends as close to the poles as possible.",
          set: { b: 1 },
        },
        {
          title: "Diamagnetic rod",
          text: "It turns across the field, with its ends as far from the poles as possible.",
          set: { k: 1 },
        },
      ],
      legend: [
        [POLE.N, "North pole"],
        [POLE.S, "South pole"],
        ["#CBD5E1", "Paramagnetic rod"],
        ["#A78BFA", "Diamagnetic rod"],
      ],
      takeaway:
        "A paramagnetic rod sets itself along the field, a diamagnetic rod across it.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7.4, 2.8);
    const tube = mode === "tube";
    const X = tube ? 0.75 : 0;
    const gap = tube ? 0.55 : 1.05;
    for (const [side, color, name] of [
      [-1, POLE.N, "N"],
      [1, POLE.S, "S"],
    ] as const) {
      const wide = 1.15;
      kit.box([wide, 1.3, 1.3], kit.material(color), [
        X + side * (gap + 0.45 + wide / 2),
        2.5,
        tube ? 0 : 0,
      ]);
      const cone = kit.cylinder(
        0.65,
        0.5,
        kit.material(color),
        [X + side * (gap + 0.2), 2.5, 0],
        undefined,
        0.24,
      );
      cone.rotation.z = (side * Math.PI) / 2;
      kit.text(name, 0.95, "#ffffff", [
        X + side * (gap + 0.45 + wide / 2),
        2.5,
        0.68,
      ]);
      kit.box([0.35, 2, 0.9], kit.material("#64748B"), [
        X + side * (gap + 0.45 + wide / 2),
        1,
        0,
      ]);
    }
    kit.box([gap * 2 + 3.2, 0.2, 1.1], kit.material("#475569"), [X, 0.12, 0]);
    const lines = [-0.16, 0, 0.16].map((y) => ({
      y,
      draw: vector(kit, INK.magnetic, 0.02),
    }));
    const force = vector(kit, INK.force, 0.07);
    const word = kit.label("", [tube ? -1.35 : 0, 3.95, 0], {
      tone: INK.force,
    });
    if (!tube) {
      kit.cylinder(0.014, 1.6, kit.material("#64748B"), [0, 3.35, 0]);
      const hang = kit.group([0, 2.5, 0]);
      const paint = kit.metal("#CBD5E1");
      const rod = kit.cylinder(0.13, 1.35, paint, [0, 0, 0], hang);
      rod.rotation.z = Math.PI / 2;
      let angle = 0.8;
      let speed = 0;
      return ({ dt, t, v }) => {
        const dia = v.k > 0.5;
        paint.color.set(dia ? "#A78BFA" : "#CBD5E1");
        const goal = dia ? Math.PI / 2 : 0;
        const pull = v.b * 9;
        speed +=
          (Math.sin(2 * (goal - angle)) * pull -
            speed * 1.6 +
            (v.b < 0.05 ? Math.sin(t * 0.7) * 0.4 : 0)) *
          dt;
        angle += speed * dt;
        hang.rotation.y = angle;
        lines.forEach(({ y, draw }) =>
          draw(
            [-gap + 0.05, 2.5 + y, 0.02],
            [gap - 0.05, 2.5 + y, 0.02],
            v.b > 0.05,
          ),
        );
        word(
          v.b < 0.05
            ? "Magnet off"
            : dia
              ? "Across the field"
              : "Along the field",
        );
      };
    }
    const glass = kit.material(INK.glass, { opacity: 0.45 });
    const left = X - 2.1 - 0.35;
    const Z = 0;
    const arm = (x: number) => kit.cylinder(0.24, 2.9, glass, [x, 2.35, Z]);
    const low = 0.62;
    [left, X].forEach(arm);
    const pipe = kit.cylinder(0.24, X - left, glass, [
      (X + left) / 2,
      low + 0.02,
      Z,
    ]);
    pipe.rotation.z = Math.PI / 2;
    const paint = kit.material("#EC4899", { opacity: 0.85 });
    const base = kit.cylinder(0.17, X - left + 0.3, paint, [
      (X + left) / 2,
      low + 0.02,
      Z,
    ]);
    base.rotation.z = Math.PI / 2;
    const columns = [left, X].map((x) =>
      kit.cylinder(0.17, 1, paint, [x, 1.5, Z]),
    );
    [left, X].forEach((x) =>
      kit.box([0.62, 0.03, 0.03], kit.material(INK.gold), [x, 2.3, 0.3]),
    );
    let shift = 0;
    return ({ dt, v }) => {
      const dia = v.k > 0.5;
      paint.color.set(dia ? "#3B9BE0" : "#EC4899");
      shift += ((dia ? -1 : 1) * v.b * 0.42 - shift) * Math.min(1, dt * 2.4);
      [2.3 - shift, 2.3 + shift].forEach((level, k) => {
        const height = level - low;
        columns[k].scale.y = height;
        columns[k].position.y = low + height / 2;
      });
      lines.forEach(({ y, draw }) =>
        draw(
          [X - gap + 0.02, 2.5 + y * 1.6, 0.26],
          [X + gap - 0.02, 2.5 + y * 1.6, 0.26],
          v.b > 0.05,
        ),
      );
      const way = Math.sign(shift);
      const size = Math.abs(shift) > 0.03 ? 0.3 + Math.abs(shift) * 1.1 : 0;
      force(
        [X + 0.36, 3.45 - (way * size) / 2, 0.3],
        [X + 0.36, 3.45 + (way * size) / 2, 0.3],
        size > 0,
      );
      word(
        v.b < 0.05
          ? "Equal levels"
          : `Level between the poles ${dia ? "falls" : "rises"}`,
      );
    };
  },
};

export default function UTubeTest() {
  return <Stage lab={lab} />;
}
