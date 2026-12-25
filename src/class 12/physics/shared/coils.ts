import * as THREE from "three";
import {
  Circle,
  clamp,
  flow,
  Helix,
  INK,
  winding,
  type Kit,
  type V3,
} from "./lab";

/** Moves a value towards its goal at a constant speed, like a steady hand. */
export function hand(start: number) {
  let at = start;
  return (goal: number, speed: number, dt: number) => {
    const move = clamp(goal - at, -speed * dt, speed * dt);
    at += move;
    return { at, speed: dt > 0 ? move / dt : 0 };
  };
}

/** Flux of a small magnet through a ring of radius a on its axis. 1 at the centre. */
export const ringFlux = (x: number, a = 1) => (1 + (x / a) ** 2) ** -1.5;
/** Change of that flux for each step along the axis. */
export const ringSlope = (x: number, a = 1) =>
  ((-3 * x) / a ** 2) * (1 + (x / a) ** 2) ** -2.5;

/** Galvanometer with its zero in the middle. `set` takes −1 to 1. */
export function galvanometer(
  kit: Kit,
  at: V3,
  size = 1,
  parent?: THREE.Object3D,
) {
  const group = kit.group(at, parent);
  group.scale.setScalar(size);
  kit.box([1.76, 1.3, 0.4], kit.material("#273142"), [0, 0, 0], group);
  const face = kit.box(
    [1.56, 1.1, 0.03],
    new THREE.MeshBasicMaterial({ color: "#F8FAFC" }),
    [0, 0, 0.21],
    group,
  );
  face.userData.lift = 0.4;
  for (let k = -4; k <= 4; k++) {
    const angle = k * 0.24;
    const tick = kit.box(
      [0.03, k % 4 ? 0.1 : 0.17, 0.02],
      new THREE.MeshBasicMaterial({ color: k ? "#64748B" : INK.current }),
      [Math.sin(angle) * 0.78, -0.42 + Math.cos(angle) * 0.78, 0.24],
      group,
    );
    tick.rotation.z = -angle;
    tick.userData.lift = 0.7;
  }
  const needle = kit.group([0, -0.42, 0.27], group);
  const bar = kit.box(
    [0.04, 0.72, 0.02],
    kit.material(INK.current),
    [0, 0.36, 0],
    needle,
  );
  bar.userData.lift = 1;
  const pin = kit.ion("", INK.dark, 0.08, needle);
  pin.children[0].userData.lift = 1.1;
  const { plane } = kit.text("G", 0.5, INK.dark, [0, 0, 0]);
  group.add(plane);
  plane.position.set(0.5, -0.36, 0.25);
  plane.userData.lift = 0.8;
  let shown = 0;
  return {
    group,
    set(value: number, dt = 0.05) {
      shown += (clamp(value, -1.05, 1.05) - shown) * Math.min(1, dt * 10);
      needle.rotation.z = -shown * 0.96;
    },
  };
}

/** Wire ring around the x axis. A positive current makes a field along +x. */
export function currentRing(
  kit: Kit,
  at: V3,
  radius: number,
  {
    count = 12,
    thickness = 0.06,
    color = INK.copper,
    ball = 0.09,
    parent,
  }: {
    count?: number;
    thickness?: number;
    color?: string;
    ball?: number;
    parent?: THREE.Object3D;
  } = {},
) {
  const group = kit.group(at, parent);
  const turned = kit.group([0, 0, 0], group);
  turned.rotation.z = -Math.PI / 2;
  const wire = kit.mesh(
    new THREE.TorusGeometry(radius, thickness, 9, 60),
    kit.metal(color),
    [0, 0, 0],
    turned,
  );
  wire.rotation.x = Math.PI / 2;
  const run = flow(
    kit,
    new Circle(radius),
    count,
    () => kit.ion("", INK.current, ball, turned),
    0.001,
  );
  return { group, run };
}

/** Coil along x with moving charges. A positive current makes a field along +x. */
export function currentCoil(
  kit: Kit,
  at: V3,
  radius: number,
  length: number,
  turns: number,
  {
    count = 24,
    thickness = 0.055,
    color = INK.copper,
    ball = 0.085,
    parent,
  }: {
    count?: number;
    thickness?: number;
    color?: string;
    ball?: number;
    parent?: THREE.Object3D;
  } = {},
) {
  const group = kit.group(at, parent);
  const mesh = kit.mesh(
    winding(radius, length, turns, thickness),
    kit.metal(color),
    [0, 0, 0],
    group,
  );
  const travel = flow(
    kit,
    new Helix(radius, length, turns),
    count,
    () => kit.ion("", INK.current, ball, group),
    0.01,
  );
  return {
    group,
    mesh,
    run: (dt: number, speed: number, visible = true) =>
      travel(dt, -speed, visible),
  };
}

/** Grid of crosses (field into the page) or dots (field out of the page). */
export function fieldMarks(
  kit: Kit,
  places: V3[],
  into = true,
  color = "#60A5FA",
  parent?: THREE.Object3D,
) {
  return places.map((at) => {
    const { holder } = kit.text(into ? "×" : "•", 0.5, color, at, parent);
    return holder;
  });
}

/** Lead that can belong to a moving group. */
export function lead(
  kit: Kit,
  points: V3[],
  parent?: THREE.Object3D,
  color = INK.copper,
  radius = 0.04,
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((point) => new THREE.Vector3(...point)),
    false,
    "catmullrom",
    0.12,
  );
  kit.mesh(
    new THREE.TubeGeometry(curve, points.length * 12, radius, 7),
    kit.material(color, { roughness: 0.4 }),
    [0, 0, 0],
    parent,
  );
  return curve;
}

/** Place on a rectangle, going anticlockwise from its lower left corner. */
export function aroundBox(
  u: number,
  [left, right]: [number, number],
  [low, high]: [number, number],
): [x: number, y: number] {
  const wide = right - left;
  const tall = high - low;
  let way = (u - Math.floor(u)) * 2 * (wide + tall);
  if (way < wide) return [left + way, low];
  way -= wide;
  if (way < tall) return [right, low + way];
  way -= tall;
  if (way < wide) return [right - way, high];
  return [left, high - (way - wide)];
}
