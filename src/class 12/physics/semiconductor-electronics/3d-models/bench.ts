import * as THREE from "three";
import { plot, winding, type Kit, type V3 } from "../../shared/lab";
import { SOLID } from "../../shared/solid";
import { string } from "../../shared/waves";

/** Mains side and output side of a small transformer. The coils stand upright. */
export function transformer(kit: Kit, [x, y]: [number, number], tall: number) {
  const iron = kit.metal("#64748B");
  const wide = 1.15;
  for (const side of [-1, 1])
    kit.box([0.24, tall, 0.34], iron, [x + (side * wide) / 2, y, 0]);
  for (const side of [-1, 1])
    kit.box([wide + 0.24, 0.24, 0.34], iron, [
      x,
      y + side * (tall / 2 - 0.12),
      0,
    ]);
  const coil = (at: number, turns: number, color: string) => {
    const mesh = kit.mesh(
      winding(0.27, tall * 0.62, turns, 0.042),
      kit.metal(color),
      [x + at, y, 0],
    );
    mesh.rotation.z = Math.PI / 2;
  };
  coil(-wide / 2, 13, "#C8713A");
  coil(wide / 2, 8, "#D9A441");
  return x + wide / 2 + 0.1;
}

/** Screen that shows a voltage from the start of the sweep until now. */
export function screen(
  kit: Kit,
  at: V3,
  [w, h]: [number, number],
  name: string,
  range: [low: number, high: number],
  color: string,
  most = 720,
) {
  const board = plot(kit, at, w, h, ["Time", name], [0, most], range);
  const line = string(kit, color, 0.032, board.group);
  const pale = string(kit, "#94A3B8", 0.014, board.group);
  const dot = board.dot(color, 0.085);
  const trace = (f: (angle: number) => number, to: number): V3[] => {
    const count = Math.max(3, Math.ceil(to / 6));
    return Array.from({ length: count + 1 }, (_, i) => {
      const angle = (to * i) / count;
      return board.place(angle, f(angle));
    });
  };
  return (
    f: (angle: number) => number,
    now: number,
    behind?: (angle: number) => number,
  ) => {
    line.draw(trace(f, Math.max(8, now)));
    if (behind) pale.draw(trace(behind, most));
    dot(now, f(now));
  };
}

/** Capacitor of two round plates with charges that grow with the voltage. */
export function capacitor(kit: Kit, [x, y]: [number, number], size = 0.52) {
  const metal = kit.metal("#B7C3D4");
  const plates = [0.2, -0.2].map((dy) =>
    kit.cylinder(size, 0.07, metal, [x, y + dy, 0]),
  );
  for (const plate of plates) plate.userData.lift = 0.1;
  const charges = [1, -1].flatMap((sign) =>
    Array.from({ length: 6 }, (_, i) => {
      const ball = kit.ion(
        sign > 0 ? "+" : "−",
        sign > 0 ? "#D9363E" : "#2F6FE0",
        0.075,
      );
      ball.position.set(x - 0.4 + i * 0.16, y + sign * 0.29, size * 0.75);
      return { ball, order: Math.abs(i - 2.5) };
    }),
  );
  /** A negative value takes the capacitor out of the circuit. */
  return (share: number) => {
    for (const plate of plates) plate.visible = share >= 0;
    charges.forEach(({ ball, order }) => {
      const grown = Math.min(1, Math.max(0, share * 3.4 - order));
      ball.visible = grown > 0.05;
      ball.scale.setScalar(Math.max(0.05, grown));
    });
  };
}

/** Arrow head that marks the direction of the current on a wire. */
export function pointerOnWire(kit: Kit, at: V3, turn: number) {
  const cone = kit.mesh(
    new THREE.ConeGeometry(0.11, 0.26, 16),
    kit.material("#C0222E"),
    at,
  );
  cone.rotation.z = turn - Math.PI / 2;
  cone.userData.lift = 0.4;
  return cone;
}

export const TONE = {
  input: "#2563EB",
  output: "#C0222E",
  electron: SOLID.electron,
};
export const sine = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
