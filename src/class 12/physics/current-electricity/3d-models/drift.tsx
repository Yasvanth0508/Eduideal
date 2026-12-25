"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  grow,
  INK,
  noise,
  scientific,
  spread,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";

const TAU0 = 2.5e-14; // s, copper at room temperature
const RATIO = 1.6e-19 / 9.1e-31;
const relax = (T: number) => (TAU0 * 300) / T;

const lab: Lab = {
  title: "Zigzag and Drift of One Electron",
  badge: "V_d = eEτ / m",
  view: { position: [0.3, 2.9, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "e",
      label: "Electric field",
      unit: "V/m",
      min: 0,
      max: 0.1,
      step: 0.01,
      initial: 0,
      modes: ["drift", "tau"],
    },
    {
      id: "T",
      label: "Temperature",
      unit: "K",
      min: 200,
      max: 600,
      step: 20,
      initial: 300,
    },
  ],
  readouts: (v, mode) => [
    ["Relaxation time τ", `${scientific(relax(v.T))} s`],
    ["Speed between collisions", "about 10⁵ m/s"],
    [
      "Drift velocity",
      mode === "random" ? "0" : `${scientific(RATIO * v.e * relax(v.T))} m/s`,
    ],
  ],
  modes: [
    {
      id: "random",
      label: "No battery",
      steps: [
        {
          title: "Never at rest",
          text: "Follow one free electron. It races about at nearly 10⁵ m/s, hits an ion and flies off in a new direction.",
          set: { e: 0, T: 300 },
        },
        {
          title: "But it gets nowhere",
          text: "Every direction is equally likely. Averaged over all electrons the velocity is zero, so there is no current.",
          equation: "average of u = 0",
        },
        {
          title: "Heat makes it wilder",
          text: "Hot ions vibrate more, so collisions come more often. The average velocity is still zero.",
          set: { T: 600 },
        },
      ],
      legend: [
        [INK.electron, "Free electron and its path"],
        [INK.ion, "Metal ion"],
        [INK.velocity, "Total shift since the start"],
      ],
      takeaway:
        "Thermal motion is fast but random. Its average velocity is zero.",
    },
    {
      id: "drift",
      label: "Battery on",
      steps: [
        {
          title: "Switch on a field",
          text: "The field points right. The force on a negative electron points left. Between collisions its path bends to the left.",
          equation: "F = −eE",
          set: { e: 0.05, T: 300 },
        },
        {
          title: "A slow drift appears",
          text: "The orange arrow shows the total shift. The zigzag continues, but the electron now creeps to the left.",
          equation: "V_d = eEτ / m",
        },
        {
          title: "Stronger field",
          text: "Double the field and the drift velocity doubles.",
          set: { e: 0.1 },
        },
        {
          title: "Hotter wire",
          text: "Collisions come sooner, so the electron has less time to gain speed. The drift becomes slower.",
          set: { e: 0.1, T: 600 },
        },
      ],
      legend: [
        [INK.electron, "Free electron and its path"],
        [INK.field, "Electric field E"],
        [INK.velocity, "Total shift since the start"],
      ],
      takeaway:
        "Drift is a tiny average velocity on top of a fast random motion. The bend and the drift are drawn much larger than real.",
    },
    {
      id: "tau",
      label: "Relaxation time",
      steps: [
        {
          title: "Time each flight",
          text: "Every blue column is the time between two collisions. Some flights are short and some are long.",
          set: { e: 0.05, T: 300 },
        },
        {
          title: "Their average is τ",
          text: "The gold line is the average of all flight times. It is the relaxation time.",
          equation: "τ ≈ 10⁻¹⁴ s",
        },
        {
          title: "Hotter means shorter",
          text: "At a higher temperature the columns shrink and the gold line comes down.",
          set: { T: 600 },
        },
      ],
      legend: [
        [INK.negative, "Time of one flight"],
        [INK.gold, "Average: relaxation time τ"],
        [INK.ion, "Metal ion"],
      ],
      takeaway:
        "The relaxation time is the average time between two successive collisions.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 2.4);
    const timing = mode === "tau";
    const mid = timing ? 2.75 : 2.25;
    kit.box([7.2, 2.7, 1.3], kit.material("#E2E8F0", { opacity: 0.25 }), [
      0,
      mid,
      0,
    ]);
    const homes = Array.from(
      { length: 24 },
      (_, i) =>
        new THREE.Vector3(
          -3.25 + (i % 8) * 0.9 + (Math.floor(i / 8) % 2) * 0.2,
          mid - 0.92 + Math.floor(i / 8) * 0.92,
          0,
        ),
    );
    const ions = homes.map(() => kit.ion("+", INK.ion, 0.19));
    const hero = kit.ion("−", INK.electron, 0.17, undefined, "#713f12");
    const dots = Array.from({ length: 46 }, () => kit.ion("", "#F5B700", 0.05));
    const flash = kit.material("#FDE68A", { opacity: 0.7 });
    const burst = kit.mesh(new THREE.SphereGeometry(0.3, 16, 12), flash);

    // One flight runs from the ion that was just hit to the next one.
    let home = 11;
    let from = homes[home].clone();
    let to = homes[home].clone();
    let length = 0;
    let flown = 0;
    let hits = 0;
    let shift = 0;
    const times = Array.from({ length: 9 }, (_, i) => 0.35 + spread(i) * 0.5);
    let trail: THREE.Vector3[] = [];
    let drop = 0;
    let sparkle = 0;

    const free = (target: THREE.Vector3) =>
      homes.every((ion) => {
        const way = target.clone().sub(from);
        const u = clamp(ion.clone().sub(from).dot(way) / way.lengthSq());
        if (u < 0.15 || u > 0.85) return true;
        return from.clone().addScaledVector(way, u).distanceTo(ion) > 0.3;
      });
    const next = (T: number, pull: number) => {
      hits += 1;
      const reach = 0.95 + ((620 - T) / 420) * 1.5;
      const options = homes.flatMap((ion, i) =>
        [-7.2, 0, 7.2].flatMap((copy) => {
          const target = ion.clone().setX(ion.x + copy);
          const far = target.distanceTo(from);
          return i !== home && far < reach && far > 0.5 && free(target)
            ? [{ i, target, dx: target.x - from.x }]
            : [];
        }),
      );
      // Without a field both sides are equally likely. A field favours the left.
      const wish = pull
        ? noise(hits, 3) < 0.55 + pull * 4.2
          ? -1
          : 1
        : shift > 0.6
          ? -1
          : shift < -0.6
            ? 1
            : Math.sign(noise(hits, 3) - 0.5);
      const side = options.filter(({ dx }) => dx * wish > 0.1);
      const list = side.length ? side : options;
      const { i, target } = list[Math.floor(noise(hits, 8) * list.length)];
      home = i;
      to = target;
      length = to.distanceTo(from);
      flown = 0;
    };

    const net = vector(kit, INK.velocity, 0.06);
    net([0, 0, 0], [0, 0, 0], false);
    const shiftTag = timing
      ? undefined
      : kit.label("", [0, 0.92, 0.4], { tone: INK.velocity });
    const field = vector(kit, INK.field, 0.055);
    if (mode === "drift")
      kit.label("Electric field E", [0, 4.2, 0], { tone: INK.field });
    const bars = timing
      ? times.map((_, i) =>
          kit.box([0.42, 1, 0.3], kit.material(INK.negative), [
            -2.4 + i * 0.6,
            0,
            0.9,
          ]),
        )
      : [];
    const line = timing
      ? kit.box([5.6, 0.05, 0.36], kit.material(INK.gold), [0, 0.5, 0.95])
      : null;
    const average = timing ? kit.group([3.3, 0, 0.95]) : null;
    if (average)
      kit.label("Average = τ", [0, 0, 0], { parent: average, tone: INK.gold });
    if (timing)
      kit.label("Time of each flight", [-2.9, 0.25, 1.4], {
        tone: INK.negative,
      });
    let shownMean = 0.6;
    return ({ dt, t, v }) => {
      const pull = mode === "random" ? 0 : v.e;
      if (!length) next(v.T, pull);
      flown += dt * 2.1;
      if (flown >= length) {
        shift += to.x - from.x;
        times.shift();
        times.push(length / 2.1);
        from = to.clone();
        if (Math.abs(from.x) > 3.5) {
          from.x -= Math.sign(from.x) * 7.2;
          trail = [];
        }
        burst.position.copy(from);
        sparkle = 1;
        next(v.T, pull);
      }
      // The force to the left bends every flight.
      const u = flown / length;
      hero.position.lerpVectors(from, to, u);
      hero.position.x += pull * 26 * length * u * (1 - u) * 0.32;
      hero.position.z = 0.25;
      drop -= dt;
      if (dt > 0 && drop <= 0) {
        drop = 0.05;
        trail.push(hero.position.clone());
        if (trail.length > dots.length) trail.shift();
      }
      dots.forEach((dot, i) => {
        const point = trail[trail.length - 1 - i];
        dot.visible = !!point;
        if (!point) return;
        dot.position.copy(point);
        dot.scale.setScalar(1 - (i / dots.length) * 0.7);
      });
      sparkle = Math.max(0, sparkle - dt * 3);
      grow(burst, sparkle);
      const shake = 0.015 + ((v.T - 200) / 400) * 0.08;
      ions.forEach((ball, i) =>
        ball.position.set(
          homes[i].x + Math.sin(t * 9 + i * 1.7) * shake,
          homes[i].y + Math.cos(t * 8 + i * 2.3) * shake,
          0,
        ),
      );
      const size = 1 + pull * 24;
      field([-size, 3.86, 0], [size, 3.86, 0], mode === "drift");
      if (shiftTag) {
        const total = shift + hero.position.x - from.x;
        const shown = clamp(total / 2.2, -3.3, 3.3);
        net([0, 0.55, 0.4], [shown, 0.55, 0.4]);
        shiftTag(
          pull
            ? "Total shift: always to the left"
            : "Total shift: stays near zero",
        );
      }
      const mean = times.reduce((sum, time) => sum + time, 0) / times.length;
      shownMean += (mean - shownMean) * Math.min(1, dt * 2);
      bars.forEach((bar, i) => {
        bar.scale.y = 0.08 + times[i];
        bar.position.y = 0.45 + bar.scale.y / 2;
      });
      if (line && average)
        line.position.y = average.position.y = 0.53 + shownMean;
    };
  },
};

export default function Drift() {
  return <Stage lab={lab} />;
}
