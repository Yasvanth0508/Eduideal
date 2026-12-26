import * as THREE from "three";
import { clamp, noise, smooth, type Kit, type V3 } from "./lab";
import { packet, string } from "./waves";

/** Colours of the nuclear world, chosen for the dark room. */
export const NUC = {
  proton: "#FF5A5F",
  neutron: "#A9BEE3",
  electron: "#FFD84D",
  positron: "#FF9AD5",
  energy: "#FFC53D",
  gamma: "#C38BFF",
  glue: "#3EE787",
  push: "#FF7A59",
  uranium: "#7BE36B",
  water: "#3BA7F0",
  steel: "#8A9BB5",
  hot: "#FF7A3D",
};

/** Symbols of the elements with Z = 1, 2, 3 … */
export const ELEMENTS =
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm".split(
    " ",
  );
const RAISED = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const LOWERED = "₀₁₂₃₄₅₆₇₈₉";
const small = (value: number, digits: string) =>
  String(Math.round(value)).replace(/\d/g, (c) => digits[Number(c)]);
/** (6, 12) → "¹²₆C" */
export const nuclide = (z: number, a: number) =>
  `${small(a, RAISED)}${small(z, LOWERED)}${ELEMENTS[Math.round(z) - 1] ?? ""}`;
/** (6, 12) → "¹²C" */
export const isotope = (z: number, a: number) =>
  `${small(a, RAISED)}${ELEMENTS[Math.round(z) - 1] ?? ""}`;

/** Middle of the valley of stability. */
export const stableNeutrons = (z: number) => z + 0.0064 * z * z;
/** Protons of the most stable real nucleus for A = 1, 2, 3 … 245. */
const BEST =
  "1 1 2 2 2 3 3 4 4 5 5 6 6 7 7 8 8 8 9 10 10 10 11 12 12 12 13 14 14 14 15 16 16 16 17 16 17 18 19 20 19 20 20 20 21 22 22 22 22 22 23 24 24 24 25 26 26 26 27 28 28 28 29 30 29 30 30 30 31 32 31 32 32 32 33 34 34 34 35 36 35 36 36 36 37 38 38 38 39 40 40 40 41 42 42 42 42 42 44 44 44 44 45 46 46 46 47 46 47 48 48 48 49 50 50 50 50 50 50 50 51 52 51 52 52 52 53 54 54 54 54 54 55 56 56 56 56 56 57 58 59 60 60 60 60 60 62 62 62 62 63 62 63 64 64 64 64 64 65 66 66 66 66 66 67 68 68 68 69 70 70 70 70 70 71 72 72 72 72 72 73 74 74 74 75 76 76 76 76 76 77 78 77 78 78 78 79 80 80 80 80 80 81 82 81 82 82 82 83 84 84 84 84 84 85 86 86 86 87 86 88 88 88 88 89 88 90 90 90 90 91 90 92 92 92 92 93 92 94 94 95 94 95 96 96".split(
    " ",
  );
/** Whole number of protons, for names such as iron-56. */
export const bestProtons = (a: number) =>
  Number(BEST[Math.min(BEST.length, Math.max(1, Math.round(a))) - 1]);
export const stableProtons = (a: number) => a / (1.98 + 0.0155 * a ** (2 / 3));

/** Measured binding energy per nucleon in MeV at some mass numbers. */
const MEASURED: [a: number, energy: number][] = [
  [1, 0],
  [2, 1.112],
  [3, 2.7],
  [4, 7.074],
  [6, 5.332],
  [7, 5.606],
  [9, 6.463],
  [12, 7.68],
  [14, 7.476],
  [16, 7.976],
  [20, 8.032],
  [27, 8.332],
  [32, 8.493],
  [40, 8.551],
  [56, 8.79],
  [63, 8.752],
  [84, 8.717],
  [100, 8.605],
  [127, 8.445],
  [141, 8.354],
  [184, 8.005],
  [197, 7.916],
  [208, 7.867],
  [235, 7.591],
  [238, 7.57],
  [245, 7.5],
];
export function bindingPerNucleon(a: number) {
  const at = MEASURED.findIndex(([mass]) => mass >= a);
  if (at <= 0) return at ? 7.5 : 0;
  const [a0, e0] = MEASURED[at - 1];
  const [a1, e1] = MEASURED[at];
  return e0 + ((e1 - e0) * (a - a0)) / (a1 - a0);
}

const packs = new Map<number, V3[]>();
/**
 * Balls of radius 1 packed into a round drop, the innermost first.
 * Taking only the first n of them gives a smaller round drop.
 */
export function pack(count: number): V3[] {
  const known = packs.get(count);
  if (known) return known;
  const size = 1.02 * Math.cbrt(count);
  const spots = Array.from({ length: count }, (_, i): V3 => {
    const r = count === 1 ? 0 : size * Math.cbrt((i + 0.5) / count);
    const y = 1 - 2 * ((i * 0.6180339 + 0.5) % 1);
    const turn = i * 2.399963 * 1.7;
    const flat = Math.sqrt(1 - y * y);
    return [r * flat * Math.cos(turn), r * y, r * flat * Math.sin(turn)];
  });
  const rounds = count > 120 ? 60 : 110;
  for (let round = 0; round < rounds; round++) {
    const pull = 1 - 0.035 * (1 - round / rounds);
    for (const p of spots) for (let k = 0; k < 3; k++) p[k] *= pull;
    for (let i = 0; i < count; i++)
      for (let j = 0; j < i; j++) {
        const [a, b] = [spots[i], spots[j]];
        const x = a[0] - b[0];
        const y = a[1] - b[1];
        const z = a[2] - b[2];
        const gap = Math.sqrt(x * x + y * y + z * z) || 1e-3;
        if (gap >= 1.84) continue;
        const push = (0.5 * (1.84 - gap)) / gap;
        a[0] += x * push;
        a[1] += y * push;
        a[2] += z * push;
        b[0] -= x * push;
        b[1] -= y * push;
        b[2] -= z * push;
      }
  }
  const middle = [0, 1, 2].map(
    (k) => spots.reduce((sum, p) => sum + p[k], 0) / count,
  );
  for (const p of spots) for (let k = 0; k < 3; k++) p[k] -= middle[k];
  spots.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  packs.set(count, spots);
  return spots;
}

const mixes = new Map<string, boolean[]>();
/** Which of `total` nucleons are protons, so that equal ones never clump. */
export function mix(protons: number, total: number): boolean[] {
  const key = `${protons}|${total}`;
  const known = mixes.get(key);
  if (known) return known;
  const spots = pack(total);
  const kinds: boolean[] = [];
  const debt: number[] = [];
  let left = protons;
  for (let i = 0; i < total; i++) {
    // Each nucleon balances what its finished neighbours have too much of.
    let near = 0;
    let owed = 0;
    for (let j = 0; j < i; j++) {
      const [a, b] = [spots[i], spots[j]];
      if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 2.4) continue;
      near++;
      owed += debt[j];
    }
    const wish = left / (total - i) + (near ? (owed / near) * 1.6 : 0);
    const proton = left >= total - i || (left > 0 && wish > 0.5);
    kinds.push(proton);
    debt.push(left / (total - i) - (proton ? 1 : 0));
    if (proton) left--;
  }
  mixes.set(key, kinds);
  return kinds;
}

const tones = new Map<string, THREE.Color>();
const tone = (color: string) => {
  let known = tones.get(color);
  if (!known) tones.set(color, (known = new THREE.Color(color)));
  return known;
};

/** Many balls drawn in one go: position, size and colour of each can change. */
export function swarm(
  kit: Kit,
  count: number,
  radius = 0.16,
  parent: THREE.Object3D = kit.root,
) {
  const detail = count > 120 ? 12 : count > 40 ? 16 : 22;
  const mesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(radius, detail, Math.round(detail * 0.7)),
    kit.material("#ffffff", { roughness: 0.3, clearcoat: 0.6 }),
    count,
  );
  mesh.frustumCulled = false;
  parent.add(mesh);
  const matrices = mesh.instanceMatrix.array as Float32Array;
  matrices.fill(0);
  const shade = new THREE.Color();
  const swarmed = {
    mesh,
    put(i: number, x: number, y: number, z: number, size = 1) {
      const at = i * 16;
      matrices[at] = matrices[at + 5] = matrices[at + 10] = size;
      matrices[at + 12] = x;
      matrices[at + 13] = y;
      matrices[at + 14] = z;
      matrices[at + 15] = 1;
      mesh.instanceMatrix.needsUpdate = true;
    },
    /** `light` below 1 darkens the colour, for balls deep inside. */
    paint(i: number, color: string, light = 1) {
      mesh.setColorAt(i, shade.copy(tone(color)).multiplyScalar(light));
      mesh.instanceColor!.needsUpdate = true;
    },
  };
  for (let i = 0; i < count; i++) swarmed.paint(i, NUC.neutron);
  return swarmed;
}

/**
 * Light of a ball: the skin is bright, the cracks between the balls dark.
 * Only a few levels, so the 2D renderer can reuse its painted balls.
 */
export const depthLight = (spot: V3, size: number) =>
  0.5 +
  0.1 * Math.round(5 * Math.min(1, (Math.hypot(...spot) / (size || 1)) ** 2));

/** Finished nucleus with Z protons and N neutrons. */
export function nucleus(
  kit: Kit,
  Z: number,
  N: number,
  {
    ball = 0.16,
    at = [0, 0, 0] as V3,
    parent = kit.root as THREE.Object3D,
    glow = "",
  } = {},
) {
  const group = kit.group(at, parent);
  const total = Z + N;
  const spots = pack(total).map(([x, y, z]): V3 => [
    x * ball,
    y * ball,
    z * ball,
  ]);
  const protons = mix(Z, total);
  const size = Math.max(...spots.map((spot) => Math.hypot(...spot)));
  const balls = swarm(kit, total, ball, group);
  protons.forEach((proton, i) =>
    balls.paint(
      i,
      proton ? NUC.proton : NUC.neutron,
      total > 4 ? depthLight(spots[i], size) : 1,
    ),
  );
  const radius = size + ball;
  const halo = glow
    ? kit.halo(glow, radius * 4.6, [0, 0, 0], group)
    : undefined;
  if (halo) {
    halo.userData.lift = -radius * 2;
    halo.material.opacity = 0.55;
  }
  /** Lets the nucleons tremble. Zero is perfectly calm. */
  const shake = (t: number, amount = 0.02) =>
    spots.forEach(([x, y, z], i) =>
      balls.put(
        i,
        x + Math.sin(t * 9 + i * 1.7) * amount,
        y + Math.sin(t * 11 + i * 2.3) * amount,
        z + Math.sin(t * 10 + i * 3.1) * amount,
      ),
    );
  shake(0, 0);
  return { group, balls, spots, protons, radius, halo, shake };
}

/** Flash of energy that grows, sends out sparks and fades, for u from 0 to 1. */
export function burst(
  kit: Kit,
  color: string = NUC.energy,
  size = 2.4,
  count = 14,
) {
  const core = kit.halo(color, 1);
  core.userData.lift = 1;
  const rays = Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const flat = Math.sqrt(1 - y * y);
    const ray = kit.halo(color, 0.2);
    ray.userData.lift = 1;
    return {
      ray,
      way: [flat * Math.cos(i * 2.4), y, flat * Math.sin(i * 2.4)] as V3,
      speed: 0.7 + 0.5 * noise(i, 3),
    };
  });
  return ([x, y, z]: V3, u: number) => {
    const shown = u > 0.001 && u < 0.999;
    core.visible = shown;
    for (const { ray } of rays) ray.visible = shown;
    if (!shown) return;
    const open = 1 - (1 - u) ** 3;
    core.position.set(x, y, z);
    core.scale.setScalar(size * (0.3 + 1.1 * open));
    core.material.opacity = (1 - u) ** 1.5;
    for (const { ray, way, speed } of rays) {
      const r = size * open * speed;
      ray.position.set(x + way[0] * r, y + way[1] * r, z + way[2] * r);
      ray.scale.setScalar(size * 0.14 * (1 - u) + 0.02);
      ray.material.opacity = 1 - u;
    }
  };
}

/** Moving particle with a tail of light. `ball` shows the particle itself. */
export function comet(
  kit: Kit,
  color: string,
  { ball = 0.13, tail = 7, gap = 0.022, sign = "" } = {},
) {
  const body = kit.ion(sign, color, ball, kit.root, "#1E293B");
  body.visible = false;
  const lights = Array.from({ length: tail }, (_, k) => {
    const light = kit.halo(color, ball * (4.2 - (3 * k) / tail));
    light.material.opacity = 0.7 * (1 - k / tail);
    light.userData.lift = k ? -0.1 : -ball * 2;
    light.visible = false;
    return light;
  });
  return (path: (u: number) => V3, u: number, visible = true) => {
    const shown = visible && u >= 0 && u <= 1;
    body.visible = shown;
    if (shown) body.position.set(...path(u));
    lights.forEach((light, k) => {
      const back = u - k * gap;
      light.visible = shown && back >= 0;
      if (light.visible) light.position.set(...path(back));
    });
  };
}
/** Straight path for a comet. */
export const straight =
  (from: V3, to: V3) =>
  (u: number): V3 => [
    from[0] + (to[0] - from[0]) * u,
    from[1] + (to[1] - from[1]) * u,
    from[2] + (to[2] - from[2]) * u,
  ];

/** Gamma photon: a short wave that runs from one place to another. */
export function photon(kit: Kit, color: string = NUC.gamma, length = 0.9) {
  const line = string(kit, color, 0.03);
  line.mesh.material = new THREE.MeshBasicMaterial({ color });
  line.mesh.userData.lift = 0.5;
  return (from: V3, to: V3, u: number, visible = true) => {
    const shown = visible && u > 0 && u < 1;
    line.mesh.visible = shown;
    if (!shown) return;
    const path = straight(from, to);
    const reach = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
    const head = u * (1 + length / reach);
    const end = path(clamp(head));
    const start = path(clamp(head - length / reach));
    line.draw(
      packet(start, end, { waves: 5, height: 0.13, phase: -u * 40 }),
      head - length / reach < 0.98,
    );
  };
}

/** Seconds since the present step began. */
export function stepClock() {
  let before = -1;
  let seconds = 0;
  return (step: number, dt: number) => {
    seconds = step === before ? seconds + dt : 0;
    before = step;
    return seconds;
  };
}

/**
 * Plays a process that is cut into steps. Step i runs from marks[i] to
 * marks[i + 1], waits there, and starts again.
 */
export function story(marks: number[], pace = 0.1, wait = 1.8) {
  const clock = stepClock();
  return (step: number, dt: number) => {
    const from = marks[Math.min(step, marks.length - 2)];
    const to = marks[Math.min(step + 1, marks.length - 1)];
    const run = (to - from) / pace;
    const at = clock(step, dt) % (run + wait);
    return Math.min(to, from + at * pace);
  };
}

/** Flat picture in the scene that is painted again when its key changes. */
export function board(
  kit: Kit,
  at: V3,
  [width, height]: [number, number],
  parent?: THREE.Object3D,
  pixels = 128,
) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * pixels);
  canvas.height = Math.round(height * pixels);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    toneMapped: false,
  });
  material.addEventListener("dispose", () => texture.dispose());
  const mesh = kit.mesh(
    new THREE.PlaneGeometry(width, height),
    material,
    at,
    parent,
  );
  let shown: string | null = null;
  return {
    mesh,
    draw(
      key: string,
      paint: (
        context: CanvasRenderingContext2D,
        width: number,
        height: number,
      ) => void,
    ) {
      if (key === shown) return;
      shown = key;
      const context = canvas.getContext("2d")!;
      context.clearRect(0, 0, canvas.width, canvas.height);
      paint(context, canvas.width, canvas.height);
      texture.needsUpdate = true;
    },
  };
}

const FACE = '"Segoe UI", Inter, Arial, sans-serif';
/** Card with the big symbol ᴬ_Z X, as in the lesson. */
export function symbolCard(kit: Kit, at: V3, size = 1.7) {
  const card = board(kit, at, [size, size], undefined, 150);
  return Object.assign(
    (z: number, a: number, note = "", color = "#EAF2FF") =>
      card.draw(`${z}|${a}|${note}|${color}`, (context, w, h) => {
        context.fillStyle = "rgba(15,26,52,0.94)";
        context.strokeStyle = "rgba(140,200,248,0.6)";
        context.lineWidth = w * 0.014;
        context.beginPath();
        context.roundRect(w * 0.02, h * 0.02, w * 0.96, h * 0.96, w * 0.09);
        context.fill();
        context.stroke();
        const name = ELEMENTS[z - 1] ?? "?";
        context.textBaseline = "middle";
        context.textAlign = "left";
        context.fillStyle = "#EAF2FF";
        context.font = `700 ${h * 0.46}px ${FACE}`;
        context.fillText(name, w * 0.38, h * 0.47, w * 0.56);
        context.textAlign = "right";
        context.font = `700 ${h * 0.2}px ${FACE}`;
        context.fillStyle = NUC.energy;
        context.fillText(String(a), w * 0.36, h * 0.29);
        context.fillStyle = NUC.proton;
        context.fillText(String(z), w * 0.36, h * 0.66);
        context.textAlign = "center";
        context.fillStyle = color;
        context.font = `600 ${h * 0.1}px ${FACE}`;
        context.fillText(note, w / 2, h * 0.87, w * 0.9);
      }),
    { mesh: card.mesh },
  );
}

/** Beam balance. `set` tilts it: positive when the left side is heavier. */
export function balance(kit: Kit, at: V3, half = 2, height = 2.3) {
  const group = kit.group(at);
  const metal = kit.metal("#A9B8CF");
  const gold = kit.metal(NUC.energy);
  kit.cylinder(0.85, 0.12, metal, [0, 0.06, 0], group);
  kit.cylinder(0.07, height, metal, [0, height / 2, 0], group);
  const arm = kit.group([0, height, 0], group);
  const bar = kit.cylinder(0.055, half * 2, gold, [0, 0, 0], arm);
  bar.rotation.z = Math.PI / 2;
  kit.mesh(new THREE.SphereGeometry(0.15, 18, 12), gold, [0, height, 0], group);
  const cord = new THREE.LineBasicMaterial({ color: "#C7D5EA" });
  const pans = [-1, 1].map((side) => {
    const pan = kit.group([side * half, height, 0], group);
    kit.cylinder(0.92, 0.06, metal, [0, -1.25, 0], pan, 0.98);
    for (const turn of [0.5, 2.6, 4.7]) {
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(turn) * 0.9, -1.22, Math.sin(turn) * 0.9),
        ]),
        cord,
      );
      pan.add(line);
    }
    return pan;
  });
  let angle = 0;
  return {
    group,
    /** Things on the pans stand at y = -1.22 of these groups. */
    left: pans[0],
    right: pans[1],
    set(tilt: number, dt: number) {
      angle += (clamp(tilt, -1, 1) * 0.24 - angle) * Math.min(1, dt * 4);
      arm.rotation.z = angle;
      pans.forEach((pan, i) => {
        const side = i ? 1 : -1;
        pan.position.set(
          side * half * Math.cos(angle),
          height + side * half * Math.sin(angle),
          0,
        );
      });
    },
  };
}

/** Appears between a and b, stays, and fades between c and d. */
export const during = (x: number, a: number, b: number, c = 2, d = 3): number =>
  smooth(x, a, b) * (1 - smooth(x, c, d));

/** Moves balls smoothly to their goals, for swarms that rearrange. */
export function follower(count: number, start: V3 = [0, 0, 0]) {
  const now = Array.from({ length: count }, (): V3 => [...start]);
  return {
    now,
    move(i: number, goal: V3, share: number) {
      const p = now[i];
      for (let k = 0; k < 3; k++) p[k] += (goal[k] - p[k]) * share;
      return p;
    },
  };
}
