import * as THREE from "three";
import {
  smooth,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";

/** One colour per element, used in every Biomolecules model. */
export const ATOM = {
  C: "#434B57",
  H: "#E9EEF4",
  O: "#DB3A35",
  N: "#2F6FE0",
  P: "#E08A1E",
  R: "#2E9E5B",
  gold: "#E9B21E",
  water: "#3FA7E8",
};
const INK: Record<string, string> = { H: "#334155" };

export const mix = (a: V3, b: V3, u: number): V3 => [
  a[0] + (b[0] - a[0]) * u,
  a[1] + (b[1] - a[1]) * u,
  a[2] + (b[2] - a[2]) * u,
];
export const add = (a: V3, b: V3): V3 => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];

/** Labelled ball for an atom or a small group such as OH. */
export function atom(
  kit: Kit,
  text: string,
  parent?: THREE.Object3D,
  radius?: number,
  color?: string,
) {
  const element = text[0];
  const size = radius ?? (text === "H" ? 0.14 : text.length > 3 ? 0.33 : 0.21);
  const fill = color ?? ATOM[element as keyof typeof ATOM] ?? ATOM.C;
  return kit.ion(
    text,
    fill,
    size,
    parent,
    color ? "#ffffff" : (INK[element] ?? "#ffffff"),
  );
}

/** Shows an object at a given size, or hides it when the size is nearly zero. */
export function grow(object: THREE.Object3D, size: number) {
  object.visible = size > 0.02;
  object.scale.setScalar(Math.max(0.001, size));
}

const UP = new THREE.Vector3(0, 1, 0);

/** Stick between two moving points, single or double. */
export function bond(
  kit: Kit,
  parent?: THREE.Object3D,
  color = "#94A0AF",
  radius = 0.055,
) {
  const material = kit.material(color, { roughness: 0.4 });
  const geometry = new THREE.CylinderGeometry(radius, radius, 1, 10);
  const sticks = [0, 1].map(() =>
    kit.mesh(geometry, material, [0, 0, 0], parent),
  );
  // Sticks sit behind the balls they join when drawn without a graphics card.
  sticks.forEach((stick) => {
    stick.userData.lift = -0.4;
    stick.visible = false;
  });
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const along = new THREE.Vector3();
  const side = new THREE.Vector3();
  return {
    material,
    set(
      from: V3 | THREE.Vector3,
      to: V3 | THREE.Vector3,
      visible = true,
      double = false,
    ) {
      if (from instanceof THREE.Vector3) a.copy(from);
      else a.set(...from);
      if (to instanceof THREE.Vector3) b.copy(to);
      else b.set(...to);
      along.subVectors(b, a);
      const length = along.length();
      sticks.forEach((stick, i) => {
        stick.visible = visible && length > 0.02 && (i === 0 || double);
        if (!stick.visible) return;
        stick.position.addVectors(a, b).multiplyScalar(0.5);
        if (double) {
          side.set(-along.y, along.x, 0);
          if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
          side.normalize().multiplyScalar((i ? 1 : -1) * radius * 1.45);
          stick.position.add(side);
        }
        stick.scale.y = length;
        stick.quaternion.setFromUnitVectors(UP, side.copy(along).normalize());
      });
    },
  };
}

/** Dotted line for hydrogen bonds. */
export function dots(
  kit: Kit,
  count: number,
  color: string,
  parent?: THREE.Object3D,
  radius = 0.035,
) {
  const geometry = new THREE.SphereGeometry(radius, 8, 6);
  const material = kit.material(color);
  const items = Array.from({ length: count }, () =>
    kit.mesh(geometry, material, [0, 0, 0], parent),
  );
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  return (from: V3 | THREE.Vector3, to: V3 | THREE.Vector3, visible = true) => {
    if (from instanceof THREE.Vector3) a.copy(from);
    else a.set(...from);
    if (to instanceof THREE.Vector3) b.copy(to);
    else b.set(...to);
    items.forEach((item, i) => {
      item.visible = visible;
      item.position.lerpVectors(a, b, (i + 1) / (count + 1));
    });
  };
}

/** Soft gold halo that marks the atom being discussed. */
export function halo(
  kit: Kit,
  radius = 0.42,
  parent?: THREE.Object3D,
  color = "#FFC93C",
) {
  const ball = kit.mesh(
    new THREE.SphereGeometry(radius, 18, 12),
    kit.material(color, { opacity: 0.34 }),
    [0, 0, 0],
    parent,
  );
  ball.renderOrder = 5;
  return (at: V3, visible: boolean, t: number) => {
    ball.visible = visible;
    ball.position.set(...at);
    ball.scale.setScalar(1 + 0.07 * Math.sin(t * 3));
  };
}

/**
 * Haworth ring lying flat, seen from the front and slightly above.
 * The ring oxygen is at the back, so C-1 (or C-2 of fructose) is on the right.
 */
export const SIX: V3[] = [
  [1, 0, 0], // C1
  [0.5, 0, 0.87], // C2
  [-0.5, 0, 0.87], // C3
  [-1, 0, 0], // C4
  [-0.5, 0, -0.87], // C5
  [0.5, 0, -0.87], // O
];
export const FIVE: V3[] = [
  [0.95, 0, -0.31], // C2 of fructose, C1′ of ribose
  [0.59, 0, 0.81],
  [-0.59, 0, 0.81],
  [-0.95, 0, -0.31],
  [0, 0, -1], // O
];

export interface Arm {
  /** Ring position that carries the group. */
  on: number;
  up: boolean;
  text: string;
}

/** Builds a ring with its groups. Returns the group balls keyed "position:up|down". */
export function sugar(
  kit: Kit,
  at: V3,
  shape: V3[],
  first: number,
  arms: Arm[],
  size = 0.85,
  prime = "",
) {
  const group = kit.group(at);
  const last = shape.length - 1;
  const points = shape.map(([x, y, z]): V3 => [x * size, y * size, z * size]);
  points.forEach((point, i) => {
    const ball = atom(
      kit,
      i === last ? "O" : `C${first + i}${prime}`,
      group,
      prime ? 0.21 : 0.17,
    );
    ball.position.set(...point);
    bond(kit, group, "#7B8796", 0.07).set(
      point,
      points[(i + 1) % points.length],
    );
  });
  const reach = (arm: Arm): V3 =>
    add(points[arm.on], [0, arm.up ? 0.62 : -0.62, 0]);
  const held = new Map(
    arms.map((arm) => {
      const ball = atom(kit, arm.text, group);
      ball.position.set(...reach(arm));
      const stick = bond(kit, group);
      stick.set(points[arm.on], reach(arm));
      return [
        `${arm.on}:${arm.up ? "up" : "down"}`,
        { ball, stick, from: points[arm.on], to: reach(arm) },
      ];
    }),
  );
  return { group, points, held };
}

/** Groups of D-glucose. D-galactose differs only at C-4. */
export const hexoseArms = (
  c4Up: boolean,
  c1Up?: boolean,
  skipC4 = false,
): Arm[] => [
  ...(c1Up === undefined ? [] : [{ on: 0, up: c1Up, text: "OH" }]),
  { on: 1, up: false, text: "OH" },
  { on: 2, up: true, text: "OH" },
  ...(skipC4 ? [] : [{ on: 3, up: c4Up, text: "OH" }]),
  { on: 4, up: true, text: "CH₂OH" },
];

/** Follows a target smoothly, for parts that change with the tour step. */
export function follower(start: number, speed = 4) {
  let value = start;
  return (target: number, dt: number) => {
    value += (target - value) * (1 - Math.exp(-Math.max(dt, 0.016) * speed));
    return value;
  };
}
export { smooth };
