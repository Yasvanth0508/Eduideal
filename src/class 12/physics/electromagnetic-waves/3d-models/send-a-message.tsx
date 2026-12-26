"use client";

import React from "react";
import * as THREE from "three";
import { clamp, INK, num, Stage, type Lab, type V3 } from "../../shared/lab";
import { E_TONE, string } from "../../shared/waves";

const SPEED = 1.7;
const TX = -3.2;
const RX = 3.2;
const SPAN = RX - TX;
/** Slow message: a little tune between 0 and 1. */
const message = (s: number) =>
  0.5 + 0.5 * Math.sin(s * 1.35) * Math.cos(s * 0.42);
const lab: Lab = {
  title: "From Antenna to Antenna",
  badge: "Radio waves",
  view: { position: [0.4, 3.2, 9.3], target: [0, 2.05, 0] },
  controls: [
    {
      id: "f",
      label: "Frequency of the transmitter",
      min: 0.5,
      max: 1.5,
      step: 0.1,
      initial: 0.8,
      display: (value) => `${num(value, 1)} ×`,
      modes: ["carry"],
    },
    {
      id: "on",
      label: "Transmitter",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "on" : "off"),
      modes: ["carry"],
    },
  ],
  readouts: (_v, mode) =>
    mode === "am"
      ? [
          ["AM", "amplitude carries the message"],
          ["Band", "530 kHz to 1710 kHz"],
        ]
      : mode === "fm"
        ? [
            ["FM", "frequency carries the message"],
            ["Band", "88 MHz to 108 MHz"],
          ]
        : [
            ["Wave between the antennas", "needs no wire and no air"],
            ["Speed", "3 × 10⁸ m/s"],
          ],
  modes: [
    {
      id: "carry",
      label: "Send and receive",
      steps: [
        {
          title: "Shake the electrons",
          text: "An AC source drives electrons up and down in the left antenna. Accelerated charges send out a wave.",
          set: { on: 1, f: 0.8 },
        },
        {
          title: "The wave travels",
          text: "The electric field runs through empty space. It needs no wire and no air.",
          equation: "c = 3 × 10⁸ m/s",
          set: { on: 1, f: 0.8 },
        },
        {
          title: "The other antenna answers",
          text: "When the wave arrives, its electric field pushes the electrons of the right antenna up and down. They dance with the same frequency, and the lamp glows.",
          set: { on: 1, f: 1.2 },
        },
        {
          title: "Switch off",
          text: "The last waves are still on their way. The right antenna stops a little later.",
          set: { on: 0 },
        },
      ],
      legend: [
        [INK.electron, "Electrons in the antennas"],
        [E_TONE, "Electric field of the wave"],
        [INK.gold, "Signal received"],
      ],
      takeaway:
        "Hertz showed this in 1887. Radio, television and mobile phones still work in this way.",
    },
    {
      id: "am",
      label: "AM radio",
      steps: [
        {
          title: "Put a message on the wave",
          text: "The gold line is the sound that we want to send. The fast wave carries it.",
          set: {},
        },
        {
          title: "Amplitude modulation",
          text: "The height of the fast wave follows the sound. Its frequency stays the same. The receiver reads the height.",
          equation: "AM: amplitude changes",
          set: {},
        },
      ],
      legend: [
        [INK.gold, "Message (sound)"],
        [E_TONE, "Carrier wave"],
      ],
      takeaway: "AM: the amplitude of the radio wave carries the message.",
    },
    {
      id: "fm",
      label: "FM radio",
      steps: [
        {
          title: "Another way",
          text: "The same message, but now the height of the wave never changes.",
          set: {},
        },
        {
          title: "Frequency modulation",
          text: "Where the sound is high, the waves are packed closely. Where it is low, they are wide apart. Noise changes the height of a wave, so FM sounds much cleaner.",
          equation: "FM: frequency changes",
          set: {},
        },
      ],
      legend: [
        [INK.gold, "Message (sound)"],
        [E_TONE, "Carrier wave"],
      ],
      takeaway: "FM: the frequency of the radio wave carries the message.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 2.4);
    const Y = 2.2;
    const steel = kit.metal("#94A3B8");
    for (const x of [TX, RX]) {
      kit.cylinder(0.075, 1.35, steel, [x, Y + 0.78, 0]);
      kit.cylinder(0.075, 1.35, steel, [x, Y - 0.78, 0]);
      kit.cylinder(0.1, 0.75, kit.material("#64748B"), [x, 0.42, 0]);
      kit.cylinder(0.45, 0.1, kit.material("#475569"), [x, 0.06, 0]);
    }
    kit.label("Transmitter", [TX, 4.1, 0]);
    kit.label("Receiver", [RX, 4.1, 0], { tone: INK.gold });
    const electrons = [TX, RX].map((x) =>
      Array.from({ length: 10 }, (_, i) => {
        const ball = kit.electron();
        return { ball, x, home: (i < 5 ? 0.25 : -1.45) + (i % 5) * 0.3 };
      }),
    );
    const lamp = kit.bulb([RX, Y - 0.1, 0.32]);
    lamp.group.scale.setScalar(0.72);
    const wave = string(kit, E_TONE, 0.045);
    const sway = (k: number, value: number) =>
      electrons[k].forEach(({ ball, x, home }) =>
        ball.position.set(x, Y + home + value * 0.22, 0.1),
      );
    if (mode !== "carry") {
      const fm = mode === "fm";
      const sound = string(kit, INK.gold, 0.04);
      kit.label("Sound", [-1.9, 4.15, 0], { tone: INK.gold });
      const cone = kit.mesh(
        new THREE.CylinderGeometry(0.4, 0.14, 0.3, 28),
        kit.material("#A16207"),
        [RX, 0.95, 0.55],
      );
      cone.rotation.x = Math.PI / 2;
      // Phase of the FM wave: the integral of its frequency.
      const TABLE = 1200;
      const total: number[] = [0];
      const stepSize = 90 / TABLE;
      for (let i = 1; i <= TABLE; i++)
        total.push(
          total[i - 1] + (1.6 + 5.2 * message((i - 0.5) * stepSize)) * stepSize,
        );
      const phaseOf = (s: number) => {
        const p = clamp(s / stepSize, 0, TABLE - 1);
        const i = Math.floor(p);
        return total[i] + (total[i + 1] - total[i]) * (p - i);
      };
      let time = 8;
      return ({ dt, t }) => {
        time += dt;
        if (time > 80) time = 8;
        const signal = (s: number) =>
          fm
            ? 0.42 * Math.sin(phaseOf(s) * 2.4)
            : (0.1 + 0.62 * message(s)) * Math.sin(s * 13);
        const xs = Array.from(
          { length: 191 },
          (_, i) => TX + 0.2 + (i / 190) * (SPAN - 0.4),
        );
        const late = (x: number) => time - (x - TX) / SPEED;
        wave.draw(xs.map((x): V3 => [x, Y + signal(late(x)), 0]));
        const rough = xs.filter((_, i) => i % 3 === 0);
        sound.draw(
          rough.map((x): V3 => [x, 3.25 + message(late(x)) * 0.75, -0.2]),
        );
        sway(0, signal(time) * 1.6);
        sway(1, signal(time - SPAN / SPEED) * 1.6);
        const loud = message(time - SPAN / SPEED);
        lamp.set(loud * 0.8);
        cone.scale.setScalar(1 + loud * 0.22 + Math.sin(t * 30) * loud * 0.05);
      };
    }
    const fronts = Array.from({ length: 6 }, () =>
      string(kit, "#5EC4CD", 0.018, undefined, 0.6),
    );
    // History of the transmitter, so the wave keeps what was sent before.
    const history: { s: number; value: number }[] = [];
    let time = 0;
    let phase = 0;
    let power = 0;
    const sent = (s: number) => {
      for (let i = history.length - 1; i > 0; i--)
        if (history[i - 1].s <= s) {
          const a = history[i - 1];
          const b = history[i];
          const f = clamp((s - a.s) / Math.max(1e-6, b.s - a.s));
          return a.value + (b.value - a.value) * f;
        }
      return 0;
    };
    return ({ dt, v }) => {
      time += dt;
      phase += dt * v.f * Math.PI * 2;
      power += ((v.on > 0.5 ? 1 : 0) - power) * Math.min(1, dt * 6);
      const now = Math.sin(phase) * power;
      if (dt > 0) history.push({ s: time, value: now });
      while (history.length > 500) history.shift();
      wave.draw(
        Array.from({ length: 111 }, (_, i): V3 => {
          const x = TX + 0.15 + (i / 110) * (SPAN - 0.3);
          const far = (x - TX) / SPAN;
          return [x, Y + sent(time - (x - TX) / SPEED) * (0.95 - far * 0.4), 0];
        }),
      );
      sway(0, now);
      const arrived = sent(time - SPAN / SPEED);
      sway(1, arrived * 0.7);
      lamp.set(clamp(Math.abs(arrived) * 0.95));
      fronts.forEach((ring, i) => {
        // One ring for each crest that is on its way.
        const wavelength = SPEED / v.f;
        const r =
          ((((phase - Math.PI / 2) / (Math.PI * 2)) % 1) + i) * wavelength;
        const strong = Math.abs(sent(time - r / SPEED));
        ring.draw(
          Array.from({ length: 65 }, (_, k): V3 => {
            const a = (k / 64) * Math.PI * 2;
            return [TX + Math.cos(a) * r, Y, Math.sin(a) * r];
          }),
          r > 0.2 && r < 6.6 && strong > 0.4,
        );
      });
    };
  },
};

export default function SendAMessage() {
  return <Stage lab={lab} />;
}
