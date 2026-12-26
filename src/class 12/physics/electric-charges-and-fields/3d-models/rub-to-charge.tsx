"use client";

import React from "react";
import * as THREE from "three";
import { noise, smooth, Stage, type Lab, type V3 } from "../../shared/lab";
import { CH, drift, wand } from "../../shared/charges";

const MOST = 8;
const write = (n: number) =>
  n === 0 ? "0" : `${n > 0 ? "+" : "−"}${Math.abs(n)} e`;

const control = {
  id: "n",
  label: "Electrons that moved",
  min: 0,
  max: MOST,
  step: 1,
  initial: 0,
};
const lab: Lab = {
  title: "Rub and Charge",
  badge: "Only electrons move",
  night: "storm",
  view: { position: [0.4, 3.2, 8.8], target: [0, 1.95, 0] },
  controls: [control],
  readouts: (v, mode) => [
    [mode === "silk" ? "Glass rod" : "Dry hair", write(v.n)],
    [mode === "silk" ? "Silk cloth" : "Comb", write(-v.n)],
    ["Total charge", "0"],
  ],
  modes: [
    {
      id: "silk",
      label: "Glass and silk",
      steps: [
        {
          title: "Both are neutral",
          text: "In the glass rod and in the silk every electron (yellow) has a positive partner (red). So neither of them has a net charge.",
          set: { n: 0 },
        },
        {
          title: "Rub them",
          text: "The silk pulls electrons out of the glass. The positive charges cannot follow. They are fixed in the nuclei.",
          set: { n: 4 },
        },
        {
          title: "Rod positive, silk negative",
          text: "The rod has lost 8 electrons and the silk has gained the same 8. The charges are equal and opposite.",
          equation: "q(rod) = +8 e, q(silk) = −8 e",
          set: { n: 8 },
        },
        {
          title: "Nothing was created",
          text: "Add both charges: the total is still zero. Charge was only moved from one body to the other.",
          equation: "+8 e − 8 e = 0",
          set: { n: 8 },
        },
      ],
      legend: [
        [CH.plus, "Positive charge, fixed"],
        [CH.electron, "Electron, can move"],
      ],
      takeaway:
        "Rubbing moves electrons. The body that loses them becomes positive, the other one negative.",
    },
    {
      id: "comb",
      label: "Comb and hair",
      steps: [
        {
          title: "A plastic comb and dry hair",
          text: "Before combing both are neutral, and the bits of paper on the table do not move.",
          set: { n: 0 },
        },
        {
          title: "Comb the hair",
          text: "Electrons jump from the hair to the comb. The hair becomes positive and the comb negative.",
          set: { n: 6 },
        },
        {
          title: "The comb attracts paper",
          text: "The charged comb pulls the small bits of paper up, although nobody touches them. Electric force acts through the air.",
          set: { n: 8 },
        },
      ],
      legend: [
        [CH.plus, "Positive charge in the hair"],
        [CH.electron, "Electron"],
        ["#F8FAFC", "Bits of paper"],
      ],
      takeaway: "Hair loses electrons and the comb gains them.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 7, 3);
    const silk = mode === "silk";
    const share = (dt: number) => (dt || 0.016) * 6;
    const reds = drift(kit, MOST * 2, 0.105, CH.plus);
    const golds = drift(kit, MOST * 2, 0.085, CH.electron);
    const glow = [CH.plus, CH.minus].map((color) => {
      const halo = kit.halo(color, 3, [0, 0, 0]);
      halo.userData.lift = -3;
      return halo;
    });
    if (silk) {
      const rod = kit.group([0, 2.55, 0]);
      wand(kit, 5.4, 0.36, kit.material("#A9DCFF", { opacity: 0.42 }), rod);
      const cloth = kit.group([0, 1.15, 0.1]);
      const fabric = kit.material("#B65CC9", {
        side: THREE.DoubleSide,
        roughness: 0.4,
      });
      const wave = new THREE.PlaneGeometry(3, 1.5, 22, 4);
      const spots = wave.getAttribute("position");
      for (let i = 0; i < spots.count; i++)
        spots.setZ(
          i,
          0.1 * Math.sin(spots.getX(i) * 5) +
            0.05 * spots.getY(i) * spots.getX(i),
        );
      wave.computeVertexNormals();
      const sheet = kit.mesh(wave, fabric, [0, 0, -0.1], cloth);
      sheet.userData.lift = -0.8;
      kit.label("Glass rod", [-2.4, 3.3, 0], { tone: CH.plus });
      kit.label("Silk cloth", [1.95, 0.35, 0.4], { tone: "#B65CC9" });
      return ({ dt, t, v, step }) => {
        const n = Math.round(v.n);
        const rub = step === 1 ? 1 : 0;
        const x = rub * 1.3 * Math.sin(t * 3.4);
        cloth.position.x += (x - cloth.position.x) * share(dt);
        const high = rub ? 1.62 : 1.05;
        cloth.position.y += (high - cloth.position.y) * share(dt);
        glow[0].position.set(0, 2.55, 0);
        glow[1].position.set(cloth.position.x, cloth.position.y, 0);
        glow.forEach((halo) => {
          halo.scale.set(5.4, 2.2, 1);
          halo.material.opacity = (n / MOST) * 0.55;
        });
        for (let i = 0; i < MOST; i++) {
          const a: V3 = [(i - 3.5) * 0.62, 2.62, 0.24];
          const c: V3 = [
            cloth.position.x + ((i % 4) - 1.5) * 0.66,
            cloth.position.y + 0.2 - Math.floor(i / 4) * 0.42,
            0.22,
          ];
          reds.move(i, a, 1);
          reds.move(i + MOST, c, 1);
          // The first n electrons of the rod now sit on the silk.
          const gone = i < n;
          golds.move(
            i,
            gone
              ? [c[0] + 0.24, c[1] - 0.24, c[2] + 0.14]
              : [a[0] + 0.17, a[1] - 0.17, a[2] + 0.1],
            share(dt),
          );
          golds.move(i + MOST, [c[0] + 0.12, c[1] - 0.05, c[2] + 0.1], 1);
        }
      };
    }
    // Head with hair, comb and bits of paper.
    const head = kit.group([-1.75, 1.7, 0]);
    const skin = kit.material("#F0C6A0");
    kit.mesh(new THREE.SphereGeometry(0.95, 26, 18), skin, [0, 0, 0], head);
    kit.cylinder(0.34, 0.9, skin, [0, -1.15, 0], head);
    kit.cylinder(0.95, 0.6, kit.material("#3B82C4"), [0, -1.75, 0], head, 0.4);
    const dark = kit.material("#1F2937");
    for (const side of [-0.3, 0.3])
      kit.mesh(
        new THREE.SphereGeometry(0.075, 12, 8),
        dark,
        [side, 0.02, 0.93],
        head,
      );
    const smile = kit.mesh(
      new THREE.TorusGeometry(0.26, 0.03, 6, 18, Math.PI),
      kit.material("#B4534B"),
      [0, -0.28, 0.86],
      head,
    );
    smile.rotation.z = Math.PI;
    const hair = kit.material("#5B3420");
    kit.mesh(
      new THREE.SphereGeometry(1.01, 26, 14, 0, Math.PI * 2, 0, Math.PI * 0.42),
      hair,
      [0, 0.02, -0.04],
      head,
    );
    const strands = Array.from({ length: 22 }, (_, i) => {
      const a = (i / 22) * Math.PI * 2;
      const strand = kit.group(
        [Math.cos(a) * 0.62, 0.72, Math.sin(a) * 0.62],
        head,
      );
      kit.cylinder(0.022, 0.62, hair, [0, 0.31, 0], strand, 0.006);
      return { strand, a };
    });
    const comb = kit.group([1.5, 2.6, 0.3]);
    const plastic = kit.material("#22B8CF", { clearcoat: 1 });
    kit.box([2.3, 0.22, 0.12], plastic, [0, 0, 0], comb);
    for (let i = 0; i < 17; i++)
      kit.box([0.05, 0.5, 0.08], plastic, [(i - 8) * 0.135, -0.33, 0], comb);
    const papers = Array.from({ length: 9 }, (_, i) => {
      const bit = kit.box(
        [0.2, 0.012, 0.15],
        kit.material("#F8FAFC"),
        [0, 0, 0],
      );
      bit.rotation.y = i * 1.3;
      return bit;
    });
    kit.label("Dry hair", [-2.9, 3.25, 0], { tone: CH.plus });
    kit.label("Plastic comb", [2.35, 3.3, 0.3], { tone: "#22B8CF" });
    let lift = 0;
    return ({ dt, t, v, step }) => {
      const n = Math.round(v.n);
      const combing = step === 1;
      const goal: V3 = combing
        ? [-1.35 + 0.55 * Math.sin(t * 2.6), 3.02, 0.35]
        : step === 2
          ? [1.55, 1.75, 0.5]
          : [1.55, 2.7, 0.3];
      const s = share(dt) * 0.6;
      comb.position.x += (goal[0] - comb.position.x) * s;
      comb.position.y += (goal[1] - comb.position.y) * s;
      comb.position.z += (goal[2] - comb.position.z) * s;
      strands.forEach(({ strand, a }, i) => {
        // Charged hairs repel each other and stand up.
        const open = 1.25 - (n / MOST) * 0.8 + 0.05 * Math.sin(t * 3 + i);
        strand.rotation.set(Math.sin(a) * open, 0, -Math.cos(a) * open);
      });
      const c = comb.position;
      lift += ((step === 2 && n > 3 ? 1 : 0) - lift) * s * 0.7;
      papers.forEach((bit, i) => {
        const x = 0.75 + (i % 5) * 0.4;
        const z = 0.2 + Math.floor(i / 5) * 0.4;
        const up = smooth(lift, 0.08 * (i % 4), 0.55 + 0.08 * (i % 4));
        bit.position.set(
          x,
          0.04 + (c.y - 0.62 - 0.08 * noise(i)) * up,
          z + (c.z - z) * up * 0.7,
        );
        bit.rotation.z = up * (1.2 + noise(i, 2));
      });
      glow[0].position.set(-1.75, 2.5, 0);
      glow[1].position.set(c.x, c.y, c.z);
      glow.forEach((halo) => {
        halo.scale.setScalar(3.4);
        halo.material.opacity = (n / MOST) * 0.55;
      });
      for (let i = 0; i < MOST; i++) {
        const a = Math.PI * (0.12 + (i / (MOST - 1)) * 0.76);
        const at: V3 = [
          -1.75 + Math.cos(a) * 1.02,
          1.72 + Math.sin(a) * 1.02,
          0.42,
        ];
        const on: V3 = [c.x + (i - 3.5) * 0.27, c.y + 0.02, c.z + 0.16];
        reds.move(i, at, 1);
        reds.move(i + MOST, on, 1, 0.8);
        golds.move(
          i,
          i < n
            ? [on[0] + 0.12, on[1] + 0.24, on[2]]
            : [at[0] + 0.12, at[1] - 0.1, at[2] + 0.12],
          share(dt),
        );
        golds.move(
          i + MOST,
          [on[0] + 0.07, on[1] - 0.06, on[2] + 0.08],
          1,
          0.85,
        );
      }
    };
  },
};

export default function RubToCharge() {
  return <Stage lab={lab} />;
}
