/**
 * Finds the best view and the best places of the cards for the pictures of
 * three dimensional geometry, and writes 2d-frames/layouts.ts.
 *
 * node --import tsx scripts/maths/place-cards.ts <name of a picture> ...
 * node --import tsx scripts/maths/place-cards.ts join
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type {
  PlainLayouts,
  PlainSpec,
} from "../../src/class 12/mathematics/shared/plain-frame";
import { texWidth } from "../../src/class 12/mathematics/shared/plain-text";
import {
  cardHeight,
  crossing,
  DEVICES,
  hit,
  labelsOf,
  leaderOf,
  meets,
  placeTags,
  project,
  tagBox,
  type Box,
  type Card,
  type Device,
  type Flat,
  type Piece,
  type PlainLayout,
  type Side,
  type TagSide,
} from "../../src/class 12/mathematics/shared/plain-math";
import {
  add,
  camera,
  type Vec,
} from "../../src/class 12/mathematics/shared/space";
import * as geometry from "../../src/class 12/mathematics/three-dimensional-geometry/2d-frames/specs";
import * as programming from "../../src/class 12/mathematics/linear-programming/2d-frames/specs";

const BOOK = "src/class 12/mathematics";
const isSpec = (value: unknown): value is PlainSpec =>
  typeof value === "object" && value !== null && "scene" in value;
const only = (all: object): Record<string, PlainSpec> =>
  Object.fromEntries(Object.entries(all).filter(([, value]) => isSpec(value)));
const FILES: [file: string, specs: Record<string, PlainSpec>][] = [
  [`${BOOK}/three-dimensional-geometry/2d-frames/layouts.ts`, only(geometry)],
  [`${BOOK}/linear-programming/2d-frames/layouts.ts`, only(programming)],
];
const specs = Object.assign({}, ...FILES.map(([, all]) => all)) as Record<
  string,
  PlainSpec
>;
const SIDES: TagSide[] = ["l", "r", "ld", "rd", "lu", "ru", "u", "d"];
const ZERO: Vec = [0, 0, 0];

function run(spec: PlainSpec, device: Device): [number, PlainLayout] {
  const { width: W, height: usual, font } = DEVICES[device];
  const { min, max } = spec.control;
  const count = spec.grab ? 14 : spec.grid ? 9 : 8;
  const moments = Array.from({ length: count + 1 }, (_, i) => {
    const f = i / count;
    const v = min + (max - min) * f;
    return { v, scene: spec.scene(v) };
  });
  const last = moments[moments.length - 1].scene;
  const named = last.lines.filter(({ name }) => name);
  /** Widest text of each card over the whole slider. */
  const sizes = named.map(({ id }) => {
    const all = moments.map(({ scene }) =>
      scene.lines.find((l) => l.id === id)!,
    );
    const math = Math.max(...all.map((l) => texWidth(l.tex ?? "")));
    const words = Math.max(
      ...all.map((l) =>
        Math.max((l.name ?? "").length * 0.56, (l.about ?? "").length * 0.42),
      ),
    );
    return {
      width: Math.min(
        W - 16,
        Math.ceil(Math.max(math * font * 1.12, words * font) + font * 1.6),
      ),
      height: Math.max(...all.map((l) => cardHeight(device, l.tex))),
    };
  });
  const views: { right: Vec; up: Vec; cost: number }[] = [];
  if (spec.grid) views.push({ right: [1, 0, 0], up: [0, 1, 0], cost: 0 });
  else if (spec.flat)
    for (let roll = -80; roll <= 180; roll += 10) {
      const [c, s] = [Math.cos, Math.sin].map((f) => f((roll * Math.PI) / 180));
      for (const flip of [1, -1])
        views.push({ right: [c, -s * flip, 0], up: [s, c * flip, 0], cost: 0 });
    }
  else
    for (let az = 0; az < 360; az += 7.5)
      for (let el = 10; el <= 48; el += 6) {
        const [a, e] = [(az * Math.PI) / 180, (el * Math.PI) / 180];
        const [right, up] = camera([
          Math.cos(e) * Math.cos(a),
          Math.cos(e) * Math.sin(a),
          Math.sin(e),
        ]);
        const common = az > 4 && az < 86;
        views.push({ right, up, cost: common ? 0 : spec.axes ? 160 : 60 });
      }
  const margins = spec.grid
    ? gridMargins(device)
    : device === "desktop"
      ? [
          [60, 28, 60, 28],
          [215, 28, 215, 28],
          [60, 112, 60, 28],
          [60, 28, 60, 112],
          [250, 28, 60, 28],
          [60, 28, 250, 28],
          [110, 100, 110, 100],
        ]
      : [
          [14, 76, 14, 76],
          [14, 80, 14, 146],
          [14, 146, 14, 80],
          [70, 76, 14, 76],
          [14, 76, 70, 76],
          [50, 146, 50, 146],
        ];

  const trials: { cost: number; layout: PlainLayout }[] = [];
  // A phone picture may be a little higher, if the cards need the room.
  const heights =
    device === "phone"
      ? spec.grid
        ? [usual, usual + 70, usual + 130]
        : [usual, usual + 80]
      : [usual];
  for (const view of views)
    for (const [H, [ml, mt, mr, mb]] of heights.flatMap((h) =>
      margins.map((m) => [h, m] as const),
    )) {
      const flat: PlainLayout = {
        width: W,
        height: H,
        right: view.right,
        up: view.up,
        origin: [0, 0],
        unit: 1,
        cards: {},
        tags: {},
      };
      const raw = project(flat);
      const all: Flat[] = moments.flatMap(({ scene }) => [
        ...scene.lines.flatMap(({ from, to }) => [raw(from), raw(to)]),
        ...(scene.points ?? []).map(({ at }) => raw(at)),
      ]);
      if (spec.grid)
        all.push(raw([0, 0, 0]), raw([spec.grid.wide, spec.grid.high, 0]));
      if (spec.axes)
        for (const i of [0, 1, 2]) {
          const end: Vec = [0, 0, 0];
          end[i] = spec.axes * 1.1;
          all.push(raw(end));
        }
      const xs = all.map(([x]) => x);
      const ys = all.map(([, y]) => y);
      const [x0, x1, y0, y1] = [
        Math.min(...xs),
        Math.max(...xs),
        Math.min(...ys),
        Math.max(...ys),
      ];
      const unit = Math.min(
        (W - ml - mr) / (x1 - x0),
        (H - mt - mb) / (y1 - y0),
      );
      const layout: PlainLayout = {
        ...flat,
        unit: Number(unit.toFixed(3)),
        origin: [
          Math.round((ml + W - mr) / 2 - ((x0 + x1) / 2) * unit),
          Math.round((mt + H - mb) / 2 - ((y0 + y1) / 2) * unit),
        ],
      };
      trials.push({
        cost: view.cost + clarity(spec, moments, layout) + (H - usual) * 0.35,
        layout,
      });
    }
  trials.sort((a, b) => a.cost - b.cost);
  let best: [number, PlainLayout] = [Infinity, trials[0].layout];
  for (const { cost, layout } of trials.slice(
    0,
    spec.grid ? 60 : device === "phone" ? 260 : 90,
  )) {
    if (cost >= best[0]) break;
    const done = cards(
      spec,
      moments,
      layout,
      device,
      named,
      sizes,
      best[0] - cost,
    );
    if (done && cost + done[0] < best[0]) best = [cost + done[0], done[1]];
  }
  return best;
}
/** An upright graph cannot turn, so it tries more places. */
function gridMargins(device: Device) {
  const list: number[][] = [];
  const [sides, ends] =
    device === "desktop"
      ? [
          [56, 108, 160, 220, 290],
          [24, 60, 105],
        ]
      : [
          [36, 60, 78, 92],
          [18, 78, 146],
        ];
  for (const ml of sides)
    for (const mr of device === "desktop" ? [24, 110, 200, 280] : [14, 40, 70])
      for (const mt of ends)
        for (const mb of ends) list.push([ml, mt, mr, Math.max(44, mb)]);
  return list;
}
type Moments = { v: number; scene: ReturnType<PlainSpec["scene"]> }[];

const far = (p: Flat, [a, b]: Piece) => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const t = Math.min(
    1,
    Math.max(
      0,
      ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1),
    ),
  );
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
};
const same = (p: Vec, q: Vec) =>
  Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-6;

/** How well the lines are apart from each other in this view. */
function clarity(spec: PlainSpec, moments: Moments, layout: PlainLayout) {
  const P = project(layout);
  let cost = 0;
  const axes: [Vec, Vec][] = spec.axes
    ? ([0, 1, 2] as const).map((i) => {
        const end: Vec = [0, 0, 0];
        end[i] = spec.axes!;
        return [ZERO, end];
      })
    : [];
  for (const { scene } of moments) {
    const main = scene.lines.filter(({ thin }) => !thin);
    const strokes = [
      ...main.map(({ from, to }) => ({ from, to, weight: 1 })),
      ...axes.map(([from, to]) => ({ from, to, weight: 0.4 })),
      ...scene.lines
        .filter(({ thin }) => thin)
        .map(({ from, to }) => ({ from, to, weight: 0.12 })),
    ];
    strokes.forEach((one, i) => {
      const a: Piece = [P(one.from), P(one.to)];
      const la = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]);
      if (i < main.length && la < 85) cost += (85 - la) * 0.8;
      strokes.slice(i + 1).forEach((two) => {
        const weight = Math.min(one.weight, two.weight);
        const b: Piece = [P(two.from), P(two.to)];
        const lb = Math.hypot(b[1][0] - b[0][0], b[1][1] - b[0][1]);
        if (la < 6 || lb < 6) return;
        const turn =
          (Math.asin(
            Math.min(
              1,
              Math.abs(
                (a[1][0] - a[0][0]) * (b[1][1] - b[0][1]) -
                  (a[1][1] - a[0][1]) * (b[1][0] - b[0][0]),
              ) /
                (la * lb),
            ),
          ) *
            180) /
          Math.PI;
        const joined =
          same(one.from, two.from) ||
          same(one.from, two.to) ||
          same(one.to, two.from) ||
          same(one.to, two.to);
        const way =
          (a[1][0] - a[0][0]) * (b[1][0] - b[0][0]) +
          (a[1][1] - a[0][1]) * (b[1][1] - b[0][1]);
        const start = same(one.from, two.from) || same(one.to, two.to) ? 1 : -1;
        if (joined) {
          if (way * start > 0 && turn < 20) cost += (20 - turn) * 9 * weight;
          return;
        }
        // Lines that really meet in space may cross in the picture.
        const near = Math.min(
          ...[0.03, 0.2, 0.4, 0.6, 0.8, 0.97].flatMap((t) => [
            far(
              [
                a[0][0] + (a[1][0] - a[0][0]) * t,
                a[0][1] + (a[1][1] - a[0][1]) * t,
              ],
              b,
            ),
            far(
              [
                b[0][0] + (b[1][0] - b[0][0]) * t,
                b[0][1] + (b[1][1] - b[0][1]) * t,
              ],
              a,
            ),
          ]),
        );
        if (crossing(a, b)) cost += (90 + Math.max(0, 25 - turn) * 6) * weight;
        else if (near < 16) cost += (16 - near) * 7 * weight;
      });
    });
    const dots = (scene.points ?? []).filter(({ bare }) => !bare);
    dots.forEach((one, i) =>
      dots.slice(i + 1).forEach((two) => {
        if (same(one.at, two.at)) return;
        const [p, q] = [P(one.at), P(two.at)];
        const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (d < 30) cost += (30 - d) * 2;
      }),
    );
    for (const { at, a, b } of scene.arcs ?? []) {
      const [o, p, q] = [P(at), P(add(at, a)), P(add(at, b))];
      const u: Flat = [p[0] - o[0], p[1] - o[1]];
      const w: Flat = [q[0] - o[0], q[1] - o[1]];
      const open =
        (Math.acos(
          Math.min(
            1,
            Math.max(
              -1,
              (u[0] * w[0] + u[1] * w[1]) /
                (Math.hypot(...u) * Math.hypot(...w) || 1),
            ),
          ),
        ) *
          180) /
        Math.PI;
      if (open < 32) cost += (32 - open) * 4;
    }
  }
  return cost - Math.min(layout.unit * spanOf(moments), 420) * 0.25;
}
function spanOf(moments: Moments) {
  return Math.max(
    ...moments.flatMap(({ scene }) =>
      scene.lines
        .filter(({ thin }) => !thin)
        .map(({ from, to }) =>
          Math.hypot(from[0] - to[0], from[1] - to[1], from[2] - to[2]),
        ),
    ),
  );
}

function cards(
  spec: PlainSpec,
  moments: Moments,
  start: PlainLayout,
  device: Device,
  named: { id: string }[],
  sizes: { width: number; height: number }[],
  limit: number,
): [number, PlainLayout] | null {
  const { width: W, font } = DEVICES[device];
  const H = start.height;
  const P = project(start);
  const piece = (from: Vec, to: Vec): Piece => [P(from), P(to)];
  const axes: Piece[] = spec.axes
    ? [0, 1, 2].map((i) => {
        const end: Vec = [0, 0, 0];
        end[i] = spec.axes! * 1.07;
        return piece(ZERO, end);
      })
    : spec.grid
      ? [
          piece(ZERO, [spec.grid.wide, 0, 0]),
          piece(ZERO, [0, spec.grid.high, 0]),
        ]
      : [];
  /** Numbers beside the axes. Nothing may cover them. */
  const numbers: Box[] = [];
  if (spec.grid) {
    const [ox, oy] = P(ZERO);
    const [ex] = P([spec.grid.wide, 0, 0]);
    const [, ey] = P([0, spec.grid.high, 0]);
    numbers.push(
      [ox - 8, oy + 3, ex + 8, oy + font * 1.7],
      [ox - font * 2.7, ey - 4, ox - 3, oy + 4],
      [ex, oy - font * 0.8, ex + font * 1.4, oy + font * 0.8],
      [ox - font * 0.7, ey - font * 1.6, ox + font * 0.7, ey],
    );
  }
  const frames = moments.map(({ scene }) => ({
    lines: scene.lines.map((line) => ({
      ...line,
      piece: piece(line.from, line.to),
    })),
    dots: (scene.points ?? [])
      .filter(({ bare }) => !bare)
      .map(({ at }) => P(at)),
    labels: labelsOf(scene),
  }));
  /* Labels of the points first. */
  const tags: Record<string, TagSide> = {};
  let cost = 0;
  const keys = [
    ...new Set(
      frames.flatMap(({ labels }) => labels.map((l) => l.key ?? l.name)),
    ),
  ];
  for (const key of keys) {
    let best: [number, TagSide] = [Infinity, "l"];
    const fixed = frames
      .flatMap(({ labels }) => labels)
      .find((l) => (l.key ?? l.name) === key)?.side;
    for (const side of fixed ? [fixed] : SIDES) {
      let sum = side.length === 1 ? 0 : 2;
      for (const { lines, dots, labels } of frames) {
        const label = labels.find((l) => (l.key ?? l.name) === key);
        if (!label) continue;
        const at = P(label.at);
        const box = tagBox(label, at, side, font);
        if (box[0] < 3 || box[2] > W - 3 || box[1] < 3 || box[3] > H - 3)
          sum += 60;
        for (const { piece: p, thin } of lines)
          if (meets(p, box, 2)) sum += thin ? 6 : 34;
        for (const p of axes) if (meets(p, box, 1)) sum += 9;
        if (!fixed) for (const b of numbers) if (hit(b, box)) sum += 14;
        for (const [x, y] of dots)
          if (
            hit([x - 8, y - 8, x + 8, y + 8], box) &&
            Math.hypot(x - at[0], y - at[1]) > 1
          )
            sum += 26;
        for (const other of labels) {
          const known = tags[other.key ?? other.name];
          if (other === label || !known) continue;
          if (hit(tagBox(other, P(other.at), known, font), box, 3))
            sum += known === side ? 5 : 30;
        }
      }
      if (sum < best[0]) best = [sum, side];
    }
    cost += best[0];
    tags[key] = best[1];
    if (cost >= limit) return null;
  }
  const layout: PlainLayout = { ...start, tags };
  const boxes = frames.map(({ labels }) => placeTags(labels, layout, font));
  /** Every place of a line that sweeps over the picture. */
  const { min, max } = spec.control;
  const sweeps = Array.from({ length: 61 }, (_, i) =>
    spec
      .scene(min + ((max - min) * i) / 60)
      .lines.filter((line) => line.sweeps)
      .map(({ from, to }) => piece(from, to)),
  ).flat();
  /* Then all free places of every card. */
  const sides: Side[] = ["down", "up", "right", "left"];
  const free = named.map(({ id }, n) => {
    const { width, height } = sizes[n];
    const longest = Math.max(
      ...frames.map(({ lines }) => {
        const [a, b] = lines.find((l) => l.id === id)!.piece;
        return Math.hypot(a[0] - b[0], a[1] - b[1]);
      }),
    );
    const found: {
      cost: number;
      card: Card;
      box: Box;
      ways: (Piece | null)[];
    }[] = [];
    const [sx, sy] = device === "phone" ? [8, 6] : [18, 12];
    const m = device === "phone" ? 6 : 14;
    const lefts = new Set<number>([W - m - width]);
    for (let x = m; x < W - m - width; x += sx) lefts.add(x);
    const tops = new Set<number>([H - m - height]);
    for (let y = m; y < H - m - height; y += sy) tops.add(y);
    for (const left of lefts)
      for (const top of tops) {
        const box: Box = [left, top, left + width, top + height];
        const blocked = frames.some(
          ({ lines, dots }, k) =>
            lines.some(({ piece: p, thin }) => meets(p, box, thin ? 3 : 9)) ||
            dots.some(([x, y]) => hit([x - 10, y - 10, x + 10, y + 10], box)) ||
            boxes[k].some((b) => hit(b, box, 5)),
        );
        if (blocked || axes.some((p) => meets(p, box, spec.grid ? 4 : 12)))
          continue;
        if (numbers.some((b) => hit(b, box, 3))) continue;
        if (sweeps.some((p) => meets(p, box, 12))) continue;
        for (const side of sides) {
          const flat = side === "left" || side === "right";
          const places = flat
            ? [0.35, 0.5, 0.65].map((f) => Math.round(top + height * f))
            : [0.12, 0.3, 0.5, 0.7, 0.88].map((f) =>
                Math.round(left + width * f),
              );
          for (const place of places) {
            const card: Card = {
              left: Math.round(left),
              top: Math.round(top),
              width,
              side,
              place,
            };
            // On a phone there is more room for vertical arrows.
            let sum = flat && device === "phone" ? 60 : 0;
            const ways: (Piece | null)[] = [];
            let ok = true;
            for (let k = 0; k < frames.length && ok; k++) {
              const { lines, dots } = frames[k];
              const own = lines.find((l) => l.id === id)!;
              const way = leaderOf(card, height, own.piece);
              ways.push(way);
              if (!way) {
                const [a, b] = own.piece;
                // A line that still grows may have no arrow at first.
                const now = Math.hypot(a[0] - b[0], a[1] - b[1]);
                if (now > Math.max(longest * 0.55, 48)) ok = false;
                else sum += k === frames.length - 1 ? 70 : 14;
                continue;
              }
              const long = Math.hypot(
                way[1][0] - way[0][0],
                way[1][1] - way[0][1],
              );
              sum +=
                (Math.max(0, 34 - long) * 1.5 + Math.max(0, long - 34) * 0.12) /
                2;
              for (const line of lines) {
                if (line.id === id) continue;
                if (crossing(way, line.piece)) {
                  if (!line.thin && !line.sweeps) ok = false;
                  else sum += line.sweeps ? 3 : 7;
                }
                const d = far(way[1], line.piece);
                if (d < 13) sum += (13 - d) * (line.thin ? 0.4 : 2.4);
              }
              for (const p of axes) {
                if (crossing(way, p)) sum += spec.grid ? 45 : 16;
                const d = far(way[1], p);
                const room = spec.grid ? 26 : 10;
                if (d < room) sum += (room - d) * 1.4;
              }
              if (boxes[k].some((b) => meets(way, b, 3))) ok = false;
              if (spec.grid && boxes[k].some((b) => meets(way, b, 9)))
                sum += 12;
              if (numbers.some((b) => meets(way, b, 1))) sum += 12;
              for (const [x, y] of dots)
                if (Math.hypot(way[1][0] - x, way[1][1] - y) < 20) sum += 5;
                else if (spec.grid && far([x, y], way) < 26) sum += 8;
              if (far([W / 2, H / 2], way) < 0) sum += 0;
            }
            if (!ok) continue;
            // Cards near the edge look calm.
            const edge = Math.min(
              left - m,
              W - m - left - width,
              top - m,
              H - m - top - height,
            );
            found.push({ cost: sum + edge * 0.1, card, box, ways });
          }
        }
      }
    found.sort((a, b) => a.cost - b.cost);
    // Different places, not forty times nearly the same one.
    const kept: typeof found = [];
    for (const one of found) {
      if (kept.length >= (spec.grid ? 30 : 70)) break;
      if (
        kept.filter(
          (k) =>
            Math.abs(k.card.left - one.card.left) < 30 &&
            Math.abs(k.card.top - one.card.top) < 24,
        ).length < 2
      )
        kept.push(one);
    }
    return kept;
  });
  if (free.some((list) => !list.length)) return null;
  let bestSum = limit - cost;
  let bestSet: (typeof free)[number] | null = null;
  const pick = (n: number, sum: number, set: (typeof free)[number]) => {
    if (sum >= bestSum) return;
    if (n === free.length) {
      bestSum = sum;
      bestSet = set;
      return;
    }
    for (const one of free[n]) {
      if (sum + one.cost >= bestSum) break;
      let extra = 0;
      const clash = set.some((other) => {
        if (hit(one.box, other.box, 9)) return true;
        if (
          one.ways.some(
            (way, k) =>
              (way && meets(way, other.box, 5)) ||
              (other.ways[k] && meets(other.ways[k]!, one.box, 5)) ||
              (way && other.ways[k] && crossing(way, other.ways[k]!)),
          )
        )
          return true;
        // Cards on one height or on one edge look tidy.
        const tidy =
          Math.abs(one.box[1] - other.box[1]) < 2 ||
          Math.abs(one.box[0] - other.box[0]) < 2 ||
          Math.abs(one.box[2] - other.box[2]) < 2;
        if (!tidy) extra += 3;
        return false;
      });
      if (!clash) pick(n + 1, sum + one.cost + extra, [...set, one]);
    }
  };
  pick(0, 0, []);
  if (!bestSet) return null;
  const chosen = bestSet as (typeof free)[number];
  layout.cards = Object.fromEntries(
    chosen.map(({ card }, i) => [named[i].id, card]),
  );
  /* Small axes go into a free corner. */
  if (!spec.axes && !spec.flat && !spec.grid) {
    const r = device === "phone" ? 34 : 52;
    const spots: Flat[] = [];
    for (let y = H - r; y >= r; y -= 20)
      for (let x = r; x <= W - r; x += 20) spots.push([x, y]);
    const good = spots
      .filter(([x, y]) => {
        const box: Box = [x - r, y - r, x + r, y + r];
        return (
          chosen.every(
            ({ box: b, ways }) =>
              !hit(b, box, 4) && ways.every((w) => !w || !meets(w, box, 3)),
          ) &&
          frames.every(
            ({ lines }, k) =>
              lines.every(({ piece: p }) => !meets(p, box, 5)) &&
              boxes[k].every((b) => !hit(b, box, 4)),
          )
        );
      })
      .sort(
        ([a, b], [c, d]) =>
          Math.min(a, W - a) +
          (H - b) * 0.7 -
          (Math.min(c, W - c) + (H - d) * 0.7),
      );
    if (good.length) layout.corner = good[0];
    else bestSum += 25;
  }
  return [bestSum + cost, layout];
}

/* Each picture is one job: "name" writes a part, "join" puts all parts together. */
const PARTS = "node_modules/.cache/maths-layouts";
mkdirSync(PARTS, { recursive: true });
const approved: Record<string, Partial<PlainLayouts>> = JSON.parse(
  readFileSync("scripts/maths/approved.json", "utf8"),
);
const short = (value: unknown): unknown =>
  typeof value === "number"
    ? Number(value.toFixed(4))
    : Array.isArray(value)
      ? value.map(short)
      : value && typeof value === "object"
        ? Object.fromEntries(
            Object.entries(value).map(([k, v]) => [k, short(v)]),
          )
        : value;
const [command] = process.argv.slice(2);
if (command === "names") console.log(Object.keys(specs).join(" "));
const joined = (name: string) => {
  const { desktop, phone } = {
    ...JSON.parse(readFileSync(`${PARTS}/${name}.json`, "utf8")),
    // The author has chosen these layouts. They stay as they are.
    ...approved[name],
  } as PlainLayouts;
  return short({ desktop, phone: trim(name, phone) });
};
/** Takes away empty room above and below a phone picture. */
function trim(name: string, layout: PlainLayout): PlainLayout {
  if (approved[name]?.phone) return layout;
  const spec = specs[name];
  const { font } = DEVICES.phone;
  const P = project(layout);
  const { min, max } = spec.control;
  const ys: number[] = [];
  for (let i = 0; i <= 40; i++) {
    const scene = spec.scene(min + ((max - min) * i) / 40);
    for (const { from, to } of scene.lines) ys.push(P(from)[1], P(to)[1]);
    for (const { points } of scene.faces ?? [])
      ys.push(...points.map((p) => P(p)[1]));
    for (const box of placeTags(labelsOf(scene), layout, font))
      ys.push(box[1], box[3]);
    for (const { id, tex } of scene.lines) {
      const card = layout.cards[id];
      if (card) ys.push(card.top, card.top + cardHeight("phone", tex));
    }
  }
  if (spec.axes)
    for (const i of [0, 1, 2]) {
      const end: Vec = [0, 0, 0];
      end[i] = spec.axes * 1.1;
      ys.push(P(end)[1] - font, P(end)[1] + font);
    }
  if (spec.grid)
    ys.push(P(ZERO)[1] + font * 1.8, P([0, spec.grid.high, 0])[1] - font);
  if (layout.corner) ys.push(layout.corner[1] - 34, layout.corner[1] + 34);
  const [low, high] = [Math.min(...ys) - 8, Math.max(...ys) + 8];
  // Never shorter than a square.
  const height = Math.round(Math.max(330, high - low));
  const up = low - (height - (high - low)) / 2;
  return {
    ...layout,
    height,
    origin: [layout.origin[0], layout.origin[1] - up],
    corner: layout.corner && [layout.corner[0], layout.corner[1] - up],
    cards: Object.fromEntries(
      Object.entries(layout.cards).map(([id, card]) => [
        id,
        {
          ...card,
          top: card.top - up,
          place:
            card.side === "left" || card.side === "right"
              ? card.place - up
              : card.place,
        },
      ]),
    ),
  };
}
if (command === "join") {
  for (const [file, some] of FILES) {
    const all = Object.fromEntries(
      Object.keys(some).map((name) => [name, joined(name)]),
    );
    writeFileSync(
      file,
      `/* Made by scripts/maths/place-cards.ts. Do not edit by hand. */
import type { PlainLayouts } from "../../shared/plain-frame";

export const layouts = ${JSON.stringify(all)} satisfies Record<string, PlainLayouts>;
`,
    );
  }
} else if (command !== "names")
  for (const name of process.argv.slice(2)) {
    if (approved[name]?.desktop && approved[name].phone) {
      writeFileSync(`${PARTS}/${name}.json`, JSON.stringify(approved[name]));
      continue;
    }
    const spec = (specs as Record<string, PlainSpec>)[name];
    const made = (["desktop", "phone"] as const).map((device) =>
      run(spec, device),
    );
    writeFileSync(
      `${PARTS}/${name}.json`,
      JSON.stringify(short({ desktop: made[0][1], phone: made[1][1] })),
    );
    console.log(name, made.map(([cost]) => cost.toFixed(0)).join(" "));
  }
