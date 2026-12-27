import * as THREE from "three";
import {
  noise,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";

/* Small real molecules and the glassware of the Solutions models. */

export const INK = {
  O: "#DB3A35",
  H: "#EEF3F8",
  N: "#2F6FE0",
  C: "#434B57",
  Cl: "#2E9E5B",
  Na: "#8B5CF6",
  He: "#F59E0B",
  oil: "#D99A0B",
  sugar: "#E98A15",
  water: "#7CC4F5",
  Hg: "#A3B1C2",
  Pd: "#8795A8",
  Au: "#E3A81B",
  Cu: "#C8713A",
};
type Ball = [color: string, radius: number, at: V3];
const pair = (color: string): Ball[] => [
  [color, 0.12, [-0.085, 0, 0]],
  [color, 0.12, [0.085, 0, 0]],
];
const ring = (color: string, size: number): Ball[] =>
  Array.from({ length: 6 }, (_, i): Ball => {
    const angle = (i * Math.PI) / 3;
    return [
      i === 5 ? INK.O : color,
      0.1,
      [Math.cos(angle) * size, Math.sin(angle) * size, 0],
    ];
  });
/** Every molecule as its atoms: colour, radius and place. */
const SHAPES = {
  water: [
    [INK.O, 0.12, [0, 0.02, 0]],
    [INK.H, 0.072, [0.1, -0.075, 0]],
    [INK.H, 0.072, [-0.1, -0.075, 0]],
  ],
  co2: [
    [INK.C, 0.115, [0, 0, 0]],
    [INK.O, 0.105, [0.18, 0, 0]],
    [INK.O, 0.105, [-0.18, 0, 0]],
  ],
  n2: pair(INK.N),
  o2: pair(INK.O),
  he: [[INK.He, 0.095, [0, 0, 0]]],
  na: [[INK.Na, 0.16, [0, 0, 0]]],
  cl: [[INK.Cl, 0.21, [0, 0, 0]]],
  ethanol: [
    [INK.C, 0.11, [-0.17, 0, 0]],
    [INK.C, 0.11, [0, 0.08, 0]],
    [INK.O, 0.105, [0.17, 0, 0]],
    [INK.H, 0.07, [0.27, 0.08, 0]],
  ],
  glucose: [
    ...ring(INK.sugar, 0.2),
    [INK.O, 0.085, [0.36, 0.05, 0]],
    [INK.O, 0.085, [-0.34, -0.08, 0]],
  ],
  chloroform: [
    [INK.C, 0.1, [0, 0, 0]],
    [INK.Cl, 0.12, [0.16, -0.06, 0]],
    [INK.Cl, 0.12, [-0.16, -0.06, 0]],
    [INK.Cl, 0.12, [0, 0.02, 0.17]],
    [INK.H, 0.065, [0, 0.16, 0]],
  ],
  camphor: [
    ...ring("#64748B", 0.17),
    ["#64748B", 0.1, [0, 0, 0.12]],
  ],
  oil: [
    [INK.oil, 0.12, [-0.3, 0, 0]],
    [INK.oil, 0.12, [-0.1, 0.1, 0]],
    [INK.oil, 0.12, [0.1, 0, 0]],
    [INK.oil, 0.12, [0.3, 0.1, 0]],
  ],
} satisfies Record<string, Ball[]>;
export type Kind = keyof typeof SHAPES;
/** Formula on the molecule: text, width and distance to the front. */
const NAMES: Partial<Record<Kind, [string, number, number]>> = {
  na: ["Na⁺", 0.3, 0.17],
  cl: ["Cl⁻", 0.38, 0.22],
  o2: ["O₂", 0.3, 0.14],
  n2: ["N₂", 0.3, 0.14],
  co2: ["CO₂", 0.34, 0.13],
  he: ["He", 0.2, 0.1],
};

/** All small balls of a model share a few shapes and colours. */
const shapes = new Map<number, THREE.SphereGeometry>();
const sphere = (radius: number) => {
  let shape = shapes.get(radius);
  if (!shape) {
    shape = new THREE.SphereGeometry(radius, 16, 12);
    shapes.set(radius, shape);
  }
  return shape;
};
const paints = new WeakMap<Kit, Map<string, THREE.Material>>();
const paint = (kit: Kit, color: string) => {
  let list = paints.get(kit);
  if (!list) {
    list = new Map();
    paints.set(kit, list);
  }
  let material = list.get(color);
  if (!material) {
    material = kit.material(color, { roughness: 0.3, clearcoat: 1 });
    list.set(color, material);
  }
  return material;
};
export function molecule(
  kit: Kit,
  kind: Kind,
  parent?: THREE.Object3D,
  scale = 1,
) {
  const group = kit.group([0, 0, 0], parent);
  for (const [color, radius, at] of SHAPES[kind] as Ball[])
    kit.mesh(sphere(radius), paint(kit, color), at, group);
  const name = NAMES[kind];
  if (name) {
    const [text, width, front] = name;
    const { plane } = kit.text(text, width, "#ffffff", [0, 0, 0], group);
    plane.position.z = front;
  }
  group.scale.setScalar(scale);
  return group;
}
export const crowd = (
  kit: Kit,
  kind: Kind,
  count: number,
  parent?: THREE.Object3D,
  scale = 1,
) => Array.from({ length: count }, () => molecule(kit, kind, parent, scale));

export interface Room {
  /** Half size to the left and right, height, and depth. */
  r: number;
  low: number;
  high: number;
  /** A box instead of a round glass. */
  square?: boolean;
  depth?: number;
}
/** A place inside a room that moves slowly, different for every number. */
export function roam(i: number, t: number, room: Room, speed = 1): V3 {
  const { r, low, high, square, depth = r } = room;
  const move = (salt: number) =>
    0.13 * Math.sin(t * speed * (0.7 + 0.5 * noise(i, salt)) + i * 2.1 + salt);
  const y = Math.min(
    high,
    Math.max(low, low + noise(i, 13) * (high - low) + move(3)),
  );
  if (square)
    return [
      Math.max(-r, Math.min(r, (noise(i, 11) * 2 - 1) * r + move(1))),
      y,
      Math.max(
        -depth,
        Math.min(depth, (noise(i, 12) * 2 - 1) * depth + move(2)),
      ),
    ];
  const angle = noise(i, 11) * Math.PI * 2;
  const reach = Math.sqrt(noise(i, 12)) * r * 0.92;
  return [
    Math.cos(angle) * reach + move(1),
    y,
    Math.sin(angle) * reach + move(2),
  ];
}
export const spinning = (item: THREE.Object3D, i: number, t: number) =>
  item.rotation.set(i + t * 0.5, i * 1.7 + t * 0.4, i * 0.6);
/** Molecules that float around in a room. */
export const float = (
  items: THREE.Object3D[],
  t: number,
  room: Room,
  salt = 0,
  speed = 1,
) =>
  items.forEach((item, i) => {
    item.position.set(...roam(i + salt, t, room, speed));
    spinning(item, i + salt, t);
  });

export const between = (a: V3, b: V3, u: number): V3 => [
  a[0] + (b[0] - a[0]) * u,
  a[1] + (b[1] - a[1]) * u,
  a[2] + (b[2] - a[2]) * u,
];

/** Clear box with a sample inside, so its particles can be counted. */
export function sample(
  kit: Kit,
  at: V3,
  kinds: Kind[],
  name: string,
  tone: string,
  steps?: number[],
) {
  const group = kit.group(at);
  const glass = kit.box(
    [1.5, 1.05, 1],
    kit.material("#DCEBF7", { opacity: 0.26 }),
    [0, 0, 0],
    group,
  );
  glass.renderOrder = 4;
  kit.box([1.6, 0.07, 1.1], kit.material(tone), [0, -0.56, 0], group);
  const items = kinds.map((kind) => molecule(kit, kind, group));
  kit.label(name, [0, 0.78, 0], { parent: group, tone, steps });
  return (t: number, visible = true) => {
    group.visible = visible;
    items.forEach((item, i) => {
      const cols = Math.ceil(kinds.length / 2);
      item.position.set(
        ((i % cols) - (cols - 1) / 2) * (1.2 / cols),
        (i < cols ? 0.22 : -0.22) + 0.03 * Math.sin(t * 2 + i),
        i % 2 ? 0.16 : -0.1,
      );
      item.rotation.z = 0.3 * Math.sin(t + i * 2);
    });
  };
}

/** Person made of simple round parts: diver, climber or lab assistant. */
export function person(
  kit: Kit,
  at: V3,
  { suit, skin = "#D9A27C", cap }: { suit: string; skin?: string; cap: string },
  scale = 1,
) {
  const group = kit.group(at);
  group.scale.setScalar(scale);
  const cloth = kit.material(suit, { roughness: 0.6 });
  const face = kit.material(skin, { roughness: 0.6 });
  const limb = (
    from: V3,
    length: number,
    radius: number,
    material: THREE.Material,
  ) => {
    const joint = kit.group(from, group);
    kit.cylinder(radius, length, material, [0, -length / 2, 0], joint);
    kit.mesh(sphere(radius * 1.12), material, [0, -length, 0], joint);
    return joint;
  };
  kit.cylinder(0.2, 0.56, cloth, [0, 0.82, 0], group, 0.24);
  kit.mesh(sphere(0.235), cloth, [0, 1.1, 0], group);
  const head = kit.group([0, 1.42, 0], group);
  kit.mesh(sphere(0.21), face, [0, 0, 0], head);
  const hat = kit.mesh(
    new THREE.SphereGeometry(0.235, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    kit.material(cap, { roughness: 0.6 }),
    [0, 0.03, -0.01],
    head,
  );
  hat.userData.lift = 0.1;
  const eye = kit.material("#0F172A");
  for (const x of [-0.075, 0.075])
    kit.mesh(sphere(0.026), eye, [x, 0.0, 0.2], head);
  const arms = [-1, 1].map((side) =>
    limb([side * 0.27, 1.12, 0], 0.5, 0.075, cloth),
  );
  const legs = [-1, 1].map((side) =>
    limb([side * 0.11, 0.56, 0], 0.5, 0.09, kit.material("#334155")),
  );
  return { group, head, arms, legs };
}

/** Blood vessel with red cells, seen from the side and open in front. */
export function vessel(kit: Kit, at: V3, length: number, radius: number) {
  const group = kit.group(at);
  const wall = kit.mesh(
    new THREE.CylinderGeometry(radius, radius, length, 36, 1, true),
    kit.material("#F4A3A3", { opacity: 0.3, side: THREE.DoubleSide }),
    [0, 0, 0],
    group,
  );
  wall.rotation.z = Math.PI / 2;
  wall.renderOrder = 4;
  const rim = kit.material("#D9363E", { roughness: 0.4 });
  for (const side of [-1, 1]) {
    const edge = kit.mesh(
      new THREE.TorusGeometry(radius, 0.05, 8, 40),
      rim,
      [(side * length) / 2, 0, 0],
      group,
    );
    edge.rotation.y = Math.PI / 2;
  }
  const cells = Array.from({ length: 6 }, () => {
    const cell = kit.group([0, 0, 0], group);
    const disc = kit.mesh(
      new THREE.TorusGeometry(0.17, 0.09, 10, 24),
      kit.material("#C81E2A", { roughness: 0.35 }),
      [0, 0, 0],
      cell,
    );
    disc.scale.z = 0.8;
    kit.cylinder(
      0.13,
      0.07,
      kit.material("#A81822"),
      [0, 0, 0],
      cell,
    ).rotation.x = Math.PI / 2;
    return cell;
  });
  return {
    group,
    cells,
    flow(t: number, speed = 0.12) {
      cells.forEach((cell, i) => {
        const u = (((t * speed + i / cells.length) % 1) + 1) % 1;
        cell.position.set(
          (u - 0.5) * (length - 0.5),
          (noise(i, 2) - 0.5) * radius * 1.05,
          (noise(i, 3) - 0.5) * radius * 0.9,
        );
        cell.rotation.set(0.4 + i, t * 0.4 + i, 0.3 * i);
      });
    },
  };
}
