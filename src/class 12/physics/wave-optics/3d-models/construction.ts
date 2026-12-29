import * as THREE from "three";
import { clamp, type Kit, type Lab, type V3 } from "../../shared/lab";
import {
  angle,
  beam,
  dashes,
  deg,
  rad,
  RAY,
  tag,
  type P,
} from "../../shared/optics";
import { string } from "../../shared/waves";

type Frame = Parameters<ReturnType<Lab["build"]>>[0];
export const REACH = 3.3;
const SOURCES = 9;

/** Turned plate that gives a wavefront depth. */
function strip(kit: Kit, color: string) {
  const skin = kit.material(color, { opacity: 0.24 });
  const board = kit.box([1, 0.02, 1.5], skin, [0, 0, 0]);
  const edge = string(kit, color, 0.034);
  edge.mesh.material = new THREE.MeshBasicMaterial({
    color,
    toneMapped: false,
  });
  edge.mesh.userData.lift = 0.5;
  return (a: P, b: P, visible = true) => {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    board.visible = visible && long > 0.03;
    board.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
    board.scale.x = Math.max(0.01, long);
    board.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]);
    edge.draw(
      [0, 0.5, 1].map((u): V3 => [
        a[0] + (b[0] - a[0]) * u,
        a[1] + (b[1] - a[1]) * u,
        0,
      ]),
      visible && long > 0.03,
    );
  };
}

/**
 * Huygens' construction at a flat surface of the height `level`.
 * The late end B needs the time 1 to reach C. `ratio` is v₂/v₁.
 */
export function construction(kit: Kit, level: number, mirror: boolean) {
  const A: P = [-REACH / 2 + (mirror ? 0 : -0.2), level];
  const C: P = [A[0] + REACH, level];
  const coming = strip(kit, RAY.cyan);
  const going = strip(kit, RAY.orange);
  const bounced = strip(kit, RAY.green);
  const sources = Array.from({ length: SOURCES }, () => ({
    dot: kit.halo("#FFB35C", 0.3),
    ring: string(kit, RAY.orange, 0.017),
    echo: string(kit, RAY.green, 0.013),
  }));
  const ray = () => beam(kit, RAY.sun, { parts: 1, radius: 0.018 });
  const [in1, in2, out1, out2] = [ray(), ray(), ray(), ray()];
  const sides = [RAY.red, RAY.green, RAY.violet].map((color) =>
    beam(kit, color, { parts: 1, radius: 0.036, heads: false, lift: 0.7 }),
  );
  const normals = [dashes(kit, RAY.normal), dashes(kit, RAY.normal)];
  const arcs = [angle(kit, RAY.cyan), angle(kit, RAY.orange)];
  const [nameA, nameB, nameC, nameD] = ["A", "B", "C", "D"].map((name) =>
    tag(kit, name),
  );
  const nameI = tag(kit, "i", RAY.cyan);
  const nameR = tag(kit, "r", RAY.orange);
  const numbers = ["1", "2", "1′", "2′"].map((name) => tag(kit, name, RAY.sun));
  return (
    { t }: Frame,
    i: number,
    ratio: number,
    { still = false, wavelets = true, sums = false } = {},
  ) => {
    // The front comes nearer, then its end B runs along the surface to C.
    const cycle = (t / 7.5) % 1;
    const u = still ? 1 : -0.45 + Math.min(1.45, cycle * 2.1);
    const slope = rad(Math.max(0.5, i));
    const d: P = [Math.sin(slope), -Math.cos(slope)];
    const late = REACH * Math.sin(slope);
    const sine = Math.sin(slope) * ratio;
    const total = sine > 1;
    const bend = Math.asin(Math.min(1, sine));
    const side = mirror ? 1 : -1;
    const o: P = [Math.sin(bend), side * Math.cos(bend)];
    const shift = (p: P, way: P, size: number): P => [
      p[0] + way[0] * size,
      p[1] + way[1] * size,
    ];
    const B = shift(C, d, -late);
    const D = shift(A, o, late * ratio);
    const done = clamp(u);
    const touch: P = [A[0] + REACH * done, level];
    const move = u * late;
    if (still) coming(A, B);
    else
      coming(u < 0 ? shift(A, d, move) : touch, shift(B, d, move), u < 0.995);
    going(touch, shift(A, o, late * ratio * done), u > 0.03 && !total);
    if (still) going(C, D, !total);
    const up: P = [d[0], -d[1]];
    bounced(touch, shift(A, up, late * done), total && u > 0.03);
    sources.forEach(({ dot, ring, echo }, n) => {
      const s = n / (SOURCES - 1);
      const r = Math.max(0, (done - s) * late * ratio);
      const x = A[0] + REACH * s;
      dot.position.set(x, level, 0.05);
      dot.visible = wavelets && u > s - 0.01 && u > 0;
      const half = (size: number, way: number) =>
        Array.from({ length: 23 }, (_, k): V3 => {
          const a = (k / 22) * Math.PI;
          return [x + Math.cos(a) * size, level + way * Math.sin(a) * size, 0];
        });
      ring.draw(half(r, side), wavelets && r > 0.03);
      const back = r / ratio;
      echo.draw(half(back, 1), wavelets && total && back > 0.03);
    });
    const long = 2.3;
    const start = u > 0.05;
    const end = u > 0.97;
    const out = total ? up : o;
    in1([shift(A, d, -long), A]);
    in2([shift(B, d, -0.75), C]);
    out1([A, shift(A, out, mirror ? 2.7 : 2.2)], start);
    out2([C, shift(C, out, mirror ? 1.5 : 1.3)], end);
    normals.forEach((draw, k) => {
      const x = k ? C[0] : A[0];
      draw([x, level - (mirror ? 0 : 1.5)], [x, level + 1.6]);
    });
    sides[0]([B, C], sums);
    sides[1]([A, D], sums && !total);
    sides[2]([A, C], sums);
    const above = mirror || total;
    const r = total ? i : deg(bend);
    arcs[0](A, 0.62, 90, 90 + i);
    if (above) arcs[1](A, 0.62, 90 - r, 90, start);
    else arcs[1](A, 0.62, 270, 270 + r, start);
    const mark = (a: number): P => [
      A[0] + Math.cos(rad(a)) * 0.86,
      A[1] + Math.sin(rad(a)) * 0.86,
    ];
    nameI(mark(90 + i / 2), i > 8);
    nameR(mark(above ? 90 - r / 2 : 270 + r / 2), start && i > 8);
    nameA([A[0] - 0.24, A[1] - side * 0.2]);
    nameC([C[0] + 0.24, C[1] - side * 0.2]);
    nameB([B[0] + 0.2, B[1] + 0.22], still || u < 0.05);
    nameD([D[0] - (mirror ? 0.1 : 0.24), D[1] + side * 0.26], end && !total);
    const ends = [
      shift(A, d, -long - 0.15),
      shift(B, d, -0.92),
      shift(A, out, mirror ? 2.85 : 2.35),
      shift(C, out, mirror ? 1.65 : 1.45),
    ];
    numbers.forEach((put, k) => put(ends[k], k < 2 || (k === 2 ? start : end)));
  };
}
