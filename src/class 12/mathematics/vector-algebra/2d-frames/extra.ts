import { board, TONE, type Fact, type Item, type P } from "../../shared/board";
import { num, type Story } from "../../shared/frames";
import { add, cap, len, polar, show, times } from "./tools";
import { deg, near, type Test } from "./plane";

const O = [0, 0];
const rect = (x: number, y: number, w: number, h: number): P[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** Has it a direction? Turn it and see whether something changes. */
export function compass({
  title,
  amount,
  heading,
  way,
  kind,
  kid,
}: {
  title: string;
  /** "10 kg" */
  amount: string;
  /** Direction in degrees (0 is east). Nothing for a scalar. */
  heading?: number;
  /** Name of the direction. */
  way?: string;
  kind: string;
  kid: number;
}): Story {
  const vector = heading !== undefined;
  return board({
    title,
    control: {
      label: "Turn the needle",
      min: 0,
      max: 360,
      initial: vector ? heading : 40,
      display: (v) => `${Math.round(v)}°`,
    },
    view: { x: [-5.4, 5.4], y: [-4.2, 4.2], step: 1000, numbers: 0 },
    ground: "#E0F2FE",
    items: (v) => {
      const ok = vector && near(v, heading, 5);
      const list: Item[] = [
        { kind: "circle", at: O, r: 3, color: "#64748B" },
        { kind: "text", at: [0, 3.55], text: "N", color: "#334155" },
        { kind: "text", at: [0, -3.55], text: "S", color: "#334155" },
        { kind: "text", at: [3.65, 0], text: "E", color: "#334155" },
        { kind: "text", at: [-3.65, 0], text: "W", color: "#334155" },
      ];
      if (vector)
        list.push(
          {
            kind: "arrow",
            from: O,
            to: polar(2.8, heading),
            color: TONE.a,
            thick: 9,
            quiet: ok ? 0 : 0.35,
          },
          {
            kind: "arrow",
            from: O,
            to: polar(2.8, v),
            color: ok ? "#15803D" : TONE.sum,
            thick: 9,
          },
          { kind: "post", at: O },
        );
      else
        list.push(
          {
            kind: "arrow",
            from: polar(1.5, v),
            to: polar(2.9, v),
            color: "#64748B",
            thick: 7,
          },
          { kind: "kid", at: [0, -1.2], i: kid, size: 1.05 },
        );
      list.push({
        kind: "text",
        at: vector ? [3.9, -3.3] : [0, -1.9],
        text: amount,
        color: TONE.dark,
      });
      return list;
    },
    cards: (v) => [
      { name: "How much?", value: amount, color: TONE.dark },
      {
        name: "Which direction?",
        value: vector ? (way ?? "") : "none",
        color: vector ? TONE.a : "#64748B",
        ok: vector && near(v, heading, 5),
      },
      {
        name: "It is a",
        value: kind,
        color: vector ? TONE.a : "#B45309",
      },
    ],
    caption: (v) =>
      vector
        ? near(v, heading, 5)
          ? "Number and direction are both right. The direction belongs to it: it is a vector."
          : "Turn the arrow, and it is another vector. So the direction is important."
        : `The needle may show anywhere: it is still ${amount}. A direction means nothing here, so it is a scalar.`,
  });
}

/** Four arrows on the sides of a square park. */
export function park({
  title,
  pair,
  move,
  text,
  kid = 0,
}: {
  title: string;
  /** Names of the two arrows that we look at. */
  pair: [string, string];
  /** The second arrow slides by this much. */
  move?: [number, number];
  text: [string, string];
  kid?: number;
}): Story {
  const S = 4;
  const all: Record<string, [P, P, "up" | "down" | "left" | "right"]> = {
    a: [[0, S], [S, S], "up"],
    b: [[S, S], [S, 0], "right"],
    c: [[S, 0], O, "down"],
    d: [[0, S], O, "left"],
  };
  const [one, two] = pair;
  return board({
    title,
    control: {
      label: move ? `Slide ${two} to ${one}` : "Walk along both arrows",
      min: 0,
      max: 1,
      initial: 0.5,
      display: (v) => `${Math.round(v * 100)} %`,
    },
    view: { x: [-1.6, 5.6], y: [-0.9, 4.9], step: 1, numbers: 0 },
    items: (v) => {
      const list: Item[] = [
        {
          kind: "area",
          points: rect(0, 0, S, S),
          color: "#86EFAC",
          edge: "#16A34A",
          quiet: 0.5,
        },
        ...Object.entries(all).map(([name, [from, to, side]]): Item => {
          const mine = pair.includes(name);
          return {
            kind: "arrow",
            from,
            to,
            color: name === one ? TONE.a : name === two ? TONE.sum : "#94A3B8",
            thick: mine ? 7 : 4,
            quiet: name === two && move ? 0.35 : 1,
            tag: [`vector ${name}`, side, move || !mine ? 0.5 : 0.8, 26],
          };
        }),
      ];
      const [from, to] = all[two];
      if (move) {
        const off = times(move, v);
        list.push({
          kind: "arrow",
          from: add(from, off),
          to: add(to, off),
          color: TONE.sum,
          thick: 7,
        });
      } else
        for (const [k, name] of pair.entries()) {
          const [p, q] = all[name];
          list.push({
            kind: "kid",
            at: add(p, times(add(q, times(p, -1)), v)),
            i: kid + k,
            size: 0.72,
          });
        }
      return list;
    },
    cards: (v) => [
      { name: "we compare", value: `${one} and ${two}`, color: TONE.dark },
      {
        name: text[0],
        value: text[1],
        color: TONE.a,
        ok: move ? v > 0.985 : v < 0.05,
      },
    ],
    caption: () =>
      move
        ? "A vector may be moved, if its length and its direction stay the same."
        : "Both children start at the same corner.",
  });
}

/** Multiplication table for two brackets. */
export function table({
  title,
  rows,
  cols,
  cells,
  sums,
  caption,
  kid = 4,
}: {
  title: string;
  rows: string[];
  cols: string[];
  /** Text of each field and its colour group. */
  cells: { text: string; tone: string }[][];
  /** Text on the cards at the end: name and value. */
  sums: Fact[];
  caption: string;
  kid?: number;
}): Story {
  const [R, C] = [rows.length, cols.length];
  const [w, h] = [6.6 / C, 3.9 / R];
  const [x0, y0] = [103, 101.4];
  const count = R * C;
  return board({
    title,
    kid,
    control: {
      label: "Multiply field by field",
      min: 0,
      max: count,
      initial: count,
      step: 0.05,
      display: (v) => `${Math.floor(v + 0.01)} of ${count}`,
    },
    view: {
      x: [101.2, 109.8],
      y: [100.6, 106.4],
      step: 1000,
      numbers: 0,
    },
    ground: "#F0F9FF",
    items: (v) => {
      const list: Item[] = [];
      cols.forEach((text, k) =>
        list.push({
          kind: "text",
          at: [x0 + (k + 0.5) * w, y0 + R * h + 0.42],
          text,
          color: TONE.b,
        }),
      );
      rows.forEach((text, i) =>
        list.push({
          kind: "text",
          at: [x0 - 0.82, y0 + (R - i - 0.5) * h],
          text,
          color: TONE.a,
        }),
      );
      cells.forEach((line, i) =>
        line.forEach(({ text, tone }, k) => {
          const seen = v >= i * C + k + 0.5;
          const at: [number, number] = [x0 + k * w, y0 + (R - i - 1) * h];
          list.push({
            kind: "area",
            points: rect(...at, w, h),
            color: seen ? tone : "#E2E8F0",
            edge: "#fff",
            quiet: seen ? 0.45 : 1,
          });
          if (seen)
            list.push({
              kind: "text",
              at: [at[0] + w / 2, at[1] + h / 2],
              text,
              color: TONE.dark,
            });
        }),
      );
      return list;
    },
    cards: (v) =>
      sums.map((one) => ({
        ...one,
        value: v >= count - 0.45 ? one.value : "…",
        ok: one.ok && v >= count - 0.45,
      })),
    caption: () => caption,
  });
}

/** A large square without a small one: x² − y². */
export function corner({
  title,
  big,
  small,
  slider,
  goal,
  names,
  target,
  tests,
  kid = 2,
  caption,
}: {
  title: string;
  /** Sides of both squares for a slider value. */
  big: (v: number) => number;
  small: (v: number) => number;
  slider: {
    label: string;
    min: number;
    max: number;
    initial: number;
    letter: string;
  };
  goal: number;
  names: [string, string];
  target: number;
  tests: Test[];
  kid?: number;
  caption: string;
}): Story {
  const top = big(slider.max);
  const by = (slider.max - slider.min) * 0.012;
  return board({
    title,
    kid,
    control: {
      label: slider.label,
      min: slider.min,
      max: slider.max,
      initial: slider.initial,
      display: (v) => `${slider.letter} = ${num(v, 3)}`,
    },
    view: {
      x: [100 - top * 0.2, 100 + top * 1.1],
      y: [100 - top * 0.24, 100 + top * 1.26],
      step: 1000,
      numbers: 0,
    },
    ground: "#F0F9FF",
    items: (v) => {
      const [p, q] = [big(v), small(v)];
      const ok = near(v, goal, by);
      return [
        {
          kind: "area",
          points: rect(100, 100, p, p),
          color: ok ? "#22C55E" : "#3B82F6",
          quiet: 0.5,
          edge: "#1E3A8A",
        },
        {
          kind: "area",
          points: rect(100 + p - q, 100 + p - q, q, q),
          color: "#fff",
          quiet: 1,
          edge: TONE.sum,
          dash: true,
        },
        {
          kind: "arrow",
          from: [100, 100],
          to: [100 + p, 100],
          color: TONE.a,
          tag: [`side ${names[0]}`, "down", 0.5, 20],
        },
        {
          kind: "arrow",
          from: [100 + p - q, 100 + p],
          to: [100 + p, 100 + p],
          color: TONE.sum,
          tag: [`side ${names[1]}`, "up", 0.5, 18],
        },
        ...(p > 0.35 * top
          ? ([
              {
                kind: "text",
                at: [100 + p * 0.42, 100 + (p - q) * 0.45],
                text: `area ${show(p * p - q * q)}`,
                color: ok ? "#15803D" : TONE.dark,
              },
            ] as Item[])
          : []),
      ];
    },
    cards: (v) => {
      const [p, q] = [big(v), small(v)];
      const ok = near(v, goal, by);
      return [
        { name: names[0], value: num(p, 3), color: TONE.a, ok },
        { name: names[1], value: num(q, 3), color: TONE.sum, ok },
        {
          name: "difference of the squares",
          value: show(p * p - q * q),
          color: TONE.dark,
          ok,
        },
      ];
    },
    tests: [
      ...tests,
      [
        "difference at the goal",
        () => big(goal) ** 2 - small(goal) ** 2,
        () => target,
      ],
    ],
    caption: (v) =>
      near(v, goal, by)
        ? `Now the blue area is exactly ${show(target)}.`
        : caption,
  });
}

/** Three children pull at one ring. */
export function tug(title: string): Story {
  const total = (v: number) => 1 + 2 * Math.cos((v * Math.PI) / 180);
  const products = (v: number) =>
    2 * Math.cos((v * Math.PI) / 180) + Math.cos((2 * v * Math.PI) / 180);
  const ok = (v: number) => near(v, 120, 1.4);
  return board({
    title,
    control: {
      label: "Angle between the ropes",
      min: 60,
      max: 150,
      initial: 85,
      display: deg,
    },
    view: { x: [-1.75, 1.75], y: [-1.5, 1.55], step: 1000, numbers: 0 },
    items: (v) => {
      const ways = [90, 90 + v, 90 - v];
      const sum = total(v);
      return [
        ...ways.flatMap((w, i): Item[] => [
          {
            kind: "arrow",
            from: O,
            to: polar(1, w),
            color: [TONE.a, TONE.b, TONE.c][i],
            tag: [
              "abc"[i],
              i && v < 118 ? "down" : (["right", "left", "right"] as const)[i],
              0.6,
              26,
            ],
          },
          {
            kind: "kid",
            at: add(polar(1.2, w), [0, -0.24]),
            i,
            size: 0.74,
          },
        ]),
        ...(Math.abs(sum) > 0.04
          ? ([
              {
                kind: "arrow",
                from: O,
                to: [0, sum],
                color: TONE.sum,
                thick: 9,
                quiet: 0.65,
                tag:
                  sum > 0
                    ? ["a + b + c", "left", 0.7, 40]
                    : ["a + b + c", "down", 1, 22],
              },
            ] as Item[])
          : []),
        { kind: "post", at: O, color: "#F59E0B", r: 9 },
      ];
    },
    cards: (v) => [
      { name: "a + b + c", value: show(total(v)), color: TONE.sum, ok: ok(v) },
      {
        name: "a·b + b·c + c·a",
        value: show(products(v)),
        color: TONE.dark,
        ok: ok(v),
      },
    ],
    tests: [
      ["the sum is zero", () => total(120), () => 0],
      ["products", () => products(120), () => -1.5],
      ["square of the sum", (v) => total(v) ** 2, (v) => 3 + 2 * products(v)],
    ],
    caption: (v) =>
      ok(v)
        ? "The ring stands still: a + b + c = 0. Now all three products together give −3/2."
        : "Each child pulls equally hard (length 1). Change the angle until the ring stands still.",
  });
}

/** Two vectors with the same length: the diagonals always make a right angle. */
export function rhombus(title: string): Story {
  const L = 3;
  return board({
    title,
    kid: 3,
    control: {
      label: "Change the angle between both",
      min: 20,
      max: 160,
      initial: 60,
      display: deg,
    },
    view: { x: [-3, 6.4], y: [-3.5, 4.1], step: 1000, numbers: 0 },
    items: (v) => {
      const p = polar(L, v / 2);
      const q = polar(L, -v / 2);
      const sum = add(p, q);
      const mid = times(sum, 0.5);
      return [
        {
          kind: "area",
          points: [O, p, sum, q],
          color: "#FDE68A",
          quiet: 0.7,
          edge: "#B45309",
        },
        { kind: "right", at: mid, a: [1, 0], b: [0, 1] },
        {
          kind: "arrow",
          from: O,
          to: sum,
          color: "#15803D",
          tag: ["sum p + q", "down", 0.8, 26],
        },
        {
          kind: "arrow",
          from: q,
          to: p,
          color: TONE.sum,
          tag: ["difference p − q", "up", 1, 20],
        },
        {
          kind: "arrow",
          from: O,
          to: p,
          color: TONE.a,
          tag: ["p", "left", 0.5, 26],
        },
        {
          kind: "arrow",
          from: O,
          to: q,
          color: TONE.b,
          tag: ["q", "left", 0.5, 26],
        },
      ];
    },
    cards: () => [
      { name: "length of p = |a| b", value: "|a| · |b|", color: TONE.a },
      { name: "length of q = |b| a", value: "|a| · |b|", color: TONE.b },
      { name: "angle of the diagonals", value: "90°", ok: true },
    ],
    tests: [
      [
        "diagonals",
        (v) => {
          const [p, q] = [polar(L, v / 2), polar(L, -v / 2)];
          return (p[0] + q[0]) * (p[0] - q[0]) + (p[1] + q[1]) * (p[1] - q[1]);
        },
        () => 0,
      ],
    ],
    caption: () =>
      "Both sides have the same length |a| · |b|. So it is a rhombus, and its diagonals always make a right angle.",
  });
}

/** Horizontal part (cosine) and vertical part (sine) of a unit arrow. */
export function both({
  title,
  goal,
  cards,
  caption,
  kid = 1,
  max = 180,
}: {
  title: string;
  goal?: number;
  cards: (dot: number, cross: number, ok: boolean) => Fact[];
  caption: (ok: boolean) => string;
  kid?: number;
  max?: number;
}): Story {
  const ok = (v: number) => goal !== undefined && near(v, goal, 1.8);
  return board({
    title,
    kid,
    control: {
      label: "Turn vector a",
      min: 0,
      max,
      initial: 25,
      display: deg,
    },
    view: { x: [-1.35, 1.6], y: [-0.36, 1.32], step: 1000, numbers: 0 },
    ground: "#E0F2FE",
    items: (v) => {
      const tip = polar(1, v);
      return [
        {
          kind: "arrow",
          from: O,
          to: [1.3, 0],
          color: TONE.b,
          thick: 5,
          tag: ["b", "down", 0.93, 20],
        },
        {
          kind: "arrow",
          from: O,
          to: [tip[0], 0],
          color: "#B45309",
          thick: 11,
          plain: true,
          quiet: 0.8,
        },
        {
          kind: "arrow",
          from: [tip[0], 0],
          to: tip,
          color: "#15803D",
          thick: 11,
          plain: true,
          quiet: 0.8,
        },
        {
          kind: "angle",
          at: O,
          from: 0,
          to: v,
          name: deg(v),
          color: TONE.c,
          r: 36,
        },
        {
          kind: "arrow",
          from: O,
          to: tip,
          color: TONE.a,
          thick: 6,
          tag: ["a", tip[0] < 0 ? "left" : "up", 0.7, 28],
        },
      ];
    },
    cards: (v) => {
      const [x, y] = polar(1, v);
      return cards(x, y, ok(v));
    },
    tests: [
      [
        "squares give 1",
        (v) => polar(1, v)[0] ** 2 + polar(1, v)[1] ** 2,
        () => 1,
      ],
    ],
    caption: (v) => caption(ok(v)),
  });
}

/** Two legs with an angle. The straight way is compared with something. */
export function elbow({
  title,
  legs,
  names,
  goal,
  cards,
  caption,
  kid = 0,
  first = 50,
  tests = [],
}: {
  title: string;
  legs: [number, number];
  names: [string, string, string];
  goal: number;
  /** Straight way for the angle between both vectors. */
  cards: (way: number, ok: boolean) => Fact[];
  caption: (ok: boolean) => string;
  kid?: number;
  first?: number;
  tests?: Test[];
}): Story {
  const [p, q] = legs;
  const ok = (v: number) => near(v, goal, 1.6);
  const tip = (v: number) => add([p, 0], polar(q, v));
  return board({
    title,
    control: {
      label: "Angle between both vectors",
      min: 0,
      max: 180,
      initial: first,
      display: deg,
    },
    view: {
      x: [-0.16 * p, (p + q) * 1.1],
      y: [-0.24 * q, q * 1.24],
      step: 1000,
      numbers: 0,
    },
    items: (v) => [
      {
        kind: "arrow",
        from: [p, 0],
        to: [p + q * 0.55, 0],
        color: "#94A3B8",
        thick: 2.4,
        dash: true,
        plain: true,
      },
      {
        kind: "angle",
        at: [p, 0],
        from: 0,
        to: v,
        name: deg(v),
        color: TONE.c,
        r: 26,
      },
      {
        kind: "arrow",
        from: O,
        to: [p, 0],
        color: TONE.b,
        tag: [names[0], "down", 0.5, 22],
      },
      {
        kind: "arrow",
        from: [p, 0],
        to: tip(v),
        color: TONE.c,
        tag: [names[1], v > 90 ? "up" : "right", 0.72, 26],
      },
      {
        kind: "arrow",
        from: O,
        to: tip(v),
        color: ok(v) ? "#15803D" : TONE.sum,
        thick: 6.5,
        tag: len(tip(v)) > 0.4 * p ? [names[2], "up", 0.45, 32] : undefined,
      },
      { kind: "kid", at: tip(v), i: kid, size: 0.72 },
    ],
    cards: (v) => cards(len(tip(v)), ok(v)),
    tests: [
      [
        "cosine rule",
        (v) => len(tip(v)) ** 2,
        (v) => p * p + q * q + 2 * p * q * Math.cos((v * Math.PI) / 180),
      ],
      ...tests,
    ],
    caption: (v) => caption(ok(v)),
  });
}

/** i, j and k on a wheel: with the arrow plus, against it minus. */
export function wheel(title: string): Story {
  const spots = { i: polar(2, 90), j: polar(2, -30), k: polar(2, 210) };
  const steps = [
    {
      text: "j × k = i",
      from: "j",
      to: "k",
      get: "i",
      value: 1,
      word: "i · (j × k)",
    },
    {
      text: "i × k = −j",
      from: "i",
      to: "k",
      get: "j",
      value: -1,
      word: "j · (i × k)",
    },
    {
      text: "i × j = k",
      from: "i",
      to: "j",
      get: "k",
      value: 1,
      word: "k · (i × j)",
    },
  ] as const;
  const at = (v: number) => Math.min(2, Math.floor(v));
  return board({
    title,
    kid: 2,
    control: {
      label: "Next product",
      min: 0,
      max: 3,
      initial: 0.5,
      display: (v) => steps[at(v)].text,
    },
    view: { x: [-3.4, 3.4], y: [-2.1, 3], step: 1000, numbers: 0 },
    ground: "#F0F9FF",
    items: (v) => {
      const { from, to, value, get } = steps[at(v)];
      const s = cap((v - at(v)) * 1.6);
      const [p, q] = [spots[from], spots[to]];
      const cut = (a: P, b: P, t: number) =>
        add(a, times(add(b, times(a, -1)), t));
      const list: Item[] = [
        { kind: "circle", at: O, r: 2, color: "#94A3B8" },
        ...(
          [
            ["i", "j"],
            ["j", "k"],
            ["k", "i"],
          ] as const
        ).map(([a, b]): Item => ({
          kind: "arrow",
          from: cut(spots[a], spots[b], 0.2),
          to: cut(spots[a], spots[b], 0.8),
          color: "#CBD5E1",
          thick: 4,
        })),
        {
          kind: "arrow",
          from: cut(p, q, 0.2),
          to: cut(p, q, 0.2 + 0.6 * s),
          color: value > 0 ? "#15803D" : TONE.sum,
          thick: 7,
        },
        ...(["i", "j", "k"] as const).map((name): Item => ({
          kind: "post",
          at: spots[name],
          color:
            name === get && s > 0.9
              ? value > 0
                ? "#15803D"
                : TONE.sum
              : TONE.a,
          r: name === get ? 13 : 10,
          tag: [name, name === "i" ? "right" : "down", 0, 24],
        })),
      ];
      return list;
    },
    cards: (v) => [
      ...steps.map(({ word, value }, i): Fact => ({
        name: word,
        value: v >= i + 0.6 ? show(value) : "…",
        color: value > 0 ? "#15803D" : TONE.sum,
      })),
      { name: "sum", value: v > 2.6 ? "1" : "…", ok: v > 2.6 },
    ],
    caption: (v) =>
      steps[at(v)].value > 0
        ? "From one letter to the next with the arrow: plus the third letter."
        : "From i to k we go against the arrow: minus the third letter.",
  });
}

/** Squares of the three cosines fill a glass of height 1. */
export function glass(title: string): Story {
  const third = (v: number) => Math.cos((v * Math.PI) / 180) ** 2;
  const ok = (v: number) => near(v, 60, 1);
  return board({
    title,
    kid: 1,
    control: {
      label: "Change the angle θ",
      min: 0,
      max: 90,
      initial: 40,
      display: deg,
    },
    view: {
      x: [100, 103.4],
      y: [99.72, 102.1],
      step: 1000,
      numbers: 0,
    },
    ground: "#F0F9FF",
    items: (v) => {
      const layers = [
        { h: 0.25, text: "cos² 60° = ¼", color: TONE.i },
        { h: 0.5, text: "cos² 45° = ½", color: TONE.j },
        { h: third(v), text: `cos² θ = ${num(third(v))}`, color: TONE.k },
      ];
      let y = 100;
      const list: Item[] = [];
      for (const { h, text, color } of layers) {
        list.push({
          kind: "area",
          points: rect(100.75, y, 1, h),
          color,
          quiet: 0.55,
          edge: "#fff",
        });
        if (h > 0.03)
          list.push({
            kind: "post",
            at: [101.7, y + h / 2],
            color,
            r: 3.5,
            tag: [text, "right", 0, 30],
          });
        y += h;
      }
      list.push(
        {
          kind: "arrow",
          from: [100.55, 101],
          to: [101.95, 101],
          color: ok(v) ? "#15803D" : TONE.dark,
          thick: 4,
          plain: true,
          dash: true,
        },
        {
          kind: "text",
          at: [100.36, 101],
          text: "1",
          color: ok(v) ? "#15803D" : TONE.dark,
        },
        {
          kind: "arrow",
          from: [100.75, 100],
          to: [101.75, 100],
          color: "#334155",
          thick: 5,
          plain: true,
        },
      );
      return list;
    },
    cards: (v) => [
      { name: "angle θ with k", value: deg(v), color: TONE.k, ok: ok(v) },
      {
        name: "sum of the squares",
        value: num(0.75 + third(v)),
        color: TONE.dark,
        ok: ok(v),
      },
    ],
    tests: [["sum is 1", () => 0.75 + third(60), () => 1]],
    caption: (v) =>
      ok(v)
        ? "The three squares fill the glass exactly to 1. So θ = 60° = π/3."
        : "For a unit vector the squares of the three cosines give exactly 1. Change θ until it fits.",
  });
}

/** Two fields on the same base: heights are added. */
export function shear(title: string): Story {
  const base = 4;
  const [b, c]: [P, P] = [
    [0.8, 1.7],
    [-1.1, 1.2],
  ];
  return board({
    title,
    kid: 0,
    control: {
      label: "Push the two fields into one",
      min: 0,
      max: 1,
      initial: 0,
      display: (v) => `${Math.round(v * 100)} %`,
    },
    view: { x: [-1.6, 6.2], y: [-0.8, 3.6], step: 1000, numbers: 0 },
    items: (v) => {
      const sum = add(b, c);
      // The middle line slides sideways. Its height stays the same.
      const straight = times(sum, b[1] / sum[1]);
      const mid = [b[0] + (straight[0] - b[0]) * v, b[1]];
      const right = (p: P) => add(p, [base, 0]);
      return [
        {
          kind: "area",
          points: [O, right(O), right(mid), mid],
          color: TONE.b,
          quiet: 0.35,
        },
        {
          kind: "area",
          points: [mid, right(mid), right(sum), sum],
          color: TONE.c,
          quiet: 0.35,
        },
        {
          kind: "arrow",
          from: O,
          to: right(O),
          color: TONE.a,
          tag: ["a", "down", 0.6, 20],
        },
        {
          kind: "arrow",
          from: O,
          to: mid,
          color: TONE.b,
          tag: v < 0.05 ? ["b", "left", 0.5, 30] : undefined,
        },
        {
          kind: "arrow",
          from: mid,
          to: sum,
          color: TONE.c,
          tag: v < 0.05 ? ["c", "right", 0.5, 34] : undefined,
        },
        {
          kind: "arrow",
          from: O,
          to: sum,
          color: TONE.sum,
          thick: 6,
          quiet: v > 0.95 ? 1 : 0.75,
          tag: ["b + c", "left", 0.86, 30],
        },
        {
          kind: "text",
          at: [2.6, b[1] / 2],
          text: "area a × b",
          color: TONE.b,
        },
        {
          kind: "text",
          at: [2.2, b[1] + c[1] / 2],
          text: "area a × c",
          color: TONE.c,
        },
      ];
    },
    cards: () => [
      { name: "area a × b", value: show(base * b[1]), color: TONE.b },
      { name: "area a × c", value: show(base * c[1]), color: TONE.c },
      { name: "area a × (b + c)", value: show(base * (b[1] + c[1])), ok: true },
    ],
    tests: [
      ["areas", () => base * (b[1] + c[1]), () => base * b[1] + base * c[1]],
    ],
    caption: (v) =>
      v > 0.95
        ? "Now it is one field with the side b + c. Its area is the sum of both areas."
        : "Both fields have the same base a. If the middle line slides sideways, no area changes.",
  });
}
