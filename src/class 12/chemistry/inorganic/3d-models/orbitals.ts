import * as THREE from "three";
import {
  smooth,
  wrap,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { grow, mix } from "../../biomolecules/3d-models/mol";

export const UP = "#2563EB";
export const DOWN = "#DB2777";
export const D_BOX = "#2F6FE0";
export const S_BOX = "#E9A20B";
export const PROTON = "#C0222E";

/** The 3d series, in order. Unpaired counts only the 3d electrons. */
export const SERIES = [
  { x: "Sc", z: 21, d: 1, s: 2, color: "#8FA3B8" },
  { x: "Ti", z: 22, d: 2, s: 2, color: "#8496AB" },
  { x: "V", z: 23, d: 3, s: 2, color: "#6F8FA8" },
  { x: "Cr", z: 24, d: 5, s: 1, color: "#5F9A8C" },
  { x: "Mn", z: 25, d: 5, s: 2, color: "#A2788F" },
  { x: "Fe", z: 26, d: 6, s: 2, color: "#8A6A55" },
  { x: "Co", z: 27, d: 7, s: 2, color: "#5673B8" },
  { x: "Ni", z: 28, d: 8, s: 2, color: "#6E9B62" },
  { x: "Cu", z: 29, d: 10, s: 1, color: "#C8713A" },
  { x: "Zn", z: 30, d: 10, s: 2, color: "#71839B" },
];
export const unpaired = (d: number) => (d > 5 ? 10 - d : d);

/** Electron drawn as an arrow, so its spin is always visible. */
export function spinArrow(
  kit: Kit,
  up: boolean,
  parent?: THREE.Object3D,
  size = 1,
  color = up ? UP : DOWN,
) {
  const holder = kit.group([0, 0, 0], parent);
  const body = kit.group([0, 0, 0], holder);
  body.scale.setScalar(size);
  if (!up) body.rotation.z = Math.PI;
  const paint = kit.material(color, { roughness: 0.4 });
  kit.cylinder(0.042, 0.3, paint, [0, -0.07, 0], body);
  kit.mesh(new THREE.ConeGeometry(0.11, 0.19, 14), paint, [0, 0.16, 0], body);
  return holder;
}

/** Row of orbital boxes. Returns the place of an electron in a box. */
export function boxes(
  kit: Kit,
  {
    at: [x, y, z],
    count = 5,
    size = 0.6,
    color = D_BOX,
    gap = 1.1,
    parent,
  }: {
    at: V3;
    count?: number;
    size?: number;
    color?: string;
    gap?: number;
    parent?: THREE.Object3D;
  },
) {
  const edge = new THREE.MeshBasicMaterial({ color });
  const face = new THREE.MeshBasicMaterial({ color: "#F8FAFC" });
  const middle = (i: number) => x + (i - (count - 1) / 2) * size * gap;
  for (let i = 0; i < count; i++) {
    const back = kit.box([size, size, 0.05], edge, [middle(i), y, z], parent);
    back.userData.lift = -4;
    const inner = kit.box(
      [size * 0.88, size * 0.88, 0.05],
      face,
      [middle(i), y, z + 0.02],
      parent,
    );
    inner.userData.lift = -3;
  }
  return (i: number, up: boolean): V3 => [
    middle(i) + (up ? -0.19 : 0.19) * size,
    y,
    z + 0.12,
  ];
}

/** Hund's rule: one electron in every box first, then pairs. */
export const hund = (electrons: number, count = 5): [number, boolean][] =>
  Array.from({ length: electrons }, (_, i) => [i % count, i < count]);

export interface Spin {
  up: boolean;
  color?: string;
  /** One place per key frame, 0 when it has left. */
  at: (V3 | 0)[];
}
/** Electrons that glide between orbitals as the reaction moves on. */
export function spins(
  kit: Kit,
  list: Spin[],
  size = 1,
  parent?: THREE.Object3D,
) {
  const arrows = list.map(({ up, color }) =>
    spinArrow(kit, up, parent, size, color),
  );
  return (u: number) => {
    const i = Math.max(0, Math.floor(u + 1e-6));
    const f = smooth(u - i, 0.05, 0.95);
    list.forEach(({ at }, k) => {
      const here = at[Math.min(i, at.length - 1)];
      const next = at[Math.min(i + 1, at.length - 1)];
      const from = here || next;
      const to = next || here;
      if (!from || !to) {
        grow(arrows[k], 0);
        return;
      }
      const [x, y, z] = mix(from, to, f);
      const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
      arrows[k].position.set(x, y, z + far * 0.2 * Math.sin(Math.PI * f));
      grow(arrows[k], here ? (next ? 1 : 1 - f) : f);
    });
  };
}

/** Value that changes from one key frame to the next. */
export const between = (values: number[], u: number) => {
  const i = Math.min(values.length - 1, Math.max(0, Math.floor(u + 1e-6)));
  const next = values[Math.min(i + 1, values.length - 1)];
  return values[i] + (next - values[i]) * smooth(u - i, 0.05, 0.95);
};
/** Colour that changes from one key frame to the next. */
export const shade = (colors: string[], u: number) => {
  const i = Math.min(colors.length - 1, Math.max(0, Math.floor(u + 1e-6)));
  const next = colors[Math.min(i + 1, colors.length - 1)];
  return new THREE.Color(colors[i]).lerp(
    new THREE.Color(next),
    smooth(u - i, 0.05, 0.95),
  );
};

/** Ball that can change size and colour. */
export function blob(
  kit: Kit,
  text: string,
  color: string,
  radius: number,
  place: V3,
  parent?: THREE.Object3D,
) {
  const group = kit.group(place, parent);
  const material = kit.material(color, { roughness: 0.3 });
  const ball = kit.mesh(
    new THREE.SphereGeometry(1, 26, 18),
    material,
    [0, 0, 0],
    group,
  );
  const word = text
    ? kit.text(text, Math.min(0.8, radius * 1.8), "#ffffff", [0, 0, 0], group)
    : null;
  const set = (size: number, paint?: THREE.Color) => {
    ball.scale.setScalar(size);
    if (word) word.plane.position.z = size * 1.03;
    if (paint) material.color.copy(paint);
  };
  set(radius);
  return { group, set };
}

/** Flat ring that marks a shell, seen from the front. */
export function shell(
  kit: Kit,
  color: string,
  count: number,
  dot = 0.085,
  parent?: THREE.Object3D,
) {
  const group = kit.group([0, 0, 0], parent);
  const ring = kit.mesh(
    new THREE.TorusGeometry(1, 0.016, 6, 56),
    kit.material(color, { roughness: 0.5 }),
    [0, 0, 0],
    group,
  );
  ring.userData.lift = -2;
  const items = Array.from({ length: count }, () =>
    kit.ion("", color, dot, group),
  );
  return {
    group,
    set(radius: number, shown: number, t: number, speed = 0.12) {
      ring.scale.set(radius, radius, 1);
      items.forEach((item, i) => {
        grow(item, Math.max(0, Math.min(1, shown - i)));
        const slots = Math.max(1, Math.ceil(shown - 0.001));
        const angle = (wrap(i / slots + t * speed) + 0.03) * Math.PI * 2;
        item.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          0.03,
        );
      });
    },
  };
}

/** Bars that stand on a zero line or hang below it. */
export function signed(
  kit: Kit,
  items: { name: string; value: string; size: number; color: string }[],
  { gap = 0.86, zero = 3, scale = 1.5, width = 0.46, x = 0 } = {},
) {
  const wide = (items.length - 1) * gap;
  kit.box([wide + gap + 0.5, 0.05, 0.7], kit.material("#475569"), [x, zero, 0]);
  kit.label("0 V", [x - wide / 2 - gap / 2 - 0.1, zero + 0.55, 0.3]);
  const bars = items.map(({ name, value, size, color }, i) => {
    const place = x - wide / 2 + i * gap;
    const way = Math.sign(size) || 1;
    const bar = kit.box(
      [width, 1, 0.46],
      kit.material(color, { roughness: 0.4 }),
      [place, zero, 0],
    );
    const under: V3 = [place, zero - way * 0.24, 0.4];
    const end: V3 = [place, zero + size * scale + way * 0.22, 0.3];
    // Close bars carry plain text, so names never overlap on a phone.
    if (gap < 1) {
      kit.text(name, gap, color, under);
      kit.text(value, gap * 0.95, "#334155", end);
    } else {
      kit.label(name, under, { tone: color });
      kit.label(value, end);
    }
    return { bar, height: size * scale };
  });
  return (grown = 1) =>
    bars.forEach(({ bar, height }) => {
      const now = height * Math.max(0.01, grown);
      bar.scale.y = Math.abs(now);
      bar.position.y = zero + now / 2;
    });
}

/** Six water molecules that gather around an ion. */
export function waterShell(
  kit: Kit,
  count: number,
  color: string,
  parent?: THREE.Object3D,
) {
  const items = Array.from({ length: count }, () =>
    kit.ion("", color, 0.17, parent),
  );
  return (near: number, radius: number, t = 0) =>
    items.forEach((item, i) => {
      const angle = ((i + 0.25) / count) * Math.PI * 2 + t * 0.2;
      const far = radius + (1 - near) * 1.4;
      item.position.set(
        Math.cos(angle) * far,
        Math.sin(angle) * far,
        i % 2 ? 0.2 : -0.12,
      );
      grow(item, near);
    });
}
