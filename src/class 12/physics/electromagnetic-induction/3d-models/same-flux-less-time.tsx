"use client";

import React from "react";
import { INK, num, plot, Stage, type Lab } from "../../shared/lab";
import { currentRing, ringFlux, ringSlope } from "../../shared/coils";
import { barMagnet } from "../../shared/magnets";

const FAR = 2.7;
const SMALL = 0.72;
const PULSE = 0.02; // Wb brought into the ring
/** Average and largest emf in mV for a push that lasts T seconds. */
const mean = (time: number) => (PULSE * 1000) / time;
const emf = (t: number, time: number) => {
  if (t < 0 || t > time) return 0;
  const x = FAR * (1 - t / time);
  return (
    (-ringSlope(x, SMALL) * (FAR / time) * PULSE * 1000) /
    (1 - ringFlux(FAR, SMALL))
  );
};
const lab: Lab = {
  title: "Same Flux, Less Time",
  badge: "|ε| = Δφ / Δt",
  view: { position: [0.4, 3.2, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "a",
      label: "Upper magnet: time for the push",
      unit: "s",
      min: 1,
      max: 5,
      step: 0.1,
      initial: 4,
    },
    {
      id: "b",
      label: "Lower magnet: time for the push",
      unit: "s",
      min: 1,
      max: 5,
      step: 0.1,
      initial: 2,
    },
  ],
  readouts: (v) => [
    ["Change of flux, both", `${num(PULSE * 1000, 0)} mWb`],
    ["Upper: average emf", `${num(mean(v.a), 1)} mV`],
    ["Lower: average emf", `${num(mean(v.b), 1)} mV`],
  ],
  modes: [
    {
      id: "race",
      label: "Slow and fast",
      steps: [
        {
          title: "Two equal magnets",
          text: "Both magnets start far away and end in the middle of a ring. So both rings get the same change of flux.",
          set: { a: 4, b: 4 },
        },
        {
          title: "Push one twice as fast",
          text: "The lower magnet needs half the time. Its emf is twice as large, but it also ends sooner.",
          equation: "Δt half → ε double",
          set: { a: 4, b: 2 },
        },
        {
          title: "Faster still",
          text: "A tall and narrow peak. The area under each curve is the change of flux, so all these areas are equal.",
          equation: "ε × Δt = Δφ",
          set: { a: 4, b: 1 },
        },
        {
          title: "Try a snail's pace",
          text: "Very slow motion gives nearly no emf at all.",
          set: { a: 5, b: 3 },
        },
      ],
      legend: [
        [INK.voltage, "Upper magnet"],
        [INK.velocity, "Lower magnet"],
        [INK.current, "Induced current"],
      ],
      takeaway: "Not the flux itself but its rate of change decides the emf.",
    },
  ],
  build(kit) {
    kit.shadow(-1.9, 0, 4.6, 2.4);
    const bench = kit.group([-0.75, 0, 0]);
    bench.rotation.y = 0.42;
    const lanes = [
      { y: 3.05, color: INK.voltage, key: "a" },
      { y: 1.15, color: INK.velocity, key: "b" },
    ].map(({ y, color, key }) => {
      kit.box(
        [4, 0.06, 0.5],
        kit.material("#CBD5E1"),
        [-1.4, y - 0.98, 0],
        bench,
      );
      const ring = currentRing(kit, [0, y, 0], SMALL, {
        count: 10,
        parent: bench,
      });
      const magnet = barMagnet(kit, [0, y, 0], [1.1, 0.4, 0.4], bench);
      const lamp = kit.ion("", color, 0.12, bench);
      lamp.position.set(-2.9, y - 0.72, 0.3);
      return { ring, magnet, key };
    });
    const graph = plot(
      kit,
      [0.75, 0.75, 0],
      3,
      2.8,
      ["Time (s)", "Emf (mV)"],
      [0, 5.2],
      [0, 70],
    );
    const guides = [graph.curve("#C4B5FD", 0.02), graph.curve("#FDBA74", 0.02)];
    const traces = [
      graph.curve(INK.voltage, 0.045),
      graph.curve(INK.velocity, 0.045),
    ];
    const dots = [graph.dot(INK.voltage, 0.12), graph.dot(INK.velocity, 0.12)];
    let clock = 0;
    let was = "";
    return ({ dt, v }) => {
      const key = `${v.a.toFixed(1)}|${v.b.toFixed(1)}`;
      if (key !== was) {
        was = key;
        clock = 0;
      }
      clock += dt;
      if (clock > Math.max(v.a, v.b) + 1.6) clock = 0;
      lanes.forEach(({ ring, magnet, key: id }, i) => {
        const time = v[id];
        const part = Math.min(1, clock / time);
        magnet.position.x = -FAR * 0.82 * (1 - part);
        const now = emf(clock, time);
        ring.run(dt, -now * 0.02);
        const shape = (t: number) => emf(t, time);
        guides[i](shape, time, time);
        traces[i](shape, time, Math.min(clock, time));
        dots[i](Math.min(clock, 5.2), now);
      });
    };
  },
};

export default function SameFluxLessTime() {
  return <Stage lab={lab} />;
}
