"use client";

import React from "react";
import * as THREE from "three";
import { clamp, num, Stage, type Kit, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  axis,
  beam,
  crystal,
  dashes,
  deg,
  eye,
  lensShape,
  RAY,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 6.4 cm. */
const UNIT = 6.4;
const D = 25;
const FO = 3;
const Y = 2.15;

/** Little beetle of height 1 that stands on the origin. */
function beetle(kit: Kit, ghost: boolean, parent?: THREE.Object3D) {
  const group = kit.group([0, 0, 0], parent);
  const opacity = ghost ? 0.62 : 1;
  const red = kit.material(ghost ? "#FF8F9A" : "#EF4444", { opacity });
  const dark = kit.material(ghost ? "#4A5D85" : "#1E293B", { opacity });
  const body = kit.mesh(
    new THREE.SphereGeometry(0.34, 22, 16),
    red,
    [0, 0.42, 0],
    group,
  );
  body.scale.set(0.82, 1.08, 0.6);
  kit.mesh(new THREE.SphereGeometry(0.17, 18, 12), dark, [0, 0.86, 0], group);
  const spots = [
    [-0.12, 0.55],
    [0.13, 0.5],
    [-0.1, 0.28],
    [0.11, 0.24],
  ].map(([x, y]) =>
    kit.mesh(new THREE.SphereGeometry(0.06, 12, 10), dark, [x, y, 0.18], group),
  );
  for (const spot of spots) spot.userData.lift = 0.05;
  for (const side of [-1, 1])
    for (const y of [0.24, 0.42, 0.6]) {
      const leg = kit.cylinder(0.022, 0.26, dark, [side * 0.34, y, 0], group);
      leg.rotation.z = side * (1.2 + (y - 0.4));
    }
  return {
    group,
    set(x: number, height: number, visible = true, y = Y) {
      const size = Math.max(0.02, Math.abs(height));
      group.visible = visible && Math.abs(height) > 0.01;
      group.position.set(x, y, 0);
      group.scale.set(size, height || 0.01, size);
    },
  };
}

/** Round window that shows how large the object looks. */
function window(kit: Kit, at: P) {
  const group = kit.group([at[0], at[1], -0.4]);
  const glass = kit.mesh(
    new THREE.CircleGeometry(0.88, 48),
    new THREE.MeshBasicMaterial({ color: "#0B1428" }),
    [0, 0, 0],
    group,
  );
  glass.userData.lift = -1;
  kit.mesh(
    new THREE.TorusGeometry(0.9, 0.045, 8, 60),
    kit.metal("#D9A441"),
    [0, 0, 0],
    group,
  );
  const seen = beetle(kit, false, group);
  const write = kit.label("", [0, -1.12, 0], { parent: group });
  return (size: number, flip: boolean, text: string) => {
    const height = clamp(size, 0.04, 1.45) * (flip ? -1 : 1);
    seen.set(0, height, true, -height / 2);
    write(text);
  };
}

const compound = (u: number, fe: number, near: boolean) => {
  const v = (FO * u) / (u - FO);
  const ue = near ? (fe * D) / (fe + D) : fe;
  const power = (v / u) * (near ? 1 + D / fe : D / fe);
  return { v, ue, power, length: v + ue };
};

const lab: Lab = {
  title: "Simple and Compound Microscope",
  badge: "M = 1 + D/f",
  night: true,
  view: { position: [0, 2.9, 9.4], target: [0, 2.05, 0] },
  controls: [
    {
      id: "f",
      label: "Focal length of the magnifier",
      unit: "cm",
      min: 5,
      max: 12.5,
      step: 0.5,
      initial: 8,
      modes: ["simple"],
      display: (value) => num(value, 1),
    },
    {
      id: "u",
      label: "Object distance from the objective",
      unit: "cm",
      min: 3.8,
      max: 5,
      step: 0.1,
      initial: 4,
      modes: ["compound"],
      display: (value) => num(value, 1),
    },
    {
      id: "e",
      label: "Focal length of the eyepiece",
      unit: "cm",
      min: 5,
      max: 10,
      step: 0.5,
      initial: 6,
      modes: ["compound"],
      display: (value) => num(value, 1),
    },
    {
      id: "n",
      label: "Final image",
      min: 0,
      max: 1,
      step: 1,
      initial: 1,
      display: (value) => (value > 0.5 ? "at D = 25 cm" : "at infinity"),
    },
  ],
  readouts: (v, mode) => {
    const near = v.n > 0.5;
    if (mode === "simple")
      return [
        ["Least distance of distinct vision D", "25 cm"],
        [near ? "M = 1 + D/f" : "M = D/f", num((near ? 1 : 0) + D / v.f, 1)],
        [
          "Image",
          near ? "virtual, erect, at 25 cm" : "virtual, erect, at infinity",
        ],
      ];
    const { v: far, power, length } = compound(v.u, v.e, near);
    return [
      ["Objective: v_o / u_o", num(far / v.u, 1)],
      [
        near ? "Eyepiece: 1 + D/f_e" : "Eyepiece: D/f_e",
        num((near ? 1 : 0) + D / v.e, 1),
      ],
      ["Magnifying power M", num(power, 1)],
      ["Distance between the lenses", `${num(length, 1)} cm`],
    ];
  },
  modes: [
    {
      id: "simple",
      label: "Magnifying glass",
      steps: [
        {
          title: "With the bare eye",
          text: "The nearest place where we can see clearly is 25 cm away. There the beetle fills only a small angle α of our view. If it comes nearer, it becomes blurred.",
          equation: "D = 25 cm",
          set: { f: 8, n: 1 },
        },
        {
          title: "Take a convex lens",
          text: "Hold the lens near the eye and bring the beetle inside its focus. The lens makes a large erect virtual image at 25 cm. The angle β is now much larger.",
          equation: "M = 1 + D/f",
          set: { f: 8, n: 1 },
        },
        {
          title: "A stronger lens",
          text: "With a shorter focal length the beetle can come nearer, and the image is larger.",
          equation: "f = 5 cm  →  M = 6",
          set: { f: 5, n: 1 },
        },
        {
          title: "Relaxed eye",
          text: "Put the beetle exactly at the focus. The rays leave parallel and the image is at infinity. The eye can relax. The magnifying power is smaller by one.",
          equation: "M = D/f",
          set: { f: 8, n: 0 },
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.image, "Extended rays to the image"],
        [RAY.red, "Object"],
      ],
      takeaway:
        "A magnifying glass lets the object come nearer to the eye than 25 cm. So it is seen under a larger angle.",
    },
    {
      id: "compound",
      label: "Compound microscope",
      steps: [
        {
          title: "The objective",
          text: "The beetle stands just outside the focus of the objective. This small lens makes a real, inverted and enlarged image inside the tube.",
          equation: "m_o = v_o / u_o",
          set: { u: 4, e: 6, n: 1 },
        },
        {
          title: "The eyepiece",
          text: "The eyepiece works as a magnifying glass for this first image. The eye sees a very large virtual image at 25 cm. It is upside down.",
          equation: "M = (v_o/u_o)(1 + D/f_e)",
          set: { u: 4, e: 6, n: 1 },
        },
        {
          title: "More power",
          text: "Move the beetle nearer to the focus of the objective. The first image becomes larger and moves away, so the tube must be longer.",
          set: { u: 3.8, e: 6, n: 1 },
        },
        {
          title: "Relaxed eye",
          text: "Now the first image lies at the focus of the eyepiece. The final image is at infinity.",
          equation: "M = (v_o/u_o)(D/f_e)",
          set: { u: 4, e: 6, n: 0 },
        },
      ],
      legend: [
        [RAY.sun, "Ray parallel to the axis first"],
        [RAY.green, "Ray through the centre of the objective"],
        [RAY.image, "Extended rays to the image"],
      ],
      takeaway:
        "Two magnifications are multiplied. For a large power both focal lengths must be small. The lenses here are weaker than in a real microscope.",
    },
  ],
  build(kit, mode) {
    axis(kit, -4.3, 4.3, Y);
    const looks = window(kit, [3.45, 3.6]);
    kit.label("What the eye sees", [3.45, 4.67, 0]);
    const object = beetle(kit, false);
    const final = beetle(kit, true);
    const objectName = tag(kit, "Object");
    const finalName = tag(kit, "Image", RAY.image);

    if (mode === "simple") {
      const at = 1.35;
      const eyeAt = 2.1;
      const lens = crystal(kit, lensShape(0.4, -0.4, 0.95), [at, Y, 0], {
        opacity: 0.36,
      });
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.97, 0.05, 8, 48),
        kit.metal("#D9A441"),
        [at, Y, 0],
      );
      ring.rotation.y = Math.PI / 2;
      const handle = kit.cylinder(0.075, 1.05, kit.material("#7A4A2A"), [
        at,
        Y - 1.5,
        0,
      ]);
      eye(kit, [eyeAt + 0.42, Y, 0], 0.4);
      const tall = 0.32;
      const rays = [RAY.sun, RAY.sun].map((tone) => ({
        line: beam(kit, tone, { parts: 2 }),
        run: sparks(kit, tone, 2, 0.24),
        back: dashes(kit, RAY.image),
      }));
      const wedge = angle(kit, RAY.red, 0.024);
      const wedgeName = tag(kit, "", RAY.red);
      let built = -1;
      return ({ t, v, step }) => {
        const bare = step === 0;
        const near = v.n > 0.5;
        const key = Math.round(v.f * 10);
        if (key !== built) {
          built = key;
          lens.reshape(lensShape(3 / v.f, -3 / v.f, 0.95));
        }
        lens.group.visible = ring.visible = handle.visible = !bare;
        const u = near ? (v.f * D) / (v.f + D) : v.f;
        const power = (near ? 1 : 0) + D / v.f;
        const place = bare ? eyeAt - D / UNIT : at - u / UNIT;
        object.set(place, tall);
        objectName([place, Y - 0.3]);
        const image: P = [at - D / UNIT, Y + tall * (1 + D / v.f)];
        final.set(image[0], image[1] - Y, !bare && near);
        finalName([image[0] - 0.1, image[1] + 0.25], !bare && near);
        const top: P = [place, Y + tall];
        const pupil = [0.05, -0.05];
        rays.forEach(({ line, run, back }, i) => {
          const goal: P = [eyeAt + 0.1, Y + pupil[i]];
          if (bare) {
            line([top, goal]);
            run([top, goal], t * 0.35 + i * 0.2);
            back(top, goal, false);
            return;
          }
          // Behind the lens the ray comes straight from the final image.
          const way = near ? towards(image, goal) : towards(top, [at, Y]);
          const hit = along(goal, way, (at - goal[0]) / way[0]);
          const path: P[] = [top, hit, goal];
          line(path);
          run(path, t * 0.35 + i * 0.2);
          back(hit, near ? image : along(hit, way, -3.6), true);
        });
        const look = bare
          ? towards([eyeAt, Y], top)
          : near
            ? towards([eyeAt, Y], image)
            : towards([at, Y], top);
        const size = 180 - deg(Math.atan2(look[1], look[0]));
        wedge([eyeAt, Y], bare ? 1.5 : 1, 180 - size, 180);
        wedgeName(
          [eyeAt - (bare ? 1.75 : 0.42), Y - (bare ? 0.28 : 0.62)],
          true,
          bare ? "α" : "β",
        );
        const eyeSize = bare ? 1 : power;
        looks(
          0.2 * eyeSize,
          false,
          bare ? "bare eye" : `${num(power, 1)} × larger`,
        );
      };
    }

    const objectiveAt = -1.3;
    const tall = 0.1;
    crystal(kit, lensShape(1.15, -1.15, 0.42), [objectiveAt, Y, 0], {
      opacity: 0.45,
    });
    const eyepiece = crystal(kit, lensShape(0.5, -0.5, 0.72), [1.7, Y, 0], {
      opacity: 0.4,
    });
    const tube = kit.cylinder(
      0.78,
      1,
      kit.material("#8FA6CC", { opacity: 0.14 }),
      [0.4, Y, 0],
    );
    tube.rotation.z = Math.PI / 2;
    tube.renderOrder = 5;
    kit.label("Objective", [objectiveAt, Y + 0.98, 0]);
    const eyepieceName = tag(kit, "Eyepiece");
    const first = beetle(kit, true);
    const firstName = tag(kit, "First image");
    const watcher = eye(kit, [2.6, Y, 0], 0.34);
    const paths = [RAY.sun, RAY.green].map((tone) => ({
      line: beam(kit, tone, { parts: 3, radius: 0.016 }),
      run: sparks(kit, tone, 3, 0.2),
      back: dashes(kit, RAY.image, { count: 44 }),
    }));
    return ({ t, v, step }) => {
      const near = v.n > 0.5;
      const { v: far, ue, power } = compound(v.u, v.e, near);
      const middle = objectiveAt + far / UNIT;
      const second = middle + ue / UNIT;
      const place = objectiveAt - v.u / UNIT;
      const low = Y - (tall * far) / v.u;
      object.set(place, tall * 1.6, true, Y - 0.0);
      objectName([place - 0.15, Y + 0.42]);
      first.set(middle, low - Y);
      firstName([middle, low - 0.26], step < 2);
      eyepiece.group.position.x = second;
      eyepieceName([second, Y + 1.02]);
      tube.position.x = (objectiveAt + second) / 2;
      tube.scale.y = second - objectiveAt + 0.2;
      watcher.position.x = second + 0.95;
      const tip: P = [middle, low];
      const image: P = [second - D / UNIT, Y - (Y - low) * (1 + D / v.e)];
      const both = step > 0;
      const shown = both && near;
      final.set(image[0], image[1] - Y, shown);
      finalName([image[0], image[1] - 0.24], shown);
      const top: P = [place, Y + tall];
      [Y + tall, Y].forEach((height, i) => {
        const hit: P = [objectiveAt, height];
        const course = towards(hit, tip);
        const lens = along(hit, course, (second - hit[0]) / course[0]);
        // Behind the eyepiece all rays seem to come from the final image.
        const way = near ? towards(image, lens) : towards(tip, [second, Y]);
        const end = along(lens, way, 0.72 / way[0]);
        const path: P[] = both ? [top, hit, lens, end] : [top, hit, tip];
        paths[i].line(path);
        paths[i].run(path, t * 0.28 + i * 0.12);
        paths[i].back(lens, near ? image : along(lens, way, -3.4), both);
      });
      looks(
        both ? 0.075 * power : (0.075 * far) / v.u,
        true,
        both ? `${num(power, 0)} × larger` : "objective only",
      );
    };
  },
};

export default function Microscopes() {
  return <Stage lab={lab} />;
}
