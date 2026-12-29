import * as THREE from "three";
import { cell, noise, wrap, type Kit, type V3 } from "./lab";

/** Colours of the semiconductor models. */
export const SOLID = {
  silicon: "#7487A3",
  bond: "#C3CEDD",
  electron: "#FACC15",
  hole: "#E5484D",
  donor: "#7C3AED",
  acceptor: "#0E9AA7",
  p: "#F9B9C0",
  n: "#A9CCFA",
  field: "#0F766E",
  valence: "#3B82F6",
  conduction: "#F59E0B",
};

/** Empty place of an electron: a pale ball with a red rim and a plus sign. */
export function hole(kit: Kit, radius = 0.12, parent?: THREE.Object3D) {
  const group = kit.ion("+", "#FFF1F2", radius, parent, "#C0222E");
  kit.mesh(
    new THREE.TorusGeometry(radius * 1.02, radius * 0.17, 8, 26),
    kit.material(SOLID.hole),
    [0, 0, 0],
    group,
  ).userData.lift = 0.02;
  return group;
}

/** Fixed ion of a doped crystal: donors stay positive, acceptors negative. */
export function core(
  kit: Kit,
  sign: 1 | -1,
  radius = 0.16,
  parent?: THREE.Object3D,
) {
  return kit.ion(
    sign > 0 ? "+" : "−",
    sign > 0 ? SOLID.donor : SOLID.acceptor,
    radius,
    parent,
  );
}

const zigzag = (u: number) => 2 * Math.abs(2 * wrap(u) - 1) - 1;
/** Restless place of one free particle inside a box. */
export function roam(
  i: number,
  t: number,
  [x, y, z]: V3,
  [w, h, d]: V3,
  speed = 1,
): V3 {
  const pace = (salt: number) => 0.035 + 0.06 * noise(i, salt);
  return [
    x + (w / 2) * zigzag(noise(i, 1) + t * speed * pace(4)),
    y + (h / 2) * zigzag(noise(i, 2) + t * speed * pace(5)),
    z + (d / 2) * zigzag(noise(i, 3) + t * speed * pace(6)),
  ];
}

export interface Bond {
  middle: V3;
  way: V3;
  pair: THREE.Object3D[];
  /** Column and row of the atom at its left or lower end. */
  from: [number, number];
  upright: boolean;
}
/** Flat picture of a crystal: atoms with four bonds of two electrons each. */
export function sheet(
  kit: Kit,
  cols: number,
  rows: number,
  gap: number,
  [x0, y0]: [number, number],
  radius = 0.25,
) {
  const at = (c: number, r: number): V3 => [
    x0 + (c - (cols - 1) / 2) * gap,
    y0 + (r - (rows - 1) / 2) * gap,
    0,
  ];
  const line = kit.material(SOLID.bond);
  const atoms: THREE.Group[][] = [];
  const bonds: Bond[] = [];
  const strip = ([x, y]: V3, [dx, dy]: V3, length: number) => {
    for (const side of [-1, 1]) {
      const bar = kit.box(
        dx ? [length, 0.025, 0.025] : [0.025, length, 0.025],
        line,
        [x + dy * side * 0.075, y + dx * side * 0.075, -0.02],
      );
      bar.userData.lift = -0.4;
    }
  };
  for (let c = 0; c < cols; c++) {
    atoms.push([]);
    for (let r = 0; r < rows; r++) {
      const here = at(c, r);
      const atom = kit.ion("Si", SOLID.silicon, radius);
      atom.position.set(...here);
      atoms[c].push(atom);
      for (const way of [
        [1, 0, 0],
        [0, 1, 0],
      ] as V3[]) {
        const inside = way[0] ? c < cols - 1 : r < rows - 1;
        const middle: V3 = [
          here[0] + (way[0] * gap) / 2,
          here[1] + (way[1] * gap) / 2,
          0,
        ];
        if (inside) {
          strip(middle, way, gap);
          const pair = [0, 1].map(() => {
            const ball = kit.electron();
            ball.scale.setScalar(0.72);
            return ball;
          });
          bonds.push({ middle, way, pair, from: [c, r], upright: way[1] > 0 });
        } else
          strip(
            [
              middle[0] - way[0] * gap * 0.14,
              middle[1] - way[1] * gap * 0.14,
              0,
            ],
            way,
            gap * 0.7,
          );
        const first = way[0] ? c === 0 : r === 0;
        if (first)
          strip(
            [here[0] - way[0] * gap * 0.36, here[1] - way[1] * gap * 0.36, 0],
            way,
            gap * 0.7,
          );
      }
    }
  }
  /** The two electrons of each bond shuttle a little between the atoms. */
  const shake = (t: number) =>
    bonds.forEach(({ middle, way, pair }, i) =>
      pair.forEach((ball, k) => {
        const side = k ? 1 : -1;
        const go = side * 0.11 + 0.035 * Math.sin(t * 2.2 + i * 1.7 + k);
        ball.position.set(
          middle[0] + way[0] * go + way[1] * side * 0.075,
          middle[1] + way[1] * go + way[0] * side * 0.075,
          0.05,
        );
      }),
    );
  shake(0);
  return { at, atoms, bonds, shake };
}

/** Diode as its symbol: a triangle that points to a bar, along x. */
export function diode(
  kit: Kit,
  at: V3,
  { size = 1, turn = 0, parent = undefined as THREE.Object3D | undefined } = {},
) {
  const group = kit.group(at, parent);
  group.scale.setScalar(size);
  group.rotation.z = turn;
  const paint = kit.material("#C0222E");
  const wedge = new THREE.Shape([
    new THREE.Vector2(-0.3, 0.32),
    new THREE.Vector2(-0.3, -0.32),
    new THREE.Vector2(0.28, 0),
  ]);
  const body = kit.mesh(
    new THREE.ExtrudeGeometry(wedge, { depth: 0.22, bevelEnabled: false }),
    paint,
    [0, 0, -0.11],
    group,
  );
  body.userData.lift = 0.1;
  const bar = kit.box(
    [0.08, 0.68, 0.24],
    kit.material("#1F2937"),
    [0.32, 0, 0],
    group,
  );
  bar.userData.lift = 0.15;
  const glow = kit.halo("#FBBF24", 1.7, [0, 0, -0.1], group);
  glow.userData.lift = -0.5;
  const cold = new THREE.Color("#94A3B8");
  const warm = new THREE.Color("#C0222E");
  return {
    group,
    /** 0 blocks, 1 conducts well. */
    set(share: number) {
      paint.color.copy(cold).lerp(warm, Math.min(1, share * 1.4));
      glow.material.opacity = 0.7 * Math.min(1, share);
    },
  };
}

/** Battery whose poles can be exchanged without a jump. */
export function source(kit: Kit, at: V3, size = 1) {
  const forward = cell(kit, at, { size });
  const backward = kit.group(at);
  cell(kit, [0, 0, 0], { size, flip: true }, backward);
  // The signs of the turned battery are at its back, so they are written again.
  kit.text(
    "+",
    0.62 * size,
    "#ffffff",
    [-0.47 * size, 0, 0.34 * size],
    backward,
  );
  kit.text("−", 0.62 * size, "#ffffff", [0.4 * size, 0, 0.34 * size], backward);
  return (positiveRight: boolean) => {
    forward.visible = positiveRight;
    backward.visible = !positiveRight;
  };
}

/** Slab of a band diagram with thin lines for its many levels. */
export function band(
  kit: Kit,
  [x, y, z]: V3,
  [w, h, d]: V3,
  color: string,
  parent?: THREE.Object3D,
) {
  const group = kit.group([x, y, z], parent);
  const slab = kit.box(
    [w, h, d],
    kit.material(color, { opacity: 0.24 }),
    [0, 0, 0],
    group,
  );
  slab.userData.lift = -1;
  const ink = kit.material(color);
  const count = Math.max(2, Math.round(h / 0.16));
  for (let i = 0; i <= count; i++)
    kit.box(
      [w, 0.018, 0.02],
      ink,
      [0, -h / 2 + (h * i) / count, d / 2],
      group,
    ).userData.lift = -0.6;
  return group;
}
