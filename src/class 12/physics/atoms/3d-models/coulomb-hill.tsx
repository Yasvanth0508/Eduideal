"use client";

import React from "react";
import * as THREE from "three";
import { alpha, ATOM, nucleus, shine, tail } from "../../shared/atom";
import { clamp, column, num, Stage, type Lab, type V3 } from "../../shared/lab";
import { dashes, span } from "../../shared/optics";

/** 30 fm of the nucleus are one unit of the scene. */
const SCALE = 30;
/** Height of the hill for one MeV. */
const LIFT = 0.29;
const TOP = 3.35;
const EDGE = 3.3;
const closest = (E: number, Z: number) => (2.88 * Z) / E;
/** Potential energy in MeV at a distance in scene units. */
const hill = (Z: number, r: number) => (2.88 * Z) / (r * SCALE);

const lab: Lab = {
  title: "The Electric Hill",
  badge: "Kinetic → potential energy",
  night: "space",
  view: { position: [1.1, 4.2, 9.6], target: [0.55, 1.6, 0] },
  controls: [
    {
      id: "E",
      label: "Energy of the α-particle",
      unit: "MeV",
      min: 4,
      max: 10,
      step: 0.1,
      initial: 7.7,
    },
    {
      id: "Z",
      label: "Protons in the nucleus",
      min: 40,
      max: 92,
      step: 1,
      initial: 79,
    },
  ],
  readouts: (v) => [
    ["Closest approach r₀", `${num(closest(v.E, v.Z), 1)} fm`],
    ["Kinetic energy at r₀", "0"],
    ["Potential energy at r₀", `${num(v.E, 1)} MeV`],
    ["Radius of a gold nucleus", "about 6 fm"],
  ],
  modes: [
    {
      id: "hill",
      label: "Head-on",
      steps: [
        {
          title: "Think of a hill",
          text: "The positive nucleus pushes the positive α-particle away. For the α-particle this is like running up a hill that gets steeper and steeper.",
          set: { E: 7.7, Z: 79 },
        },
        {
          title: "Energy changes its form",
          text: "On the way up the particle becomes slower. Its kinetic energy changes into potential energy. The sum stays the same.",
          equation: "½mv² = (Ze)(2e) / 4πε₀r₀",
          set: { E: 7.7, Z: 79 },
        },
        {
          title: "The turning point",
          text: "At the distance r₀ it stops for a moment. All its energy is potential energy. Then it rolls back.",
          view: { position: [-1.4, 3.5, 6.2], target: [-0.4, 1.7, 0] },
          set: { E: 7.7, Z: 79 },
        },
        {
          title: "Less energy",
          text: "A slow α-particle turns back earlier. With half the energy the distance r₀ is twice as large.",
          set: { E: 4, Z: 79 },
        },
        {
          title: "A smaller nucleus",
          text: "Silver has only 47 protons. The hill is not as steep, and the α-particle comes closer.",
          set: { E: 7.7, Z: 47 },
        },
      ],
      legend: [
        [ATOM.alpha, "α-particle"],
        [ATOM.proton, "Nucleus"],
        [ATOM.kinetic, "Kinetic energy"],
        [ATOM.potential, "Potential energy"],
      ],
      takeaway:
        "At the closest approach the whole kinetic energy has become potential energy: r₀ = 2Ze² / 4πε₀E.",
    },
  ],
  build(kit) {
    const slope = kit.material("#7C6CFF", {
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const body = kit.mesh(new THREE.BufferGeometry(), slope, [-0.4, 0, 0]);
    body.renderOrder = 3;
    body.userData.silhouette = true;
    const world = kit.group([-0.4, 0, 0]);
    // Height lines, like on a map.
    const lines = Array.from({ length: 11 }, (_, i) => {
      const line = kit.mesh(
        new THREE.TorusGeometry(1, 0.012, 5, 64),
        shine(i % 5 === 0 ? "#C9C2FF" : "#8E84F5", 0.85),
        [0, 0, 0],
        world,
      );
      line.rotation.x = Math.PI / 2;
      return { line, energy: 1.1 + i * 1.1 };
    });
    const ribs = Array.from({ length: 16 }, (_, i) => {
      const rib = kit.mesh(
        new THREE.BufferGeometry(),
        shine("#6F66D9", 0.5),
        [0, 0, 0],
        world,
      );
      rib.rotation.y = (i / 16) * Math.PI * 2;
      return rib;
    });
    nucleus(kit, 18, 22, 0.21, world, 4.5).position.y = 0.2;
    kit.label("Nucleus", [0.75, -0.25, 1.2], {
      to: [-0.4, 0.2, 0],
      tone: ATOM.proton,
    });
    const particle = alpha(kit, 0.17, world);
    const trail = tail(kit, ATOM.alpha, 8, 0.4, world);
    const level = kit.mesh(
      new THREE.TorusGeometry(1, 0.022, 6, 64),
      shine("#FFD75E"),
      [0, 0, 0],
      world,
    );
    level.rotation.x = Math.PI / 2;
    level.userData.lift = 1.2;
    const plumb = dashes(kit, "#FFD75E", { parent: world });
    const size = span(kit, "#FFD75E", world);
    const holder = kit.group([0, 0, 0], world);
    const word = kit.label("", [0, 0, 0], { parent: holder, tone: "#FFD75E" });

    const speed = column(kit, [3.2, 0.12, 0.2], 2.6, ATOM.kinetic, 0.2);
    const height = column(kit, [3.8, 0.12, 0.2], 2.6, ATOM.potential, 0.2);
    kit.label("Kinetic", [3.1, 3.0, 0.2], { tone: ATOM.kinetic });
    kit.label("Potential", [3.75, 3.4, 0.2], { tone: ATOM.potential });

    let shape = "";
    let x = -EDGE;
    let u = 0;
    let rest = 0;
    let fresh = true;
    return ({ dt, v }) => {
      const { E, Z } = v;
      const key = Z.toFixed(1);
      const inner = (2.88 * Z * LIFT) / (SCALE * TOP);
      if (key !== shape) {
        shape = key;
        const profile: THREE.Vector2[] = [];
        for (let i = 0; i <= 22; i++) {
          const r = inner * (EDGE / inner) ** (i / 22);
          profile.push(new THREE.Vector2(r, hill(Z, r) * LIFT));
        }
        body.geometry.dispose();
        body.geometry = new THREE.LatheGeometry([...profile].reverse(), 40);
        const points = profile.map((p) => new THREE.Vector3(p.x, p.y, 0));
        const curve = new THREE.CatmullRomCurve3(points);
        const tube = new THREE.TubeGeometry(curve, 40, 0.008, 4);
        ribs.forEach((rib, i) => {
          if (!i) rib.geometry.dispose();
          rib.geometry = tube;
        });
        lines.forEach(({ line, energy }) => {
          const r = (2.88 * Z) / (energy * SCALE);
          line.visible = r > inner && r < EDGE;
          line.scale.setScalar(r);
          line.position.y = energy * LIFT;
        });
      }
      const near = closest(E, Z) / SCALE;
      level.scale.setScalar(near);
      level.position.y = E * LIFT;
      plumb([-near, E * LIFT, 0], [-near, 0.06, 0]);
      size([-near, 0.06, 0], [0, 0.06, 0]);
      holder.position.set(-near / 2 - 0.25, -0.28, 0.4);
      word(`r₀ = ${num(closest(E, Z), 1)} fm`);

      // Speed from the conservation of energy, so nothing drifts.
      const pace = 1.55 / Math.sqrt(7.7);
      const start = Math.sqrt(Math.max(0, E - hill(Z, EDGE))) * pace;
      if (fresh || x < -EDGE - 0.02) {
        rest += dt;
        particle.visible = !fresh && rest < 0.02;
        if (rest > 0.5 || fresh) {
          x = -EDGE;
          u = start;
          rest = 0;
          fresh = false;
        }
      } else {
        for (let i = 0; i < 6; i++) {
          const r = Math.max(inner, -x);
          u -= ((hill(Z, r) / r) * pace ** 2 * dt) / 12;
          x += (u * dt) / 6;
          if (-x < inner) {
            x = -inner;
            u = -Math.abs(u);
          }
        }
      }
      particle.visible = x >= -EDGE - 0.02;
      const now = Math.min(E, hill(Z, Math.max(inner, -x)));
      const ground = (place: number): V3 => {
        const r = clamp(-place, inner, EDGE + 0.4);
        return [-r, hill(Z, r) * LIFT + 0.16, 0];
      };
      particle.position.set(...ground(x));
      const back = Math.sign(u) || 1;
      trail(
        (share) => ground(x - back * share * Math.min(0.6, Math.abs(u) * 0.5)),
        particle.visible,
      );
      speed((E - now) / 10);
      height(now / 10);
    };
  },
};

export default function CoulombHill() {
  return <Stage lab={lab} />;
}
