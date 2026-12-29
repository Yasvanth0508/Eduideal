"use client";

import React from "react";
import * as THREE from "three";
import { num, smooth, Stage, type Lab } from "../../shared/lab";
import { RAY, span, tag } from "../../shared/optics";
import { add, fall, hue, plate, pool, screen } from "../../shared/ripples";

const SOURCE = 2.5;
const SLITS = 1.45;
/** The bench is not to scale, but every fringe width keeps its right ratio. */
const long = (nm: number) => (nm / 600) * 0.24;
const gap = (mm: number) => mm * 1.6;
const far = (m: number) => m * 1.75;

const lab: Lab = {
  title: "Young's Double Slit Bench",
  badge: "β = λD/d",
  night: "lagoon",
  view: { position: [0.6, 5.3, 7.7], target: [0, 0.55, 0.1] },
  controls: [
    {
      id: "l",
      label: "Wavelength λ",
      unit: "nm",
      min: 420,
      max: 690,
      step: 10,
      initial: 600,
    },
    {
      id: "d",
      label: "Distance of the slits d",
      unit: "mm",
      min: 0.3,
      max: 1.2,
      step: 0.05,
      initial: 0.5,
      display: (value) => num(value, 2),
    },
    {
      id: "D",
      label: "Distance of the screen D",
      unit: "m",
      min: 1,
      max: 2,
      step: 0.05,
      initial: 2,
      display: (value) => num(value, 2),
    },
  ],
  readouts: (v) => [
    ["Fringe width β = λD/d", `${num((v.l * v.D) / v.d / 1000, 2)} mm`],
    ["First bright fringe", `${num((v.l * v.D) / v.d / 1000, 2)} mm`],
    ["First dark fringe", `${num((v.l * v.D) / v.d / 2000, 2)} mm`],
  ],
  modes: [
    {
      id: "build",
      label: "Build the experiment",
      steps: [
        {
          title: "One slit S",
          text: "A lamp of one colour lights the narrow slit S. Behind it the light spreads out in round waves. The screen is evenly bright.",
          set: { l: 600, d: 0.5, D: 2 },
        },
        {
          title: "Two slits A and B",
          text: "The wave from S reaches the slits A and B at the same moment. Each slit sends out a new round wave. Both waves come from one source, so they are coherent.",
          equation: "One source → two coherent sources",
          set: { l: 600, d: 0.5, D: 2 },
        },
        {
          title: "Fringes appear",
          text: "The two waves cross. Along some lines crest always meets crest: bright. Along the lines between them crest meets trough: dark. The screen shows bright and dark fringes.",
          equation: "Path difference nλ → bright",
          set: { l: 600, d: 0.5, D: 2 },
        },
        {
          title: "The centre is bright",
          text: "The middle of the screen is equally far from both slits. The waves arrive in step, so the central fringe is always bright.",
          equation: "Path difference = 0",
          set: { l: 600, d: 0.5, D: 2 },
          view: { position: [0, 3.4, 6.2], target: [0, 0.7, -1] },
        },
      ],
      legend: [
        [RAY.orange, "Crests of the light waves"],
        [RAY.white, "Fringe width β"],
      ],
      takeaway:
        "Two slits lit by one source are coherent and give steady bright and dark fringes.",
    },
    {
      id: "change",
      label: "Change the fringes",
      steps: [
        {
          title: "Blue light",
          text: "Blue light has a shorter wavelength. The fringes move closer together.",
          equation: "β ∝ λ",
          set: { l: 450, d: 0.5, D: 2 },
        },
        {
          title: "Red light",
          text: "Red light has a longer wavelength and gives wider fringes.",
          equation: "β ∝ λ",
          set: { l: 680, d: 0.5, D: 2 },
        },
        {
          title: "Slits further apart",
          text: "Twice the distance between the slits gives fringes of half the width.",
          equation: "β ∝ 1/d",
          set: { l: 600, d: 1, D: 2 },
        },
        {
          title: "Bring the screen nearer",
          text: "Near the slits the fringes are narrow. That is why the screen stands far away in a real experiment.",
          equation: "β ∝ D",
          set: { l: 600, d: 0.5, D: 1 },
        },
      ],
      legend: [
        [RAY.orange, "Crests of the light waves"],
        [RAY.white, "Fringe width β"],
      ],
      takeaway:
        "Wide fringes need a long wavelength, a far screen and slits close together.",
    },
  ],
  build(kit, mode) {
    const field = pool(kit, {
      width: 6.6,
      depth: 5.1,
      at: [0, 0.05, 0.1],
      cols: 188,
      gain: 1.05,
    });
    const first = plate(kit, 3.4, 0.55, SOURCE, "#B79C6C");
    const second = plate(kit, 6.6, 0.55, SLITS, "#B79C6C");
    const board = screen(kit, [6.6, 1.2], [0, 0.75, 0]);
    const lamp = kit.group([0, 0.35, 3.15]);
    const body = kit.cylinder(
      0.24,
      0.5,
      kit.metal("#475569"),
      [0, 0, 0.1],
      lamp,
      0.16,
    );
    body.rotation.x = -Math.PI / 2;
    const bulb = new THREE.MeshBasicMaterial({ color: "#FFFFFF" });
    kit.mesh(new THREE.SphereGeometry(0.13, 18, 12), bulb, [0, 0, -0.2], lamp);
    const glow = kit.halo("#FFFFFF", 1.1, [0, 0, -0.2], lamp);
    kit.label("S", [0, 0.78, SOURCE], { tone: RAY.sun });
    const names = ["A", "B"].map((name) => tag(kit, name));
    const beta = span(kit, RAY.white);
    const betaName = tag(kit, "β");
    const middle = tag(kit, "Central bright fringe", undefined, [3]);
    return ({ t, v, step }) => {
      const wave = long(v.l);
      const half = gap(v.d) / 2;
      const wall = SLITS - far(v.D);
      const two = mode === "change" || step > 0;
      const tone = hue(v.l);
      field.tint(tone);
      board.tint(tone);
      bulb.color.set(tone).lerp(new THREE.Color("#FFFFFF"), 0.5);
      glow.material.color.set(tone);
      const key = [wave, half, wall].map((x) => x.toFixed(2)).join() + two;
      const start = SOURCE - SLITS;
      const lead = Math.hypot(start, half);
      field.solve(key, (x, z0, out) => {
        const z = z0 + 0.1;
        if (z > SOURCE || z < wall) return;
        if (z > SLITS || !two) {
          const r = Math.hypot(x, z - SOURCE);
          add(out, r, 1 / wave, 1.3 * fall(r));
          return;
        }
        for (const side of [-half, half]) {
          const r = Math.hypot(x - side, z - SLITS);
          add(out, r, 1 / wave, 0.82 * fall(r), lead / wave, lead + r);
        }
      });
      const speed = 0.34;
      field.paint((t * speed) / wave, mode === "build" ? t * 1.7 : 1e8);
      first([[-0.045, 0.045]]);
      second(
        [
          [-half - 0.045, -half + 0.045],
          [half - 0.045, half + 0.045],
        ],
        SLITS,
        two,
      );
      board.group.position.z = wall - 0.06;
      const lit = mode === "build" ? smooth(t, 2.4, 3.4) : 1;
      board.paint((x) => {
        if (!two) return 0.4 * lit;
        const a = Math.hypot(x + half, wall - SLITS);
        const b = Math.hypot(x - half, wall - SLITS);
        return lit * Math.cos(((a - b) / wave) * Math.PI) ** 2;
      });
      names.forEach((put, i) =>
        put([i ? half + 0.06 : -half - 0.06, 0.78, SLITS], two),
      );
      const wide = (wave * far(v.D)) / (2 * half);
      const show = two && (mode === "change" || step === 2);
      beta([0, 1.5, wall], [wide, 1.5, wall], show);
      betaName([wide / 2, 1.74, wall], show);
      middle([0, 1.62, wall], mode === "build");
    };
  },
};

export default function YoungsBench() {
  return <Stage lab={lab} />;
}
