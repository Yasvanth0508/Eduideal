import * as THREE from "three";
import { clamp, smooth, wrap, type Kit, type V3 } from "./lab";
import { swarm } from "./nuclei";
import { string } from "./waves";

/** Colours of the electrostatics models, bright enough for the dark room. */
export const CH = {
  plus: "#FF5A5F",
  minus: "#4C9DFF",
  electron: "#FFD84D",
  field: "#5FE3FF",
  force: "#FFB020",
  total: "#3EE787",
  surface: "#C79BFF",
  metal: "#B8C6D8",
  plastic: "#7DD3FC",
  dim: "#6E8299",
};

export const flat = (
  color: THREE.ColorRepresentation,
  options: THREE.MeshBasicMaterialParameters = {},
) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...options });

export const plus = (a: V3, b: V3): V3 => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
export const times = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const size = (a: V3) => Math.hypot(...a);
/** Same direction, new length. */
export const long = (a: V3, length: number): V3 =>
  times(a, length / (size(a) || 1));

export interface Source {
  q: number;
  at: V3;
}
/** Field of point charges, with k = 1. */
export function fieldAt(sources: Source[], p: V3): V3 {
  const sum: V3 = [0, 0, 0];
  for (const { q, at } of sources) {
    const [x, y, z] = [p[0] - at[0], p[1] - at[1], p[2] - at[2]];
    const r = Math.max(0.05, Math.hypot(x, y, z));
    const part = q / r ** 3;
    sum[0] += x * part;
    sum[1] += y * part;
    sum[2] += z * part;
  }
  return sum;
}

/** Glowing ball whose colour, sign and size follow its charge. */
export function charged(
  kit: Kit,
  radius = 0.32,
  parent?: THREE.Object3D,
  glow = 4.4,
) {
  const group = kit.group([0, 0, 0], parent);
  const bodies = [
    kit.ion("+", CH.plus, radius, group),
    kit.ion("−", CH.minus, radius, group),
    kit.ion("", CH.metal, radius, group),
  ];
  const halos = [CH.plus, CH.minus].map((color) => {
    const halo = kit.halo(color, radius * glow, [0, 0, 0], group);
    halo.userData.lift = -radius - 0.1;
    halo.material.opacity = 0.6;
    return halo;
  });
  const set = (q: number, most = 5) => {
    const kind = q > 0.01 ? 0 : q < -0.01 ? 1 : 2;
    bodies.forEach((body, i) => (body.visible = i === kind));
    halos.forEach((halo, i) => {
      halo.visible = i === kind;
      halo.scale.setScalar(
        radius * glow * (0.55 + 0.6 * clamp(Math.abs(q) / most)),
      );
    });
  };
  set(1);
  return { group, set };
}

/** Follows the field from a start point, forwards (1) or backwards (-1). */
export function follow(
  field: (p: V3) => V3,
  start: V3,
  way: 1 | -1,
  stop: (p: V3) => boolean,
  step = 0.08,
  most = 160,
): V3[] {
  const points: V3[] = [start];
  let p = start;
  for (let i = 0; i < most; i++) {
    const half = plus(p, long(field(p), step * 0.5 * way));
    const e = field(half);
    if (size(e) < 1e-4) break;
    p = plus(p, long(e, step * way));
    points.push(p);
    if (stop(p)) break;
  }
  return points;
}

/** Field lines of a positive and a negative charge, equal on both sides. */
export function dipoleLines(
  positive: V3,
  negative: V3,
  count: number,
  start: number,
  outside: (p: V3) => boolean,
): V3[][] {
  const field = (p: V3) =>
    fieldAt(
      [
        { q: 1, at: positive },
        { q: -1, at: negative },
      ],
      p,
    );
  const near = (p: V3, at: V3) => size(plus(p, times(at, -1))) < start;
  const paths: V3[][] = [];
  for (const way of directions(count)) {
    const out = follow(
      field,
      plus(positive, times(way, start + 0.01)),
      1,
      (p) => near(p, negative) || outside(p),
      0.07,
      220,
    );
    paths.push(out);
    // The mirror picture of a line that leaves ends at the negative charge.
    if (outside(out[out.length - 1])) {
      const middle = (positive[0] + negative[0]) / 2;
      paths.push(out.map(([x, y, z]): V3 => [2 * middle - x, y, z]).reverse());
    }
  }
  return paths;
}

/** Point and direction at a share of a path. */
export function along(points: V3[], share: number): [at: V3, way: V3] {
  const place = clamp(share) * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(place));
  const [a, b] = [points[i], points[i + 1]];
  const f = place - i;
  return [
    [
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      a[2] + (b[2] - a[2]) * f,
    ],
    [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
  ];
}

const UP = new THREE.Vector3(0, 1, 0);
/** Many equal parts in one draw call, each with place, direction and colour. */
function crowd(
  kit: Kit,
  geometry: THREE.BufferGeometry,
  count: number,
  color: string,
  parent: THREE.Object3D = kit.root,
) {
  const mesh = new THREE.InstancedMesh(geometry, flat("#ffffff"), count);
  mesh.frustumCulled = false;
  parent.add(mesh);
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const place = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const way = new THREE.Vector3();
  const tone = new THREE.Color(color);
  for (let i = 0; i < count; i++) mesh.setColorAt(i, tone);
  return {
    mesh,
    put(i: number, at: V3, to: V3, wide = 1, tall = wide) {
      way.set(...to);
      if (way.lengthSq() < 1e-9) way.set(0, 1, 0);
      turn.setFromUnitVectors(UP, way.normalize());
      place.set(...at);
      scale.set(wide, tall, wide);
      mesh.setMatrixAt(i, matrix.compose(place, turn, scale));
      mesh.instanceMatrix.needsUpdate = true;
    },
    paint(i: number, next: THREE.Color) {
      mesh.setColorAt(i, next);
      mesh.instanceColor!.needsUpdate = true;
    },
  };
}

/** Bundle of field lines with small arrows that run along them. */
export function fieldLines(
  kit: Kit,
  most: number,
  {
    color = CH.field,
    radius = 0.018,
    heads = 3,
    opacity = 0.85,
    parent = kit.root as THREE.Object3D,
  } = {},
) {
  const lines = Array.from({ length: most }, () => {
    const line = string(kit, color, radius, parent);
    line.mesh.material = flat(color, {
      transparent: opacity < 1,
      opacity,
      depthWrite: false,
    });
    return line;
  });
  const arrows = crowd(
    kit,
    new THREE.ConeGeometry(radius * 3.6, radius * 10, 9),
    most * heads,
    "#E9FBFF",
    parent,
  );
  arrows.mesh.userData.lift = 0.12;
  let paths: V3[][] = [];
  let known = "";
  return {
    lines,
    /** Draws new lines only when `key` has changed. */
    draw(key: string, make: () => V3[][]) {
      if (key === known) return;
      known = key;
      paths = make().slice(0, most);
      lines.forEach((line, i) => {
        const path = paths[i] ?? [];
        // Fewer points are enough for a smooth curve.
        const skip = Math.max(1, Math.floor(path.length / 34));
        line.draw(
          path.filter((_, k) => k % skip === 0 || k === path.length - 1),
        );
      });
    },
    flow(phase: number, visible = true) {
      arrows.mesh.visible = visible;
      if (!visible) return;
      for (let i = 0; i < most * heads; i++) {
        const path = paths[i % most];
        const u = wrap(
          phase + Math.floor(i / most) / heads + (i % most) * 0.13,
        );
        const shown =
          path && path.length > 3
            ? smooth(u, 0.02, 0.1) * smooth(1 - u, 0.02, 0.1)
            : 0;
        const [at, way] = shown
          ? along(path, u)
          : [[0, 0, 0] as V3, UP.toArray() as V3];
        arrows.put(i, at, way, Math.max(0.0001, shown));
      }
    },
    show(visible: boolean) {
      if (visible) return;
      for (const line of lines) line.mesh.visible = false;
      arrows.mesh.visible = false;
      known = "";
    },
  };
}

/** Cloud of small arrows. Length and colour show the strength. */
export function arrowCloud(
  kit: Kit,
  count: number,
  parent: THREE.Object3D = kit.root,
  radius = 0.02,
) {
  const shafts = crowd(
    kit,
    new THREE.CylinderGeometry(radius, radius, 1, 7),
    count,
    CH.field,
    parent,
  );
  const tips = crowd(
    kit,
    new THREE.ConeGeometry(radius * 3, radius * 8, 8),
    count,
    CH.field,
    parent,
  );
  const weak = new THREE.Color("#2E6FA8");
  const strong = new THREE.Color("#E7FCFF");
  const tone = new THREE.Color();
  return (i: number, at: V3, way: V3, length: number, share = 1) => {
    const shown = length > 0.02;
    const body = Math.max(0.0001, length - radius * 6);
    const to = long(way, 1);
    shafts.put(i, plus(at, times(to, body / 2)), to, shown ? 1 : 0.0001, body);
    tips.put(i, plus(at, times(to, body)), to, shown ? 1 : 0.0001);
    tone.copy(weak).lerp(strong, clamp(share));
    shafts.paint(i, tone);
    tips.paint(i, tone);
  };
}

/** Even directions on a ball. */
export function directions(count: number): V3[] {
  return Array.from({ length: count }, (_, i): V3 => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const wide = Math.sqrt(1 - y * y);
    const turn = i * 2.399963;
    return [wide * Math.cos(turn), y, wide * Math.sin(turn)];
  });
}

/** Small balls of one colour that glide to their places. */
export function drift(
  kit: Kit,
  count: number,
  radius: number,
  color: string,
  start: V3 = [0, 1, 0],
  parent?: THREE.Object3D,
) {
  const balls = swarm(kit, count, radius, parent);
  const now = Array.from({ length: count }, (): V3 => [...start]);
  for (let i = 0; i < count; i++) balls.paint(i, color);
  return {
    now,
    balls,
    move(i: number, goal: V3, share: number, scale = 1) {
      const p = now[i];
      for (let k = 0; k < 3; k++) p[k] += (goal[k] - p[k]) * Math.min(1, share);
      balls.put(i, p[0], p[1], p[2], scale);
    },
  };
}

/** Insulating stand: a wide foot and a glass rod. */
export function stand(
  kit: Kit,
  [x, y, z]: V3,
  height: number,
  parent?: THREE.Object3D,
) {
  kit.cylinder(
    0.055,
    height,
    kit.material("#BFE4FF", { opacity: 0.55 }),
    [x, y + height / 2, z],
    parent,
  );
  kit.cylinder(0.42, 0.1, kit.metal("#5B6E84"), [x, y + 0.05, z], parent, 0.36);
}

/** Rod with round ends along x. */
export function wand(
  kit: Kit,
  length: number,
  radius: number,
  material: THREE.Material,
  parent?: THREE.Object3D,
) {
  const group = kit.group([0, 0, 0], parent);
  const body = kit.cylinder(radius, length, material, [0, 0, 0], group);
  body.rotation.z = Math.PI / 2;
  for (const side of [-1, 1])
    kit.mesh(
      new THREE.SphereGeometry(radius, 18, 12),
      material,
      [(side * length) / 2, 0, 0],
      group,
    );
  return group;
}

/** Clock that starts again with every new step or slider value. */
export function restart() {
  let key = "";
  let time = 0;
  return (dt: number, next: string | number) => {
    if (`${next}` !== key) {
      key = `${next}`;
      time = 0;
    }
    time += dt;
    return time;
  };
}
