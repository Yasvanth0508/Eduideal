"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  glow,
  Stage,
  wrap,
  type Kit,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  along,
  beam,
  bounce,
  dish,
  eye,
  RAY,
  sag,
  sparks,
  tag,
  toCircle,
  towards,
  type P,
} from "../../shared/optics";

const R = 3;
const LAMP_Y = 1.9;

function car(kit: Kit, color: string, at: V3) {
  const group = kit.group(at);
  kit.box([0.95, 0.24, 0.5], kit.material(color), [0, 0.22, 0], group);
  kit.box([0.5, 0.2, 0.42], kit.material("#C7DDF5"), [-0.05, 0.43, 0], group);
  for (const x of [0.28, -0.28])
    for (const z of [0.25, -0.25]) {
      const wheel = kit.cylinder(
        0.11,
        0.08,
        kit.material("#0F172A"),
        [x, 0.11, z],
        group,
      );
      wheel.rotation.x = Math.PI / 2;
    }
  for (const z of [0.16, -0.16])
    kit.halo("#FFF1B0", 0.26, [0.5, 0.24, z], group);
  return group;
}

const lab: Lab = {
  title: "Mirrors at Work",
  badge: "Concave or convex?",
  night: true,
  view: { position: [-2, 3.4, 9], target: [0, 1.7, 0] },
  controls: [
    {
      id: "b",
      label: "Bulb, distance from the mirror",
      unit: "cm",
      min: 8,
      max: 22,
      step: 1,
      initial: 15,
      modes: ["light"],
    },
    {
      id: "h",
      label: "Height of the pot above the mirror",
      unit: "cm",
      min: 6,
      max: 24,
      step: 1,
      initial: 15,
      modes: ["cooker"],
    },
    {
      id: "c",
      label: "Shape of the mirror",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["rear"],
      display: (value) => (value > 0.5 ? "convex" : "plane"),
    },
  ],
  readouts: (v, mode) => {
    if (mode === "light")
      return [
        ["Focal length", "15 cm"],
        [
          "Beam",
          Math.abs(v.b - 15) < 0.6
            ? "parallel, reaches far"
            : v.b < 15
              ? "spreads out"
              : "comes together",
        ],
      ];
    if (mode === "cooker")
      return [
        ["Focus above the mirror", "15 cm"],
        ["Pot", Math.abs(v.h - 15) < 2.1 ? "very hot" : "only warm"],
      ];
    return [
      ["Cars in the mirror", v.c > 0.5 ? "3 of 3" : "1 of 3"],
      ["Images", v.c > 0.5 ? "smaller, wide view" : "full size, narrow view"],
    ];
  },
  modes: [
    {
      id: "light",
      label: "Head light",
      steps: [
        {
          title: "Bulb at the focus",
          text: "The bulb of a head light stands at the focus of a concave mirror. All reflected rays leave parallel to the axis, and the beam lights the road far ahead.",
          equation: "Light at F → parallel beam",
          set: { b: 15 },
        },
        {
          title: "Bulb too near",
          text: "Between the pole and the focus the rays spread out after reflection. The light becomes weak at a distance.",
          set: { b: 10 },
        },
        {
          title: "Bulb too far",
          text: "Beyond the focus the rays come together at one point and then spread. This is not useful for driving. Search lights are adjusted in the same way.",
          set: { b: 21 },
        },
      ],
      legend: [
        [RAY.sun, "Light of the bulb"],
        [RAY.white, "Reflected beam"],
      ],
      takeaway:
        "A lamp at the focus of a concave mirror gives a strong parallel beam: head lights, search lights and torches.",
    },
    {
      id: "cooker",
      label: "Solar cooker",
      steps: [
        {
          title: "Collect sunlight",
          text: "The rays of the sun are parallel. A large concave mirror brings all of them together at its focus. The black pot at the focus becomes very hot.",
          equation: "Parallel rays → F",
          set: { h: 15 },
        },
        {
          title: "Out of the focus",
          text: "Move the pot away from the focus. Most rays miss it, and the food does not cook.",
          set: { h: 23 },
        },
      ],
      legend: [
        [RAY.sun, "Sunlight"],
        [RAY.orange, "Light at the focus"],
      ],
      takeaway:
        "The head light and the solar cooker use the same rays, only in opposite directions.",
    },
    {
      id: "rear",
      label: "Rear view mirror",
      steps: [
        {
          title: "Plane mirror",
          text: "A driver looks into a plane mirror. It shows only a narrow part of the road behind. Two of the three cars are outside the view.",
          set: { c: 0 },
          view: { position: [-0.6, 7.6, 6.4], target: [-0.2, 0.2, 0] },
        },
        {
          title: "Convex mirror",
          text: "A convex mirror of the same size bends the view outwards. Now all three cars are seen. They look smaller, so they seem to be farther away than they are.",
          equation: "Convex: wide field of view",
          set: { c: 1 },
          view: { position: [-0.6, 7.6, 6.4], target: [-0.2, 0.2, 0] },
        },
      ],
      legend: [
        [RAY.green, "Car seen in the mirror"],
        [RAY.red, "Car not seen"],
        [RAY.cyan, "Limits of the view"],
      ],
      takeaway:
        "A convex mirror gives small erect images of a wide region: rear view mirrors and security mirrors.",
    },
  ],
  build(kit, mode) {
    if (mode === "light") {
      const pole = -2.6;
      const y = LAMP_Y;
      // The dish opens to the right here, so it is turned round.
      const bowl = kit.group([pole, y, 0]);
      bowl.rotation.z = Math.PI;
      dish(kit, -R, 1.35, [0, 0, 0], { parent: bowl });
      kit.box([0.5, 0.45, 0.9], kit.metal("#475569"), [pole + 0.2, 0.24, -0.3]);
      const bulb = kit.group([0, y, 0]);
      kit.mesh(
        new THREE.SphereGeometry(0.1, 16, 12),
        new THREE.MeshBasicMaterial({ color: "#FFF3B8" }),
        [0, 0, 0],
        bulb,
      );
      kit.halo("#FFC64A", 1.2, [0, 0, 0], bulb);
      kit.label("Bulb", [0, -0.35, 0], { parent: bulb });
      const f = tag(kit, "Focus F", RAY.green);
      f([pole + R / 2, y + 0.62]);
      const dot = kit.halo("#8CFFC0", 0.34, [pole + R / 2, y, 0.05]);
      dot.userData.lift = 0.3;
      kit.label("Concave mirror", [pole + 0.1, y + 1.72, 0]);
      const centre: P = [pole + R, y];
      const heights = [1.15, 0.8, 0.45, -0.45, -0.8, -1.15].map((height) => ({
        height,
        first: beam(kit, RAY.sun, { parts: 1, radius: 0.016 }),
        second: beam(kit, RAY.white, { parts: 1, radius: 0.026, halo: 0.34 }),
        run: sparks(kit, RAY.sun, 2, 0.26),
      }));
      return ({ t, v }) => {
        const at: P = [pole + v.b / 10, y];
        bulb.position.x = at[0];
        heights.forEach(({ height, first, second, run }, i) => {
          const d = towards(at, [pole + sag(1 / R, height), y + height]);
          const far = toCircle(at, d, centre, R)[1] ?? 1;
          const hit = along(at, d, far);
          const inside = Math.abs(hit[1] - y) < 1.35;
          const way = bounce(d, towards(centre, hit));
          const reach = way[0] > 0 ? (4.2 - hit[0]) / way[0] : 2;
          const floor = way[1] < 0 ? (hit[1] - 0.05) / -way[1] : 9;
          const end = along(hit, way, Math.min(reach, floor));
          first([at, hit], inside);
          second([hit, end], inside);
          run([at, hit, end], t * 0.32 + i * 0.13, inside);
        });
      };
    }

    if (mode === "cooker") {
      const base = 0.62;
      const bowl = kit.group([0, base, 0]);
      bowl.rotation.z = -Math.PI / 2;
      dish(kit, -R, 1.75, [0, 0, 0], { parent: bowl, cut: true });
      for (const x of [1.2, -1.2])
        kit.cylinder(0.05, 0.95, kit.metal("#64748B"), [x, 0.5, -0.5]);
      const pot = kit.group();
      const black = kit.material("#1F2937");
      kit.cylinder(0.34, 0.34, black, [0, 0, 0], pot);
      kit.cylinder(0.38, 0.05, kit.metal("#64748B"), [0, 0.2, 0], pot);
      const heat = kit.halo("#FF8A2A", 1.3, [0, -0.15, 0.1], pot);
      const steam = Array.from({ length: 6 }, () => kit.halo("#D6E4F5", 0.4));
      kit.label("Solar cooker", [-2.3, 0.5, 0.4]);
      kit.label("Sunlight", [2.55, 4.05, 0], { tone: RAY.sun });
      const potName = tag(kit, "Pot");
      const rays = [-1.45, -1.05, -0.65, 0.65, 1.05, 1.45].map((x) => ({
        x,
        line: beam(kit, RAY.sun, { parts: 2 }),
        run: sparks(kit, RAY.sun, 2, 0.26),
      }));
      const centre: P = [0, base + R];
      let hot = 0;
      return ({ t, dt, v }) => {
        const high = base + v.h / 10;
        let hits = 0;
        rays.forEach(({ x, line, run }, i) => {
          const start: P = [x, 4.35];
          const far = toCircle(start, [0, -1], centre, R)[1];
          const hit = along(start, [0, -1], far);
          const way = bounce([0, -1], towards(centre, hit));
          // Where the reflected ray passes the bottom of the pot.
          const lift = (high - 0.17 - hit[1]) / way[1];
          const cross = hit[0] + way[0] * lift;
          const caught = Math.abs(cross) < 0.36;
          if (caught) hits += 1;
          const end = along(hit, way, caught ? lift : 3.4);
          line([start, hit, end]);
          run([start, hit, end], t * 0.35 + i * 0.13);
        });
        hot += ((hits / rays.length) ** 2 - hot) * Math.min(1, dt * 1.4);
        pot.position.set(0, high, 0);
        potName([0.85, high + 0.1], true, hot > 0.6 ? "Pot: very hot" : "Pot");
        black.color.copy(glow(hot * 0.5, "#1F2937"));
        heat.material.opacity = clamp(hot);
        steam.forEach((puff, i) => {
          const u = wrap(t * 0.35 + i / 6);
          puff.visible = hot > 0.5;
          puff.position.set(
            0.12 * Math.sin(i * 2 + u * 5),
            high + 0.3 + u * 0.9,
            0,
          );
          puff.scale.setScalar(0.2 + u * 0.5);
          puff.material.opacity = 0.5 * (1 - u) * hot;
        });
      };
    }

    // Rear view: the drawing lies on the road, x along it and z across it.
    kit.box(
      [8.6, 0.02, 4],
      kit.material("#26324A", { roughness: 0.9 }),
      [-0.2, 0.01, 0],
    ).userData.lift = -9;
    for (const z of [0.66, -0.66])
      for (let x = -4; x < 4; x += 1)
        kit.box([0.5, 0.02, 0.05], kit.material("#CBD5E1"), [
          x,
          0.03,
          z,
        ]).userData.lift = -8.8;
    const own = kit.group([1.75, 0, 0]);
    kit.box([1.25, 0.22, 0.72], kit.material("#3B82F6"), [0.3, 0.2, 0], own);
    kit.label("Your car", [2.9, 0.75, 0.55]);
    const driver: V3 = [1.7, 0.55, 0];
    const face = eye(kit, driver, 0.15);
    kit.label("Driver's eye", [1.55, 0.95, 1.05]);
    const mirrorAt = 3;
    const wide = 0.24;
    const cars = [
      car(kit, "#22C55E", [-3.2, 0, 0.1]),
      car(kit, "#F97316", [-1.9, 0, 1.32]),
      car(kit, "#A855F7", [-1.9, 0, -1.32]),
    ];
    const names = cars.map(() => tag(kit, ""));
    const edge = [
      beam(kit, RAY.cyan, { parts: 2, heads: false }),
      beam(kit, RAY.cyan, { parts: 2, heads: false }),
    ];
    const glass = kit.mesh(new THREE.BufferGeometry(), kit.metal("#E3F0FD"));
    kit.label("Mirror", [mirrorAt + 0.35, 0.85, -0.75]);
    let drawn = -1;
    return ({ v }) => {
      const c = 0.72 * v.c;
      const shape = Math.round(c * 100) / 100;
      if (shape !== drawn) {
        drawn = shape;
        const front: P[] = Array.from({ length: 13 }, (_, i) => {
          const z = wide * (i / 6 - 1);
          return [mirrorAt + sag(shape, z), z];
        });
        glass.geometry.dispose();
        glass.geometry = new THREE.ExtrudeGeometry(
          new THREE.Shape(
            [
              ...front,
              [mirrorAt + 0.24, wide] as P,
              [mirrorAt + 0.24, -wide] as P,
            ].map(([x, z]) => new THREE.Vector2(x, -z)),
          ),
          { depth: 0.36, bevelEnabled: false },
        ).rotateX(-Math.PI / 2);
        glass.position.y = 0.36;
      }
      const eyeAt: P = [driver[0], driver[2]];
      const limits = [wide, -wide].map((z) => {
        const hit: P = [mirrorAt + sag(c, z), z];
        const slope = Math.asin(clamp(c * z, -1, 1));
        const normal: P = [-Math.cos(slope), Math.sin(slope)];
        return { hit, way: bounce(towards(eyeAt, hit), normal) };
      });
      limits.forEach(({ hit, way }, i) => {
        const far = Math.min(
          7.2,
          (1.9 - Math.abs(hit[1])) / Math.max(0.05, Math.abs(way[1])),
        );
        const end = along(hit, way, far);
        edge[i]([
          [eyeAt[0], 0.55, eyeAt[1]],
          [hit[0], 0.55, hit[1]],
          [end[0], 0.2, end[1]],
        ]);
      });
      cars.forEach((item, i) => {
        const { x, z } = item.position;
        const at = limits.map(
          ({ hit, way }) => hit[1] + (way[1] / way[0]) * (x - hit[0]),
        );
        const seen = z < Math.max(...at) && z > Math.min(...at);
        names[i]([x, 0.95, z], true, seen ? "seen" : "not seen");
      });
      face.rotation.y = Math.PI;
    };
  },
};

export default function MirrorsAtWork() {
  return <Stage lab={lab} />;
}
