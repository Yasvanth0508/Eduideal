"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, vector, type Lab, type V3 } from "../../shared/lab";
import {
  arrowCloud,
  CH,
  fieldAt,
  flat,
  long,
  plus,
  size,
  times,
} from "../../shared/charges";
import { swarm } from "../../shared/nuclei";

const MOST = 32;
const Y = 1.2;
const LONG = 5;
const R = 1.35;

const lab: Lab = {
  title: "Add Every Little Piece",
  badge: "E = k ∫ dq / r²",
  night: "storm",
  view: { position: [0.5, 3.1, 7.6], target: [0, 2.2, 0] },
  controls: [
    {
      id: "n",
      label: "Number of pieces",
      min: 1,
      max: MOST,
      step: 1,
      initial: 4,
    },
    {
      id: "h",
      label: "Height of the point P",
      min: 0.4,
      max: 2.4,
      step: 0.1,
      initial: 1.5,
    },
  ],
  readouts: (v, mode) => [
    ["Charge of one piece", `q / ${Math.round(v.n)}`],
    ["Body", mode === "rod" ? "straight rod" : "ring"],
  ],
  modes: [
    {
      id: "rod",
      label: "Charged rod",
      steps: [
        {
          title: "Cut the rod",
          text: "Coulomb's law holds only for point charges. So we cut the rod into small pieces and treat each piece as a point charge dq.",
          set: { n: 4, h: 1.5 },
        },
        {
          title: "Each piece gives a small field",
          text: "Every piece makes a small field dE at the point P. The near pieces give longer arrows.",
          equation: "dE = k dq / r²",
          set: { n: 8, h: 1.5 },
        },
        {
          title: "Add them all",
          text: "Put the small arrows one behind the other. Their sum is the field E. The parts to the left and to the right cancel.",
          equation: "E = ∫ dE",
          set: { n: 16, h: 1.5 },
        },
        {
          title: "Smaller and smaller pieces",
          text: "With more pieces the sum hardly changes any more. This limit is the integral.",
          set: { n: 32, h: 1.5 },
        },
      ],
      legend: [
        [CH.plus, "Pieces with the charge dq"],
        [CH.field, "Small fields dE"],
        [CH.total, "Total field E"],
      ],
      takeaway: "Cut, treat each piece as a point charge, and add the vectors.",
    },
    {
      id: "ring",
      label: "Charged ring",
      steps: [
        {
          title: "On the axis of a ring",
          text: "All pieces are equally far from P. The small arrows form a cone.",
          set: { n: 16, h: 1.5 },
        },
        {
          title: "Only the upward parts stay",
          text: "The sideways parts of opposite pieces cancel. The total field points along the axis.",
          set: { n: 16, h: 1.5 },
        },
        {
          title: "Near the centre",
          text: "Close to the centre of the ring the arrows point almost sideways. They cancel nearly completely.",
          set: { n: 16, h: 0.4 },
        },
      ],
      legend: [
        [CH.plus, "Pieces with the charge dq"],
        [CH.field, "Small fields dE"],
        [CH.total, "Total field E"],
      ],
      takeaway: "Symmetry tells us which parts of the field cancel.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6.6, 3.4);
    const rod = mode === "rod";
    const glass = kit.material("#FFB4B7", { opacity: 0.25 });
    if (rod) {
      const body = kit.cylinder(0.17, LONG, glass, [0, Y, 0]);
      body.rotation.z = Math.PI / 2;
      body.userData.lift = 0.6;
    } else {
      const body = kit.mesh(new THREE.TorusGeometry(R, 0.15, 10, 64), glass, [
        0,
        Y,
        0,
      ]);
      body.rotation.x = Math.PI / 2;
      body.userData.lift = 0.6;
    }
    const pieces = swarm(kit, MOST, 0.13);
    for (let i = 0; i < MOST; i++) pieces.paint(i, CH.plus);
    const small = arrowCloud(kit, MOST, undefined, 0.02);
    const chain = arrowCloud(kit, MOST, undefined, 0.02);
    const total = vector(kit, CH.total, 0.07);
    const point = kit.ion("", "#FFFFFF", 0.1);
    kit.label("P", [-0.34, -0.05, 0.2], { parent: point });
    const rays = new THREE.LineSegments(new THREE.BufferGeometry(), flatLine());
    kit.root.add(rays);
    const holder = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: holder, tone: CH.total });
    const spots = new Float32Array(MOST * 6);
    let drawn = "";
    return ({ v, step }) => {
      const n = Math.round(v.n);
      const P: V3 = [0, Y + v.h, 0];
      point.position.set(...P);
      const adding = rod ? step >= 2 : step >= 1;
      const parts: V3[] = [];
      spots.fill(0);
      for (let i = 0; i < MOST; i++) {
        const u = (i + 0.5) / n;
        const a = u * Math.PI * 2;
        const at: V3 = rod
          ? [(u - 0.5) * LONG, Y, 0]
          : [Math.cos(a) * R, Y, Math.sin(a) * R];
        const on = i < n;
        pieces.put(i, ...at, on ? 0.75 + 1.1 / Math.sqrt(n) : 0);
        const e = on
          ? times(fieldAt([{ q: 1 / n, at }], P), 4.6)
          : ([0, 0, 0] as V3);
        if (on) {
          parts.push(e);
          spots.set([...at, ...P], i * 6);
        }
        const length = on ? clamp(size(e) * Math.sqrt(n) * 0.75, 0.24, 1.2) : 0;
        small(i, P, long(e, 1), adding && rod ? 0 : length, 0.7);
      }
      const key = `${n}|${v.h.toFixed(2)}`;
      if (key !== drawn) {
        drawn = key;
        rays.geometry.dispose();
        rays.geometry = new THREE.BufferGeometry().setAttribute(
          "position",
          new THREE.BufferAttribute(spots.slice(0, n * 6), 3),
        );
      }
      const sum = parts.reduce<V3>((s, e) => plus(s, e), [0, 0, 0]);
      const show = long(sum, clamp(size(sum), 0, 1.5));
      const scale = size(sum) ? size(show) / size(sum) : 1;
      // The small arrows stand one behind the other, beside the total.
      let place: V3 = plus(P, [rod ? 0 : 0, 0, 0]);
      for (let i = 0; i < MOST; i++) {
        const e = parts[i];
        const on = !!e && adding && rod;
        const way = on ? times(e, scale) : ([0, 1, 0] as V3);
        chain(i, place, way, on ? size(way) : 0, 0.8);
        if (on) place = plus(place, way);
      }
      total(
        plus(P, [0, 0, 0.12]),
        plus(plus(P, show), [0, 0, 0.12]),
        adding && size(show) > 0.05,
      );
      holder.visible = adding;
      holder.position.set(0.95, P[1] + size(show) * 0.6 + 0.1, 0.2);
      word(`E = sum of ${num(n, 0)} small fields`);
    };
  },
};

/** Faint lines from the pieces to the point P. */
function flatLine() {
  const { color } = flat("#9FB6CC");
  return new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.35,
  });
}

export default function PieceByPiece() {
  return <Stage lab={lab} />;
}
