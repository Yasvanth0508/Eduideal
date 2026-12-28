import * as THREE from "three";
import {
  noise,
  smooth,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";

export const TONE = {
  reactant: "#2F6FE0",
  other: "#F0A020",
  product: "#D9363E",
  catalyst: "#8B3FD9",
  energy: "#E98A15",
  good: "#16A34A",
  bad: "#64748B",
};

/** Molecules bouncing inside a jar. Touching pairs swap speed like hard spheres. */
export function swarm(
  kit: Kit,
  at: V3,
  radius: number,
  height: number,
  colors: string[],
  size = 0.15,
  seed = 0,
) {
  const group = kit.group(at);
  const shape = new THREE.SphereGeometry(size, 16, 12);
  const items = colors.map((color, i) => {
    const angle = noise(i, seed + 1) * Math.PI * 2;
    const reach = Math.sqrt(noise(i, seed + 2)) * (radius - size);
    const turn = noise(i, seed + 3) * Math.PI * 2;
    const rise = noise(i, seed + 4) * 2 - 1;
    const flat = Math.sqrt(1 - rise * rise);
    const material = kit.material(color, { roughness: 0.3 });
    const ball = kit.mesh(shape, material, [0, 0, 0], group);
    ball.position.set(
      Math.cos(angle) * reach,
      size + 0.08 + noise(i, seed + 5) * (height - 2 * size - 0.1),
      Math.sin(angle) * reach,
    );
    return {
      ball,
      material,
      way: new THREE.Vector3(
        Math.cos(turn) * flat,
        rise,
        Math.sin(turn) * flat,
      ),
      paint: (next: string) => material.color.set(next),
    };
  });
  const sparks = Array.from({ length: 7 }, () => {
    const material = kit.material("#ffffff", { opacity: 0.5 });
    const ball = kit.mesh(shape, material, [0, 0, 0], group);
    ball.visible = false;
    ball.renderOrder = 5;
    return { ball, material, age: 1 };
  });
  let turn = 0;
  const gap = new THREE.Vector3();
  return {
    group,
    items,
    /** Coloured flash where two molecules meet. */
    spark(place: THREE.Vector3, color: string) {
      const spark = sparks[turn++ % sparks.length];
      spark.ball.position.copy(place);
      spark.material.color.set(color);
      spark.age = 0;
    },
    move(
      dt: number,
      speed: number,
      hit?: (a: number, b: number, place: THREE.Vector3) => void,
    ) {
      for (const spark of sparks) {
        spark.age += dt * 1.7;
        spark.ball.visible = spark.age < 1;
        spark.ball.scale.setScalar(1.3 + spark.age * 1.6);
        spark.material.opacity = Math.max(0.02, 0.6 * (1 - spark.age));
      }
      items.forEach(({ ball: { position }, way }) => {
        position.addScaledVector(way, dt * speed);
        const out = Math.hypot(position.x, position.z);
        if (out > radius - size) {
          const nx = position.x / out;
          const nz = position.z / out;
          const push = way.x * nx + way.z * nz;
          if (push > 0) {
            way.x -= 2 * push * nx;
            way.z -= 2 * push * nz;
          }
          position.x = nx * (radius - size);
          position.z = nz * (radius - size);
        }
        if (position.y < size + 0.05) way.y = Math.abs(way.y);
        if (position.y > height - size) way.y = -Math.abs(way.y);
      });
      for (let a = 0; a < items.length; a++) {
        if (!items[a].ball.visible) continue;
        for (let b = a + 1; b < items.length; b++) {
          if (!items[b].ball.visible) continue;
          gap.subVectors(items[b].ball.position, items[a].ball.position);
          const distance = gap.length();
          if (distance > size * 2 || distance < 1e-4) continue;
          gap.divideScalar(distance);
          const closing = items[a].way.dot(gap) - items[b].way.dot(gap);
          if (closing <= 0) continue;
          items[a].way.addScaledVector(gap, -closing);
          items[b].way.addScaledVector(gap, closing);
          hit?.(
            a,
            b,
            items[a].ball.position
              .clone()
              .add(items[b].ball.position)
              .multiplyScalar(0.5),
          );
        }
      }
    },
  };
}

/** Glass column that fills up. */
export function gauge(
  kit: Kit,
  [x, y, z]: V3,
  height: number,
  color: string,
  radius = 0.24,
  parent?: THREE.Object3D,
) {
  const fill = kit.cylinder(
    radius,
    1,
    kit.material(color, { roughness: 0.4 }),
    [x, y, z],
    parent,
  );
  const glass = kit.cylinder(
    radius + 0.05,
    height,
    kit.material("#C9DDEE", { opacity: 0.28 }),
    [x, y + height / 2, z],
    parent,
  );
  glass.renderOrder = 4;
  kit.cylinder(radius + 0.12, 0.08, kit.metal("#94A3B8"), [x, y, z], parent);
  return (value: number) => {
    const size = Math.max(0.012, Math.min(1, value) * height);
    fill.scale.y = size;
    fill.position.y = y + 0.03 + size / 2;
  };
}

export function tube(
  kit: Kit,
  points: V3[],
  color: string,
  radius = 0.045,
  parent?: THREE.Object3D,
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(...point)),
  );
  return kit.mesh(
    new THREE.TubeGeometry(curve, points.length * 2, radius, 8, false),
    kit.material(color, { roughness: 0.4 }),
    [0, 0, 0],
    parent,
  );
}

/** Upright graph board. `at` is the origin of the two axes. */
export function board(
  kit: Kit,
  at: V3,
  width: number,
  height: number,
  names: [across: string, up: string],
) {
  const group = kit.group(at);
  const panel = kit.box(
    [width + 0.7, height + 0.65, 0.08],
    new THREE.MeshBasicMaterial({ color: "#EFF4FA" }),
    [width / 2, height / 2, -0.16],
    group,
  );
  panel.userData.lift = -8;
  const ink = kit.material("#475569", { roughness: 0.5 });
  kit.box([width + 0.1, 0.045, 0.045], ink, [width / 2, 0, -0.06], group);
  kit.box([0.045, height + 0.1, 0.045], ink, [0, height / 2, -0.06], group);
  kit.label(names[0], [width / 2, -0.32, 0.1], { parent: group });
  kit.label(names[1], [-0.12, height + 0.34, 0.1], { parent: group });
  return group;
}

/** Straight bar between two points on a board, for tangents, chords and levels. */
export function rule(
  kit: Kit,
  color: string,
  parent: THREE.Object3D,
  thickness = 0.045,
) {
  const bar = kit.box(
    [1, thickness, thickness],
    kit.material(color, { roughness: 0.5 }),
    [0, 0, 0],
    parent,
  );
  bar.userData.lift = 0.1;
  return (from: V3, to: V3, visible = true) => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    bar.visible = visible && length > 0.02;
    bar.position.set(
      (from[0] + to[0]) / 2,
      (from[1] + to[1]) / 2,
      (from[2] + to[2]) / 2,
    );
    bar.scale.x = Math.max(0.001, length);
    bar.rotation.z = Math.atan2(to[1] - from[1], to[0] - from[0]);
  };
}

export interface Levels {
  start: number;
  peak: number;
  end: number;
}
/** Energy along the reaction path: level, over the top, down to the products. */
export const climb = (u: number, { start, peak, end }: Levels) =>
  u < 0.5
    ? start + (peak - start) * smooth(u, 0.12, 0.5)
    : end + (peak - end) * smooth(1 - u, 0.12, 0.5);

/** Energy hill on a board, with a ball that shows where the reaction is. */
export function hill(
  kit: Kit,
  board: THREE.Object3D,
  width: number,
  scale: number,
  color: string,
  levels: Levels,
  height = climb,
  z = 0.02,
  marker = true,
) {
  let shown = levels;
  const at = (u: number): V3 => [u * width, height(u, shown) * scale, z];
  const line = () => Array.from({ length: 41 }, (_, i) => at(i / 40)) as V3[];
  const track = tube(kit, line(), color, 0.055, board);
  const ball = marker
    ? kit.mesh(
        new THREE.SphereGeometry(0.16, 20, 14),
        kit.material(TONE.other, { clearcoat: 1 }),
        [0, 0, 0],
        board,
      )
    : null;
  return {
    at,
    track,
    set(next: Levels) {
      if (Math.abs(next.peak - shown.peak) < 0.3) return;
      shown = next;
      const curve = new THREE.CatmullRomCurve3(
        line().map((point) => new THREE.Vector3(...point)),
      );
      track.geometry.dispose();
      track.geometry = new THREE.TubeGeometry(curve, 82, 0.055, 8, false);
    },
    roll(u: number) {
      const [x, y] = at(Math.min(1, Math.max(0, u)));
      ball?.position.set(x, y + 0.19, z + 0.1);
    },
  };
}

/** 0 → 1 over `seconds`, held for `rest`, then again. */
export const cycle = (t: number, seconds: number, rest = 0) =>
  Math.min(1, (t % (seconds + rest)) / seconds);
