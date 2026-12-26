/** Relations on a finite set. Elements are the numbers 0 … n − 1. */
export type Pair = [from: number, to: number];
export interface Verdict {
  r: boolean;
  s: boolean;
  t: boolean;
}

const key = (a: number, b: number) => a * 1000 + b;
const table = (pairs: Pair[]) => new Set(pairs.map(([a, b]) => key(a, b)));

/** All pairs of the set that follow a rule. */
export function pairsWhere(
  n: number,
  test: (a: number, b: number) => boolean,
): Pair[] {
  const pairs: Pair[] = [];
  for (let a = 0; a < n; a++)
    for (let b = 0; b < n; b++) if (test(a, b)) pairs.push([a, b]);
  return pairs;
}

/** Loops that are missing for a reflexive relation. */
export function missingLoops(n: number, pairs: Pair[]): Pair[] {
  const has = table(pairs);
  return pairsWhere(n, (a, b) => a === b && !has.has(key(a, a)));
}
/** A pair without its way back. */
export function oneWay(pairs: Pair[]): Pair | null {
  const has = table(pairs);
  return pairs.find(([a, b]) => !has.has(key(b, a))) ?? null;
}
/** Two steps a → b → c without the direct step a → c. */
export function brokenChain(
  pairs: Pair[],
): [a: number, b: number, c: number] | null {
  const has = table(pairs);
  let loop: [number, number, number] | null = null;
  for (const [a, b] of pairs)
    for (const [from, c] of pairs) {
      if (from !== b || has.has(key(a, c))) continue;
      // A chain through three different elements is easier to see.
      if (a !== c) return [a, b, c];
      loop ??= [a, b, c];
    }
  return loop;
}
/** Is there any chain a → b → c with real steps at all? */
export const hasChain = (pairs: Pair[]) =>
  pairs.some(
    ([a, b]) => a !== b && pairs.some(([from, c]) => from === b && c !== b),
  );

export const judge = (n: number, pairs: Pair[]): Verdict => ({
  r: missingLoops(n, pairs).length === 0,
  s: oneWay(pairs) === null,
  t: brokenChain(pairs) === null,
});

/** Smallest equivalence relation that contains the pairs. */
export function closure(n: number, pairs: Pair[]): Pair[] {
  const group = classes(n, pairs);
  return pairsWhere(n, (a, b) => group[a] === group[b]);
}
/** Number of the room in which each element lives. */
export function classes(n: number, pairs: Pair[]): number[] {
  const root = Array.from({ length: n }, (_, i) => i);
  const find = (i: number): number => (root[i] === i ? i : find(root[i]));
  for (const [a, b] of pairs) {
    const [p, q] = [find(a), find(b)];
    if (p !== q) root[Math.max(p, q)] = Math.min(p, q);
  }
  const names = new Map<number, number>();
  return root.map((_, i) => {
    const r = find(i);
    if (!names.has(r)) names.set(r, names.size);
    return names.get(r)!;
  });
}

/** Every relation on a small set, for counting. */
export function* everyRelation(n: number): Generator<Pair[]> {
  const all = pairsWhere(n, () => true);
  for (let bits = 0; bits < 2 ** all.length; bits++)
    yield all.filter((_, i) => (bits >> i) & 1);
}

/** Functions between finite sets as a list of images. */
export const isOneOne = (images: number[]) =>
  new Set(images).size === images.length;
export const isOnto = (images: number[], m: number) =>
  new Set(images).size === m;
export const factorial = (n: number): number =>
  n < 2 ? 1 : n * factorial(n - 1);
/** Onto functions from n elements to m elements. */
export function ontoCount(n: number, m: number) {
  let total = 0;
  for (let k = 0; k <= m; k++) {
    const choose = factorial(m) / (factorial(k) * factorial(m - k));
    total += (k % 2 ? -1 : 1) * choose * (m - k) ** n;
  }
  return total;
}
