"use client";

import React from "react";
import * as THREE from "three";
import { clamp, noise, num, Stage, type Kit, type Lab } from "../../shared/lab";
import {
  along,
  angle,
  axis,
  beam,
  crystal,
  dashes,
  deg,
  direction,
  eye,
  lensShape,
  rad,
  RAY,
  sparks,
  tag,
  towards,
  type P,
} from "../../shared/optics";

/** One unit of the scene is 32 cm. */
const UNIT = 32;
const D = 25;
const Y = 2;
const FRONT = -2.35;
const HALF = 0.82;
const TILT = 2.6;

const CRATERS: [number, number, number][] = [
  [-0.35, 0.3, 0.2],
  [0.2, -0.38, 0.24],
  [0.42, 0.26, 0.14],
  [-0.3, -0.32, 0.12],
  [0.02, 0.1, 0.1],
  [-0.62, -0.02, 0.1],
];
/** Moon of radius 1 as a flat picture, with its marks. */
function moonPicture(kit: Kit, parent: THREE.Object3D) {
  const group = kit.group([0, 0, 0.02], parent);
  const disc = (
    radius: number,
    color: string,
    x: number,
    y: number,
    lift: number,
  ) => {
    const part = kit.mesh(
      new THREE.CircleGeometry(radius, 36),
      new THREE.MeshBasicMaterial({ color }),
      [x, y, lift * 0.01],
      group,
    );
    part.userData.lift = lift * 0.05;
  };
  disc(1, "#E8EDF6", 0, 0, 1);
  CRATERS.forEach(([x, y, r], i) => {
    disc(r, "#A9B4C6", x, y, 2 + i * 0.1);
    disc(r * 0.72, "#C4CDDB", x + r * 0.12, y - r * 0.1, 3 + i * 0.1);
  });
  return group;
}

const lab: Lab = {
  title: "Astronomical Telescope",
  badge: "M = f_o/f_e",
  night: true,
  view: { position: [-0.5, 3.1, 9.5], target: [0, 2, 0] },
  controls: [
    {
      id: "o",
      label: "Focal length of the objective",
      unit: "cm",
      min: 50,
      max: 120,
      step: 5,
      initial: 100,
    },
    {
      id: "e",
      label: "Focal length of the eyepiece",
      unit: "cm",
      min: 8,
      max: 20,
      step: 1,
      initial: 10,
    },
  ],
  readouts: (v, mode) => {
    if (mode === "near") {
      const ue = (v.e * D) / (v.e + D);
      return [
        ["M = (f_o/f_e)(1 + f_e/D)", num((v.o / v.e) * (1 + v.e / D), 1)],
        ["u_e", `${num(ue, 1)} cm`],
        ["Length L = f_o + u_e", `${num(v.o + ue, 1)} cm`],
      ];
    }
    return [
      ["M = f_o/f_e", num(v.o / v.e, 1)],
      ["Length L = f_o + f_e", `${num(v.o + v.e, 0)} cm`],
      ["Final image", "inverted, at infinity"],
    ];
  },
  modes: [
    {
      id: "far",
      label: "Relaxed eye",
      steps: [
        {
          title: "Light from the moon",
          text: "The moon is so far away that the rays from one of its points arrive parallel. They make only a small angle α with the axis. To the bare eye the moon looks small.",
          set: { o: 100, e: 10 },
        },
        {
          title: "The objective",
          text: "The large objective collects much light and makes a small, real and inverted image of the moon at its focus.",
          equation: "Image at the distance f_o",
          set: { o: 100, e: 10 },
        },
        {
          title: "The eyepiece",
          text: "The first image lies also at the focus of the eyepiece. So the rays leave parallel again, but at the much larger angle β. The moon looks ten times as large.",
          equation: "M = β/α = f_o/f_e",
          set: { o: 100, e: 10 },
        },
        {
          title: "Change the eyepiece",
          text: "An eyepiece with twice the focal length gives only half the magnifying power, and the telescope becomes a little longer.",
          equation: "L = f_o + f_e",
          set: { o: 100, e: 20 },
        },
        {
          title: "A short telescope",
          text: "A shorter objective gives a short telescope, but it magnifies less. For a large power f_o must be large and f_e small.",
          set: { o: 60, e: 10 },
        },
      ],
      legend: [
        [RAY.sun, "Rays from one point of the moon"],
        [RAY.image, "Direction in which the eye sees it"],
        [RAY.red, "Angle α"],
        [RAY.green, "Angle β"],
      ],
      takeaway:
        "A telescope does not bring the moon nearer. It makes the angle larger under which we see it.",
    },
    {
      id: "near",
      label: "Image at D",
      steps: [
        {
          title: "Push the eyepiece in",
          text: "Move the eyepiece a little towards the objective. The first image now lies inside its focus, and the final virtual image appears 25 cm from the eye.",
          equation: "M = (f_o/f_e)(1 + f_e/D)",
          set: { o: 100, e: 10 },
        },
        {
          title: "A little more power",
          text: "The magnifying power is larger than for the relaxed eye, here 14 instead of 10. The telescope is shorter, but the eye becomes tired sooner.",
          equation: "L = f_o + u_e",
          set: { o: 100, e: 10 },
        },
      ],
      legend: [
        [RAY.sun, "Rays from one point of the moon"],
        [RAY.image, "Extended rays to the final image"],
      ],
      takeaway:
        "Astronomers prefer the relaxed eye, because they look for a long time.",
    },
  ],
  build(kit, mode) {
    const near = mode === "near";
    for (let i = 0; i < 40; i++) {
      const star = kit.halo("#CFE0FF", 0.06 + 0.12 * noise(i, 2), [
        -5 + 10 * noise(i),
        1.4 + 3.4 * noise(i, 1),
        -2.4,
      ]);
      star.userData.lift = -6;
    }
    axis(kit, -4.4, 4.2, Y);
    crystal(kit, lensShape(0.2, -0.2, HALF), [FRONT, Y, 0], { opacity: 0.42 });
    const eyepiece = crystal(kit, lensShape(0.9, -0.9, 0.42), [1, Y, 0], {
      opacity: 0.45,
    });
    const steel = kit.material("#9DB2D6", { opacity: 0.16 });
    const tube = kit.cylinder(0.88, 1, steel, [0, Y, 0]);
    const draw = kit.cylinder(0.5, 1, steel, [0, Y, 0]);
    for (const part of [tube, draw]) {
      part.rotation.z = Math.PI / 2;
      part.renderOrder = 5;
    }
    const metal = kit.metal("#64748B");
    for (const [x, z] of [
      [-0.65, 0.35],
      [0.65, 0.35],
      [0, -0.65],
    ]) {
      const from = new THREE.Vector3(-0.6, Y - 0.9, 0);
      const to = new THREE.Vector3(-0.6 + x, 0, z);
      const leg = kit.cylinder(0.045, from.distanceTo(to), metal, [0, 0, 0]);
      leg.position.copy(from).add(to).divideScalar(2);
      leg.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        from.clone().sub(to).normalize(),
      );
    }
    kit.label("Objective", [FRONT, Y + 1.12, 0]);
    const eyeName = tag(kit, "Eyepiece");
    const watcher = eye(kit, [3, Y, 0], 0.34);
    const view = kit.group([3.05, 3.7, -0.4]);
    kit.mesh(
      new THREE.CircleGeometry(0.88, 48),
      new THREE.MeshBasicMaterial({ color: "#070D1C" }),
      [0, 0, 0],
      view,
    ).userData.lift = -1;
    kit.mesh(
      new THREE.TorusGeometry(0.9, 0.045, 8, 60),
      kit.metal("#D9A441"),
      [0, 0, 0],
      view,
    );
    const picture = moonPicture(kit, view);
    const size = kit.label("", [0, -1.1, 0], { parent: view });
    const moon = kit.group([-4.1, 3.75, -1]);
    kit.mesh(
      new THREE.SphereGeometry(0.4, 26, 18),
      kit.material("#DDE3EC", { roughness: 0.9 }),
      [0, 0, 0],
      moon,
    );
    CRATERS.slice(0, 4).forEach(([x, y, r]) => {
      const pit = kit.mesh(
        new THREE.SphereGeometry(r * 0.32, 12, 10),
        kit.material("#AEB8C8"),
        [x * 0.4, y * 0.4, 0.33],
        moon,
      );
      pit.scale.z = 0.4;
    });
    kit.halo("#DCE8FF", 1.5, [0, 0, -0.3], moon).userData.lift = -1;
    kit.label("Moon, very far away", [0.35, -0.62, 0], { parent: moon });
    const heights = [0.62, 0, -0.62];
    const rays = heights.map(() => ({
      line: beam(kit, RAY.sun, { parts: 3, radius: 0.017 }),
      run: sparks(kit, RAY.sun, 3, 0.22),
      back: dashes(kit, RAY.image, { count: 44 }),
    }));
    const first = kit.halo("#FFF1B0", 0.42);
    first.userData.lift = 0.5;
    const firstName = tag(kit, "First image");
    const finalImage = kit.group();
    const ghost = moonPicture(kit, finalImage);
    ghost.visible = near;
    const finalName = tag(kit, "Final image", RAY.image);
    const small = angle(kit, RAY.red, 0.022);
    const large = angle(kit, RAY.green, 0.022);
    const alpha = tag(kit, "α", RAY.red);
    const beta = tag(kit, "β", RAY.green);
    const fo = tag(kit, "f_o".replace("_o", "ₒ"));
    return ({ t, v, step }) => {
      const long = v.o / UNIT;
      const short = v.e / UNIT;
      const ue = near ? (v.e * D) / (v.e + D) / UNIT : short;
      const middle = FRONT + long;
      const second = middle + ue;
      // Light comes down from the moon, so its image lies below the axis.
      const way = direction(-TILT);
      const spot: P = [middle, Y - long * Math.tan(rad(TILT))];
      eyepiece.group.position.x = second;
      eyeName([second, Y + 0.78]);
      tube.position.x = (FRONT + middle - 0.35) / 2;
      tube.scale.y = Math.max(0.2, middle - 0.35 - FRONT + 0.16);
      draw.position.x = (middle - 0.5 + second + 0.05) / 2;
      draw.scale.y = Math.max(0.2, second - middle + 0.55);
      const power = near ? (v.o / v.e) * (1 + v.e / D) : v.o / v.e;
      const image: P = [second - D / UNIT, Y - (Y - spot[1]) * (1 + D / v.e)];
      const stage = near ? 2 : step;
      // All rays cross where the eye should be.
      const pupil = 1 / (1 / short - 1 / (long + ue));
      const eyeAt = second + Math.max(0.3, pupil);
      watcher.position.x = eyeAt + 0.32;
      let exit: P = [1, 0];
      heights.forEach((height, i) => {
        const hit: P = [FRONT, Y + height];
        const start = along(hit, way, -1.9);
        const course = towards(hit, spot);
        const lens = along(hit, course, (second - hit[0]) / course[0]);
        exit = near ? towards(image, lens) : towards(spot, [second, Y]);
        const end = along(lens, exit, (eyeAt - second) / exit[0]);
        const path: P[] =
          stage === 0
            ? [start, hit]
            : stage === 1
              ? [start, hit, along(spot, course, 0.12)]
              : [start, hit, lens, end];
        rays[i].line(path);
        rays[i].run(path, t * 0.25 + i * 0.11);
        rays[i].back(lens, near ? image : along(lens, exit, -2.1), stage > 1);
      });
      first.visible = stage > 0;
      first.position.set(spot[0], spot[1], 0.05);
      firstName([spot[0] - 0.55, spot[1] - 0.42], stage === 1);
      const centre: P = [FRONT, Y];
      small(centre, 1.25, 180 - TILT, 180, stage === 0);
      alpha([FRONT - 1.45, Y - 0.22], stage === 0);
      const steep = deg(Math.atan2(exit[1], exit[0]));
      large([second, Y], 1.1, 180, 180 + steep, !near && stage > 1);
      beta(
        along([second, Y], direction(180 + steep / 2), 1.32),
        !near && stage > 1,
      );
      fo(
        [(FRONT + middle) / 2, Y - 1.2],
        stage === 1,
        `f_o = ${num(v.o, 0)} cm`.replace("_o", "ₒ"),
      );
      finalImage.position.set(image[0], (image[1] + Y) / 2, 0.02);
      finalImage.scale.setScalar(Math.max(0.05, (Y - image[1]) / 2));
      finalName([image[0] - 0.2, image[1] - 0.28], near);
      const shown = stage > 1 ? power : 1;
      picture.scale.setScalar(clamp(0.058 * shown, 0.05, 0.84));
      picture.rotation.z = stage > 1 ? Math.PI : 0;
      size(stage > 1 ? `${num(power, 1)} × larger` : "bare eye");
    };
  },
};

export default function Telescope() {
  return <Stage lab={lab} />;
}
