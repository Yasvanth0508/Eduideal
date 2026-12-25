import * as THREE from "three";
import {
  noise,
  wrap,
  type Kit,
  type V3,
} from "../../electrochemistry/3d-models/kit";
import { ATOM } from "../../biomolecules/3d-models/mol";
import { HUE } from "../../electrochemistry/3d-models/reaction";

export { ATOM, HUE };
/** Alkyl group R. */
export const R = "#3E7D5A";
export const NEW = "#16A34A";
export const GOLD = "#E9A20B";
/** Height at which the molecules float. */
export const Y = 2.2;
export const at = (x: number, y: number, z = 0): V3 => [x, Y + y, z];

export const L = {
  C: [ATOM.C, "Carbon"],
  N: [ATOM.N, "Nitrogen"],
  O: [ATOM.O, "Oxygen"],
  H: [ATOM.H, "Hydrogen"],
  R: [R, "Alkyl group R"],
  Cl: [HUE.Cl, "Chlorine"],
  Br: [HUE.Br, "Bromine"],
  S: [HUE.S, "Sulphur"],
  water: [ATOM.water, "Water"],
  pair: ["#FACC15", "Lone pair"],
  bond: [NEW, "New bond"],
  ring: ["#E9B21E", "Shared ring electrons"],
} satisfies Record<string, [string, string]>;

/** Hot plate under the reaction. Returns a heat setter from 0 to 1. */
export function hotplate(kit: Kit, x = 0, radius = 1.5) {
  const cold = new THREE.Color("#CBD5E1");
  const hot = new THREE.Color("#F2590D");
  kit.cylinder(radius, 0.18, kit.metal("#64748B"), [x, 0.1, 0]);
  const plate = kit.material("#CBD5E1");
  kit.cylinder(radius * 0.86, 0.05, plate, [x, 0.21, 0]);
  return (heat: number) => {
    plate.color.copy(cold).lerp(hot, heat);
  };
}

/** Ice bath that keeps the reaction near 273 K. */
export function icebath(kit: Kit, x = 0) {
  const group = kit.group([x, 0, 0]);
  kit.cylinder(1.6, 0.34, kit.material("#94A3B8"), [0, 0.17, 0], group, 1.75);
  const ice = kit.material("#CDE9FB", { roughness: 0.3 });
  for (let i = 0; i < 9; i++) {
    const angle = i * 0.7;
    const reach = i === 0 ? 0 : 0.95 + 0.3 * noise(i, 2);
    const cube = kit.box(
      [0.5, 0.42, 0.5],
      ice,
      [Math.cos(angle) * reach, 0.4 + 0.1 * noise(i), Math.sin(angle) * reach],
      group,
    );
    cube.rotation.set(noise(i, 3) * 0.7, i, noise(i, 5) * 0.6);
  }
  return group;
}

/** Nitrogen gas bubbles that rise beside the product. */
export function gas(kit: Kit, at: V3) {
  const items = Array.from({ length: 5 }, () => {
    const group = kit.group();
    for (const side of [-1, 1])
      kit.ion("", ATOM.N, 0.13, group).position.x = side * 0.11;
    return group;
  });
  return (t: number, on: boolean) =>
    items.forEach((item, i) => {
      item.visible = on;
      const u = wrap(t * 0.24 + i / items.length);
      item.position.set(
        at[0] + (noise(i) - 0.5) * 1.1,
        at[1] + u * 2.6,
        at[2] + (noise(i, 4) - 0.5) * 0.8,
      );
      item.rotation.z = t + i * 2;
      item.scale.setScalar(Math.max(0.001, Math.min(1, u * 6, (1 - u) * 5)));
    });
}
