import {
  brokenChain,
  hasChain,
  judge,
  missingLoops,
  oneWay,
  pairsWhere,
  type Pair,
} from "../../lib/relation";
import type { Item, Picture, Step, Truth } from "../../lib/types";

export const items = (labels: (string | number)[]): Item[] =>
  labels.map((label) => ({ label: String(label) }));
export const upTo = (n: number, from = 1) =>
  Array.from({ length: n - from + 1 }, (_, i) => from + i);

/** Relation on a list of numbers, together with a way to name its pairs. */
export function on(
  values: number[],
  test: (a: number, b: number) => boolean,
  more: { view?: "arrows" | "table"; caption?: string } = {},
) {
  const pairs = pairsWhere(values.length, (i, j) => test(values[i], values[j]));
  const picture: Picture = {
    kind: "relation",
    items: items(values),
    pairs,
    ...more,
  };
  /** Turns written pairs such as [1, 3] into places in the list. */
  const at = (...list: [number, number][]): Pair[] =>
    list.map(([a, b]) => [values.indexOf(a), values.indexOf(b)]);
  const loops = values.map((_, i): Pair => [i, i]);
  return { picture, at, loops, pairs };
}

/** The three checks for any relation on a finite set, with examples. */
export function explain(labels: string[], pairs: Pair[]): Step[] {
  const n = labels.length;
  const name = (a: number, b: number) => `$(${labels[a]}, ${labels[b]})$`;
  const holes = missingLoops(n, pairs);
  const alone = oneWay(pairs);
  const chain = brokenChain(pairs);
  const loops = labels.map((_, i): Pair => [i, i]);
  const real = pairs.find(([a, b]) => a !== b);
  const complete = pairs.flatMap(([a, b]) =>
    pairs
      .filter(([from, c]) => from === b && a !== b && b !== c && a !== c)
      .map(([, c]): [number, number, number] => [a, b, c]),
  )[0];
  return [
    holes.length
      ? {
          title: "Reflexive? No",
          say: `${name(...holes[0])} is missing. One missing loop is enough.`,
          show: { miss: holes, note: `${labels[holes[0][0]]} has no loop` },
          settles: ["r"],
        }
      : {
          title: "Reflexive? Yes",
          say: "Every element has its loop.",
          show: { good: loops, note: "all loops are there" },
          settles: ["r"],
        },
    alone
      ? {
          title: "Symmetric? No",
          say: `${name(...alone)} is in R, but ${name(alone[1], alone[0])} is not.`,
          show: {
            mark: [alone],
            miss: [[alone[1], alone[0]]],
            note: `no way back from ${labels[alone[1]]} to ${labels[alone[0]]}`,
          },
          settles: ["s"],
        }
      : {
          title: "Symmetric? Yes",
          say: real
            ? "Every arrow has its way back."
            : "There is no arrow between two different elements. So no way back can be missing.",
          show: real
            ? { good: [real, [real[1], real[0]]], note: "there and back" }
            : { note: "nothing can be missing" },
          settles: ["s"],
        },
    chain
      ? {
          title: "Transitive? No",
          say: `$${labels[chain[0]]} \\to ${labels[chain[1]]} \\to ${labels[chain[2]]}$ is a chain, but ${name(chain[0], chain[2])} is missing.`,
          show: {
            mark: [
              [chain[0], chain[1]],
              [chain[1], chain[2]],
            ],
            miss: [[chain[0], chain[2]]],
            note: "the short cut is missing",
          },
          settles: ["t"],
        }
      : {
          title: "Transitive? Yes",
          say: complete
            ? `Every chain has its short cut. Example: $${labels[complete[0]]} \\to ${labels[complete[1]]} \\to ${labels[complete[2]]}$ and ${name(complete[0], complete[2])} is in R.`
            : hasChain(pairs)
              ? "The only chains go there and back, and their loops are in R."
              : "There is no chain of two different steps. So no short cut can be missing.",
          show: complete
            ? {
                mark: [
                  [complete[0], complete[1]],
                  [complete[1], complete[2]],
                ],
                good: [[complete[0], complete[2]]],
                note: "the short cut is there",
              }
            : { good: pairs, note: "nothing is missing" },
          settles: ["t"],
        },
  ];
}

/** The answer in words, for example "Reflexive, not symmetric, transitive." */
export function inWords(truth: Truth) {
  const names = {
    r: "reflexive",
    s: "symmetric",
    t: "transitive",
    one: "one-one",
    onto: "onto",
  } as const;
  const list = (Object.keys(names) as (keyof typeof names)[])
    .filter((flag) => flag in truth)
    .map((flag) => (truth[flag] ? names[flag] : `not ${names[flag]}`));
  const text = list.join(", ");
  return `${text[0].toUpperCase()}${text.slice(1)}.`;
}
/** A relation as a picture with its true properties. */
export function relation(labels: string[], pairs: Pair[], caption?: string) {
  const picture: Picture = {
    kind: "relation",
    items: items(labels),
    pairs,
    caption,
  };
  const truth: Truth = { ...judge(labels.length, pairs) };
  return { picture, truth };
}
/** Pairs in roster form. */
export const roster = (labels: string[], pairs: Pair[]) =>
  pairs.length
    ? `\\{${pairs.map(([a, b]) => `(${labels[a]},${labels[b]})`).join(",\\ ")}\\}`
    : "\\emptyset";
