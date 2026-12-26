"use client";

import React from "react";
import {
  clamp,
  num,
  plot,
  Stage,
  vector,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  arrowCloud,
  CH,
  charged,
  directions,
  long,
  plus,
  times,
} from "../../shared/charges";
import { ring } from "../../shared/atom";

const O: V3 = [0, 2.1, 0];
/** Field in N/C of a charge in nC at a distance in metres. */
const field = (q: number, r: number) => (9 * q) / (r * r);

const lab: Lab = {
  title: "Feel the Electric Field",
  badge: "E = F / q₀",
  night: "storm",
  view: { position: [0.6, 3.7, 8.6], target: [0, 2.05, 0] },
  controls: [
    {
      id: "q",
      label: "Source charge q",
      unit: "nC",
      min: -5,
      max: 5,
      step: 0.5,
      initial: 4,
    },
    {
      id: "r",
      label: "Distance r",
      unit: "m",
      min: 0.5,
      max: 2,
      step: 0.05,
      initial: 1,
      modes: ["test", "graph"],
    },
    {
      id: "t",
      label: "Test charge q₀",
      unit: "pC",
      min: 1,
      max: 5,
      step: 0.5,
      initial: 1,
      modes: ["test"],
    },
  ],
  readouts: (v, mode) => {
    const e = Math.abs(field(v.q, v.r));
    if (mode === "point")
      return [
        ["Direction", v.q > 0 ? "outwards" : v.q < 0 ? "inwards" : "no field"],
      ];
    if (mode === "graph") return [["Field E", `${num(e, 1)} N/C`]];
    return [
      ["Force on q₀", `${num(e * v.t, 0)} pN`],
      ["Field E = F/q₀", `${num(e, 1)} N/C`],
    ];
  },
  modes: [
    {
      id: "test",
      label: "Test charge",
      view: { position: [0.6, 3.6, 7.6], target: [0, 2.05, 0] },
      steps: [
        {
          title: "Something is there",
          text: "The space around the big charge looks empty. Bring in a tiny positive test charge: it feels a force.",
          set: { q: 4, r: 1, t: 1 },
        },
        {
          title: "Three times the test charge",
          text: "The force becomes three times larger. But force divided by test charge gives the same number. This number is the electric field.",
          equation: "E = F / q₀",
          set: { q: 4, r: 1, t: 3 },
        },
        {
          title: "Farther away",
          text: "At twice the distance the field has only one fourth of its strength.",
          equation: "E = k q / r²",
          set: { q: 4, r: 2, t: 3 },
        },
      ],
      legend: [
        [CH.plus, "Charges"],
        [CH.force, "Force on the test charge"],
      ],
      takeaway:
        "The field belongs to the source charge. It does not depend on the test charge.",
    },
    {
      id: "point",
      label: "All around",
      steps: [
        {
          title: "Positive charge",
          text: "At every place around the charge there is a field. All arrows point away from it. Near the charge they are long and bright.",
          set: { q: 5 },
        },
        {
          title: "Negative charge",
          text: "Now all arrows point towards the charge. A positive test charge would be pulled in.",
          set: { q: -5 },
        },
        {
          title: "A smaller charge",
          text: "Less charge gives a weaker field everywhere.",
          set: { q: 1.5 },
        },
      ],
      legend: [
        ["#E7FCFF", "Strong field"],
        ["#2E6FA8", "Weak field"],
      ],
      takeaway:
        "The field points outwards from a positive and inwards to a negative charge.",
    },
    {
      id: "graph",
      label: "The two graphs",
      steps: [
        {
          title: "More charge",
          text: "The upper graph shows E against q. It is a straight line through the origin.",
          equation: "E ∝ q",
          set: { q: 5, r: 1 },
        },
        {
          title: "More distance",
          text: "The lower graph shows E against r. The field falls quickly at first and then more and more slowly.",
          equation: "E ∝ 1/r²",
          set: { q: 5, r: 1.8 },
        },
      ],
      legend: [
        [CH.field, "Field at the point P"],
        [CH.minus, "Graphs"],
      ],
      takeaway: "E grows evenly with q and falls with the square of r.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 6, 4);
    if (mode === "point") {
      const source = charged(kit, 0.4);
      source.group.position.set(...O);
      const ways = directions(26);
      const shells = [0.55, 1.25, 1.95];
      const cloud = arrowCloud(
        kit,
        ways.length * shells.length,
        undefined,
        0.018,
      );
      return ({ t, v }) => {
        source.set(v.q);
        const sign = Math.sign(v.q);
        shells.forEach((r, s) =>
          ways.forEach((way, i) => {
            const strong = Math.abs(v.q) / 5 / (r / 0.55) ** 2;
            const wave = 1 + 0.12 * Math.sin(t * 3 - s * 1.4);
            const length = clamp(Math.sqrt(strong) * 0.86 * wave, 0, 0.8);
            const near = plus(O, times(way, r - 0.05));
            const at = sign < 0 ? plus(near, times(way, length)) : near;
            cloud(
              s * ways.length + i,
              at,
              times(way, sign || 1),
              Math.abs(v.q) < 0.2 ? 0 : length,
              Math.sqrt(strong),
            );
          }),
        );
      };
    }
    const X = mode === "graph" ? -2 : 0;
    const centre: V3 = [X, O[1], 0];
    const source = charged(kit, 0.42);
    source.group.position.set(...centre);
    const track = ring(kit, 1, CH.dim, { thick: 0.012, opacity: 0.6 });
    track.position.set(...centre);
    const scale = mode === "graph" ? 0.95 : 1.45;
    if (mode === "graph") {
      const arrow = vector(kit, CH.field, 0.05);
      const point = kit.ion("", "#F8FAFC", 0.08);
      kit.label("P", [0, -0.32, 0], { parent: point });
      const upper = plot(
        kit,
        [0.85, 2.75, 0],
        2.6,
        1.25,
        ["Charge q (nC)", "E"],
        [0, 5.2],
        [0, 48],
      );
      const lower = plot(
        kit,
        [0.85, 0.55, 0],
        2.6,
        1.25,
        ["Distance r (m)", "E"],
        [0, 2.1],
        [0, 90],
      );
      const line = upper.curve(CH.minus, 0.04);
      const fall = lower.curve(CH.minus, 0.04);
      const dots = [upper.dot(CH.force, 0.1), lower.dot(CH.force, 0.1)];
      return ({ v }) => {
        const q = Math.abs(v.q);
        source.set(v.q);
        const x = X + v.r * scale;
        track.scale.setScalar(v.r * scale);
        const e = field(q, v.r);
        const length = clamp(Math.sqrt(e) * 0.14, 0, 1.1) * Math.sign(v.q);
        point.position.set(x, O[1], 0);
        arrow([x, O[1], 0.1], [x + length, O[1], 0.1]);
        line((value) => Math.min(49, field(value, v.r)), v.r.toFixed(2));
        fall(
          (r) => Math.min(92, field(q, r)),
          q.toFixed(1),
          2.1,
          Math.max(0.1, Math.sqrt((9 * q) / 89)),
        );
        dots[0](q, e);
        dots[1](v.r, e);
      };
    }
    const test = charged(kit, 0.17);
    const push = vector(kit, CH.force, 0.05);
    kit.label("Source charge q", [X, 1.35, 0.4], { tone: CH.plus });
    kit.label("q₀", [0, 0.36, 0], { parent: test.group });
    const holder = kit.group();
    const word = kit.label("", [0, 0, 0], { parent: holder, tone: CH.force });
    return ({ t, v }) => {
      source.set(v.q);
      const a = t * 0.35 - 0.5;
      const r = v.r * scale;
      track.scale.setScalar(r);
      const way: V3 = [Math.cos(a), 0, -Math.sin(a)];
      const at = plus(centre, times(way, r));
      test.group.position.set(...at);
      test.group.scale.setScalar(0.8 + v.t * 0.1);
      test.set(0.4 * v.t);
      const f = field(v.q, v.r) * v.t;
      const length = clamp(Math.sqrt(Math.abs(f)) * 0.15, 0, 1.5);
      const from = plus(at, times(way, 0.2 * Math.sign(f)));
      const tip = plus(from, long(times(way, Math.sign(f) || 1), length));
      push(from, tip, length > 0.05);
      holder.position.set(tip[0], tip[1] - 0.34, tip[2]);
      word(`F = ${num(Math.abs(f), 0)} pN`);
    };
  },
};

export default function FeelTheField() {
  return <Stage lab={lab} />;
}
