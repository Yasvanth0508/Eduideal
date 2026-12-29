"use client";

import React from "react";
import * as THREE from "three";
import {
  alpha,
  ATOM,
  flight,
  nucleus,
  onPath,
  shine,
  tail,
  trace,
  type Flight,
} from "../../shared/atom";
import {
  clamp,
  noise,
  num,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { angle, dashes, span, tag } from "../../shared/optics";

/** Scene units for one femtometre. */
const FM = 0.0145;
const MID = 2;
const X = 0.5;
const LEFT = -4.1;
const head = (E: number) => (2.88 * 79) / E;
const turn = (E: number, b: number) =>
  (2 * Math.atan2(head(E) / 2, b) * 180) / Math.PI;
/** Colour for a scattering angle: red is thrown back, blue flies on. */
const tone = (degrees: number) =>
  degrees > 90
    ? "#FF5D5D"
    : degrees > 45
      ? "#FF9A3D"
      : degrees > 25
        ? "#FFE14D"
        : "#4C9DFF";
const lab: Lab = {
  title: "Aim the α-Particle",
  badge: "Impact parameter b",
  night: "space",
  view: { position: [0.2, 2.9, 9.6], target: [-0.1, 2, 0] },
  controls: [
    {
      id: "b",
      label: "Impact parameter b",
      unit: "fm",
      min: 0,
      max: 120,
      step: 1,
      initial: 40,
      modes: ["one"],
    },
    {
      id: "E",
      label: "Energy of the α-particles",
      unit: "MeV",
      min: 4,
      max: 10,
      step: 0.1,
      initial: 7.7,
      modes: ["one", "beam"],
    },
  ],
  readouts: (v, mode) =>
    mode === "one"
      ? [
          ["Impact parameter b", `${num(v.b, 0)} fm`],
          ["Scattering angle θ", `${num(turn(v.E, v.b), 0)}°`],
          ["Turns back?", turn(v.E, v.b) > 90 ? "yes" : "no"],
        ]
      : mode === "beam"
        ? [
            ["Smallest b", "θ near 180°"],
            ["Largest b", "θ near 0°"],
            ["Energy", `${num(v.E, 1)} MeV for all`],
          ]
        : [
            ["Red circle", `b < ${num(head(7.7) / 2, 0)} fm: θ > 90°`],
            ["Yellow ring", "25° to 45°"],
            ["Outside", "almost straight"],
          ],
  modes: [
    {
      id: "one",
      label: "One particle",
      steps: [
        {
          title: "What is b?",
          text: "Extend the first direction of the particle as a straight line. The impact parameter b is the distance of this line from the centre of the nucleus.",
          set: { b: 40, E: 7.7 },
        },
        {
          title: "Far away",
          text: "With a large b the push of the nucleus is weak. The particle flies almost straight on.",
          set: { b: 110, E: 7.7 },
        },
        {
          title: "Closer",
          text: "With b = 15 fm the particle leaves at a right angle, θ = 90°.",
          set: { b: 15, E: 7.7 },
        },
        {
          title: "Head-on",
          text: "With b = 0 the particle flies straight at the nucleus, stops and comes back: θ = 180°.",
          set: { b: 0, E: 7.7 },
        },
        {
          title: "Slower particles turn more",
          text: "The same b, but less energy. The nucleus has more time to push, so the angle is larger.",
          set: { b: 40, E: 4 },
        },
      ],
      legend: [
        [ATOM.alpha, "α-particle"],
        ["#3EE787", "Impact parameter b"],
        ["#FFE14D", "Scattering angle θ"],
        [ATOM.proton, "Gold nucleus"],
      ],
      takeaway: "Small b, large angle. Large b, small angle.",
    },
    {
      id: "beam",
      label: "Whole beam",
      steps: [
        {
          title: "Same energy, different b",
          text: "All particles of a beam have the same energy. But each one has its own impact parameter, so each one leaves in its own direction.",
          set: { E: 7.7 },
        },
        {
          title: "Only the middle bounces back",
          text: "Red paths turn by more than 90°. They need a very small b. Such hits are rare, because the nucleus is so small.",
          view: { position: [-0.2, 2.7, 6.4], target: [0, 2, 0] },
          set: { E: 7.7 },
        },
      ],
      legend: [
        ["#FF5D5D", "More than 90°"],
        ["#FF9A3D", "45° to 90°"],
        ["#FFE14D", "25° to 45°"],
        ["#4C9DFF", "Less than 25°"],
      ],
      takeaway:
        "The impact parameter alone decides the path, because the energy is the same for all particles.",
    },
    {
      id: "target",
      label: "Dartboard",
      view: { position: [-6.2, 3.7, 6.2], target: [0, 2, 0] },
      steps: [
        {
          title: "The nucleus as a dartboard",
          text: "The rings show the impact parameter. A particle that would hit the red circle is thrown back.",
        },
        {
          title: "Who hits the centre?",
          text: "The red circle is tiny. If it were as large as a coin, the whole atom would be a board of about 200 m. So most particles miss everything.",
          view: { position: [-7.4, 3, 2.6], target: [0, 2, 0] },
        },
      ],
      legend: [
        ["#FF5D5D", "Thrown back"],
        ["#FF9A3D", "45° to 90°"],
        ["#FFE14D", "25° to 45°"],
        ["#4C9DFF", "Nearly straight"],
      ],
      takeaway:
        "Head-on hits are rare. From their number Rutherford could estimate the size of the nucleus.",
    },
  ],
  build(kit, mode) {
    const world = kit.group([X, MID, 0]);
    const gold = nucleus(kit, 16, 20, 0.15, world, 5.5);
    const wave = Array.from({ length: 3 }, () => {
      const line = kit.mesh(
        new THREE.TorusGeometry(1, 0.012, 5, 60),
        shine(ATOM.proton, 0.5),
        [0, 0, 0],
        world,
      );
      return line as THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
    });
    const pulse = (t: number) =>
      wave.forEach((line, i) => {
        const u = wrap(t * 0.28 + i / 3);
        line.scale.setScalar(0.2 + u * 1.5);
        line.material.opacity = 0.4 * (1 - u);
      });

    if (mode === "one") {
      const path = trace(kit, ATOM.alpha, 0.022, 0.85, world);
      const item = alpha(kit, 0.13, world);
      const trail = tail(kit, ATOM.alpha, 9, 0.36, world);
      const central = dashes(kit, "#A8B6CC", { parent: world, count: 44 });
      const first = dashes(kit, "#FFE14D", { parent: world, count: 44 });
      const last = dashes(kit, "#FFE14D", { parent: world, count: 44 });
      const gap = span(kit, "#3EE787", world);
      const arc = angle(kit, "#FFE14D", 0.022, world);
      const bTag = tag(kit, "b", "#3EE787", undefined, world);
      const thetaTag = tag(kit, "θ", "#FFE14D", undefined, world);
      kit.label("Gold nucleus", [0.75, -0.55, 0], {
        parent: world,
        tone: ATOM.proton,
      });
      let drawn = "";
      let now: Flight = flight([LEFT, 0.6], 0.4);
      let clock = 0;
      return ({ t, dt, v }) => {
        pulse(t);
        gold.rotation.y = t * 0.3;
        const key = `${v.b.toFixed(1)}|${v.E.toFixed(2)}`;
        const y = Math.max(0.0005, v.b * FM);
        if (key !== drawn) {
          drawn = key;
          now = flight([LEFT, y], head(v.E) * FM, [[0, 0]], { reach: 4.3 });
          path.draw(now.points);
        }
        clock += dt;
        const share = wrap(clock * 0.2);
        item.position.set(...onPath(now.points, share));
        trail((back) => onPath(now.points, share - back * 0.05));
        central([LEFT, 0, 0], [2.9, 0, 0]);
        first([LEFT, y, 0], [2.9, y, 0]);
        gap([-2.7, 0, 0], [-2.7, y, 0], y > 0.03);
        bTag([-3.15, y / 2, 0], y > 0.03, `b = ${num(v.b, 0)} fm`);
        // The two straight lines meet at one point. There θ is measured.
        const theta = (turn(v.E, v.b) * Math.PI) / 180;
        const end = now.points[now.points.length - 1];
        const meet =
          theta > 3
            ? 0
            : end[0] - (end[1] - y) / Math.tan(Math.max(0.01, theta));
        const start: V3 = [clamp(meet, -1.6, 1.6), y, 0];
        last(start, end, theta < 3);
        const degrees = turn(v.E, v.b);
        arc([start[0], start[1]], 0.62, 0, degrees);
        const half = (degrees * Math.PI) / 360;
        thetaTag(
          [
            start[0] + Math.cos(half) * 1.05,
            start[1] + Math.sin(half) * 1.0,
            0,
          ],
          true,
          `θ = ${num(degrees, 0)}°`,
        );
      };
    }

    if (mode === "beam") {
      const rows = [
        -105, -78, -56, -38, -24, -13, -4, 1.5, 8, 18, 30, 46, 66, 92,
      ];
      const shots = rows.map((b, i) => ({
        b,
        line: trace(kit, "#ffffff", 0.016, 0.8, world),
        item: alpha(kit, 0.075, world),
        path: null as Flight | null,
        offset: wrap(i * 0.382),
      }));
      kit.label("Parallel beam", [LEFT + 0.6, 1.85, 0], {
        parent: world,
        tone: ATOM.alpha,
      });
      const back = kit.label("", [-1.7, -1.75, 0], {
        parent: world,
        tone: "#FF5D5D",
        steps: [1],
      });
      back("Thrown back");
      let drawn = "";
      return ({ t, v }) => {
        pulse(t);
        gold.rotation.y = t * 0.3;
        const key = v.E.toFixed(2);
        if (key !== drawn) {
          drawn = key;
          for (const shot of shots) {
            const up = Math.sign(shot.b);
            const path = flight(
              [LEFT, Math.abs(shot.b) * FM],
              head(v.E) * FM,
              [[0, 0]],
              {
                reach: 4.3,
              },
            );
            path.points = path.points.map(([x, y]) => [x, y * up, 0]);
            shot.path = path;
            shot.line.paint.color.set(tone(turn(v.E, Math.abs(shot.b))));
            shot.line.draw(path.points);
          }
        }
        for (const { path, item, offset } of shots)
          item.position.set(...onPath(path!.points, wrap(t * 0.2 + offset)));
      };
    }

    // Dartboard: the rings are drawn at the plane of the nucleus.
    const middle = head(7.7) / 2;
    const edge = (degrees: number) =>
      (middle / Math.tan((degrees * Math.PI) / 360)) * FM;
    const board = kit.group([0, 0, 0], world);
    board.rotation.y = -Math.PI / 2;
    const zones: [number, number, string][] = [
      [0.004, edge(90), "#FF5D5D"],
      [edge(90), edge(45), "#FF9A3D"],
      [edge(45), edge(25), "#FFE14D"],
      [edge(25), 1.75, "#4C9DFF"],
    ];
    for (const [from, to, color] of zones) {
      const zone = kit.mesh(
        new THREE.TorusGeometry(to, 0.02, 6, 64),
        shine(color),
        [0, 0, 0],
        board,
      );
      zone.userData.lift = 0.1;
      const disc = new THREE.Shape();
      disc.absarc(0, 0, to, 0, Math.PI * 2);
      const sheet = kit.mesh(
        new THREE.ShapeGeometry(disc, 40),
        shine(color, 0.13 + (from < 0.01 ? 0.3 : 0)),
        [0, 0, 0.001],
        board,
      );
      (sheet.material as THREE.Material).side = THREE.DoubleSide;
    }
    const darts = Array.from({ length: 26 }, (_, i) => {
      const far =
        i % 9 === 0
          ? 0.1 * noise(i, 3) + 0.03
          : i % 4 === 1
            ? edge(90) + (edge(45) - edge(90)) * noise(i, 5)
            : 0.45 + 1.2 * Math.sqrt(noise(i, 1));
      const spin = noise(i, 2) * Math.PI * 2;
      const path = flight([-3.9, far], head(7.7) * FM, [[0, 0]], {
        reach: 3.6,
      });
      const place = ([x, y]: V3): V3 => [
        x,
        y * Math.sin(spin),
        y * Math.cos(spin),
      ];
      path.points = path.points.map(place);
      const color = tone(turn(7.7, far / FM));
      const line = trace(kit, color, 0.011, 0.55, world);
      line.draw(path.points);
      return {
        path,
        item: alpha(kit, 0.08, world),
        trail: tail(kit, color, 5, 0.24, world),
        offset: wrap(i * 0.618),
      };
    });
    kit.label("Red: thrown back", [0, 2.05, 0], {
      parent: world,
      tone: "#FF5D5D",
    });
    return ({ t }) => {
      gold.rotation.y = t * 0.3;
      wave.forEach((line) => (line.visible = false));
      for (const { path, item, trail, offset } of darts) {
        const share = wrap(t * 0.17 + offset);
        item.position.set(...onPath(path.points, share));
        trail((back) => onPath(path.points, share - back * 0.05));
      }
    };
  },
};

export default function AimTheAlpha() {
  return <Stage lab={lab} />;
}
