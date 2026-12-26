"use client";

import React from "react";
import { noise, num, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import { NUC, swarm } from "../../shared/nuclei";

const COLUMNS = 7;
const ROWS = 5;
const DEEP = 3;
const TOTAL = COLUMNS * ROWS * DEEP;
const BEAT = 1.15;

const lab: Lab = {
  title: "The Chain Reaction",
  badge: "1 → 2 → 4 → 8 …",
  night: "ember",
  view: { position: [2.4, 4.3, 8.4], target: [0, 2, 0] },
  controls: [
    {
      id: "r",
      label: "Control rods pushed in",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 50,
      modes: ["tame"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "wild")
      return [
        ["Fissions in generation 10", "1 024"],
        ["Fissions in generation 80", "10²⁴"],
        ["Time for one generation", "about 10⁻⁸ s"],
      ];
    const k = 2 - v.r / 50;
    return [
      ["New fissions for each fission", num(k, 2)],
      [
        "The reaction",
        Math.abs(k - 1) < 0.06 ? "runs steadily" : k > 1 ? "grows" : "dies out",
      ],
    ];
  },
  modes: [
    {
      id: "wild",
      label: "Uncontrolled",
      steps: [
        {
          title: "One neutron starts it",
          text: "One neutron splits a uranium nucleus. Two of the new neutrons split two more nuclei, then four, eight, sixteen …",
          equation: "1 → 2 → 4 → 8 → 16",
        },
        {
          title: "In a flash",
          text: "In a large piece of uranium-235 all this happens within a fraction of a second. The energy is released as an explosion: the atom bomb.",
          equation: "n = 2^(g)",
        },
      ],
      legend: [
        [NUC.uranium, "Uranium-235"],
        [NUC.energy, "Fission"],
        ["#55627A", "Split nuclei"],
        [NUC.neutron, "Neutrons"],
      ],
      takeaway:
        "Uncontrolled: the number of neutrons multiplies again and again.",
    },
    {
      id: "tame",
      label: "Controlled",
      view: { position: [2.5, 4.5, 9.3], target: [0, 2.35, 0] },
      steps: [
        {
          title: "Rods catch neutrons",
          text: "Control rods of cadmium or boron absorb neutrons. Half way in, exactly one neutron of each fission goes on. The reaction runs steadily.",
          equation: "1 → 1 → 1 → 1",
          set: { r: 50 },
        },
        {
          title: "Pull the rods out",
          text: "Fewer neutrons are absorbed, and there are more and more fissions. In a reactor this is done only a little, to increase the power.",
          set: { r: 10 },
        },
        {
          title: "Push the rods in",
          text: "Too many neutrons are absorbed. The reaction dies out: the reactor is switched off.",
          set: { r: 95 },
        },
      ],
      legend: [
        [NUC.uranium, "Uranium-235"],
        ["#39465E", "Control rods"],
        [NUC.neutron, "Neutrons"],
        [NUC.energy, "Fission"],
      ],
      takeaway:
        "Controlled: on average one neutron of each fission causes the next one.",
    },
  ],
  build(kit, mode) {
    const wild = mode === "wild";
    const gap = 0.82;
    const spots = Array.from({ length: TOTAL }, (_, i): V3 => {
      const x = i % COLUMNS;
      const y = Math.floor(i / COLUMNS) % ROWS;
      const z = Math.floor(i / (COLUMNS * ROWS));
      return [
        (x - (COLUMNS - 1) / 2) * gap + (noise(i, 1) - 0.5) * 0.16,
        2.05 + (y - (ROWS - 1) / 2) * gap * 0.94 + (noise(i, 2) - 0.5) * 0.14,
        (z - 1) * gap * 1.15 + (noise(i, 3) - 0.5) * 0.14,
      ];
    });
    const nuclei = swarm(kit, TOTAL, 0.19);
    const pieces = swarm(kit, TOTAL, 0.12);
    const most = 80;
    const shots = swarm(kit, most, 0.062);
    for (let i = 0; i < most; i++) shots.paint(i, NUC.neutron);
    const lights = Array.from({ length: 34 }, () => {
      const light = kit.halo(NUC.energy, 1);
      light.userData.lift = 0.6;
      light.visible = false;
      return light;
    });
    const rods = wild
      ? []
      : [-1.5, -0.5, 0.5, 1.5].map((x) => {
          const rod = kit.group([x * gap * 2, 0, 0]);
          for (const z of [-0.55, 0.55]) {
            const bar = kit.box(
              [0.13, 3.7, 0.13],
              kit.material("#39465E"),
              [0, 0, z],
              rod,
            );
            bar.userData.lift = 0.1;
          }
          return rod;
        });
    if (!wild) {
      const cover = kit.box([6.4, 0.14, 2], kit.metal("#7C8FB0"), [0, 4.2, 0]);
      cover.userData.lift = 0.3;
      kit.label("Control rods", [0, 4.55, 0.4], { tone: "#7C8FB0" });
    }
    const word = kit.label(
      "",
      [wild ? 0 : -2.7, wild ? 4.35 : 4.6, wild ? 0 : 0.4],
      {
        tone: NUC.energy,
      },
    );

    interface Fission {
      id: number;
      from: V3;
    }
    let hit: Fission[] = [];
    let split = new Map<number, number>();
    let generation = -1;
    let time = 0;
    let pause = 0;
    let counts: number[] = [];
    let seed = 0;
    let carry = 0;
    let key = "";
    const start = wild ? 52 : 45;
    const restart = () => {
      split = new Map();
      hit = [{ id: start, from: [-4.4, spots[start][1], 0.3] }];
      generation = 0;
      time = 0;
      pause = 0;
      counts = [];
      carry = 0;
      for (let i = 0; i < TOTAL; i++) nuclei.paint(i, NUC.uranium);
    };
    /** Free nuclei next to a place, the nearest first. */
    const neighbours = (at: V3, used: Set<number>) =>
      spots
        .map((p, i) => ({
          i,
          far:
            Math.hypot(p[0] - at[0], p[1] - at[1], p[2] - at[2]) +
            noise(i + seed, 8) * 0.5,
        }))
        .filter(({ i }) => !used.has(i) && !split.has(i))
        .sort((a, b) => a.far - b.far);
    const flying: { from: V3; to: V3; lost: boolean }[] = [];
    return ({ t, dt, v, step }) => {
      const next = `${step}|${wild ? 0 : Math.round(v.r / 5)}`;
      if (next !== key && (generation < 0 || !wild)) {
        key = next;
        if (generation < 0) restart();
      }
      time += dt;
      const rodsIn = wild ? 0 : v.r / 100;
      const k = wild ? 2 : 2 - rodsIn * 2;
      if (time >= BEAT && !pause) {
        time -= BEAT;
        // All nuclei that were hit split now and send out neutrons.
        for (const { id } of hit) split.set(id, t);
        counts.push(hit.length);
        flying.length = 0;
        const used = new Set<number>();
        const coming: Fission[] = [];
        carry += hit.length * k;
        let budget = Math.floor(carry + 1e-6);
        carry -= budget;
        seed++;
        hit.forEach(({ id }) => {
          const from = spots[id];
          const near = neighbours(from, used);
          for (let n = 0; n < 3; n++) {
            const target =
              budget > 0 && n < 2
                ? near.find(({ i }) => !used.has(i))
                : undefined;
            if (target && coming.length < 32) {
              budget--;
              used.add(target.i);
              coming.push({ id: target.i, from });
              flying.push({ from, to: spots[target.i], lost: false });
            } else {
              const a = noise(id * 3 + n + seed, 4) * Math.PI * 2;
              const far = wild ? 4.4 : 0.8;
              flying.push({
                from,
                to: [
                  from[0] + Math.cos(a) * far,
                  from[1] + Math.sin(a) * far * 0.8,
                  from[2] + (noise(id + n, 6) - 0.5) * 2,
                ],
                lost: true,
              });
            }
          }
        });
        generation++;
        hit = coming;
        // A reactor holds far more fuel than fits here: old places are refilled.
        if (!wild)
          for (const [id, when] of split)
            if (t - when > 3.4) {
              split.delete(id);
              nuclei.paint(id, NUC.uranium);
            }
        if (!hit.length || (wild && split.size > TOTAL * 0.68)) pause = 0.001;
      }
      if (pause) {
        pause += dt;
        if (pause > 3.2) restart();
      }
      const u = Math.min(1, time / BEAT);
      for (let i = 0; i < TOTAL; i++) {
        const [x, y, z] = spots[i];
        const when = split.get(i);
        const breath = Math.sin(t * 2 + i) * 0.012;
        if (when === undefined) {
          nuclei.put(i, x, y + breath, z);
          pieces.put(i, 0, 0, 0, 0);
        } else {
          const open = smooth(t - when, 0, 0.5);
          nuclei.put(i, x - 0.12 * open, y + 0.06 * open, z, 1 - 0.38 * open);
          nuclei.paint(i, "#55627A");
          pieces.paint(i, "#6B7A96");
          pieces.put(i, x + 0.15 * open, y - 0.07 * open, z, 0.6 + 0.4 * open);
        }
      }
      let shot = 0;
      if (generation === 0 && hit.length) {
        const [a, b] = [hit[0].from, spots[hit[0].id]];
        shots.put(
          shot++,
          a[0] + (b[0] - a[0]) * u,
          b[1],
          a[2] + (b[2] - a[2]) * u,
          1.3,
        );
      } else
        for (const { from, to, lost } of flying) {
          if (shot >= most) break;
          if (pause && !lost) continue;
          const s = lost ? Math.min(1, (time + pause) / BEAT) : u;
          if (lost && s >= 1) continue;
          shots.put(
            shot++,
            from[0] + (to[0] - from[0]) * s,
            from[1] + (to[1] - from[1]) * s,
            from[2] + (to[2] - from[2]) * s,
            lost ? 1 - s * 0.8 : 1.15,
          );
        }
      while (shot < most) shots.put(shot++, 0, 0, 0, 0);
      const fresh = [...split].filter(([, when]) => t - when < 0.9);
      lights.forEach((light, i) => {
        const flash = fresh[i];
        light.visible = Boolean(flash);
        if (!flash) return;
        const s = (t - flash[1]) / 0.9;
        light.position.set(...spots[flash[0]]);
        light.scale.setScalar(0.6 + 1.5 * s);
        light.material.opacity = 1 - s;
      });
      rods.forEach((rod) => rod.position.setY(5.9 - rodsIn * 3.7));
      const latest = counts[counts.length - 1] ?? 0;
      word(
        wild
          ? `Generation ${counts.length}: ${latest} fission${latest === 1 ? "" : "s"}`
          : pause && !hit.length
            ? "The reaction has died out"
            : `${latest} fission${latest === 1 ? "" : "s"} in this generation`,
      );
    };
  },
};

export default function ChainReaction() {
  return <Stage lab={lab} />;
}
