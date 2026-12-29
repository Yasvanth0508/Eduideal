"use client";

import React from "react";
import {
  INK,
  num,
  rod,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { B_TONE, E_TONE, string } from "../../shared/waves";

const lab: Lab = {
  title: "Walk Along a Light Wave",
  badge: "E ⊥ B ⊥ direction of travel",
  view: { position: [3.4, 4.1, 9.2], target: [0.1, 1.95, 0] },
  controls: [
    {
      id: "l",
      label: "Wavelength λ",
      min: 2,
      max: 6,
      step: 0.2,
      initial: 4,
      display: (value) => `${num(value, 1)} units`,
      modes: ["travel"],
    },
    {
      id: "e",
      label: "Peak electric field E₀",
      unit: "V/m",
      min: 20,
      max: 100,
      step: 5,
      initial: 60,
    },
    {
      id: "s",
      label: "Clock",
      min: 0,
      max: 1,
      step: 0.1,
      initial: 0.5,
      modes: ["travel"],
      display: (value) =>
        value < 0.05 ? "stopped" : value < 0.6 ? "slow" : "faster",
    },
    {
      id: "n",
      label: "Direction of E at this moment",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      modes: ["energy"],
      display: (value) => (value > 0.5 ? "up" : "down"),
    },
  ],
  readouts: (v, mode) => {
    const b = v.e / 3e8;
    return [
      ["Peak magnetic field B₀ = E₀/c", `${num(b * 1e7, 2)} × 10⁻⁷ T`],
      ...(mode === "energy"
        ? ([
            [
              "Poynting vector S = EB/μ₀",
              `${num((v.e * b) / (4e-7 * Math.PI), 2)} W/m²`,
            ],
          ] as [string, string][])
        : ([
            ["Phase between E and B", "0°"],
            ["Speed in vacuum", "3 × 10⁸ m/s"],
          ] as [string, string][])),
    ];
  },
  modes: [
    {
      id: "travel",
      label: "The travelling wave",
      steps: [
        {
          title: "Freeze the wave",
          text: "At each place there is an electric field, upwards or downwards, and a magnetic field at right angles to it.",
          equation: "E = E₀ sin(kz − ωt)",
          set: { s: 0, l: 4, e: 60 },
        },
        {
          title: "Let it run",
          text: "The whole pattern moves along the z-axis with the speed of light. At one fixed place the fields only swing to and fro.",
          set: { s: 0.5 },
        },
        {
          title: "Always in step",
          text: "Where E is largest, B is largest too. Where E is zero, B is zero. Both are in the same phase.",
          equation: "B = B₀ sin(kz − ωt)",
          set: { s: 0.3 },
        },
        {
          title: "A shorter wavelength",
          text: "The speed stays the same, so more waves pass in each second: the frequency is higher.",
          equation: "c = νλ",
          set: { s: 0.5, l: 2.2 },
        },
        {
          title: "A stronger wave",
          text: "Both fields grow together. Their ratio is always the speed of light.",
          equation: "E₀ / B₀ = c",
          set: { l: 4, e: 100 },
        },
      ],
      legend: [
        [E_TONE, "Electric field E, along x"],
        [B_TONE, "Magnetic field B, along y"],
        [INK.velocity, "Direction of travel, z"],
      ],
      takeaway:
        "An electromagnetic wave is transverse: both fields are perpendicular to the direction of travel.",
    },
    {
      id: "energy",
      label: "Which way does it go?",
      steps: [
        {
          title: "Turn E into B",
          text: "Point the fingers of your right hand along E and turn them into B. The thumb shows the direction of travel.",
          equation: "E × B",
          set: { n: 1, e: 60 },
        },
        {
          title: "Half a wave later",
          text: "Both fields point the other way now. But the direction of travel is the same.",
          equation: "(−E) × (−B) = E × B",
          set: { n: 0 },
        },
        {
          title: "The energy flows with it",
          text: "The gold arrow is the Poynting vector S. Its length is the energy that passes through one square metre in one second.",
          equation: "S = (E × B) / μ₀",
          set: { n: 1, e: 100 },
        },
      ],
      legend: [
        [E_TONE, "Electric field E"],
        [B_TONE, "Magnetic field B"],
        [INK.gold, "Poynting vector S"],
      ],
      takeaway:
        "The Poynting vector always points forwards, along the direction in which the wave travels.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 3.6);
    const Y = 2.05;
    const axis = vector(kit, INK.velocity, 0.035);
    axis([-3.9, Y, 0], [4.05, Y, 0]);
    if (mode === "energy") {
      const E = vector(kit, E_TONE, 0.1);
      const B = vector(kit, B_TONE, 0.1);
      const S = vector(kit, INK.gold, 0.12);
      const tag = (tone: string, name: string) => {
        const group = kit.group();
        kit.label(name, [0, 0, 0], { tone, parent: group });
        return group;
      };
      const tags = [tag(E_TONE, "E"), tag(B_TONE, "B"), tag(INK.gold, "S")];
      const arc = Array.from({ length: 12 }, () => rod(kit, "#64748B", 0.03));
      const head = vector(kit, "#64748B", 0.03);
      const sheet = kit.box(
        [0.03, 2.2, 2.2],
        kit.material("#E2E8F0", { opacity: 0.45 }),
        [0, Y, 0],
      );
      sheet.userData.lift = -1;
      const lumps = Array.from({ length: 10 }, (_, i) => ({
        y: ((i * 7) % 5) * 0.42 - 0.84,
        z: ((i * 3) % 5) * 0.42 - 0.84,
        ball: kit.ion("", INK.gold, 0.09),
      }));
      let turn = 1;
      return ({ dt, t, v }) => {
        turn += ((v.n > 0.5 ? 1 : -1) - turn) * Math.min(1, dt * 4);
        const size = 0.7 + (v.e / 100) * 0.95;
        E([0, Y, 0], [0, Y + turn * size, 0], Math.abs(turn) > 0.1);
        B([0, Y, 0], [0, Y, turn * size], Math.abs(turn) > 0.1);
        const flow = (v.e / 100) ** 2;
        S([0, Y, 0], [0.7 + flow * 2.2 * turn * turn, Y, 0]);
        tags[0].position.set(0.3, Y + turn * size * 0.85, 0);
        tags[1].position.set(0.25, Y - 0.28, turn * size);
        tags[2].position.set(0.7 + flow * 2.2, Y + 0.4, 0);
        const at = (a: number): V3 => [
          0,
          Y + Math.cos(a) * 0.62 * turn,
          Math.sin(a) * 0.62 * turn,
        ];
        const full = Math.PI / 2;
        arc.forEach((draw, i) =>
          draw(
            at((i / 12) * full * 0.85),
            at(((i + 1) / 12) * full * 0.85),
            Math.abs(turn) > 0.6,
          ),
        );
        head(at(full * 0.8), at(full), Math.abs(turn) > 0.6);
        lumps.forEach(({ y, z, ball }, i) => {
          const u = (t * 0.28 + i / 10) % 1;
          ball.position.set(-3.6 + u * 7.2, Y + y, z);
          ball.scale.setScalar(
            Math.max(
              0.01,
              Math.min(1, u * 8, (1 - u) * 8) * (0.3 + flow * 0.9),
            ),
          );
        });
      };
    }
    const COUNT = 35;
    const arrows = Array.from({ length: COUNT }, (_, i) => ({
      x: -3.75 + (i / (COUNT - 1)) * 7.4,
      e: vector(kit, E_TONE, 0.026),
      b: vector(kit, B_TONE, 0.026),
    }));
    const edges = [string(kit, E_TONE, 0.03), string(kit, B_TONE, 0.03)];
    kit.label("x: electric field", [-3.75, 4.05, 0], { tone: E_TONE });
    kit.label("y: magnetic field", [-3.7, 1.5, 1.9], { tone: B_TONE });
    kit.label("z: travel", [3.35, 2.75, 0], { tone: INK.velocity });
    const ruler = [
      rod(kit, INK.gold, 0.025),
      rod(kit, INK.gold, 0.02),
      rod(kit, INK.gold, 0.02),
    ];
    const length = kit.group();
    kit.label("one wavelength λ", [0, 0, 0], {
      tone: INK.gold,
      parent: length,
    });
    let phase = 0;
    return ({ dt, v }) => {
      phase += dt * v.s * 2.4;
      const size = 0.45 + (v.e / 100) * 1.25;
      const k = (2 * Math.PI) / v.l;
      // The pattern moves by c·t, whatever the wavelength is.
      const wave = (x: number) => Math.sin(k * (x - phase));
      arrows.forEach(({ x, e, b }) => {
        const w = wave(x) * size;
        e([x, Y, 0], [x, Y + w, 0], Math.abs(w) > 0.06);
        b([x, Y, 0], [x, Y, w], Math.abs(w) > 0.06);
      });
      const line = Array.from({ length: 91 }, (_, i) => -3.75 + (i / 90) * 7.4);
      edges[0].draw(line.map((x): V3 => [x, Y + wave(x) * size, 0]));
      edges[1].draw(line.map((x): V3 => [x, Y, wave(x) * size]));
      // Ruler between two crests, as long as they are in the picture.
      const first = phase + v.l / 4;
      let crest = first + Math.ceil((-3.6 - first) / v.l) * v.l;
      if (crest + v.l > 3.7) crest -= v.l;
      const shown = crest > -3.7;
      ruler[0](
        [crest, Y + size + 0.22, 0],
        [crest + v.l, Y + size + 0.22, 0],
        shown,
      );
      ruler[1]([crest, Y + size + 0.08, 0], [crest, Y + size + 0.36, 0], shown);
      ruler[2](
        [crest + v.l, Y + size + 0.08, 0],
        [crest + v.l, Y + size + 0.36, 0],
        shown,
      );
      length.visible = shown;
      length.position.set(crest + v.l / 2, Y + size + 0.5, 0);
    };
  },
};

export default function WaveWalk() {
  return <Stage lab={lab} />;
}
