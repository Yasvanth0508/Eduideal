"use client";

import React from "react";
import {
  fieldLine,
  INK,
  lineOfForce,
  rod,
  Stage,
  vector,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { barMagnet, POLE, poleField } from "../../shared/magnets";

const A = 0.85;
const field = poleField(A);
const legend: [string, string][] = [
  [POLE.N, "North pole"],
  [POLE.S, "South pole"],
  [INK.magnetic, "Field line"],
];

const lab: Lab = {
  title: "A Hundred Little Compasses",
  badge: "Magnetic lines of force",
  view: { position: [0.4, 3.1, 8.9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "x",
      label: "Slide the magnet",
      min: -1.5,
      max: 1.5,
      step: 0.1,
      initial: 0,
      modes: ["needles"],
    },
    {
      id: "flip",
      label: "Magnet",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      display: (value) => (value > 0.5 ? "Turned round" : "North on the right"),
      modes: ["needles"],
    },
  ],
  modes: [
    {
      id: "needles",
      label: "Compass field",
      steps: [
        {
          title: "Every needle shows B",
          text: "Many small compass needles stand around a bar magnet. Each red end points along the magnetic field at its place.",
          set: { x: 0, flip: 0 },
        },
        {
          title: "Move the magnet",
          text: "All the needles turn at once. The field moves with the magnet.",
          set: { x: 1.2 },
        },
        {
          title: "Turn it round",
          text: "Every needle turns by 180°.",
          set: { x: 0, flip: 1 },
        },
      ],
      legend: [
        [POLE.N, "North end of a needle"],
        ["#CBD5E1", "South end of a needle"],
        ["#93C5FD", "Weak field: pale needle"],
      ],
      takeaway:
        "The direction of the field is the direction in which a compass needle points.",
    },
    {
      id: "loop",
      label: "Closed lines",
      view: { position: [0.4, 3.2, 10.2], target: [0, 2.2, 0] },
      steps: [
        {
          title: "Follow one line",
          text: "The green traveller leaves the north pole and bends round to the south pole.",
        },
        {
          title: "And through the magnet",
          text: "Inside, the line runs on from the south pole to the north pole. It has no beginning and no end.",
        },
        {
          title: "The tangent is the direction",
          text: "The arrow on the traveller always touches the line. It shows the direction of B.",
        },
        {
          title: "Close lines, strong field",
          text: "At the poles the lines are crowded, so the field is strong there. Far away they are wide apart.",
        },
      ],
      legend: [...legend, ["#16A34A", "Traveller"]],
      takeaway:
        "Outside the magnet the lines run from N to S, inside from S to N.",
    },
    {
      id: "cross",
      label: "Why they never cross",
      steps: [
        {
          title: "Suppose two lines crossed",
          text: "At the crossing point there would be two tangents, so the field would have two directions at once.",
        },
        {
          title: "One needle, one direction",
          text: "A compass needle cannot point in two directions. So two field lines can never cross.",
        },
      ],
      legend: [
        [INK.magnetic, "First line"],
        [INK.velocity, "Second line"],
        [INK.current, "Impossible point"],
      ],
      takeaway: "Each point of space has exactly one field direction.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8, 2.6);
    const stage = kit.group([0, 2.1, 0]);
    if (mode === "cross") {
      const bend = (sign: number): V3[] =>
        Array.from({ length: 31 }, (_, k) => {
          const x = -3 + k * 0.2;
          return [x, sign * (x * 0.42 + 0.05 * x * x * 0.4), 0];
        });
      lineOfForce(kit, bend(1), INK.magnetic, {
        radius: 0.045,
        heads: [0.2, 0.85],
        parent: stage,
      });
      lineOfForce(kit, bend(-1), INK.velocity, {
        radius: 0.045,
        heads: [0.2, 0.85],
        parent: stage,
      });
      kit.ion("", INK.current, 0.16, stage).position.z = 0.1;
      const a = vector(kit, INK.magnetic, 0.07, stage);
      const b = vector(kit, INK.velocity, 0.07, stage);
      a([0, 0, 0.25], [1.4, 0.6, 0.25]);
      b([0, 0, 0.25], [1.4, -0.6, 0.25]);
      kit.label("Two directions?", [0, 1.15, 0.2], {
        parent: stage,
        tone: INK.current,
      });
      const needle = kit.group([0, -1.35, 0.3], stage);
      vector(kit, POLE.N, 0.07, needle)([0, 0, 0], [0.6, 0, 0]);
      rod(kit, "#CBD5E1", 0.07, needle)([0, 0, 0], [-0.55, 0, 0]);
      kit.ion("", INK.dark, 0.09, needle);
      return ({ t, step }) => {
        // The needle cannot decide between the two tangents.
        needle.rotation.z =
          Math.sign(Math.sin(t * 5)) * 0.4 * (step ? 1 : 0.4) +
          Math.sin(t * 17) * 0.08;
      };
    }
    const magnet = barMagnet(kit, [0, 0, 0], [2, 0.6, 0.6], stage);
    if (mode === "needles") {
      const needles = Array.from({ length: 75 }, (_, i) => {
        const x = -3.5 + (i % 15) * 0.5;
        const y = -1.6 + Math.floor(i / 15) * 0.8;
        const group = kit.group([x, y, 0.32], stage);
        const red = kit.material(POLE.N);
        const pale = kit.material("#CBD5E1");
        const tip = kit.cylinder(0.055, 0.2, red, [0.1, 0, 0], group, 0.005);
        tip.rotation.z = -Math.PI / 2;
        const tail = kit.cylinder(0.055, 0.2, pale, [-0.1, 0, 0], group, 0.005);
        tail.rotation.z = Math.PI / 2;
        return { x, y, group, red, angle: 0 };
      });
      return ({ dt, v }) => {
        const flip = v.flip > 0.5 ? -1 : 1;
        magnet.position.x = v.x;
        magnet.rotation.z +=
          ((flip < 0 ? Math.PI : 0) - magnet.rotation.z) * Math.min(1, dt * 5);
        needles.forEach((needle) => {
          const [bx, by] = field(needle.x - v.x, needle.y);
          const goal = Math.atan2(by * flip, bx * flip);
          let turn = goal - needle.angle;
          turn = Math.atan2(Math.sin(turn), Math.cos(turn));
          needle.angle += turn * Math.min(1, dt * 7);
          needle.group.rotation.z = needle.angle;
          const strength = Math.min(1, Math.hypot(bx, by) * 2.4);
          needle.red.color
            .set(POLE.N)
            .lerp(needle.red.color.clone().set("#F5B8BC"), 1 - strength);
          needle.group.visible = !(
            Math.abs(needle.x - v.x) < 1.08 && Math.abs(needle.y) < 0.36
          );
          needle.group.scale.setScalar(0.75 + strength * 0.4);
        });
      };
    }
    // Closed lines: the outer part from the poles, the inner part straight through the bar.
    const loops: V3[][] = [];
    for (const degrees of [70, 100, 130]) {
      for (const side of [1, -1]) {
        const angle = (degrees * Math.PI) / 180;
        const outer = fieldLine(
          field,
          [A + Math.cos(angle) * 0.2, side * Math.sin(angle) * 0.2],
          (x, y) => Math.hypot(x + A, y) < 0.18,
        );
        lineOfForce(kit, outer, INK.magnetic, {
          radius: 0.025,
          heads: [0.25, 0.75],
          parent: stage,
        });
        loops.push(outer);
      }
    }
    for (const degrees of [22, 45]) {
      for (const side of [1, -1]) {
        const angle = (degrees * Math.PI) / 180;
        const line = fieldLine(
          field,
          [A + Math.cos(angle) * 0.22, side * Math.sin(angle) * 0.22],
          (x, y) => Math.abs(x) > 3.6 || Math.abs(y) > 1.9,
        );
        lineOfForce(kit, line, INK.magnetic, { radius: 0.02, parent: stage });
        lineOfForce(
          kit,
          line.map(([x, y]): V3 => [-x, y, 0]).reverse(),
          INK.magnetic,
          { radius: 0.02, parent: stage },
        );
      }
    }
    for (const y of [0.16, -0.16])
      vector(kit, "#DBEAFE", 0.028, stage)([-0.8, y, 0.4], [0.8, y, 0.4]);
    const path = loops[0];
    const inside: V3[] = Array.from({ length: 24 }, (_, k) => [
      -A + (2 * A * k) / 23,
      path[path.length - 1][1] * (1 - k / 23) + path[0][1] * (k / 23),
      0,
    ]);
    const round = [...path, ...inside];
    const walker = kit.ion("", "#16A34A", 0.15, stage);
    const arrow = vector(kit, "#16A34A", 0.045, stage);
    const tag = kit.group([0, 0, 0], stage);
    const words = kit.label("", [0, 0, 0], { parent: tag, tone: "#16A34A" });
    let u = 0;
    return ({ dt }) => {
      u = wrap(u + dt * 0.12);
      const at = u * (round.length - 1);
      const k = Math.floor(at);
      const a = round[k];
      const b = round[Math.min(round.length - 1, k + 1)];
      const f = at - k;
      const x = a[0] + (b[0] - a[0]) * f;
      const y = a[1] + (b[1] - a[1]) * f;
      const size = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      walker.position.set(x, y, 0.45);
      arrow(
        [x, y, 0.5],
        [
          x + ((b[0] - a[0]) / size) * 0.7,
          y + ((b[1] - a[1]) / size) * 0.7,
          0.5,
        ],
      );
      tag.position.set(x, y + 0.42, 0.5);
      words(k < path.length ? "outside: N → S" : "inside: S → N");
    };
  },
};

export default function FieldLineExplorer() {
  return <Stage lab={lab} />;
}
