import type { Process } from "../../electrochemistry/3d-models/reaction";

/* Finds the molecules of a reaction picture and their formulas. */

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const last = <T>(list: ArrayLike<T>, i: number) =>
  list[Math.min(i, list.length - 1)];

/** "C₂H₅" → C 2, H 5. Letters like R or X count as they are. */
function count(text: string, into: Map<string, number>) {
  const plain = text
    .replace(/[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/g, "")
    .replace(/[₀-₉]/g, (c) => String(SUB.indexOf(c)));
  const add = (name: string, n: number) =>
    into.set(name, (into.get(name) ?? 0) + n);
  const open = /\(([^)]+)\)(\d*)/g;
  const rest = plain.replace(open, (_, inside: string, n: string) => {
    for (let k = 0; k < Number(n || 1); k++) count(inside, into);
    return "";
  });
  for (const [, name, n] of rest.matchAll(/([A-Z][a-z]?′?)(\d*)/g))
    add(name, Number(n || 1));
}
/** Carbon first, then hydrogen, then the others from A to Z. */
const written = (parts: Map<string, number>) => {
  const rank = (s: string) => (s === "C" ? 0 : s === "H" ? 1 : 2);
  return [...parts.keys()]
    .sort((x, y) => rank(x) - rank(y) || x.localeCompare(y))
    .map((key) => key + (parts.get(key)! > 1 ? parts.get(key) : ""))
    .join("");
};
/** Formula at the start of a label: "SO₂ gas" → "O2S". */
export function formulaIn(label: string) {
  const [word] = label.split(" ");
  if (!/[₀-₉]|^H?(Cl|Br|I)$/.test(word)) return "";
  const parts = new Map<string, number>();
  count(word, parts);
  return written(parts);
}
export interface Molecule {
  /** Names of its atoms in the reaction. */
  atoms: string[];
  /** Formula with the net charge: "C2H5Br", "HO-". */
  formula: string;
}
/** Molecules at one key frame. Half bonds belong to no molecule yet. */
export function molecules(plan: Process, frame: number): Molecule[] {
  const names = Object.keys(plan.atoms).filter((name) =>
    last(plan.atoms[name].at, frame),
  );
  const near = new Map<string, string[]>(names.map((name) => [name, []]));
  let half = false;
  for (const [a, b, orders] of plan.links) {
    const order = last(orders, frame);
    if (!near.has(a) || !near.has(b)) continue;
    if (order === ".") half = true;
    if (!Number(order)) continue;
    near.get(a)!.push(b);
    near.get(b)!.push(a);
  }
  if (half) return [];
  const seen = new Set<string>();
  const found: Molecule[] = [];
  for (const name of names) {
    if (seen.has(name)) continue;
    const group = [name];
    seen.add(name);
    for (let i = 0; i < group.length; i++)
      for (const next of near.get(group[i])!)
        if (!seen.has(next)) {
          seen.add(next);
          group.push(next);
        }
    const parts = new Map<string, number>();
    let charge = 0;
    for (const one of group) {
      const { text, charge: signs } = plan.atoms[one];
      if (text) count(text, parts);
      else {
        // Corner of a benzene ring. A free corner carries one hydrogen.
        parts.set("C", (parts.get("C") ?? 0) + 1);
        if (near.get(one)!.length === 2)
          parts.set("H", (parts.get("H") ?? 0) + 1);
      }
      const sign = signs && last(signs, frame);
      charge += sign === "+" ? 1 : sign === "-" ? -1 : 0;
    }
    const order = [...parts.keys()].sort((x, y) => {
      const rank = (s: string) => (s === "C" ? 0 : s === "H" ? 1 : 2);
      return rank(x) - rank(y) || x.localeCompare(y);
    });
    found.push({
      atoms: group,
      formula:
        order
          .map((key) => key + (parts.get(key)! > 1 ? parts.get(key) : ""))
          .join("") + (charge > 0 ? "+" : "-").repeat(Math.abs(charge)),
    });
  }
  return found;
}
