"use client";

import React, { useId, type ReactNode } from "react";
import { useLook } from "../../shared/device";
import { px, type Story } from "../../shared/frames";
import {
  Checks,
  GOOD,
  BAD,
  Kid,
  Lawn,
  Link,
  LINK,
  Loop,
  SECOND,
  type Spot,
} from "../../shared/people";
import { study, type Act, type Pair } from "../study";

/** One person, number or thing of the set. */
export interface Member {
  name: string;
  /** Own drawing. Without it a child with a number stands here. */
  draw?: (at: Spot, size: number, lit?: string) => ReactNode;
  /** Height compared with the others, for arrows over the heads. */
  tall?: number;
}
export interface Group {
  name: string;
  members: number[];
}
export interface RelationSpec {
  title: string;
  members: Member[];
  pairs: Pair[];
  /** Pairs that the tests should show. */
  show?: Parameters<typeof study>[2];
  /** Sentence about one pair, for example "2 divides 4". */
  say?: (a: number, b: number, yes: boolean) => string;
  /** In a ring on the lawn, or side by side like people in a street. */
  place?: "ring" | "row";
  /** Only the arrows of the running test are drawn. */
  quiet?: boolean;
  /** At the end everybody walks to his group. */
  groups?: Group[];
  /** Sentence for the last step with the groups. */
  grouped?: string;
  /** Houses, shelves … behind the people of a row. */
  behind?: (
    x: (i: number) => number,
    floor: number,
    phone: boolean,
  ) => ReactNode;
  /** Words for "everybody" in the captions. */
  all?: string;
  /** Sentence when a single test is passed. */
  done?: string;
}

const TESTS = ["Reflexive", "Symmetric", "Transitive"];
const easy = (t: number) => t * t * (3 - 2 * t);
const part = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));

/** Which test runs at v, and how far it is. */
function moment(v: number, acts: Act[][]) {
  const stage = Math.min(3, Math.max(0, Math.ceil(v - 1e-6) - 1));
  const p = v <= 0 ? 0 : v - stage;
  const list = acts[stage] ?? [];
  const at = Math.min(list.length - 1, Math.floor(p * list.length));
  return {
    stage,
    p,
    act: list[at] as Act | undefined,
    /** Progress of this example. */
    q: list.length ? p * list.length - at : 0,
    last: at === list.length - 1,
  };
}

const middleOf = (H: number) => (62 + H) / 2 - 1;
/** Places of the members in the picture. */
function layout(spec: RelationSpec, phone: boolean) {
  const { members, place = "ring", groups } = spec;
  const n = members.length;
  const [W, H] = phone ? [360, place === "row" ? 330 : 400] : [640, 380];
  const start: Spot[] = [];
  let size: number;
  if (place === "row") {
    const room = (W - (phone ? 24 : 80)) / n;
    size = Math.min(phone ? 0.98 : 1.4, room / 74);
    members.forEach((_, i) =>
      start.push([
        (W - room * n) / 2 + room * (i + 0.5),
        H - (phone ? 51 : 66),
      ]),
    );
  } else {
    const cy = middleOf(H);
    size = Math.min(phone ? 0.92 : 1.1, (phone ? 8.5 : 11.5) / n);
    size = Math.max(size, phone ? 0.68 : 0.82);
    const [rx, ry] = phone
      ? [n < 5 ? 96 : 132, n < 5 ? 88 : 122]
      : [n < 5 ? 150 : 236, n < 5 ? 88 : 102];
    const turn = n === 4 ? -Math.PI * 0.75 : -Math.PI / 2;
    // Equal steps along the oval, so that nobody stands too close.
    const oval = Array.from({ length: 361 }, (_, i): Spot => {
      const a = turn + (i / 360) * 2 * Math.PI;
      return [W / 2 + rx * Math.cos(a), cy + ry * Math.sin(a)];
    });
    const way = [0];
    for (let i = 1; i <= 360; i++)
      way.push(
        way[i - 1] +
          Math.hypot(oval[i][0] - oval[i - 1][0], oval[i][1] - oval[i - 1][1]),
      );
    members.forEach((_, i) =>
      start.push(
        oval[way.findIndex((far) => far >= (way[360] * i) / n - 1e-9)],
      ),
    );
  }
  /* Rooms for the groups. */
  const rooms: { box: [number, number, number, number]; group: Group }[] = [];
  const goal: Spot[] = [...start];
  if (groups) {
    const many = groups.length > 6;
    const cols = many
      ? phone
        ? 5
        : 7
      : phone && groups.length > 3
        ? 2
        : groups.length;
    const rows = Math.ceil(groups.length / cols);
    const gap = 10;
    const wide = (W - gap * (cols + 1)) / cols;
    const high = (H - 62 - gap * rows) / rows;
    groups.forEach((group, k) => {
      const left = gap + (k % cols) * (wide + gap);
      const top = 58 + Math.floor(k / cols) * (high + gap);
      rooms.push({ box: [left, top, wide, high], group });
      const across = Math.max(
        1,
        Math.min(group.members.length, Math.floor(wide / (62 * size))),
      );
      const deep = Math.ceil(group.members.length / across);
      group.members.forEach((m, i) => {
        const line = Math.floor(i / across);
        const inLine = Math.min(across, group.members.length - line * across);
        goal[m] = [
          left + (wide * ((i % across) + 0.5)) / inLine,
          top + 34 + ((high - 40) * (line + 0.5)) / deep,
        ];
      });
    });
  }
  return { W, H, start, goal, rooms, size, row: place === "row" };
}

function sentence(spec: RelationSpec, v: number) {
  const { members, groups, grouped, all = "number" } = spec;
  const { results, acts } = study(members.length, spec.pairs, spec.show);
  const { stage, act, p, last } = moment(v, acts);
  const say =
    spec.say ??
    ((a, b, yes) =>
      `(${members[a].name}, ${members[b].name}) is ${yes ? "" : "not "}in R`);
  if (v <= 0.02) return "An arrow from a to b means: (a, b) is in R.";
  if (stage === 3 && groups)
    return grouped ?? "Related members stand in the same group.";
  const end = p > 0.985 || (last && p > 0.9);
  if (!act)
    return stage === 1
      ? "No arrow joins two different members. So nothing can break the rule: symmetric."
      : "No arrow begins where another one ends. So nothing can break the rule: transitive.";
  const [a, b] = act.goal;
  const fact = `${say(a, b, act.ok)}`;
  if (stage === 0)
    return act.ok
      ? end
        ? (spec.done ?? `Every ${all} is related to itself. Reflexive.`)
        : `${fact}. Good.`
      : `${fact}. One missing loop is enough: not reflexive.`;
  const first = act.given.map(([c, d]) => say(c, d, true));
  const start = first.join(", and ");
  if (stage === 1)
    return act.ok
      ? end && results[1]
        ? "Every arrow has a way back. Symmetric."
        : `${start}, and ${fact}.`
      : `${start}, but ${fact}. Not symmetric.`;
  return act.ok
    ? end && results[2]
      ? "Every chain a → b → c has its short way a → c. Transitive."
      : `${start}. The short way is there too.`
    : `${start}, but ${fact}. Not transitive.`;
}

/** Shows the pairs one after another, without any test. */
interface Tour {
  /** Pairs that are already drawn. */
  seen: Pair[];
  now?: Act;
  q: number;
}
type Badges = Omit<Parameters<typeof Checks>[0], "wide">;

function Drawing({
  spec,
  v,
  tour,
  badges,
}: {
  spec: RelationSpec;
  v: number;
  tour?: Tour;
  /** Other names on top than the three tests. */
  badges?: Badges;
}) {
  const { phone } = useLook();
  const id = useId().replaceAll(":", "");
  const { members, pairs, quiet, groups, behind } = spec;
  const visible = tour?.seen ?? pairs;
  const { W, H, start, goal, rooms, size, row } = layout(spec, phone);
  const { results, acts } = study(members.length, pairs, spec.show);
  const test = moment(v, acts);
  const { stage } = test;
  const { act, q } = tour ? { act: tour.now, q: tour.q } : test;
  const move = groups ? easy(part(v, 3.05, 3.7)) : 0;
  const at = start.map(([x, y], i): Spot => [
    x + (goal[i][0] - x) * move,
    y + (goal[i][1] - y) * move,
  ]);
  const middle: Spot = [W / 2, middleOf(H)];
  const running = tour || (v > 0.02 && stage < 3) ? act : undefined;
  const key = ([a, b]: Pair) => `${a}-${b}`;
  const busy = new Set(
    running ? [...running.given, running.goal].map(key) : [],
  );
  const has = (a: number, b: number) =>
    pairs.some(([c, d]) => c === a && d === b);
  const trim = 33 * size;
  const heads = (i: number) =>
    row ? (members[i].draw ? 104 * (members[i].tall ?? 1) - 30 : 32) * size : 0;
  /** Draws one arrow of the relation. */
  const arrow = (
    [a, b]: Pair,
    look: {
      color: string;
      thick: number;
      grow?: number;
      missing?: boolean;
      quiet?: number;
    },
  ) => {
    if (a === b)
      return (
        <Loop
          key={`${key([a, b])}${look.color}`}
          at={row ? [at[a][0], at[a][1] - heads(a) + 24 * size] : at[a]}
          way={row ? [0, -1] : [at[a][0] - middle[0], at[a][1] - middle[1]]}
          size={size}
          {...look}
        />
      );
    const [p, r] = [at[a], at[b]];
    const far = Math.hypot(p[0] - r[0], p[1] - r[1]);
    if (row) {
      const lift = Math.min(phone ? 62 : 84, 14 + far * 0.24);
      const right = b > a ? 1 : -1;
      // The way back makes a higher bow than the way there.
      const pull = right < 0 ? right * 22 : 0;
      return (
        <Link
          key={`${key([a, b])}${look.color}`}
          from={[p[0] + right * 8 * size, p[1] - heads(a)]}
          to={[r[0] - right * 8 * size, r[1] - heads(b)]}
          bend={right * lift + pull}
          trim={4}
          {...look}
        />
      );
    }
    const both = has(b, a) || look.missing;
    // In a large ring an arrow makes a bow around the neighbours.
    const n = members.length;
    const apart = Math.min((b - a + n) % n, (a - b + n) % n);
    const inward =
      (r[1] - p[1]) * (middle[0] - (p[0] + r[0]) / 2) -
        (r[0] - p[0]) * (middle[1] - (p[1] + r[1]) / 2) >
      0
        ? 1
        : -1;
    const around =
      (n > 5 && apart === 2) || (n > 6 && apart === 3) ? inward * 26 * size : 0;
    return (
      <Link
        key={`${key([a, b])}${look.color}`}
        from={p}
        to={r}
        bend={around + (both ? Math.max(9, far * 0.07) : 0)}
        trim={trim}
        {...look}
      />
    );
  };
  const lit = (i: number) => {
    if (!running) return undefined;
    const tone = running.ok ? LINK : BAD;
    return running.goal.includes(i) || running.given.flat().includes(i)
      ? tone
      : undefined;
  };
  const steps = running?.given.length ?? 0;
  const floor = row ? H - (phone ? 51 : 66) + 30 * size : 0;
  return (
    <>
      <Lawn
        id={id}
        wide={W}
        high={H}
        ground={row ? floor - 14 : phone ? 96 : 92}
      >
        {!row && (
          <ellipse
            cx={middle[0]}
            cy={middle[1]}
            rx={phone ? 150 : 268}
            ry={phone ? 146 : 134}
            fill="#fff"
            opacity="0.45"
          />
        )}
      </Lawn>
      {behind?.((i) => start[i][0], floor, phone)}
      {rooms.map(({ box: [l, t, w, h], group }) => (
        <g key={group.name} opacity={px(part(v, 3, 3.3))}>
          <rect
            x={px(l)}
            y={px(t)}
            width={px(w)}
            height={px(h)}
            rx="14"
            fill="#fff"
            fillOpacity="0.9"
            stroke={GOOD}
            strokeWidth="2.2"
          />
          <text
            x={px(l + w / 2)}
            y={px(t + 21)}
            textAnchor="middle"
            fontSize={phone ? 12.5 : 14.5}
            fontWeight="800"
            fill={GOOD}
          >
            {group.name}
          </text>
        </g>
      ))}
      {!quiet &&
        move < 0.02 &&
        visible
          .filter((pair) => !busy.has(key(pair)))
          .map((pair) =>
            arrow(pair, {
              color: "#475569",
              thick: pairs.length > 16 ? 1.7 : 2.2,
              quiet: tour ? 0.6 : running ? 0.4 : 0.85,
            }),
          )}
      {running?.given.map((pair, i) =>
        arrow(pair, {
          color: i ? SECOND : LINK,
          thick: 4,
          grow: part(q, i * 0.28, i * 0.28 + 0.26),
        }),
      )}
      {running &&
        arrow(running.goal, {
          color: running.ok ? GOOD : BAD,
          thick: 4,
          missing: !running.ok,
          grow: part(q, steps * 0.28 + 0.04, steps * 0.28 + 0.36),
        })}
      {members.map(({ name, draw }, i) =>
        draw ? (
          <g key={name + i}>{draw(at[i], size, lit(i))}</g>
        ) : (
          <Kid
            key={name + i}
            at={at[i]}
            name={name}
            i={i}
            size={size}
            lit={lit(i)}
            mood={running && !running.ok && lit(i) ? "sad" : "happy"}
          />
        ),
      )}
      {!tour && (
        <Checks {...(badges ?? { names: TESTS, results, now: v })} wide={W} />
      )}
    </>
  );
}

/** Picture that runs the three tests of a relation. */
export function relation(spec: RelationSpec): Story {
  const { members, pairs, groups, place } = spec;
  const { results, acts } = study(members.length, pairs, spec.show);
  const max = groups ? 4 : 3;
  const shown = (i: number, v: number) =>
    v >= i + 1 - 1e-6 ? (results[i] ? "Yes" : "No") : "not tested yet";
  return {
    title: spec.title,
    control: {
      id: "test",
      label: groups ? "Run the tests, then make groups" : "Run the three tests",
      min: 0,
      max,
      step: 0.02,
      initial: 0,
      display: (v) =>
        v <= 0.02 ? "Start" : (TESTS[moment(v, acts).stage] ?? "Groups"),
    },
    readouts: (v) =>
      TESTS.map((name, i): [string, string] => [name, shown(i, v)]),
    phone: { view: [0, 0, 360, place === "row" ? 330 : 400] },
    scene: function Relation({ v }) {
      return <Drawing spec={spec} v={v} />;
    },
    caption: (v) => {
      const text = sentence(spec, v);
      return text[0].toUpperCase() + text.slice(1);
    },
  };
}

/** First picture of a relation: its arrows are drawn one after another. */
export function pairsStory(
  spec: RelationSpec & {
    /** A pair that does not fit the rule. It comes at the end. */
    miss: Pair;
  },
): Story {
  const { members, pairs, miss, say } = spec;
  const name = (i: number) => members[i].name;
  const steps: Act[] = [
    ...pairs.map((goal): Act => ({ given: [], goal, ok: true })),
    { given: [], goal: miss, ok: false },
  ];
  const at = (v: number) =>
    v <= 0.02
      ? -1
      : Math.min(steps.length - 1, Math.max(0, Math.ceil(v - 1e-6) - 1));
  const drawn = (v: number) => Math.min(pairs.length, at(v) + 1);
  return {
    title: spec.title,
    seconds: steps.length * 2,
    control: {
      id: "pair",
      label: "Check each pair",
      min: 0,
      max: steps.length,
      step: 0.05,
      initial: 0,
      display: (v) =>
        at(v) < 0 ? "Start" : `(${steps[at(v)].goal.map(name).join(", ")})`,
    },
    readouts: (v) => [
      [
        "This pair",
        at(v) < 0 ? "none yet" : steps[at(v)].ok ? "is in R" : "is not in R",
      ],
      ["Arrows so far", `${drawn(v)} of ${pairs.length}`],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Pairs({ v }) {
      const k = at(v);
      return (
        <Drawing
          spec={spec}
          v={0}
          tour={{
            seen: pairs.slice(0, drawn(v)),
            now: steps[k],
            q: k < 0 ? 0 : (v - k) * 2,
          }}
        />
      );
    },
    caption: (v) => {
      if (at(v) < 0)
        return "Take one pair after another. If it fits the rule, draw an arrow.";
      const { goal, ok } = steps[at(v)];
      const [a, b] = goal.map(name);
      const fact = say?.(goal[0], goal[1], ok) ?? "";
      if (!ok) return `${fact}. So (${a}, ${b}) is not in R: no arrow.`;
      return a === b
        ? `${fact}. So (${a}, ${b}) is in R: draw a loop at ${a}.`
        : `${fact}. So (${a}, ${b}) is in R: draw an arrow from ${a} to ${b}.`;
    },
  };
}

/** Only one test: first on a relation that passes, then on one that fails. */
export function oneTest(
  test: 0 | 1 | 2,
  title: string,
  start: string,
  passes: RelationSpec,
  fails: RelationSpec,
): Story {
  const both = [passes, fails];
  const word = TESTS[test].toLowerCase();
  const names = both.map((spec) => spec.title);
  /** The relation that is shown, and its place inside the test. */
  const place = (v: number): [spec: RelationSpec, inner: number] => {
    if (v <= 0.02) return [passes, 0];
    const k = v <= 1 + 1e-6 ? 0 : 1;
    return [both[k], test + Math.max(0.021, v - k)];
  };
  return {
    title,
    seconds: 14,
    control: {
      id: "test",
      label: `Is it ${word}?`,
      min: 0,
      max: 2,
      step: 0.02,
      initial: 0,
      display: (v) =>
        v <= 0.02 ? "Start" : v <= 1 + 1e-6 ? "Rule 1" : "Rule 2",
    },
    readouts: (v) => [
      [names[0], v < 0.98 ? "not tested yet" : TESTS[test]],
      [names[1], v < 1.98 ? "not tested yet" : `Not ${word}`],
    ],
    phone: { view: [0, 0, 360, 330] },
    scene: function OneTest({ v }) {
      const [spec, inner] = place(v);
      return (
        <Drawing
          spec={spec}
          v={inner}
          badges={{ names, results: [true, false], now: v }}
        />
      );
    },
    caption: (v) => {
      if (v <= 0.02) return start;
      const [spec, inner] = place(v);
      const text = sentence(spec, inner);
      return text[0].toUpperCase() + text.slice(1);
    },
  };
}
