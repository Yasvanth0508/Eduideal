import * as THREE from "three";
import type { Kit, V3 } from "../../electrochemistry/3d-models/kit";
import { bond } from "../../biomolecules/3d-models/mol";
import { ligand } from "../../organic/3d-models/groups";
import {
  a,
  at,
  ATOM,
  HUE,
  type Atom,
  type Parts,
  type Tag,
} from "../../organic/3d-models/shapes";

export const CO3 = "#C2557A";
/** Central metals. */
export const M = {
  Co: ["Co", CO3, 0.46],
  Fe: ["Fe", "#B4653A", 0.46],
  Ni: ["Ni", "#5E8F54", 0.46],
  Cu: ["Cu", "#C8713A", 0.46],
  Cr: ["Cr", "#7A5FB5", 0.46],
  Pt: ["Pt", "#7D8794", 0.46],
  Ag: ["Ag", "#8493A8", 0.46],
  Ti: ["Ti", "#9333C8", 0.46],
  Mn: ["Mn", "#A2788F", 0.46],
  Zn: ["Zn", "#71839B", 0.46],
  Mg: ["Mg", "#4F8A7B", 0.46],
} satisfies Record<string, Tag>;
/** Ligands. */
export const LIG = {
  NH3: ["NH₃", "#2F6FE0", 0.36],
  H2O: ["H₂O", ATOM.water, 0.36],
  Cl: ["Cl", HUE.Cl, 0.36],
  CN: ["CN", "#0D9488", 0.34],
  CO: ["CO", "#434B57", 0.34],
  F: ["F", HUE.F, 0.3],
  Br: ["Br", HUE.Br, 0.38],
  I: ["I", HUE.I, 0.4],
  N: ["N", "#2F6FE0", 0.27],
  O: ["O", ATOM.O, 0.27],
} satisfies Record<string, Tag>;
/** Carbon arm of a chelating ligand. */
export const ARM = "#6B7482";
export const EDGE = "#E9A20B";

/** Directions of the ligands. Octahedral: top, bottom, right, left, front, back. */
export const DIRS = {
  linear: [
    [-1, 0, 0],
    [1, 0, 0],
  ],
  tetra: [
    [0, 1, 0],
    [0.943, -0.333, 0],
    [-0.471, -0.333, 0.816],
    [-0.471, -0.333, -0.816],
  ],
  square: [
    [-0.71, 0, 0.71],
    [0.71, 0, 0.71],
    [0.71, 0, -0.71],
    [-0.71, 0, -0.71],
  ],
  trigonal: [
    [0, 1, 0],
    [0, -1, 0],
    [1, 0, 0],
    [-0.5, 0, 0.866],
    [-0.5, 0, -0.866],
  ],
  octa: [
    [0, 1, 0],
    [0, -1, 0],
    [1, 0, 0],
    [-1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
  ],
} satisfies Record<string, V3[]>;

/** Turn that keeps every ligand of an octahedron in sight. */
export const TILT: [number, number] = [0.42, 0.52];
export const turn = ([x, y, z]: V3, [tx, ty] = TILT): V3 => {
  const x1 = x * Math.cos(ty) + z * Math.sin(ty);
  const z1 = z * Math.cos(ty) - x * Math.sin(ty);
  return [
    x1,
    y * Math.cos(tx) - z1 * Math.sin(tx),
    z1 * Math.cos(tx) + y * Math.sin(tx),
  ];
};
/** Point on a tilted complex whose centre is at x, y. */
export const spot = (
  dir: V3,
  far: number,
  [x, y]: [number, number] = [0, 0],
  tilt = TILT,
): V3 => {
  const [dx, dy, dz] = turn(dir, tilt);
  return at(x + dx * far, y + dy * far, dz * far);
};
/** The two carbon places of a chelate arm between two donor directions. */
export const arms = (from: V3, to: V3, out = 1.42): [V3, V3] =>
  [0.33, 0.67].map((u): V3 => {
    const x = from[0] + (to[0] - from[0]) * u;
    const y = from[1] + (to[1] - from[1]) * u;
    const z = from[2] + (to[2] - from[2]) * u;
    const size = Math.hypot(x, y, z);
    return [(x / size) * out, (y / size) * out, (z / size) * out];
  }) as [V3, V3];

export interface Pose {
  center?: [number, number];
  /** Distance of the ligands from the metal, one value or one for each. */
  far?: number | number[];
}
/**
 * A complex as atoms and bonds with one pose per key frame, for `reaction`.
 * Atoms are named id + "M" and id + index.
 */
export function complex(
  id: string,
  metal: Tag,
  ligands: Tag[],
  dirs: V3[],
  poses: Pose[],
  {
    orders = "1",
    tilt = TILT,
    color,
    more = {},
  }: {
    orders?: string | string[];
    tilt?: [number, number];
    color?: string;
    more?: Record<number, Partial<Atom>>;
  } = {},
): Parts {
  const atoms: Parts["atoms"] = {
    [`${id}M`]: a(
      metal[0],
      poses.map(({ center = [0, 0] }) => at(...center)),
      { color: metal[1], r: metal[2] },
    ),
  };
  const links: Parts["links"] = [];
  ligands.forEach(([text, tint, r], i) => {
    atoms[`${id}${i}`] = a(
      text,
      poses.map(({ center, far = 1.35 }) =>
        spot(dirs[i], Array.isArray(far) ? far[i] : far, center, tilt),
      ),
      { color: tint, r, ...more[i] },
    );
    links.push([
      `${id}M`,
      `${id}${i}`,
      Array.isArray(orders) ? orders[i] : orders,
      ...(color ? [color] : []),
    ] as Parts["links"][number]);
  });
  return { atoms, links };
}

/** A rigid complex that can be turned as one body. */
export function model(
  kit: Kit,
  {
    metal,
    ligands,
    dirs,
    far = 1.2,
    rings = [],
    place = [0, 0, 0],
    parent,
    stick = "#94A0AF",
    arm = ARM,
  }: {
    metal: Tag;
    ligands: Tag[];
    dirs: V3[];
    far?: number;
    /** Pairs of donor numbers joined by a two carbon arm. */
    rings?: [number, number][];
    place?: V3;
    parent?: THREE.Object3D;
    stick?: string;
    arm?: string;
  },
) {
  const group = kit.group(place, parent);
  const core = kit.ion(metal[0], metal[1], metal[2] ?? 0.46, group);
  const at3 = (dir: V3, size = far): V3 => [
    dir[0] * size,
    dir[1] * size,
    dir[2] * size,
  ];
  const balls = ligands.map(([text, color, r], i) => {
    const ball = ligand(kit, text, color, r ?? 0.34, group);
    ball.position.set(...at3(dirs[i]));
    bond(kit, group, stick, 0.06).set([0, 0, 0], at3(dirs[i]));
    return ball;
  });
  for (const [p, q] of rings) {
    const [c1, c2] = arms(dirs[p], dirs[q]).map((dir) => at3(dir));
    for (const c of [c1, c2]) kit.ion("", arm, 0.17, group).position.set(...c);
    const chain = [at3(dirs[p]), c1, c2, at3(dirs[q])];
    for (let i = 0; i < 3; i++)
      bond(kit, group, arm, 0.055).set(chain[i], chain[i + 1]);
  }
  return { group, core, balls };
}

/** Golden edges that show the polyhedron around the metal. */
export function edges(
  kit: Kit,
  dirs: V3[],
  far: number,
  parent: THREE.Object3D,
) {
  const near = Math.min(
    ...dirs.flatMap((p, i) =>
      dirs
        .slice(i + 1)
        .map((q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])),
    ),
  );
  const group = kit.group([0, 0, 0], parent);
  dirs.forEach((p, i) =>
    dirs.slice(i + 1).forEach((q) => {
      const long = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
      if (long < near * 1.3)
        bond(kit, group, EDGE, 0.028).set(
          [p[0] * far, p[1] * far, p[2] * far],
          [q[0] * far, q[1] * far, q[2] * far],
        );
    }),
  );
  return group;
}

/** Paint of an atom made by `reaction`, so its colour can change. */
export const paintOf = (ball: THREE.Object3D) =>
  (ball.children[0] as THREE.Mesh).material as THREE.MeshMatcapMaterial;
