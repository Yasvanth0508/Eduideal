"use client";

import React from "react";
import {
  ATOM,
  BALMER,
  lightColor,
  nucleus,
  onRing,
  photon,
  rainbow,
  ring,
  shine,
  spark,
  tail,
  trace,
} from "../../shared/atom";
import { clamp, smooth, Stage, type Lab, type V3 } from "../../shared/lab";

const START = 2.15;
const END = 0.2;
const FALL = 8.5;
/** Radius while the electron loses energy: slowly at first, then faster. */
const radiusAt = (u: number) => END + (START - END) * Math.cbrt(1 - clamp(u));
/** Angle on the way in. It turns faster and faster. */
const ANGLES = (() => {
  const list = [0];
  for (let i = 1; i <= 400; i++)
    list.push(
      list[i - 1] + (FALL / 400) * 2.3 * (START / radiusAt(i / 400)) ** 1.15,
    );
  return list;
})();
const angleAt = (u: number) => {
  const place = clamp(u) * 400;
  const i = Math.min(399, Math.floor(place));
  return ANGLES[i] + (ANGLES[i + 1] - ANGLES[i]) * (place - i);
};
/** The light changes from red to violet on the way in. */
const waveAt = (u: number) => 700 - 310 * clamp(u) ** 1.1;

const lab: Lab = {
  title: "The Falling Electron",
  badge: "Why Rutherford's atom fails",
  night: "space",
  view: { position: [0.6, 4.6, 9], target: [0, 1.95, 0] },
  controls: [
    {
      id: "law",
      label: "The electron follows",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "nature" : "classical physics"),
      modes: ["spiral"],
    },
  ],
  readouts: (v, mode) =>
    mode === "spiral"
      ? v.law > 0.5
        ? [
            ["Radius", "stays 0.53 Å"],
            ["Energy", "stays the same"],
            ["Atom", "stable"],
          ]
        : [
            ["Radius", "gets smaller"],
            ["Frequency of the light", "gets higher"],
            ["Time until the crash", "about 10^(−11) s"],
          ]
      : [
          ["Rutherford's atom", "continuous spectrum"],
          ["Real hydrogen", "separate lines"],
        ],
  modes: [
    {
      id: "spiral",
      label: "Will it crash?",
      steps: [
        {
          title: "A small planet",
          text: "In Rutherford's atom the electron circles the nucleus. On a circle the direction changes all the time, so the electron is accelerated.",
          set: { law: 0 },
        },
        {
          title: "Accelerated charges send out light",
          text: "This is a law of classical physics. The light carries energy away. So the electron loses energy and its path shrinks.",
          set: { law: 0 },
        },
        {
          title: "The crash",
          text: "It falls faster and faster on a spiral and hits the nucleus. Every atom would collapse in a tiny part of a second.",
          view: { position: [0.5, 4.4, 8.2], target: [0, 2.15, 0] },
          set: { law: 0 },
        },
        {
          title: "But atoms do not collapse",
          text: "You, this phone and the whole Earth are stable. So the model must be wrong at this point. Bohr found a new rule.",
          set: { law: 1 },
        },
      ],
      legend: [
        [ATOM.electron, "Electron"],
        [ATOM.proton, "Nucleus"],
        ["#FF4B4B", "Light at the start"],
        ["#7A3CFF", "Light near the end"],
      ],
      takeaway:
        "First drawback: by classical physics the electron must radiate and fall into the nucleus.",
    },
    {
      id: "spectra",
      label: "Which spectrum?",
      view: { position: [0.3, 3.2, 9.4], target: [0, 2.05, 0] },
      steps: [
        {
          title: "What the model predicts",
          text: "While the electron falls, the frequency changes without a break. All colours should appear: a continuous spectrum.",
        },
        {
          title: "What we really see",
          text: "Hydrogen gives only a few sharp lines, always at the same places. Rutherford's model cannot explain them.",
        },
      ],
      legend: [
        [ATOM.electron, "Electron"],
        ["#FF4B4B", "Hα, 6563 Å"],
        ["#2CD5F2", "Hβ, 4861 Å"],
        ["#6C5CFF", "Hγ, 4340 Å"],
      ],
      takeaway:
        "Second drawback: the model predicts a continuous spectrum, but hydrogen gives a line spectrum.",
    },
  ],
  build(kit, mode) {
    const pair = mode === "spectra";
    const size = pair ? 0.5 : 1;
    const middle: V3 = pair ? [-2.7, 3.05, 0] : [0, 1.45, 0];
    const atom = kit.group(middle);
    atom.scale.setScalar(size);
    if (pair) atom.rotation.x = 0.35;
    nucleus(kit, 1, 0, 0.15, atom, 6);
    const electron = spark(kit, 0.11, atom);
    const trail = tail(kit, ATOM.electron, 10, 0.34, atom);
    const path = trace(kit, "#FFB84D", 0.014, 0.75, atom);
    const flash = kit.halo("#FFFFFF", 1, [0, 0, 0], atom);
    flash.userData.lift = 1;
    const calm = ring(kit, 1.3, ATOM.allowed, { parent: atom });
    calm.visible = false;
    const rays = Array.from({ length: 7 }, () => ({
      shine: photon(kit, atom),
      from: [0, 0, 0] as V3,
      to: [0, 0, 0] as V3,
      color: "#FF4B4B",
      age: 9,
    }));
    const strip = pair
      ? rainbow(kit, [0.75, 3.05, 0], [4.7, 0.95])
      : rainbow(kit, [0, 3.95, -1.2], [5.2, 0.5]);
    const pointer = kit.halo("#FFFFFF", 0.4, [0, 0, 0.05], strip.group);
    pointer.userData.lift = 1;

    let real: ((t: number) => void) | null = null;
    if (pair) {
      kit.label("Rutherford's atom: all colours", [0.75, 3.85, 0], {
        tone: "#FF9A3D",
      });
      kit.label("Real hydrogen: only lines", [0.75, 2.15, 0], {
        tone: ATOM.allowed,
        steps: [1],
      });
      const other = kit.group([-2.7, 1.25, 0]);
      other.scale.setScalar(0.5);
      other.rotation.x = 0.35;
      nucleus(kit, 1, 0, 0.15, other, 6);
      for (const r of [0.5, 1.1, 1.95])
        ring(kit, r, ATOM.orbit, { parent: other });
      const calmOne = spark(kit, 0.11, other);
      const wake = tail(kit, ATOM.electron, 8, 0.3, other);
      const dark = kit.box(
        [4.84, 1.09, 0.05],
        shine("#05080F"),
        [0.75, 1.25, 0],
      );
      const lines = BALMER.map(([name, nm]) => {
        const x = 0.75 + ((nm - 390) / 320 - 0.5) * 4.7;
        const bar = kit.box([0.06, 0.95, 0.02], shine(lightColor(nm)), [
          x,
          1.25,
          0.05,
        ]);
        bar.userData.lift = 0.5;
        const light = kit.halo(lightColor(nm), 0.8, [x, 1.25, 0.06]);
        light.scale.set(0.5, 1.5, 1);
        light.material.opacity = 0.5;
        kit.label(name, [x, 0.55, 0.05], { steps: [1] });
        return { bar, light };
      });
      real = (t) => {
        const radius = 1.1;
        calmOne.position.set(...onRing(radius, t * 2));
        wake((back) => onRing(radius, t * 2 - back * 0.8));
        dark.visible = true;
        lines.forEach(({ light }, i) => {
          light.material.opacity = 0.42 + 0.14 * Math.sin(t * 2 + i);
        });
      };
      kit.label("Falling electron", [-2.7, 3.95, 0]);
      kit.label("Stable electron", [-2.7, 2.15, 0], { steps: [1] });
    } else {
      kit.label("Spectrum of its light", [0, 4.5, -1.2]);
      kit.label("Nucleus", [0, 2.2, 0], { to: [0, 1.6, 0], tone: ATOM.proton });
    }

    let clock = 0;
    let next = 0;
    let was = 0;
    return ({ t, dt, v }) => {
      const stable = !pair && v.law > 0.5;
      if (stable !== was > 0.5) {
        was = stable ? 1 : 0;
        clock = 0;
        next = 0;
      }
      clock += dt;
      if (clock > FALL + 1.8) {
        clock = 0;
        next = 0;
      }
      const u = clock / FALL;
      const crashed = !stable && u >= 1;
      const at = (share: number): V3 =>
        stable
          ? onRing(1.3, clock * 3 - (u - share) * 9)
          : onRing(radiusAt(share), angleAt(share));
      electron.visible = !crashed;
      if (!crashed) electron.position.set(...at(u));
      trail((back) => at(u - back * 0.02), !crashed);
      calm.visible = stable;
      if (!stable) {
        const steps = 260;
        const points: V3[] = [];
        for (let i = 0; i <= steps; i++) {
          const share = (i / steps) * clamp(u);
          points.push(at(share));
        }
        path.draw(points, u > 0.02);
        path.paint.opacity = crashed
          ? 0.75 * (1 - smooth(clock, FALL, FALL + 1.6))
          : 0.6;
      } else path.draw([], false);
      const boom = clock - FALL;
      flash.visible = crashed && boom < 1.2;
      flash.scale.setScalar(0.4 + 4.5 * smooth(boom, 0, 0.5));
      flash.material.opacity = 1 - smooth(boom, 0.1, 1.2);
      if (!stable && !crashed && clock > next) {
        const ray = rays.reduce((a, b) => (b.age > a.age ? b : a));
        const from = at(u);
        const angle = angleAt(u);
        const far = 3.1;
        ray.from = from;
        ray.to = [
          from[0] + Math.cos(angle) * far,
          0.9 * Math.sin(next * 5),
          from[2] - Math.sin(angle) * far,
        ];
        ray.color = lightColor(waveAt(u));
        ray.age = 0;
        next = clock + 0.62 - 0.3 * u;
      }
      rays.forEach((ray) => {
        ray.age += dt;
        // Fewer waves for red light, more for violet.
        ray.shine(ray.from, ray.to, ray.age / 1.7, ray.color, {
          waves: ray.color === "#FF4B4B" ? 3 : 4.5,
          height: 0.12,
          visible: ray.age < 1.7 && !stable,
        });
      });
      strip.stripes.forEach(({ bar, nm }) => {
        bar.visible = !stable && nm > waveAt(u) - 3;
      });
      pointer.visible = !stable && !crashed;
      pointer.position.x = strip.place(clamp(waveAt(u), 390, 710));
      real?.(t);
    };
  },
};

export default function FallingElectron() {
  return <Stage lab={lab} />;
}
