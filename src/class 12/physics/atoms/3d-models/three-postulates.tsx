"use client";

import React from "react";
import {
  ATOM,
  during,
  lightColor,
  nucleus,
  onRing,
  photon,
  ring,
  shine,
  spark,
  swarm,
  tail,
} from "../../shared/atom";
import {
  clamp,
  num,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";

/** The radii grow like n². */
const radius = (n: number) => 0.27 * n * n;
const allowed = (n: number) => Math.abs(n - Math.round(n)) < 0.03;
const RED = lightColor(656);
const lab: Lab = {
  title: "Bohr's Three Postulates",
  badge: "mvr = nh/2π, E₂ − E₁ = hν",
  night: "space",
  view: { position: [0.5, 5, 8], target: [0, 1.5, 0] },
  controls: [
    {
      id: "n",
      label: "Try an orbit: n =",
      min: 1,
      max: 3,
      step: 0.1,
      initial: 2,
      modes: ["orbits"],
    },
    {
      id: "m",
      label: "Quantum number n",
      min: 1,
      max: 3,
      step: 1,
      initial: 1,
      modes: ["momentum"],
    },
  ],
  readouts: (v, mode) =>
    mode === "orbits"
      ? [
          ["n", num(v.n, 1)],
          ["Orbit", allowed(v.n) ? "allowed" : "not allowed"],
          [
            "Light from the electron",
            allowed(v.n) ? "none" : "impossible orbit",
          ],
        ]
      : mode === "momentum"
        ? [
            ["Angular momentum", `${v.m} × h/2π`],
            ["Value", `${num(v.m * 1.055, 2)} × 10^(−34) J s`],
          ]
        : [
            ["E₂ (n = 3)", "−1.51 eV"],
            ["E₁ (n = 2)", "−3.40 eV"],
            ["Photon hν", "1.89 eV, red light"],
          ],
  modes: [
    {
      id: "orbits",
      label: "1 Quiet orbits",
      steps: [
        {
          title: "Stationary orbits",
          text: "Bohr said: there are certain orbits in which the electron does not radiate. It can circle there for ever without losing energy.",
          set: { n: 2 },
        },
        {
          title: "In between",
          text: "Between these orbits there is no place for the electron. Move the slider: only at whole numbers does the orbit turn green.",
          set: { n: 2.5 },
        },
        {
          title: "The next allowed orbit",
          text: "At n = 3 the electron is welcome again.",
          set: { n: 3 },
        },
      ],
      legend: [
        [ATOM.allowed, "Allowed orbit"],
        [ATOM.forbidden, "Not allowed"],
        [ATOM.electron, "Electron"],
      ],
      takeaway:
        "First postulate: in a stationary orbit the electron does not radiate energy.",
    },
    {
      id: "momentum",
      label: "2 Whole steps",
      view: { position: [0.6, 3.6, 8.8], target: [0, 1.75, 0] },
      steps: [
        {
          title: "Angular momentum",
          text: "An electron in an orbit has angular momentum, like a spinning wheel. The arrow shows it. Its length is mvr.",
          set: { m: 1 },
        },
        {
          title: "It grows in steps",
          text: "Nature allows only whole packets of h/2π: one packet, two packets, three packets. Never two and a half.",
          equation: "mvr = n × h / 2π",
          set: { m: 2 },
        },
        {
          title: "Three packets",
          text: "For n = 3 the arrow is three packets long. The number n is the principal quantum number.",
          set: { m: 3 },
        },
      ],
      legend: [
        ["#3CDDF2", "Angular momentum"],
        ["#FFD75E", "One packet h/2π"],
        [ATOM.electron, "Electron"],
      ],
      takeaway:
        "Second postulate: the angular momentum is a whole multiple of h/2π.",
    },
    {
      id: "jump",
      label: "3 Jumps",
      view: { position: [0.6, 5, 8.8], target: [0.4, 1.55, 0] },
      steps: [
        {
          title: "Jump down: light goes out",
          text: "The electron jumps from n = 3 to n = 2. The energy it loses leaves the atom as one photon of red light.",
          equation: "E₂ − E₁ = hν",
        },
        {
          title: "Jump up: light goes in",
          text: "A photon with exactly the right energy hits the atom. It disappears, and the electron jumps from n = 2 to n = 3.",
        },
      ],
      legend: [
        [RED, "Photon of red light"],
        [ATOM.electron, "Electron"],
        [ATOM.orbit, "Orbits"],
      ],
      takeaway:
        "Third postulate: light is emitted or absorbed only when the electron jumps.",
    },
  ],
  build(kit, mode) {
    const y = mode === "momentum" ? 0.75 : 1.45;
    const world = kit.group([mode === "jump" ? -0.8 : 0, y, 0]);
    nucleus(kit, 1, 0, 0.12, world, 5.5);
    const rings = [1, 2, 3].map((n) =>
      ring(kit, radius(n), ATOM.orbit, { parent: world, thick: 0.013 }),
    );
    const electron = spark(kit, 0.11, world);
    const wake = tail(kit, ATOM.electron, 10, 0.34, world);
    [1, 2, 3].forEach((n) =>
      kit.label(`n = ${n}`, [radius(n) * 0.72, 0, radius(n) * 0.72 + 0.12], {
        parent: world,
      }),
    );

    if (mode === "orbits") {
      const trial = ring(kit, 1, ATOM.allowed, { parent: world, thick: 0.028 });
      const glow = ring(kit, 1, ATOM.allowed, {
        parent: world,
        thick: 0.075,
        opacity: 0.25,
      });
      const holder = kit.group([0, 0, 0], world);
      const word = kit.label("", [0, 0, 0], { parent: holder });
      let angle = 0;
      return ({ t, dt, v }) => {
        const good = allowed(v.n);
        const r = radius(v.n);
        angle += (good ? 5.2 / v.n ** 1.6 : 1.5) * dt;
        const shake = good ? 0 : 0.09 * Math.sin(t * 21);
        const place = (back: number): V3 => {
          const a = angle - (back * 1.1) / Math.sqrt(Math.max(0.5, r));
          return onRing(r + shake * (1 - back), a);
        };
        electron.position.set(...place(0));
        wake(place, good);
        for (const line of [trial, glow]) {
          line.scale.setScalar(r);
          line.material.color.set(good ? ATOM.allowed : ATOM.forbidden);
        }
        trial.material.opacity = good ? 0.95 : 0.45 + 0.3 * Math.sin(t * 9);
        glow.material.opacity = good ? 0.24 + 0.08 * Math.sin(t * 3) : 0.08;
        holder.position.set(0, 1.35, 0);
        word(
          good
            ? `n = ${num(v.n, 0)}: allowed, no light`
            : `n = ${num(v.n, 1)}: not allowed`,
        );
      };
    }

    if (mode === "momentum") {
      const arrow = vector(kit, "#3CDDF2", 0.05, world);
      const STEP = 0.82;
      const marks = [1, 2, 3].map((n) => {
        const mark = ring(kit, 0.26, "#FFD75E", {
          parent: world,
          thick: 0.018,
        });
        mark.position.y = n * STEP;
        kit.label(`${n} × h/2π`, [0.95, n * STEP, 0], {
          parent: world,
          tone: "#FFD75E",
        });
        return mark;
      });
      let angle = 0;
      return ({ t, dt, v }) => {
        const n = v.m;
        const r = radius(n);
        angle += (6 / n ** 1.7) * dt;
        const place = (back: number) =>
          onRing(r, angle - (back * 1.1) / Math.sqrt(Math.max(0.5, r)));
        electron.position.set(...place(0));
        wake(place);
        rings.forEach((line, i) => {
          const on = Math.abs(i + 1 - n) < 0.3;
          line.material.color.set(on ? ATOM.allowed : ATOM.orbit);
          line.material.opacity = on ? 1 : 0.35;
        });
        arrow([0, 0.1, 0], [0, n * STEP + 0.12, 0]);
        marks.forEach((mark, i) => {
          const full = i + 1 <= n + 0.1;
          mark.material.opacity = full ? 1 : 0.25;
          mark.scale.setScalar(full ? 1 + 0.06 * Math.sin(t * 3 + i) : 1);
        });
      };
    }

    // Jumps, with a small energy ladder beside the atom.
    const light = photon(kit, world, 0.034);
    const flash = kit.halo(RED, 1, [0, 0, 0], world);
    flash.userData.lift = 0.6;
    const ladder = kit.group([3.15, 0.45, 0]);
    const levels = [
      { h: 0, name: "n = 1" },
      { h: 1.7, name: "n = 2, E₁" },
      { h: 2.55, name: "n = 3, E₂" },
    ];
    for (const { h, name } of levels) {
      kit.box([1.1, 0.035, 0.05], shine("#7FB4FF"), [0, h, 0], ladder);
      kit.label(name, [0, h + 0.2, 0], { parent: ladder });
    }
    const dot = spark(kit, 0.09, ladder);
    const stars = swarm(
      kit,
      Array.from({ length: 10 }, (): V3 => [0, 0, 0]),
      0.03,
      () => "#FFD9D2",
      world,
      shine("#ffffff"),
    );
    const from: V3 = [-3.4, 0.9, 1.6];
    let angle = 0;
    return ({ t, dt, step }) => {
      const up = step === 1;
      const cycle = 6;
      const c = t % cycle;
      const at = 2.4;
      const part =
        smooth(c, at, at + 0.35) * (1 - smooth(c, cycle - 0.5, cycle));
      const n = up ? 2 + part : 3 - part;
      const r = radius(2) + (radius(3) - radius(2)) * (n - 2);
      angle += (4.4 / n ** 1.4) * dt;
      const place = (back: number) =>
        onRing(r, angle - (back * 1.1) / Math.sqrt(Math.max(0.5, r)));
      electron.position.set(...place(0));
      wake(place);
      dot.position.set(-0.1, 1.7 + 0.85 * (n - 2) + 0.09, 0.05);
      rings.forEach((line, i) => {
        line.material.opacity = i === 0 ? 0.35 : 0.8;
      });
      const now = place(0);
      if (up)
        light(from, [now[0], now[1], now[2]], c / at, RED, {
          waves: 4,
          length: 1.3,
          height: 0.15,
          visible: c < at,
        });
      else {
        const start = onRing(radius(2.5), 0.55);
        light(
          start,
          [-start[0] * 0.2 + 4.2, 1.9, start[2] + 1.4],
          (c - at) / 2.2,
          RED,
          {
            waves: 4,
            length: 1.3,
            height: 0.15,
            visible: c > at,
          },
        );
      }
      const pop = during(c, at - 0.05, at + 0.7, 0.2);
      flash.position.set(...now);
      flash.visible = pop > 0.02;
      flash.scale.setScalar(0.5 + pop * 1.3);
      flash.material.opacity = pop;
      for (let i = 0; i < 10; i++) {
        const u = clamp((c - at) / 0.8);
        const a = (i / 10) * Math.PI * 2;
        stars.place(
          i,
          [
            now[0] + Math.cos(a) * u * 0.8,
            now[1] + Math.sin(a) * u * 0.8,
            now[2],
          ],
          u > 0 && u < 1 ? 1 - u : 0.001,
        );
      }
    };
  },
};

export default function ThreePostulates() {
  return <Stage lab={lab} />;
}
