import * as THREE from "three";
import { clamp, INK, mixColor, smooth, type Kit, type V3 } from "./lab";
import { string } from "./waves";

/** Colours of the atom models, on the dark background. */
export const ATOM = {
  proton: "#FF5C50",
  neutron: "#A9BAD6",
  electron: INK.electron,
  alpha: "#FF9A3D",
  gold: "#F2B632",
  orbit: "#7FB4FF",
  allowed: "#3EE787",
  forbidden: "#FF5D5D",
  force: "#3EE787",
  velocity: "#FF9A3D",
  kinetic: "#3EE787",
  potential: "#B27BFF",
  total: "#FF5D5D",
  uv: "#A78BFA",
  infrared: "#E2574C",
  dim: "#5B7199",
};

/** Balmer lines that the eye can see, in nanometres. */
export const BALMER: [name: string, nm: number, from: number][] = [
  ["Hα", 656, 3],
  ["Hβ", 486, 4],
  ["Hγ", 434, 5],
  ["Hδ", 410, 6],
];

/** Wavelength in nanometres for a jump of the hydrogen electron. */
export const jumpLine = (upper: number, lower: number) =>
  91.16 / (1 / lower ** 2 - 1 / upper ** 2);

const SPECTRUM: [nm: number, color: string][] = [
  [380, "#7A3CFF"],
  [410, "#8B4DFF"],
  [434, "#6C5CFF"],
  [465, "#4C8DFF"],
  [486, "#2CD5F2"],
  [510, "#2EE59D"],
  [550, "#7BE84A"],
  [580, "#FFE14D"],
  [605, "#FF9A3D"],
  [656, "#FF4B4B"],
  [720, "#C22F3A"],
];
/** Colour of light. Ultraviolet is shown as pale violet, infrared as dark red. */
export function lightColor(nm: number) {
  if (nm < 380) return ATOM.uv;
  if (nm > 720) return ATOM.infrared;
  const i = Math.max(
    1,
    SPECTRUM.findIndex(([edge]) => edge >= nm),
  );
  const [a, from] = SPECTRUM[i - 1];
  const [b, to] = SPECTRUM[i];
  return `#${mixColor(from, to, (nm - a) / (b - a)).getHexString()}`;
}

/** Colour that ignores the light of the room: it seems to glow. */
export const shine = (
  color: THREE.ColorRepresentation,
  opacity = 1,
): THREE.MeshBasicMaterial =>
  new THREE.MeshBasicMaterial({
    color,
    toneMapped: false,
    transparent: opacity < 1,
    opacity,
    depthWrite: opacity === 1,
  });

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
/** Point number i of n, spread evenly over a ball of radius 1. */
export function inBall(i: number, n: number, skin = false): V3 {
  const y = 1 - (2 * (i + 0.5)) / n;
  const flat = Math.sqrt(1 - y * y);
  const far = skin
    ? 1
    : Math.cbrt((((i * 0.618034 + 0.35) % 1) * n + 0.4) / (n + 0.4));
  return [
    Math.cos(i * GOLDEN) * flat * far,
    y * far,
    Math.sin(i * GOLDEN) * flat * far,
  ];
}

/** Many equal balls in one draw call. */
export function swarm(
  kit: Kit,
  points: V3[],
  radius: number,
  paint: (i: number) => THREE.ColorRepresentation,
  parent: THREE.Object3D = kit.root,
  material: THREE.Material = kit.material("#ffffff", { roughness: 0.3 }),
) {
  const mesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(radius, 14, 10),
    material,
    points.length,
  );
  mesh.frustumCulled = false;
  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();
  const place = (i: number, [x, y, z]: V3, size = 1) => {
    matrix.makeScale(size, size, size).setPosition(x, y, z);
    mesh.setMatrixAt(i, matrix);
    mesh.instanceMatrix.needsUpdate = true;
  };
  points.forEach((point, i) => {
    place(i, point);
    mesh.setColorAt(i, color.set(paint(i)));
  });
  parent.add(mesh);
  return { mesh, place };
}

/** Cluster of protons and neutrons with a warm glow. */
export function nucleus(
  kit: Kit,
  protons: number,
  neutrons: number,
  radius: number,
  parent?: THREE.Object3D,
  glow = 3.4,
) {
  const group = kit.group([0, 0, 0], parent);
  const n = protons + neutrons;
  const few: V3[][] = [
    [],
    [[0, 0, 0]],
    [
      [-0.5, 0, 0],
      [0.5, 0, 0],
    ],
    [
      [-0.5, -0.3, 0],
      [0.5, -0.3, 0],
      [0, 0.55, 0],
    ],
    [
      [-0.5, -0.32, 0.25],
      [0.5, -0.32, 0.25],
      [0, 0.52, 0.12],
      [0, -0.06, -0.55],
    ],
  ];
  const points =
    few[n] ??
    Array.from({ length: n }, (_, i): V3 => {
      const [x, y, z] = inBall(i, n);
      return [x * 0.86, y * 0.86, z * 0.86];
    });
  const ball =
    n === 1 ? radius : n < 5 ? radius * 0.56 : (radius * 1.02) / Math.cbrt(n);
  // Mixes both kinds evenly through the cluster.
  const order = Array.from({ length: n }, (_, i) => i).sort(
    (a, b) => ((a * 0.7548777) % 1) - ((b * 0.7548777) % 1),
  );
  const red = new Set(order.slice(0, protons));
  const halo = kit.halo(ATOM.proton, radius * glow, [0, 0, 0], group);
  halo.material.opacity = 0.65;
  halo.userData.lift = -radius - 0.2;
  swarm(
    kit,
    points.map(([x, y, z]): V3 => [x * radius, y * radius, z * radius]),
    ball,
    (i) => (red.has(i) ? ATOM.proton : ATOM.neutron),
    group,
  );
  return group;
}

/** α-particle: two protons and two neutrons. */
export const alpha = (kit: Kit, radius = 0.13, parent?: THREE.Object3D) =>
  nucleus(kit, 2, 2, radius, parent, 4.6);

/** Shining electron. */
export function spark(
  kit: Kit,
  radius = 0.1,
  parent?: THREE.Object3D,
  color: string = ATOM.electron,
) {
  const group = kit.group([0, 0, 0], parent);
  const halo = kit.halo(color, radius * 5.4, [0, 0, 0], group);
  halo.material.opacity = 0.75;
  halo.userData.lift = -0.12;
  kit.mesh(
    new THREE.SphereGeometry(radius, 16, 12),
    kit.material(color, { clearcoat: 1 }),
    [0, 0, 0],
    group,
  );
  return group;
}

/** Draws a whole group later, so it stays in front of flat parts below it. */
export function raise<T extends THREE.Object3D>(group: T, lift: number) {
  group.traverse((part) => {
    part.userData.lift = (part.userData.lift ?? 0) + lift;
  });
  return group;
}

/** Glowing tail of a moving particle. `where(0)` is the particle itself. */
export function tail(
  kit: Kit,
  color: string,
  count = 9,
  size = 0.3,
  parent?: THREE.Object3D,
) {
  const items = Array.from({ length: count }, (_, i) => {
    const share = 1 - (i + 1) / (count + 1);
    const item = kit.halo(
      color,
      size * (0.35 + 0.65 * share),
      [0, 0, 0],
      parent,
    );
    item.material.opacity = 0.55 * share;
    return item;
  });
  return (where: (back: number) => V3, visible = true) =>
    items.forEach((item, i) => {
      item.visible = visible;
      if (visible) item.position.set(...where((i + 1) / count));
    });
}

/** Thin shining ring in the floor plane of its parent. */
export function ring(
  kit: Kit,
  radius: number,
  color: string = ATOM.orbit,
  { thick = 0.014, opacity = 0.75, parent = kit.root as THREE.Object3D } = {},
) {
  const mesh = kit.mesh(
    new THREE.TorusGeometry(radius, thick, 6, 96),
    shine(color, opacity),
    [0, 0, 0],
    parent,
  );
  mesh.rotation.x = Math.PI / 2;
  return mesh as THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
}
/** Place on a circle in the floor plane. */
export const onRing = (radius: number, angle: number, y = 0): V3 => [
  Math.cos(angle) * radius,
  y,
  -Math.sin(angle) * radius,
];

/** One photon: a short wave packet with a bright head. */
export function photon(kit: Kit, parent?: THREE.Object3D, radius = 0.028) {
  const wave = string(kit, "#ffffff", radius, parent);
  const paint = shine("#ffffff");
  wave.mesh.material = paint;
  wave.mesh.userData.lift = 0.3;
  const halos = new Map<string, THREE.Sprite>();
  let last = "";
  /** `share` runs from 0 at the start to 1 when the photon has arrived. */
  return (
    from: V3,
    to: V3,
    share: number,
    color: string,
    { waves = 4, length = 1.1, height = 0.13, visible = true } = {},
  ) => {
    if (!halos.has(color)) {
      const halo = kit.halo(color, 0.55, [0, 0, 0], parent);
      halo.userData.lift = 0.25;
      halos.set(color, halo);
    }
    if (last && last !== color) halos.get(last)!.visible = false;
    last = color;
    const halo = halos.get(color)!;
    const way = new THREE.Vector3(
      to[0] - from[0],
      to[1] - from[1],
      to[2] - from[2],
    );
    const total = way.length() || 1;
    way.divideScalar(total);
    const shown = visible && share > 0 && share < 1;
    halo.visible = shown;
    wave.mesh.visible = shown;
    if (!shown) return;
    paint.color.set(mixColor(color, "#ffffff", 0.18));
    const middle = share * (total + length) - length / 2;
    const side = new THREE.Vector3(-way.y, way.x, 0);
    if (side.lengthSq() < 0.01) side.set(1, 0, 0);
    side.normalize();
    const points: V3[] = [];
    for (let i = 0; i <= 44; i++) {
      const u = i / 44;
      const s = middle + (u - 0.5) * length;
      if (s < 0 || s > total) continue;
      const swing =
        Math.sin(u * waves * Math.PI * 2) * height * Math.sin(Math.PI * u);
      points.push([
        from[0] + way.x * s + side.x * swing,
        from[1] + way.y * s + side.y * swing,
        from[2] + way.z * s + side.z * swing,
      ]);
    }
    wave.draw(points);
    const head = clamp(middle, 0, total);
    halo.position.set(
      from[0] + way.x * head,
      from[1] + way.y * head,
      from[2] + way.z * head,
    );
  };
}

/** Row of coloured stripes: a spectrum from `from` to `to` nanometres. */
export function rainbow(
  kit: Kit,
  at: V3,
  [width, height]: [number, number],
  [from, to] = [390, 710],
  { count = 44, parent = kit.root as THREE.Object3D } = {},
) {
  const group = kit.group(at, parent);
  const back = kit.box(
    [width + 0.14, height + 0.14, 0.05],
    shine("#05080F"),
    [0, 0, -0.05],
    group,
  );
  back.userData.lift = 0.1;
  const place = (nm: number) => ((nm - from) / (to - from) - 0.5) * width;
  const stripes = Array.from({ length: count }, (_, i) => {
    const nm = from + ((i + 0.5) / count) * (to - from);
    const bar = kit.mesh(
      new THREE.PlaneGeometry(width / count + 0.004, height),
      shine(lightColor(nm)),
      [place(nm), 0, 0],
      group,
    );
    bar.userData.lift = 0.3;
    return { bar, nm };
  });
  return {
    group,
    place,
    stripes,
    /** Bright or dark line at one wavelength. */
    line(nm: number, color: string = lightColor(nm), thick = 0.05) {
      const bar = kit.mesh(
        new THREE.PlaneGeometry(thick, height),
        shine(color),
        [place(nm), 0, 0.02],
        group,
      );
      bar.userData.lift = 0.5;
      return bar;
    },
  };
}

export interface Flight {
  /** Places after equal times, so a slow particle really looks slow. */
  points: V3[];
  /** Scattering angle in degrees. */
  angle: number;
  /** Smallest distance to the nucleus. */
  closest: number;
}
/**
 * Path of a positive particle that is repelled by nuclei with the inverse
 * square law. `head` is the closest approach of a head-on collision.
 */
export function flight(
  start: [x: number, y: number],
  head: number,
  nuclei: [x: number, y: number][] = [[0, 0]],
  { reach = 5, every = 0.06 } = {},
): Flight {
  let [x, y] = start;
  let u = 1;
  let w = 0;
  let closest = Infinity;
  const points: V3[] = [[x, y, 0]];
  const pull = () => {
    let ax = 0;
    let ay = 0;
    let near = Infinity;
    for (const [cx, cy] of nuclei) {
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.max(1e-4, Math.hypot(dx, dy));
      near = Math.min(near, r);
      const a = head / 2 / r ** 3;
      ax += a * dx;
      ay += a * dy;
    }
    return [ax, ay, near];
  };
  let [ax, ay, near] = pull();
  let since = 0;
  for (let i = 0; i < 6000; i++) {
    const dt = clamp(near * 0.04, 0.0008, 0.03);
    u += (ax * dt) / 2;
    w += (ay * dt) / 2;
    x += u * dt;
    y += w * dt;
    [ax, ay, near] = pull();
    u += (ax * dt) / 2;
    w += (ay * dt) / 2;
    closest = Math.min(closest, near);
    since += dt;
    if (since >= every) {
      points.push([x, y, 0]);
      since = 0;
    }
    if (Math.hypot(x, y) > reach && x * u + y * w > 0) break;
  }
  points.push([x, y, 0]);
  return {
    points,
    angle: (Math.atan2(Math.abs(w), u) * 180) / Math.PI,
    closest,
  };
}
/** Place on a list of points, `share` from 0 to 1. */
export function onPath(points: V3[], share: number): V3 {
  const place = clamp(share) * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(place));
  const f = place - i;
  const a = points[i];
  const b = points[i + 1];
  return [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ];
}

/** Shining line through fixed points. */
export function trace(
  kit: Kit,
  color: string,
  radius = 0.016,
  opacity = 0.8,
  parent?: THREE.Object3D,
) {
  const line = string(kit, color, radius, parent);
  const paint = shine(color, opacity);
  line.mesh.material = paint;
  return Object.assign(line, { paint });
}

/** Soft appearance between two moments. */
export const during = (t: number, from: number, to: number, edge = 0.3) =>
  smooth(t, from, from + edge) * (1 - smooth(t, to - edge, to));
