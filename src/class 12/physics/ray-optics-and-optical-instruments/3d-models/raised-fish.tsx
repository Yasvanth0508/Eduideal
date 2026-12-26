"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, type Kit, type Lab } from "../../shared/lab";
import {
  along,
  beam,
  bend,
  crystal,
  dashes,
  eye,
  RAY,
  span,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";

const LIQUIDS = [
  { name: "Air", index: 1, tone: "#9DB4DA", say: "1.00" },
  { name: "Water", index: 4 / 3, tone: "#3E9BE8", say: "1.33" },
  { name: "Glycerine", index: 1.47, tone: "#B9A6F5", say: "1.47" },
];
const liquid = (value: number) => LIQUIDS[Math.min(2, Math.round(value))];

function fish(kit: Kit, ghost: boolean) {
  const group = kit.group();
  const opacity = ghost ? 0.5 : 1;
  const skin = kit.material(ghost ? RAY.image : "#FF8A3D", { opacity });
  const body = kit.mesh(
    new THREE.SphereGeometry(0.2, 22, 16),
    skin,
    [0, 0, 0],
    group,
  );
  body.scale.set(1.7, 1, 0.62);
  const tail = kit.mesh(
    new THREE.ConeGeometry(0.17, 0.3, 12),
    skin,
    [0.42, 0, 0],
    group,
  );
  tail.rotation.z = Math.PI / 2;
  tail.scale.z = 0.4;
  const fin = kit.mesh(
    new THREE.ConeGeometry(0.1, 0.2, 10),
    skin,
    [0.02, 0.22, 0],
    group,
  );
  fin.scale.z = 0.3;
  if (!ghost)
    for (const x of [-0.08, 0.12])
      kit.box(
        [0.05, 0.3, 0.26],
        kit.material("#FFF4E6"),
        [x, 0, 0],
        group,
      ).userData.lift = 0.05;
  kit.mesh(
    new THREE.SphereGeometry(0.035, 10, 8),
    kit.material("#0F172A"),
    [-0.24, 0.05, 0.09],
    group,
  ).userData.lift = 0.1;
  return group;
}

const lab: Lab = {
  title: "The Raised Fish",
  badge: "μ = real depth/apparent depth",
  night: true,
  view: { position: [0.6, 3.7, 8.8], target: [0, 1.95, 0] },
  controls: [
    {
      id: "x",
      label: "Real depth of the fish",
      unit: "cm",
      min: 60,
      max: 220,
      step: 5,
      initial: 200,
      modes: ["fish"],
    },
    {
      id: "m",
      label: "Liquid in the tank",
      min: 0,
      max: 2,
      step: 1,
      initial: 1,
      modes: ["fish"],
      display: (value) => `${liquid(value).name}, μ = ${liquid(value).say}`,
    },
    {
      id: "w",
      label: "Water in the bowl",
      min: 0,
      max: 100,
      step: 5,
      initial: 0,
      modes: ["coin"],
      display: (value) => (value ? `${value}% full` : "empty"),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "coin")
      return [
        ["Path of the light", v.w > 0 ? "bent at the surface" : "straight"],
        ["Coin", v.w >= 60 ? "visible" : "hidden by the rim"],
      ];
    const { index } = liquid(v.m);
    return [
      ["Real depth x", `${num(v.x, 0)} cm`],
      ["Apparent depth y = x/μ", `${num(v.x / index, 0)} cm`],
      ["Normal shift d = x − y", `${num(v.x - v.x / index, 0)} cm`],
    ];
  },
  modes: [
    {
      id: "fish",
      label: "Real and apparent depth",
      steps: [
        {
          title: "Light leaves the water",
          text: "Rays from the fish bend away from the normal when they come out into the air. Then they enter the eye.",
          equation: "μ_w sin i = μ_a sin r",
          set: { x: 200, m: 1 },
        },
        {
          title: "The eye sees it higher",
          text: "The eye follows the rays straight back. They seem to come from a place above the real fish. So the water looks less deep than it is.",
          equation: "y = x/μ",
          set: { x: 200, m: 1 },
        },
        {
          title: "Normal shift",
          text: "The fish is really 200 cm deep, but it appears at 150 cm. It is raised by one quarter of the depth.",
          equation: "d = x(1 − 1/μ)",
          set: { x: 200, m: 1 },
        },
        {
          title: "Without water",
          text: "Empty the tank. There is no bending now, and the fish is seen where it really is.",
          equation: "μ = 1  →  d = 0",
          set: { x: 200, m: 0 },
        },
      ],
      legend: [
        ["#FF8A3D", "Real fish"],
        [RAY.image, "Image of the fish"],
        [RAY.sun, "Rays of light"],
      ],
      takeaway:
        "Things under water look nearer to the surface. Never trust your eyes about the depth of a pool.",
    },
    {
      id: "coin",
      label: "The magic coin",
      steps: [
        {
          title: "The coin is hidden",
          text: "A coin lies in an empty bowl. The eye looks just over the rim, but the straight line of sight passes above the coin and meets the bottom behind it.",
          set: { w: 0 },
        },
        {
          title: "Pour water",
          text: "Do not move the eye, only add water. The line of sight now bends down at the surface and moves towards the coin.",
          set: { w: 40 },
        },
        {
          title: "The coin appears",
          text: "With enough water the bent ray reaches the coin. It comes into view as if by magic. Try it at home with a cup.",
          equation: "Refraction shows the hidden coin",
          set: { w: 85 },
        },
      ],
      legend: [
        [RAY.sun, "Light from the coin"],
        [RAY.normal, "Line of sight of the eye"],
      ],
      takeaway:
        "Light from the coin bends at the surface of the water and gets over the rim.",
    },
  ],
  build(kit, mode) {
    if (mode === "coin") {
      const inner = 1.75;
      const tall = 1.7;
      const wall = kit.material("#C9605A", { side: THREE.DoubleSide });
      const shell = kit.mesh(
        new THREE.LatheGeometry(
          [
            [0.001, 0.06],
            [inner, 0.06],
            [inner, tall],
            [inner + 0.12, tall],
            [inner + 0.12, 0],
            [0.001, 0],
          ].map(([x, y]) => new THREE.Vector2(x, y)),
          26,
          Math.PI / 2,
          Math.PI,
        ),
        wall,
      );
      shell.userData.lift = -2;
      const water = kit.mesh(
        new THREE.PlaneGeometry(2 * inner - 0.04, 1),
        kit.material("#2F8FE8", { opacity: 0.52 }),
        [0, 0, 0.01],
      );
      water.userData.lift = 0.6;
      const top = kit.mesh(
        new THREE.CircleGeometry(inner - 0.02, 36, 0, Math.PI),
        kit.material("#9BD5FF", { opacity: 0.55, side: THREE.DoubleSide }),
      );
      top.rotation.x = -Math.PI / 2;
      top.userData.lift = -0.8;
      // The cut faces of the bowl, so the section is easy to read.
      const cut = new THREE.MeshBasicMaterial({ color: "#F2A59F" });
      for (const x of [inner + 0.06, -inner - 0.06])
        kit.box([0.12, tall, 0.03], cut, [x, tall / 2, 0]);
      kit.box([2 * inner, 0.06, 0.03], cut, [0, 0.03, 0]);
      const coinAt: P = [0.22, 0.1];
      const coin = kit.cylinder(0.24, 0.07, kit.metal("#F5C542"), [
        coinAt[0],
        0.1,
        -0.05,
      ]);
      coin.userData.lift = 0.4;
      const shine = kit.halo("#FFE28A", 0.9, [coinAt[0], 0.14, 0]);
      const viewer: P = [3.4, 3.2];
      const look = eye(kit, [viewer[0] + 0.22, viewer[1] + 0.14, 0], 0.32);
      kit.label("Eye", [viewer[0] + 0.2, viewer[1] + 0.72, 0]);
      kit.label("Rim", [inner + 0.45, tall - 0.18, 0]);
      const coinName = tag(kit, "Coin");
      const rim: P = [inner - 0.02, tall + 0.03];
      const way = towards(viewer, rim);
      look.rotation.z = Math.atan2(-way[1], -way[0]);
      const sight = dashes(kit, RAY.normal);
      const lower = dashes(kit, RAY.normal);
      const light = beam(kit, RAY.sun, { parts: 2, radius: 0.026 });
      const run = sparks(kit, RAY.sun, 3, 0.3);
      return ({ t, v }) => {
        const level = 0.07 + (v.w / 100) * 1.45;
        water.visible = top.visible = v.w > 1;
        water.scale.y = level - 0.06;
        water.position.y = (level + 0.06) / 2;
        top.position.y = level;
        const down = (rim[1] - level) / -way[1];
        const hit = along(rim, way, down);
        const inside = hit[0] > -inner && v.w > 1;
        const next = inside ? (bend(way, [0, 1], 1, 4 / 3) ?? way) : way;
        const from = inside ? hit : rim;
        const toFloor = (from[1] - 0.07) / -next[1];
        const toWall = (from[0] + inner) / -next[0];
        const end = along(from, next, Math.min(toFloor, toWall));
        // The coin is seen when the lowest line of sight falls in front of it.
        const seen = inside && end[0] >= coinAt[0];
        sight(viewer, inside ? hit : end, !seen);
        lower(hit, end, inside && !seen);
        let near = -inner;
        let far = inner;
        let middle: P = hit;
        for (let i = 0; i < 24; i++) {
          middle = [(near + far) / 2, level];
          const course = towards(viewer, middle);
          const under = bend(course, [0, 1], 1, 4 / 3) ?? course;
          const landing =
            middle[0] + (under[0] / -under[1]) * (level - coinAt[1]);
          if (landing < coinAt[0]) near = middle[0];
          else far = middle[0];
        }
        const path: P[] = [coinAt, middle, viewer];
        light(path, seen);
        run(path, t * 0.35, seen);
        shine.material.opacity = seen ? 0.9 : 0;
        coinName(
          [coinAt[0] - 0.1, 0.5],
          true,
          seen ? "Coin: seen!" : "Coin: hidden",
        );
      };
    }

    const surface = 2.75;
    const box = crystal(kit, new THREE.BoxGeometry(4.4, 1, 1.9), [0, 0, 0], {
      color: "#3E9BE8",
      opacity: 0.3,
    });
    const glassTank = crystal(
      kit,
      new THREE.BoxGeometry(4.6, 3, 2.1),
      [0, 1.55, 0],
      {
        opacity: 0.08,
        lift: -0.1,
      },
    );
    glassTank.group.position.y = 1.55;
    const skin = kit.mesh(
      new THREE.PlaneGeometry(4.4, 1.9),
      kit.material("#A9DBFF", { opacity: 0.4, side: THREE.DoubleSide }),
      [0, surface, 0],
    );
    skin.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 26; i++) {
      const stone = kit.ion(
        "",
        i % 3 ? "#6B7C99" : "#94A3B8",
        0.07 + (i % 4) * 0.02,
      );
      stone.position.set(
        -2 + ((i * 37) % 40) / 10,
        0.14,
        -0.7 + ((i * 23) % 14) / 10,
      );
    }
    const real = fish(kit, false);
    const image = fish(kit, true);
    const at = 0.35;
    const viewer: P = [-0.5, 3.85];
    const look = eye(kit, [viewer[0] - 0.12, viewer[1] + 0.2, 0], 0.26);
    kit.label("Eye", [viewer[0] - 0.75, viewer[1] + 0.12, 0]);
    const rays = [0, 1].map(() => ({
      line: beam(kit, RAY.sun, { parts: 2 }),
      extended: dashes(kit, RAY.image),
      run: sparks(kit, RAY.sun, 2, 0.24),
    }));
    const normal = dashes(kit, "#7F90AE", { radius: 0.009 });
    const long = span(kit, "#FF8A3D");
    const short = span(kit, RAY.image);
    const longName = tag(kit, "", "#FF8A3D");
    const shortName = tag(kit, "", RAY.image);
    const name = tag(kit, "Water");
    return ({ t, v, step }) => {
      const { index, tone, name: called } = liquid(v.m);
      const deep = v.x / 100;
      const y = surface - deep;
      const full = clamp(v.m);
      const level = 0.1 + (surface - 0.1) * full;
      box.group.visible = skin.visible = full > 0.04;
      box.group.scale.y = Math.max(0.01, level - 0.1);
      box.group.position.y = 0.1 + (level - 0.1) / 2;
      skin.position.y = level;
      box.material.color.set(tone);
      name([1.75, 0.45, 0.95], full > 0.5, called);
      real.position.set(at, y + 0.05 * Math.sin(t * 1.6), 0);
      const shown = full > 0.9 ? index : 1;
      const seenAt: P = [at, surface - deep / shown];
      const source: P = [at, y];
      rays.forEach(({ line, extended, run }, i) => {
        const goal: P = [viewer[0] + (i ? 0.09 : -0.09), viewer[1]];
        const course = towards(seenAt, goal);
        const hit = along(seenAt, course, (surface - seenAt[1]) / course[1]);
        const path: P[] = [source, hit, goal];
        line(path);
        run(path, t * 0.35 + i * 0.2);
        extended(hit, seenAt, step > 0 && shown > 1);
      });
      const course = towards(viewer, seenAt);
      look.rotation.z = Math.atan2(-course[1], -course[0]);
      const hitX =
        at +
        ((viewer[0] - at) * (surface - seenAt[1])) / (viewer[1] - seenAt[1]);
      normal([hitX, surface - 0.6], [hitX, surface + 0.6], full > 0.9);
      image.visible = step > 0 && shown > 1;
      image.position.set(at, seenAt[1] + 0.05 * Math.sin(t * 1.6), 0.02);
      const compare = step >= 2 && full > 0.9;
      long([1.35, surface], [1.35, y], compare || step === 3);
      longName(
        [1.35, (surface + y) / 2 - 0.35],
        compare || step === 3,
        `x = ${num(v.x, 0)} cm`,
      );
      short([-1.1, surface], [-1.1, seenAt[1]], compare);
      shortName(
        [-1.1, seenAt[1] - 0.22],
        compare,
        `y = ${num(v.x / shown, 0)} cm`,
      );
    };
  },
};

export default function RaisedFish() {
  return <Stage lab={lab} />;
}
