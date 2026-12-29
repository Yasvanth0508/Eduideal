"use client";

import React from "react";
import * as THREE from "three";
import { INK, num, Stage, vector, type Kit, type Lab } from "../../shared/lab";
import {
  along,
  beam,
  dashes,
  eye,
  RAY,
  span,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";

/** Toy that faces +x and lifts its right hand. The letter F stands on its back. */
function toy(kit: Kit, ghost: boolean) {
  const group = kit.group();
  const opacity = ghost ? 0.62 : 1;
  const paint = (color: string) => kit.material(color, { opacity });
  const blue = paint("#3B82F6");
  const skin = paint("#F5C9A0");
  const red = paint("#EF4444");
  const dark = paint("#1E293B");
  kit.box([0.34, 0.72, 0.62], blue, [0, 0.86, 0], group);
  for (const z of [0.17, -0.17])
    kit.box([0.2, 0.48, 0.2], dark, [0, 0.25, z], group);
  kit.mesh(new THREE.SphereGeometry(0.27, 24, 18), skin, [0, 1.52, 0], group);
  for (const z of [0.1, -0.1])
    kit.mesh(
      new THREE.SphereGeometry(0.045, 12, 10),
      dark,
      [0.24, 1.56, z],
      group,
    );
  // Facing +x with y up, the right hand is on the +z side.
  const raised = kit.cylinder(0.075, 0.66, red, [0, 1.42, 0.5], group);
  raised.rotation.x = 0.35;
  kit.mesh(new THREE.SphereGeometry(0.12, 16, 12), red, [0, 1.76, 0.62], group);
  const low = kit.cylinder(0.075, 0.6, blue, [0, 0.86, -0.42], group);
  low.rotation.x = 0.18;
  const letter = paint("#FFFFFF");
  for (const [w, h, z, y] of [
    [0.07, 0.44, -0.12, 0.88],
    [0.26, 0.07, -0.01, 1.07],
    [0.18, 0.07, -0.05, 0.9],
  ])
    kit.box([0.03, h, w], letter, [-0.185, y, z], group).userData.lift = 0.1;
  return group;
}

const lab: Lab = {
  title: "Your Twin in the Mirror",
  badge: "Image distance = object distance",
  night: true,
  view: { position: [-2.6, 3.4, 9], target: [0, 1.4, 0] },
  controls: [
    {
      id: "d",
      label: "Distance from the mirror",
      unit: "cm",
      min: 10,
      max: 32,
      step: 1,
      initial: 22,
      modes: ["twin", "rays"],
    },
  ],
  readouts: (v, mode) =>
    mode === "move"
      ? [
          ["Speed of the object", "+v"],
          ["Speed of the image", "−v"],
          ["They approach each other with", "2v"],
        ]
      : [
          ["Object to mirror", `${num(v.d, 0)} cm`],
          ["Mirror to image", `${num(v.d, 0)} cm`],
          ["Magnification", "1"],
        ],
  modes: [
    {
      id: "twin",
      label: "The image",
      steps: [
        {
          title: "A twin behind the glass",
          text: "The image stands as far behind the mirror as the toy stands in front of it.",
          equation: "Image distance = object distance",
          set: { d: 22 },
        },
        {
          title: "Same size at every distance",
          text: "Move the toy. The image moves too, but its size never changes. The magnification of a plane mirror is 1.",
          equation: "m = 1",
          set: { d: 12 },
        },
        {
          title: "Left and right change",
          text: "The toy lifts its right hand. The twin looks back at it and seems to lift its left hand. This is lateral inversion. The word AMBULANCE is printed reversed for this reason.",
          set: { d: 20 },
          view: { position: [-6.6, 3.6, 4.4], target: [0.2, 1.3, 0] },
        },
      ],
      legend: [
        ["#3B82F6", "Object"],
        ["#EF4444", "Lifted hand"],
        [RAY.image, "Mirror and image side"],
      ],
      takeaway:
        "The image in a plane mirror is virtual, erect, of the same size and laterally inverted.",
    },
    {
      id: "rays",
      label: "Why we see it",
      steps: [
        {
          title: "Rays bounce to the eye",
          text: "Light from the head falls on the mirror and is reflected with equal angles into the eye.",
          set: { d: 16 },
        },
        {
          title: "The eye looks straight back",
          text: "The eye knows nothing about the bounce. It extends the rays backwards. They meet behind the mirror, and there the image appears. No light is really there, so the image is virtual.",
          equation: "Virtual image",
          set: { d: 16 },
        },
      ],
      legend: [
        [RAY.sun, "Real rays"],
        [RAY.image, "Extended rays"],
      ],
      takeaway: "Reflected rays only appear to meet behind a plane mirror.",
    },
    {
      id: "move",
      label: "Walk to the mirror",
      steps: [
        {
          title: "Opposite directions",
          text: "The toy walks towards the mirror. The image walks towards it with the same speed, in the opposite direction.",
          equation: "Speed of image = −(speed of object)",
        },
      ],
      legend: [
        [INK.velocity, "Speed of the object"],
        [RAY.image, "Speed of the image"],
      ],
      takeaway:
        "When you walk to a mirror with 1 m/s, your image comes towards you with 2 m/s.",
    },
  ],
  build(kit, mode) {
    const glass = kit.material("#A9D3F7", {
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const pane = kit.box([0.05, 2.7, 2.7], glass, [0, 1.42, 0]);
    pane.renderOrder = 4;
    const frame = kit.metal("#C99A4B");
    for (const z of [1.4, -1.4])
      kit.box([0.12, 2.85, 0.1], frame, [0, 1.42, z]);
    for (const y of [2.82, 0.04]) kit.box([0.12, 0.1, 2.9], frame, [0, y, 0]);
    kit.label("Plane mirror", [0, 3.12, 0]);
    const object = toy(kit, false);
    const image = toy(kit, true);
    image.scale.x = -1;
    kit.shadow(0, 0, 0.1, 0.1);
    const near = span(kit, RAY.sun);
    const beyond = span(kit, RAY.image);
    const nearName = tag(kit, "", RAY.sun);
    const beyondName = tag(kit, "", RAY.image);
    const objectName = tag(kit, "Object");
    const imageName = tag(kit, "Image", RAY.image);
    const walk = vector(kit, INK.velocity, 0.05);
    const back = vector(kit, RAY.image, 0.05);
    const look = eye(kit, [-1.4, 3.05, 0.9], 0.24);
    look.visible = mode === "rays";
    const pairs = [0.09, -0.09].map(() => ({
      line: beam(kit, RAY.sun, { parts: 2 }),
      run: sparks(kit, RAY.sun, 2, 0.22),
      extended: dashes(kit, RAY.image),
    }));
    return ({ t, v, step }) => {
      let d = v.d / 10;
      let speed = 1;
      if (mode === "move") {
        const round = (t * 0.16) % 2;
        speed = round < 1 ? 1 : -1;
        d = 3 - 2.1 * (round < 1 ? round : 2 - round);
      }
      const step2 = mode === "move" ? 0.05 * Math.abs(Math.sin(t * 7)) : 0;
      object.position.set(-d, step2, 0);
      image.position.set(d, step2, 0);
      objectName([-d, 2.15, 0], mode !== "rays");
      imageName([d, 2.15, 0]);
      const y = 0.08;
      near([-d, y, 1.5], [-0.05, y, 1.5], mode === "twin");
      beyond([0.05, y, 1.5], [d, y, 1.5], mode === "twin");
      nearName([-d / 2, 0.42, 1.5], mode === "twin", `${num(d * 10, 0)} cm`);
      beyondName([d / 2, 0.42, 1.5], mode === "twin", `${num(d * 10, 0)} cm`);
      const long = 0.75 * speed;
      walk([-d, 2.5, 0], [-d + long, 2.5, 0], mode === "move");
      back([d, 2.5, 0], [d - long, 2.5, 0], mode === "move");
      if (mode !== "rays") return;
      // The picture lies in the upright plane through the toy and the eye.
      const eyeAt: P = [-3.4, 2.75];
      look.position.set(eyeAt[0] - 0.2, eyeAt[1] + 0.02, 0);
      const tip: P = [-d, 1.78];
      const ghost: P = [d, 1.78];
      const way = towards(eyeAt, ghost);
      look.rotation.z = Math.atan2(way[1], way[0]) + Math.PI;
      pairs.forEach(({ line, run, extended }, i) => {
        const goal: P = [eyeAt[0], eyeAt[1] + (i ? -0.1 : 0.1)];
        const course = towards(ghost, goal);
        const hit = along(ghost, course, -d / course[0]);
        line([tip, hit, goal]);
        run([tip, hit, goal], t * 0.35 + i * 0.2);
        extended(hit, ghost, step > 0);
      });
      image.visible = step > 0;
      imageName([d, 2.15, 0], step > 0);
    };
  },
};

export default function MirrorTwin() {
  return <Stage lab={lab} />;
}
