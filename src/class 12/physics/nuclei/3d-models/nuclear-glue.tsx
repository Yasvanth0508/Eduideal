"use client";

import React from "react";
import * as THREE from "three";
import {
  num,
  plot,
  rod,
  smooth,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import { mix, NUC, pack, swarm } from "../../shared/nuclei";

const BEST = 0.8;
/** Potential energy of two nucleons in MeV. The shape follows NCERT Fig. 13.2. */
const energy = (r: number) =>
  100 * (Math.exp(-4 * (r - BEST)) - 2 * Math.exp(-2 * (r - BEST)));
/** Force between them: positive pulls together, negative pushes apart. */
const force = (r: number) =>
  400 * (Math.exp(-2 * (r - BEST)) - Math.exp(-4 * (r - BEST)));
/** Electric repulsion of two protons in the same unit, MeV per fm. */
const coulomb = (r: number) => 1.44 / (r * r);
const PAIRS = ["proton + proton", "proton + neutron", "neutron + neutron"];
const say = (r: number) =>
  r < 0.72
    ? "strong repulsion"
    : r < 0.88
      ? "no force: the best distance"
      : r < 2.4
        ? "strong attraction"
        : "almost no force";

const lab: Lab = {
  title: "The Strongest Glue in Nature",
  badge: "Only a few fm",
  night: "ember",
  view: { position: [0.5, 3.2, 9], target: [0, 2.1, 0] },
  controls: [
    {
      id: "r",
      label: "Distance of the nucleons",
      unit: "fm",
      min: 0.5,
      max: 3,
      step: 0.05,
      initial: 1.4,
      modes: ["pair"],
    },
    {
      id: "k",
      label: "Pair",
      min: 0,
      max: 2,
      step: 1,
      initial: 0,
      modes: ["charge"],
      display: (value) => PAIRS[Math.round(value)],
    },
    {
      id: "a",
      label: "Nucleons in the nucleus",
      min: 4,
      max: 200,
      step: 1,
      initial: 27,
      modes: ["near"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "pair")
      return [
        ["Potential energy", `${num(energy(v.r), 0)} MeV`],
        ["Nuclear force", say(v.r)],
      ];
    if (mode === "charge")
      return [
        ["Nuclear force", "the same for all three pairs"],
        ["Electric repulsion", v.k < 0.5 ? "yes, but much weaker" : "none"],
      ];
    return [["Reach of the force", "only the nearest neighbours"]];
  },
  modes: [
    {
      id: "pair",
      label: "Two nucleons",
      steps: [
        {
          title: "Far away: nothing",
          text: "At 3 fm the two nucleons do not feel each other. The nuclear force has a very short range.",
          set: { r: 3 },
        },
        {
          title: "Closer: attraction",
          text: "Below about 2 fm the force suddenly pulls them together, much more strongly than any other force in nature.",
          equation: "r > 0.8 fm: attraction",
          set: { r: 1.2 },
        },
        {
          title: "The best distance",
          text: "At 0.8 fm the potential energy is lowest. Here the pair is at rest.",
          equation: "r₀ ≈ 0.8 fm",
          set: { r: 0.8 },
        },
        {
          title: "Too close: repulsion",
          text: "Push them even closer and they fight back strongly. So a nucleus cannot collapse.",
          equation: "r < 0.8 fm: repulsion",
          set: { r: 0.6 },
        },
      ],
      legend: [
        [NUC.glue, "Attraction"],
        [NUC.push, "Repulsion"],
        ["#C0222E", "Potential energy"],
      ],
      takeaway:
        "The nuclear force attracts beyond 0.8 fm, repels below it, and ends after a few fm.",
    },
    {
      id: "charge",
      label: "p or n?",
      steps: [
        {
          title: "Two protons",
          text: "The protons repel each other electrically. But at this distance the nuclear attraction is many times stronger and wins.",
          set: { k: 0 },
        },
        {
          title: "Proton and neutron",
          text: "Now there is no electric force. The nuclear force is the same as before.",
          set: { k: 1 },
        },
        {
          title: "Two neutrons",
          text: "Again the same green arrows. The nuclear force does not ask for the charge.",
          equation: "F_pp ≈ F_pn ≈ F_nn",
          set: { k: 2 },
        },
      ],
      legend: [
        [NUC.glue, "Nuclear force"],
        [NUC.push, "Electric repulsion, drawn larger"],
      ],
      takeaway: "The nuclear force is charge independent.",
    },
    {
      id: "near",
      label: "Only neighbours",
      steps: [
        {
          title: "A small nucleus",
          text: "Look at the golden nucleon in the middle. The green bonds show the nucleons that are near enough to attract it.",
          set: { a: 27 },
          view: { position: [0.4, 3.2, 6.9], target: [0, 2.8, 0] },
        },
        {
          title: "A large nucleus",
          text: "Add many more nucleons outside. The golden one gets no new bonds, because the others are too far away. This is called saturation.",
          equation: "E_bn ≈ constant",
          set: { a: 180 },
        },
      ],
      legend: [
        [NUC.energy, "Chosen nucleon"],
        [NUC.glue, "Bonds to its neighbours"],
      ],
      takeaway:
        "Each nucleon holds only its neighbours, so the binding energy per nucleon stays nearly constant.",
    },
  ],
  build(kit, mode) {
    if (mode === "near") {
      const ball = 0.27;
      const O: V3 = [0, 2.15, 0];
      const most = 200;
      const spots = pack(most);
      const kinds = mix(82, most);
      const balls = swarm(kit, most, ball);
      const reach = 2.05;
      const near = spots
        .map((p, i) => ({
          i,
          far: Math.hypot(
            p[0] - spots[0][0],
            p[1] - spots[0][1],
            p[2] - spots[0][2],
          ),
        }))
        .filter(({ i, far }) => i > 0 && far < reach);
      const bonds = near.map(() => rod(kit, NUC.glue, 0.045));
      const range = kit.mesh(
        new THREE.SphereGeometry(reach * ball * 1.05, 30, 20),
        kit.material(NUC.glue, { opacity: 0.12 }),
        O,
      );
      range.userData.lift = 2;
      kinds.forEach((proton, i) =>
        balls.paint(i, i ? (proton ? NUC.proton : NUC.neutron) : NUC.energy),
      );
      const word = kit.label("", [0, 4.45, 0], { tone: NUC.glue });
      const size = Array.from({ length: most }, () => 0);
      const close = new Set([0, ...near.map(({ i }) => i)]);
      return ({ t, dt, v }) => {
        const count = Math.round(v.a);
        const turn = t * 0.22;
        const [c, s] = [Math.cos(turn), Math.sin(turn)];
        const at = (i: number): V3 => {
          const [x, y, z] = spots[i];
          // The space is opened a little, so that one can look inside.
          return [
            O[0] + (x * c + z * s) * ball * 1.12,
            O[1] + y * ball * 1.12,
            (z * c - x * s) * ball * 1.12,
          ];
        };
        for (let i = 0; i < most; i++) {
          // Nucleons outside the range are small, so they do not hide the bonds.
          const goal =
            i >= count ? 0 : i === 0 ? 0.8 : close.has(i) ? 0.52 : 0.3;
          size[i] += (goal - size[i]) * Math.min(1, (dt || 0.016) * 7);
          balls.put(i, ...at(i), size[i]);
        }
        let bound = 0;
        near.forEach(({ i }, k) => {
          const on = i < count;
          if (on) bound++;
          bonds[k](at(0), at(i), on);
        });
        range.scale.setScalar(1.05 + 0.02 * Math.sin(t * 3));
        word(`${count} nucleons, but only ${bound} bonds`);
      };
    }

    const pair = mode === "pair";
    const O: V3 = [pair ? -1.85 : 0, 2.5, 0];
    const size = pair ? 0.5 : 0.7;
    const wide = pair ? 1.02 : 1.9;
    const make = (proton: boolean) => {
      const one = kit.ion(
        proton ? "+" : "n",
        proton ? NUC.proton : NUC.neutron,
        size,
        undefined,
        proton ? "#ffffff" : "#1E293B",
      );
      return one;
    };
    const left = [make(true), make(false)];
    const right = [make(true), make(false)];
    const pulls = [vector(kit, NUC.glue, 0.07), vector(kit, NUC.glue, 0.07)];
    const pushes = [vector(kit, NUC.push, 0.07), vector(kit, NUC.push, 0.07)];
    const glow = kit.halo(NUC.glue, 2, O);
    glow.userData.lift = 0.9;
    const word = kit.label("", [O[0], 4.1, 0]);
    const gap = pair ? kit.label("", [O[0], 1.15, 0.4]) : undefined;
    const graph = pair
      ? plot(
          kit,
          [0.95, 0.95, 0],
          2.8,
          2.7,
          ["Distance r (fm)", "Potential energy (MeV)"],
          [0, 3],
          [-110, 110],
        )
      : undefined;
    graph?.curve("#C0222E")((r) => energy(r), 0, 3, 0.5);
    const dot = graph?.dot("#2563EB");
    if (graph) {
      const [x, y] = graph.place(BEST, -100);
      kit.text("0.8", 0.4, "#334155", [x, y + 2.7 * 0.545, 0.05], graph.group);
    }
    return ({ t, v }) => {
      const kind = Math.round(v.k ?? 0);
      const r = pair ? v.r : 0.98 + 0.05 * Math.sin(t * 2);
      left[0].visible = pair || kind < 2;
      left[1].visible = !pair && kind === 2;
      right[0].visible = !pair && kind === 0;
      right[1].visible = pair || kind > 0;
      const strength = pair ? force(r) : 95;
      const tremble = Math.min(0.05, Math.abs(strength) * 0.0004);
      const half = (r * wide) / 2 + Math.sin(t * 30) * tremble;
      for (const one of left) one.position.set(O[0] - half, O[1], 0);
      for (const one of right) one.position.set(O[0] + half, O[1], 0);
      const pull = Math.min(1.1, Math.max(0, strength) / 95);
      const push = Math.min(1.3, Math.max(0, -strength) / 160);
      const y = O[1] + size + 0.25;
      [-1, 1].forEach((side, i) => {
        const x = O[0] + side * half;
        pulls[i]([x, y, 0], [x - side * pull, y, 0], pull > 0.08);
        if (pair)
          pushes[i](
            [x + side * size, O[1], 0],
            [x + side * (size + push), O[1], 0],
            push > 0.08,
          );
        else {
          const e = kind === 0 ? 0.3 + coulomb(1) * 0.1 : 0;
          pushes[i](
            [x + side * size, O[1], 0],
            [x + side * (size + e), O[1], 0],
            e > 0,
          );
        }
      });
      glow.material.opacity = 0.75 * smooth(strength, 10, 95);
      glow.scale.setScalar(1.6 + 0.12 * Math.sin(t * 5));
      if (pair) {
        word(say(r));
        gap!(`r = ${num(r, 2)} fm`);
        dot!(r, Math.min(110, energy(r)));
      } else
        word(
          kind === 0 ? "Attraction wins against repulsion" : "Attraction only",
        );
    };
  },
};

export default function NuclearGlue() {
  return <Stage lab={lab} />;
}
