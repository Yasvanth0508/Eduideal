/** The three tests of a relation on a small set. */
export type Pair = [from: number, to: number];
export interface Act {
  /** Arrows that are there. */
  given: Pair[];
  /** The arrow that must be there too. */
  goal: Pair;
  ok: boolean;
}
export interface Study {
  /** Reflexive, symmetric, transitive. */
  results: [boolean, boolean, boolean];
  /** What to look at in each test. A broken test ends with the fault. */
  acts: [Act[], Act[], Act[]];
}

const SHOWN = 3;
/** Good examples first. If there is a fault, it comes last. */
const pick = (all: Act[], wanted?: Pair[], best = SHOWN) => {
  const same = (act: Act) =>
    wanted?.some(([a, b]) => act.goal[0] === a && act.goal[1] === b);
  const faults = all.filter(({ ok }) => !ok);
  const good = all.filter(({ ok }) => ok);
  if (faults.length) {
    const fault = faults.find(same) ?? faults[0];
    return [...good.filter(same).slice(0, 2), fault];
  }
  const chosen = good.filter(same);
  return chosen.length ? chosen : good.slice(0, Math.min(SHOWN, best));
};

export function study(
  count: number,
  pairs: Pair[],
  /** Pairs that the picture should show in a test, if they exist. */
  show: { loops?: Pair[]; back?: Pair[]; chain?: Pair[] } = {},
): Study {
  const has = (a: number, b: number) =>
    pairs.some(([c, d]) => c === a && d === b);
  const loops = Array.from({ length: count }, (_, i): Act => ({
    given: [],
    goal: [i, i],
    ok: has(i, i),
  }));
  const back = pairs
    .filter(([a, b]) => a !== b)
    .map(([a, b]): Act => ({ given: [[a, b]], goal: [b, a], ok: has(b, a) }));
  const chain = pairs.flatMap(([a, b]) =>
    a === b
      ? []
      : pairs
          .filter(([c, d]) => c === b && d !== b)
          .map(([, c]): Act => ({
            given: [
              [a, b],
              [b, c],
            ],
            goal: [a, c],
            ok: has(a, c),
          })),
  );
  // Going forwards is easier to see, so such examples come first.
  const order = ({ given, goal: [a, c] }: Act) =>
    (a === c ? 4 : 0) + given.filter(([p, q]) => p > q).length;
  back.sort((p, q) => order(p) - order(q));
  chain.sort((p, q) => order(p) - order(q));
  const good = (list: Act[]) => list.every(({ ok }) => ok);
  return {
    results: [good(loops), good(back), good(chain)],
    acts: [
      pick(loops, show.loops),
      pick(back, show.back, 2),
      pick(chain, show.chain, 1),
    ],
  };
}

/** All pairs of a rule on 0 … count − 1. */
export const pairsOf = (
  count: number,
  rule: (a: number, b: number) => boolean,
): Pair[] =>
  Array.from({ length: count }, (_, a) =>
    Array.from({ length: count }, (_, b): Pair => [a, b]),
  )
    .flat()
    .filter(([a, b]) => rule(a, b));
