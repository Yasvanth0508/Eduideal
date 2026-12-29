"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  noise,
  num,
  smooth,
  Stage,
  vector,
  type Lab,
} from "../../shared/lab";
import { dashes, span, tag } from "../../shared/optics";
import { SOLID } from "../../shared/solid";

const MOST = 8;
const LOW = 1.55;
const HIGH = 3.35;

const lab: Lab = {
  title: "From Levels to Bands",
  badge: "E_g = E_C − E_V",
  view: { position: [0.2, 3.1, 9.3], target: [0, 2.05, 0] },
  controls: [
    {
      id: "n",
      label: "Atoms that come together",
      min: 1,
      max: MOST,
      step: 1,
      initial: 1,
      modes: ["grow"],
    },
    {
      id: "k",
      label: "Energy given to one electron",
      unit: "eV",
      min: 0,
      max: 1.6,
      step: 0.05,
      initial: 0,
      modes: ["gap"],
    },
  ],
  readouts: (v, mode) =>
    mode === "grow"
      ? [
          ["Atoms", num(v.n, 0)],
          ["Close levels in each group", num(v.n, 0)],
          ["In a real crystal", "about 10²³ levels"],
        ]
      : [
          ["Energy gap of silicon", "1.1 eV"],
          ["Energy given", `${num(v.k, 2)} eV`],
          [
            "The electron",
            v.k >= 1.1
              ? "is free, in the conduction band"
              : "stays in the valence band",
          ],
        ],
  modes: [
    {
      id: "grow",
      label: "Build a crystal",
      steps: [
        {
          title: "One single atom",
          text: "In a single atom each electron has an exact energy. The levels are like the steps of a ladder: sharp and far apart.",
          set: { n: 1 },
        },
        {
          title: "Two atoms",
          text: "Bring a second atom near. The outer orbits touch, and no two electrons may have exactly the same energy. So each level splits into two.",
          equation: "2 atoms → 2 close levels",
          set: { n: 2 },
        },
        {
          title: "Eight atoms",
          text: "Every new atom adds one more level to each group. The levels move closer and closer together.",
          equation: "8 atoms → 8 close levels",
          set: { n: 8 },
        },
        {
          title: "A whole crystal",
          text: "A small crystal has about 10²³ atoms. Its levels are so close that they form one continuous strip: an energy band. The lower band is filled with valence electrons.",
          equation: "Many levels = energy band",
          set: { n: 8 },
        },
      ],
      legend: [
        [SOLID.valence, "Levels of the valence electrons"],
        [SOLID.conduction, "Empty higher levels"],
        [SOLID.electron, "Electrons"],
      ],
      takeaway:
        "A band is a group of very many energy levels which lie very close together.",
    },
    {
      id: "gap",
      label: "The energy gap",
      steps: [
        {
          title: "Two bands and a gap",
          text: "The lower strip is the valence band, the upper strip the conduction band. Between them lies the energy gap, where no electron can stay.",
          equation: "E_g = E_C − E_V",
          set: { k: 0 },
        },
        {
          title: "Not enough energy",
          text: "Give the marked electron 0.7 eV. It cannot rest inside the gap, so it does not take this energy and remains bound.",
          equation: "0.7 eV < E_g",
          set: { k: 0.7 },
        },
        {
          title: "Over the gap",
          text: "With 1.2 eV the electron jumps into the conduction band. There it moves freely through the crystal and can carry current. A hole stays behind in the valence band.",
          equation: "1.2 eV > E_g = 1.1 eV",
          set: { k: 1.2 },
        },
      ],
      legend: [
        [SOLID.valence, "Valence band"],
        [SOLID.conduction, "Conduction band"],
        [SOLID.electron, "Electron"],
        [SOLID.hole, "Hole left behind"],
      ],
      takeaway:
        "To become free, a valence electron must get at least the energy of the gap.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 9, 3);
    const axis = vector(kit, "#475569", 0.03);
    axis([-3.75, 0.75, 0], [-3.75, 4.25, 0]);
    kit.label("Energy", [-3.75, 4.45, 0]);

    if (mode === "gap") {
      const scale = 1.25;
      const [bottom, top] = [LOW + 0.45, LOW + 0.45 + 1.1 * scale];
      const slab = (y: number, h: number, color: string) => {
        const part = kit.box(
          [6, h, 1.1],
          kit.material(color, { opacity: 0.3 }),
          [0, y, 0],
        );
        part.userData.lift = -1;
        for (let i = 0; i <= 6; i++)
          kit.box([6, 0.018, 0.02], kit.material(color), [
            0,
            y - h / 2 + (h * i) / 6,
            0.56,
          ]).userData.lift = -0.6;
      };
      slab(bottom - 0.45, 0.9, SOLID.valence);
      slab(top + 0.45, 0.9, SOLID.conduction);
      kit.label("Valence band, filled", [-1.9, bottom - 1.15, 0.6], {
        tone: SOLID.valence,
      });
      kit.label("Conduction band, empty", [-1.8, top + 0.45, 0.75], {
        tone: SOLID.conduction,
      });
      kit.label("E_C".replace("_C", "꜀"), [3.35, top, 0.5]);
      kit.label("E_V".replace("_V", "ᵥ"), [3.35, bottom, 0.5]);
      const width = span(kit, "#C0222E");
      width([2.55, bottom, 0.6], [2.55, top, 0.6]);
      kit.label("Energy gap 1.1 eV", [1.55, (top + bottom) / 2, 0.6], {
        tone: "#C0222E",
      });
      const balls = kit.electrons(26);
      balls.forEach((ball, i) =>
        ball.position.set(
          -2.75 + (i % 13) * 0.44,
          bottom - 0.15 - Math.floor(i / 13) * 0.42,
          0.62,
        ),
      );
      const seat = balls[6].position.clone();
      const hole = kit.ion("+", "#FFF1F2", 0.12, undefined, "#C0222E");
      hole.position.copy(seat);
      const halo = kit.halo("#FBBF24", 0.7);
      const reach = tag(kit, "", "#CA8A04");
      const guide = dashes(kit, "#CA8A04", { radius: 0.012 });
      let clock = 0;
      return ({ t, dt, v }) => {
        clock += dt;
        const free = v.k >= 1.1;
        // The electron tries again and again to climb.
        const beat = (clock * 0.55) % 1;
        const swing = Math.sin(Math.PI * smooth(beat, 0, 1));
        const y = free
          ? Math.min(top + 0.35, seat.y + v.k * scale + 0.2)
          : seat.y + v.k * scale * swing * 0.96;
        const x = free ? seat.x + 2.3 * Math.sin(t * 0.7) : seat.x;
        balls[6].position.set(x, y, 0.68);
        halo.position.set(x, y, 0.6);
        halo.visible = v.k > 0.03;
        hole.visible = free;
        const goal = seat.y + v.k * scale;
        guide(
          [seat.x - 0.4, goal, 0.62],
          [seat.x + 0.4, goal, 0.62],
          v.k > 0.03 && !free,
        );
        reach(
          [seat.x - 0.95, goal, 0.62],
          v.k > 0.03 && !free,
          `${num(v.k, 2)} eV`,
        );
        balls.forEach((ball, i) => {
          if (i !== 6)
            ball.position.y =
              bottom -
              0.15 -
              Math.floor(i / 13) * 0.42 +
              0.02 * Math.sin(t * 3 + i);
        });
      };
    }

    // A row of atoms at the bottom and their levels above.
    const atoms = Array.from({ length: MOST }, (_, i) => {
      const group = kit.group();
      kit.ion("+4", SOLID.silicon, 0.17, group);
      const cloud = kit.mesh(
        new THREE.SphereGeometry(0.36, 22, 16),
        kit.material("#93C5FD", { opacity: 0.3 }),
        [0, 0, 0],
        group,
      );
      cloud.userData.lift = -0.4;
      const ball = kit.electron(group);
      ball.scale.setScalar(0.7);
      return { group, ball, turn: i };
    });
    const lines = [SOLID.valence, SOLID.conduction].map((color) =>
      Array.from({ length: MOST }, () =>
        kit.box([1, 0.045, 0.5], kit.material(color), [0, 0, 0]),
      ),
    );
    const strips = [SOLID.valence, SOLID.conduction].map((color) => {
      const strip = kit.box(
        [5.6, 1.02, 0.5],
        kit.material(color, { opacity: 0.45 }),
        [0.35, 0, 0],
      );
      strip.userData.lift = -0.5;
      return strip;
    });
    const balls = kit.electrons(MOST * 2);
    const names = [tag(kit, "", SOLID.valence), tag(kit, "", SOLID.conduction)];
    const width = span(kit, "#C0222E");
    const gapName = tag(kit, "Energy gap", "#C0222E");
    const shown = { n: 1 };
    return ({ t, dt, v, step }) => {
      const count = Math.round(v.n);
      shown.n += (count - shown.n) * Math.min(1, dt * 3.2);
      const n = shown.n;
      const spread = 0.92 * (1 - 1 / n);
      const wide = clamp(0.9 + 0.5 * (n - 1), 0.9, 4.4);
      const gap = 0.6;
      atoms.forEach(({ group, ball, turn }, i) => {
        const inside = clamp(n - i);
        group.visible = inside > 0.02;
        const x = 0.35 + (i - (n - 1) / 2) * gap;
        group.position.set(x + (1 - inside) * 2.4, 0.55, 0.3);
        group.scale.setScalar(Math.max(0.01, inside));
        ball.position.set(
          0.36 * Math.cos(t * 2 + turn),
          0.36 * Math.sin(t * 2 + turn) * 0.8,
          0.12,
        );
      });
      [LOW + 0.15, HIGH].forEach((middle, k) => {
        lines[k].forEach((line, i) => {
          const seen = clamp(n - i);
          line.visible = seen > 0.05;
          const share = n > 1.02 ? Math.min(1, i / (n - 1)) : 0.5;
          line.position.set(0.35, middle + spread * (share - 0.5), 0);
          line.scale.set(wide * seen, 1, 1);
        });
        strips[k].visible = step === 3 && n > 7;
        strips[k].position.y = middle;
      });
      balls.forEach((ball, i) => {
        const level = Math.floor(i / 2);
        const seen = clamp(n - level);
        ball.visible = seen > 0.6;
        const share = n > 1.02 ? Math.min(1, level / (n - 1)) : 0.5;
        const side = i % 2 ? 1 : -1;
        ball.position.set(
          0.35 +
            side * wide * (n < 2.5 ? 0.12 : 0.05 + 0.38 * noise(i, 2)) +
            0.04 * Math.sin(t * 2 + i),
          LOW + 0.15 + spread * (share - 0.5) + 0.07,
          0.34,
        );
        ball.scale.setScalar(0.85);
      });
      const whole = step === 3;
      names[0](
        [Math.max(-3.05, 0.35 - wide / 2 - 0.75), LOW + 0.15, 0.4],
        true,
        whole ? "Valence band" : n > 1.5 ? "Split level" : "One level",
      );
      names[1](
        [Math.max(-3.05, 0.35 - wide / 2 - 0.75), HIGH, 0.4],
        true,
        whole ? "Conduction band" : n > 1.5 ? "Split level" : "Higher level",
      );
      const edge = 0.35 + wide / 2 + 0.3;
      width(
        [edge, LOW + 0.15 + spread / 2, 0.2],
        [edge, HIGH - spread / 2, 0.2],
        whole,
      );
      gapName(
        [Math.min(3.75, edge + 0.7), (LOW + 0.15 + HIGH) / 2, 0.2],
        whole,
      );
    };
  },
};

export default function LevelsToBands() {
  return <Stage lab={lab} />;
}
