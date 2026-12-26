"use client";

import React from "react";
import * as THREE from "three";
import {
  ATOM,
  BALMER,
  lightColor,
  nucleus,
  onRing,
  ring,
  shine,
  spark,
  swarm,
  tail,
  trace,
} from "../../shared/atom";
import {
  clamp,
  noise,
  num,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

/** Relative brightness of the Balmer lines in a discharge lamp (typical). */
const BRIGHT = [1, 0.4, 0.18, 0.1];
/** Angle of an electron on an ellipse: fast near the nucleus, slow far away. */
const kepler = (time: number, e: number): [number, number] => {
  let u = time;
  for (let i = 0; i < 7; i++)
    u -= (u - e * Math.sin(u) - time) / (1 - e * Math.cos(u));
  return [Math.cos(u) - e, Math.sqrt(1 - e * e) * Math.sin(u)];
};
const lab: Lab = {
  title: "Where Bohr's Model Fails",
  badge: "Four open questions",
  night: "space",
  view: { position: [0.5, 3.9, 8.6], target: [0, 1.85, 0] },
  controls: [
    {
      id: "e",
      label: "Shape of the orbit",
      min: 0,
      max: 0.8,
      step: 0.05,
      initial: 0,
      display: (value) =>
        value < 0.03 ? "circle" : `ellipse, e = ${num(value, 2)}`,
      modes: ["ellipse"],
    },
    {
      id: "z",
      label: "Look closer",
      min: 0,
      max: 1,
      step: 0.05,
      initial: 1,
      display: (value) => (value < 0.5 ? "normal" : "very sharp"),
      modes: ["fine"],
    },
  ],
  readouts: (v, mode) =>
    mode === "helium"
      ? [
          ["H, He⁺, Li²⁺", "one electron: correct"],
          ["He, Li, C, O …", "more electrons: wrong"],
        ]
      : mode === "fine"
        ? [
            ["Hα looks like", "one line at 656.3 nm"],
            ["It really is", "several lines"],
            ["Distance", "about 0.014 nm"],
          ]
        : mode === "ellipse"
          ? [
              ["Energy", "the same for all shapes"],
              ["Bohr allows", "only the circle"],
            ]
          : mode === "bright"
            ? [
                ["Hα", "very bright"],
                ["Hβ", "weaker"],
                ["Hγ, Hδ", "weak"],
                ["Bohr's answer", "none"],
              ]
            : [
                ["Path of the electron", "none"],
                ["Most likely distance", "0.529 Å"],
              ],
  modes: [
    {
      id: "helium",
      label: "Two electrons",
      steps: [
        {
          title: "One electron: perfect",
          text: "In hydrogen there is only one force: the nucleus pulls the electron. Bohr's model works very well. It also works for He⁺ and Li²⁺.",
          view: { position: [-1.9, 3.6, 6.2], target: [-2.1, 1.85, 0] },
        },
        {
          title: "Two electrons: trouble",
          text: "In helium the two electrons also repel each other. This force is as strong as the others, but the model leaves it out. The simple circles are gone.",
        },
      ],
      legend: [
        [ATOM.proton, "Nucleus"],
        [ATOM.electron, "Electrons"],
        ["#FF7AB6", "Repulsion"],
        [ATOM.force, "Attraction"],
      ],
      takeaway: "Bohr's model works only for atoms with a single electron.",
    },
    {
      id: "fine",
      label: "Fine structure",
      view: { position: [0.2, 2.9, 8.2], target: [0, 1.95, 0] },
      steps: [
        {
          title: "One red line",
          text: "Bohr's model gives exactly one wavelength for the jump from 3 to 2.",
          set: { z: 0 },
        },
        {
          title: "Look with a better instrument",
          text: "The line splits into lines that lie very close together. This is the fine structure. Bohr's model does not explain it.",
          set: { z: 1 },
        },
      ],
      legend: [
        ["#FF4B4B", "Hα"],
        ["#CFE9FF", "Magnifier"],
      ],
      takeaway:
        "Spectral lines have a fine structure that Bohr's model does not explain.",
    },
    {
      id: "ellipse",
      label: "Circle or ellipse?",
      view: { position: [0.3, 5.4, 7], target: [0, 1.4, 0] },
      steps: [
        {
          title: "Bohr took circles",
          text: "He simply assumed circular orbits. But he gave no reason for it.",
          set: { e: 0 },
        },
        {
          title: "Ellipses are possible too",
          text: "An electric force of this kind also allows ellipses, as for planets and comets. The electron is fast near the nucleus and slow far away.",
          set: { e: 0.6 },
        },
      ],
      legend: [
        [ATOM.orbit, "Circle"],
        ["#3CDDF2", "Your orbit"],
        [ATOM.electron, "Electron"],
      ],
      takeaway: "The model does not say why the orbits should be circles.",
    },
    {
      id: "bright",
      label: "Brightness",
      steps: [
        {
          title: "Bright and weak lines",
          text: "In a hydrogen lamp the red line is much brighter than the violet ones. Some jumps happen more often than others.",
        },
        {
          title: "No answer from Bohr",
          text: "The model gives the correct places of the lines. But it says nothing about how bright they are.",
        },
      ],
      legend: BALMER.map(([name, nm]): [string, string] => [
        lightColor(nm),
        name,
      ]),
      takeaway:
        "Bohr's model cannot explain the relative intensities of the lines.",
    },
    {
      id: "cloud",
      label: "Today's picture",
      steps: [
        {
          title: "A cloud instead of a path",
          text: "In quantum mechanics the electron has no fixed path. The cloud shows where we would find it: many points mean a high chance.",
        },
        {
          title: "Bohr's orbit is still there",
          text: "At 0.529 Å the electron is found most often. That is exactly the first Bohr orbit, the green ring.",
        },
      ],
      legend: [
        ["#8FD3FF", "Places where the electron was found"],
        [ATOM.allowed, "First Bohr orbit"],
        [ATOM.proton, "Nucleus"],
      ],
      takeaway:
        "Bohr's orbits are the regions where the electron is found with a large probability.",
    },
  ],
  build(kit, mode) {
    if (mode === "helium") {
      const left = kit.group([-2.2, 1.85, 0]);
      const right = kit.group([2.2, 1.85, 0]);
      nucleus(kit, 1, 0, 0.13, left, 6);
      nucleus(kit, 2, 2, 0.17, right, 5);
      ring(kit, 1.25, ATOM.allowed, { parent: left, thick: 0.02 });
      const dim = ring(kit, 1.25, ATOM.forbidden, {
        parent: right,
        opacity: 0.35,
      });
      const one = spark(kit, 0.12, left);
      const oneWake = tail(kit, ATOM.electron, 9, 0.34, left);
      const two = [0, 1].map(() => ({
        item: spark(kit, 0.12, right),
        wake: tail(kit, ATOM.electron, 9, 0.34, right),
        way: trace(kit, ATOM.forbidden, 0.012, 0.55, right),
        pull: vector(kit, ATOM.force, 0.03, right),
        push: vector(kit, "#FF7AB6", 0.035, right),
      }));
      const pull = vector(kit, ATOM.force, 0.03, left);
      kit.label("Hydrogen: works", [-2.2, 3.35, 0], { tone: ATOM.allowed });
      kit.label("Helium: fails", [2.2, 3.55, 0], { tone: ATOM.forbidden });
      /** A restless path: both electrons push each other out of the circle. */
      const wander = (k: number, t: number): V3 => {
        const a = t * 1.9 + k * Math.PI + 0.5 * Math.sin(t * 1.27 + k * 2);
        const r =
          1.12 +
          0.3 * Math.sin(t * 2.3 + k * 2.6) +
          0.16 * Math.sin(t * 3.7 + k);
        return [
          Math.cos(a) * r,
          0.42 * Math.sin(t * 1.6 + k * 2.2),
          -Math.sin(a) * r,
        ];
      };
      const towards = (a: V3, b: V3, size: number, gap = 0.15): [V3, V3] => {
        const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const long = Math.hypot(d[0], d[1], d[2]) || 1;
        const at = (s: number): V3 => [
          a[0] + (d[0] / long) * s,
          a[1] + (d[1] / long) * s,
          a[2] + (d[2] / long) * s,
        ];
        return [at(gap), at(gap + size)];
      };
      return ({ t }) => {
        const p = onRing(1.25, t * 2);
        one.position.set(...p);
        oneWake((back) => onRing(1.25, t * 2 - back * 0.7));
        pull(...towards(p, [0, 0, 0], 0.6));
        dim.material.opacity = 0.25 + 0.1 * Math.sin(t * 4);
        const spots = [wander(0, t), wander(1, t)];
        two.forEach(({ item, wake, way, pull: inwards, push }, k) => {
          item.position.set(...spots[k]);
          wake((back) => wander(k, t - back * 0.35));
          way.draw(
            Array.from({ length: 50 }, (_, i) =>
              wander(k, t - 0.35 - i * 0.05),
            ),
          );
          inwards(...towards(spots[k], [0, 0, 0], 0.5));
          const other = spots[1 - k];
          const away: V3 = [
            2 * spots[k][0] - other[0],
            2 * spots[k][1] - other[1],
            2 * spots[k][2] - other[2],
          ];
          push(...towards(spots[k], away, 0.55));
        });
      };
    }

    if (mode === "fine") {
      const strip = kit.group([-2.3, 1.95, 0]);
      kit.box([2.4, 2.6, 0.06], shine("#05080F"), [0, 0, -0.05], strip);
      const red = lightColor(656);
      const line = kit.box([0.07, 2.4, 0.02], shine(red), [0, 0, 0.01], strip);
      line.userData.lift = 0.3;
      const soft = kit.halo(red, 1, [0, 0, 0.02], strip);
      soft.scale.set(0.6, 3, 1);
      kit.label("Hα", [-2.3, 3.55, 0], { tone: red });
      // Magnifier with the enlarged picture.
      const lens = kit.group([1.6, 2, 0.1]);
      const glass = kit.mesh(
        new THREE.CircleGeometry(1.45, 48),
        shine("#05080F"),
        [0, 0, 0],
        lens,
      );
      glass.userData.lift = 0.2;
      const frame = kit.mesh(
        new THREE.TorusGeometry(1.5, 0.09, 10, 64),
        kit.metal("#D9E4F2"),
        [0, 0, 0.02],
        lens,
      );
      frame.userData.lift = 1;
      const grip = kit.cylinder(
        0.11,
        1.2,
        kit.material("#7C4A2D", { clearcoat: 1 }),
        [1.52, -1.52, 0],
        lens,
      );
      grip.rotation.z = Math.PI / 4;
      const parts = [
        { x: -0.42, share: 1 },
        { x: 0.42, share: 0.75 },
      ].map(({ x, share }) => {
        const bar = kit.box([0.1, 2.5, 0.02], shine(red), [0, 0, 0.03], lens);
        bar.userData.lift = 0.5;
        const halo = kit.halo(red, 1, [0, 0, 0.04], lens);
        halo.userData.lift = 0.3;
        return { x, share, bar, halo };
      });
      for (const side of [-1, 1]) {
        const ray = trace(kit, "#8FB8E8", 0.01, 0.6);
        const from: V3 = [-2.25, 1.95 + side * 0.35, 0.05];
        const to: V3 = [1.6 - 0.75, 2 + side * 1.27, 0.12];
        ray.draw(
          [0, 0.5, 1].map((u): V3 => [
            from[0] + (to[0] - from[0]) * u,
            from[1] + (to[1] - from[1]) * u,
            from[2] + (to[2] - from[2]) * u,
          ]),
        );
      }
      const word = kit.label("", [1.6, 3.85, 0.1]);
      return ({ t, v }) => {
        soft.material.opacity = 0.5 + 0.1 * Math.sin(t * 2);
        parts.forEach(({ x, share, bar, halo }) => {
          bar.position.x = x * v.z;
          bar.scale.x = 0.7 + (1 - v.z) * 1.6;
          bar.scale.y = Math.sqrt(1 - (x * v.z * 0.6) ** 2);
          halo.position.x = x * v.z;
          halo.scale.set(0.8, 2.9, 1);
          halo.material.opacity = share * (0.45 + 0.1 * Math.sin(t * 2 + x));
        });
        word(v.z > 0.5 ? "Really more than one line" : "Looks like one line");
      };
    }

    if (mode === "ellipse") {
      const world = kit.group([0, 1.35, 0]);
      nucleus(kit, 1, 0, 0.14, world, 6);
      const SIZE = 1.95;
      ring(kit, SIZE, ATOM.orbit, { parent: world, opacity: 0.55 });
      const own = trace(kit, "#3CDDF2", 0.024, 0.95, world);
      const electron = spark(kit, 0.12, world);
      const wake = tail(kit, ATOM.electron, 12, 0.38, world);
      const sweep = vector(kit, ATOM.velocity, 0.04, world);
      kit.label("Nucleus", [0, 0.6, 0], { parent: world, tone: ATOM.proton });
      let drawn = NaN;
      let clock = 0;
      return ({ dt, v }) => {
        clock += dt * 1.5;
        const place = (time: number): V3 => {
          const [x, y] = kepler(time, v.e);
          return [x * SIZE, 0, -y * SIZE];
        };
        if (v.e !== drawn) {
          drawn = v.e;
          own.draw(
            Array.from({ length: 91 }, (_, i) => {
              const u = (i / 90) * Math.PI * 2;
              return [
                (Math.cos(u) - v.e) * SIZE,
                0,
                -Math.sqrt(1 - v.e * v.e) * Math.sin(u) * SIZE,
              ];
            }),
          );
        }
        const now = place(clock);
        const next = place(clock + 0.02);
        electron.position.set(...now);
        wake((back) => place(clock - back * 0.5));
        const fast = 42;
        sweep(now, [
          now[0] + (next[0] - now[0]) * fast,
          0,
          now[2] + (next[2] - now[2]) * fast,
        ]);
      };
    }

    if (mode === "bright") {
      const bars = BALMER.map(([name, nm], i) => {
        const color = lightColor(nm);
        const x = -2.6 + i * 1.75;
        const high = 3.3 * BRIGHT[i];
        kit.cylinder(0.42, 0.1, kit.metal("#64748B"), [x, 0.05, 0]);
        const body = kit.cylinder(0.24, high, shine(color), [
          x,
          0.1 + high / 2,
          0,
        ]);
        body.userData.lift = 0.1;
        const glow = kit.halo(color, 1, [x, 0.1 + high / 2, 0]);
        glow.scale.set(0.8 + 1.5 * BRIGHT[i], high * 1.5 + 0.6, 1);
        glow.userData.lift = -0.4;
        kit.label(`${name}, ${nm} nm`, [x, -0.3, 0.3], { tone: color });
        kit.label("?", [x, high + 0.5, 0], { steps: [1] });
        const dots = Array.from(
          { length: Math.max(1, Math.round(9 * BRIGHT[i])) },
          () => {
            const dot = kit.halo(color, 0.24);
            dot.userData.lift = 0.6;
            return dot;
          },
        );
        return { x, high, glow, dots };
      });
      return ({ t }) =>
        bars.forEach(({ x, high, glow, dots }, i) => {
          glow.material.opacity = 0.5 + 0.1 * Math.sin(t * 3 + i);
          dots.forEach((dot, k) => {
            const u = (t * 0.45 + noise(k, i)) % 1;
            const a = noise(k, i + 7) * Math.PI * 2;
            dot.position.set(
              x + Math.cos(a) * (0.35 + u * 0.35),
              0.2 + u * (high + 0.7),
              Math.sin(a) * (0.35 + u * 0.35),
            );
            dot.material.opacity = Math.sin(Math.PI * u);
          });
        });
    }

    // Cloud of the ground state: distances follow r² e^(−2r/a).
    const A = 0.78;
    const world = kit.group([0, 1.95, 0]);
    nucleus(kit, 1, 0, 0.1, world, 5.5);
    const total = 420;
    const table: number[] = [];
    let sum = 0;
    for (let i = 0; i < 400; i++) {
      const r = (i / 400) * 4.6;
      sum += r * r * Math.exp(-2 * r);
      table.push(sum);
    }
    const spots = Array.from({ length: total }, (_, i): V3 => {
      const goal = ((i * 0.618034 + 0.5) % 1) * sum;
      const r = (table.findIndex((value) => value >= goal) / 400) * 4.6 * A;
      const y = 1 - 2 * noise(i, 1);
      const a = noise(i, 2) * Math.PI * 2;
      const flat = Math.sqrt(1 - y * y);
      return [Math.cos(a) * flat * r, y * r, Math.sin(a) * flat * r];
    });
    swarm(
      kit,
      spots,
      0.03,
      (i) => (i % 5 ? "#8FD3FF" : "#D6F0FF"),
      world,
      shine("#ffffff", 0.85),
    );
    const mist = kit.halo("#5E9BFF", 3.6, [0, 0, 0], world);
    mist.material.opacity = 0.28;
    mist.userData.lift = -2;
    const orbit = ring(kit, A, ATOM.allowed, { parent: world, thick: 0.022 });
    kit.label("0.529 Å", [A + 0.55, 0.32, 0.3], {
      parent: world,
      tone: ATOM.allowed,
      steps: [1],
    });
    const blink = Array.from({ length: 5 }, () => {
      const halo = kit.halo(ATOM.electron, 0.5, [0, 0, 0], world);
      halo.userData.lift = 0.6;
      return halo;
    });
    return ({ t, step }) => {
      world.rotation.y = t * 0.16;
      orbit.visible = step === 1;
      // The electron shows up here and there, never on a path.
      blink.forEach((halo, i) => {
        const clock = t * 1.6 + i * 0.2;
        const u = clock % 1;
        const at = spots[Math.floor(noise(Math.floor(clock), i + 3) * total)];
        halo.position.set(...at);
        halo.material.opacity = Math.sin(Math.PI * u);
        halo.scale.setScalar(0.2 + 0.35 * clamp(Math.sin(Math.PI * u)));
      });
    };
  },
};

export default function WhereBohrFails() {
  return <Stage lab={lab} />;
}
