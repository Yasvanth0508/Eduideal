import * as THREE from "three";
import { ATOM } from "../../biomolecules/3d-models/mol";
import type { Kit } from "../../electrochemistry/3d-models/kit";

/* Groups such as OH, NO₂ or COOH as simple atoms. An alkyl group is one ball
   with its formula, and hydrogen sits directly on its atom without a stick. */

interface Twig {
  text: string;
  /** Double or triple bond to the atom before. */
  order?: 2 | 3;
  twigs?: Twig[];
}
const H: Twig = { text: "H" };
const O2: Twig = { text: "O", order: 2 };
const OH: Twig = { text: "O", twigs: [H] };
const CH3: Twig = { text: "CH₃" };

/** The first atom of each group is the one that forms the bond. */
const GROUPS: Record<string, Twig> = {
  OH: OH,
  HO: OH,
  "H₂O": { text: "O", twigs: [H, H] },
  "OH₂": { text: "O", twigs: [H, H] },
  "H₃O⁺": { text: "O", twigs: [H, H, H] },
  NH: { text: "N", twigs: [H] },
  "NH₂": { text: "N", twigs: [H, H] },
  "H₂N": { text: "N", twigs: [H, H] },
  "NH₃": { text: "N", twigs: [H, H, H] },
  "NO₂": { text: "N", twigs: [O2, { text: "O" }] },
  CN: { text: "C", twigs: [{ text: "N", order: 3 }] },
  CO: { text: "C", twigs: [{ text: "O", order: 3 }] },
  "SO₄": {
    text: "O",
    twigs: [{ text: "S", twigs: [O2, O2, { text: "O" }] }],
  },
  CHO: { text: "C", twigs: [O2, H] },
  COOH: { text: "C", twigs: [O2, OH] },
  "COCH₃": { text: "C", twigs: [O2, CH3] },
  "CH₂OH": { text: "CH₂", twigs: [OH] },
  "OCH₃": { text: "O", twigs: [CH3] },
  "OC₂H₅": { text: "O", twigs: [{ text: "C₂H₅" }] },
  "CH₃COOH": { text: "CH₃", twigs: [{ text: "C", twigs: [O2, OH] }] },
  /** Bonded through its oxygen, as in an anhydride. */
  "CH₃COO": { text: "O", twigs: [{ text: "C", twigs: [O2, CH3] }] },
  "CH₃COO⁻": {
    text: "CH₃",
    twigs: [{ text: "C", twigs: [O2, { text: "O" }] }],
  },
};
export const isGroup = (text: string) => text in GROUPS;
/** Atom of a group that forms the bond. */
export const firstAtom = (text: string) => GROUPS[text]?.text ?? text;

const COLOR: Record<string, string> = {
  C: ATOM.C,
  H: ATOM.H,
  O: ATOM.O,
  N: ATOM.N,
  S: "#D09A10",
};
const SIZE: Record<string, number> = {
  H: 0.155,
  C: 0.25,
  O: 0.27,
  N: 0.27,
  S: 0.29,
};
/** Balls that carry a formula, such as CH₃, are a little larger. */
const sizeOf = (text: string) => SIZE[text] ?? 0.33;
/** Hydrogen touches its atom. Other atoms leave a short piece of the bond. */
const reachOf = (from: string, to: string) =>
  to === "H" ? sizeOf(from) + 0.05 : sizeOf(from) + sizeOf(to) + 0.08;

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);
const turnAround = (angle: number) => (angle * Math.PI) / 180;

/** Directions of the free places around an atom, away from its bonds. */
function places(
  bonds: THREE.Vector3[],
  twigs: Twig[],
  linear: boolean,
): THREE.Vector3[] {
  const many = twigs.length;
  const flat = twigs.some(({ order }) => order === 2) && many === 2;
  if (!bonds.length) {
    if (many === 1)
      return [twigs[0].twigs ? X.clone() : new THREE.Vector3(-0.78, 0.62, 0)];
    if (many === 2)
      return [-1, 1].map((s) => new THREE.Vector3(s * 0.79, -0.61, 0));
    return twigs.map((_, i) => {
      const angle = turnAround(90 + (i * 360) / many);
      return new THREE.Vector3(
        0.92 * Math.cos(angle),
        -0.38,
        0.92 * Math.sin(angle),
      ).normalize();
    });
  }
  const out = new THREE.Vector3();
  for (const bond of bonds) out.sub(bond);
  const across = new THREE.Vector3();
  if (bonds.length > 1) across.crossVectors(bonds[0], bonds[1]);
  if (across.lengthSq() < 0.02) across.copy(Z);
  across.normalize();
  if (out.lengthSq() < 0.05)
    out
      .copy(Math.abs(bonds[0].y) > 0.7 ? X : Y)
      .cross(across)
      .cross(across);
  out.normalize();
  if (many === 1) {
    if (linear || bonds.length === 3) return [out];
    if (bonds.length === 2) return [out];
  }
  if (bonds.length === 2 && many === 2)
    return [1, -1].map((s) =>
      out
        .clone()
        .multiplyScalar(0.58)
        .addScaledVector(across, s * 0.815),
    );
  // One bond: the free places stand around the axis like an open umbrella.
  const up = Y.clone().addScaledVector(out, -Y.dot(out));
  if (up.lengthSq() < 0.08) up.copy(X).addScaledVector(out, -X.dot(out));
  up.normalize();
  const front = new THREE.Vector3().crossVectors(out, up);
  if (front.z < 0) front.negate();
  const angles = flat
    ? [0, 180]
    : many === 1
      ? [0]
      : many === 2
        ? [30, 150]
        : [0, 125, 235];
  // Three atoms stand a little closer together, so the first atom stays in view.
  const lean = turnAround(flat ? 60 : many === 3 ? 62 : 70.5);
  return angles.map((angle) =>
    out
      .clone()
      .multiplyScalar(Math.cos(lean))
      .addScaledVector(up, Math.sin(lean) * Math.cos(turnAround(angle)))
      .addScaledVector(front, Math.sin(lean) * Math.sin(turnAround(angle))),
  );
}

interface Branch {
  twig: Twig;
  ball: THREE.Object3D;
  sticks: THREE.Mesh[];
  way: THREE.Vector3;
  next: Branch[];
}

/**
 * Builds a group. `face` turns its atoms away from the given bonds, which are
 * unit vectors from the first atom to its neighbours.
 */
export function group(
  kit: Kit,
  text: string,
  options: {
    parent?: THREE.Object3D;
    /** Colour of the carbon atoms, to follow one of them. */
    color?: string;
    /** Colour of the first atom only, for example the O of water. */
    first?: string;
    scale?: number;
  } = {},
) {
  const root = GROUPS[text];
  const { parent, color, first, scale = 1 } = options;
  const paint = (name: string) =>
    name === "C" ? (color ?? ATOM.C) : (COLOR[name] ?? ATOM.C);
  const rod = new THREE.CylinderGeometry(0.052 * scale, 0.052 * scale, 1, 9);
  const steel = kit.material("#94A0AF", { roughness: 0.4 });
  const core = kit.ion(
    root.text,
    first ?? paint(root.text),
    sizeOf(root.text) * scale,
    parent,
  );
  const grow = (twigs: Twig[] = []): Branch[] =>
    twigs.map((twig) => ({
      twig,
      ball: kit.ion(
        twig.text,
        paint(twig.text),
        sizeOf(twig.text) * scale,
        core,
        twig.text === "H" ? "#334155" : "#ffffff",
      ),
      sticks: Array.from(
        { length: twig.text === "H" ? 0 : (twig.order ?? 1) },
        () => {
          const stick = kit.mesh(rod, steel, [0, 0, 0], core);
          stick.userData.lift = -0.3;
          return stick;
        },
      ),
      way: new THREE.Vector3(),
      next: grow(twig.twigs),
    }));
  const branches = grow(root.twigs);
  const side = new THREE.Vector3();
  const set = (
    list: Branch[],
    from: string,
    start: THREE.Vector3,
    bonds: THREE.Vector3[],
    follow: number,
  ) => {
    const ways = places(
      bonds,
      list.map(({ twig }) => twig),
      list.some(({ twig }) => twig.order === 3),
    );
    list.forEach(({ twig, ball, sticks, way, next }, i) => {
      if (way.lengthSq() < 0.1) way.copy(ways[i]);
      else way.lerp(ways[i], follow).normalize();
      const reach = reachOf(from, twig.text) * scale;
      ball.position.copy(start).addScaledVector(way, reach);
      side.set(-way.y, way.x, 0);
      if (side.lengthSq() < 0.01) side.set(1, 0, 0);
      side.normalize();
      sticks.forEach((stick, k) => {
        stick.position
          .copy(start)
          .addScaledVector(way, reach / 2)
          .addScaledVector(side, (k - (sticks.length - 1) / 2) * 0.13 * scale);
        stick.scale.set(1, reach, 1);
        stick.quaternion.setFromUnitVectors(Y, way);
      });
      if (next.length)
        set(
          next,
          twig.text,
          ball.position.clone(),
          [way.clone().negate()],
          follow,
        );
    });
  };
  const face = (bonds: THREE.Vector3[] = [], follow = 1) =>
    set(branches, root.text, new THREE.Vector3(), bonds, follow);
  face();
  return {
    ball: core,
    face,
    /** Directions of the atoms next to the first one. */
    ways: () => branches.map(({ way }) => way),
    radius: sizeOf(root.text) * scale,
  };
}

/** Molecule of acetic acid, or its ion with the charge on the oxygen side. */
export function acetic(
  kit: Kit,
  ion: boolean,
  scale: number,
  parent?: THREE.Object3D,
) {
  const holder = kit.group([0, 0, 0], parent);
  const { ball } = group(kit, ion ? "CH₃COO⁻" : "CH₃COOH", {
    parent: holder,
    scale,
  });
  ball.position.x = -0.42 * scale;
  if (ion) {
    const sign = kit.ion("−", "#1D4ED8", 0.13 * scale, holder);
    sign.position.set(0.86 * scale, 0.36 * scale, 0.1);
  }
  return holder;
}

/**
 * Ligand with its real atoms. The donor atom always points to the metal, which
 * stands at the origin of the parent.
 */
export function ligand(
  kit: Kit,
  text: string,
  color: string,
  radius: number,
  parent?: THREE.Object3D,
  /** Place of the bonded atom, when it is not the origin. */
  to: [number, number, number] = [0, 0, 0],
): THREE.Object3D {
  if (!kit.studio || !isGroup(text))
    return kit.ion(text, color, radius, parent);
  const { ball, face } = group(kit, text, {
    parent,
    color,
    first: text === "H₂O" ? color : undefined,
    scale: Math.max(0.84, radius / 0.36),
  });
  const inward = new THREE.Vector3();
  kit.before.push(() => {
    if (!ball.visible) return;
    inward.set(...to).sub(ball.position);
    if (inward.lengthSq() > 1e-6) face([inward.clone().normalize()], 0.4);
  });
  return ball;
}
