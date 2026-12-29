import * as THREE from "three";
import { flow, INK, plot, type Kit, type Lab, type V3 } from "./lab";

/** Colours of the two quantities in every AC model. */
export const VOLT = INK.voltage;
export const AMP = INK.current;
export const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** Sliders that stop the clock at one point of the cycle. */
export const clockControls: NonNullable<Lab["controls"]> = [
  {
    id: "run",
    label: "Clock",
    min: 0,
    max: 1,
    step: 1,
    initial: 0,
    display: (value) => (value > 0.5 ? "running" : "stopped"),
  },
  {
    id: "u",
    label: "Point of the cycle ωt",
    unit: "°",
    min: 0,
    max: 360,
    step: 5,
    initial: 0,
  },
];
/** Angle ωt in degrees: it runs by itself or follows the slider. */
export function clock(speed = 70) {
  let at = 0;
  return (dt: number, v: Record<string, number>) => {
    if (v.run > 0.5) at = (at + dt * speed * (v.f ?? 1)) % 360;
    else {
      // The shorter way round, so the picture never spins back.
      const gap = ((v.u - at + 540) % 360) - 180;
      at = (at + gap * Math.min(1, dt * 5) + 360) % 360;
    }
    return at;
  };
}

/** AC source: a ring with a wave. */
export function source(kit: Kit, at: V3, size = 0.42, parent?: THREE.Object3D) {
  const group = kit.group(at, parent);
  const face = kit.cylinder(
    size,
    0.16,
    kit.material("#F8FAFC"),
    [0, 0, 0],
    group,
  );
  face.rotation.x = Math.PI / 2;
  kit.mesh(
    new THREE.TorusGeometry(size, 0.06, 9, 36),
    kit.metal(INK.gold),
    [0, 0, 0.06],
    group,
  );
  const wave = new THREE.CatmullRomCurve3(
    Array.from(
      { length: 17 },
      (_, i) =>
        new THREE.Vector3(
          (i / 16 - 0.5) * size * 1.2,
          Math.sin((i / 16) * Math.PI * 2) * size * 0.34,
          0,
        ),
    ),
  );
  const line = kit.mesh(
    new THREE.TubeGeometry(wave, 30, 0.035, 6),
    kit.material(VOLT),
    [0, 0, 0.13],
    group,
  );
  line.userData.lift = 0.6;
  return group;
}

/**
 * Rectangular circuit with its source at the bottom and a gap at the top for
 * one part. `run` moves the electrons; a positive current flows to the right
 * through the part on top, so the electrons go to the left.
 */
export function acFrame(
  kit: Kit,
  {
    left = -3.7,
    right = 0.3,
    top = 3.1,
    low = 0.75,
    gap = [-2.5, -0.9] as [number, number],
    through = false,
    count = 9,
    ac = true,
  } = {},
) {
  const middle = (left + right) / 2;
  const [a, b] = gap;
  const halves: V3[][] = [
    [
      [middle - 0.42, low, 0],
      [left, low, 0],
      [left, top, 0],
      [a, top, 0],
    ],
    [
      [b, top, 0],
      [right, top, 0],
      [right, low, 0],
      [middle + 0.42, low, 0],
    ],
  ];
  const curves = halves.map((points) => kit.wire(points, "#94A3B8", 0.05));
  if (ac) source(kit, [middle, low, 0]);
  if (through)
    curves.push(
      kit.wire(
        [
          [a, top, 0],
          [b, top, 0],
        ],
        "#94A3B8",
        0.05,
      ),
    );
  const electron = () => {
    const ball = kit.electron();
    ball.scale.setScalar(1.05);
    return ball;
  };
  const runs = curves.map((curve, i) =>
    flow(kit, curve, i === 2 ? Math.round(count / 2) : count, electron, 0.04),
  );
  const lengths = curves.map((curve) => curve.getLength());
  return {
    middle,
    run: (dt: number, current: number) =>
      runs.forEach((move, i) => move(dt, (-current * 1.15) / lengths[i])),
  };
}

/** Graph of emf and current over one cycle, with a dot on each curve. */
export function acPlot(
  kit: Kit,
  lead: number,
  { at = [1.05, 0.95, 0] as V3, width = 2.85, height = 2.5, share = 0.7 } = {},
) {
  const graph = plot(
    kit,
    at,
    width,
    height,
    ["ωt (°)", "Emf and current"],
    [0, 360],
    [-1.12, 1.12],
  );
  const volt = (x: number) => Math.sin(rad(x));
  const curves = [graph.curve(VOLT, 0.045), graph.curve(AMP, 0.045)];
  const dots = [graph.dot(VOLT, 0.12), graph.dot(AMP, 0.12)];
  curves[0](volt, 1);
  return (angle: number, size = share, phase = lead) => {
    const amp = (x: number) => size * Math.sin(rad(x + phase));
    curves[1](amp, `${size.toFixed(2)}|${phase.toFixed(0)}`);
    dots[0](angle, volt(angle));
    dots[1](angle, amp(angle));
  };
}
