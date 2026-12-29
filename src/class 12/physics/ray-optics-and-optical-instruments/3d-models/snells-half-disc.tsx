"use client";

import React from "react";
import * as THREE from "three";
import { num, Stage, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  bar,
  beam,
  crystal,
  dashes,
  deg,
  direction,
  pointer,
  rad,
  RAY,
  span,
  sparks,
  tag,
  type P,
} from "../../shared/optics";

const MEDIA = [
  { name: "Water", index: 4 / 3, tone: "#5FB7F2", say: "1.33" },
  { name: "Glass", index: 1.5, tone: "#8CC8F8", say: "1.50" },
  { name: "Diamond", index: 2.42, tone: "#C9D7FF", say: "2.42" },
];
const medium = (value: number) => MEDIA[Math.min(2, Math.round(value))];
const sine = (degrees: number) => Math.sin(rad(degrees));
/** Angle on the other side of the flat face. NaN if the light cannot pass. */
const other = (i: number, index: number, out: boolean) =>
  deg(Math.asin(out ? sine(i) * index : sine(i) / index));

const Y = 2;
const ROUND = 1.75;

const lab: Lab = {
  title: "Snell's Half Disc",
  badge: "μ₁ sin i = μ₂ sin r",
  night: true,
  view: { position: [1.4, 2.9, 8.9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "i",
      label: "Angle of incidence",
      unit: "°",
      min: 0,
      max: 80,
      step: 1,
      initial: 45,
    },
    {
      id: "m",
      label: "Material of the half disc",
      min: 0,
      max: 2,
      step: 1,
      initial: 1,
      display: (value) => `${medium(value).name}, μ = ${medium(value).say}`,
    },
  ],
  readouts: (v, mode) => {
    const out = mode === "out";
    const { index } = medium(v.m);
    const r = other(v.i, index, out);
    return [
      ["Angle of incidence i", `${num(v.i, 0)}°`],
      ["Angle of refraction r", r === r ? `${num(r, 1)}°` : "none"],
      ["sin i / sin r", v.i < 1 || r !== r ? "–" : num(sine(v.i) / sine(r), 3)],
      [
        out ? "μ_air / μ_disc" : "μ_disc / μ_air",
        num(out ? 1 / index : index, 3),
      ],
    ];
  },
  modes: [
    {
      id: "in",
      label: "Into the disc",
      steps: [
        {
          title: "From rarer to denser",
          text: "The laser shines from air on the middle of the flat face. In the glass the ray bends towards the normal, so r is smaller than i. It leaves through the round face along a radius and does not bend there.",
          equation: "∠i > ∠r",
          set: { i: 45, m: 1 },
        },
        {
          title: "Along the normal",
          text: "At i = 0 the light becomes slower, but it goes straight on.",
          equation: "i = 0  →  r = 0",
          set: { i: 0, m: 1 },
        },
        {
          title: "Choose diamond",
          text: "Diamond has a much larger refractive index. The same laser is bent far more.",
          equation: "μ₁ sin i = μ₂ sin r",
          set: { i: 45, m: 2 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.orange, "Refracted ray"],
        [RAY.normal, "Normal"],
      ],
      takeaway:
        "Into a denser medium a ray bends towards the normal. Both rays and the normal lie in one plane.",
    },
    {
      id: "ratio",
      label: "See the law",
      steps: [
        {
          title: "Two half chords",
          text: "The coloured bars show how far each ray is from the normal on the same circle. The upper bar is sin i, the lower bar is sin r.",
          equation: "sin i / sin r = constant",
          set: { i: 35, m: 1 },
        },
        {
          title: "Change the angle",
          text: "Both bars become longer, but the upper bar is always 1.5 times the lower bar. This number is the refractive index of glass with respect to air.",
          equation: "sin i / sin r = 1.5",
          set: { i: 70, m: 1 },
        },
        {
          title: "Another material",
          text: "For water the ratio is 1.33 at every angle. Each pair of media has its own number.",
          equation: "sin i / sin r = ₁μ₂",
          set: { i: 70, m: 0 },
        },
      ],
      legend: [
        [RAY.sun, "sin i"],
        [RAY.green, "sin r"],
      ],
      takeaway:
        "The angles change, the ratio of their sines does not. This is Snell's law.",
    },
    {
      id: "out",
      label: "Out of the disc",
      steps: [
        {
          title: "From denser to rarer",
          text: "Now the light comes through the round face and leaves the glass at the flat face. It bends away from the normal, so r is larger than i.",
          equation: "∠i < ∠r",
          set: { i: 30, m: 1 },
        },
        {
          title: "Near the limit",
          text: "A small change of i now makes a large change of r. The ray almost touches the surface.",
          set: { i: 41, m: 1 },
        },
        {
          title: "Too much",
          text: "Snell's law would need sin r greater than 1, which is impossible. No light comes out. All of it is reflected.",
          equation: "Total internal reflection",
          set: { i: 55, m: 1 },
        },
      ],
      legend: [
        [RAY.red, "Incident ray"],
        [RAY.orange, "Refracted ray"],
        [RAY.cyan, "Totally reflected ray"],
      ],
      takeaway:
        "Out of a denser medium a ray bends away from the normal, until it cannot leave at all.",
    },
  ],
  build(kit, mode) {
    const out = mode === "out";
    const half: P[] = Array.from({ length: 41 }, (_, i) => {
      const d = direction(180 + (i * 180) / 40);
      return [d[0] * ROUND, d[1] * ROUND];
    });
    const disc = crystal(kit, bar(half, 0.8), [0, Y, 0], {
      opacity: 0.34,
      corner: 40,
    });
    const dial = kit.group([0, Y, -0.46]);
    const plate = kit.mesh(
      new THREE.CircleGeometry(2.12, 60),
      kit.material("#5D7FB8", { opacity: 0.16, side: THREE.DoubleSide }),
      [0, 0, 0],
      dial,
    );
    plate.userData.lift = -2;
    const ink = new THREE.MeshBasicMaterial({ color: "#9DB4DA" });
    for (let a = 0; a < 360; a += 10) {
      const long = a % 30 ? 0.1 : 0.2;
      const at = direction(a);
      const tick = kit.box(
        [long, 0.018, 0.01],
        ink,
        [at[0] * (2.1 - long / 2), at[1] * (2.1 - long / 2), 0.02],
        dial,
      );
      tick.rotation.z = rad(a);
      tick.userData.lift = -1.5;
    }
    kit.cylinder(0.06, 0.3, kit.metal("#64748B"), [0, 0.12, -0.5]);
    dashes(kit, RAY.normal)([0, Y - 2.05], [0, Y + 2.05]);
    kit.label("Normal", [0.5, Y + 2.02, 0]);
    kit.label("Air", [-1.75, out ? Y + 0.35 : Y + 0.32, 0.4]);
    const material = tag(kit, "Glass");
    const torch = pointer(kit, RAY.red);
    const inward = beam(kit, RAY.red, { parts: 1 });
    const outward = beam(kit, RAY.orange, { parts: 1 });
    const back = beam(kit, RAY.cyan, { parts: 1 });
    const run = sparks(kit, "#FFC9A0", 4, 0.26);
    const arcs = [angle(kit, RAY.red), angle(kit, RAY.orange)];
    const iName = tag(kit, "i", RAY.red);
    const rName = tag(kit, "r", RAY.orange);
    const chord = [span(kit, RAY.sun), span(kit, RAY.green)];
    const chordNames = [tag(kit, "", RAY.sun), tag(kit, "", RAY.green)];
    const centre: P = [0, Y];
    return ({ t, v }) => {
      const side = out ? -90 : 90;
      const turn = out ? -1 : 1;
      const { name, index, tone } = medium(v.m);
      const r = other(v.i, index, out);
      const passes = r === r;
      disc.material.color.set(tone);
      material([1.15, Y - 1.72, 0.4], true, name);
      const from = direction(side + v.i * turn);
      const start = along(centre, from, 2.1);
      torch.aim(start, [-from[0], -from[1]]);
      inward([start, centre]);
      const to = direction(-side + (passes ? r : 0) * turn);
      const end = along(centre, to, 2.35);
      outward([centre, end], passes);
      const reflected = along(centre, direction(side - v.i * turn), 2.35);
      back([centre, reflected], !passes);
      run([start, centre, passes ? end : reflected], t * 0.35);
      const marked = v.i > 4 && mode !== "ratio";
      const a = side + v.i * turn;
      arcs[0](centre, 0.75, Math.min(a, side), Math.max(a, side), marked);
      const b = -side + (passes ? r : 0) * turn;
      arcs[1](
        centre,
        0.75,
        Math.min(b, -side),
        Math.max(b, -side),
        marked && passes,
      );
      iName(
        along(centre, direction(side + (v.i / 2) * turn), 1.12),
        marked,
        `i = ${num(v.i, 0)}°`,
      );
      rName(
        along(centre, direction(-side + ((passes ? r : 0) / 2) * turn), 1.12),
        marked && passes && r > 3,
        `r = ${num(r, 0)}°`,
      );
      if (mode !== "ratio") return;
      const top = along(centre, from, ROUND);
      const low = along(centre, to, ROUND);
      chord[0]([0, top[1]], top);
      chord[1]([0, low[1]], low);
      chordNames[0](
        [top[0] / 2, top[1] + 0.27],
        v.i > 4,
        `sin i = ${num(sine(v.i), 2)}`,
      );
      chordNames[1](
        [low[0] / 2, low[1] - 0.27],
        v.i > 4,
        `sin r = ${num(sine(r), 2)}`,
      );
    };
  },
};

export default function SnellsHalfDisc() {
  return <Stage lab={lab} />;
}
