"use client";

import React from "react";
import * as THREE from "three";
import { num, smooth, Stage, type Lab } from "../../shared/lab";
import {
  along,
  bar,
  beam,
  crystal,
  deg,
  direction,
  rad,
  RAINBOW,
  RAY,
  sparks,
  tag,
  throughBlock,
  type P,
  type Wall,
} from "../../shared/optics";

/** Section of a round brilliant: table, crown and pavilion at 41°. */
const WIDE = 1.75;
const TABLE = 0.98;
const CROWN = 0.52;
const GIRDLE = 0.08;
const DEEP = WIDE * Math.tan(rad(41));
const OUTLINE: P[] = [
  [-TABLE, CROWN],
  [-WIDE, GIRDLE / 2],
  [-WIDE, -GIRDLE / 2],
  [0, -DEEP],
  [WIDE, -GIRDLE / 2],
  [WIDE, GIRDLE / 2],
  [TABLE, CROWN],
];
const MIDDLE = 2.35;
const WALLS: Wall[] = OUTLINE.map((a, i) => ({
  a: [a[0], a[1] + MIDDLE],
  b: [
    OUTLINE[(i + 1) % OUTLINE.length][0],
    OUTLINE[(i + 1) % OUTLINE.length][1] + MIDDLE,
  ],
}));
const STONES = [
  { name: "Glass copy", index: 1.52 },
  { name: "Diamond", index: 2.42 },
];
const stone = (value: number) => STONES[value > 0.5 ? 1 : 0];
/** Light that enters the table at x, `tilt` degrees from the vertical. */
function follow(x: number, tilt: number, index: number) {
  const way = direction(-90 + tilt);
  const top: P = [x, MIDDLE + CROWN];
  const start = along(top, way, -1.25);
  const path = throughBlock(start, way, WALLS, index, { reach: 1.5, most: 7 });
  const bounces = path.hits.filter(({ total }) => total).length;
  return { ...path, bounces, up: path.way[1] > 0.1 && !path.trapped };
}

const lab: Lab = {
  title: "The Sparkling Diamond",
  badge: "i_c = 24.4°",
  night: true,
  view: { position: [0.8, 3.7, 8.7], target: [0, 2.15, 0] },
  controls: [
    {
      id: "m",
      label: "Stone",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => `${stone(value).name}, μ = ${stone(value).index}`,
    },
    {
      id: "a",
      label: "Tilt of the light",
      unit: "°",
      min: -20,
      max: 20,
      step: 1,
      initial: 0,
      modes: ["path"],
    },
  ],
  readouts: (v, mode) => {
    const { index } = stone(v.m);
    const one = follow(-0.62, mode === "path" ? v.a : 0, index);
    return [
      ["Critical angle", `${num(deg(Math.asin(1 / index)), 1)}°`],
      ["Total internal reflections", `${one.bounces}`],
      [
        "The light leaves",
        one.up ? "at the top, to your eye" : "through the bottom",
      ],
    ];
  },
  modes: [
    {
      id: "path",
      label: "Follow one ray",
      steps: [
        {
          title: "Into the stone",
          text: "This is a slice through a cut diamond. A ray falls on the flat top, the table, and enters the stone.",
          set: { m: 1, a: 0 },
        },
        {
          title: "Trapped twice",
          text: "The ray meets the lower face at about 40°. The critical angle of diamond is only 24.4°, so it is totally reflected. The same happens at the opposite face.",
          equation: "40° > 24.4° → total internal reflection",
          set: { m: 1, a: 0 },
        },
        {
          title: "Back to your eye",
          text: "The light returns through the top. Almost nothing is lost, so the diamond looks very bright. The faces are cut at exactly the angles which make this happen.",
          set: { m: 1, a: 6 },
        },
        {
          title: "The same shape in glass",
          text: "The critical angle of glass is about 41°. Here the light meets the lower face at a smaller angle, passes through and is lost. A glass copy looks dull.",
          equation: "Large i_c → light escapes",
          set: { m: 0, a: -6 },
        },
      ],
      legend: [
        [RAY.sun, "Ray of light"],
        [RAY.cyan, "Total internal reflection"],
      ],
      takeaway:
        "Diamond has a very small critical angle. So light is totally reflected again and again before it comes out at the top.",
    },
    {
      id: "fire",
      label: "Sparkle",
      steps: [
        {
          title: "Many faces, many flashes",
          text: "Light from all sides enters the stone. The faces send it back in different directions. When the stone turns, you see flashes: the diamond sparkles.",
          set: { m: 1 },
        },
        {
          title: "Glass stays dull",
          text: "The same stone made of glass sends back only little light. Most of it escapes through the bottom.",
          set: { m: 0 },
        },
      ],
      legend: [
        [RAY.white, "Flashes of light"],
        [RAY.red, "Colours by dispersion"],
      ],
      takeaway:
        "The sparkle comes from the small critical angle and from the skill of the cutter.",
    },
  ],
  build(kit, mode) {
    if (mode === "fire") {
      const gem = kit.group([0, 2.3, 0]);
      const ring = (radius: number, y: number, count: number, turn = 0) =>
        Array.from({ length: count }, (_, i) => {
          const a = ((i + turn) / count) * Math.PI * 2;
          return new THREE.Vector3(
            Math.cos(a) * radius,
            y,
            Math.sin(a) * radius,
          );
        });
      const table = ring(TABLE, CROWN, 8);
      const waist = ring(WIDE, GIRDLE / 2, 8, 0.5);
      const low = ring(WIDE, -GIRDLE / 2, 8, 0.5);
      const tip = new THREE.Vector3(0, -DEEP, 0);
      const corners: THREE.Vector3[] = [];
      const top = new THREE.Vector3(0, CROWN, 0);
      for (let i = 0; i < 8; i++) {
        const n = (i + 1) % 8;
        corners.push(top, table[n], table[i]);
        corners.push(table[i], table[n], waist[i]);
        corners.push(waist[i], table[n], waist[n]);
        corners.push(waist[i], waist[n], low[i], low[i], waist[n], low[n]);
        corners.push(low[i], low[n], tip);
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(corners);
      geometry.computeVertexNormals();
      const body = crystal(kit, geometry, [0, 0, 0], {
        color: "#BFE3FF",
        opacity: 0.3,
        edge: "#F2FAFF",
        corner: 4,
        parent: gem,
      });
      const pedestal = kit.material("#2B3448");
      kit.cylinder(0.75, 0.3, pedestal, [0, 0.15, 0], undefined, 0.62);
      kit.cylinder(0.05, 0.6, kit.metal("#94A3B8"), [0, 0.5, 0]);
      const flashes = Array.from({ length: 22 }, (_, i) => {
        const upper = i % 3 !== 0;
        const a = i * 2.399;
        const r = upper ? TABLE + (WIDE - TABLE) * ((i % 5) / 5) : WIDE * 0.55;
        const y = upper
          ? CROWN - ((r - TABLE) / (WIDE - TABLE)) * CROWN
          : -DEEP * 0.42;
        const spot = kit.halo(
          i % 4 === 1 ? RAINBOW[i % 7] : "#DDF1FF",
          0.8,
          [Math.cos(a) * r, y, Math.sin(a) * r],
          gem,
        );
        spot.userData.lift = 0.6;
        return { spot, a, speed: 2.1 + (i % 5) * 0.7 };
      });
      const rays = RAINBOW.map((tone, i) => {
        const line = beam(kit, tone, {
          parts: 1,
          radius: 0.012,
          heads: false,
          halo: 0.16,
        });
        return { line, a: -48 + i * 16 };
      });
      // Every facet lights up for itself when it turns through the light.
      const facets: { paint: THREE.MeshBasicMaterial; a: number; k: number }[] =
        [];
      for (let i = 0; i < corners.length; i += 3) {
        const middle = corners[i]
          .clone()
          .add(corners[i + 1])
          .add(corners[i + 2])
          .divideScalar(3);
        const k = i / 3;
        const paint = new THREE.MeshBasicMaterial({
          color: k % 5 === 2 ? RAINBOW[k % 7] : k % 2 ? "#FFFFFF" : "#A9D8FF",
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const facet = kit.mesh(
          new THREE.BufferGeometry().setFromPoints(corners.slice(i, i + 3)),
          paint,
          [0, 0, 0],
          gem,
        );
        facet.userData.lift = 0.1;
        facets.push({ paint, a: Math.atan2(middle.z, middle.x), k });
      }
      const name = tag(kit, "Diamond");
      return ({ t, v }) => {
        facets.forEach(({ paint, a, k }) => {
          const swing = Math.sin(a * 3 - t * 1.35 + k * 1.7);
          paint.opacity =
            (0.08 + 0.72 * Math.max(0, swing) ** 3) * (0.2 + 0.8 * v.m);
        });
        gem.rotation.y = t * 0.45;
        const good = v.m;
        body.material.opacity = 0.2 + 0.1 * good;
        flashes.forEach(({ spot, a, speed }) => {
          const facing = Math.sin(a - t * 0.45 + 1.2);
          const pulse = Math.max(0, Math.sin(t * speed + a * 3)) ** 6;
          const size = pulse * (0.25 + 0.75 * Math.max(0, facing));
          spot.scale.setScalar(0.1 + size * (0.25 + 1.5 * good));
          spot.material.opacity = Math.min(1, size * (0.15 + 0.95 * good));
        });
        rays.forEach(({ line, a }, i) => {
          const swing = a + 9 * Math.sin(t * 0.9 + i);
          const d = direction(90 + swing);
          const from: P = [d[0] * 0.8, 2.3 + CROWN];
          const flash = Math.max(0, Math.sin(t * 1.7 + i * 1.3));
          line([from, along(from, d, 1.15)], good > 0.5 && flash > 0.2, flash);
        });
        name([1.7, 0.5], true, stone(v.m).name);
      };
    }

    crystal(kit, bar(OUTLINE, 0.7), [0, MIDDLE, 0], {
      color: "#BFE3FF",
      opacity: 0.28,
      edge: "#F2FAFF",
    });
    const name = tag(kit, "");
    kit.label("Table", [0, MIDDLE + CROWN + 0.22, 0.35]);
    const rays = [-0.62, 0.3].map((x, i) => ({
      x,
      line: beam(kit, i ? RAY.orange : RAY.sun, { parts: 8, radius: 0.026 }),
      run: sparks(kit, i ? RAY.orange : RAY.sun, 3, 0.28),
    }));
    const rings = [0, 1, 2].map(() => kit.halo(RAY.cyan, 0.7));
    for (const ring of rings) ring.userData.lift = 0.5;
    const angles = [0, 1].map(() => tag(kit, "", RAY.cyan));
    const result = tag(kit, "");
    let clock = 0;
    let before = -1;
    return ({ t, dt, v, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      const { index, name: called } = stone(v.m);
      name([-2.45, MIDDLE + 0.25], true, called);
      const goal = step === 0 ? 0.33 : 1;
      const from = step === 0 ? 0 : step === 1 ? 0.33 : 0;
      const share = from + (goal - from) * smooth(clock, 0, 1.8);
      rays.forEach(({ x, line, run }, i) => {
        const shown = i === 0 || step >= 2;
        const path = follow(x, v.a, index);
        line(path.points, shown, share);
        run(path.points, t * 0.2, shown, share);
        if (i) return;
        const inner = path.hits.filter(({ total }) => total);
        rings.forEach((ring, k) => {
          const hit = inner[k];
          ring.visible = Boolean(hit) && step > 0;
          if (hit) ring.position.set(hit.at[0], hit.at[1], 0.1);
          ring.scale.setScalar(0.55 + 0.12 * Math.sin(t * 6 + k));
        });
        angles.forEach((label, k) => {
          const hit = inner[k];
          label(
            hit
              ? [hit.at[0] + (hit.at[0] < 0 ? -0.75 : 0.75), hit.at[1] - 0.2]
              : [0, 0],
            Boolean(hit) && step > 0,
            hit ? `i = ${num(hit.angle, 0)}°` : "",
          );
        });
        result(
          [0, path.up ? 4.25 : 0.35],
          step >= 2 && share > 0.95,
          path.up ? "Light comes back" : "Light is lost",
        );
      });
    };
  },
};

export default function DiamondSparkle() {
  return <Stage lab={lab} />;
}
