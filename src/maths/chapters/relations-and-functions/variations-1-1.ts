import { dice } from "../../lib/random";
import {
  everyRelation,
  judge,
  pairsWhere,
  type Pair,
} from "../../lib/relation";
import type { Item, Truth, Variation } from "../../lib/types";
import { explain, inWords, items, relation, roster, upTo } from "./tools";

const x = String.raw;
const words = (list: number[]) => list.map(String);

/** Rules that make a small set of pairs. */
const RULES: {
  tex: (k: number) => string;
  test: (a: number, b: number, k: number) => boolean;
  k: [number, number];
  tip: string;
}[] = [
  {
    tex: (k) => `b = ${k}a`,
    test: (a, b, k) => b === k * a,
    k: [2, 3],
    tip: "Put a = 1, 2, 3, … and stop when b leaves A.",
  },
  {
    tex: (k) => `b = a + ${k}`,
    test: (a, b, k) => b === a + k,
    k: [1, 4],
    tip: "Put a = 1, 2, 3, … and stop when b leaves A.",
  },
  {
    tex: (k) => `a + b = ${k}`,
    test: (a, b, k) => a + b === k,
    k: [4, 9],
    tip: "The rule does not change when a and b swap places.",
  },
  {
    tex: () => x`b \text{ is divisible by } a`,
    test: (a, b) => b % a === 0,
    k: [1, 1],
    tip: "Go through the multiples of each a.",
  },
  {
    tex: (k) => `|a - b| = ${k}`,
    test: (a, b, k) => Math.abs(a - b) === k,
    k: [1, 3],
    tip: "Each number has a partner on both sides.",
  },
  {
    tex: (k) => `a + b > ${k}`,
    test: (a, b, k) => a + b > k,
    k: [5, 8],
    tip: "Large numbers have many arrows, small numbers have few.",
  },
  {
    tex: () => "b = a^2",
    test: (a, b) => b === a * a,
    k: [1, 1],
    tip: "Only the squares can stand at the second place.",
  },
  {
    tex: () => x`a = b \text{ or } a + b = 5`,
    test: (a, b) => a === b || a + b === 5,
    k: [1, 1],
    tip: "Two rules joined by “or”: take the pairs of both.",
  },
];

/** Inequalities on R with numbers that break the properties. */
export const ORDERS: {
  rule: string;
  tex: string;
  say: string;
  truth: Truth;
  why: { r: string; s: string; t: string };
  /** Numbers that break r, s or t. */
  hit: { r?: number[]; s?: number[]; t?: number[] };
}[] = [
  {
    rule: "a<=b^2",
    tex: x`a \le b^2`,
    say: "{a} ≤ ({b})²",
    truth: { r: false, s: false, t: false },
    why: {
      r: x`$\frac{1}{2} \le \frac{1}{4}$ is false. Numbers between 0 and 1 get smaller when squared.`,
      s: x`$1 \le 4^2$ is true, but $4 \le 1^2$ is false.`,
      t: x`$3 \le 2^2$ and $2 \le (1.5)^2$ are true, but $3 \le (1.5)^2 = 2.25$ is false.`,
    },
    hit: { r: [0.5], s: [1, 4], t: [3, 2, 1.5] },
  },
  {
    rule: "a<=b^3",
    tex: x`a \le b^3`,
    say: "{a} ≤ ({b})³",
    truth: { r: false, s: false, t: false },
    why: {
      r: x`$\frac{1}{2} \le \frac{1}{8}$ is false.`,
      s: x`$1 \le 2^3$ is true, but $2 \le 1^3$ is false.`,
      t: x`$3 \le (1.5)^3 = 3.375$ and $1.5 \le (1.2)^3 = 1.728$ are true, but $3 \le (1.2)^3$ is false.`,
    },
    hit: { r: [0.5], s: [1, 2], t: [3, 1.5, 1.2] },
  },
  {
    rule: "a<b",
    tex: "a < b",
    say: "{a} < {b}",
    truth: { r: false, s: false, t: true },
    why: {
      r: x`$1 < 1$ is false. The pairs $(a, a)$ lie on the border, and the border is not included.`,
      s: x`$1 < 2$ is true, but $2 < 1$ is false.`,
      t: x`$a < b$ and $b < c$ give $a < c$.`,
    },
    hit: { r: [1], s: [1, 2] },
  },
  {
    rule: "a>=b",
    tex: x`a \ge b`,
    say: "{a} ≥ {b}",
    truth: { r: true, s: false, t: true },
    why: {
      r: x`$a \ge a$ is always true.`,
      s: x`$2 \ge 1$ is true, but $1 \ge 2$ is false.`,
      t: x`$a \ge b$ and $b \ge c$ give $a \ge c$.`,
    },
    hit: { s: [2, 1] },
  },
  {
    rule: "1+a*b>0",
    tex: "1 + ab > 0",
    say: "1 + ({a})({b}) > 0",
    truth: { r: true, s: true, t: false },
    why: {
      r: x`$1 + a^2$ is always positive.`,
      s: x`$ab = ba$, so the rule does not change when we swap.`,
      t: x`Take $-2$, $0.25$, $4$: $1 - 0.5 > 0$ and $1 + 1 > 0$, but $1 - 8 > 0$ is false.`,
    },
    hit: { t: [-2, 0.25, 4] },
  },
  {
    rule: "|a-b|<=1",
    tex: x`|a - b| \le 1`,
    say: "|{a} − ({b})| ≤ 1",
    truth: { r: true, s: true, t: false },
    why: {
      r: x`$|a - a| = 0 \le 1$.`,
      s: x`$|a - b| = |b - a|$.`,
      t: x`0 and 1 are close, 1 and 2 are close, but $|0 - 2| = 2$.`,
    },
    hit: { t: [0, 1, 2] },
  },
  {
    rule: "a*b>=0",
    tex: x`ab \ge 0`,
    say: "({a})({b}) ≥ 0",
    truth: { r: true, s: true, t: false },
    why: {
      r: x`$a \cdot a = a^2 \ge 0$.`,
      s: x`$ab = ba$.`,
      t: x`Zero is related to everybody. $(-1) \cdot 0 \ge 0$ and $0 \cdot 1 \ge 0$, but $(-1) \cdot 1 \ge 0$ is false.`,
    },
    hit: { t: [-1, 0, 1] },
  },
  {
    rule: "a^2=b^2",
    tex: "a^2 = b^2",
    say: "({a})² = ({b})²",
    truth: { r: true, s: true, t: true },
    why: {
      r: x`$a^2 = a^2$.`,
      s: x`$a^2 = b^2$ gives $b^2 = a^2$.`,
      t: x`$a^2 = b^2$ and $b^2 = c^2$ give $a^2 = c^2$. This is a same-something relation: same square.`,
    },
    hit: {},
  },
  {
    rule: "a<=b+1",
    tex: x`a \le b + 1`,
    say: "{a} ≤ {b} + 1",
    truth: { r: true, s: false, t: false },
    why: {
      r: x`$a \le a + 1$ is always true.`,
      s: x`$0 \le 3 + 1$ is true, but $3 \le 0 + 1$ is false.`,
      t: x`$2 \le 1 + 1$ and $1 \le 0 + 1$ are true, but $2 \le 0 + 1$ is false.`,
    },
    hit: { s: [0, 3], t: [2, 1, 0] },
  },
];
const SIGNS = { r: "reflexive", s: "symmetric", t: "transitive" } as const;

/** Relations in words, drawn with a few examples. */
export const STORIES: {
  ask: string;
  items: Item[];
  test: (a: number, b: number) => boolean;
  truth: Truth;
  why: { r: string; s: string; t: string };
}[] = (() => {
  const people = (names: string[], tones: number[], tall?: number[]): Item[] =>
    names.map((label, i) => ({
      label,
      glyph: { is: "person", tone: tones[i], tall: tall?.[i] },
    }));
  const month = [0, 2, 0, 2, 5];
  const size = [1, 2, 2, 3];
  const spoken = ["Tamil", "Tamil, Hindi", "Hindi", "Tamil"];
  const near = [0, 4, 8, 20];
  return [
    {
      ask: "On a set of students: a and b were born in the same month.",
      items: people(["Asha", "Bala", "Chitra", "Dev", "Esha"], month),
      test: (a, b) => month[a] === month[b],
      truth: { r: true, s: true, t: true },
      why: {
        r: "Everybody is born in the same month as himself.",
        s: "“Same month” does not change when a and b swap places.",
        t: "If a, b share the month and b, c share it, then a, c share it.",
      },
    },
    {
      ask: "On a set of students: a is taller than b.",
      items: people(
        ["Anu, 150 cm", "Bala, 158 cm", "Dev, 165 cm"],
        [0, 1, 2],
        [0.9, 1.15, 1.4],
      ),
      test: (a, b) => a > b,
      truth: { r: false, s: false, t: true },
      why: {
        r: "Nobody is taller than himself.",
        s: "If a is taller than b, then b is shorter than a.",
        t: "Taller than somebody who is taller than c: then taller than c.",
      },
    },
    {
      ask: "On a set of students: a is at least as tall as b.",
      items: people(
        ["Anu, 150 cm", "Bala, 158 cm", "Dev, 158 cm", "Esha, 165 cm"],
        [0, 1, 1, 2],
        [0.9, 1.15, 1.15, 1.4],
      ),
      test: (a, b) => size[a] >= size[b],
      truth: { r: true, s: false, t: true },
      why: {
        r: "Everybody is at least as tall as himself.",
        s: "Esha is at least as tall as Anu, but Anu is not at least as tall as Esha.",
        t: "The order of heights goes on: a ≥ b and b ≥ c give a ≥ c.",
      },
    },
    {
      ask: "On a set of students, where each speaks at least one language: a and b speak a common language.",
      items: people(spoken, [0, 5, 2, 0]),
      test: (a, b) =>
        spoken[a]
          .split(", ")
          .some((word) => spoken[b].split(", ").includes(word)),
      truth: { r: true, s: true, t: false },
      why: {
        r: "Everybody shares a language with himself.",
        s: "A common language belongs to both.",
        t: "One speaks only Tamil, one speaks both, one speaks only Hindi. The one in the middle can talk to both, but the other two share no language.",
      },
    },
    {
      ask: "On the villages along a road: a and b are at most 5 km apart.",
      items: near.map((km, i) => ({
        label: `${km} km`,
        at: [0.06 + (km / 20) * 0.88, i % 2 ? 0.42 : 0.56],
        glyph: { is: "polygon", sides: 5 },
      })),
      test: (a, b) => Math.abs(near[a] - near[b]) <= 5,
      truth: { r: true, s: true, t: false },
      why: {
        r: "The distance to itself is 0 km.",
        s: "The way there is as long as the way back.",
        t: "0 km to 4 km is close, 4 km to 8 km is close, but 0 km to 8 km is 8 km.",
      },
    },
    {
      ask: "On a set of polygons: a and b have the same number of sides.",
      items: [3, 3, 4, 4, 6].map((sides, i) => ({
        label: `${sides} sides`,
        glyph: { is: "polygon", sides, turn: i * 0.5 },
      })),
      test: (a, b) => [3, 3, 4, 4, 6][a] === [3, 3, 4, 4, 6][b],
      truth: { r: true, s: true, t: true },
      why: {
        r: "A polygon has as many sides as itself.",
        s: "“Same number” does not change when we swap.",
        t: "Three polygons with equal numbers in a row: first and last are equal too.",
      },
    },
    {
      ask: "On a set of polygons: a has more sides than b.",
      items: [3, 4, 5, 6].map((sides) => ({
        label: `${sides} sides`,
        glyph: { is: "polygon", sides },
      })),
      test: (a, b) => a > b,
      truth: { r: false, s: false, t: true },
      why: {
        r: "No polygon has more sides than itself.",
        s: "If a has more sides than b, then b has fewer than a.",
        t: "More than b, and b more than c: then more than c.",
      },
    },
  ];
})();

/** All ways in which three properties can be mixed, on {1, 2, 3}. */
const smallest = (() => {
  let known: Map<string, Pair[]> | null = null;
  return (want: Truth): Pair[] => {
    if (!known) {
      known = new Map();
      for (const pairs of everyRelation(3)) {
        const { r, s, t } = judge(3, pairs);
        const key = `${r}${s}${t}`;
        const old = known.get(key);
        // An empty relation is allowed, but it teaches nothing.
        if (pairs.length && (!old || pairs.length < old.length))
          known.set(key, pairs);
      }
    }
    return known.get(`${want.r}${want.s}${want.t}`)!;
  };
})();

export const variations11: Variation[] = [
  {
    id: "rule",
    home: "1.1",
    name: "A rule on a small set",
    about: "The set is finite. The rule is an equation or “divides”.",
    spot: [
      x`“in the set $\{1, 2, \dots, 6\}$ defined as”`,
      "b = a + 1",
      "3x − y = 0",
      "divisible by",
    ],
    tools: [
      x`\text{Reflexive: } (a,a) \in R \text{ for every } a \in A`,
      x`\text{Symmetric: } (a,b) \in R \Rightarrow (b,a) \in R`,
      x`\text{Transitive: } (a,b),(b,c) \in R \Rightarrow (a,c) \in R`,
    ],
    plan: [
      "Write R as a list of pairs.",
      "Loops: is every (a, a) in the list?",
      "Way back: turn each pair around.",
      "Short cut: find a chain a → b → c and look for (a, c).",
      "For “not”, name one pair that is missing.",
    ],
    trap: "No chain in the list? Then R **is** transitive.",
    make: (seed) => {
      const d = dice(seed + 11);
      for (;;) {
        const rule = d.pick(RULES);
        const k = d.int(...rule.k);
        const values = upTo(d.int(4, 7));
        const labels = words(values);
        const pairs = pairsWhere(values.length, (i, j) =>
          rule.test(values[i], values[j], k),
        );
        if (pairs.length < 2 || pairs.length > 20) continue;
        const { picture, truth } = relation(
          labels,
          pairs,
          "arrow a → b when the rule is true",
        );
        return {
          ask: `On $A = \\{${labels.join(", ")}\\}$ let $R = \\{(a, b) : ${rule.tex(k)}\\}$. Which properties does R have?`,
          picture,
          input: { is: "flags", truth },
          steps: [
            {
              title: "List the pairs",
              say:
                pairs.length > 5 && pairs.length <= 9
                  ? `${rule.tip} $R = ${roster(labels, pairs)}$`
                  : rule.tip,
              math:
                pairs.length <= 5
                  ? [`R = ${roster(labels, pairs)}`]
                  : undefined,
            },
            ...explain(labels, pairs),
          ],
          answer: inWords(truth),
        };
      }
    },
  },
  {
    id: "inequality",
    home: "1.1",
    name: "An inequality on R",
    about: x`The set is $\mathbf{R}$. The rule has $\le$, $<$ or $|\ |$.`,
    spot: [
      x`“in $\mathbf{R}$ defined by”`,
      x`$a \le b^2$`,
      x`$a \le b^3$`,
      x`$1 + ab > 0$`,
    ],
    tools: [
      x`0 < a < 1 \ \Rightarrow\ a^3 < a^2 < a`,
      x`a \le b,\ b \le c \ \Rightarrow\ a \le c`,
      x`|a - b| = |b - a|`,
    ],
    plan: [
      "You cannot list the pairs. Test with numbers.",
      x`Reflexive: put $b = a$. Try $\frac{1}{2}$, then 0, then $-1$.`,
      "Symmetric: take a small and a large number, then swap them.",
      "Transitive: choose the first number just inside, so that the short cut falls outside.",
      "If no number breaks it, prove it with letters.",
    ],
    trap: x`$a \le a^2$ is not always true. It fails for every number between 0 and 1.`,
    board: true,
    make: (seed) => {
      const d = dice(seed + 23);
      const order = d.pick(ORDERS);
      const broken = (["r", "s", "t"] as const).filter((p) => order.hit[p]);
      const picture = {
        kind: "plane",
        rule: order.rule,
        say: order.say,
      } as const;
      const point = (a: number, b: number, ok: boolean) => ({ a, b, ok });
      const steps = (["r", "s", "t"] as const).map((p) => {
        const hit = order.hit[p];
        return {
          title: `${SIGNS[p][0].toUpperCase()}${SIGNS[p].slice(1)}? ${order.truth[p] ? "Yes" : "No"}`,
          say: order.why[p],
          show: hit
            ? p === "r"
              ? { diagonal: true, points: [point(hit[0], hit[0], false)] }
              : p === "s"
                ? {
                    mirror: true,
                    points: [
                      point(hit[0], hit[1], true),
                      point(hit[1], hit[0], false),
                    ],
                  }
                : {
                    points: [
                      point(hit[0], hit[1], true),
                      point(hit[1], hit[2], true),
                      point(hit[0], hit[2], false),
                    ],
                  }
            : p === "r"
              ? { diagonal: true }
              : p === "s"
                ? { mirror: true }
                : undefined,
          settles: [p],
        };
      });
      if (broken.length && d.chance(0.6)) {
        const property = d.pick(broken);
        return {
          ask: `On $\\mathbf{R}$ let $R = \\{(a, b) : ${order.tex}\\}$. This relation is **not ${SIGNS[property]}**. Find numbers that show it.`,
          picture,
          input: {
            is: "break",
            rule: order.rule,
            property,
            say: order.say,
            example: order.hit[property]!,
          },
          steps: [steps[["r", "s", "t"].indexOf(property)]],
          answer: `For example ${order.hit[property]!.map((v, i) => `$${"abc"[i]} = ${v}$`).join(", ")}.`,
        };
      }
      return {
        ask: `On $\\mathbf{R}$ let $R = \\{(a, b) : ${order.tex}\\}$. Which properties does R have?`,
        picture,
        input: { is: "flags", truth: order.truth },
        steps,
        answer: inWords(order.truth),
      };
    },
  },
  {
    id: "pairs",
    home: "1.1",
    name: "The pairs are given",
    about: "R is written as a list. Nothing to work out, only to look.",
    spot: [x`$R = \{(1, 2), (2, 1)\}$`, "“choose the correct answer”"],
    tools: [
      x`n \text{ elements} \Rightarrow n \text{ loops needed}`,
      x`(a,b),(b,a) \in R \Rightarrow (a,a) \text{ and } (b,b) \text{ needed}`,
    ],
    plan: [
      "Draw the elements in a circle and add the arrows.",
      "Count the loops.",
      "Look for an arrow without its way back.",
      "Follow two arrows in a row. Is there a direct one?",
    ],
    trap: x`An element of A that appears in no pair still needs its loop.`,
    make: (seed) => {
      const d = dice(seed + 37);
      for (;;) {
        const n = d.pick([3, 3, 4]);
        const labels = words(upTo(n));
        const loops = d.pick(["all", "all", "some", "none"] as const);
        const both = d.chance(0.5);
        const pairs = pairsWhere(n, () => false);
        for (let a = 0; a < n; a++) {
          if (loops === "all" || (loops === "some" && d.chance(0.5)))
            pairs.push([a, a]);
          for (let b = a + 1; b < n; b++) {
            if (!d.chance(n === 3 ? 0.55 : 0.4)) continue;
            if (both) pairs.push([a, b], [b, a]);
            else pairs.push(d.chance(0.7) ? [a, b] : [b, a]);
          }
        }
        if (d.chance(0.45)) {
          // Add the missing short cuts, so that transitive relations appear too.
          for (let round = 0; round < 4; round++)
            for (const [a, b] of [...pairs])
              for (const [from, c] of [...pairs])
                if (from === b && !pairs.some(([p, q]) => p === a && q === c))
                  pairs.push([a, c]);
        }
        if (pairs.length < 2 || pairs.length > 11) continue;
        const { picture, truth } = relation(labels, pairs, "the given pairs");
        return {
          ask: `On $A = \\{${labels.join(", ")}\\}$ let $R = ${roster(labels, pairs)}$. Which properties does R have?`,
          picture,
          input: { is: "flags", truth },
          steps: explain(labels, pairs),
          answer: inWords(truth),
        };
      }
    },
  },
  {
    id: "same",
    home: "1.1",
    name: "“Same something”",
    about:
      "The relation is told in words: same pages, same distance, similar, parallel.",
    spot: [
      "same number of",
      "same distance from",
      "congruent, similar, parallel",
      "live in the same",
    ],
    tools: [
      x`a\,R\,b \iff f(a) = f(b) \ \Rightarrow\ R \text{ is an equivalence relation}`,
      x`[a] = \{x \in A : x\,R\,a\}`,
    ],
    plan: [
      "Ask: can I say it with the word “same”?",
      "Yes: all three properties hold. Write three short proofs.",
      "No: test loops, way back and short cut with real examples.",
      "“Find all elements related to T”: collect everything that shares the “same”.",
    ],
    trap: "“Perpendicular”, “near to” and “friend of” are not same-something. They fail at the chain.",
    board: true,
    make: (seed) => {
      const d = dice(seed + 41);
      const story = d.pick(STORIES);
      const pairs = pairsWhere(story.items.length, story.test);
      const labels = story.items.map(({ label }) => label);
      const drawn = explain(labels, pairs);
      return {
        ask: `${story.ask} Which properties does this relation have?`,
        picture: {
          kind: "relation",
          items: story.items,
          pairs,
          caption: "a few examples",
        },
        input: { is: "flags", truth: story.truth },
        steps: (["r", "s", "t"] as const).map((p, i) => ({
          ...drawn[i],
          say: story.why[p],
        })),
        answer: inWords(story.truth),
      };
    },
  },
  {
    id: "multiple",
    home: "1.1",
    name: "a − b is a multiple of n",
    about:
      "The most frequent equivalence relation. Often with the question for a class.",
    spot: [
      "|a − b| is even",
      "|a − b| is a multiple of 4",
      "2 divides a − b",
      "“elements related to 1”",
    ],
    tools: [
      x`a - b = nk,\quad k \in \mathbf{Z}`,
      x`a - c = (a - b) + (b - c)`,
      x`[a] = \{\dots, a - n,\ a,\ a + n,\ a + 2n, \dots\}`,
    ],
    plan: [
      x`Reflexive: $a - a = 0 = n \times 0$.`,
      x`Symmetric: $b - a = -(a - b)$.`,
      "Transitive: add the two differences. The middle letter goes away.",
      "Class of a: start at a and jump by n, but stay inside the set.",
    ],
    trap: "Do not forget the element itself, and also jump to the left.",
    board: true,
    make: (seed) => {
      const d = dice(seed + 53);
      const n = d.int(2, 6);
      const top = d.int(8, 14);
      const values = upTo(top, 0);
      const labels = words(values);
      const pairs = pairsWhere(values.length, (a, b) => (a - b) % n === 0);
      const start = d.int(0, Math.min(top, 2 * n - 1));
      const right = values.filter((v) => (v - start) % n === 0);
      const at = values.indexOf(start);
      return {
        ask: `On $A = \\{x \\in \\mathbf{Z} : 0 \\le x \\le ${top}\\}$ let $R = \\{(a, b) : |a - b| \\text{ is a multiple of } ${n}\\}$. Pick **all** elements related to ${start}.`,
        picture: { kind: "relation", items: items(labels), pairs: [] },
        input: { is: "picks", items: labels, right },
        steps: [
          {
            title: "Start at the number itself",
            say: `$|${start} - ${start}| = 0$ is a multiple of ${n}. So ${start} is related to itself.`,
            show: { pairs, mark: [[at, at]] },
          },
          {
            title: `Jump by ${n}`,
            say: `Go to the right and to the left in steps of ${n}, as long as you stay between 0 and ${top}.`,
            math: [`[${start}] = \\{${right.join(", ")}\\}`],
            show: {
              pairs,
              good: right.map((v): Pair => [at, v]),
              note: `steps of ${n}`,
            },
          },
          {
            title: "All the rooms",
            say: `The numbers fall into ${n} classes, one for each remainder after division by ${n}.`,
            show: { pairs, rooms: true, note: `${n} rooms` },
          },
        ],
        answer: `$\\{${right.join(", ")}\\}$`,
      };
    },
  },
  {
    id: "build",
    home: "1.1",
    name: "Give an example of a relation",
    about: "You must build a relation with some properties and without others.",
    spot: ["“Give an example of a relation which is”", "“but not”"],
    tools: [
      x`\text{reflexive: put in } (1,1),(2,2),(3,3)`,
      x`\text{not symmetric: one arrow without way back}`,
      x`\text{not transitive: } 1 \to 2 \to 3 \text{ without } (1,3)`,
    ],
    plan: [
      x`Use $A = \{1, 2, 3\}$. It is always enough.`,
      "Put in what must hold: loops, ways back or short cuts.",
      "Then add one arrow that breaks what must fail.",
      "Check all three properties at the end.",
    ],
    trap: x`Symmetric **and** transitive but not reflexive: leave one element completely alone.`,
    make: (seed) => {
      const d = dice(seed + 61);
      const want = { r: d.chance(0.5), s: d.chance(0.5), t: d.chance(0.5) };
      const pairs = smallest(want);
      const labels = ["1", "2", "3"];
      const name = inWords(want).toLowerCase().replace(".", "");
      return {
        ask: `Draw a relation on $A = \\{1, 2, 3\\}$ which is **${name}**. Use at least one arrow.`,
        input: { is: "build", labels, want },
        picture: relation(labels, pairs, "one possible answer").picture,
        steps: explain(labels, pairs),
        answer: `One possible answer: $R = ${roster(labels, pairs)}$`,
      };
    },
  },
];
