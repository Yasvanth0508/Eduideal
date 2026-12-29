"use client";

import React from "react";
import * as THREE from "three";
import { ATOM, inBall, shine, spark } from "../../shared/atom";
import {
  clamp,
  num,
  rod,
  smooth,
  spread,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";

const PLUS = 8;
/** Places of the electrons inside the positive ball. */
const SEEDS: V3[] = Array.from({ length: PLUS }, (_, i) => {
  const [x, y, z] = inBall(i, PLUS);
  return [x * 1.02, y * 1.02, z * 1.02];
});

const lab: Lab = {
  title: "The Watermelon Atom",
  badge: "Thomson's model",
  night: "space",
  view: { position: [0.6, 2.9, 9.2], target: [0, 1.95, 0] },
  controls: [
    {
      id: "n",
      label: "Electrons in the atom",
      min: 0,
      max: 12,
      step: 1,
      initial: 8,
      modes: ["charge"],
    },
  ],
  readouts: (v, mode) =>
    mode === "charge"
      ? [
          ["Positive charge", `+${PLUS} e`],
          ["Electrons", `−${num(v.n, 0)} e`],
          [
            "Net charge",
            v.n === PLUS
              ? "0"
              : `${v.n < PLUS ? "+" : "−"}${Math.abs(PLUS - v.n)} e`,
          ],
          [
            "This is a",
            v.n === PLUS
              ? "neutral atom"
              : v.n < PLUS
                ? "positive ion"
                : "negative ion",
          ],
        ]
      : [
          ["Year", "1898"],
          ["Size of an atom", "about 10^(−10) m"],
          ["Nucleus in this model", "none"],
        ],
  modes: [
    {
      id: "melon",
      label: "Fruit and atom",
      steps: [
        {
          title: "Start with a watermelon",
          text: "The red flesh fills the whole fruit. The black seeds sit in it, some here and some there.",
          view: { position: [-2.4, 2.6, 6.6], target: [-2.3, 1.95, 0] },
        },
        {
          title: "Thomson's atom looks the same",
          text: "The flesh is the positive charge, spread through the whole atom. The seeds are the electrons.",
        },
        {
          title: "Look inside",
          text: "Every electron is pulled by the positive charge around it. It rests at its place and can only tremble a little.",
          view: { position: [2.2, 2.7, 5.6], target: [2.2, 1.95, 0] },
        },
        {
          title: "Why the model was wrong",
          text: "The gold foil experiment proved that the positive charge is not spread out. All of it sits in one tiny point, the nucleus.",
          view: { position: [2.2, 2.7, 6.4], target: [2.2, 1.95, 0] },
        },
      ],
      legend: [
        ["#FF6B5E", "Positive charge"],
        [ATOM.electron, "Electrons"],
        ["#22C55E", "Watermelon"],
      ],
      takeaway:
        "Thomson: positive charge everywhere, electrons inside like seeds. There is no nucleus in this model.",
    },
    {
      id: "charge",
      label: "Neutral or not?",
      steps: [
        {
          title: "Eight plus, eight minus",
          text: "The balance is level. An atom has as much positive as negative charge, so it is neutral.",
          set: { n: 8 },
        },
        {
          title: "Take two electrons away",
          text: "Now the positive charge wins. The atom has become a positive ion.",
          set: { n: 6 },
        },
        {
          title: "Add two electrons",
          text: "Too many electrons: the atom is a negative ion.",
          set: { n: 10 },
        },
      ],
      legend: [
        [ATOM.proton, "Positive charge"],
        [ATOM.electron, "Electrons"],
      ],
      takeaway:
        "Atoms are neutral. The positive charge is exactly as large as the charge of all electrons together.",
    },
  ],
  build(kit, mode) {
    const atomAt: V3 = mode === "melon" ? [2.2, 1.95, 0] : [-2.2, 2.25, 0];
    const atom = kit.group(atomAt);
    const glow = kit.halo("#FF5C50", 4.4, [0, 0, 0], atom);
    glow.userData.lift = -2;
    glow.material.opacity = 0.35;
    const jelly = kit.material("#FF6B5E", { opacity: 0.36 });
    const ball = kit.mesh(
      new THREE.SphereGeometry(1.35, 32, 22),
      jelly,
      [0, 0, 0],
      atom,
    );
    ball.renderOrder = 4;
    const signs = Array.from({ length: 16 }, (_, i) => {
      const [x, y, z] = inBall(i, 16);
      const { holder } = kit.text("+", 0.42, "#FFD6D1", [0, 0, 0], atom);
      return { holder, home: [x * 1.12, y * 1.12, z * 1.12] as V3 };
    });
    const count = mode === "melon" ? PLUS : 12;
    const seeds = Array.from({ length: count }, (_, i) => {
      const item = spark(kit, 0.12, atom);
      const [x, y, z] = i < PLUS ? SEEDS[i] : inBall(i - PLUS, 4, true);
      return { item, home: [x, y, z] as V3, grown: 1 };
    });
    const tremble = (t: number, i: number, axis: number) =>
      0.035 * Math.sin(t * (3 + (i % 3)) + i * 2.4 + axis * 1.9);

    if (mode === "charge") {
      const beam = kit.group([1.9, 2.75, 0]);
      kit.cylinder(0.07, 2.7, kit.metal("#94A3B8"), [1.9, 1.38, 0]);
      kit.cylinder(0.55, 0.14, kit.metal("#64748B"), [1.9, 0.07, 0]);
      kit.mesh(
        new THREE.SphereGeometry(0.13, 16, 12),
        kit.metal("#E2E8F0"),
        [1.9, 2.78, 0],
      );
      const bar = kit.cylinder(
        0.045,
        3.1,
        kit.metal("#CBD5E1"),
        [0, 0, 0],
        beam,
      );
      bar.rotation.z = Math.PI / 2;
      const pan = (side: number) => {
        const group = kit.group();
        rod(kit, "#94A3B8", 0.012, group)([0, 0, 0], [-0.5, -1.05, 0]);
        rod(kit, "#94A3B8", 0.012, group)([0, 0, 0], [0.5, -1.05, 0]);
        kit.cylinder(0.6, 0.05, kit.metal("#94A3B8"), [0, -1.08, 0], group);
        return { group, side };
      };
      const pans = [pan(-1), pan(1)];
      const stack = (parent: THREE.Object3D, n: number, plus: boolean) =>
        Array.from({ length: n }, (_, i) => {
          const item = kit.ion(
            plus ? "+" : "−",
            plus ? ATOM.proton : ATOM.electron,
            0.145,
            parent,
            plus ? "#ffffff" : "#713f12",
          );
          const row = Math.floor(i / 4);
          item.position.set(
            -0.42 + (i % 4) * 0.28 + (row % 2) * 0.05,
            -0.9 + row * 0.26,
            0.05,
          );
          return item;
        });
      stack(pans[0].group, PLUS, true);
      const minus = stack(pans[1].group, 12, false);
      const word = kit.label("", [1.9, 3.35, 0]);
      const charge = kit.label("", [atomAt[0], 4.05, 0]);
      let tilt = 0;
      return ({ t, dt, v }) => {
        const n = Math.round(v.n);
        tilt +=
          (clamp((PLUS - n) * 0.055, -0.24, 0.24) - tilt) * Math.min(1, dt * 3);
        beam.rotation.z = tilt;
        pans.forEach(({ group, side }) =>
          group.position.set(
            1.9 + Math.cos(tilt) * 1.5 * side,
            2.75 + Math.sin(tilt) * 1.5 * side,
            0,
          ),
        );
        minus.forEach((item, i) => (item.visible = i < n));
        seeds.forEach(({ item, home }, i) => {
          item.visible = i < n;
          item.position.set(
            home[0] + tremble(t, i, 0),
            home[1] + tremble(t, i, 1),
            home[2] + tremble(t, i, 2),
          );
        });
        signs.forEach(({ holder, home }) => holder.position.set(...home));
        const net = PLUS - n;
        word(net ? (net > 0 ? "Too much plus" : "Too much minus") : "Balanced");
        charge(
          net
            ? `Ion with ${net > 0 ? "+" : "−"}${Math.abs(net)} e`
            : "Neutral atom",
        );
      };
    }

    // Half a watermelon with its cut face towards the viewer.
    const melon = kit.group([-2.3, 1.95, 0]);
    melon.rotation.set(-0.12, 0.3, 0);
    const shell = kit.mesh(
      new THREE.SphereGeometry(1.42, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      kit.material("#1F9D4C", { roughness: 0.3 }),
      [0, 0, 0],
      melon,
    );
    shell.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 7; i++) {
      const stripe = kit.mesh(
        new THREE.TorusGeometry(1.4, 0.06, 6, 30, Math.PI),
        kit.material("#0F5F2E"),
        [0, 0, 0],
        melon,
      );
      stripe.rotateZ((i / 7) * Math.PI);
      stripe.rotateX(-Math.PI / 2);
      stripe.userData.lift = -0.5;
    }
    const faces: [number, string][] = [
      [1.42, "#15803D"],
      [1.35, "#D9F2C4"],
      [1.24, "#F9A8A0"],
      [1.18, "#F04B4B"],
      [0.72, "#E23B44"],
    ];
    faces.forEach(([radius, color], i) => {
      const disc = kit.mesh(
        new THREE.CircleGeometry(radius, 48),
        shine(color),
        [0, 0, 0.004 + i * 0.006],
        melon,
      );
      disc.userData.lift = 0.9 + i * 0.05;
    });
    const pips: V3[] = Array.from({ length: 22 }, (_, i) => {
      const angle = i * 2.399;
      const far = 0.32 + 0.72 * Math.sqrt((i + 0.5) / 22);
      return [Math.cos(angle) * far, Math.sin(angle) * far, 0.05];
    });
    pips.forEach((at) => {
      const pip = kit.mesh(
        new THREE.SphereGeometry(0.05, 12, 8),
        kit.material("#1B1512", { roughness: 0.3 }),
        at,
        melon,
      );
      pip.scale.set(0.75, 1.35, 0.6);
      pip.rotation.z = Math.atan2(at[1], at[0]) - Math.PI / 2;
      pip.userData.lift = 1.4;
    });
    kit.label("Red flesh", [-3.5, 3.75, 0], {
      to: [-2.8, 2.7, 0.2],
      steps: [0, 1],
      tone: "#F04B4B",
    });
    kit.label("Seeds", [-1.15, 3.75, 0], {
      to: [-1.9, 2.5, 0.2],
      steps: [0, 1],
      tone: "#1B1512",
    });
    kit.label("Positive charge everywhere", [2.2, 3.75, 0], {
      steps: [1, 2],
      tone: ATOM.proton,
    });
    kit.label("Electron", [3.75, 1.1, 0.4], {
      to: [2.2 + SEEDS[2][0], 1.95 + SEEDS[2][1], SEEDS[2][2]],
      steps: [1, 2],
      tone: ATOM.electron,
    });
    kit.label("All positive charge is here", [2.2, 3.55, 0], {
      to: [2.2, 2.1, 0],
      steps: [3],
      tone: ATOM.proton,
    });
    const core = kit.halo("#FF5C50", 1, [0, 0, 0], atom);
    core.userData.lift = 0.5;
    let shrink = 0;
    return ({ t, dt, step }) => {
      melon.rotation.y = 0.3 + 0.12 * Math.sin(t * 0.6);
      shrink += ((step === 3 ? 1 : 0) - shrink) * Math.min(1, dt * 1.7);
      const size = 1 - 0.93 * smooth(shrink);
      ball.scale.setScalar(size);
      jelly.opacity = 0.36 + 0.5 * shrink;
      glow.material.opacity = 0.35 * (1 - shrink);
      core.visible = shrink > 0.05;
      core.scale.setScalar(0.3 + shrink * (0.75 + 0.1 * Math.sin(t * 5)));
      signs.forEach(({ holder, home }) => {
        holder.position.set(home[0] * size, home[1] * size, home[2] * size);
        holder.scale.setScalar(Math.max(0.01, 1 - shrink));
      });
      seeds.forEach(({ item, home }, i) => {
        const turn = t * (0.7 + 0.25 * spread(i)) * shrink;
        const far = 1 + shrink * 0.45;
        const c = Math.cos(turn);
        const s = Math.sin(turn);
        item.position.set(
          (home[0] * c + home[2] * s) * far + tremble(t, i, 0),
          home[1] * far + tremble(t, i, 1),
          (home[2] * c - home[0] * s) * far + tremble(t, i, 2),
        );
      });
    };
  },
};

export default function WatermelonAtom() {
  return <Stage lab={lab} />;
}
