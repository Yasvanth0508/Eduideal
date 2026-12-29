"use client";

import React from "react";
import {
  clamp,
  column,
  INK,
  num,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { photons } from "../../shared/photons";
import { string } from "../../shared/waves";

const lab: Lab = {
  title: "Who Is Faster, Wave or Photon?",
  badge: "No time lag: about 10⁻⁹ s",
  night: "neon",
  view: { position: [0.6, 3.4, 9.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Intensity of the light",
      unit: "%",
      min: 10,
      max: 100,
      step: 10,
      initial: 20,
    },
  ],
  readouts: (v) => [
    ["Wave theory expects", v.i > 60 ? "a shorter wait" : "a wait of hours"],
    ["The experiment shows", "no wait at all"],
    ["Electrons per second", v.i > 60 ? "many" : "few"],
  ],
  modes: [
    {
      id: "race",
      label: "The race",
      steps: [
        {
          title: "Two pictures of light",
          text: "Left: light as a wave. The energy arrives evenly and is shared by many electrons, so each one fills up drop by drop. Right: light as photons, each with a full portion of energy.",
          set: { i: 20 },
        },
        {
          title: "Dim light",
          text: "The wave picture says: wait for hours until an electron has collected its work function. But in the experiment the first electron leaves at once, even in very dim light.",
          equation: "delay < 10⁻⁹ s",
          set: { i: 10 },
        },
        {
          title: "Bright light",
          text: "With more photons more electrons leave in each second. But each one still leaves in the same moment in which its photon arrives.",
          equation: "one photon → one electron",
          set: { i: 100 },
        },
      ],
      legend: [
        ["#3CDDF2", "Wave: energy arrives evenly"],
        ["#D0A6FF", "Photon: one full portion"],
        ["#FF8A8A", "Work function"],
      ],
      takeaway:
        "The emission is instantaneous. The wave theory cannot explain this, but the photon picture can.",
    },
  ],
  build(kit) {
    kit.shadow(0, 0, 8.4, 3);
    const TOP = 1.2;
    for (const x of [-2, 2])
      kit.box([3, 0.5, 1.5], kit.metal("#8FA3BF"), [x, TOP - 0.25, 0]);
    kit.box(
      [0.04, 3.6, 1.6],
      kit.material("#7A6BB0", { opacity: 0.4 }),
      [0, 2.05, 0],
    );
    kit.label("Wave picture", [-2.5, 4.35, 0], { tone: "#3CDDF2" });
    kit.label("Photon picture", [2.4, 4.35, 0], { tone: "#D0A6FF" });
    const strings = [0, 1, 2, 3].map((k) => ({
      k,
      line: string(kit, "#3CDDF2", 0.022),
    }));
    const HEIGHT = 1.5;
    const LIMIT = 0.86;
    const tanks = [-3.05, 0.95].map((x, k) => {
      const set = column(
        kit,
        [x, TOP, 0.35],
        HEIGHT,
        k ? "#D0A6FF" : "#3CDDF2",
        0.17,
      );
      kit.box([0.62, 0.035, 0.5], kit.material("#FF8A8A"), [
        x,
        TOP + LIMIT * HEIGHT,
        0.35,
      ]);
      return set;
    });
    kit.label("φ₀", [-3.55, TOP + LIMIT * HEIGHT, 0.35], { tone: "#FF8A8A" });
    kit.label("φ₀", [0.45, TOP + LIMIT * HEIGHT, 0.35], { tone: "#FF8A8A" });
    const waiting = kit.ion("−", INK.electron, 0.17, undefined, "#713f12");
    waiting.position.set(-2.2, TOP + 0.17, 0.35);
    const COUNT = 10;
    const rays = photons(kit, COUNT, { size: 0.66 });
    const free = Array.from({ length: COUNT }, () =>
      kit.ion("−", INK.electron, 0.15, undefined, "#713f12"),
    );
    const clock = kit.label("", [-2, 0.42, 0.9]);
    kit.label("Electron leaves at once", [2.1, 0.42, 0.9], { tone: "#3EE787" });
    let store = 0;
    let phase = 0;
    let hours = 0;
    return ({ dt, t, v }) => {
      const share = v.i / 100;
      store = Math.min(0.8, store + dt * share * 0.045);
      hours += dt * 0.4;
      phase += dt * 0.34;
      strings.forEach(({ k, line }) => {
        const x = -2.65 + k * 0.5;
        line.draw(
          Array.from({ length: 45 }, (_, i): V3 => {
            const y = TOP + 0.02 + (i / 44) * 2.6;
            return [
              x + Math.sin(y * 7 + t * 5 + k * 0.3) * (0.03 + 0.09 * share),
              y,
              -0.15,
            ];
          }),
        );
      });
      tanks[0](store);
      waiting.position.x = -2.2 + Math.sin(t * 9) * 0.015;
      clock(`Still waiting: ${num(hours, 1)} h`);
      rays.look(8.5);
      let filled = 0;
      free.forEach((ball, i) => {
        const u = wrap(phase + i / COUNT);
        const on = (i + 0.5) / COUNT <= share;
        const x = 1.75 + ((i * 7) % 10) * 0.17;
        rays.fly(i, [x + 0.5, 4.05, 0], [x, TOP, 0.2], u / 0.4, on);
        const s = (u - 0.4) / 0.6;
        ball.visible = on && s > 0;
        ball.position.set(x + s * 0.9, TOP + 0.1 + s * 2.3, 0.2 + s * 0.6);
        ball.scale.setScalar(Math.max(0.01, smooth(1 - s, 0, 0.2)));
        if (on && s > 0 && s < 0.22) filled = Math.max(filled, 1 - s / 0.22);
      });
      tanks[1](clamp(filled));
    };
  },
};

export default function NoWaiting() {
  return <Stage lab={lab} />;
}
