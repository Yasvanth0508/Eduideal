import assert from "node:assert/strict";
import { describe, it } from "node:test";
import katex from "katex";
import {
  collections,
  exercises,
  sumsOf,
  variations,
} from "@/maths/chapters/relations-and-functions";
import {
  board,
  puzzles,
  slips,
} from "@/maths/chapters/relations-and-functions/extras";
import { rooms } from "@/maths/chapters/relations-and-functions/ideas";
import { sheets } from "@/maths/chapters/relations-and-functions/sheets";
import { ORDERS } from "@/maths/chapters/relations-and-functions/variations-1-1";
import {
  DOMAINS,
  HALVES,
  JUMPS,
} from "@/maths/chapters/relations-and-functions/variations-1-2";
import { fn, rule } from "@/maths/lib/expr";
import {
  everyRelation,
  isOneOne,
  isOnto,
  judge,
  type Pair,
} from "@/maths/lib/relation";
import type { Picture, Show, Step, Truth, Twist } from "@/maths/lib/types";
import { mixed } from "@/maths/ui/puzzles";
import { pieces } from "@/maths/ui/text";
import { breaks } from "@/maths/ui/trainer";
import { meetings } from "@/maths/visuals/graph-picture";
import { setsVerdict } from "@/maths/visuals/labs";

/** Short way to write a check together with the place it belongs to. */
function expect(value: unknown, where?: string) {
  const size = (v: unknown) => (v as { length: number }).length;
  return {
    toBe: (want: unknown) => assert.equal(value, want, where),
    toEqual: (want: unknown) => assert.deepEqual(value, want, where),
    toMatch: (want: RegExp) => assert.match(value as string, want, where),
    toContain: (want: string) =>
      assert.ok(
        (value as string[]).includes(want),
        `${where}: ${want} not in ${value}`,
      ),
    toHaveLength: (want: number) => assert.equal(size(value), want, where),
    toBeTruthy: () => assert.ok(value, where),
    above: (low: number) =>
      assert.ok((value as number) > low, `${where}: ${value} > ${low}`),
    below: (high: number) =>
      assert.ok((value as number) < high, `${where}: ${value} < ${high}`),
    near: (want: number, by = 0.005) =>
      assert.ok(
        Math.abs((value as number) - want) < by,
        `${where}: ${value} is not ${want}`,
      ),
    not: {
      toBe: (want: unknown) => assert.notEqual(value, want, where),
      toMatch: (want: RegExp) =>
        assert.doesNotMatch(value as string, want, where),
    },
  };
}
const typeset = (tex: string) =>
  katex.renderToString(tex, { throwOnError: true, strict: false });
const say = (line: string) => {
  for (const { text, maths } of pieces(line)) {
    if (maths) typeset(text);
    else expect(text, line).not.toMatch(/\\[a-z]|\$|undefined|NaN|\^/);
  }
};
const has = (list: Pair[], [a, b]: Pair) =>
  list.some(([p, q]) => p === a && q === b);

/** Everything a picture shows must be true in that picture. */
function checkShow(picture: Picture, show: Show = {}, where: string) {
  if (picture.kind === "relation" || picture.kind === "map") {
    const pairs =
      show.pairs ?? (picture.kind === "map" ? picture.arrows : picture.pairs);
    for (const pair of [...(show.mark ?? []), ...(show.good ?? [])])
      expect(
        has(pairs, pair),
        `${where}: arrow ${pair} is shown but not there`,
      ).toBe(true);
    for (const pair of show.miss ?? [])
      expect(
        has(pairs, pair),
        `${where}: arrow ${pair} is called missing`,
      ).toBe(false);
    if (show.rooms) {
      const { r, s, t } = judge(
        (picture as { items: unknown[] }).items.length,
        pairs,
      );
      expect(r && s && t, `${where}: rooms need an equivalence relation`).toBe(
        true,
      );
    }
    for (const b of show.clash ?? [])
      expect(pairs.filter(([, q]) => q === b).length, where).above(1);
    for (const b of show.lonely ?? [])
      expect(
        pairs.some(([, q]) => q === b),
        where,
      ).toBe(false);
  }
  if (picture.kind === "plane")
    for (const { a, b, ok } of show.points ?? [])
      expect(rule(picture.rule)(a, b), `${where}: (${a}, ${b})`).toBe(ok);
  if (picture.kind === "graph")
    for (const text of [picture.f, picture.g ?? "x"])
      expect(Number.isFinite(fn(text)(1.37)), `${where}: ${text}`).toBe(true);
  if (picture.kind === "graph" && show.same) {
    const f = fn(picture.f);
    expect(f(show.same[0]), where).near(f(show.same[1]), 0.0001);
    expect(show.same[0]).not.toBe(show.same[1]);
  }
}
/** Properties of a drawn relation or arrow diagram, worked out again. */
function truthOf(picture: Picture): Truth | null {
  if (picture.kind === "relation")
    return { ...judge(picture.items.length, picture.pairs) };
  if (picture.kind === "map") {
    const images = picture.arrows.map(([, b]) => b);
    return {
      one: isOneOne(images),
      onto: isOnto(images, picture.right.length),
    };
  }
  return null;
}
const checkSteps = (
  steps: Step[],
  picture: Picture | undefined,
  where: string,
) =>
  steps.forEach((step, i) => {
    say(step.title);
    say(step.say);
    step.math?.forEach(typeset);
    if (picture) checkShow(picture, step.show, `${where}, step ${i + 1}`);
  });

describe("Maths: calculator", () => {
  it("reads formulas as they are written", () => {
    for (const [source, x, value] of [
      ["2|x-0.5|-1", -1, 2],
      ["x/(1+|x|)", -3, -0.75],
      ["-x^2", 3, -9],
      ["(-2)x+(3)", 4, -5],
      ["3cos(x)^2", 0, 3],
      ["|x-(2)|", -1, 3],
      ["x*|x|", -2, -4],
      ["x-floor(x)", -1.25, 0.75],
      ["2^x", 3, 8],
    ] as [string, number, number][])
      expect(fn(source)(x), source).near(value, 1e-9);
    expect(rule("a<=b^2")(3, 2)).toBe(true);
    expect(rule("1+a*b>0")(-2, 1)).toBe(false);
  });
});

describe("Maths: sums of the book", () => {
  it("contains every sum and every example of the chapter", () => {
    const count = Object.fromEntries(
      collections.map(({ id, sums }) => [id, sums.map(({ n }) => n)]),
    );
    const upTo = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
    expect(count).toEqual({
      "1.1": upTo(16),
      "1.2": upTo(12),
      misc: upTo(7),
      examples: upTo(26),
    });
  });

  for (const exercise of collections)
    for (const sum of exercise.sums)
      it(`${exercise.name}, ${sum.n}`, () => {
        for (const line of [
          sum.ask,
          sum.key,
          sum.trap ?? "",
          ...(sum.options ?? []),
        ])
          say(line);
        expect(variations.some(({ id }) => id === sum.variation)).toBe(true);
        for (const part of sum.parts) {
          const where = `${exercise.name} ${sum.n} ${part.id ?? ""}`;
          say(part.ask ?? "");
          say(part.answer);
          part.exam.forEach(say);
          checkSteps(part.steps, part.picture, where);
          const known = truthOf(part.picture);
          for (const [flag, value] of Object.entries(part.truth ?? {}))
            if (known && flag in known)
              expect(known[flag as "r"], `${where}: ${flag}`).toBe(value);
          const settled = part.steps.flatMap((step) => step.settles ?? []);
          expect([...settled].sort(), where).toEqual(
            Object.keys(part.truth ?? {}).sort(),
          );
          if (part.picture.kind === "graph" && part.truth?.one !== undefined) {
            const { picture } = part;
            for (let i = 0; i <= 60; i++) {
              const y = picture.y[0] + ((picture.y[1] - picture.y[0]) * i) / 60;
              const { at, flat } = meetings(picture, y);
              if (part.truth.one)
                expect(flat ? 2 : at.length, `${where} at ${y}`).below(2);
            }
          }
        }
        if (sum.options) expect(sum.parts[0].answer).toMatch(/^\([A-D]\) /);
      });

  it("agrees with the answers at the end of the book", () => {
    const find = (id: string, n: number, part = 0) =>
      collections.find((item) => item.id === id)!.sums[n - 1].parts[part];
    const flags = (n: number, part = 0) => {
      const { r, s, t } = find("1.1", n, part).truth!;
      return [r, s, t].map((v) => (v ? 1 : 0)).join("");
    };
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map((part) => flags(1, part))).toEqual([
      "000",
      "001",
      "101",
      "111",
      "111",
      "111",
      "000",
      "001",
      "000",
    ]);
    expect(flags(3)).toBe("000");
    expect(flags(5)).toBe("000");
    expect(find("1.1", 9, 0).answer).toContain("1, 5, 9");
    expect(find("1.1", 15).answer).toMatch(/^\(B\)/);
    expect(find("1.1", 16).answer).toMatch(/^\(C\)/);
    const types = (n: number, part = 0) => {
      const { one, onto } = find("1.2", n, part).truth!;
      return `${one ? 1 : 0}${onto ? 1 : 0}`;
    };
    expect([0, 1, 2, 3, 4].map((part) => types(2, part))).toEqual([
      "10",
      "00",
      "00",
      "10",
      "10",
    ]);
    expect([
      types(1, 1),
      types(7, 0),
      types(7, 1),
      types(9),
      types(10),
    ]).toEqual(["10", "11", "00", "01", "11"]);
    expect(find("1.2", 11).answer).toMatch(/^\(D\)/);
    expect(find("1.2", 12).answer).toMatch(/^\(A\)/);
    expect(find("misc", 3).truth).toEqual({ r: true, s: false, t: true });
    expect(find("misc", 6).answer).toMatch(/^\(A\)/);
    expect(find("misc", 7).answer).toMatch(/^\(B\)/);
  });

  it("counts relations as the book does", () => {
    const list = [...everyRelation(3)].map((pairs) => ({
      pairs,
      ...judge(3, pairs),
    }));
    const with12 = list.filter(({ pairs }) => has(pairs, [0, 1]));
    expect(
      with12.filter(({ pairs, r, s, t }) => has(pairs, [0, 2]) && r && s && !t),
    ).toHaveLength(1);
    expect(with12.filter(({ r, s, t }) => r && s && t)).toHaveLength(2);
    expect(
      with12.filter(({ pairs, r, s, t }) => has(pairs, [1, 2]) && r && t && !s),
    ).toHaveLength(3);
    expect(list.filter(({ r, s, t }) => r && s && t)).toHaveLength(5);
    expect(list.filter(({ r }) => r)).toHaveLength(2 ** 6);
    expect(list.filter(({ s }) => s)).toHaveLength(2 ** 6);
  });
});

/** Tries many points and looks for a counterexample. */
const grid = Array.from({ length: 33 }, (_, i) => (i - 16) / 4);
describe("Maths: variations", () => {
  it("states the truth about every inequality", () => {
    for (const { rule: source, truth, hit, why } of ORDERS) {
      const test = rule(source);
      Object.values(why).forEach(say);
      const r = grid.every((a) => test(a, a));
      const s = grid.every((a) => grid.every((b) => !test(a, b) || test(b, a)));
      const t = grid.every((a) =>
        grid.every(
          (b) => !test(a, b) || grid.every((c) => !test(b, c) || test(a, c)),
        ),
      );
      expect({ r, s, t }, source).toEqual(truth);
      for (const property of ["r", "s", "t"] as const) {
        expect(!!hit[property], source).toBe(!truth[property]);
        if (hit[property])
          expect(
            breaks(
              { is: "break", rule: source, property, say: "", example: [] },
              hit[property]!,
            ),
          ).toBe(true);
      }
    }
  });

  it("states the truth about every function", () => {
    for (const item of [...DOMAINS, ...JUMPS]) {
      const where = `${item.tex} ${item.from} ${item.to}`;
      const spec = { ...item, name: "", codomain: item.to } as Parameters<
        typeof meetings
      >[0];
      const discrete = item.domain === "N" || item.domain === "Z";
      const low = Math.max(item.y[0], item.floor ?? -Infinity);
      const levels = discrete
        ? Array.from({ length: 10 }, (_, i) => i - 4)
            .filter((v) => item.to !== "\\mathbf{N}" || v > 0)
            .filter((v) => item.to !== "\\mathbf{R_*}" || v)
        : item.to === "\\mathbf{Z}" || item.to.startsWith("\\{")
          ? [-1, 0, 1]
          : Array.from(
              { length: 41 },
              (_, i) => low + ((item.y[1] - low) * i) / 41 + 0.013,
            );
      if (item.same) levels.push(fn(item.f)(item.same[0]));
      const met = levels.map((level) => meetings(spec, level));
      const one = met.every(({ at, flat }) => !flat && at.length < 2);
      expect(one, `${where} one-one`).toBe(item.truth.one);
      if (item.lonely !== undefined) {
        expect(meetings(spec, item.lonely).at, `${where} lonely`).toHaveLength(
          0,
        );
        expect(item.truth.onto).toBe(false);
      } else
        expect(
          met.every(({ at, flat }) => flat || at.length > 0),
          `${where} onto`,
        ).toBe(item.truth.onto);
    }
    for (const { f, start, low, truth, tex } of HALVES) {
      const inputs = Array.from({ length: 400 }, (_, i) => start + i);
      const images = inputs.map(f);
      expect(isOneOne(images), tex).toBe(truth.one);
      const wanted = Array.from({ length: 80 }, (_, i) => low + i);
      expect(
        wanted.every((v) => images.includes(v)),
        tex,
      ).toBe(truth.onto);
      expect(
        images.every((v) => Number.isInteger(v) && v >= low),
        tex,
      ).toBe(true);
    }
  });

  for (const variation of variations)
    it(`makes good sums: ${variation.name}`, () => {
      for (const line of [
        variation.name,
        variation.about,
        variation.trap,
        ...variation.spot,
        ...variation.plan,
      ])
        say(line);
      variation.tools.forEach(typeset);
      expect(sumsOf(variation.id).length).above(0);
      const asked = new Set<string>();
      for (let seed = 1; seed <= 250; seed++) {
        const twist: Twist = variation.make(seed);
        const where = `${variation.id} ${seed}: ${twist.ask}`;
        expect(variation.make(seed), where).toEqual(twist);
        asked.add(twist.ask);
        say(twist.ask);
        say(twist.answer);
        expect(JSON.stringify(twist), where).not.toMatch(
          /NaN|undefined|Infinity|\+ -|- -/,
        );
        checkSteps(twist.steps, twist.picture, where);
        const { input, picture } = twist;
        if (input.is === "flags") {
          const known = picture && truthOf(picture);
          // The arrow diagram of a function on N shows only its beginning.
          if (known && variation.id !== "piecewise")
            expect(known, where).toEqual(input.truth);
        } else if (input.is === "choice") {
          input.options.forEach(say);
          expect(new Set(input.options).size, where).toBe(input.options.length);
          expect(input.options.length).above(2);
          expect(input.right).above(-1);
        } else if (input.is === "picks") {
          for (const v of input.right)
            expect(input.items, where).toContain(String(v));
          expect(input.right.length, where).above(0);
        } else if (input.is === "break")
          expect(breaks(input, input.example), where).toBe(true);
        else if (input.is === "build" && picture)
          expect(truthOf(picture), where).toEqual(input.want);
        else if (input.is === "number")
          expect(Number.isFinite(input.right), where).toBe(true);
        if (
          picture?.kind === "graph" &&
          input.is === "number" &&
          variation.id === "even"
        ) {
          const f = fn(picture.f);
          const first = Number(
            /The number (−?\d+)/.exec(twist.ask)![1].replace("−", "-"),
          );
          expect(f(input.right), where).near(f(first));
          expect(input.right).not.toBe(first);
        }
        if (
          picture?.kind === "graph" &&
          input.is === "number" &&
          ["linear", "modulus"].includes(variation.id)
        ) {
          const [, p, q] = /image \$(-?)(?:\\frac\{)?(\d+)/
            .exec(twist.ask)!
            .map(String);
          const bottom =
            /image \$-?\\frac\{\d+\}\{(\d+)\}/.exec(twist.ask)?.[1] ?? "1";
          expect(fn(picture.f)(input.right), where).near(
            ((p ? -1 : 1) * Number(q)) / Number(bottom),
          );
        }
        if (
          variation.id === "fraction" &&
          picture?.kind === "graph" &&
          input.is === "number"
        ) {
          const f = fn(picture.f);
          if (twist.ask.includes("Find k"))
            expect(f(1e9), where).near(input.right, 0.0001);
          else expect(Math.abs(f(input.right + 1e-9)), where).above(1e6);
        }
      }
      expect(asked.size, variation.id).above(4);
    });
});

describe("Maths: ideas, sheets and extras", () => {
  it("typesets every idea and points to real examples", () => {
    const ids = new Set<string>();
    for (const { ideas, exercise } of rooms) {
      expect(exercises.some(({ id }) => id === exercise)).toBe(true);
      for (const idea of ideas) {
        ids.add(idea.id);
        [
          ...idea.say,
          idea.play,
          idea.check.ask,
          idea.check.why,
          ...idea.check.options,
        ].forEach(say);
        say(idea.hook);
        typeset(idea.tex);
        expect(idea.check.options[idea.check.right]).toBeTruthy();
        for (const n of idea.examples) expect(n).below(27);
      }
    }
    expect(ids.size).toBe(18);
    const used = new Set(
      rooms.flatMap(({ ideas }) => ideas.flatMap(({ examples }) => examples)),
    );
    expect(used.size, "every example belongs to an idea").toBe(26);
  });

  it("typesets every formula sheet", () => {
    for (const { groups } of sheets)
      for (const { entries } of groups)
        for (const { tex, picture, name } of entries) {
          typeset(tex);
          if (picture) checkShow(picture.picture, picture.show, name);
        }
  });

  it("has sound puzzles, slips and board questions", () => {
    for (const puzzle of puzzles) {
      [puzzle.prove, puzzle.after, ...puzzle.lines].forEach(say);
      expect(new Set(puzzle.lines).size).toBe(puzzle.lines.length);
      expect([...mixed(puzzle)].sort()).toEqual(puzzle.lines.map((_, i) => i));
    }
    for (const slip of slips) {
      [slip.claim, slip.why, slip.repair, ...slip.lines].forEach(say);
      expect(slip.lines[slip.wrong]).toBeTruthy();
    }
    for (const item of board) {
      [
        item.ask,
        ...(item.options ?? []),
        ...item.lines.map(({ text }) => text),
      ].forEach(say);
      expect(
        item.lines.reduce((sum, { marks }) => sum + marks, 0),
        item.id,
      ).toBe(item.marks);
      expect(item.options === undefined).toBe(item.right === undefined);
    }
  });

  it("judges a rule on every pair of sets correctly", () => {
    const sets = {
      R: grid,
      H: grid.filter((v) => v >= 0),
      Z: grid.filter(Number.isInteger),
      N: grid.filter((v) => Number.isInteger(v) && v > 0),
    };
    const inside = {
      R: () => true,
      H: (v: number) => v >= 0,
      Z: Number.isInteger,
      N: (v: number) => Number.isInteger(v) && v > 0,
    };
    for (const source of ["x^2", "2x", "x^3"] as const)
      for (const from of ["R", "H", "Z", "N"] as const)
        for (const to of ["R", "H", "Z", "N"] as const) {
          const verdict = setsVerdict(source, from, to);
          const images = sets[from].map(fn(source));
          expect(verdict.fits, `${source} ${from} ${to}`).toBe(
            images.every((v) => inside[to](v)),
          );
          if (verdict.fits)
            expect(verdict.one, `${source} ${from} ${to}`).toBe(
              isOneOne(images),
            );
        }
  });
});
