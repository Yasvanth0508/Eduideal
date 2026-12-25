import type { V3 } from "../../electrochemistry/3d-models/kit";
import { hexagon, type Atom } from "../../electrochemistry/3d-models/reaction";
import { at, ATOM, HUE, NEW, R } from "./bits";

/** Ring drawn with –NH₂ at the top. */
export const RING = { at: at(-0.4, -0.05), size: 0.9, turn: 90 };
export const corner = hexagon(RING.at, RING.size, RING.turn);
const outward = (i: number, x: number, y: number): V3 => {
  const [a, b] = corner(i, 1.95);
  return [a + x, b + y, 0];
};
export const Hs = (kept: number[]) =>
  Object.fromEntries(
    kept.map((i) => [
      `h${i}`,
      { text: "H", r: 0.15, at: [corner(i, 1.62)] } as Atom,
    ]),
  );
export const Cs = Object.fromEntries(
  [0, 1, 2, 3, 4, 5].map((i) => [
    `c${i}`,
    { text: "", r: 0.17, at: [corner(i)] } as Atom,
  ]),
);
export const CHs = (kept: number[]) =>
  kept.map((i) => [`c${i}`, `h${i}`, "1"] as [string, string, string]);

/**
 * Protect –NH₂, substitute at para, then free the amine again.
 * Frames: 0 aniline, 1 acetanilide, 2 para product, 3 free amine.
 */
export function protectedRoute(group: "Br" | "NO₂") {
  const bromine = group === "Br";
  const top = corner(0, 1.95);
  const atoms: Record<string, Atom> = {
    ...Cs,
    ...Hs([1, 2, 4, 5]),
    N: { text: "N", r: 0.34, at: [top] },
    Ha: { text: "H", at: [[top[0] - 0.75, top[1] + 0.35, 0]] },
    Hb: {
      text: "H",
      at: [
        [top[0] + 0.75, top[1] + 0.35, 0],
        0,
        0,
        [top[0] + 0.75, top[1] + 0.35, 0],
      ],
    },
    Ac: {
      text: "COCH₃",
      color: "#B4532A",
      r: 0.46,
      at: [
        at(3, 1.9),
        [top[0] + 1.05, top[1] + 0.25, 0],
        [top[0] + 1.05, top[1] + 0.25, 0],
        at(3, 1.9),
      ],
    },
    h3: {
      text: "H",
      r: 0.15,
      at: [corner(3, 1.62), corner(3, 1.62), at(1.75, -1.55)],
    },
    E: {
      text: group,
      color: bromine ? HUE.Br : ATOM.O,
      charge: bromine ? undefined : "++  ",
      r: 0.38,
      at: [at(1.7, -0.5), at(1.7, -0.5), outward(3, 0, 0)],
    },
    X: bromine
      ? {
          text: "Br",
          r: 0.36,
          at: [at(2.5, -0.5), at(2.5, -0.5), at(2.3, -1.55), at(2.3, -1.55)],
        }
      : {
          text: "HSO₄",
          color: HUE.S,
          charge: "--  ",
          r: 0.44,
          at: [at(2.9, -0.5), at(2.9, -0.5), at(2.4, -1.4), at(2.4, -1.4)],
        },
  };
  const links: [string, string, string, string?][] = [
    ...CHs([1, 2, 4, 5]),
    ["c0", "N", "1"],
    ["N", "Ha", "1"],
    ["N", "Hb", "1001"],
    ["N", "Ac", "0110", NEW],
    ["c3", "h3", "1100"],
    ["c3", "E", "0011", NEW],
    ["h3", "X", "0011"],
    ...(bromine ? ([["E", "X", "1100"]] as [string, string, string][]) : []),
  ];
  return { atoms, links };
}
export { at, ATOM, HUE, NEW, R };
