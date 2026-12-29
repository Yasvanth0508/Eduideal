"use client";

import React, { useId, type ReactNode } from "react";
import { angleText, around, bow, exact, piName, rad } from "../../shared/angle";
import { useLook } from "../../shared/device";
import { num, px, type Story } from "../../shared/frames";
import { Panel, Words } from "../../shared/graph";
import {
  BAD,
  GOOD,
  Kid,
  Lawn,
  LINK,
  Mark,
  SECOND,
  type Spot,
} from "../../shared/people";

/* A giant wheel shows sine and cosine: height and side way of a cabin.
   A torch in front of a wall shows tangent and secant, and a torch below a
   ceiling shows cotangent and cosecant. One unit is the radius of the wheel,
   or the way to the wall. */

type Fn = "sin" | "cos" | "tan" | "cot" | "sec" | "cosec";
const VALUE: Record<Fn, (deg: number) => number> = {
  sin: (d) => Math.sin(rad(d)),
  cos: (d) => Math.cos(rad(d)),
  tan: (d) => Math.tan(rad(d)),
  cot: (d) => 1 / Math.tan(rad(d)),
  sec: (d) => 1 / Math.cos(rad(d)),
  cosec: (d) => 1 / Math.sin(rad(d)),
};
/** Principal branch in degrees, and whether its ends belong to it. */
export const BRANCH: Record<Fn, [low: number, high: number, closed: boolean]> =
  {
    sin: [-90, 90, true],
    cosec: [-90, 90, true],
    tan: [-90, 90, false],
    cos: [0, 180, true],
    sec: [0, 180, true],
    cot: [0, 180, false],
  };
const WORD: Record<Fn, string> = {
  sin: "height",
  cos: "side way",
  tan: "height on the wall",
  cot: "place on the ceiling",
  sec: "length of the beam",
  cosec: "length of the beam",
};
export interface SearchSpec {
  title: string;
  fn: Fn;
  /** The value that we look for. */
  target?: number;
  /** The angle that is right. */
  answer?: number;
  /** A known angle outside the allowed part, with the same value. */
  given?: { deg: number; name: string };
  range: [number, number];
  start: number;
  /** Own sentence. */
  say?: (deg: number) => string;
}
const allowed = (fn: Fn, deg: number) => {
  const [low, high, closed] = BRANCH[fn];
  if (fn === "cosec" && Math.abs(deg) < 1e-6) return false;
  if (fn === "sec" && Math.abs(deg - 90) < 1e-6) return false;
  return closed ? deg >= low && deg <= high : deg > low && deg < high;
};
const short = (v: number) =>
  Math.abs(v) > 50 ? "no value" : exact(Math.abs(v) < 1e-9 ? 0 : v);

/** Pointing label: a pill with text. */
export function Pill({
  at: [x, y],
  text,
  color,
  size,
  anchor = "middle",
  fill = "#fff",
}: {
  at: Spot;
  text: string;
  color: string;
  size: number;
  anchor?: "start" | "middle" | "end";
  fill?: string;
}) {
  const wide = text.length * size * 0.56 + size * 1.1;
  const left =
    anchor === "start" ? x : anchor === "end" ? x - wide : x - wide / 2;
  return (
    <g>
      <rect
        x={px(left)}
        y={px(y - size * 0.9)}
        width={px(wide)}
        height={px(size * 1.8)}
        rx={px(size * 0.6)}
        fill={fill}
        stroke={color}
        strokeWidth="1.8"
      />
      <text
        x={px(left + wide / 2)}
        y={px(y + size * 0.36)}
        textAnchor="middle"
        fontSize={px(size)}
        fontWeight="700"
        fill={fill === "#fff" ? color : "#fff"}
      >
        {text}
      </text>
    </g>
  );
}
/** Coloured slice of an angle with its name. */
export function Slice({
  at,
  r,
  from = 0,
  to,
  color,
  name,
  size,
  out = 17,
}: {
  at: Spot;
  r: number;
  from?: number;
  to: number;
  color: string;
  name?: string;
  size: number;
  out?: number;
}) {
  if (Math.abs(to - from) < 0.5) return null;
  const [tx, ty] = around(at, r + out, (from + to) / 2);
  return (
    <g>
      <path
        d={`${bow(at, r, from, to)}L${px(at[0])} ${px(at[1])}Z`}
        fill={color}
        fillOpacity="0.2"
      />
      <path
        d={bow(at, r, from, to)}
        fill="none"
        stroke={color}
        strokeWidth="3.4"
      />
      {name && (
        <Words x={tx} y={ty + size * 0.36} size={size} color={color}>
          {name}
        </Words>
      )}
    </g>
  );
}

function Wheel({ spec, v }: { spec: SearchSpec; v: number }) {
  const { phone } = useLook();
  const id = useId().replaceAll(":", "");
  const { fn, target, given } = spec;
  const up = fn === "sin";
  const [W, H] = phone ? [360, 400] : [640, 380];
  const [hub, r]: [Spot, number] = up
    ? phone
      ? [[142, 196], 108]
      : [[214, 184], 124]
    : phone
      ? [[180, 194], 108]
      : [[214, 184], 118];
  const [cx, cy] = hub;
  const font = phone ? 12.5 : 14.5;
  const value = VALUE[fn](v);
  const ok = allowed(fn, v);
  const hit = target !== undefined && Math.abs(value - target) < 0.012;
  const tone = hit && ok ? GOOD : ok ? LINK : "#64748B";
  const seat = around(hub, r, v);
  const ground = cy + r + (up ? 30 : 26);
  const [low, high] = BRANCH[fn];
  const ruler = up ? cx + r + (phone ? 34 : 46) : cy + r + 44;
  const X = (n: number) => cx + n * r;
  const Y = (n: number) => cy - n * r;
  const ticks = [-1, -0.5, 0, 0.5, 1];
  const goal = target ?? 0;
  return (
    <>
      <Lawn id={id} wide={W} high={H} ground={ground} trees={!phone} />
      {/* Stand and wheel */}
      <path
        d={`M${cx - 34} ${ground + 8}L${cx} ${cy}L${cx + 34} ${ground + 8}`}
        fill="none"
        stroke="#64748B"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#fff"
        fillOpacity="0.42"
        stroke="#94A3B8"
        strokeWidth="5"
      />
      {Array.from({ length: 8 }, (_, i) => {
        const [a, b] = around(hub, r, v + i * 45);
        return (
          <g key={i}>
            <path
              d={`M${cx} ${cy}L${px(a)} ${px(b)}`}
              stroke="#94A3B8"
              strokeWidth="1.6"
              opacity="0.7"
            />
            {i > 0 && (
              <rect
                x={px(a - 7)}
                y={px(b - 3)}
                width="14"
                height="12"
                rx="4"
                fill={["#FCA5A5", "#FDE68A", "#A7F3D0", "#BFDBFE"][i % 4]}
                stroke="#94A3B8"
              />
            )}
          </g>
        );
      })}
      {/* The allowed part */}
      <path
        d={bow(hub, r + 13, low, high)}
        fill="none"
        stroke="#22C55E"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d={bow(hub, r + 13, high, low + 360)}
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeDasharray="3 7"
      />
      <path
        d={`M${cx - r - 8} ${cy}H${cx + r + 8}`}
        stroke="#1E293B"
        strokeWidth="1.8"
      />
      <Slice
        at={hub}
        r={40}
        to={v}
        color={tone}
        name={`${num(v, 0)}°`}
        size={font}
      />
      <path
        d={`M${cx} ${cy}L${px(seat[0])} ${px(seat[1])}`}
        stroke={tone}
        strokeWidth="4"
      />
      <circle cx={cx} cy={cy} r="6" fill="#334155" />
      {/* Ruler and target */}
      {up ? (
        <g>
          <path
            d={`M${ruler} ${Y(1)}V${Y(-1)}`}
            stroke="#1E293B"
            strokeWidth="2.6"
          />
          {ticks.map((n) => (
            <path
              key={n}
              d={`M${ruler - 5} ${px(Y(n))}h10`}
              stroke="#1E293B"
              strokeWidth="2"
            />
          ))}
          {target !== undefined && (
            <path
              d={`M${cx - r - 16} ${px(Y(goal))}H${ruler}`}
              stroke={BAD}
              strokeWidth="2.4"
              strokeDasharray="8 6"
            />
          )}
          <path
            d={`M${px(seat[0])} ${px(seat[1])}H${ruler}`}
            stroke={tone}
            strokeWidth="2.4"
          />
          <circle cx={ruler} cy={px(seat[1])} r="6" fill={tone} />
          {!phone && (
            <Pill
              at={[ruler + 14, seat[1]]}
              text={short(value)}
              color={tone}
              size={font}
              anchor="start"
            />
          )}
          {target !== undefined && (
            <Pill
              at={[ruler + (phone ? 8 : 96), Y(goal)]}
              text={phone ? exact(goal) : `we need ${exact(goal)}`}
              color={BAD}
              fill={BAD}
              size={phone ? 11.5 : font}
              anchor="start"
            />
          )}
        </g>
      ) : (
        <g>
          <path
            d={`M${X(-1)} ${ruler}H${X(1)}`}
            stroke="#1E293B"
            strokeWidth="2.6"
          />
          {ticks.map((n) => (
            <path
              key={n}
              d={`M${px(X(n))} ${ruler - 5}v10`}
              stroke="#1E293B"
              strokeWidth="2"
            />
          ))}
          {target !== undefined && (
            <path
              d={`M${px(X(goal))} ${cy - r - 14}V${ruler}`}
              stroke={BAD}
              strokeWidth="2.4"
              strokeDasharray="8 6"
            />
          )}
          <path
            d={`M${px(seat[0])} ${px(seat[1])}V${ruler}`}
            stroke={tone}
            strokeWidth="2.4"
          />
          <circle cx={px(seat[0])} cy={ruler} r="6" fill={tone} />
          <Pill
            at={[seat[0], ruler + 22]}
            text={short(value)}
            color={tone}
            size={font}
          />
          {target !== undefined && (
            <Pill
              at={[X(goal), cy - r - 32]}
              text={phone ? exact(goal) : `we need ${exact(goal)}`}
              color={BAD}
              fill={BAD}
              size={phone ? 11.5 : font}
            />
          )}
        </g>
      )}
      {given && (
        <g>
          <Kid
            at={around(hub, r, given.deg)}
            name="?"
            i={2}
            size={phone ? 0.66 : 0.74}
            lit={BAD}
          />
        </g>
      )}
      <Kid
        at={seat}
        name="θ"
        i={0}
        size={phone ? 0.72 : 0.82}
        lit={hit && ok ? GOOD : undefined}
      />
      {hit && (
        <Mark at={around(hub, r + (phone ? 33 : 40), v)} ok={ok} size={0.95} />
      )}
      {!phone && !up && (
        <g>
          <Panel box={[424, 66, 202, 150]} color={tone} />
          {[
            `θ = ${num(v, 0)}°`,
            piName(v).includes("π") ? `= ${piName(v)}` : "",
            `cos θ = ${short(value)}`,
          ]
            .filter(Boolean)
            .map((line, i) => (
              <Words key={i} x={525} y={104 + i * 34} size={17} halo={false}>
                {line}
              </Words>
            ))}
        </g>
      )}
    </>
  );
}

/** Bricks of a wall, or a wooden ceiling. */
const Bricks = ({
  x,
  y,
  wide,
  high,
}: {
  x: number;
  y: number;
  wide: number;
  high: number;
}) => {
  const flat = wide > high;
  const count = Math.floor((flat ? wide : high) / 17);
  return (
    <g>
      <rect
        x={px(x)}
        y={px(y)}
        width={px(wide)}
        height={px(high)}
        fill="#D97757"
      />
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={
            flat
              ? `M${px(x + (i + 1) * 17)} ${px(y)}v${px(high)}`
              : `M${px(x)} ${px(y + (i + 1) * 17)}h${px(wide)}`
          }
          stroke="#FDE8DC"
          strokeWidth="1.6"
        />
      ))}
    </g>
  );
};
/** Bright beam of a torch. */
const Light = ({
  from,
  to,
  color = "#FACC15",
}: {
  from: Spot;
  to: Spot;
  color?: string;
}) => {
  const far = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const [nx, ny] = [
    (-(to[1] - from[1]) / far) * 7,
    ((to[0] - from[0]) / far) * 7,
  ];
  return (
    <path
      d={`M${px(from[0])} ${px(from[1])}L${px(to[0] + nx)} ${px(to[1] + ny)}L${px(to[0] - nx)} ${px(to[1] - ny)}Z`}
      fill={color}
      opacity="0.55"
    />
  );
};

function Torch({ spec, v }: { spec: SearchSpec; v: number }) {
  const { phone } = useLook();
  const { fn, target, given } = spec;
  const [W, H] = phone ? [360, 400] : [640, 380];
  const onWall = fn === "tan" || fn === "sec";
  const u = phone ? 80 : 92;
  const ringAt = phone ? 48 : 56;
  const hub: Spot = phone
    ? [onWall ? 130 : 160, onWall ? 196 : 226]
    : [onWall ? 196 : 224, onWall ? 190 : 206];
  const [cx, cy] = hub;
  const font = phone ? 12.5 : 14.5;
  const value = VALUE[fn](v);
  const ok = allowed(fn, v);
  const hit = target !== undefined && Math.abs(value - target) < 0.012;
  const tone = hit && ok ? GOOD : ok ? LINK : "#64748B";
  const [low, high] = BRANCH[fn];
  /** Where the straight line of the beam meets the wall or the ceiling. */
  const meet = (deg: number): Spot | null => {
    const n = onWall ? Math.tan(rad(deg)) : 1 / Math.tan(rad(deg));
    if (!Number.isFinite(n) || Math.abs(n) > 12) return null;
    return onWall ? [cx + u, cy - n * u] : [cx + n * u, cy - u];
  };
  const spot = meet(v);
  const front = onWall ? Math.cos(rad(v)) > 0.01 : Math.sin(rad(v)) > 0.01;
  const far = around(hub, 520, v);
  const end = spot && front ? spot : far;
  const goal = target ?? 0;
  const tall = H - (phone ? 84 : 52);
  const seen =
    spot &&
    (onWall
      ? spot[1] > 26 && spot[1] < 26 + tall
      : spot[0] > 14 && spot[0] < W - 14);
  const flag: Spot = onWall ? [cx + u, cy - goal * u] : [cx + goal * u, cy - u];
  const clip = useId().replaceAll(":", "");
  const line = fn === "sec" || fn === "cosec";
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect width={W} height={H} />
        </clipPath>
        <linearGradient id={`${clip}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0E7F5" />
          <stop offset="1" stopColor="#F8FAFF" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${clip}-room)`} />
      <g clipPath={`url(#${clip})`}>
        {line && target !== undefined && (
          <circle
            cx={cx}
            cy={cy}
            r={Math.abs(goal) * u}
            fill="none"
            stroke={BAD}
            strokeWidth="2.4"
            strokeDasharray="8 7"
          />
        )}
        {onWall ? (
          <Bricks x={cx + u} y={26} wide={15} high={tall} />
        ) : (
          <Bricks
            x={14}
            y={cy - u - 15}
            wide={W - 28 - (phone ? 0 : 200)}
            high={15}
          />
        )}
        <path
          d={
            onWall
              ? `M${cx - u * 1.9} ${cy}H${cx + u}`
              : `M${cx} ${cy + u * 1.5}V${cy - u}`
          }
          stroke="#475569"
          strokeWidth="1.8"
          strokeDasharray="6 5"
        />
        <path
          d={bow(hub, ringAt, low, high)}
          fill="none"
          stroke="#22C55E"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d={bow(hub, ringAt, high, low + 360)}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="2.4"
          strokeDasharray="3 7"
        />
        <Light from={hub} to={end} />
        {!front && spot && (
          <path
            d={`M${cx} ${cy}L${px(spot[0])} ${px(spot[1])}`}
            stroke={SECOND}
            strokeWidth="2.6"
            strokeDasharray="7 6"
          />
        )}
        {line && spot && (
          <path
            d={`M${cx} ${cy}L${px(spot[0])} ${px(spot[1])}`}
            stroke={tone}
            strokeWidth="4.5"
            strokeDasharray={front ? undefined : "9 6"}
          />
        )}
        {!line && spot && (
          <path
            d={
              onWall
                ? `M${cx + u + 7.5} ${cy}V${px(spot[1])}`
                : `M${cx} ${cy - u - 7.5}H${px(spot[0])}`
            }
            stroke={tone}
            strokeWidth="7"
          />
        )}
        <Slice at={hub} r={ringAt - 20} to={v} color={tone} size={font} />
      </g>
      {/* How far the wall is */}
      {onWall ? (
        <Words
          x={cx + (u + ringAt) / 2 + 2}
          y={cy + (v < 0 ? -9 : 20)}
          size={font}
          color="#334155"
        >
          1
        </Words>
      ) : (
        <Words
          x={cx + (Math.cos(rad(v)) > 0 ? -12 : 13)}
          y={cy - (u + ringAt) / 2 + 6}
          size={font}
          color="#334155"
        >
          1
        </Words>
      )}
      {target !== undefined &&
        (onWall ? (
          <Pill
            at={[
              cx + u + (phone ? 21 : 26),
              line ? cy - Math.tan(rad(spec.answer ?? 0)) * u : flag[1],
            ]}
            text={phone ? exact(goal) : `we need ${exact(goal)}`}
            color={BAD}
            fill={BAD}
            size={font}
            anchor="start"
          />
        ) : (
          <Pill
            at={[
              Math.min(
                W - (phone ? 42 : 60),
                Math.max(
                  50,
                  line ? cx + u / Math.tan(rad(spec.answer ?? 90)) : flag[0],
                ),
              ),
              cy - u - 34,
            ]}
            text={phone ? exact(goal) : `we need ${exact(goal)}`}
            color={BAD}
            fill={BAD}
            size={font}
          />
        ))}
      {given && (
        <g>
          <path
            d={`M${cx} ${cy}L${around(hub, 96, given.deg).map(px).join(" ")}`}
            stroke={BAD}
            strokeWidth="3"
            strokeDasharray="7 5"
          />
          <Pill
            at={around(hub, 112, given.deg)}
            text={given.name}
            color={BAD}
            size={font}
          />
        </g>
      )}
      {spot && seen && (
        <circle
          cx={px(spot[0] + (onWall ? 7.5 : 0))}
          cy={px(spot[1] - (onWall ? 0 : 7.5))}
          r="7"
          fill={tone}
          stroke="#fff"
          strokeWidth="2.4"
        />
      )}
      <Kid at={hub} name="" i={0} size={phone ? 0.68 : 0.76} />
      {!phone && (
        <g>
          <Panel box={[454, 214, 172, 142]} color={tone} />
          {[
            `θ = ${num(v, 0)}°`,
            piName(v).includes("π") ? `= ${piName(v)}` : "",
            `${fn} θ = ${short(value)}`,
          ]
            .filter(Boolean)
            .map((text, i) => (
              <Words key={i} x={540} y={252 + i * 33} size={16.5} halo={false}>
                {text}
              </Words>
            ))}
        </g>
      )}
      {phone && (
        <Pill
          at={[W / 2, H - 22]}
          text={`θ = ${num(v, 0)}°,  ${fn} θ = ${short(value)}`}
          color={tone}
          size={13}
        />
      )}
      {hit && <Mark at={around(hub, 78, v + 13)} ok={ok} />}
    </>
  );
}

/** Turn the cabin or the torch until the value is right. */
export function search(spec: SearchSpec): Story {
  const { fn, target, range, start, given } = spec;
  const wheel = fn === "sin" || fn === "cos";
  const word = WORD[fn];
  return {
    title: spec.title,
    control: {
      id: "turn",
      label: wheel ? "Turn the wheel: angle θ" : "Turn the torch: angle θ",
      min: range[0],
      max: range[1],
      step: 5,
      initial: start,
      display: (v) => angleText(v),
    },
    readouts: (v) => [
      ["Angle θ", angleText(v)],
      [`${fn} θ (${word})`, short(VALUE[fn](v))],
      ["In the green part?", allowed(fn, v) ? "Yes" : "No"],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Search({ v }) {
      return wheel ? <Wheel spec={spec} v={v} /> : <Torch spec={spec} v={v} />;
    },
    caption: (v) => {
      if (spec.say) return spec.say(v);
      const value = VALUE[fn](v);
      const ok = allowed(fn, v);
      if (target === undefined)
        return ok
          ? `The ${word} is ${short(value)}. Each value belongs to exactly one place of the green part.`
          : "This angle is outside the green part. It is not a principal value.";
      const hit = Math.abs(value - target) < 0.012;
      if (hit && ok)
        return `${angleText(v)}: the ${word} is exactly ${exact(target)}, and the angle is in the green part.${given ? ` So ${given.name} gives the same value.` : ""}`;
      if (hit)
        return `The ${word} is right, but this angle is not in the green part. It does not count.`;
      if (Math.abs(value) > 50) return "Here the function has no value.";
      return (fn === "sec" || fn === "cosec") && value < 0
        ? `${num(v, 0)}°: the line goes backwards, so the value is ${short(value)}. We need ${exact(target)}.`
        : `${num(v, 0)}°: the ${word} is ${short(value)}. We need ${exact(target)}.`;
    },
  };
}

/* ---------- Several beams on one wall ---------- */

export interface Beam {
  deg: number;
  /** The slice of the angle begins here. */
  from?: number;
  color: string;
  /** Name of the angle. */
  name?: string;
  /** Text at the place on the wall. */
  hit?: string;
  /** Shows the point on the circle with the radius 1 and its foot. */
  foot?: string;
  /** Height of the point on the circle. */
  rise?: string;
  thin?: boolean;
}
export interface BeamsSpec {
  title: string;
  control: Story["control"];
  readouts: Story["readouts"];
  caption: (v: number) => string;
  beams: (v: number) => Beam[];
  /** Beams go up only, or up and down. */
  room?: "up" | "both";
  circle?: boolean;
  /** Name of the way to the wall. */
  base?: string;
  extra?: (v: number, at: { hub: Spot; u: number; font: number }) => ReactNode;
}
export function beams(spec: BeamsSpec): Story {
  const { room = "up", circle, base = "1" } = spec;
  return {
    title: spec.title,
    control: spec.control,
    readouts: spec.readouts,
    caption: spec.caption,
    phone: { view: [0, 0, 360, 380] },
    scene: function Beams({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 380] : [640, 380];
      const up = room === "up";
      const hub: Spot = phone
        ? up
          ? [46, 318]
          : [52, 190]
        : up
          ? [120, 322]
          : [140, 192];
      const u = phone ? (up ? 212 : 150) : up ? 262 : 158;
      const [cx, cy] = hub;
      const wall = cx + u;
      const font = phone ? 12.5 : 15;
      const list = spec.beams(v);
      const top = 16;
      const floor = up ? cy + 26 : H - 16;
      const spots = list.map(({ deg }): Spot => {
        const h = Math.tan(rad(deg)) * u;
        return Math.abs(deg) < 89 && cy - h > top && cy - h < floor
          ? [wall, cy - h]
          : around(hub, Math.min(u * 1.02, up ? cy - 30 : 160), deg);
      });
      // Labels beside the wall keep some space.
      const names = list
        .map((beam, i) => ({ ...beam, at: spots[i] }))
        .filter(({ hit, at }) => hit && at[0] === wall)
        .sort((a, b) => a.at[1] - b.at[1]);
      const rows = names.map(({ at }) => at[1]);
      for (let i = 1; i < rows.length; i++)
        rows[i] = Math.max(rows[i], rows[i - 1] + font * 2.05);
      return (
        <>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#DDE7F7" />
              <stop offset="1" stopColor="#FAFCFF" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill={`url(#${id})`} />
          {up && (
            <rect y={cy + 26} width={W} height={H - cy - 26} fill="#D6C2A5" />
          )}
          <Bricks x={wall} y={top} wide={15} high={floor - top} />
          {circle && (
            <path
              d={bow(hub, u, up ? 0 : -90, 90)}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2.2"
              strokeDasharray="4 6"
            />
          )}
          <path d={`M${cx} ${cy}H${wall}`} stroke="#1E293B" strokeWidth="2.4" />
          {list.map((beam, i) => (
            <g key={i}>
              {!beam.thin && (
                <Light
                  from={hub}
                  to={spots[i]}
                  color={["#FDE047", "#FDBA74", "#C4B5FD"][i % 3]}
                />
              )}
              <path
                d={`M${cx} ${cy}L${px(spots[i][0])} ${px(spots[i][1])}`}
                stroke={beam.color}
                strokeWidth={beam.thin ? 2.4 : 3.4}
                strokeDasharray={beam.thin ? "7 6" : undefined}
              />
            </g>
          ))}
          {list.map((beam, i) => {
            const point = around(hub, u, beam.deg);
            return beam.foot || beam.rise ? (
              <g key={i}>
                {beam.foot && (
                  <>
                    <path
                      d={`M${px(point[0])} ${px(point[1])}V${cy}`}
                      stroke={beam.color}
                      strokeWidth="2"
                      strokeDasharray="5 4"
                    />
                    <path
                      d={`M${cx} ${cy + 5}H${px(point[0])}`}
                      stroke={beam.color}
                      strokeWidth="5"
                    />
                    <Words
                      x={Math.max(cx + 30, (cx + point[0]) / 2)}
                      y={cy + (up ? 21 : 24)}
                      size={font * 0.95}
                      color={beam.color}
                    >
                      {beam.foot}
                    </Words>
                  </>
                )}
                {beam.rise && (
                  <>
                    <path
                      d={`M${px(point[0])} ${px(point[1])}V${cy}`}
                      stroke={beam.color}
                      strokeWidth="5"
                    />
                    <Words
                      x={point[0] - 9}
                      y={(point[1] + cy) / 2 + 5}
                      size={font * 0.95}
                      color={beam.color}
                      anchor="end"
                    >
                      {beam.rise}
                    </Words>
                  </>
                )}
                <circle
                  cx={px(point[0])}
                  cy={px(point[1])}
                  r="6.5"
                  fill={beam.color}
                  stroke="#fff"
                  strokeWidth="2.2"
                />
              </g>
            ) : null;
          })}
          {list.map(({ deg, from, color, name }, i) =>
            name ? (
              <Slice
                key={i}
                at={hub}
                r={(phone ? 46 : 58) + i * (phone ? 27 : 33)}
                from={from}
                to={deg}
                color={color}
                name={Math.abs(deg - (from ?? 0)) > 7 ? name : undefined}
                size={font}
              />
            ) : null,
          )}
          {!list.some(({ foot }) => foot) && (
            <Words
              x={wall - (base.length > 1 ? 34 : 16)}
              y={cy + (up ? 21 : 22)}
              size={font}
              color="#334155"
            >
              {base}
            </Words>
          )}
          {names.map(({ hit, color, at }, i) => (
            <g key={i}>
              <circle
                cx={wall + 7.5}
                cy={px(at[1])}
                r="6"
                fill={color}
                stroke="#fff"
                strokeWidth="2"
              />
              <path
                d={`M${wall + 15} ${px(at[1])}L${wall + 25} ${px(rows[i])}`}
                stroke={color}
                strokeWidth="1.8"
              />
              <Pill
                at={[wall + 25, rows[i]]}
                text={hit!}
                color={color}
                size={font * (phone && hit!.length > 9 ? 0.82 : 0.95)}
                anchor="start"
              />
            </g>
          ))}
          {spec.extra?.(v, { hub, u, font })}
          <Kid at={[cx - 2, cy]} name="" i={0} size={phone ? 0.72 : 0.86} />
        </>
      );
    },
  };
}

/* ---------- Two cabins: θ and three times θ ---------- */

export function twoCabins({
  title,
  fn,
  times,
  range,
  start,
  names,
}: {
  title: string;
  fn: "sin" | "cos";
  times: number;
  range: [number, number];
  start: number;
  /** Names of both values, and how to calculate the second one. */
  names: [first: string, second: string];
}): Story {
  const up = fn === "sin";
  return {
    title,
    control: {
      id: "theta",
      label: "Angle θ of the first cabin",
      min: range[0],
      max: range[1],
      step: 1,
      initial: start,
      unit: "°",
    },
    readouts: (v) => [
      [names[0], short(VALUE[fn](v))],
      [`${fn} ${times}θ`, short(VALUE[fn](times * v))],
      [names[1], short(VALUE[fn](times * v))],
    ],
    phone: { view: [0, 0, 360, 400] },
    scene: function Cabins({ v }) {
      const { phone } = useLook();
      const id = useId().replaceAll(":", "");
      const [W, H] = phone ? [360, 400] : [640, 380];
      const [hub, r]: [Spot, number] = phone
        ? [[up ? 136 : 180, 196], 108]
        : [[up ? 250 : 320, 186], 124];
      const [cx, cy] = hub;
      const ground = cy + r + 28;
      const font = phone ? 12.5 : 14.5;
      const pair = [
        { deg: v, color: LINK, name: "θ", kid: 0 },
        { deg: times * v, color: SECOND, name: `${times}θ`, kid: 1 },
      ];
      return (
        <>
          <Lawn id={id} wide={W} high={H} ground={ground} trees={!phone} />
          <path
            d={`M${cx - 34} ${ground + 8}L${cx} ${cy}L${cx + 34} ${ground + 8}`}
            fill="none"
            stroke="#64748B"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#fff"
            fillOpacity="0.45"
            stroke="#94A3B8"
            strokeWidth="5"
          />
          <path
            d={`M${cx - r} ${cy}H${cx + r}`}
            stroke="#1E293B"
            strokeWidth="1.8"
          />
          {pair.map(({ deg, color, name }, i) => (
            <Slice
              key={name}
              at={hub}
              r={34 + i * 26}
              to={deg}
              color={color}
              name={Math.abs(deg) > 12 ? name : undefined}
              size={font}
              out={12}
            />
          ))}
          {pair.map(({ deg, color, name }) => {
            const [a, b] = around(hub, r, deg);
            return (
              <g key={name}>
                <path
                  d={`M${cx} ${cy}L${px(a)} ${px(b)}`}
                  stroke={color}
                  strokeWidth="3.4"
                />
                <path
                  d={
                    up ? `M${px(a)} ${cy}V${px(b)}` : `M${cx} ${px(b)}H${px(a)}`
                  }
                  stroke={color}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {pair.map(({ deg, color, name, kid }, i) => {
            const at = around(hub, r, deg);
            const text = `${i ? names[1] : names[0]} = ${short(VALUE[fn](deg))}`;
            return (
              <g key={name}>
                <Kid at={at} name={name} i={kid} size={phone ? 0.7 : 0.8} />
                {up
                  ? !phone && (
                      <Pill
                        at={[440, 60 + i * 38]}
                        text={text}
                        color={color}
                        size={font}
                        anchor="start"
                      />
                    )
                  : null}
                {(!up || phone) && (
                  <Pill
                    at={[
                      W / 2 + (phone ? 0 : i ? 150 : -170),
                      phone ? 24 + i * 30 : 24,
                    ]}
                    text={text}
                    color={color}
                    size={font}
                  />
                )}
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="6" fill="#334155" />
        </>
      );
    },
    caption: (v) =>
      Math.abs(v) < 0.5
        ? "Both cabins stand at the start."
        : `The first cabin has turned ${num(v, 0)}°, the second one ${times} times as far: ${num(times * v, 0)}°.`,
  };
}
