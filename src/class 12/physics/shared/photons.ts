import * as THREE from "three";
import {
  clamp,
  INK,
  mixColor,
  smooth,
  spread,
  wrap,
  type Kit,
  type V3,
} from "./lab";
import { packet } from "./waves";

/** Frequencies in the models are in units of 10¹⁴ Hz, energies in eV. */
const PLANCK = 0.4144;
export const photonEnergy = (nu: number) => PLANCK * nu;
export const threshold = (phi: number) => phi / PLANCK;
/** Kinetic energy of the fastest electrons. Zero if none come out. */
export const fastest = (nu: number, phi: number) =>
  Math.max(0, photonEnergy(nu) - phi);

const TONES: [nu: number, color: string][] = [
  [2.5, "#8A3B3B"],
  [4.2, "#FF4D4D"],
  [5, "#FF9A3D"],
  [5.25, "#FFE14D"],
  [5.7, "#3EE787"],
  [6.4, "#3CDDF2"],
  [6.9, "#4C8DFF"],
  [7.4, "#9A6BFF"],
  [9, "#D0A6FF"],
];
/** Colour of light. Infrared is a dull red, ultraviolet a pale violet. */
export function lightColor(nu: number) {
  const i = TONES.findIndex(([edge]) => edge >= nu);
  if (i === 0) return new THREE.Color(TONES[0][1]);
  if (i < 0) return new THREE.Color(TONES[TONES.length - 1][1]);
  const [from, a] = TONES[i - 1];
  const [to, b] = TONES[i];
  return mixColor(a, b, (nu - from) / (to - from));
}
const NAMES: [below: number, name: string][] = [
  [4, "infrared"],
  [4.8, "red"],
  [5.1, "orange"],
  [5.3, "yellow"],
  [6.1, "green"],
  [6.8, "blue"],
  [7.9, "violet"],
];
export const lightName = (nu: number) =>
  NAMES.find(([below]) => nu < below)?.[1] ?? "ultraviolet";
export const lightLabel = (nu: number) =>
  `${nu.toFixed(1)} × 10¹⁴ Hz, ${lightName(nu)}`;

/** Shape of the measured current: 0 at the stopping potential, then saturation. */
export const collected = (potential: number, cutoff: number) =>
  potential <= -cutoff
    ? 0
    : 1 - Math.exp(-(((potential + cutoff) / 1.5) ** 1.3));

const flat = (
  color: THREE.ColorRepresentation,
  options: THREE.MeshBasicMaterialParameters = {},
) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...options });
const FORWARD = new THREE.Vector3(1, 0, 0);
const UP = new THREE.Vector3(0, 1, 0);

/** Evenly spread starting times for a stream of particles. */
export const golden = (i: number) => wrap(i * 0.618034);

/** Little wave packets. Higher frequency: other colour and more waves. */
export function photons(
  kit: Kit,
  count: number,
  { size = 0.62, parent }: { size?: number; parent?: THREE.Object3D } = {},
) {
  const core = flat("#ffffff");
  const glow = flat("#ffffff", {
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });
  const items = Array.from({ length: count }, () => {
    const group = kit.group([0, 0, 0], parent);
    const parts = [core, glow].map((material) =>
      kit.mesh(new THREE.BufferGeometry(), material, [0, 0, 0], group),
    );
    parts[0].userData.lift = 0.25;
    parts[1].userData.lift = 0.2;
    group.visible = false;
    return { group, parts };
  });
  let shown = -1;
  const way = new THREE.Vector3();
  return {
    look(nu: number) {
      const waves = clamp(Math.round(nu * 0.9) / 2, 1, 7);
      const color = lightColor(nu);
      glow.color.copy(color);
      core.color.copy(color).lerp(new THREE.Color("#ffffff"), 0.25);
      if (waves === shown || !items.length) return;
      shown = waves;
      const curve = new THREE.CatmullRomCurve3(
        packet([-size / 2, 0, 0], [size / 2, 0, 0], {
          waves,
          height: size * 0.2,
          points: Math.round(waves * 8),
        }).map((point) => new THREE.Vector3(...point)),
      );
      [0.022, 0.06].forEach((radius, k) => {
        items[0].parts[k].geometry.dispose();
        const shape = new THREE.TubeGeometry(
          curve,
          Math.round(waves * 9),
          radius * Math.sqrt(size / 0.62),
          5,
        );
        for (const { parts } of items) parts[k].geometry = shape;
      });
    },
    /** Puts packet i on the way from one place to another. */
    fly(i: number, from: V3, to: V3, u: number, visible = true) {
      const { group } = items[i];
      group.visible = visible && u > 0 && u < 1;
      if (!group.visible) return;
      way.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
      group.position.set(...from).addScaledVector(way, u);
      group.quaternion.setFromUnitVectors(FORWARD, way.normalize());
      group.scale.setScalar(Math.max(0.01, smooth(u, 0, 0.08)));
    },
  };
}

export interface Shot {
  from: V3;
  hit: V3;
}
/** Photons that hit a surface, and the electrons that may leave it. */
export function shots(
  kit: Kit,
  list: Shot[],
  {
    size,
    electron = 0.1,
    parent,
  }: { size?: number; electron?: number; parent?: THREE.Object3D } = {},
) {
  const waves = photons(kit, list.length, { size, parent });
  const balls = list.map(() => {
    const ball = kit.electron(parent);
    ball.visible = false;
    return { ball, scale: electron / 0.1 };
  });
  return ({
    phase,
    nu,
    share = 1,
    split = 0.4,
    leave,
  }: {
    phase: number;
    nu: number;
    /** Part of the photons that are there: the intensity. */
    share?: number;
    /** Part of the cycle in which the photon flies. */
    split?: number;
    /** Place of electron i, s = 0…1 after the hit. Null hides it. */
    leave: (i: number, s: number) => V3 | null;
  }) => {
    waves.look(nu);
    list.forEach(({ from, hit }, i) => {
      const u = wrap(phase + golden(i));
      const on = (i + 0.5) / list.length <= share + 1e-6;
      waves.fly(i, from, hit, u / split, on);
      const { ball, scale } = balls[i];
      const s = (u - split) / (1 - split);
      const place = on && s > 0 ? leave(i, s) : null;
      ball.visible = !!place;
      if (!place) return;
      ball.position.set(...place);
      ball.scale.setScalar(
        scale * Math.max(0.01, smooth(s, 0, 0.05) * smooth(1 - s, 0, 0.08)),
      );
    });
  };
}

/** Lamp with a visible beam of light towards a target. */
export function lamp(
  kit: Kit,
  at: V3,
  target: V3,
  {
    size = 0.34,
    spot = 0.45,
    level = false,
    parent,
  }: {
    size?: number;
    spot?: number;
    /** The beam ends on a horizontal surface at the height of the target. */
    level?: boolean;
    parent?: THREE.Object3D;
  } = {},
) {
  const way = new THREE.Vector3(...target).sub(new THREE.Vector3(...at));
  const length = way.length();
  const group = kit.group(at, parent);
  group.quaternion.setFromUnitVectors(UP, way.normalize());
  kit.cylinder(
    size * 0.8,
    size * 1.9,
    kit.metal("#6F5FB0"),
    [0, -size * 1.2, 0],
    group,
    size,
  );
  kit.cylinder(
    size * 1.12,
    0.09,
    kit.metal("#CBD5E1"),
    [0, -size * 0.24, 0],
    group,
  );
  const face = flat("#ffffff");
  kit.cylinder(
    size * 0.95,
    0.05,
    face,
    [0, -size * 0.12, 0],
    group,
  ).userData.lift = 0.1;
  const light = flat("#ffffff", {
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const cone = kit.mesh(
    new THREE.CylinderGeometry(spot, size * 0.9, length, 28, 1, true),
    light,
    [0, length / 2, 0],
    group,
  );
  cone.userData.lift = -0.6;
  if (level) {
    const ends = cone.geometry.getAttribute("position");
    const back = group.quaternion.clone().invert();
    const drop = target[1] - at[1];
    const near = new THREE.Vector3();
    const far = new THREE.Vector3();
    // The first ring of the cylinder is the far end of the beam.
    for (let i = 0; i < ends.count / 2; i++) {
      far.fromBufferAttribute(ends, i).add(cone.position);
      near.fromBufferAttribute(ends, i + ends.count / 2).add(cone.position);
      far.applyQuaternion(group.quaternion);
      near.applyQuaternion(group.quaternion);
      far.sub(near);
      near.addScaledVector(far, (drop - near.y) / far.y);
      near.applyQuaternion(back).sub(cone.position);
      ends.setXYZ(i, near.x, near.y, near.z);
    }
  }
  const off = new THREE.Color("#3A2C66");
  return (nu: number, strength = 1) => {
    const color = lightColor(nu);
    face.color.copy(off).lerp(color, clamp(strength * 1.6));
    light.color.copy(color);
    light.opacity = 0.03 + 0.17 * clamp(strength);
    cone.visible = strength > 0.02;
  };
}

/** Evacuated tube with emitter C and collector A, lit through a quartz window. */
export function photoTube(
  kit: Kit,
  at: V3,
  { length = 3.4, phi = 2.14, count = 14, radius = 0.86 } = {},
) {
  const group = kit.group(at);
  const half = length / 2;
  const glass = kit.cylinder(
    radius,
    length + 1.1,
    kit.material("#9CC9F0", { opacity: 0.16 }),
    [0, 0, 0],
    group,
  );
  glass.rotation.z = Math.PI / 2;
  glass.userData.lift = 0.9;
  for (const side of [-1, 1]) {
    const ring = kit.mesh(
      new THREE.TorusGeometry(radius, 0.05, 8, 40),
      kit.metal("#94A3B8"),
      [side * (half + 0.55), 0, 0],
      group,
    );
    ring.rotation.y = Math.PI / 2;
    const pin = kit.cylinder(
      0.05,
      0.75,
      kit.metal("#CBD5E1"),
      [side * (half + 0.4), 0, 0],
      group,
    );
    pin.rotation.z = Math.PI / 2;
  }
  const face = -half + 0.06;
  kit.box([0.12, 1.15, 1.05], kit.metal("#D9B45B"), [-half, 0, 0], group);
  kit.box([0.1, 1.15, 1.05], kit.metal("#B8C4D4"), [half, 0, 0], group);
  const signs = [
    kit.group([-half, 0.86, 0], group),
    kit.group([half, 0.86, 0], group),
  ];
  const marks = signs.map((holder) => [
    kit.text("+", 0.62, "#FF8A8A", [0, 0, 0], holder).holder,
    kit.text("−", 0.62, "#8FB8FF", [0, 0, 0], holder).holder,
  ]);
  const source: V3 = [half * 0.55, radius + 1.05, 0.55];
  const shine = lamp(kit, source, [face, 0, 0], {
    size: 0.28,
    spot: 0.42,
    parent: group,
  });
  const window = kit.cylinder(
    0.36,
    0.1,
    kit.material("#E0F2FE", { opacity: 0.6 }),
    [-0.42, radius - 0.03, 0.2],
    group,
  );
  window.userData.lift = 1.1;
  const fire = shots(
    kit,
    Array.from({ length: count }, (_, i): Shot => ({
      from: source,
      hit: [face, (spread(i, 0) - 0.5) * 0.8, (spread(i, 2) - 0.5) * 0.7],
    })),
    { size: 0.46, electron: 0.085, parent: group },
  );
  const gap = length - 0.14;
  return {
    group,
    half,
    source,
    update({
      phase,
      nu,
      share,
      potential,
    }: {
      phase: number;
      nu: number;
      share: number;
      /** Potential of plate A in volt. */
      potential: number;
    }) {
      shine(nu, share);
      const most = fastest(nu, phi);
      marks.forEach(([plus, minus], k) => {
        const sign = k ? potential : -potential;
        plus.visible = sign > 0.05;
        minus.visible = sign < -0.05;
      });
      fire({
        phase,
        nu,
        share,
        split: 0.34,
        leave: (i, s) => {
          if (most <= 0.01) return null;
          // The electrons have different energies, up to the largest one.
          const energy = most * (i ? 0.2 + 0.8 * spread(i, 2) : 1);
          const time = s * 4.2;
          const speed = Math.sqrt(2 * energy);
          const x = speed * time + (potential / gap / 2) * time * time;
          if (x < 0 || x > gap) return null;
          const drift = (spread(i, 1) - 0.5) * 0.7 * Math.min(1, x / gap);
          return [
            face + x,
            (spread(i, 0) - 0.5) * 0.8 + drift * 0.6,
            (spread(i, 2) - 0.5) * 0.7 + drift,
          ];
        },
      });
    },
  };
}

/** Metal block with free electrons that move about inside. */
export function metalBlock(
  kit: Kit,
  at: V3,
  [w, h, d]: V3,
  color = "#9FB2CC",
  count = 12,
) {
  const skin = kit.material(color, { opacity: 0.42 });
  const block = kit.box([w, h, d], skin, at);
  block.userData.lift = 0.2;
  const balls = Array.from({ length: count }, () => kit.electron());
  for (let i = 0; i < Math.round(count * 0.8); i++) {
    const ion = kit.ion("+", INK.ion, 0.13);
    ion.position.set(
      at[0] + (golden(i) - 0.5) * w * 0.88,
      at[1] + (spread(i, 2) - 0.5) * h * 0.65,
      at[2] + (spread(i, 0) - 0.5) * d * 0.7,
    );
  }
  return {
    skin,
    move(t: number, pace = 1) {
      balls.forEach((ball, i) =>
        ball.position.set(
          at[0] +
            Math.sin(t * pace * (0.5 + spread(i, 1)) + i * 2.4) * w * 0.44,
          at[1] +
            Math.sin(t * pace * (0.7 + spread(i, 2)) + i * 1.7) * h * 0.36,
          at[2] +
            Math.cos(t * pace * (0.6 + spread(i, 0)) + i * 3.1) * d * 0.38,
        ),
      );
    },
  };
}
