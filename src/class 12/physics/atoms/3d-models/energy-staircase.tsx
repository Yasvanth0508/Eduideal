"use client";

import React from "react";
import {
  ATOM,
  during,
  jumpLine,
  lightColor,
  photon,
  raise,
  shine,
  spark,
  tail,
} from "../../shared/atom";
import { clamp, num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";

const EV = 0.262;
const BASE = 0.45;
const energy = (n: number) => -13.6 / (n * n);
const height = (e: number) => BASE + (e + 13.6) * EV;
const STEPS = [1, 2, 3, 4, 5];
/** Every level is a glass step. The wide steps are easy to stand on. */
const PLACE = [-2.75, -1.25, -0.05, 1.05, 2.05];
const WIDE = [1.35, 1.15, 1, 0.9, 0.8];
const PHOTONS = [5, 10.2, 11.5, 12.09, 12.75, 15];
const reach = (e: number) =>
  STEPS.find((n) => n > 1 && Math.abs(energy(n) + 13.6 - e) < 0.02) ?? 0;
const lab: Lab = {
  title: "The Energy Staircase",
  badge: "Eₙ = −13.6/n² eV",
  night: "space",
  view: { position: [0.6, 3.5, 9.2], target: [-0.1, 2.2, 0] },
  controls: [
    {
      id: "p",
      label: "Energy of the photon",
      min: 0,
      max: 5,
      step: 1,
      initial: 1,
      display: (value) => `${PHOTONS[value]} eV`,
      modes: ["up"],
    },
    {
      id: "n",
      label: "Start at level n",
      min: 2,
      max: 5,
      step: 1,
      initial: 3,
      modes: ["down"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "down")
      return [
        ["Start", `n = ${v.n}: ${num(energy(v.n), 2)} eV`],
        ["End", "n = 1: −13.6 eV"],
        ["Energy given out", `${num(energy(v.n) + 13.6, 2)} eV`],
      ];
    const e = PHOTONS[v.p];
    const to = reach(e);
    return [
      ["Photon", `${e} eV`],
      [
        "The electron",
        e > 13.6
          ? "leaves the atom"
          : to
            ? `goes to n = ${to}`
            : "stays at n = 1",
      ],
      ["Left over", e > 13.6 ? `${num(e - 13.6, 1)} eV as motion` : "0"],
    ];
  },
  modes: [
    {
      id: "up",
      label: "Climb",
      steps: [
        {
          title: "Steps of energy",
          text: "Every step is an allowed energy of hydrogen. The heights are true to scale: the first step is huge, the others get smaller and smaller. The top is zero.",
          set: { p: 1 },
        },
        {
          title: "Exactly the right photon",
          text: "A photon with 10.2 eV lifts the electron from −13.6 eV to −3.4 eV. That is exactly the height of the first step.",
          equation: "E₂ − E₁ = 10.2 eV",
          set: { p: 1 },
        },
        {
          title: "Almost right is not enough",
          text: "11.5 eV would end between two steps. There is no place to stand, so the atom does not take this photon. It flies on.",
          set: { p: 2 },
        },
        {
          title: "Second excited state",
          text: "12.09 eV fits again: the electron lands on n = 3.",
          set: { p: 3 },
        },
        {
          title: "Out of the atom",
          text: "With more than 13.6 eV the electron flies over the top. The atom is ionised. The rest of the energy becomes speed.",
          set: { p: 5 },
        },
      ],
      legend: [
        ["#7FB4FF", "Allowed energies"],
        [ATOM.electron, "Electron"],
        [ATOM.uv, "Ultraviolet photon"],
        ["#FFD75E", "E = 0: free electron"],
      ],
      takeaway:
        "Ground state −13.6 eV. To n = 2: 10.2 eV. To n = 3: 12.09 eV. Free: 13.6 eV.",
    },
    {
      id: "down",
      label: "Fall",
      steps: [
        {
          title: "Down in two jumps",
          text: "An excited electron does not stay up. From n = 3 it can fall to n = 2 and then to n = 1. Each jump sends out one photon.",
          set: { n: 3 },
        },
        {
          title: "Big step, strong light",
          text: "The last jump to n = 1 is the largest. Its photon is ultraviolet. The small jump from 3 to 2 gives red light.",
          set: { n: 3 },
        },
        {
          title: "From higher up",
          text: "From n = 5 there are more jumps and more different photons.",
          set: { n: 5 },
        },
      ],
      legend: [
        ["#7FB4FF", "Allowed energies"],
        [ATOM.electron, "Electron"],
        [ATOM.uv, "Ultraviolet"],
        [ATOM.infrared, "Infrared"],
      ],
      takeaway: "The height of the jump decides the colour of the light.",
    },
  ],
  build(kit, mode) {
    STEPS.forEach((n, i) => {
      const y = height(energy(n));
      const glass = kit.material("#5C8FE8", { opacity: 0.2 });
      kit.box([WIDE[i], y, 1.2], glass, [PLACE[i], y / 2, 0]);
      const top = kit.box(
        [WIDE[i], 0.05, 1.2],
        kit.material("#A9CBFF", { roughness: 0.3 }),
        [PLACE[i], y, 0],
      );
      top.userData.lift = 0.5;
      const front = kit.box([WIDE[i], 0.035, 0.03], shine("#DCEBFF"), [
        PLACE[i],
        y,
        0.61,
      ]);
      front.userData.lift = 0.7;
      kit.label(`n = ${n}`, [
        PLACE[i],
        n === 1 ? 0.15 : y - 0.32 - (i % 2 ? 0 : 0.34),
        0.65,
      ]);
      if (n < 4)
        kit.label(
          `${energy(n)
            .toFixed(n > 1 ? 2 : 1)
            .replace("-", "−")} eV`,
          [PLACE[i] - (n === 1 ? 0 : 0.1), y + (n === 1 ? 0.75 : 0.62), -0.5],
        );
    });
    const zero = height(0);
    kit.box([7.3, 0.025, 0.025], shine("#FFD75E"), [
      -0.15,
      zero,
      0.62,
    ]).userData.lift = 0.8;
    kit.label("E = 0: free", [3.15, zero + 0.28, 0.6], { tone: "#FFD75E" });

    const electron = raise(spark(kit, 0.15), 1.2);
    const wake = tail(kit, ATOM.electron, 7, 0.4);
    const light = photon(kit, undefined, 0.034);
    const flash = kit.halo("#ffffff", 1);
    flash.userData.lift = 0.8;
    const stand = (n: number): V3 => [
      PLACE[n - 1],
      height(energy(n)) + 0.18,
      0.15,
    ];
    /** Jump between two steps on a small arc. */
    const arc = (a: V3, b: V3, u: number): V3 => {
      const s = smooth(u);
      return [
        a[0] + (b[0] - a[0]) * s,
        a[1] +
          (b[1] - a[1]) * s +
          0.5 * Math.sin(Math.PI * s) * (b[1] > a[1] ? 1 : 0.6),
        a[2],
      ];
    };
    let clock = 0;
    let was = -1;
    if (mode === "up") {
      const word = kit.label("", [-2.85, 2.1, 0.2], { tone: ATOM.uv });
      return ({ dt, v }) => {
        const p = Math.round(v.p);
        if (p !== was) {
          was = p;
          clock = 0;
        }
        clock += dt;
        const cycle = 6;
        const c = clock % cycle;
        const e = PHOTONS[p];
        const to = reach(e);
        const free = e > 13.6;
        const home = stand(1);
        const hit = 1.7;
        const taken = to > 0 || free;
        light(
          [-5.6, home[1] + 0.9, 1.4],
          taken ? home : [3.6, home[1] - 0.35, -1.6],
          c / (taken ? hit : hit * 2.2),
          ATOM.uv,
          {
            waves: 3 + e / 4,
            length: 1.3,
            height: 0.16,
            visible: c < (taken ? hit : hit * 2.2),
          },
        );
        const place = (time: number): V3 => {
          if (!taken || time < hit) return home;
          if (free) {
            const u = clamp((time - hit) / 2.6);
            const s = u ** 0.8;
            return [
              home[0] + s * 6.6,
              home[1] +
                (zero + 1 - home[1]) *
                  Math.sin(Math.min(1, s * 2) * (Math.PI / 2)) +
                0.3 * s,
              home[2],
            ];
          }
          const up = clamp((time - hit) / 0.75);
          const down = clamp((time - 4.9) / 0.7);
          return down > 0
            ? arc(stand(to), home, down)
            : arc(home, stand(to), up);
        };
        electron.position.set(...place(c));
        electron.visible = !free || c < hit + 2.6;
        wake(
          (back) => place(c - back * 0.22),
          electron.visible && taken && c > hit,
        );
        const pop = taken ? during(c, hit - 0.05, hit + 0.55, 0.15) : 0;
        flash.visible = pop > 0.02;
        flash.position.set(...home);
        flash.scale.setScalar(0.5 + pop * 1.5);
        flash.material.opacity = pop;
        word(
          c < hit
            ? `Photon ${e} eV`
            : free
              ? "The electron is free"
              : to
                ? `Taken: n = 1 → ${to}`
                : "Not taken",
        );
      };
    }
    const word = kit.label("", [-2.85, 2.1, 0.2]);
    return ({ dt, v }) => {
      const from = Math.round(v.n);
      if (from !== was) {
        was = from;
        clock = 0;
      }
      clock += dt;
      // Two ways down take turns: step by step and with one long jump.
      const long = 1.9;
      const round = from * long + 1.6;
      const total = clock % (round + long + 3);
      const direct = total > round;
      const c = direct ? total - round : total;
      const list = direct
        ? [from, 1]
        : Array.from({ length: from }, (_, i) => from - i);
      const k = Math.min(
        list.length - 1,
        Math.floor(Math.max(0, c - 0.8) / long),
      );
      const a = list[k];
      const b = list[k + 1];
      const local = c - 0.8 - k * long;
      const u = b ? clamp(local / 0.65) : 0;
      const place = (share: number) =>
        b ? arc(stand(a), stand(b), share) : stand(a);
      electron.visible = true;
      electron.position.set(...place(c < 0.8 ? 0 : u));
      wake((back) => place(clamp(u - back * 0.4)), u > 0.02 && u < 1);
      if (b) {
        const nm = jumpLine(a, b);
        const middle = arc(stand(a), stand(b), 0.5);
        light(
          middle,
          [middle[0] + 1.6, middle[1] + 0.7, 5.2],
          (local - 0.25) / 1.5,
          lightColor(nm),
          {
            waves: nm < 380 ? 6 : nm < 720 ? 4 : 2.4,
            length: 1.4,
            height: 0.17,
            visible: local > 0.25 && c > 0.8,
          },
        );
        word(
          c > 0.8 && local > 0.1
            ? `${a} → ${b}: ${num(energy(a) - energy(b), 2)} eV, ${
                nm < 380 ? "ultraviolet" : nm > 720 ? "infrared" : "visible"
              }`
            : `Start at n = ${from}`,
        );
      } else {
        light([0, 0, 0], [1, 0, 0], 0, "#ffffff", { visible: false });
        word("Ground state");
      }
      flash.visible = false;
    };
  },
};

export default function EnergyStaircase() {
  return <Stage lab={lab} />;
}
