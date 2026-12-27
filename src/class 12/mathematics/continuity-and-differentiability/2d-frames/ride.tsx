"use client";

import React from "react";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import { BAD, GOOD, LINK, Mark, type Spot } from "../../shared/people";
import { Air, Hill, Rider, Sign } from "../../shared/scenery";
import { along } from "../../shared/tex-function";

/* Continuity as a ride: the graph is a road over the hills. A gap, a cliff or
   a missing stone stops the bicycle. */

export interface Piece {
  /** Formula of the road, for example "2x+3". */
  f: string;
  from: number;
  to: number;
  /** More points for a road with many small waves. */
  dense?: boolean;
}
export interface Joint {
  x: number;
  /** How the place is written: "π/2". */
  name?: string;
  /** Limits from both sides and the value. "–" if there is none. */
  left: string;
  right: string;
  value: string;
  /** Height of the value, if it is not on the road. */
  dot?: number;
  ok: boolean;
  /** The place does not belong to the function. */
  outside?: boolean;
}
export interface RideSpec {
  title: string;
  pieces: Piece[];
  joints: Joint[];
  x: [number, number];
  y: [number, number];
  /** Place where the ride begins. */
  first?: number;
  /** Sentence at the end of the road. */
  end: string;
  /** Numbers on the x-axis that are always shown. */
  marks?: [number, string][];
  letter?: string;
}
const STEPS = 90;
type Box = [left: number, top: number, wide: number, high: number];
/** Points of a piece. Parts far outside of the picture are cut off. */
function trace(
  f: (x: number) => number,
  [from, to]: [number, number],
  put: (x: number, y: number) => Spot,
  [low, high]: [number, number],
  count = STEPS,
): Spot[] {
  const list: Spot[] = [];
  const reach = (high - low) * 0.4;
  for (let i = 0; i <= count; i++) {
    const x = from + ((to - from) * i) / count;
    const y = f(x);
    if (!Number.isFinite(y)) continue;
    list.push(put(x, Math.min(high + reach, Math.max(low - reach, y))));
  }
  return list;
}
const near = (a: number, b: number, by: number) => Math.abs(a - b) < by;

export function ride(spec: RideSpec): Story {
  const { title, pieces, joints, x: X, y: Y, end } = spec;
  const wide = X[1] - X[0];
  const by = wide / 200;
  const roads = pieces.map((piece) => ({ ...piece, at: along(piece.f) }));
  const height = (x: number) => {
    const piece = roads.find((p) => x >= p.from - 1e-9 && x <= p.to + 1e-9);
    return piece ? piece.at(x) : NaN;
  };
  /** The joint that the rider sees now. */
  const now = (x: number) =>
    joints.reduce<Joint | undefined>(
      (best, one) =>
        !best || Math.abs(one.x - x) < Math.abs(best.x - x) ? one : best,
      undefined,
    );
  const nameOf = (one: Joint) => one.name ?? num(one.x);
  return {
    title,
    control: {
      id: "x",
      label: "Ride along the road",
      min: X[0],
      max: X[1],
      step: wide / 200,
      initial: spec.first ?? X[0] + wide * 0.12,
      display: (x) => `x = ${num(x, 2)}`,
    },
    readouts: (x) => {
      const one = now(x);
      if (!one) return [["Height f(x)", num(height(x), 2)]];
      const place = nameOf(one);
      return [
        [`From the left of ${place}`, one.left],
        [`From the right of ${place}`, x > one.x + by ? one.right : "?"],
        [`Value f(${place})`, x >= one.x - by ? one.value : "?"],
      ];
    },
    phone: { view: [0, 0, 360, 380] },
    scene: function Ride({ v }) {
      const { phone } = useLook();
      const [W, H] = phone ? [360, 380] : [640, 380];
      const box: Box = [0, 26, W, H - 52];
      const put = (x: number, y: number): Spot => [
        box[0] + ((x - X[0]) / wide) * box[2],
        box[1] + box[3] - ((y - Y[0]) / (Y[1] - Y[0])) * box[3],
      ];
      const font = phone ? 12 : 14;
      const size = phone ? 0.78 : 0.95;
      const lines = roads.map((p) =>
        trace(
          p.at,
          [Math.max(p.from, X[0]), Math.min(p.to, X[1])],
          put,
          Y,
          p.dense ? 700 : STEPS,
        ),
      );
      const axis = put(0, 0)[1];
      const inside = axis > 30 && axis < H - 22;
      const base = inside ? axis : H - 22;
      const h = height(v);
      const there = Number.isFinite(h) && h > Y[0] - 1 && h < Y[1] + 1;
      const blocked = joints.find(
        (one) => !one.ok && !one.outside && near(v, one.x, wide / 60),
      );
      const s = wide / 400;
      const [a, b] = [height(v - s), height(v + s)];
      const [p, q] = [put(v - s, a), put(v + s, b)];
      const slope =
        Number.isFinite(a) &&
        Number.isFinite(b) &&
        !joints.some((one) => near(v, one.x, 2 * s) && !one.ok)
          ? (Math.atan2(p[1] - q[1], q[0] - p[0]) * 180) / Math.PI
          : 0;
      /** Lowest height of the road below a card beside a place. */
      const under = (x: number, side: 1 | -1) =>
        Math.max(
          ...[0.001, 0.5, 1].map((part) => {
            const y = height(x + (side * part * wide * (phone ? 86 : 96)) / W);
            return Number.isFinite(y) ? put(0, y)[1] : 0;
          }),
        );
      const active = now(v);
      const marks: [number, string][] = [
        ...joints.map((one): [number, string] => [one.x, nameOf(one)]),
        ...(spec.marks ?? []),
      ];
      return (
        <>
          <Air W={W} H={H} />
          <Hill lines={lines} floor={H} />
          <path
            d={`M0 ${px(base)}H${W}`}
            stroke="#0F172A"
            strokeWidth="1.4"
            opacity="0.55"
          />
          {marks.map(([x, name]) => (
            <g key={name}>
              <path
                d={`M${px(put(x, 0)[0])} ${px(base - 5)}v10`}
                stroke="#0F172A"
                strokeWidth="1.8"
              />
              <Sign at={[put(x, 0)[0], H - 13]} size={font - 1} back="#0F172A">
                {name}
              </Sign>
            </g>
          ))}
          {joints.map((one) => {
            const x = put(one.x, 0)[0];
            const [l, r] = [height(one.x - 1e-6), height(one.x + 1e-6)];
            const own = Number(one.dot ?? (one.outside ? NaN : height(one.x)));
            const seen = v > one.x - wide * 0.16;
            const done = v > one.x + by;
            const [ly, ry] = [put(0, l)[1], put(0, r)[1]];
            const flat = Math.abs(ly - ry) < 3;
            const inY = (y: number) => y > 0 && y < H;
            const far = !flat && inY(ly) && inY(ry) && Math.abs(ly - ry) > 22;
            const low = (side: 1 | -1) =>
              Math.min(H - 42, under(one.x, side) + (phone ? 20 : 23));
            return (
              <g key={one.x}>
                <path
                  d={`M${px(x)} 34V${H - 24}`}
                  stroke={one.ok ? GOOD : BAD}
                  strokeWidth="1.8"
                  strokeDasharray="5 6"
                  opacity="0.75"
                />
                {seen && done && far && !one.ok && (
                  <g stroke={BAD} fill={BAD}>
                    <path d={`M${px(x)} ${px(ly)}V${px(ry)}`} strokeWidth="4" />
                    <path
                      d={`M${px(x)} ${px(ry)}l-5 ${ry > ly ? -9 : 9}h10Z`}
                      strokeWidth="1"
                    />
                  </g>
                )}
                {[l, r].map((y, side) => {
                  if (!Number.isFinite(y) || !inY(put(0, y)[1])) return null;
                  const filled = !one.outside && near(y, own, 1e-4);
                  if (flat && side) return null;
                  return (
                    <circle
                      key={side}
                      cx={px(x)}
                      cy={px(put(0, y)[1])}
                      r={phone ? 6 : 7}
                      fill={filled ? (one.ok ? GOOD : "#0F172A") : "#fff"}
                      stroke={one.ok ? GOOD : "#0F172A"}
                      strokeWidth="2.6"
                    />
                  );
                })}
                {!one.outside &&
                  Number.isFinite(own) &&
                  !near(own, l, 1e-4) &&
                  !near(own, r, 1e-4) && (
                    <circle
                      cx={px(x)}
                      cy={px(put(0, own)[1])}
                      r={phone ? 6 : 7}
                      fill="#0F172A"
                      stroke="#fff"
                      strokeWidth="2"
                    />
                  )}
                {seen && one === active && Number.isFinite(l) && inY(ly) && (
                  <Sign
                    at={[x - 14, low(-1)]}
                    size={font}
                    anchor="end"
                    back="#1D4ED8"
                  >
                    {`left ${one.left}`}
                  </Sign>
                )}
                {done && one === active && Number.isFinite(r) && inY(ry) && (
                  <Sign
                    at={[x + 14, low(1)]}
                    size={font}
                    anchor="start"
                    back="#7C3AED"
                  >
                    {`right ${one.right}`}
                  </Sign>
                )}
                {done && !one.outside && (
                  <Mark at={[x, 22]} ok={one.ok} size={phone ? 0.85 : 1} />
                )}
                {one.outside && (
                  <Sign at={[x, 20]} size={phone ? 11 : 12.5} back="#475569">
                    {phone ? "missing" : "not in the domain"}
                  </Sign>
                )}
              </g>
            );
          })}
          {there && (
            <Rider
              at={[put(v, 0)[0], put(v, h)[1] - 3]}
              turn={Math.max(-62, Math.min(62, slope))}
              size={size}
              roll={((v - X[0]) / wide) * 2400}
              sad={Boolean(blocked)}
            />
          )}
        </>
      );
    },
    caption: (x) => {
      if (x > X[1] - wide * 0.02 || !joints.length) return end;
      const one = now(x)!;
      const place = nameOf(one);
      if (x < one.x - by)
        return `Ride to ${place} from the left. Which height comes nearer and nearer?`;
      if (one.outside)
        return `${place} does not belong to the domain. So there is nothing to check at this place.`;
      if (x <= one.x + by) return `At x = ${place} the height is ${one.value}.`;
      return one.ok
        ? `Left ${one.left}, right ${one.right}, value ${one.value}: all equal. The road has no gap at ${place}.`
        : `Left ${one.left}, right ${one.right}, value ${one.value}: not all equal. The road is broken at ${place}.`;
    },
  };
}

interface BridgeSpec {
  title: string;
  letter: string;
  pieces: Piece[];
  /** Fixed values of other letters. */
  x: [number, number];
  y: [number, number];
  k: [min: number, max: number, first: number, step?: number];
  /** Places where the road must fit together. */
  joints: { x: number; name?: string }[];
  /** The value of the letter that closes the road, and how it is written. */
  found: [value: number, name: string] | null;
  end: string;
  /** Another letter that follows the first one. */
  second?: [letter: string, value: (k: number) => number];
  /** Height of a single stone that must fit into the hole. */
  dot?: number;
  /** Why no value closes the road. */
  never?: string;
}
/** The student changes a letter until the bridge closes. */
export function bridge(spec: BridgeSpec): Story {
  const { letter, x: X, y: Y, found, joints } = spec;
  const wide = X[1] - X[0];
  const gapOf = (k: number, at: number) => {
    const rest = letters(k);
    const of = (x: number) => {
      const piece = spec.pieces.find((p) => x > p.from && x < p.to)!;
      return along(piece.f, "x", rest)(x);
    };
    const [l, r] = [of(at - 1e-6), of(at + 1e-6)];
    return { l, r, gap: Math.abs(l - (spec.dot ?? r)) };
  };
  const letters = (k: number) => ({
    [letter]: k,
    ...(spec.second ? { [spec.second[0]]: spec.second[1](k) } : {}),
  });
  const fits = (k: number) =>
    found !== null && Math.abs(k - found[0]) < (spec.k[1] - spec.k[0]) / 90;
  return {
    title: spec.title,
    control: {
      id: "k",
      label: `Change ${letter} until the road is closed`,
      min: spec.k[0],
      max: spec.k[1],
      step: spec.k[3] ?? 0.05,
      initial: spec.k[2],
      display: (k) =>
        `${letter} = ${fits(k) ? found![1] : num(k, 2)}${spec.second ? `, ${spec.second[0]} = ${num(spec.second[1](k), 2)}` : ""}`,
    },
    readouts: (k) => {
      const value = fits(k) ? found![0] : k;
      return joints
        .map(({ x, name = num(x) }): [string, string] => {
          const { l, r } = gapOf(value, x);
          return [
            `At x = ${name}: ${spec.dot === undefined ? "left, right" : "limit, value"}`,
            `${num(l)} and ${num(spec.dot ?? r)}`,
          ];
        })
        .concat([["Closed?", fits(k) ? "Yes" : "No, there is a gap"]]);
    },
    phone: { view: [0, 0, 360, 380] },
    scene: function Bridge({ v }) {
      const { phone } = useLook();
      const [W, H] = phone ? [360, 380] : [640, 380];
      const ok = fits(v);
      const k = ok ? found![0] : v;
      const rest = letters(k);
      const [top, high] = [44, H - 70];
      const put = (x: number, y: number): Spot => [
        ((x - X[0]) / wide) * W,
        top + high - ((y - Y[0]) / (Y[1] - Y[0])) * high,
      ];
      const lines = spec.pieces.map((p) =>
        trace(
          along(p.f, "x", rest),
          [Math.max(p.from, X[0]) + 1e-7, Math.min(p.to, X[1]) - 1e-7],
          put,
          Y,
        ),
      );
      const font = phone ? 12.5 : 14.5;
      const axis = put(0, 0)[1];
      const base = axis > 40 && axis < H - 22 ? axis : H - 22;
      const first = joints[0];
      const { l } = gapOf(k, first.x);
      const stand = ok ? first.x : first.x - wide * (phone ? 0.2 : 0.16);
      const y = ok ? l : along(spec.pieces[0].f, "x", rest)(stand);
      return (
        <>
          <Air W={W} H={H} />
          <Hill lines={lines} floor={H} />
          <path
            d={`M0 ${px(base)}H${W}`}
            stroke="#0F172A"
            strokeWidth="1.4"
            opacity="0.5"
          />
          {joints.map(({ x, name = num(x) }) => {
            const { l: a, r: b, gap } = gapOf(k, x);
            const [sx, ay] = put(x, a);
            const by_ = put(x, spec.dot ?? b)[1];
            const closed = gap < (Y[1] - Y[0]) / 200;
            const under = (side: 1 | -1) =>
              Math.max(
                ...[0.001, 0.5, 1].map((part) => {
                  const at = x + (side * part * wide * 92) / W;
                  const piece = spec.pieces.find(
                    (p) => at > p.from && at < p.to,
                  );
                  return piece ? put(0, along(piece.f, "x", rest)(at))[1] : 0;
                }),
              );
            const [la, lb] = [under(-1), Math.max(under(1), by_)].map((s) =>
              Math.min(H - 42, Math.max(60, s + 24)),
            );
            return (
              <g key={x}>
                <path
                  d={`M${px(sx)} 40V${H - 24}`}
                  stroke={closed ? GOOD : BAD}
                  strokeWidth="1.8"
                  strokeDasharray="5 6"
                  opacity="0.75"
                />
                {!closed && (
                  <path
                    d={`M${px(sx)} ${px(ay)}V${px(by_)}`}
                    stroke={BAD}
                    strokeWidth="4"
                  />
                )}
                <circle
                  cx={px(sx)}
                  cy={px(ay)}
                  r="7"
                  fill={closed ? GOOD : "#0F172A"}
                  stroke="#fff"
                  strokeWidth="2"
                />
                {!closed && (
                  <circle
                    cx={px(sx)}
                    cy={px(by_)}
                    r="7"
                    fill={spec.dot === undefined ? "#fff" : BAD}
                    stroke="#0F172A"
                    strokeWidth="2.6"
                  />
                )}
                <Sign
                  at={[sx - 14, la]}
                  size={font}
                  anchor="end"
                  back="#1D4ED8"
                >{`left ${num(a)}`}</Sign>
                <Sign
                  at={[sx + 14, lb]}
                  size={font}
                  anchor="start"
                  back="#7C3AED"
                >
                  {spec.dot === undefined
                    ? `right ${num(b)}`
                    : `value ${num(spec.dot)}`}
                </Sign>
                <Sign at={[sx, H - 13]} size={font - 1} back="#0F172A">
                  {name}
                </Sign>
              </g>
            );
          })}
          <Rider
            at={[put(stand, 0)[0], put(0, y)[1] - 3]}
            size={phone ? 0.78 : 0.95}
            sad={!ok}
          />
          <Pill
            at={[W / 2, 22]}
            text={
              ok
                ? `${letter} = ${found![1]}${spec.second ? `, ${spec.second[0]} = ${num(spec.second[1](k))}` : ""}: the road is closed ✓`
                : `${letter} = ${num(v)}${spec.second ? `, ${spec.second[0]} = ${num(spec.second[1](v))}` : ""}`
            }
            color={ok ? GOOD : LINK}
            fill={ok ? GOOD : "#fff"}
            size={phone ? 13 : 16}
          />
        </>
      );
    },
    caption: (k) =>
      fits(k)
        ? spec.end
        : (spec.never ??
          (spec.dot === undefined
            ? "Both road ends must have the same height. Then the bicycle can ride on."
            : "The red stone has the height of the value. The road must reach the same height.")),
  };
}
