"use client";

import React from "react";
import * as THREE from "three";
import {
  BALMER,
  inBall,
  lightColor,
  rainbow,
  shine,
  swarm,
} from "../../shared/atom";
import { mixColor, noise, Stage, type Lab, type V3 } from "../../shared/lab";
import { bar, beam, crystal, sparks } from "../../shared/optics";

/** Strong visible lines in nanometres. */
const GASES: { name: string; tone: string; lines: number[] }[] = [
  { name: "Hydrogen", tone: "#FF7AB6", lines: [656, 486, 434, 410] },
  { name: "Helium", tone: "#FFD9A0", lines: [668, 588, 502, 492, 471, 447] },
  { name: "Sodium", tone: "#FFC23D", lines: [589] },
  {
    name: "Neon",
    tone: "#FF6A3D",
    lines: [
      585, 594, 603, 607, 614, 622, 627, 633, 638, 640, 651, 660, 668, 693,
    ],
  },
  { name: "Mercury", tone: "#8FD3FF", lines: [405, 436, 546, 578] },
];
const lab: Lab = {
  title: "The Spectrum Lab",
  badge: "Bright lines and dark lines",
  night: "space",
  view: { position: [0.7, 3.6, 9.4], target: [0.1, 2, 0] },
  controls: [
    {
      id: "g",
      label: "Gas in the unknown lamp",
      min: 0,
      max: 4,
      step: 1,
      initial: 0,
      display: (value) => `sample ${"ABCDE"[value]}`,
      modes: ["fingerprint"],
    },
  ],
  readouts: (v, mode) =>
    mode === "fingerprint"
      ? [
          ["Lines of the sample", String(GASES[v.g].lines.length)],
          ["It must be", GASES[v.g].name],
        ]
      : [
          ["Hα", "6563 Å, red"],
          ["Hβ", "4861 Å, blue-green"],
          ["Hγ", "4340 Å, violet"],
          ["Hδ", "4102 Å, violet"],
        ],
  modes: [
    {
      id: "emission",
      label: "Emission",
      steps: [
        {
          title: "Make hydrogen shine",
          text: "A high voltage sends a current through hydrogen gas at low pressure. The atoms get energy and give it back as pink light.",
          view: { position: [-2.4, 2.9, 5.6], target: [-2.9, 1.7, 0] },
        },
        {
          title: "Split the light",
          text: "A narrow slit and a prism sort the light by its wavelength. The pink light consists of only a few colours.",
          view: { position: [0.3, 3.3, 6.6], target: [0, 1.6, 0] },
        },
        {
          title: "Bright lines on a dark background",
          text: "On the screen we see separate bright lines. This is the emission spectrum of hydrogen.",
        },
      ],
      legend: [
        ["#FF7AB6", "Hydrogen lamp"],
        ["#FF4B4B", "Hα"],
        ["#2CD5F2", "Hβ"],
        ["#6C5CFF", "Hγ and Hδ"],
      ],
      takeaway:
        "Emission spectrum: bright lines on a dark background. Hydrogen always gives the same lines.",
    },
    {
      id: "absorption",
      label: "Absorption",
      steps: [
        {
          title: "Start with white light",
          text: "A white lamp contains all colours. In front of it stands a glass box with cool hydrogen gas.",
          view: { position: [-2.2, 3, 6], target: [-2.4, 1.7, 0] },
        },
        {
          title: "The atoms pick their colours",
          text: "An atom takes only photons that fit exactly to one of its jumps. All other colours pass through the gas.",
          view: { position: [-0.8, 3, 6.2], target: [-1, 1.7, 0] },
        },
        {
          title: "Dark lines on a bright background",
          text: "The missing colours are dark lines. They lie at exactly the same places as the bright lines before.",
        },
      ],
      legend: [
        ["#EAF2FF", "White light"],
        ["#8FB8FF", "Hydrogen atoms"],
        ["#0B0F1A", "Missing colours"],
      ],
      takeaway:
        "Absorption spectrum: dark lines on a bright background, at the same wavelengths as in emission.",
    },
    {
      id: "fingerprint",
      label: "Fingerprints",
      view: { position: [0.2, 2.9, 9.4], target: [0, 2.15, 0] },
      steps: [
        {
          title: "Every element has its own lines",
          text: "Compare the unknown lamp with the five known spectra. Sample A has the four lines of hydrogen.",
          set: { g: 0 },
        },
        {
          title: "Try another sample",
          text: "One strong yellow line at 589 nm: that is sodium, the yellow light of old street lamps.",
          set: { g: 2 },
        },
        {
          title: "Many lines",
          text: "Neon has many lines in orange and red. So neon signs shine red.",
          set: { g: 3 },
        },
      ],
      legend: GASES.map(({ name, tone }): [string, string] => [tone, name]),
      takeaway:
        "A line spectrum is the fingerprint of an element. In this way we even know what the stars are made of.",
    },
  ],
  build(kit, mode) {
    if (mode === "fingerprint") {
      const W = 5.4;
      const strips = GASES.map(({ name, tone, lines }, i) => {
        const y = 3.0 - i * 0.62;
        const strip = rainbow(kit, [0.75, y, 0], [W, 0.44], undefined, {
          count: 1,
        });
        strip.stripes.forEach(({ bar: item }) => (item.visible = false));
        lines.forEach((nm) => strip.line(nm));
        kit.label(name, [-2.75, y, 0], { tone });
        return y;
      });
      const mystery = GASES.map(({ lines }) => {
        const strip = rainbow(kit, [0.75, 4.05, 0], [W, 0.62], undefined, {
          count: 1,
        });
        strip.stripes.forEach(({ bar: item }) => (item.visible = false));
        lines.forEach((nm) => {
          strip.line(nm, undefined, 0.06);
          const halo = kit.halo(
            lightColor(nm),
            1,
            [strip.place(nm), 0, 0.03],
            strip.group,
          );
          halo.scale.set(0.34, 1.1, 1);
          halo.material.opacity = 0.45;
        });
        return strip.group;
      });
      const lamps = GASES.map(({ tone }) => {
        const lamp = kit.group([-2.75, 4.05, 0]);
        const tube = kit.cylinder(
          0.11,
          1,
          shine(mixColor(tone, "#ffffff", 0.35)),
          [0, 0, 0],
          lamp,
        );
        tube.rotation.z = Math.PI / 2;
        for (const x of [-0.58, 0.58]) {
          const cap = kit.cylinder(
            0.13,
            0.2,
            kit.metal("#94A3B8"),
            [x, 0, 0],
            lamp,
          );
          cap.rotation.z = Math.PI / 2;
        }
        const halo = kit.halo(tone, 1.7, [0, 0, -0.1], lamp);
        halo.material.opacity = 0.7;
        return lamp;
      });
      const frame = [0, 1].map(() =>
        kit.box([W + 0.36, 0.03, 0.03], shine("#3EE787"), [0.75, 0, 0.05]),
      );
      const ends = [-1, 1].map((side) =>
        kit.box([0.03, 0.6, 0.03], shine("#3EE787"), [
          0.75 + (side * (W + 0.36)) / 2,
          0,
          0.05,
        ]),
      );
      const holder = kit.group();
      kit.label("Match", [3.95, 0, 0.1], { parent: holder, tone: "#3EE787" });
      let y = strips[0];
      return ({ t, dt, v }) => {
        const g = Math.round(v.g);
        mystery.forEach((group, i) => (group.visible = i === g));
        lamps.forEach((lamp, i) => (lamp.visible = i === g));
        lamps[g].children[3].scale.setScalar(1.7 + 0.08 * Math.sin(t * 9));
        y += (strips[g] - y) * Math.min(1, dt * 5);
        frame.forEach((item, i) => (item.position.y = y + (i ? 0.3 : -0.3)));
        ends.forEach((item) => (item.position.y = y));
        holder.position.y = y;
      };
    }
    const dark = mode === "absorption";
    const LEVEL = 1.6;
    const TIP: [number, number] = [0.05, LEVEL + 0.02];
    const metal = kit.metal("#94A3B8");
    const swing: ((t: number) => void)[] = [];
    if (!dark) {
      // Gas tube with a bright narrow middle part.
      const at: V3 = [-3.6, LEVEL, 0];
      const glass = kit.material("#FFC4E1", { opacity: 0.28 });
      for (const y of [-0.85, 0.85]) {
        kit.cylinder(0.24, 0.7, glass, [at[0], at[1] + y, 0]).renderOrder = 4;
        kit.cylinder(0.26, 0.14, metal, [at[0], at[1] + y * 1.45, 0]);
      }
      kit.cylinder(0.075, 1.1, shine("#FFD3E8"), at);
      const glow = kit.halo("#FF5CA8", 2.6, at);
      glow.scale.set(1.5, 2.7, 1);
      const inner = [-0.85, 0.85].map((y) => {
        const halo = kit.halo("#FF7AB6", 0.95, [at[0], at[1] + y, 0.05]);
        halo.material.opacity = 0.6;
        return halo;
      });
      kit.box([0.9, 0.18, 0.8], kit.material("#334155"), [at[0], 0.1, 0]);
      kit.cylinder(0.05, 3, metal, [at[0] - 0.42, 1.55, -0.1]);
      for (const y of [0.35, 2.9])
        kit.box([0.45, 0.05, 0.08], metal, [at[0] - 0.22, y, -0.05]);
      kit.label("Hydrogen at low pressure", [at[0] + 0.3, 3.45, 0], {
        tone: "#FF7AB6",
        steps: [0, 2],
      });
      swing.push((t) => {
        glow.material.opacity = 0.75 + 0.1 * Math.sin(t * 23) * Math.sin(t * 7);
        inner.forEach((halo, i) =>
          halo.scale.setScalar(0.95 + 0.08 * Math.sin(t * 11 + i * 2)),
        );
      });
    } else {
      const at: V3 = [-3.95, LEVEL, 0];
      kit.mesh(new THREE.SphereGeometry(0.3, 22, 16), shine("#FFFDF2"), at);
      kit.halo("#FFF3C4", 2, at);
      kit.cylinder(0.15, 0.32, metal, [at[0], LEVEL - 0.42, 0]);
      kit.cylinder(0.05, 1.05, metal, [at[0], 0.6, 0]);
      kit.cylinder(0.35, 0.08, metal, [at[0], 0.05, 0]);
      kit.label("White lamp", [at[0] + 0.15, 2.6, 0], { steps: [0, 2] });
      crystal(kit, new THREE.BoxGeometry(1.15, 1.2, 1), [-2.55, LEVEL, 0], {
        opacity: 0.14,
      });
      kit.box([1.3, 0.12, 1.1], kit.material("#334155"), [
        -2.55,
        LEVEL - 0.68,
        0,
      ]);
      kit.cylinder(0.07, 0.9, metal, [-2.55, 0.45, 0]);
      kit.label("Hydrogen gas", [-2.55, 2.62, 0], { tone: "#8FB8FF" });
      const homes = Array.from({ length: 24 }, (_, i): V3 => {
        const [x, y, z] = inBall(i, 24);
        return [-2.55 + x * 0.5, LEVEL + y * 0.5, z * 0.42];
      });
      const atoms = swarm(kit, homes, 0.05, () => "#8FB8FF");
      const hits = BALMER.map(([, nm], i) => {
        const halo = kit.halo(lightColor(nm), 0.5);
        halo.userData.lift = 0.5;
        return { halo, i };
      });
      swing.push((t) => {
        homes.forEach(([x, y, z], i) =>
          atoms.place(i, [
            x + 0.05 * Math.sin(t * 1.3 + i),
            y + 0.05 * Math.cos(t * 1.7 + i * 2),
            z,
          ]),
        );
        // Every now and then an atom takes a photon and flashes.
        hits.forEach(({ halo, i }) => {
          const clock = t * 0.8 + i * 0.27;
          const u = clock % 1;
          const [x, y, z] = homes[Math.floor(noise(Math.floor(clock), i) * 24)];
          halo.position.set(x, y, z);
          halo.scale.setScalar(0.2 + 0.5 * Math.sin(Math.PI * u));
          halo.material.opacity = 0.9 * Math.sin(Math.PI * u);
        });
      });
    }
    // Slit.
    const slit = dark ? -1.5 : -2.2;
    for (const z of [-0.36, 0.36])
      kit.box([0.08, 1.5, 0.62], kit.material("#475569"), [slit, LEVEL, z]);
    kit.box([0.3, 0.14, 1.3], kit.material("#334155"), [slit, LEVEL - 0.82, 0]);
    kit.cylinder(0.05, 0.75, metal, [slit, 0.4, 0]);
    kit.label("Slit", [slit, LEVEL + 1, 0], { steps: [1, 2] });
    // Prism.
    const prism = crystal(
      kit,
      bar(
        [
          [-0.62, -0.5],
          [0.62, -0.5],
          [0, 0.58],
        ],
        0.95,
      ),
      [TIP[0], LEVEL + 0.02, 0],
      { opacity: 0.3 },
    );
    prism.body.userData.lift = -0.2;
    kit.box([1.4, 0.1, 1.1], kit.material("#334155"), [
      TIP[0],
      LEVEL - 0.56,
      0,
    ]);
    kit.cylinder(0.07, 1, metal, [TIP[0], 0.5, 0]);
    kit.label("Prism", [TIP[0], LEVEL + 1, 0], { steps: [1, 2] });
    const white = beam(kit, dark ? "#EAF2FF" : "#FF9CCB", {
      radius: 0.026,
      parts: 1,
    });
    const run = sparks(kit, dark ? "#FFFFFF" : "#FF7AB6", 3, 0.32);
    const enter: V3 = [TIP[0] - 0.32, LEVEL + 0.03, 0];
    const start: V3 = [dark ? -3.6 : -3.5, LEVEL + 0.03, 0];
    // The prism bends violet most. The angles are drawn larger than in nature.
    const SCREEN = 3.05;
    const drop = (nm: number) => -0.02 - ((710 - nm) / 320) * 1.12;
    const shown = dark
      ? Array.from({ length: 22 }, (_, i) => 398 + i * 14.2).filter((nm) =>
          BALMER.every(([, line]) => Math.abs(line - nm) > 6),
        )
      : BALMER.map(([, nm]) => nm);
    const rays = shown.map((nm) => {
      const color = lightColor(nm);
      const go = beam(kit, color, {
        radius: dark ? 0.017 : 0.02,
        parts: 2,
        halo: dark ? 0.16 : 0.26,
        heads: false,
      });
      const exit: V3 = [
        TIP[0] + 0.33 - drop(nm) * 0.02,
        LEVEL + 0.03 + drop(nm) * 0.09,
        0,
      ];
      const end: V3 = [SCREEN - 0.06, LEVEL + 0.45 + drop(nm), 0];
      const points = [enter, exit, end];
      go(points);
      return { points, dots: dark ? null : sparks(kit, color, 2, 0.26) };
    });
    // Screen across the rays.
    kit.box([0.08, 1.75, 1.5], kit.material("#1E293B"), [
      SCREEN + 0.03,
      LEVEL - 0.1,
      0,
    ]);
    kit.cylinder(0.05, 0.8, metal, [SCREEN + 0.03, 0.4, 0]);
    for (const nm of shown) {
      const mark = kit.box(
        [0.02, dark ? 0.052 : 0.035, 1.3],
        shine(lightColor(nm)),
        [SCREEN - 0.03, LEVEL + 0.45 + drop(nm), 0],
      );
      mark.userData.lift = 0.4;
    }
    // The same picture, turned towards the viewer.
    const strip = rainbow(kit, [0.9, 4.05, -0.3], [5.2, 0.62]);
    strip.stripes.forEach(({ bar: item }) => (item.visible = dark));
    const lines = BALMER.map(([name, nm]) => {
      strip.line(nm, dark ? "#05080F" : undefined, 0.06);
      kit.label(name, [0.9 + strip.place(nm), 3.52, -0.3], { steps: [2] });
      if (dark) return null;
      const halo = kit.halo(
        lightColor(nm),
        1,
        [strip.place(nm), 0, 0.03],
        strip.group,
      );
      halo.scale.set(0.4, 1.15, 1);
      return halo;
    });
    kit.label(
      dark ? "Absorption spectrum" : "Emission spectrum",
      [0.9, 4.62, -0.3],
      { steps: [2] },
    );
    return ({ t }) => {
      swing.forEach((move) => move(t));
      white([start, enter]);
      run([start, enter], t * 0.6);
      rays.forEach(({ points, dots }, i) => dots?.(points, t * 0.5 + i * 0.21));
      lines.forEach((halo, i) => {
        if (halo) halo.material.opacity = 0.42 + 0.12 * Math.sin(t * 2.4 + i);
      });
    };
  },
};

export default function SpectrumLab() {
  return <Stage lab={lab} />;
}
