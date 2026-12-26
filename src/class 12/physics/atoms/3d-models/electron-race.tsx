"use client";

import React from "react";
import { nucleus, onRing, ring, shine, spark, tail } from "../../shared/atom";
import { num, Stage, type Lab, type V3 } from "../../shared/lab";

const TONES = ["#FFD75E", "#3CDDF2", "#FF7AB6"];
const NAMES = ["", "H", "He⁺", "Li²⁺"];
const LONG = 7;
const lab: Lab = {
  title: "The Electron Race",
  badge: "v = 2.188 × 10⁶ Z/n m/s",
  night: "space",
  view: { position: [0.9, 5, 10], target: [0.25, 0.85, 0] },
  controls: [
    {
      id: "Z",
      label: "Protons in the nucleus Z",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      display: (value) => `${value} (${NAMES[value]})`,
      modes: ["track"],
    },
  ],
  readouts: (v, mode) =>
    mode === "track"
      ? [1, 2, 3].map((n): [string, string] => [
          `n = ${n}`,
          `${num((2.188 * v.Z) / n, 2)} × 10^(6) m/s`,
        ])
      : [
          ["Length of one turn", "1 : 4 : 9"],
          ["Speed", "1 : ½ : ⅓"],
          ["Time for one turn", "1 : 8 : 27"],
        ],
  modes: [
    {
      id: "track",
      label: "Straight race",
      steps: [
        {
          title: "Three electrons at the start",
          text: "They come from the orbits n = 1, 2 and 3 of hydrogen. Which one is the fastest?",
          set: { Z: 1 },
        },
        {
          title: "The first orbit wins",
          text: "When the first electron is at the finish, the second is only half way, and the third has one third.",
          equation: "v ∝ 1 / n",
          set: { Z: 1 },
        },
        {
          title: "A stronger nucleus",
          text: "With two protons all electrons are twice as fast. They need more speed against the stronger pull.",
          equation: "v ∝ Z",
          set: { Z: 2 },
        },
      ],
      legend: [
        [TONES[0], "n = 1"],
        [TONES[1], "n = 2"],
        [TONES[2], "n = 3"],
      ],
      takeaway:
        "The electron of the first orbit has 2.188 × 10^(6) m/s. That is about 1/137 of the speed of light.",
    },
    {
      id: "laps",
      label: "Race in the orbits",
      view: { position: [0.5, 5.2, 7.4], target: [0, 1.1, 0] },
      steps: [
        {
          title: "Count the turns",
          text: "The outer electron is slower and has a longer way. So it needs much more time for one turn.",
        },
        {
          title: "One, eight, twenty-seven",
          text: "While the electron at n = 2 makes one turn, the first one makes 8. For n = 3 it makes 27.",
          equation: "T ∝ n³",
        },
      ],
      legend: [
        [TONES[0], "n = 1"],
        [TONES[1], "n = 2"],
        [TONES[2], "n = 3"],
      ],
      takeaway:
        "In the first orbit of hydrogen the electron makes about 6.6 × 10^(15) turns in one second.",
    },
  ],
  build(kit, mode) {
    if (mode === "track") {
      const holder = kit.group();
      const lanes = [1, 2, 3].map((n) => {
        const z = (n - 2) * 1.05;
        const tone = TONES[n - 1];
        const lane = kit.box(
          [LONG + 0.8, 0.06, 0.86],
          kit.material("#26406F"),
          [0, 0.1, z],
        );
        lane.userData.lift = -1.5;
        for (const side of [-0.43, 0.43])
          kit.box([LONG + 0.8, 0.03, 0.025], shine(tone, 0.9), [
            0,
            0.15,
            z + side,
          ]).userData.lift = -1;
        for (let i = 0; i <= 6; i++)
          kit.box([0.02, 0.012, 0.8], shine("#6E8FC9", 0.7), [
            -LONG / 2 + (i / 6) * LONG,
            0.14,
            z,
          ]).userData.lift = -1.1;
        kit.label(`n = ${n}`, [-LONG / 2 - 0.55, 0.62, z], { tone });
        const run = kit.group([0, 0, 0], holder);
        const write = kit.label("", [0, 0.62, 0], { parent: run, tone });
        return {
          n,
          z,
          item: spark(kit, 0.17, undefined, tone),
          wake: tail(kit, tone, 12, 0.6),
          run,
          write,
        };
      });
      // Chequered finish line.
      for (let i = 0; i < 24; i++)
        kit.box(
          [0.13, 0.012, 0.13],
          shine((i + Math.floor(i / 12)) % 2 ? "#F8FAFC" : "#0F172A"),
          [LONG / 2 + (i < 12 ? 0 : 0.13), 0.15, -1.45 + (i % 12) * 0.264],
        ).userData.lift = -0.9;
      for (const z of [-1.75, 1.75])
        kit.cylinder(0.05, 2.1, kit.metal("#CBD5E1"), [LONG / 2, 1.05, z]);
      kit.box([0.1, 0.42, 3.6], kit.material("#C0222E"), [LONG / 2, 2.05, 0]);
      kit.label("Finish", [LONG / 2, 2.55, 0], { tone: "#C0222E" });
      let clock = 0;
      return ({ dt, v }) => {
        clock += dt;
        const first = 3.2 / v.Z;
        if (clock > first + 1.7) clock = 0;
        // All stop when the fastest one arrives, so the distances can be compared.
        const time = Math.min(1, Math.max(0, clock - 0.4) / first);
        for (const { n, z, item, wake, run, write } of lanes) {
          const place = (back: number): V3 => {
            const go = Math.max(0, time / n - (back * 0.16) / n);
            return [-LONG / 2 + go * LONG, 0.36, z];
          };
          item.position.set(...place(0));
          wake(place, time > 0.01);
          // Beside the start sign first, above the electron at the end.
          const [x, y, far] = place(0);
          run.position.set(x + 1.05 * (1 - time / n), y, far);
          write(
            time >= 1
              ? n === 1
                ? "whole way"
                : n === 2
                  ? "½ of the way"
                  : "⅓ of the way"
              : `${num((2.188 * v.Z) / n, 2)} × 10⁶ m/s`,
          );
        }
      };
    }
    const world = kit.group([0, 1.05, 0]);
    nucleus(kit, 1, 0, 0.13, world, 6);
    const start = kit.box(
      [3.1, 0.02, 0.03],
      shine("#F8FAFC", 0.8),
      [1.6, 0, 0],
      world,
    );
    start.userData.lift = -0.4;
    const runners = [1, 2, 3].map((n) => {
      const r = 0.32 * n * n;
      const tone = TONES[n - 1];
      ring(kit, r, tone, { parent: world, thick: 0.018, opacity: 0.85 });
      const post = kit.group([-3.5, 2.95 - (n - 1) * 0.42, 0], kit.root);
      return {
        n,
        r,
        item: spark(kit, 0.105, world, tone),
        wake: tail(kit, tone, 10, 0.34, world),
        write: kit.label("", [0, 0, 0], { parent: post, tone }),
      };
    });
    return ({ t }) => {
      for (const { n, r, item, wake, write } of runners) {
        const turns = (t * 1.35) / n ** 3;
        const angle = turns * Math.PI * 2;
        const long = Math.min(1.7, 0.6 / n + 0.35);
        item.position.set(...onRing(r, angle));
        wake((back) => onRing(r, angle - back * long));
        write(`n = ${n}: ${Math.floor(turns + 1e-6)} turns`);
      }
    };
  },
};

export default function ElectronRace() {
  return <Stage lab={lab} />;
}
