"use client";

import React from "react";
import {
  ATOM,
  jumpLine,
  lightColor,
  nucleus,
  onRing,
  photon,
  ring,
  shine,
  spark,
  tail,
} from "../../shared/atom";
import { clamp, num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";

const radius = (n: number) => 0.16 + 0.3 * n;
const lower = (v: Record<string, number>) => Math.round(v.a);
const upper = (v: Record<string, number>) =>
  Math.max(lower(v) + 1, Math.round(v.b));
const region = (nm: number) =>
  nm < 380 ? "ultraviolet" : nm > 720 ? "infrared" : "visible";
const NAMES = ["", "Lyman", "Balmer", "Paschen", "Brackett", "Pfund"];
/** Ruler with powers of ten, from 90 nm to 9000 nm. */
const LONG = 7;
const place = (nm: number) => (Math.log10(nm / 90) / 2 - 0.5) * LONG;
const lab: Lab = {
  title: "Jump and Shine",
  badge: "1/λ = R(1/n₁² − 1/n₂²)",
  night: "space",
  view: { position: [0.3, 4.5, 9.6], target: [0, 1.95, 0] },
  controls: [
    {
      id: "b",
      label: "Initial shell n₂",
      min: 2,
      max: 7,
      step: 1,
      initial: 3,
    },
    {
      id: "a",
      label: "Final shell n₁",
      min: 1,
      max: 5,
      step: 1,
      initial: 2,
    },
  ],
  readouts: (v) => {
    const nm = jumpLine(upper(v), lower(v));
    return [
      ["Jump", `${upper(v)} → ${lower(v)}`],
      ["Wavelength λ", `${num(nm, 0)} nm`],
      ["Wave number 1/λ", `${num(100 / nm, 3)} × 10^(7) m^(−1)`],
      ["Light", region(nm)],
      ["Series", NAMES[lower(v)]],
    ];
  },
  modes: [
    {
      id: "jump",
      label: "Choose a jump",
      steps: [
        {
          title: "From 3 to 2",
          text: "The electron jumps inwards. The photon flies to the ruler and marks its wavelength: 656 nm, red light.",
          equation: "1/λ = R(1/2² − 1/3²)",
          set: { b: 3, a: 2 },
        },
        {
          title: "A larger jump",
          text: "From 5 to 2 the electron loses more energy. The wavelength is shorter: violet light.",
          set: { b: 5, a: 2 },
        },
        {
          title: "Down to the first shell",
          text: "Every jump to n = 1 is very large. The light is ultraviolet, and our eyes cannot see it.",
          set: { b: 2, a: 1 },
        },
        {
          title: "Small jumps far outside",
          text: "From 5 to 4 the electron loses little energy. The light is infrared.",
          set: { b: 5, a: 4 },
        },
        {
          title: "Collect the lines",
          text: "Now choose your own jumps. The ruler remembers all lines you have made.",
          set: { b: 4, a: 2 },
        },
      ],
      legend: [
        [ATOM.uv, "Ultraviolet"],
        ["#7BE84A", "Visible light"],
        [ATOM.infrared, "Infrared"],
        [ATOM.electron, "Electron"],
      ],
      takeaway:
        "Large jump, short wavelength. n₁ is the final shell, n₂ is the initial shell.",
    },
  ],
  build(kit) {
    const world = kit.group([0, 2.75, -0.5]);
    world.rotation.x = 0.16;
    world.scale.setScalar(1.25);
    nucleus(kit, 1, 0, 0.13, world, 6);
    const rings = [1, 2, 3, 4, 5, 6, 7].map((n) => {
      const line = ring(kit, radius(n), ATOM.orbit, {
        parent: world,
        thick: 0.012,
      });
      if (n < 6)
        kit.label(String(n), onRing(radius(n), Math.PI + 0.35), {
          parent: world,
        });
      return line;
    });
    const electron = spark(kit, 0.11, world);
    const wake = tail(kit, ATOM.electron, 9, 0.32, world);

    // Ruler: ultraviolet, visible light, infrared.
    const rule = kit.group([0, 0.8, 1.6]);
    rule.rotation.x = -0.5;
    const back = kit.box(
      [LONG + 0.3, 0.62, 0.06],
      shine("#070B16"),
      [0, 0, -0.05],
      rule,
    );
    back.userData.lift = -0.2;
    const zone = (from: number, to: number, color: string, opacity = 1) => {
      const a = place(from);
      const b = place(to);
      const part = kit.box(
        [b - a, 0.12, 0.02],
        shine(color, opacity),
        [(a + b) / 2, -0.24, 0],
        rule,
      );
      part.userData.lift = 0.1;
    };
    zone(90, 380, ATOM.uv, 0.55);
    for (let i = 0; i < 17; i++)
      zone(380 + i * 20, 400 + i * 20, lightColor(390 + i * 20));
    zone(720, 9000, ATOM.infrared, 0.5);
    for (const [nm, name] of [
      [100, "100 nm"],
      [1000, "1000 nm"],
      [9000, "9000 nm"],
    ] as [number, string][])
      kit.label(name, [place(nm), -0.52, 0.05], { parent: rule });
    kit.label("Ultraviolet", [place(190), 0.52, 0], {
      parent: rule,
      tone: ATOM.uv,
    });
    kit.label("Visible", [place(525), 0.52, 0], {
      parent: rule,
      tone: "#7BE84A",
    });
    kit.label("Infrared", [place(2600), 0.52, 0], {
      parent: rule,
      tone: ATOM.infrared,
    });
    const lines = new Map<
      string,
      { bar: { visible: boolean }; seen: boolean }
    >();
    for (let a = 1; a <= 5; a++)
      for (let b = a + 1; b <= 7; b++) {
        const nm = jumpLine(b, a);
        const bar = kit.box(
          [0.028, 0.36, 0.02],
          shine(lightColor(nm)),
          [place(nm), 0.03, 0.01],
          rule,
        );
        bar.userData.lift = 0.3;
        bar.visible = false;
        lines.set(`${b}${a}`, { bar, seen: false });
      }
    const light = photon(kit, undefined, 0.034);
    const splash = new Map<string, ReturnType<typeof kit.halo>>();
    let clock = 0;
    let was = "";
    let angle = 0.6;
    let flown = "";
    return ({ dt, v }) => {
      const a = lower(v);
      const b = upper(v);
      const key = `${b}${a}`;
      if (key !== was) {
        was = key;
        clock = 0;
      }
      clock += dt;
      const c = clock % 5.2;
      const at = 1.1;
      const go = smooth(c, at, at + 0.4) * (1 - smooth(c, 4.6, 5.1));
      const r = radius(b) + (radius(a) - radius(b)) * go;
      angle += (2.6 / Math.sqrt(r)) * dt;
      const where = (behind: number): V3 =>
        onRing(r, angle - (behind * 0.8) / Math.sqrt(r));
      electron.position.set(...where(0));
      wake(where);
      rings.forEach((line, i) => {
        const on = i + 1 === a || i + 1 === b;
        line.material.opacity = on ? 1 : 0.28;
        line.material.color.set(i + 1 === a ? ATOM.allowed : ATOM.orbit);
      });
      const nm = jumpLine(b, a);
      const color = lightColor(nm);
      const goal: V3 = [place(nm), 0.85, 1.66];
      const share = (c - at) / 1.6;
      light([0.5, 2.75, 0.2], goal, share, color, {
        waves: clamp(9 - 3 * Math.log10(nm / 90), 2.4, 9),
        length: 1.3,
        height: 0.16,
        visible: c > at,
      });
      if (share >= 1) lines.get(key)!.seen = true;
      for (const { bar, seen } of lines.values()) bar.visible = seen;
      if (!splash.has(color)) {
        const halo = kit.halo(color, 0.9, goal);
        halo.userData.lift = 0.9;
        splash.set(color, halo);
      }
      if (flown && flown !== color) splash.get(flown)!.visible = false;
      flown = color;
      const halo = splash.get(color)!;
      const pop = share >= 1 ? 1 - smooth(share, 1, 2.1) : 0;
      halo.visible = pop > 0.02;
      halo.position.set(...goal);
      halo.scale.setScalar(0.5 + pop * 0.8);
      halo.material.opacity = pop;
    };
  },
};

export default function JumpAndShine() {
  return <Stage lab={lab} />;
}
