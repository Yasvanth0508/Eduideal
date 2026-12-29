import * as THREE from "three";
import { ATOM, grow, mix } from "../../biomolecules/3d-models/mol";
import { firstAtom, group, isGroup } from "../../organic/3d-models/groups";
import { formulaIn } from "../../organic/3d-models/formula";
import { namedAt, type Named } from "../../organic/3d-models/names";
import { smooth, type Frame, type Kit, type V3 } from "./kit";
import type { Control, Lab, Step, View } from "./stage";

/** Colours for atoms and groups that are not in ATOM. */
export const HUE = {
  Cl: "#2E9E5B",
  Br: "#A8471F",
  I: "#6D3FC0",
  F: "#5E9E12",
  K: "#8B5CF6",
  S: "#D09A10",
  Cu: "#C8713A",
  good: "#16A34A",
  bad: "#64748B",
};
const RULES: [RegExp, string][] = [
  [/^H₂O$/, ATOM.water],
  [/^H?Cl/, HUE.Cl],
  [/^H?Br/, HUE.Br],
  [/^I/, HUE.I],
  [/^F$/, HUE.F],
  [/^(Na|K)/, HUE.K],
  [/^S/, HUE.S],
  [/^(N|H₂N|HN)/, ATOM.N],
  [/^(O|HO)/, ATOM.O],
  [/^H[⁺]?$/, ATOM.H],
];
const tint = (text: string) =>
  RULES.find(([rule]) => rule.test(text))?.[1] ?? ATOM.C;

export interface Atom {
  text: string;
  /** One position per frame. 0 hides the atom, a short list keeps its last place. */
  at: (V3 | 0)[];
  r?: number;
  color?: string;
  /** Charge in each frame: "+", "-" or a space. */
  charge?: string;
  /** Draws a group such as NO₂ as one ball with its formula. */
  ball?: boolean;
}
/** First atom, second atom, order in each frame ("1", "2", "3", "0" or "." for partial). */
export type Link = [a: string, b: string, orders: string, color?: string];

const UP = new THREE.Vector3(0, 1, 0);
const last = <T>(list: ArrayLike<T>, i: number) =>
  list[Math.min(i, list.length - 1)];
/** Place in a frame. A hidden atom waits where it was seen before or next. */
const spot = (at: (V3 | 0)[], i: number): V3 => {
  for (let k = Math.min(i, at.length - 1); k >= 0; k--) {
    const place = at[k];
    if (place) return place;
  }
  return (at.find(Boolean) || [0, 0, 0]) as V3;
};

/**
 * Hydrogen sits directly on the oxygen or nitrogen that holds it, so water and
 * OH look the same in every model. Returns its places frame by frame.
 */
function settle<Name extends string>(
  name: Name,
  atoms: Record<Name, Atom>,
  links: [Name, Name, string, string?][],
  radius: Record<Name, number>,
): (V3 | 0)[] {
  const { text, at } = atoms[name];
  if (text !== "H") return at;
  const own = links.filter(([a, b]) => a === name || b === name);
  const frames = Math.max(
    at.length,
    ...own.flatMap(([a, b, orders]) => [
      orders.length,
      atoms[a].at.length,
      atoms[b].at.length,
    ]),
  );
  return Array.from({ length: frames }, (_, k) => {
    const place = last(at, k);
    const held = own.filter(([, , orders]) => Number(last(orders, k)));
    if (!place || held.length !== 1) return place;
    const partner = held[0][0] === name ? held[0][1] : held[0][0];
    if (!/^[ON]$/.test(firstAtom(atoms[partner].text))) return place;
    const [x, y, z] = spot(atoms[partner].at, k);
    const way = [place[0] - x, place[1] - y, place[2] - z];
    const far = Math.hypot(...way);
    const near = radius[partner] + 0.08;
    if (far <= near) return place;
    return [
      x + (way[0] / far) * near,
      y + (way[1] / far) * near,
      z + (way[2] / far) * near,
    ];
  });
}

/**
 * A reaction told as key frames. Atoms glide between their places while bonds
 * break and form half way, so nothing is ever swapped out of sight.
 */
export function morph<Name extends string>(
  kit: Kit,
  atoms: Record<Name, Atom>,
  links: [Name, Name, string, string?][],
  parent?: THREE.Object3D,
) {
  const names = Object.keys(atoms) as Name[];
  const balls = {} as Record<Name, THREE.Object3D>;
  /** Groups drawn with their real atoms, and the bonds that they turn away from. */
  const groups: {
    name: Name;
    face: (bonds: THREE.Vector3[], follow?: number) => void;
    ways: () => THREE.Vector3[];
  }[] = [];
  const radius = {} as Record<Name, number>;
  const badges: {
    name: Name;
    out: number;
    charge: string;
    plus: THREE.Object3D;
    minus: THREE.Object3D;
  }[] = [];
  for (const name of names) {
    const { text, r, color, charge, ball: whole } = atoms[name];
    const plain = /^H[⁺]?$/.test(text);
    const size =
      r ??
      (plain ? 0.19 : text.length > 3 ? 0.38 : text.length > 1 ? 0.33 : 0.27);
    let reach = size;
    if (kit.studio && !whole && isGroup(text)) {
      const carbon = color && color !== ATOM.O && color !== ATOM.N;
      const built = group(kit, text, {
        parent,
        color: carbon ? color : undefined,
        first: /^(H₂O|OH₂)$/.test(text) ? (color ?? tint(text)) : undefined,
        scale: Math.min(1.12, Math.max(0.86, size / 0.38)),
      });
      balls[name] = built.ball;
      groups.push({ name, face: built.face, ways: built.ways });
      reach = built.radius;
    } else
      balls[name] = kit.ion(
        text,
        color ?? tint(text),
        size,
        parent,
        plain ? "#334155" : "#ffffff",
      );
    radius[name] = reach;
    if (charge) {
      const out = kit.studio ? reach + 0.02 : reach * 0.78;
      const badge = (sign: string, tone: string) => {
        const ball = kit.ion(
          kit.studio ? "" : sign,
          tone,
          kit.studio ? 0.155 : 0.17,
          balls[name],
        );
        if (kit.studio)
          // A large sign, so the charge can be read on a phone too.
          kit.text(sign, 0.66, "#ffffff", [0, 0, 0], ball).plane.position.z =
            0.17;
        ball.position.set(out, out, reach * 0.6);
        return ball;
      };
      badges.push({
        name,
        out,
        charge,
        plus: badge("+", "#C0222E"),
        minus: badge("−", "#1D4ED8"),
      });
    }
  }
  const track = {} as Record<Name, (V3 | 0)[]>;
  for (const name of names)
    track[name] = kit.studio
      ? settle(name, atoms, links, radius)
      : atoms[name].at;
  const rod = new THREE.CylinderGeometry(0.07, 0.07, 1, 10);
  const dot = new THREE.SphereGeometry(0.045, 8, 6);
  const bonds = links.map(([a, b, orders, color = "#94A0AF"]) => {
    const most = Math.max(...[...orders].map((order) => Number(order) || 0));
    const material = kit.material(color, { roughness: 0.4 });
    const sticks = Array.from({ length: most }, () => {
      const stick = kit.mesh(rod, material, [0, 0, 0], parent);
      stick.userData.lift = -0.4;
      return stick;
    });
    const dots = orders.includes(".")
      ? [1, 2, 3, 4].map(() =>
          kit.mesh(dot, kit.material("#E9A20B"), [0, 0, 0], parent),
        )
      : [];
    return { a: balls[a], b: balls[b], from: a, to: b, orders, sticks, dots };
  });

  const along = new THREE.Vector3();
  const side = new THREE.Vector3();
  /** Turns the small atoms of each group away from its bonds. */
  const turn = (i: number, f: number, follow: number) => {
    for (const { name, face } of groups) {
      if (!balls[name].visible) continue;
      const ways = bonds
        .filter(
          ({ from, to, a, b, orders }) =>
            (from === name || to === name) &&
            a.visible &&
            b.visible &&
            !"0 ".includes(last(orders, f < 0.5 ? i : i + 1)),
        )
        .map(({ from, a, b }) =>
          new THREE.Vector3()
            .subVectors(b.position, a.position)
            .multiplyScalar(from === name ? 1 : -1)
            .normalize(),
        );
      face(ways, follow);
    }
  };
  /** Keeps each charge sign on the side with the most free room. */
  const corners = [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ].map(([x, y]) => new THREE.Vector3(x, y, 0));
  const sideStep = (follow: number) => {
    for (const { name, out, plus, minus } of badges) {
      if (!balls[name].visible) continue;
      const taken = groups.find((one) => one.name === name)?.ways() ?? [];
      const near = bonds
        .filter(({ from, to, sticks, dots }) => {
          const joined = from === name || to === name;
          return joined && [...sticks, ...dots].some(({ visible }) => visible);
        })
        .map(({ from, a, b }) =>
          new THREE.Vector3()
            .subVectors(b.position, a.position)
            .multiplyScalar(from === name ? 1 : -1)
            .normalize(),
        );
      const crowd = (corner: THREE.Vector3) =>
        Math.max(0, ...[...taken, ...near].map((way) => way.dot(corner)));
      const best = corners.reduce((a, b) =>
        crowd(b) < crowd(a) - 0.25 ? b : a,
      );
      for (const sign of [plus, minus]) {
        sign.position.x += (best.x * out - sign.position.x) * follow;
        sign.position.y += (best.y * out - sign.position.y) * follow;
      }
    }
  };
  const update = (u: number, follow = 0.16) => {
    const i = Math.max(0, Math.floor(u + 1e-6));
    const f = smooth(u - i, 0.05, 0.95);
    for (const name of names) {
      const at = track[name];
      const from = spot(at, i);
      const to = spot(at, i + 1);
      const [x, y, z] = mix(from, to, f);
      const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
      const lift = Math.min(0.8, far * 0.22) * Math.sin(Math.PI * f);
      balls[name].position.set(x, y, z + lift);
      const shown = last(at, i) ? 1 : 0;
      const next = last(at, i + 1) ? 1 : 0;
      grow(
        balls[name],
        shown === next
          ? shown
          : shown
            ? 1 - smooth(f, 0, 0.55)
            : smooth(f, 0.45, 1),
      );
    }
    for (const { charge, plus, minus } of badges) {
      const sign = last(charge, f < 0.5 ? i : i + 1);
      plus.visible = sign === "+";
      minus.visible = sign === "-";
    }
    for (const { a, b, orders, sticks, dots } of bonds) {
      const order = last(orders, f < 0.5 ? i : i + 1);
      const seen = a.visible && b.visible;
      along.subVectors(b.position, a.position);
      const length = along.length();
      side.set(-along.y, along.x, 0);
      if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
      side.normalize();
      const count = seen && length > 0.05 ? Number(order) || 0 : 0;
      sticks.forEach((stick, k) => {
        stick.visible = k < count;
        if (!stick.visible) return;
        const offset = (k - (count - 1) / 2) * 0.2;
        const thin = count > 1 ? 0.72 : 1;
        stick.position
          .addVectors(a.position, b.position)
          .multiplyScalar(0.5)
          .addScaledVector(side, offset);
        stick.scale.set(thin, length, thin);
        stick.quaternion.setFromUnitVectors(UP, along.clone().normalize());
      });
      dots.forEach((ball, k) => {
        ball.visible = seen && order === ".";
        ball.position.lerpVectors(a.position, b.position, 0.26 + k * 0.16);
      });
    }
    turn(i, f, follow);
    if (kit.studio) sideStep(follow);
  };
  update(0, 1);
  return { balls, update };
}

/** Lone pair: two electrons beside an atom, pointing along a direction. */
export function lonePair(kit: Kit, parent?: THREE.Object3D) {
  const items = [0, 1].map(() => kit.ion("", "#FACC15", 0.085, parent));
  return (
    at: THREE.Vector3 | V3,
    [dx, dy]: [number, number],
    visible = true,
    reach = 0.42,
  ) => {
    const [x, y, z] = Array.isArray(at) ? at : at.toArray();
    items.forEach((item, i) => {
      item.visible = visible;
      const s = i ? 0.12 : -0.12;
      item.position.set(
        x + dx * reach - dy * s,
        y + dy * reach + dx * s,
        z + 0.12,
      );
    });
  };
}

/**
 * Corners of a hexagon facing the viewer. Corner 0 is on the right, or at the
 * top when `turn` is 90. Then anticlockwise: 1 and 5 are ortho to it, 2 and 4
 * meta, 3 para. reach 1 is the corner itself, larger values lie outside.
 */
export const hexagon =
  (at: V3, size = 0.92, turn = 0) =>
  (corner: number, reach = 1): V3 => {
    const angle = ((corner * 60 + turn) * Math.PI) / 180;
    return [
      at[0] + Math.cos(angle) * size * reach,
      at[1] + Math.sin(angle) * size * reach,
      at[2],
    ];
  };

export interface Ring {
  at: V3;
  size?: number;
  turn?: number;
}
/** Benzene ring with its shared electron cloud in gold. */
export function benzene(
  kit: Kit,
  { at, size = 0.92, turn = 0 }: Ring,
  parent?: THREE.Object3D,
) {
  const corner = hexagon(at, size, turn);
  const carbon = kit.material(ATOM.C, { roughness: 0.3 });
  const stick = kit.material("#7B8796", { roughness: 0.4 });
  for (let i = 0; i < 6; i++) {
    const a = corner(i);
    const b = corner(i + 1);
    kit.mesh(new THREE.SphereGeometry(0.17, 18, 12), carbon, a, parent);
    const rod = kit.mesh(
      new THREE.CylinderGeometry(0.075, 0.075, size, 10),
      stick,
      mix(a, b, 0.5),
      parent,
    );
    rod.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
    rod.userData.lift = -0.4;
  }
  kit.mesh(
    new THREE.TorusGeometry(size * 0.56, 0.05, 8, 36),
    kit.material("#E9B21E", { roughness: 0.35 }),
    at,
    parent,
  );
}

/** Moves towards a target at a steady pace, so a reaction is always watchable. */
export function pace(perSecond: number) {
  let value = 0;
  return (target: number, dt: number) => {
    const most = Math.max(dt, 0.016) * perSecond;
    value += Math.max(-most, Math.min(most, target - value));
    return value;
  };
}

/** Lets the student scrub through the reaction. */
export const GO: Control = {
  id: "go",
  label: "Reaction progress",
  min: 0,
  max: 100,
  step: 1,
  initial: 0,
  display: (value) => `${Math.round(value)} %`,
};
/** Tour steps, each tied to one key frame of the reaction. */
export const frames = (
  final: number,
  steps: (Step & { f: number })[],
): Step[] =>
  steps.map(({ f, ...step }) => ({
    ...step,
    set: { ...step.set, go: (f / final) * 100 },
  }));

type Spot<Name extends string> = V3 | [atom: Name, dx: number, dy: number];
/** One reaction: key frames, tour steps and the extras around them. */
export interface Process<Name extends string = string> {
  id: string;
  label: string;
  /** Number of the last key frame. */
  final: number;
  atoms: Record<Name, Atom>;
  links: [NoInfer<Name>, NoInfer<Name>, string, string?][];
  steps: (Step & { f: number })[];
  legend: [string, string][];
  takeaway: string;
  view?: View;
  /** Nothing reacts here, so the progress slider is hidden. */
  still?: boolean;
  rings?: Ring[];
  /** Lone pairs: atom, direction, visibility in each frame. */
  pairs?: [NoInfer<Name>, [number, number], string][];
  /** Gold halo on the atom to watch, by frame. */
  glow?: [NoInfer<Name>, string][];
  /** Text, place, tour steps, colour. A place can ride on an atom. */
  labels?: [string, Spot<NoInfer<Name>>, number[], string?][];
  /** Names of molecules by formula, where the common list is not enough. */
  names?: Record<string, string>;
  /** Extra apparatus. Returns its own update. */
  extra?: (
    kit: Kit,
    scene: THREE.Group,
    balls: Record<Name, THREE.Object3D>,
  ) => (frame: Frame, u: number) => void;
}
/** Keeps atom names checked inside one reaction. */
export const reaction = <Name extends string>(value: Process<Name>) =>
  value as unknown as Process;

/** Prints the name of every molecule below it, in each step. */
function nameplates(
  kit: Kit,
  plan: Process,
  scene: THREE.Object3D,
  balls: Record<string, THREE.Object3D>,
) {
  const steps = plan.steps.map(({ f }, i) => {
    const told = (plan.labels ?? [])
      .filter(([, , shown]) => shown.includes(i))
      .map(([text]) => text);
    // The scene may already carry this name or the formula.
    const known = ({ name, formula }: Named) =>
      told.some(
        (text) =>
          text.toLowerCase().includes(name.toLowerCase()) ||
          (text.length > 4 &&
            name.toLowerCase().includes(text.toLowerCase())) ||
          formulaIn(text) === formula ||
          (formula === "NaCl" && text.startsWith("NaCl")),
      );
    return Number.isInteger(f)
      ? namedAt(plan, f).filter((one) => !known(one))
      : [];
  });
  const most = Math.max(0, ...steps.map((list) => list.length));
  const plates = Array.from({ length: most }, () => {
    const place = kit.group([0, 0, 0], scene);
    return { place, say: kit.label("", [0, 0, 0], { parent: place }) };
  });
  return (step: number, here: boolean) =>
    plates.forEach(({ place, say }, i) => {
      const one = here ? steps[step]?.[i] : undefined;
      if (one) {
        let [left, right, low, front] = [Infinity, -Infinity, Infinity, 0];
        for (const atom of one.atoms) {
          const { x, z } = balls[atom].position;
          // Small atoms of a group may hang lower than its first atom.
          const y =
            balls[atom].position.y +
            Math.min(
              0,
              ...balls[atom].children
                .filter(({ visible }) => visible)
                .map(({ position }) => position.y),
            );
          left = Math.min(left, x);
          right = Math.max(right, x);
          low = Math.min(low, y);
          front = Math.max(front, z);
        }
        place.position.set((left + right) / 2, low - 0.62, front);
        // A name never covers a ring that is drawn as one piece.
        const { x, y } = place.position;
        for (const { at, size = 0.92 } of plan.rings ?? [])
          if (Math.hypot(x - at[0], y - at[1]) < size * 1.25)
            place.position.set(at[0] - size * 1.25, at[1] - size * 1.5, front);
      }
      say(one?.name ?? "");
    });
}

export function processLab({
  modes,
  controls = [],
  ...lab
}: Omit<Lab, "modes" | "build"> & { modes: Process[] }): Lab & {
  plans: Process[];
} {
  return {
    ...lab,
    plans: modes,
    controls: [
      {
        ...GO,
        modes: modes.filter(({ still }) => !still).map(({ id }) => id),
      },
      ...controls,
    ],
    modes: modes.map(({ id, label, steps, legend, takeaway, view, final }) => ({
      id,
      label,
      legend,
      takeaway,
      view,
      steps: frames(final, steps),
    })),
    build(kit, id) {
      const plan = modes.find((mode) => mode.id === id)!;
      const scene = kit.group();
      plan.rings?.forEach((ring) => benzene(kit, ring, scene));
      const { balls, update } = morph(kit, plan.atoms, plan.links, scene);
      kit.shadow(0, 0, 7.6, 2.6);
      const pairs = (plan.pairs ?? []).map(([name, way, shown]) => {
        const place = lonePair(kit, scene);
        const reach = (plan.atoms[name].r ?? 0.3) + 0.13;
        return (i: number) =>
          place(
            balls[name].position,
            way,
            last(shown, i) === "1" && balls[name].visible,
            reach,
          );
      });
      const glows = (plan.glow ?? []).map(([name, shown]) => {
        const light = kit.mesh(
          new THREE.SphereGeometry((plan.atoms[name].r ?? 0.3) + 0.17, 20, 14),
          kit.material("#FFC21A", { opacity: 0.45, side: THREE.BackSide }),
          [0, 0, 0],
          scene,
        );
        // Behind the atom, so its own colour and letter stay clear.
        light.userData.lift = -1.4;
        return (i: number, t: number) => {
          light.visible = last(shown, i) === "1" && balls[name].visible;
          light.position.copy(balls[name].position);
          light.scale.setScalar(1 + 0.06 * Math.sin(t * 3));
        };
      });
      const names = (plan.labels ?? []).map(([text, at, steps, tone]) => {
        const say =
          typeof at[0] === "string"
            ? kit.label(text, [at[1], at[2], 0.2], {
                steps,
                tone,
                parent: balls[at[0]],
              })
            : kit.label(text, at as V3, { steps, tone, parent: scene });
        // A name appears when the atoms have arrived, not before.
        return (here: boolean) => say(here ? text : "");
      });
      const tell = kit.studio ? nameplates(kit, plan, scene, balls) : null;
      const extra = plan.extra?.(kit, scene, balls);
      const run = pace(0.6);
      return (frame) => {
        const goal = (frame.v.go / 100) * plan.final;
        const u = run(goal, frame.dt);
        const here = Math.abs(goal - u) < 0.35;
        names.forEach((show) => show(here));
        tell?.(frame.step, here);
        const near = Math.round(u);
        update(u);
        pairs.forEach((show) => show(near));
        glows.forEach((show) => show(near, frame.t));
        extra?.(frame, u);
        scene.rotation.y = Math.sin(frame.t * 0.55) * 0.09;
      };
    },
  };
}
