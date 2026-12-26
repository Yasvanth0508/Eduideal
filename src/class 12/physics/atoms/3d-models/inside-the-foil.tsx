"use client";

import React from "react";
import * as THREE from "three";
import {
  alpha,
  ATOM,
  flight,
  inBall,
  nucleus,
  onPath,
  shine,
  swarm,
  tail,
  trace,
  type Flight,
} from "../../shared/atom";
import { num, Stage, wrap, type Lab, type V3 } from "../../shared/lab";

const COLS = 4;
const ROWS = 3;
const GAP = 1.32;
const MID = 2.05;
/** Nuclei of the front layer, measured from the middle of the foil. */
const NUCLEI = Array.from({ length: COLS * ROWS }, (_, i): [number, number] => [
  ((i % COLS) - (COLS - 1) / 2) * GAP,
  (Math.floor(i / COLS) - (ROWS - 1) / 2) * GAP +
    ((i % COLS) % 2 ? 0.33 : -0.33),
]);
/** Closest approach of a head-on hit. In a real atom it is far smaller. */
const HEAD = 0.02;
const HEIGHTS = [
  -1.655, -1.42, -1.2, -0.8, -0.58, -0.17, 0.12, 0.5, 0.72, 0.97, 1.2, 1.38,
  1.85,
];

const lab: Lab = {
  title: "Inside the Gold Foil",
  badge: "What does the atom look like?",
  night: "space",
  view: { position: [1.4, 3.2, 9.2], target: [0, 2, 0] },
  controls: [
    {
      id: "h",
      label: "Height of your own α-particle",
      min: -1.7,
      max: 1.7,
      step: 0.002,
      initial: 0,
      display: (value) => num(value, 3),
      modes: ["rutherford"],
    },
  ],
  readouts: (v, mode) =>
    mode === "rutherford"
      ? [
          [
            "Your particle turns by",
            `${num(flight([-3.7, v.h], HEAD, NUCLEI, { reach: 4 }).angle, 0)}°`,
          ],
          ["Positive charge", "in tiny nuclei"],
          ["Between the nuclei", "empty space"],
        ]
      : [
          ["Largest angle", "much less than 1°"],
          ["Positive charge", "spread out and thin"],
        ],
  modes: [
    {
      id: "thomson",
      label: "Thomson's atoms",
      steps: [
        {
          title: "What everybody expected",
          text: "If the positive charge is spread out like jelly, it is thin everywhere. Nothing can stop a fast α-particle.",
        },
        {
          title: "Like bullets through fog",
          text: "All α-particles should come out straight, with angles much smaller than 1°. None should bounce back.",
        },
      ],
      legend: [
        ["#FF6B5E", "Spread positive charge"],
        [ATOM.electron, "Electrons"],
        [ATOM.alpha, "α-particles"],
      ],
      takeaway:
        "Thomson's atom is too soft to throw an α-particle back. But the experiment saw exactly that.",
    },
    {
      id: "rutherford",
      label: "Rutherford's atoms",
      steps: [
        {
          title: "Mostly empty space",
          text: "Now all positive charge sits in tiny nuclei. Most α-particles meet nothing and fly straight on.",
          set: { h: 0 },
        },
        {
          title: "A near miss",
          text: "This one flies close to a nucleus. Both are positive, so they repel. The path bends.",
          set: { h: -0.36 },
        },
        {
          title: "A direct hit",
          text: "This one flies almost straight at a nucleus and is thrown back. The nucleus must be tiny, heavy and positive.",
          set: { h: -0.332 },
        },
        {
          title: "Try it yourself",
          text: "Move your own α-particle up and down. How often do you hit a nucleus? In a real foil hits are far rarer.",
          set: { h: 0.6 },
        },
      ],
      legend: [
        [ATOM.proton, "Nucleus"],
        ["#6AA8FF", "Edge of the atom"],
        [ATOM.alpha, "α-particles"],
        ["#3CDDF2", "Your α-particle"],
      ],
      takeaway:
        "Straight paths prove empty space. The rare large angles prove a tiny, dense, positive nucleus.",
    },
  ],
  build(kit, mode) {
    const soft = mode === "thomson";
    const back = -1.25;
    const fog = kit.material(soft ? "#FF6B5E" : "#5E9BFF", {
      opacity: soft ? 0.34 : 0.13,
    });
    for (const z of [back, 0])
      NUCLEI.forEach(([x, y], i) => {
        const shift = z ? GAP / 2 : 0;
        if (z && i % COLS === COLS - 1) return;
        const group = kit.group([x + shift, y + MID, z]);
        const ball = kit.mesh(
          new THREE.SphereGeometry(0.645, 24, 16),
          fog,
          [0, 0, 0],
          group,
        );
        ball.renderOrder = 4;
        if (!soft && !z) nucleus(kit, 5, 6, 0.06, group, 7);
        else if (!soft) {
          const far = kit.halo(ATOM.proton, 0.26, [0, 0, 0], group);
          far.material.opacity = 0.7;
        }
      });
    const cloud: V3[] = [];
    NUCLEI.forEach(([x, y], i) => {
      for (let k = 0; k < 6; k++) {
        const [a, b, c] = inBall((k * 5 + i) % 13, 13, !soft);
        cloud.push([x + a * 0.55, y + MID + b * 0.55, c * 0.55]);
      }
    });
    const electrons = swarm(
      kit,
      cloud,
      0.038,
      () => ATOM.electron,
      kit.root,
      shine("#ffffff"),
    );

    const straight = (y: number): Flight => ({
      points: Array.from({ length: 60 }, (_, i): V3 => [
        -3.7 + (7.6 * i) / 59,
        y + Math.sin(i * 0.4 + y * 9) * 0.008,
        0,
      ]),
      angle: 0,
      closest: 1,
    });
    const paths = HEIGHTS.map((y) =>
      soft ? straight(y) : flight([-3.7, y], HEAD, NUCLEI, { reach: 4 }),
    );
    const lift = kit.group([0, MID, 0]);
    const shots = paths.map((path, i) => {
      const color = path.angle > 40 ? "#FF5D5D" : ATOM.alpha;
      trace(kit, color, 0.011, 0.45, lift).draw(path.points);
      return {
        path,
        item: alpha(kit, 0.07, lift),
        trail: tail(kit, color, 5, 0.2, lift),
        offset: wrap(i * 0.382),
      };
    });
    const own = trace(kit, "#3CDDF2", 0.024, 0.95, lift);
    const mine = alpha(kit, 0.1, lift);
    const mark = kit.halo("#3CDDF2", 0.75, [0, 0, 0], mine);
    mark.material.opacity = 0.8;
    const say = kit.group([0, 0, 0], lift);
    const word = kit.label("", [0, 0, 0], { parent: say, tone: "#3CDDF2" });
    own.mesh.visible = mine.visible = say.visible = !soft;
    kit.label("α-particles", [-3.7, MID + 2.05, 0], { tone: ATOM.alpha });
    if (soft)
      kit.label("All come out straight", [3.4, MID + 2.05, 0], {
        tone: ATOM.alpha,
      });
    else
      kit.label("Nucleus", [NUCLEI[9][0], MID + 2.35, 0], {
        to: [NUCLEI[9][0], NUCLEI[9][1] + MID, 0],
        tone: ATOM.proton,
        steps: [0, 1],
      });
    let drawn = NaN;
    let path = paths[0];
    let clock = 0;
    return ({ t, dt, v }) => {
      cloud.forEach(([x, y, z], i) =>
        electrons.place(i, [
          x + 0.04 * Math.sin(t * 2.6 + i * 1.7),
          y + 0.04 * Math.cos(t * 2.1 + i * 2.3),
          z,
        ]),
      );
      shots.forEach(({ path: { points }, item, trail, offset }) => {
        const share = wrap(t * 0.24 + offset);
        item.position.set(...onPath(points, share));
        trail((back2) => onPath(points, share - back2 * 0.07));
      });
      if (soft) return;
      if (v.h !== drawn) {
        drawn = v.h;
        path = flight([-3.7, v.h], HEAD, NUCLEI, { reach: 4 });
        own.draw(path.points);
      }
      clock += dt;
      mine.position.set(...onPath(path.points, wrap(clock * 0.3)));
      const end = onPath(path.points, 1);
      say.position.set(
        Math.min(3.3, Math.max(-3.2, end[0])),
        Math.min(2.2, Math.max(-1.7, end[1] + 0.25)),
        0,
      );
      word(`Yours: ${num(path.angle, 0)}°`);
    };
  },
};

export default function InsideTheFoil() {
  return <Stage lab={lab} />;
}
