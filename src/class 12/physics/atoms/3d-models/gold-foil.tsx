"use client";

import React from "react";
import * as THREE from "three";
import { alpha, ATOM, shine, swarm } from "../../shared/atom";
import {
  clamp,
  noise,
  num,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";

const RADIUS = 2.45;
const LEVEL = 1.35;
const START = -3.6;
const rad = Math.PI / 180;
const GREEN = "#4ADE80";
/** Flashes in one minute at one place of the screen, as Rutherford found. */
const flashes = (degrees: number) =>
  20 / Math.sin((Math.max(6, degrees) * rad) / 2) ** 4;
/** Angles of a few α-particles: nearly all small, some large, one goes back. */
const SHOTS = Array.from({ length: 34 }, (_, i) => {
  const side = noise(i, 5) > 0.5 ? 1 : -1;
  if (i === 20) return 158;
  if (i === 9) return -96;
  if (i % 11 === 4) return side * (26 + 34 * noise(i, 2));
  if (i % 5 === 2) return side * (6 + 12 * noise(i, 3));
  return side * 2.6 * noise(i, 4);
});

const lab: Lab = {
  title: "The Gold Foil Experiment",
  badge: "Geiger and Marsden, 1911",
  night: "space",
  view: { position: [0.9, 5.4, 7.6], target: [-0.35, 0.95, 0] },
  controls: [
    {
      id: "a",
      label: "Angle of the detector",
      unit: "°",
      min: 5,
      max: 150,
      step: 5,
      initial: 10,
      modes: ["detector"],
    },
  ],
  readouts: (v, mode) =>
    mode === "detector"
      ? [
          ["Angle", `${num(v.a, 0)}°`],
          [
            "Flashes per minute",
            Math.round(flashes(v.a)).toLocaleString("en-IN"),
          ],
          [
            "Compared with 10°",
            v.a <= 10
              ? "all of them"
              : `1 in ${Math.round(flashes(10) / flashes(v.a)).toLocaleString("en-IN")}`,
          ],
        ]
      : [
          ["Energy of the α-particles", "5.5 MeV"],
          ["Thickness of the foil", "2.1 × 10^(−7) m"],
          ["More than 1°", "0.14 %"],
          ["More than 90°", "1 in 8000"],
        ],
  modes: [
    {
      id: "setup",
      label: "The experiment",
      steps: [
        {
          title: "The source",
          text: "Inside the lead block sits radioactive bismuth. It shoots out α-particles. Lead stops all of them, except those that leave through the hole.",
          view: { position: [-2.2, 3.2, 5.6], target: [-3, 1.5, 0] },
        },
        {
          title: "Lead bricks make a thin beam",
          text: "The gap between the bricks lets only particles through that fly exactly straight.",
          view: { position: [-1.6, 3.6, 4.8], target: [-1.8, 1.2, 0] },
        },
        {
          title: "The gold foil",
          text: "The beam hits a foil that is about 500 times thinner than a hair. It is less than a thousand atoms thick.",
          view: { position: [1.4, 3, 4.4], target: [-0.1, 1.3, 0] },
        },
        {
          title: "A screen that flashes",
          text: "The round screen is coated with zinc sulphide. Every α-particle that hits it makes a tiny flash of light.",
        },
        {
          title: "The surprise",
          text: "Most flashes are straight ahead. But a few appear at the side, and very rarely one appears near the source. That particle was thrown back!",
          view: { position: [-0.6, 8.4, 4.4], target: [-0.35, 0.9, 0] },
        },
      ],
      legend: [
        [ATOM.alpha, "α-particles"],
        [ATOM.gold, "Gold foil"],
        [GREEN, "Flash on the screen"],
        ["#64748B", "Lead"],
      ],
      takeaway:
        "Most α-particles pass straight through. About 1 in 8000 turns by more than 90°.",
    },
    {
      id: "detector",
      label: "Move the detector",
      view: { position: [0.7, 5.6, 8.8], target: [0.1, 1.65, 0] },
      steps: [
        {
          title: "Almost straight ahead",
          text: "At a small angle the microscope sees flash after flash. Nobody can count that fast.",
          set: { a: 10 },
        },
        {
          title: "Turn it to 60°",
          text: "Now there are about a thousand times fewer flashes.",
          set: { a: 60 },
        },
        {
          title: "Turn it to 120°",
          text: "Only a few flashes are left. But they are there, and a soft atom without a nucleus could never explain them.",
          set: { a: 120 },
        },
      ],
      legend: [
        [ATOM.alpha, "α-particles"],
        ["#F1F5F9", "Microscope"],
        [GREEN, "Flash on the screen"],
      ],
      takeaway:
        "The number of flashes falls steeply with the angle, but it never becomes zero.",
    },
  ],
  build(kit, mode) {
    const lead = kit.material("#5D6B82", { roughness: 0.6 });
    const edge = kit.material("#46536A", { roughness: 0.6 });
    // Lead block, open towards the foil.
    kit.box([1.2, 0.62, 1.2], lead, [-3.75, 0.86, 0]);
    kit.box([1.2, 0.62, 1.2], lead, [-3.75, 1.86, 0]);
    // The front side is left open, so the source can be seen.
    kit.box([1.2, 0.38, 0.5], edge, [-3.75, 1.36, -0.35]);
    kit.box([0.3, 0.38, 0.7], edge, [-4.2, 1.36, 0.25]);
    kit.box([1.4, 0.55, 1.4], kit.material("#334155"), [-3.75, 0.28, 0]);
    const sample = kit.ion("", "#86EFAC", 0.1);
    sample.position.set(-3.75, LEVEL, 0.05);
    const life = kit.halo("#4ADE80", 0.9, [-3.75, LEVEL, 0.1]);
    // Two bricks with a narrow gap.
    for (const z of [-0.36, 0.36]) {
      kit.box([0.42, 1.1, 0.6], lead, [-2.35, LEVEL, z]);
    }
    kit.box([0.6, 0.8, 1.4], kit.material("#334155"), [-2.35, 0.4, 0]);
    // Foil in its frame.
    const foil = kit.box([0.03, 1.1, 1], kit.metal(ATOM.gold), [0, LEVEL, 0]);
    foil.userData.lift = -0.2;
    const frame = kit.metal("#CBD5E1");
    for (const z of [-0.54, 0.54])
      kit.box([0.08, 1.26, 0.08], frame, [0, LEVEL, z]);
    for (const y of [-0.59, 0.59])
      kit.box([0.08, 0.08, 1.16], frame, [0, LEVEL + y, 0]);
    kit.cylinder(0.06, 0.72, frame, [0, 0.36, 0]);
    // Round screen with an opening for the beam.
    const open = 13;
    const wall = kit.mesh(
      new THREE.CylinderGeometry(
        RADIUS + 0.05,
        RADIUS + 0.05,
        0.95,
        40,
        1,
        true,
        -Math.PI / 2 + open * rad,
        Math.PI * 2 - 2 * open * rad,
      ),
      kit.material("#8FE3C0", { opacity: 0.2, side: THREE.DoubleSide }),
      [0, LEVEL, 0],
    );
    wall.renderOrder = 3;
    for (const y of [-0.48, 0.48]) {
      const rim = kit.mesh(
        new THREE.TorusGeometry(
          RADIUS + 0.05,
          0.028,
          6,
          70,
          Math.PI * 2 - 2 * open * rad,
        ),
        kit.metal("#B9D7CC"),
        [0, LEVEL + y, 0],
      );
      rim.rotation.set(Math.PI / 2, 0, Math.PI + open * rad);
    }
    for (const angle of [40, 140, -40, -140])
      kit.cylinder(0.035, LEVEL - 0.45, kit.metal("#7C8CA5"), [
        Math.cos(angle * rad) * (RADIUS + 0.05),
        (LEVEL - 0.45) / 2,
        Math.sin(angle * rad) * (RADIUS + 0.05),
      ]);
    // Angle marks on the table.
    const ticks: V3[] = [];
    for (let a = -165; a <= 165; a += 15)
      ticks.push([
        Math.cos(a * rad) * (RADIUS - 0.35),
        0.03,
        Math.sin(a * rad) * (RADIUS - 0.35),
      ]);
    swarm(kit, ticks, 0.028, () => "#7FB4FF", kit.root, shine("#ffffff"));
    for (const a of [30, 60, 90, 120])
      kit.label(
        `${a}°`,
        [Math.cos(a * rad) * 1.75, 0.05, Math.sin(a * rad) * 1.75],
        { steps: mode === "setup" ? [3, 4] : undefined },
      );

    const beam = SHOTS.map((angle, i) => {
      const item = alpha(kit, 0.085);
      const flash = kit.halo(GREEN, 0.7);
      flash.userData.lift = 0.4;
      return { item, flash, angle, height: (noise(i, 8) - 0.5) * 0.3 };
    });

    const arm = kit.group();
    arm.visible = mode === "detector";
    const scope = kit.group([RADIUS + 0.12, LEVEL, 0], arm);
    const tube = (radius: number, length: number, x: number, color: string) => {
      const part = kit.cylinder(
        radius,
        length,
        kit.metal(color),
        [x, 0, 0],
        scope,
      );
      part.rotation.z = Math.PI / 2;
    };
    tube(0.2, 0.3, 0.16, "#E2E8F0");
    tube(0.14, 0.7, 0.62, "#F1F5F9");
    tube(0.18, 0.2, 1.05, "#94A3B8");
    kit.box(
      [0.12, LEVEL - 0.1, 0.12],
      kit.metal("#7C8CA5"),
      [0.6, -LEVEL / 2, 0],
      scope,
    );
    const lit = kit.halo(GREEN, 1.1, [0.02, 0, 0], scope);
    const meter = mode === "detector" ? kit.meter([-0.2, 3.05, -2.2]) : null;
    if (mode === "detector")
      kit.label("Flashes per minute", [-0.2, 3.75, -2.2], { tone: GREEN });

    kit.label("Source of α-particles", [-3.75, 2.75, 0], {
      steps: mode === "setup" ? [0, 3] : [],
      tone: "#4ADE80",
    });
    kit.label("Lead bricks", [-2.35, 2.45, 0], {
      steps: mode === "setup" ? [1, 3] : [],
      tone: "#64748B",
    });
    kit.label("Gold foil", [0, 2.45, 0], {
      steps: mode === "setup" ? [2, 3] : undefined,
      tone: ATOM.gold,
    });
    kit.label("Screen of zinc sulphide", [1.6, 2.4, -1.9], {
      steps: mode === "setup" ? [3] : [],
      tone: GREEN,
    });
    kit.label("Thrown back!", [-2.1, 2.3, -1.2], {
      steps: mode === "setup" ? [4] : [],
      tone: "#FF5D5D",
    });

    const fly = 1.5;
    const all = 9.5;
    return ({ t, v }) => {
      life.material.opacity = 0.6 + 0.25 * Math.sin(t * 7);
      const turn = v.a * rad;
      arm.rotation.y = -turn;
      let seen = 0;
      beam.forEach(({ item, flash, angle, height }, i) => {
        const clock = wrap(t / all + i / beam.length) * all;
        const way = -angle * rad;
        const before = -START / (-START + RADIUS);
        const share = clock / fly;
        item.visible = share < 1;
        const y = LEVEL + height * smooth(share, before, 1);
        if (share < before)
          item.position.set(START * (1 - share / before), LEVEL, 0);
        else {
          const far = ((share - before) / (1 - before)) * RADIUS;
          item.position.set(Math.cos(way) * far, y, Math.sin(way) * far);
        }
        item.scale.setScalar(clamp(share * 9, 0.01, 1));
        const after = clock - fly;
        flash.visible = after > 0 && after < 1.3;
        flash.position.set(
          Math.cos(way) * RADIUS,
          LEVEL + height,
          Math.sin(way) * RADIUS,
        );
        flash.material.opacity = clamp(1 - after / 1.3);
        flash.scale.setScalar(0.35 + 0.5 * clamp(1 - after / 1.3));
      });
      if (!meter) return;
      // At large angles the flashes come one by one.
      const rate = clamp(Math.log10(flashes(v.a)) / 5.5);
      const beat = wrap(t * (0.35 + rate * 7));
      seen = Math.max(seen, 1 - beat * (1.6 + (1 - rate) * 3));
      lit.material.opacity = clamp(seen + rate * 0.35);
      meter.set(Math.round(flashes(v.a)).toLocaleString("en-IN"));
    };
  },
};

export default function GoldFoil() {
  return <Stage lab={lab} />;
}
