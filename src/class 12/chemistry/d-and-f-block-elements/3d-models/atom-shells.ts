import * as THREE from "three";
import { noise, type Kit, type V3 } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import {
  boxes,
  hund,
  shell,
  spinArrow,
} from "../../inorganic/3d-models/orbitals";

export interface Element {
  x: string;
  name: string;
  z: number;
  f?: number;
  d: number;
  s: number;
}
/** Free atoms of the 4f and 5f series. */
export const LANTHANOIDS: Element[] = [
  { x: "Ce", name: "Cerium", z: 58, f: 1, d: 1, s: 2 },
  { x: "Pr", name: "Praseodymium", z: 59, f: 3, d: 0, s: 2 },
  { x: "Nd", name: "Neodymium", z: 60, f: 4, d: 0, s: 2 },
  { x: "Pm", name: "Promethium", z: 61, f: 5, d: 0, s: 2 },
  { x: "Sm", name: "Samarium", z: 62, f: 6, d: 0, s: 2 },
  { x: "Eu", name: "Europium", z: 63, f: 7, d: 0, s: 2 },
  { x: "Gd", name: "Gadolinium", z: 64, f: 7, d: 1, s: 2 },
  { x: "Tb", name: "Terbium", z: 65, f: 9, d: 0, s: 2 },
  { x: "Dy", name: "Dysprosium", z: 66, f: 10, d: 0, s: 2 },
  { x: "Ho", name: "Holmium", z: 67, f: 11, d: 0, s: 2 },
  { x: "Er", name: "Erbium", z: 68, f: 12, d: 0, s: 2 },
  { x: "Tm", name: "Thulium", z: 69, f: 13, d: 0, s: 2 },
  { x: "Yb", name: "Ytterbium", z: 70, f: 14, d: 0, s: 2 },
  { x: "Lu", name: "Lutetium", z: 71, f: 14, d: 1, s: 2 },
];
export const ACTINOIDS: Element[] = [
  { x: "Th", name: "Thorium", z: 90, f: 0, d: 2, s: 2 },
  { x: "Pa", name: "Protactinium", z: 91, f: 2, d: 1, s: 2 },
  { x: "U", name: "Uranium", z: 92, f: 3, d: 1, s: 2 },
  { x: "Np", name: "Neptunium", z: 93, f: 4, d: 1, s: 2 },
  { x: "Pu", name: "Plutonium", z: 94, f: 6, d: 0, s: 2 },
  { x: "Am", name: "Americium", z: 95, f: 7, d: 0, s: 2 },
  { x: "Cm", name: "Curium", z: 96, f: 7, d: 1, s: 2 },
  { x: "Bk", name: "Berkelium", z: 97, f: 9, d: 0, s: 2 },
  { x: "Cf", name: "Californium", z: 98, f: 10, d: 0, s: 2 },
  { x: "Es", name: "Einsteinium", z: 99, f: 11, d: 0, s: 2 },
  { x: "Fm", name: "Fermium", z: 100, f: 12, d: 0, s: 2 },
  { x: "Md", name: "Mendelevium", z: 101, f: 13, d: 0, s: 2 },
  { x: "No", name: "Nobelium", z: 102, f: 14, d: 0, s: 2 },
  { x: "Lr", name: "Lawrencium", z: 103, f: 14, d: 1, s: 2 },
];
export const RAISED = (n: number) =>
  String(n).replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]);
/** "[Ar] 3d⁶ 4s²" */
export const written = (core: string, parts: [name: string, count: number][]) =>
  [
    `[${core}]`,
    ...parts
      .filter(([, count]) => count)
      .map(([name, count]) => `${name}${RAISED(count)}`),
  ].join(" ");

export interface Level {
  name: string;
  color: string;
  radius: number;
  /** Most electrons that are possible here. */
  most: number;
  /** Row of boxes. Levels without a place have no boxes. */
  row?: { y: number; size: number };
}
/** An atom with its shells on the left and its orbital boxes on the right. */
export function atom(
  kit: Kit,
  {
    levels,
    core,
    x = -1.95,
    side = 2.15,
  }: {
    levels: Level[];
    /** Inner electrons as one cloud: radius and name. */
    core?: [radius: number, name: string];
    x?: number;
    side?: number;
  },
) {
  const middle: V3 = [x, 2.15, 0];
  const place = kit.group(middle);
  kit.shadow(x, 0, 4.6, 3.2);
  const red = kit.material("#D9363E", { clearcoat: 1 });
  const grey = kit.material("#8693A5", { clearcoat: 1 });
  const round = new THREE.SphereGeometry(0.105, 14, 10);
  for (let i = 0; i < 16; i++) {
    const high = 1 - (2 * (i + 0.5)) / 16;
    const wide = Math.sqrt(1 - high * high);
    const angle = i * 2.4;
    const reach = i % 5 === 0 ? 0.05 : 0.17;
    kit.mesh(
      round,
      i % 2 ? red : grey,
      [Math.cos(angle) * wide * reach, high * reach, Math.sin(angle) * wide * reach],
      place,
    );
  }
  if (core) {
    const cloud = kit.mesh(
      new THREE.SphereGeometry(core[0], 30, 20),
      kit.material("#9DB4CC", { opacity: 0.2 }),
      [0, 0, 0],
      place,
    );
    cloud.renderOrder = 3;
    kit.label(core[1], [x, middle[1] + core[0] + 0.55, 0], { tone: "#64748B" });
  }
  const tilt = kit.group([0, 0, 0], place);
  tilt.rotation.x = -0.95;
  tilt.rotation.y = 0.12;
  const rings = levels.map((level, i) => ({
    level,
    ring: shell(kit, level.color, level.most, level.row ? 0.1 : 0.075, tilt),
    speed: (0.05 + 0.05 * noise(i, 5)) * (i % 2 ? 1 : -1),
  }));
  const rows = levels
    .filter(({ row }) => row)
    .map(({ name, color, most, row }) => {
      const count = most / 2;
      const spot = boxes(kit, {
        at: [side, row!.y, 0],
        count,
        size: row!.size,
        color,
      });
      const arrows = hund(most, count).map(([box, up]) => {
        const arrow = spinArrow(kit, up, undefined, row!.size * 1.45);
        arrow.position.set(...spot(box, up));
        return arrow;
      });
      const wide = (count * row!.size * 1.1) / 2;
      kit.label(name, [side - wide - 0.42, row!.y, 0.1], { tone: color });
      return { name, arrows };
    });
  const sign = kit.label("", [x, 0.12, 0.9], { tone: "#C0222E" });
  const shown = new Map<string, number>();
  return (
    t: number,
    counts: Record<string, number>,
    text: string,
  ) => {
    rings.forEach(({ level, ring, speed }) => {
      const goal = counts[level.name] ?? level.most;
      const now = shown.get(level.name) ?? goal;
      const next = Math.abs(goal - now) < 0.02 ? goal : now + (goal - now) * 0.15;
      shown.set(level.name, next);
      ring.set(level.radius, next, t, speed);
      ring.group.visible = next > 0.02 || level.row === undefined;
    });
    rows.forEach(({ name, arrows }) =>
      arrows.forEach((arrow, i) =>
        grow(arrow, Math.max(0, Math.min(1, (shown.get(name) ?? 0) - i))),
      ),
    );
    sign(text);
  };
}
