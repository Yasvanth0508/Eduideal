import * as THREE from "three";
import {
  noise,
  smooth,
  wrap,
  type Kit,
  type V3,
} from "../../chemistry/electrochemistry/3d-models/kit";

export { noise, smooth, wrap };
export {
  Stage,
  type Control,
  type Lab,
  type Mode,
  type View,
} from "../../chemistry/electrochemistry/3d-models/stage";
export { scientific } from "../../chemistry/electrochemistry/3d-models/kit";
export type { Kit, V3 };

/** One colour for one idea, in every physics model. */
export const INK = {
  electron: "#FACC15",
  positive: "#D9363E",
  negative: "#2F6FE0",
  field: "#0E9AA7",
  current: "#C0222E",
  voltage: "#7C3AED",
  force: "#16A34A",
  velocity: "#F0801A",
  magnetic: "#2563EB",
  heat: "#F2590D",
  copper: "#C8713A",
  ion: "#B4693C",
  steel: "#94A3B8",
  dark: "#334155",
  glass: "#C9DDEE",
  gold: "#E9A20B",
  good: "#16A34A",
};

export const mixColor = (from: string, to: string, part: number) =>
  new THREE.Color(from).lerp(
    new THREE.Color(to),
    Math.min(1, Math.max(0, part)),
  );
/** Colour of a wire as it heats: 0 is cold, 1 is white hot. */
export function glow(heat: number, cold = "#94A3B8") {
  const stops = [cold, "#A33A24", "#F2590D", "#FFB020", "#FFF1B8"];
  const place = Math.min(0.999, Math.max(0, heat)) * (stops.length - 1);
  const i = Math.floor(place);
  return mixColor(stops[i], stops[i + 1], place - i);
}
export const clamp = (value: number, low = 0, high = 1) =>
  Math.min(high, Math.max(low, value));
/** Short number for a moving tag. */
export const num = (value: number, digits = 2) =>
  Number(value.toFixed(digits)).toString();

const UP = new THREE.Vector3(0, 1, 0);

/** Arrow that can be moved and stretched. */
export function vector(
  kit: Kit,
  color: string,
  radius = 0.055,
  parent?: THREE.Object3D,
) {
  const group = kit.group([0, 0, 0], parent);
  const material = kit.material(color, { roughness: 0.4 });
  const shaft = kit.cylinder(radius, 1, material, [0, 0, 0], group);
  const tip = radius * 6;
  const head = kit.mesh(
    new THREE.ConeGeometry(radius * 2.7, tip, 16),
    material,
    [0, 0, 0],
    group,
  );
  const way = new THREE.Vector3();
  group.visible = false;
  return (from: V3, to: V3, visible = true) => {
    way.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
    const length = way.length();
    group.visible = visible && length > 0.04;
    if (!group.visible) return;
    const share = Math.min(1, length / (tip * 1.5));
    const body = length - tip * share;
    group.position.set(...from);
    group.quaternion.setFromUnitVectors(UP, way.divideScalar(length));
    shaft.scale.set(share, Math.max(0.001, body), share);
    shaft.position.y = body / 2;
    head.scale.setScalar(share);
    head.position.y = length - (tip * share) / 2;
  };
}

/** Straight rod between two moving points. */
export function rod(
  kit: Kit,
  color: string,
  radius = 0.045,
  parent?: THREE.Object3D,
) {
  const bar = kit.cylinder(
    radius,
    1,
    kit.material(color, { roughness: 0.4 }),
    [0, 0, 0],
    parent,
  );
  const way = new THREE.Vector3();
  return (from: V3, to: V3, visible = true) => {
    way.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
    const length = way.length();
    bar.visible = visible && length > 0.01;
    if (!bar.visible) return;
    bar.position.set(
      (from[0] + to[0]) / 2,
      (from[1] + to[1]) / 2,
      (from[2] + to[2]) / 2,
    );
    bar.scale.y = length;
    bar.quaternion.setFromUnitVectors(UP, way.divideScalar(length));
  };
}

/** Battery lying along x. The gold end is positive. */
export function cell(
  kit: Kit,
  at: V3,
  { size = 1, flip = false, color = "#334155" } = {},
  parent?: THREE.Object3D,
) {
  const group = kit.group(at, parent);
  group.scale.setScalar(size);
  if (flip) group.rotation.y = Math.PI;
  const side = (radius: number, length: number, paint: string, x: number) => {
    const part = kit.cylinder(
      radius,
      length,
      paint === "metal" ? kit.metal("#CBD5E1") : kit.material(paint),
      [x, 0, 0],
      group,
    );
    part.rotation.z = -Math.PI / 2;
    return part;
  };
  side(0.32, 0.95, color, -0.16);
  side(0.325, 0.36, INK.gold, 0.49);
  side(0.12, 0.12, "metal", 0.73);
  kit.text("+", 0.62, "#ffffff", [0.47, 0, 0.34], group);
  kit.text("−", 0.62, "#ffffff", [-0.4, 0, 0.34], group);
  return group;
}

/** Zigzag resistor along x, with a paint setter for heating. */
export function zigzag(
  kit: Kit,
  at: V3,
  width = 1.6,
  color = "#64748B",
  parent?: THREE.Object3D,
  radius = 0.055,
) {
  const points: V3[] = [[-width / 2, 0, 0]];
  const teeth = 6;
  for (let i = 0; i < teeth; i++)
    points.push([
      -width / 2 + (width * (i + 0.5 + 0.25)) / (teeth + 0.5),
      i % 2 ? -0.2 : 0.2,
      0,
    ]);
  points.push([width / 2, 0, 0]);
  const curve = new THREE.CurvePath<THREE.Vector3>();
  for (let i = 1; i < points.length; i++)
    curve.add(
      new THREE.LineCurve3(
        new THREE.Vector3(...points[i - 1]),
        new THREE.Vector3(...points[i]),
      ),
    );
  const material = kit.material(color, { roughness: 0.4 });
  const mesh = kit.mesh(
    new THREE.TubeGeometry(curve, 56, radius, 7, false),
    material,
    at,
    parent,
  );
  return { mesh, paint: (tone: THREE.Color) => material.color.copy(tone) };
}

/** Particles that run along a curve at a changing speed. */
export function flow(
  kit: Kit,
  curve: THREE.Curve<THREE.Vector3>,
  count: number,
  make: () => THREE.Object3D = () => kit.electron(),
  edge = 0.03,
) {
  const items = Array.from({ length: count }, make);
  let phase = 0;
  return (dt: number, speed: number, visible = true) => {
    phase = wrap(phase + dt * speed);
    kit.travel(items, curve, phase, visible, edge);
  };
}

type Pair = [low: number, high: number];
/** Graph board standing in the scene, with curves and moving points. */
export function plot(
  kit: Kit,
  at: V3,
  width: number,
  height: number,
  names: [across: string, up: string],
  [x0, x1]: Pair,
  [y0, y1]: Pair,
  steps?: number[],
) {
  const group = kit.group(at);
  const panel = kit.box(
    [width + 0.6, height + 0.6, 0.08],
    new THREE.MeshBasicMaterial({ color: "#EFF4FA" }),
    [width / 2, height / 2, -0.16],
    group,
  );
  panel.userData.lift = -8;
  const place = (x: number, y: number): V3 => [
    (width * (clamp(x, x0, x1) - x0)) / (x1 - x0),
    (height * (clamp(y, y0, y1) - y0)) / (y1 - y0),
    0,
  ];
  const ink = kit.material("#475569", { roughness: 0.5 });
  const [ox, oy] = place(0, 0);
  kit.box([width + 0.1, 0.04, 0.04], ink, [width / 2, oy, -0.06], group);
  kit.box([0.04, height + 0.1, 0.04], ink, [ox, height / 2, -0.06], group);
  kit.label(names[0], [width / 2, -0.32, 0.1], { parent: group, steps });
  kit.label(names[1], [ox, height + 0.32, 0.1], { parent: group, steps });
  return {
    group,
    place,
    /** Curve that is redrawn only when `key` changes. */
    curve(color: string, radius = 0.045, points = 60) {
      const mesh = kit.mesh(
        new THREE.BufferGeometry(),
        kit.material(color, { roughness: 0.4 }),
        [0, 0, 0],
        group,
      );
      // Thin guide lines stay behind the live curve.
      if (radius < 0.04) mesh.userData.lift = -0.4;
      mesh.visible = false;
      let drawn = "";
      return (
        f: (x: number) => number,
        key: number | string = 0,
        to = x1,
        from = x0,
      ) => {
        const name = `${key}|${to.toFixed(2)}|${from}`;
        if (name === drawn) return;
        drawn = name;
        const line: THREE.Vector3[] = [];
        for (let i = 0; i <= points; i++) {
          const x = from + ((to - from) * i) / points;
          const y = f(x);
          // A line that leaves the board stops at its edge.
          if (y < y0 - 1e-6 || y > y1 + 1e-6) continue;
          line.push(new THREE.Vector3(...place(x, y)));
        }
        mesh.visible = line.length > 2 && to - from > (x1 - x0) / 80;
        if (!mesh.visible) return;
        mesh.geometry.dispose();
        mesh.geometry = new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(line),
          Math.round(points * 1.8),
          radius,
          7,
          false,
        );
      };
    },
    /** Ball that marks the present state. */
    dot(color: string, radius = 0.13) {
      const ball = kit.mesh(
        new THREE.SphereGeometry(radius, 18, 12),
        kit.material(color, { clearcoat: 1 }),
        [0, 0, 0],
        group,
      );
      return (x: number, y: number) => {
        const [px, py] = place(x, y);
        ball.position.set(px, py, 0.1);
      };
    },
  };
}

/** Thermometer-like column. The height shows a value between 0 and 1. */
export function column(
  kit: Kit,
  [x, y, z]: V3,
  height: number,
  color: string,
  radius = 0.22,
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
    kit.material(INK.glass, { opacity: 0.28 }),
    [x, y + height / 2, z],
    parent,
  );
  glass.renderOrder = 4;
  kit.cylinder(radius + 0.1, 0.07, kit.metal("#94A3B8"), [x, y, z], parent);
  return (value: number) => {
    const size = Math.max(0.012, clamp(value) * height);
    fill.scale.y = size;
    fill.position.y = y + 0.03 + size / 2;
  };
}

/** Shows or hides an object by growing it, so nothing pops. */
export function grow(object: THREE.Object3D, share: number) {
  object.visible = share > 0.01;
  object.scale.setScalar(Math.max(0.001, share));
}

/** Evenly scattered values between 0 and 1, without clumps. */
export const spread = (i: number, axis = 0) =>
  wrap(0.5 + i * [0.8191725, 0.6710436, 0.5497005][axis]);

/** Winding along x. Positive turns run from the front over the top. */
export class Helix extends THREE.Curve<THREE.Vector3> {
  constructor(
    readonly radius: number,
    readonly length: number,
    readonly turns: number,
  ) {
    super();
  }
  getPoint(u: number, target = new THREE.Vector3()) {
    const angle = u * this.turns * Math.PI * 2;
    return target.set(
      (u - 0.5) * this.length,
      Math.sin(angle) * this.radius,
      Math.cos(angle) * this.radius,
    );
  }
}
export const winding = (
  radius: number,
  length: number,
  turns: number,
  thickness = 0.06,
) =>
  new THREE.TubeGeometry(
    new Helix(radius, length, turns),
    Math.round(Math.abs(turns) * 30),
    thickness,
    7,
    false,
  );

/** Row of flames. `set(heat, t)` changes their size, 0 puts them out. */
export function flames(kit: Kit, at: V3, count = 3, gap = 0.5) {
  const outer = kit.material("#FB923C", { opacity: 0.6 });
  const inner = kit.material("#FDE047", { opacity: 0.85 });
  kit.box([count * gap, 0.12, 0.36], kit.material(INK.dark), [
    at[0],
    at[1] - 0.04,
    at[2],
  ]);
  const items = Array.from({ length: count }, (_, i) => {
    const group = kit.group([
      at[0] + (i - (count - 1) / 2) * gap,
      at[1],
      at[2],
    ]);
    kit.mesh(new THREE.ConeGeometry(0.17, 0.7, 14), outer, [0, 0.35, 0], group);
    kit.mesh(
      new THREE.ConeGeometry(0.09, 0.4, 12),
      inner,
      [0, 0.22, 0.08],
      group,
    );
    return group;
  });
  return (heat: number, t: number) =>
    items.forEach((group, i) => {
      group.visible = heat > 0.03;
      const flicker = 1 + 0.14 * Math.sin(t * 13 + i * 2.1);
      group.scale.set(0.5 + heat * 0.6, Math.max(0.01, heat * flicker), 1);
    });
}

/** Bar that grows up for positive values and down for negative ones. */
export function signed(
  kit: Kit,
  [x, y, z]: V3,
  reach: number,
  {
    radius = 0.2,
    up = INK.positive,
    down = INK.negative,
    parent,
  }: {
    radius?: number;
    up?: string;
    down?: string;
    parent?: THREE.Object3D;
  } = {},
) {
  const material = kit.material(up, { roughness: 0.4 });
  const bar = kit.cylinder(radius, 1, material, [x, y, z], parent);
  kit.cylinder(radius + 0.12, 0.05, kit.metal("#94A3B8"), [x, y, z], parent);
  return (value: number) => {
    const size = clamp(value, -1, 1) * reach;
    material.color.set(size < 0 ? down : up);
    bar.scale.y = Math.max(0.01, Math.abs(size));
    bar.position.y = y + size / 2;
  };
}

/** Ball with its sign. Zero hides it. */
export function charge(
  kit: Kit,
  radius = 0.3,
  parent?: THREE.Object3D,
): {
  group: THREE.Group;
  set: (sign: number) => void;
} {
  const group = kit.group([0, 0, 0], parent);
  const plus = kit.ion("+", INK.positive, radius, group);
  const minus = kit.ion("−", INK.negative, radius, group);
  minus.visible = false;
  return {
    group,
    set: (sign) => {
      plus.visible = sign > 0;
      minus.visible = sign < 0;
    },
  };
}

type Flat = [x: number, y: number];
/** Follows a plane field from a start point until `stop` says so. */
export function fieldLine(
  field: (x: number, y: number) => Flat,
  start: Flat,
  stop: (x: number, y: number) => boolean,
  step = 0.05,
  most = 600,
): V3[] {
  const points: V3[] = [[start[0], start[1], 0]];
  let [x, y] = start;
  for (let i = 0; i < most; i++) {
    const [ax, ay] = field(x, y);
    const a = Math.hypot(ax, ay) || 1;
    const mx = x + (ax / a) * step * 0.5;
    const my = y + (ay / a) * step * 0.5;
    const [bx, by] = field(mx, my);
    const b = Math.hypot(bx, by) || 1;
    x += (bx / b) * step;
    y += (by / b) * step;
    points.push([x, y, 0]);
    if (stop(x, y)) break;
  }
  return points;
}

/** Field line as a thin tube with arrowheads along it. */
export function lineOfForce(
  kit: Kit,
  points: V3[],
  color = INK.field,
  {
    radius = 0.025,
    heads = [0.5],
    parent,
  }: { radius?: number; heads?: number[]; parent?: THREE.Object3D } = {},
) {
  // Every fifth point is enough for a smooth curve.
  const kept = points.filter((_, i) => i % 5 === 0 || i === points.length - 1);
  const curve = new THREE.CatmullRomCurve3(
    kept.map((point) => new THREE.Vector3(...point)),
  );
  const group = kit.group([0, 0, 0], parent);
  const material = kit.material(color, { roughness: 0.4 });
  kit.mesh(
    new THREE.TubeGeometry(curve, Math.max(24, kept.length * 3), radius, 6),
    material,
    [0, 0, 0],
    group,
  );
  for (const at of heads) {
    const place = curve.getPointAt(at);
    const way = curve.getTangentAt(at);
    const head = kit.mesh(
      new THREE.ConeGeometry(radius * 3.4, radius * 9, 12),
      material,
      place.toArray() as V3,
      group,
    );
    head.quaternion.setFromUnitVectors(UP, way);
  }
  return group;
}

/** Closed or open curve through plane points. */
export function outline(
  kit: Kit,
  points: V3[],
  color: string,
  radius = 0.025,
  closed = false,
  parent?: THREE.Object3D,
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(...point)),
    closed,
  );
  return kit.mesh(
    new THREE.TubeGeometry(
      curve,
      Math.max(48, points.length * 3),
      radius,
      6,
      closed,
    ),
    kit.material(color, { roughness: 0.4 }),
    [0, 0, 0],
    parent,
  );
}

/** Circle in the floor plane that turns the way a right hand curls round +y. */
export class Circle extends THREE.Curve<THREE.Vector3> {
  constructor(public radius: number) {
    super();
  }
  getPoint(u: number, target = new THREE.Vector3()) {
    const angle = u * Math.PI * 2;
    return target.set(
      Math.cos(angle) * this.radius,
      0,
      -Math.sin(angle) * this.radius,
    );
  }
}
