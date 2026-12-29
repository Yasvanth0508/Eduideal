"use client";

import React from "react";
import * as THREE from "three";
import { smooth, Stage, vector, type Lab } from "../../shared/lab";
import {
  along,
  axis,
  beam,
  bounce,
  dashes,
  dish,
  mark,
  RAY,
  span,
  sparks,
  tag,
  toCircle,
  towards,
  type P,
} from "../../shared/optics";

const R = 2.3;
const HALF = 1.25;
const Y = 2.3;
const HEIGHTS = [0.75, 0.45, 0.2, -0.2, -0.45, -0.75];

const lab: Lab = {
  title: "Mirrors Cut from a Sphere",
  badge: "R = 2f",
  night: true,
  view: { position: [-1.7, 3.3, 9.6], target: [0, 2.05, 0] },
  modes: [
    {
      id: "concave",
      label: "Concave mirror",
      steps: [
        {
          title: "A hollow sphere",
          text: "Imagine a hollow glass sphere with its centre C. Every spherical mirror is a small part of such a sphere.",
        },
        {
          title: "Cut out a part",
          text: "The light falls on the inner side, which faces the centre. This is a concave mirror. Its middle point is the pole P. The line through P and C is the principal axis.",
          equation: "PC = R, radius of curvature",
        },
        {
          title: "Parallel rays meet at F",
          text: "Rays parallel to the axis are reflected with ∠i = ∠r at each place, and all pass through one point: the focus F. So a concave mirror is a converging mirror.",
          equation: "PF = f, focal length",
        },
        {
          title: "F lies half-way",
          text: "Compare the two lengths. The focus lies in the middle between the pole and the centre of curvature.",
          equation: "R = 2f",
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.violet, "Centre of curvature C and R"],
        [RAY.green, "Focus F and f"],
      ],
      takeaway:
        "A concave mirror reflects on the side of its centre and brings parallel rays together at the focus.",
    },
    {
      id: "convex",
      label: "Convex mirror",
      steps: [
        {
          title: "The other side of the sphere",
          text: "Cut a part from the same sphere, but let the light fall on the outer side. The mirror bulges towards the light.",
        },
        {
          title: "Parallel rays spread out",
          text: "Each ray obeys ∠i = ∠r, but now the rays leave in different directions. So a convex mirror is a diverging mirror.",
        },
        {
          title: "A focus behind the mirror",
          text: "Extend the reflected rays backwards. They appear to come from one point behind the mirror. This is the focus of the convex mirror.",
          equation: "F is virtual",
        },
        {
          title: "Again half-way",
          text: "Here too the focus lies in the middle between P and C.",
          equation: "R = 2f",
        },
      ],
      legend: [
        [RAY.sun, "Rays of light"],
        [RAY.image, "Extended rays"],
        [RAY.green, "Focus F and f"],
      ],
      takeaway:
        "A convex mirror reflects on its outer side. Its focus lies behind the mirror.",
    },
    {
      id: "signs",
      label: "Sign convention",
      steps: [
        {
          title: "Start at the pole",
          text: "All distances are measured from the pole P. The light travels to the right.",
        },
        {
          title: "Along the light: positive",
          text: "Distances measured in the direction of the incident light are positive. Behind the mirror v is positive.",
          equation: "To the right: +",
        },
        {
          title: "Against the light: negative",
          text: "Distances measured opposite to the incident light are negative. So u is negative, and f and R of a concave mirror are negative.",
          equation: "To the left: −",
        },
        {
          title: "Up and down",
          text: "Heights above the principal axis are positive, heights below it are negative. An inverted image has a negative height.",
          equation: "Up: +   Down: −",
        },
      ],
      legend: [
        [RAY.green, "Positive"],
        [RAY.red, "Negative"],
        [RAY.sun, "Incident light"],
      ],
      takeaway:
        "Measure from the pole. Along the light and upwards is positive, against the light and downwards is negative.",
    },
  ],
  build(kit, mode) {
    const convex = mode === "convex";
    const pole = convex ? -0.35 : 1.95;
    const centre: P = [pole + (convex ? R : -R), Y];
    const focus: P = [(pole + centre[0]) / 2, Y];
    axis(kit, -4.2, 4.2, Y);
    dish(kit, convex ? R : -R, HALF, [pole, Y, 0]);
    const pName = mark(kit, "P");
    const cName = mark(kit, "C", RAY.violet);

    if (mode === "signs") {
      pName(pole, Y);
      cName(centre[0], Y);
      mark(kit, "F", RAY.green)(focus[0], Y);
      const light = beam(kit, RAY.sun, { parts: 1 });
      light([
        [-4, Y + 1.75],
        [-1.6, Y + 1.75],
      ]);
      const run = sparks(kit, RAY.sun, 2, 0.3);
      kit.label("Incident light", [-2.8, Y + 2.05, 0], { tone: RAY.sun });
      const arrows: [string, P, P, string][] = [
        [
          "+ along the light",
          [pole, Y - 0.62],
          [pole + 1.9, Y - 0.62],
          RAY.green,
        ],
        [
          "− against the light",
          [pole, Y - 0.95],
          [pole - 4.2, Y - 0.95],
          RAY.red,
        ],
        ["+ height", [-2.4, Y], [-2.4, Y + 1.15], RAY.green],
        ["− height", [-1.3, Y], [-1.3, Y - 1.35], RAY.red],
      ];
      const drawn = arrows.map(([text, from, to, tone], i) => {
        const flat = i < 2;
        return {
          from,
          to,
          order: i < 2 ? i + 1 : 3,
          arrow: vector(kit, tone, 0.05),
          name: tag(kit, text, tone),
          at: [
            flat ? (from[0] + to[0]) / 2 : from[0] + 0.62,
            flat ? to[1] - 0.3 : (from[1] + to[1] * 2) / 3,
          ] as P,
        };
      });
      return ({ t, step }) => {
        run(
          [
            [-4, Y + 1.75],
            [-1.6, Y + 1.75],
          ],
          t * 0.5,
        );
        drawn.forEach(({ from, to, order, arrow, name, at }) => {
          const shown = step === order;
          arrow([...from, 0.1], [...to, 0.1], shown);
          name(at, shown);
        });
      };
    }

    const ballMaterial = kit.material("#8CC8F8", { opacity: 0.17 });
    const ball = kit.mesh(new THREE.SphereGeometry(R, 40, 28), ballMaterial, [
      ...centre,
      0,
    ]);
    ball.renderOrder = 5;
    ball.userData.lift = -3;
    const rings = [0, 1].map((i) => {
      const ring = kit.mesh(
        new THREE.TorusGeometry(R, 0.012, 6, 90),
        new THREE.MeshBasicMaterial({
          color: "#6F9BD6",
          transparent: true,
          opacity: 0.8,
        }),
        [...centre, 0],
      );
      if (i) ring.rotation.x = Math.PI / 2;
      ring.userData.lift = -1;
      return ring.material as THREE.MeshBasicMaterial;
    });
    const fName = mark(kit, "F", RAY.green);
    const rays = HEIGHTS.map((height) => {
      const start: P = [-4.2, Y + height];
      const hits = toCircle(start, [1, 0], centre, R);
      const hit = along(start, [1, 0], convex ? hits[0] : hits[1]);
      const way = bounce([1, 0], towards(centre, hit));
      return {
        path: [start, hit, along(hit, way, convex ? 2.3 : 3)] as P[],
        hit,
        way,
        line: beam(kit, RAY.sun, { parts: 2 }),
        run: sparks(kit, RAY.sun, 2, 0.22),
        extended: dashes(kit, RAY.image),
      };
    });
    const star = kit.halo("#B8FFD5", 0.6, [...focus, 0]);
    const long = span(kit, RAY.violet);
    const short = span(kit, RAY.green);
    const longName = tag(kit, "R", RAY.violet);
    const shortName = tag(kit, "f", RAY.green);
    let clock = 0;
    let before = -1;
    return ({ t, dt, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      ballMaterial.opacity = step === 0 ? 0.2 : 0.07;
      rings.forEach((ring) => (ring.opacity = step === 0 ? 0.9 : 0.3));
      pName(pole, Y, step > 0 || convex);
      cName(centre[0], Y);
      const light = convex ? step >= 1 : step >= 2;
      const found = convex ? step >= 2 : light;
      const fresh = step === (convex ? 1 : 2);
      const share = fresh ? smooth(clock, 0, 1.8) : 1;
      rays.forEach(({ path, hit, way, line, run, extended }, i) => {
        line(path, light, share);
        run(path, t * 0.3 + i * 0.09, light, share);
        const back = Math.hypot(hit[0] - focus[0], hit[1] - focus[1]);
        extended(hit, along(hit, way, -back), convex && found);
      });
      fName(focus[0], Y, found && share > 0.95);
      star.visible = found && share > 0.95;
      star.scale.setScalar(0.55 + 0.1 * Math.sin(t * 5));
      const compare = step === 3 || (step === 1 && !convex);
      long([pole, Y - 1.55], [centre[0], Y - 1.55], compare);
      longName([(pole + centre[0]) / 2, Y - 1.85], compare, "R");
      short([pole, Y - 1.2], [focus[0], Y - 1.2], step === 3);
      shortName([(pole + focus[0]) / 2, Y - 0.95], step === 3, "f");
    };
  },
};

export default function MirrorFromSphere() {
  return <Stage lab={lab} />;
}
