import * as THREE from "three";
import { INK, rod, type Kit, type V3 } from "./lab";

export const POLE = { N: "#D9363E", S: "#2F6FE0" };
const UP = new THREE.Vector3(0, 1, 0);

/**
 * Bar magnet along x with its north pole on the right. The letters are painted
 * on the front and the back; `tilt` turns them on a magnet that stands upright.
 */
export function barMagnet(
  kit: Kit,
  at: V3,
  [length, height, depth]: V3 = [2, 0.6, 0.6],
  parent?: THREE.Object3D,
  tilt = 0,
) {
  const group = kit.group(at, parent);
  for (const [side, name] of [
    [1, "N"],
    [-1, "S"],
  ] as const) {
    const x = (side * length) / 4;
    kit.box(
      [length / 2, height, depth],
      kit.material(POLE[name]),
      [x, 0, 0],
      group,
    );
    for (const face of [1, -1]) {
      const { plane } = kit.text(name, height * 1.5, "#ffffff", [0, 0, 0]);
      group.add(plane);
      plane.position.set(x, 0, face * (depth / 2 + 0.02));
      plane.rotation.set(0, face > 0 ? 0 : Math.PI, face * tilt);
    }
  }
  return group;
}

/** Compass lying flat. `set(angle)` turns the red north end: 0 is right, 90 is away. */
export function compass(kit: Kit, at: V3, size = 0.8, parent?: THREE.Object3D) {
  const group = kit.group(at, parent);
  kit.cylinder(size, 0.14, kit.metal(INK.gold), [0, 0, 0], group);
  kit.cylinder(size * 0.9, 0.16, kit.material("#F8FAFC"), [0, 0.01, 0], group);
  const needle = kit.group([0, 0.17, 0], group);
  for (const [side, color] of [
    [1, POLE.N],
    [-1, "#CBD5E1"],
  ] as const) {
    const half = kit.mesh(
      new THREE.ConeGeometry(size * 0.13, size * 0.78, 10),
      kit.material(color),
      [side * size * 0.39, 0, 0],
      needle,
    );
    half.rotation.z = (-side * Math.PI) / 2;
    half.userData.lift = 1.8;
  }
  const pin = kit.ion("", INK.dark, size * 0.09, needle);
  pin.position.y = 0.02;
  pin.children[0].userData.lift = 1.9;
  return {
    group,
    set: (degrees: number) => {
      needle.rotation.y = (degrees * Math.PI) / 180;
    },
  };
}

type Flat = [x: number, y: number];
/**
 * Field of round loops around the x axis, in the plane z = 0. Each loop is
 * added up from short straight pieces with the Biot–Savart law.
 */
export function coilField(places: number[], radius: number, pieces = 20) {
  const elements = places.flatMap((x) =>
    Array.from({ length: pieces }, (_, k) => {
      const angle = ((k + 0.5) * Math.PI * 2) / pieces;
      return {
        x,
        y: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        dy: -Math.sin(angle),
        dz: Math.cos(angle),
      };
    }),
  );
  return (px: number, py: number): Flat => {
    let bx = 0;
    let by = 0;
    for (const { x, y, z, dy, dz } of elements) {
      const rx = px - x;
      const ry = py - y;
      const cube = (rx * rx + ry * ry + z * z) ** 1.5 + 1e-6;
      bx += (-dy * z - dz * ry) / cube;
      by += (dz * rx) / cube;
    }
    return [bx, by];
  };
}

/** Field of two opposite poles at x = ± a. */
export const poleField =
  (a: number) =>
  (x: number, y: number): Flat => {
    const n = Math.hypot(x - a, y) ** 3 + 1e-6;
    const s = Math.hypot(x + a, y) ** 3 + 1e-6;
    return [(x - a) / n - (x + a) / s, y / n - y / s];
  };

const SKIN = "#EDBB95";
/** Finger through given points, with a round tip. */
function finger(
  kit: Kit,
  points: V3[],
  radius: number,
  parent: THREE.Object3D,
  color = SKIN,
) {
  const material = kit.material(color, { roughness: 0.5 });
  const curve = new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(...point)),
  );
  kit.mesh(
    new THREE.TubeGeometry(curve, 28, radius, 10, false),
    material,
    [0, 0, 0],
    parent,
  );
  for (const end of [points[0], points[points.length - 1]])
    kit.mesh(new THREE.SphereGeometry(radius, 14, 10), material, end, parent);
}

/**
 * Right hand that holds a rod along y. The thumb points up and the fingers
 * curl the way the field turns.
 */
export function gripHand(kit: Kit, at: V3, size = 1, parent?: THREE.Object3D) {
  const group = kit.group(at, parent);
  group.scale.setScalar(size);
  const turn = (degrees: number, y: number, r = 0.46): V3 => {
    const angle = (degrees * Math.PI) / 180;
    return [Math.cos(angle) * r, y, -Math.sin(angle) * r];
  };
  for (let i = 0; i < 4; i++) {
    const y = 0.42 - i * 0.29;
    const reach = [225, 235, 228, 212][i];
    finger(
      kit,
      Array.from({ length: 9 }, (_, k) => turn(-8 + (reach * k) / 8, y)),
      0.14 - i * 0.008,
      group,
    );
  }
  const palm = kit.mesh(
    new THREE.SphereGeometry(0.5, 24, 16),
    kit.material(SKIN, { roughness: 0.5 }),
    [0.72, -0.05, 0.14],
    group,
  );
  palm.scale.set(0.62, 1.28, 0.72);
  finger(
    kit,
    [
      [0.75, 0.25, 0.32],
      [0.6, 0.62, 0.38],
      [0.46, 0.95, 0.34],
      [0.42, 1.28, 0.3],
    ],
    0.16,
    group,
  );
  rod(kit, "#3B82C4", 0.33, group)([1.05, -0.35, 0.2], [2.1, -0.85, 0.45]);
  rod(kit, SKIN, 0.24, group)([0.8, -0.2, 0.15], [1.2, -0.42, 0.24]);
  return group;
}

/** Left hand of Fleming's rule: field → x, current → z, force → y. */
export function flemingHand(
  kit: Kit,
  at: V3,
  size = 1,
  parent?: THREE.Object3D,
) {
  const group = kit.group(at, parent);
  group.scale.setScalar(size);
  const palm = kit.mesh(
    new THREE.SphereGeometry(0.5, 24, 16),
    kit.material(SKIN, { roughness: 0.5 }),
    [-0.35, -0.3, -0.1],
    group,
  );
  palm.scale.set(1, 0.95, 0.8);
  finger(
    kit,
    [
      [-0.3, -0.15, -0.05],
      [0.3, -0.05, 0],
      [0.8, 0, 0],
      [1.3, 0, 0],
    ],
    0.15,
    group,
  );
  finger(
    kit,
    [
      [-0.25, -0.3, 0.1],
      [-0.05, -0.3, 0.5],
      [0, -0.28, 0.9],
      [0, -0.26, 1.25],
    ],
    0.155,
    group,
  );
  finger(
    kit,
    [
      [-0.4, 0, 0],
      [-0.32, 0.45, 0.02],
      [-0.25, 0.8, 0.02],
      [-0.2, 1.1, 0.02],
    ],
    0.165,
    group,
  );
  for (const [z, y] of [
    [0.18, -0.5],
    [0.12, -0.68],
  ] as const)
    finger(
      kit,
      [
        [-0.4, y, z],
        [0, y, z + 0.18],
        [0.05, y - 0.02, z + 0.02],
      ],
      0.13,
      group,
    );
  rod(kit, SKIN, 0.26, group)([-0.6, -0.45, -0.15], [-1.05, -0.75, -0.3]);
  rod(kit, "#3B82C4", 0.34, group)([-1, -0.72, -0.28], [-1.75, -1.2, -0.5]);
  return group;
}

/** Ring with arrowheads that shows a circular field line around y. */
export function fieldRing(
  kit: Kit,
  at: V3,
  radius: number,
  color = INK.magnetic,
  parent?: THREE.Object3D,
  thickness = 0.028,
) {
  const group = kit.group(at, parent);
  const material = kit.material(color, { roughness: 0.4 });
  const ring = kit.mesh(
    new THREE.TorusGeometry(radius, thickness, 7, 56),
    material,
    [0, 0, 0],
    group,
  );
  ring.rotation.x = Math.PI / 2;
  const heads = [0, 1, 2, 3].map((k) => {
    const angle = (k * Math.PI) / 2 + 0.8;
    const head = kit.mesh(
      new THREE.ConeGeometry(thickness * 3.6, thickness * 9.5, 12),
      material,
      [Math.cos(angle) * radius, 0, -Math.sin(angle) * radius],
      group,
    );
    return {
      head,
      way: new THREE.Vector3(-Math.sin(angle), 0, -Math.cos(angle)),
    };
  });
  /** 1 turns the way a right hand curls round +y, −1 the other way. */
  const turn = (sense: number) => {
    group.visible = sense !== 0;
    for (const { head, way } of heads)
      head.quaternion.setFromUnitVectors(
        UP,
        way.clone().multiplyScalar(Math.sign(sense) || 1),
      );
  };
  turn(1);
  return { group, turn, material };
}

/** Globe with a few land patches. Its axis is y, so tilt the group. */
export function globe(
  kit: Kit,
  at: V3,
  radius: number,
  parent?: THREE.Object3D,
  opacity = 1,
) {
  const group = kit.group(at, parent);
  kit.mesh(
    new THREE.SphereGeometry(radius, 40, 28),
    kit.material("#4F9BD9", { opacity }),
    [0, 0, 0],
    group,
  );
  const land = kit.material("#5FAE6E", { opacity });
  for (const [longitude, latitude, wide, tall] of [
    [10, 5, 0.34, 0.48],
    [35, 48, 0.55, 0.26],
    [95, 38, 0.5, 0.3],
    [135, -25, 0.26, 0.2],
    [-100, 45, 0.42, 0.32],
    [-62, -12, 0.26, 0.42],
  ]) {
    const a = (longitude * Math.PI) / 180;
    const b = (latitude * Math.PI) / 180;
    const way = new THREE.Vector3(
      Math.cos(b) * Math.sin(a),
      Math.sin(b),
      Math.cos(b) * Math.cos(a),
    );
    const patch = kit.mesh(
      new THREE.SphereGeometry(1, 18, 12),
      land,
      way
        .clone()
        .multiplyScalar(radius * 0.965)
        .toArray() as V3,
      group,
    );
    patch.scale.set(radius * wide, radius * tall, radius * 0.07);
    patch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), way);
  }
  return group;
}
