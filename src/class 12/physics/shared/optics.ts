import * as THREE from "three";
import { clamp, mixColor, wrap, type Kit, type V3 } from "./lab";
import { string } from "./waves";

/** Point or direction in the plane of the picture. */
export type P = [x: number, y: number];
type Spot = P | V3;

/** Colours of light on the dark bench. */
export const RAY = {
  sun: "#FFD75E",
  red: "#FF5D5D",
  orange: "#FF9A3D",
  yellow: "#FFE14D",
  green: "#3EE787",
  cyan: "#3CDDF2",
  blue: "#4C9DFF",
  indigo: "#6C72FF",
  violet: "#B27BFF",
  white: "#EAF2FF",
  normal: "#A8B6CC",
  image: "#7FD4FF",
  glass: "#8CC8F8",
};
/** The seven colours of white light with their place between red and violet. */
export const RAINBOW = [
  RAY.red,
  RAY.orange,
  RAY.yellow,
  RAY.green,
  RAY.blue,
  RAY.indigo,
  RAY.violet,
];

export const rad = (degrees: number) => (degrees * Math.PI) / 180;
export const deg = (radians: number) => (radians * 180) / Math.PI;
export const along = (p: P, d: P, length: number): P => [
  p[0] + d[0] * length,
  p[1] + d[1] * length,
];
export const towards = (a: P, b: P): P => {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
};
export const direction = (degrees: number): P => [
  Math.cos(rad(degrees)),
  Math.sin(rad(degrees)),
];
const dot = (a: P, b: P) => a[0] * b[0] + a[1] * b[1];

/** Law of reflection. */
export const bounce = (d: P, n: P): P => {
  const part = 2 * dot(d, n);
  return [d[0] - part * n[0], d[1] - part * n[1]];
};
/** Snell's law from index `from` into index `into`. Null means total reflection. */
export function bend(d: P, n: P, from: number, into: number): P | null {
  const ratio = from / into;
  const side = dot(d, n) > 0 ? -1 : 1;
  const normal: P = [n[0] * side, n[1] * side];
  const cos = -dot(d, normal);
  const inside = 1 - ratio ** 2 * (1 - cos ** 2);
  if (inside < 0) return null;
  const push = ratio * cos - Math.sqrt(inside);
  return [ratio * d[0] + push * normal[0], ratio * d[1] + push * normal[1]];
}
/** Distance along a ray to the line through a and b. */
export function toLine(p: P, d: P, a: P, b: P) {
  const wall: P = [b[0] - a[0], b[1] - a[1]];
  const cross = d[0] * wall[1] - d[1] * wall[0];
  if (Math.abs(cross) < 1e-9) return Infinity;
  return ((a[0] - p[0]) * wall[1] - (a[1] - p[1]) * wall[0]) / cross;
}
/** Both distances along a ray to a circle, nearest first. */
export function toCircle(p: P, d: P, centre: P, radius: number): number[] {
  const x = p[0] - centre[0];
  const y = p[1] - centre[1];
  const half = x * d[0] + y * d[1];
  const inside = half ** 2 - (x ** 2 + y ** 2 - radius ** 2);
  if (inside < 0) return [];
  return [-half - Math.sqrt(inside), -half + Math.sqrt(inside)];
}
export interface Wall {
  a: P;
  b: P;
  /** A silvered or absorbing face: light never passes through it. */
  mirror?: boolean;
}
/** Follows a ray through a block of glass with straight faces. */
export function throughBlock(
  start: P,
  way: P,
  walls: Wall[],
  index: number,
  { outside = 1, reach = 8, most = 12, inside = false } = {},
) {
  const points: P[] = [start];
  const hits: { at: P; wall: number; total: boolean; angle: number }[] = [];
  let [p, d] = [start, way];
  let within = inside;
  for (let i = 0; i < most; i++) {
    let best = Infinity;
    let face = -1;
    walls.forEach(({ a, b }, k) => {
      const far = toLine(p, d, a, b);
      if (far < 1e-5 || far >= best) return;
      const at = along(p, d, far);
      const size = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
      const part = dot(
        [at[0] - a[0], at[1] - a[1]],
        [b[0] - a[0], b[1] - a[1]],
      );
      if (part < -1e-6 || part > size + 1e-6) return;
      best = far;
      face = k;
    });
    if (face < 0) break;
    p = along(p, d, best);
    points.push(p);
    const { a, b, mirror } = walls[face];
    const wall = towards(a, b);
    const normal: P = [-wall[1], wall[0]];
    const next = mirror
      ? null
      : bend(d, normal, within ? index : outside, within ? outside : index);
    hits.push({
      at: p,
      wall: face,
      total: !next,
      angle: deg(Math.acos(Math.min(1, Math.abs(dot(d, normal))))),
    });
    if (next) {
      d = next;
      within = !within;
    } else d = bounce(d, normal);
  }
  points.push(along(p, d, reach));
  return { points, hits, way: d, trapped: within };
}

const UP = new THREE.Vector3(0, 1, 0);
const spot = (p: Spot) => new THREE.Vector3(p[0], p[1], p[2] ?? 0);
const flat = (
  color: THREE.ColorRepresentation,
  options: THREE.MeshBasicMaterialParameters = {},
) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...options });

/** Glowing ray through any number of corners. `share` lets it run out slowly. */
export function beam(
  kit: Kit,
  color: string,
  {
    radius = 0.02,
    halo = 0.24,
    parts = 3,
    heads = true,
    lift = 0,
    parent = kit.root as THREE.Object3D,
  } = {},
) {
  const tube = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  const tip = new THREE.ConeGeometry(1, 1, 12);
  const core = flat(mixColor(color, "#ffffff", 0.32));
  const soft = flat(color, {
    transparent: true,
    opacity: halo,
    depthWrite: false,
  });
  const segments = Array.from({ length: parts }, () => {
    const part = {
      core: kit.mesh(tube, core, [0, 0, 0], parent),
      soft: kit.mesh(tube, soft, [0, 0, 0], parent),
      head: kit.mesh(tip, core, [0, 0, 0], parent),
    };
    part.core.userData.lift = lift + 0.02;
    part.soft.userData.lift = lift;
    part.head.userData.lift = lift + 0.04;
    part.core.visible = part.soft.visible = part.head.visible = false;
    return part;
  });
  const turn = new THREE.Quaternion();
  const draw = (points: Spot[], visible = true, share = 1) => {
    const corners = points.map(spot);
    const sizes = corners.slice(1).map((p, i) => p.distanceTo(corners[i]));
    let left = sizes.reduce((sum, size) => sum + size, 0) * clamp(share);
    segments.forEach((part, i) => {
      const length = Math.min(sizes[i] ?? 0, left);
      const shown = visible && length > 0.004;
      part.core.visible = shown;
      part.soft.visible = shown && halo > 0;
      part.head.visible = shown && heads && length > radius * 26;
      left -= length;
      if (!shown) return;
      const way = corners[i + 1].clone().sub(corners[i]).normalize();
      turn.setFromUnitVectors(UP, way);
      const middle = corners[i].clone().addScaledVector(way, length / 2);
      for (const [mesh, size] of [
        [part.core, radius],
        [part.soft, Math.min(radius * 3.2, radius + 0.045)],
      ] as const) {
        mesh.position.copy(middle);
        mesh.quaternion.copy(turn);
        mesh.scale.set(size, length, size);
      }
      part.head.position.copy(middle);
      part.head.quaternion.copy(turn);
      part.head.scale.set(radius * 3.6, radius * 10, radius * 3.6);
    });
  };
  return Object.assign(draw, {
    /** New colour and strength of the glow. */
    tint(next: THREE.ColorRepresentation, strength = halo) {
      soft.color.set(next);
      soft.opacity = strength;
      core.color.set(next).lerp(new THREE.Color("#ffffff"), 0.32);
    },
  });
}

/** Little packets of light that run along a path. */
export function sparks(
  kit: Kit,
  color: string,
  count = 3,
  size = 0.3,
  parent?: THREE.Object3D,
) {
  const items = Array.from({ length: count }, () => {
    const item = kit.halo(color, size, [0, 0, 0], parent);
    item.userData.lift = 0.2;
    item.visible = false;
    return item;
  });
  return (points: Spot[], phase: number, visible = true, share = 1) => {
    const corners = points.map(spot);
    const sizes = corners.slice(1).map((p, i) => p.distanceTo(corners[i]));
    const total = sizes.reduce((sum, value) => sum + value, 0);
    items.forEach((item, i) => {
      const u = wrap(phase + i / count);
      item.visible = visible && u < share;
      let rest = u * total;
      for (let k = 0; k < sizes.length; k++) {
        if (rest <= sizes[k] || k === sizes.length - 1) {
          item.position.lerpVectors(
            corners[k],
            corners[k + 1],
            sizes[k] ? Math.min(1, rest / sizes[k]) : 0,
          );
          break;
        }
        rest -= sizes[k];
      }
    });
  };
}

/** Dashed line: normals, extended rays and virtual light. */
export function dashes(
  kit: Kit,
  color: string,
  {
    radius = 0.013,
    count = 36,
    pitch = 0.2,
    parent = kit.root as THREE.Object3D,
  } = {},
) {
  const mesh = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(radius, radius, 1, 9, 1, true),
    flat(color),
    count,
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  parent.add(mesh);
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const size = new THREE.Vector3();
  const place = new THREE.Vector3();
  return (from: Spot, to: Spot, visible = true) => {
    const start = spot(from);
    const way = spot(to).sub(start);
    const length = way.length();
    mesh.visible = visible && length > 0.05;
    if (!mesh.visible) return;
    way.divideScalar(length);
    turn.setFromUnitVectors(UP, way);
    const number = Math.min(count, Math.max(1, Math.round(length / pitch)));
    const each = length / number;
    size.set(1, each * 0.58, 1);
    for (let i = 0; i < number; i++) {
      place.copy(start).addScaledVector(way, (i + 0.5) * each);
      mesh.setMatrixAt(i, matrix.compose(place, turn, size));
    }
    mesh.count = number;
    mesh.instanceMatrix.needsUpdate = true;
  };
}

/** Arc between two directions, for marking an angle. */
export function angle(
  kit: Kit,
  color: string,
  thickness = 0.018,
  parent?: THREE.Object3D,
) {
  const line = string(kit, color, thickness, parent);
  line.mesh.material = flat(color);
  line.mesh.userData.lift = 0.3;
  return (
    centre: P,
    radius: number,
    from: number,
    to: number,
    visible = true,
  ) => {
    const steps = 14;
    line.draw(
      Array.from({ length: steps + 1 }, (_, i): V3 => {
        const d = direction(from + ((to - from) * i) / steps);
        return [centre[0] + d[0] * radius, centre[1] + d[1] * radius, 0];
      }),
      visible && Math.abs(to - from) > 1.5,
    );
  };
}

/** Clear glass body with bright edges. */
export function crystal(
  kit: Kit,
  geometry: THREE.BufferGeometry,
  at: V3 = [0, 0, 0],
  {
    color = RAY.glass,
    opacity = 0.26,
    edge = "#CFE9FF",
    lift = 0,
    corner = 24,
    parent = kit.root as THREE.Object3D,
  } = {},
) {
  const group = kit.group(at, parent);
  const material = kit.material(color, { opacity, roughness: 0.05 });
  const body = kit.mesh(geometry, material, [0, 0, 0], group);
  body.userData.silhouette = true;
  body.userData.lift = lift;
  body.renderOrder = 3;
  const lines = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, corner),
    new THREE.LineBasicMaterial({
      color: edge,
      transparent: true,
      opacity: 0.8,
    }),
  );
  lines.renderOrder = 4;
  lines.userData.lift = lift + 0.05;
  group.add(lines);
  return {
    group,
    body,
    material,
    reshape(next: THREE.BufferGeometry) {
      body.geometry.dispose();
      body.geometry = next;
      lines.geometry.dispose();
      lines.geometry = new THREE.EdgesGeometry(next, corner);
    },
  };
}

/** Glass bar whose cross-section is a polygon. */
export function bar(points: P[], depth: number) {
  const shape = new THREE.Shape(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
  );
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
  }).translate(0, 0, -depth / 2);
}

/** How far a spherical face of curvature c has moved at the height y. */
export const sag = (c: number, y: number) =>
  (c * y * y) / (1 + Math.sqrt(Math.max(0, 1 - (c * y) ** 2)));

/** Thickness at the axis, so that the thinnest place is still glass. */
export const lensMiddle = (c1: number, c2: number, half: number) =>
  0.07 + Math.max(0, sag(c1, half) - sag(c2, half));

/** Lens round the x axis. c1 and c2 are 1/R with the usual signs. */
export function lensShape(c1: number, c2: number, half: number) {
  const middle = lensMiddle(c1, c2, half);
  const steps = 9;
  const profile: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) {
    const y = (half * i) / steps;
    profile.push(new THREE.Vector2(y, -middle / 2 + sag(c1, y)));
  }
  for (let i = steps; i >= 0; i--) {
    const y = (half * i) / steps;
    profile.push(new THREE.Vector2(y, middle / 2 + sag(c2, y)));
  }
  return new THREE.LatheGeometry(profile, 36).rotateZ(-Math.PI / 2);
}

/** True path of a ray through a real, thick lens at x = `at`. */
export function throughLens(
  start: P,
  way: P,
  at: number,
  [c1, c2, half]: [number, number, number],
  index: number,
  reach = 6,
): P[] {
  const middle = lensMiddle(c1, c2, half);
  let [p, d] = [start, way];
  const points: P[] = [start];
  for (const [c, vertex, from, into] of [
    [c1, at - middle / 2, 1, index],
    [c2, at + middle / 2, index, 1],
  ]) {
    let far: number;
    let normal: P;
    if (Math.abs(c) < 1e-4) {
      far = (vertex - p[0]) / d[0];
      normal = [1, 0];
    } else {
      const centre: P = [vertex + 1 / c, 0];
      const near = toCircle(p, d, centre, Math.abs(1 / c))
        .filter((value) => value > 1e-6)
        .sort(
          (a, b) =>
            Math.abs(p[0] + d[0] * a - vertex) -
            Math.abs(p[0] + d[0] * b - vertex),
        );
      if (!near.length) break;
      far = near[0];
      normal = towards(centre, along(p, d, far));
    }
    const hit = along(p, d, far);
    if (Math.abs(hit[1]) > half * 1.02) break;
    const next = bend(d, normal, from, into);
    if (!next) break;
    p = hit;
    d = next;
    points.push(p);
  }
  points.push(along(p, d, reach));
  return points;
}

/**
 * Mirror cut from a hollow sphere, half of it removed to look inside.
 * The pole is at the origin. Positive `radius` puts the centre at the right.
 */
export function dish(
  kit: Kit,
  radius: number,
  half: number,
  at: V3 = [0, 0, 0],
  { cut = true, parent = undefined as THREE.Object3D | undefined } = {},
) {
  const group = kit.group(at, parent);
  const c = 1 / radius;
  const steps = 8;
  const face = (shift: number) =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const y = (half * i) / steps;
      return new THREE.Vector2(y, sag(c, y) + shift);
    });
  const shell = (shift: number) =>
    new THREE.LatheGeometry(
      face(shift),
      cut ? 18 : 32,
      cut ? Math.PI / 2 : 0,
      cut ? Math.PI : Math.PI * 2,
    ).rotateZ(-Math.PI / 2);
  // The light comes from the left, so the silver is on the left side.
  const silver = kit.material("#DCEBFA", { metalness: 0.9 });
  silver.side = THREE.DoubleSide;
  const back = kit.material("#5B6B85");
  back.side = THREE.DoubleSide;
  kit.mesh(shell(0.07), back, [0, 0, 0], group).userData.lift = -0.35;
  kit.mesh(shell(0), silver, [0, 0, 0], group).userData.lift = -0.25;
  const rim = Array.from({ length: 25 }, (_, i): V3 => {
    const y = half * (i / 12 - 1);
    return [sag(c, y) + 0.03, y, 0];
  });
  const line = string(kit, "#EAF4FF", 0.045, group);
  line.mesh.material = flat("#F1F8FF");
  line.draw(rim);
  return group;
}

/** Burning candle that stands on the axis. Images are pale and see-through. */
export function candle(
  kit: Kit,
  ghost = false,
  parent?: THREE.Object3D,
  tone: string = RAY.image,
) {
  const group = kit.group([0, 0, 0], parent);
  const opacity = ghost ? 0.5 : 1;
  const wax = kit.material(ghost ? tone : "#F2E3C9", { opacity });
  kit.cylinder(0.085, 0.6, wax, [0, 0.3, 0], group);
  kit.cylinder(0.012, 0.1, kit.material("#1F2937"), [0, 0.64, 0], group);
  const flame = kit.mesh(
    new THREE.SphereGeometry(0.075, 16, 12),
    flat("#FFB02E", { transparent: ghost, opacity: ghost ? 0.7 : 1 }),
    [0, 0.82, 0],
    group,
  );
  flame.scale.y = 2.1;
  const inner = kit.mesh(
    new THREE.SphereGeometry(0.04, 12, 10),
    flat("#FFF3B8", { transparent: ghost, opacity: ghost ? 0.8 : 1 }),
    [0, 0.78, 0.04],
    group,
  );
  inner.scale.y = 1.8;
  const glow = kit.halo("#FFA93A", 0.7, [0, 0.82, 0], group);
  glow.material.opacity = ghost ? 0.35 : 0.75;
  return {
    group,
    /** Strength of an image, 0 to 1. Only for ghosts. */
    fade(share: number) {
      wax.opacity = 0.55 * share;
      for (const { material } of [flame, inner])
        (material as THREE.MeshBasicMaterial).opacity = share;
      glow.material.opacity = 0.4 * share;
    },
    /** Foot on the axis and height with sign: negative stands on its head. */
    set(x: number, y: number, height: number, visible = true, t = 0) {
      group.visible = visible && Math.abs(height) > 0.02;
      const wide = clamp(Math.abs(height), 0.1, 2.4);
      group.position.set(x, y, 0);
      group.scale.set(wide, height || 0.001, wide);
      flame.scale.x = 1 + 0.1 * Math.sin(t * 9);
      flame.scale.y = 2.1 + 0.2 * Math.sin(t * 7 + 1);
    },
  };
}

/** Eye that looks along −x. Turn the group to look elsewhere. */
export function eye(kit: Kit, at: V3, size = 0.3, parent?: THREE.Object3D) {
  const group = kit.group(at, parent);
  const ball = (radius: number, color: string, x: number, lift: number) => {
    const part = kit.mesh(
      new THREE.SphereGeometry(radius * size, 22, 16),
      kit.material(color, { clearcoat: 1 }),
      [x * size, 0, 0],
      group,
    );
    part.userData.lift = lift;
  };
  ball(1, "#F8FAFC", 0, 0);
  ball(0.6, "#2F8F5B", -0.64, size * 0.75);
  ball(0.36, "#0F172A", -0.98, size * 1.4);
  return group;
}

/** Laser pointer. Its tip is at the origin and it shines along +x. */
export function pointer(kit: Kit, color = RAY.red, parent?: THREE.Object3D) {
  const group = kit.group([0, 0, 0], parent);
  const part = (
    radius: number,
    length: number,
    material: THREE.Material,
    x: number,
  ) => {
    const piece = kit.cylinder(radius, length, material, [x, 0, 0], group);
    piece.rotation.z = Math.PI / 2;
  };
  part(0.11, 0.8, kit.metal("#64748B"), -0.52);
  part(0.12, 0.1, kit.metal("#E2E8F0"), -0.86);
  part(0.085, 0.14, kit.material(color, { clearcoat: 1 }), -0.06);
  kit.halo(color, 0.34, [0.02, 0, 0], group);
  return {
    group,
    aim(tip: P, way: P) {
      group.position.set(tip[0], tip[1], 0);
      group.rotation.z = Math.atan2(way[1], way[0]);
    },
  };
}

/** Thin straight axis with marked points. */
export function axis(kit: Kit, from: number, to: number, y: number) {
  const line = kit.cylinder(0.012, to - from, flat("#7C8DAB"), [
    (from + to) / 2,
    y,
    0,
  ]);
  line.rotation.z = Math.PI / 2;
  line.userData.lift = -0.3;
}

/** Marked point on the axis with its name below. */
export function mark(
  kit: Kit,
  name: string,
  color: string = RAY.white,
  radius = 0.055,
) {
  const group = kit.group();
  kit.mesh(
    new THREE.SphereGeometry(radius, 14, 10),
    flat(color),
    [0, 0, 0],
    group,
  );
  const write = kit.label(name, [0, -0.27, 0], { parent: group });
  return (x: number, y: number, visible = true, text = name) => {
    group.position.set(x, y, 0);
    group.visible = visible;
    write(text);
  };
}

/** Label that follows a moving place. */
export function tag(
  kit: Kit,
  text: string,
  tone?: string,
  steps?: number[],
  parent?: THREE.Object3D,
) {
  const group = kit.group([0, 0, 0], parent);
  const write = kit.label(text, [0, 0, 0], { parent: group, tone, steps });
  group.visible = false;
  return ([x, y, z = 0]: Spot, visible = true, next = text) => {
    group.position.set(x, y, z);
    group.visible = visible;
    write(next);
  };
}

/** Measuring bar with two end marks, for lengths in the drawing. */
export function span(kit: Kit, color: string, parent?: THREE.Object3D) {
  const parts = Array.from({ length: 3 }, (_, i) => {
    const part = kit.mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 1, 10),
      flat(color),
      [0, 0, 0],
      parent,
    );
    part.userData.lift = 0.3 + i * 0.01;
    part.visible = false;
    return part;
  });
  return (from: Spot, to: Spot, visible = true) => {
    const a = spot(from);
    const b = spot(to);
    const way = b.clone().sub(a);
    const length = way.length();
    const cross = new THREE.Vector3(-way.y, way.x, 0);
    if (cross.lengthSq() < 1e-6) cross.set(0, 1, 0);
    cross.normalize();
    parts.forEach((part) => (part.visible = visible && length > 0.02));
    parts[0].position.copy(a).add(b).divideScalar(2);
    parts[0].scale.y = length || 1;
    if (length) parts[0].quaternion.setFromUnitVectors(UP, way.normalize());
    [a, b].forEach((end, i) => {
      parts[i + 1].position.copy(end);
      parts[i + 1].scale.y = 0.2;
      parts[i + 1].quaternion.setFromUnitVectors(UP, cross);
    });
  };
}
