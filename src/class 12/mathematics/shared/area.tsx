import React, { useId } from "react";
import { num, px, type Story } from "./frames";
import { nameOfPi, scale, steps, trace, Words } from "./graph";

type Pair = [low: number, high: number];
type Fn = (x: number) => number;

export interface AreaSpec {
  title: string;
  /** Written in the corner, for example "y = x²". */
  name: string;
  /** Height of the strip at x. For `lying` strips: its length at y. */
  f: Fn;
  x: Pair;
  y: Pair;
  from: number;
  to: number;
  /** Area from `from` up to v. Parts below the axis count as plus. */
  upTo: Fn;
  /** The strips lie flat and move upwards. */
  lying?: boolean;
  /** Ellipse or circle with these half axes. The first quarter is measured. */
  oval?: [a: number, b: number];
  /** How often the measured part stands in the whole region. */
  times?: number;
  /** Exact area of the whole region. */
  total: string;
  pi?: boolean;
  start?: number;
  ends?: [from: string, to: string];
  /** Place of the name. */
  card?: [left: number, top: number];
}

const UP = "#2563EB";
const DOWN = "#EA580C";

/** Exact region. A thin strip moves through it and leaves the area behind. */
export function areaStory(spec: AreaSpec): Story {
  const { f, x: across, y: up, from, to, lying, oval, pi } = spec;
  const times = spec.times ?? 1;
  const box: [number, number, number, number] = [18, 10, 604, 330];
  const { X, Y } = scale(across, up, box);
  const cardWide = spec.name.length * 9 + 30;
  const [cardX, cardY] = spec.card ?? [628 - cardWide, 12];
  const letter = lying ? "y" : "x";
  const marks = pi
    ? steps([across[0] / Math.PI, across[1] / Math.PI], 5).map(
        ([v]) => [v * Math.PI, nameOfPi(v * Math.PI)] as [number, string],
      )
    : steps(across, 8);
  /** Region between the axis and the curve, from a to b. */
  const region = (a: number, b: number, side: 1 | -1 = 1, flip = 1) => {
    if (b - a < 1e-6) return "";
    const n = 90;
    const points = Array.from({ length: n + 1 }, (_, i) => {
      const v = a + ((b - a) * i) / n;
      const size = side * f(v);
      return lying ? `${X(size)} ${Y(v)}` : `${X(flip * v)} ${Y(size)}`;
    });
    const [first, last] = lying
      ? [`${X(0)} ${Y(a)}`, `${X(0)} ${Y(b)}`]
      : [`${X(flip * a)} ${Y(0)}`, `${X(flip * b)} ${Y(0)}`];
    return `M${first}L${points.join("L")}L${last}Z`;
  };
  // Pieces above and below the axis get different colours.
  const cuts = [from];
  for (let i = 1; i <= 400; i++) {
    const [a, b] = [i - 1, i].map((k) => from + ((to - from) * k) / 400);
    if (f(a + 1e-9) * f(b + 1e-9) < 0 && b < to - 1e-9) {
      let [low, high] = [a, b];
      for (let k = 0; k < 50; k++) {
        const mid = (low + high) / 2;
        if (f(low + 1e-12) * f(mid) <= 0) high = mid;
        else low = mid;
      }
      cuts.push(
        Math.abs(high - Math.round(high)) < 1e-6 ? Math.round(high) : high,
      );
    }
  }
  cuts.push(to);
  const pieces = cuts.slice(1).map((end, i) => ({ start: cuts[i], end }));

  function Scene({ v }: { v: number }) {
    const id = useId().replaceAll(":", "");
    const size = f(v);
    const half = 0.008 * (to - from) + 1e-9;
    const strip = lying
      ? {
          x: Math.min(X(0), X(size)),
          y: Y(v) - 4,
          width: Math.abs(X(size) - X(0)),
          height: 8,
        }
      : {
          x: X(v) - 4,
          y: Math.min(Y(0), Y(size)),
          width: 8,
          height: Math.abs(Y(size) - Y(0)),
        };
    const full = v >= to - half;
    const area = spec.upTo(v) * times;
    const text = full
      ? `Area = ${spec.total}`
      : `Area up to ${letter} = ${num(v)}:  ${num(area)}`;
    const tag = lying ? "x" : "y";
    return (
      <>
        <defs>
          <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF9EC" />
            <stop offset="1" stopColor="#FFFDF8" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <rect x="10" y="6" width="620" height="338" />
          </clipPath>
        </defs>
        <rect width="640" height="380" fill={`url(#${id}-paper)`} />
        <g stroke="#F0DFC0">
          {marks.map(([x]) => (
            <line key={x} x1={X(x)} x2={X(x)} y1="10" y2="340" />
          ))}
          {steps(up, 6).map(([y]) => (
            <line key={y} x1="18" x2="622" y1={Y(y)} y2={Y(y)} />
          ))}
        </g>
        <g clipPath={`url(#${id}-clip)`}>
          {/* Whole region, still empty */}
          {oval ? (
            <ellipse
              cx={X(0)}
              cy={Y(0)}
              rx={px(X(oval[0]) - X(0))}
              ry={px(Y(0) - Y(oval[1]))}
              fill={times > 1 ? "#DBEAFE" : "#fff"}
              stroke="#1E3A8A"
              strokeWidth="4"
            />
          ) : (
            <path d={region(from, to)} fill="#E2E8F0" opacity="0.8" />
          )}
          {oval && times === 1 && <path d={region(from, to)} fill="#E2E8F0" />}
          {/* Part that the strip has covered */}
          {times === 4 && (
            <g fill="#93C5FD" opacity="0.8">
              <path d={region(from, v, -1)} />
              <path d={region(from, v, 1, -1)} />
              <path d={region(from, v, -1, -1)} />
            </g>
          )}
          {pieces.map(({ start, end }) => (
            <path
              key={start}
              d={region(start, Math.min(end, v))}
              fill={f((start + end) / 2) >= 0 ? "#60A5FA" : "#FDBA74"}
              opacity="0.92"
            />
          ))}
        </g>
        {oval && (
          <ellipse
            cx={X(0)}
            cy={Y(0)}
            rx={px(X(oval[0]) - X(0))}
            ry={px(Y(0) - Y(oval[1]))}
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="4"
          />
        )}
        <g stroke="#1E293B" strokeWidth="2.2">
          <line x1="12" x2="630" y1={Y(0)} y2={Y(0)} />
          <line x1={X(0)} x2={X(0)} y1="6" y2="342" />
        </g>
        <path d={`M637 ${Y(0)}l-10 -5v10Z`} fill="#1E293B" />
        <path d={`M${X(0)} 2l-5 10h10Z`} fill="#1E293B" />
        <g clipPath={`url(#${id}-clip)`} fill="none" strokeLinecap="round">
          {!oval && !lying && (
            <path
              d={trace(f, across, X, Y, up, 300)}
              stroke="#1E3A8A"
              strokeWidth="4.5"
            />
          )}
          {lying && (
            <path
              d={trace(
                f,
                up,
                (t) => Y(t),
                (t) => X(t),
                across,
                300,
              ).replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, "$1$3 $2")}
              stroke="#1E3A8A"
              strokeWidth="4.5"
            />
          )}
        </g>
        {marks.map(([x, name]) =>
          Math.abs(x) < 1e-9 || X(x) < 24 || X(x) > 610 ? null : (
            <Words
              key={x}
              x={X(x)}
              y={Y(0) + 18}
              size={13.5}
              weight={600}
              color="#475569"
            >
              {name}
            </Words>
          ),
        )}
        {steps(up, 6).map(([y, name]) =>
          Math.abs(y) < 1e-9 || Y(y) < 22 || Y(y) > 334 ? null : (
            <Words
              key={y}
              x={X(0) > 60 ? X(0) - 8 : X(0) + 8}
              y={Y(y) + 5}
              size={13.5}
              weight={600}
              color="#475569"
              anchor={X(0) > 60 ? "end" : "start"}
            >
              {name}
            </Words>
          ),
        )}
        {/* Boundary lines */}
        {[from, to].map((v0, i) =>
          (Math.abs(v0) < 1e-9 || oval) && !spec.ends ? null : (
            <line
              key={i}
              {...(lying
                ? { x1: 18, x2: 622, y1: Y(v0), y2: Y(v0) }
                : { x1: X(v0), x2: X(v0), y1: 10, y2: 340 })}
              stroke="#C0222E"
              strokeWidth="2"
              strokeDasharray="7 6"
              opacity={Math.abs(v0) < 1e-9 ? 0 : 1}
            />
          ),
        )}
        {spec.ends?.map((name, i) => (
          <Words
            key={name}
            x={
              lying ? 560 : X([from, to][i]) + (X([from, to][i]) > 560 ? -8 : 8)
            }
            y={lying ? Y([from, to][i]) - 8 : 334}
            anchor={lying || X([from, to][i]) <= 560 ? "start" : "end"}
            color="#C0222E"
            size={15}
          >
            {name}
          </Words>
        ))}
        {/* The moving strip */}
        <rect
          {...strip}
          fill={size >= 0 ? UP : DOWN}
          stroke="#fff"
          strokeWidth="1.5"
          rx="2"
        />
        <Words
          x={lying ? X(size) + 12 : X(v) + (X(v) > 520 ? -12 : 12)}
          y={
            lying
              ? Y(v) + 24
              : Math.min(328, Math.max(84, (Y(0) + Y(size)) / 2 + 5))
          }
          anchor={!lying && X(v) > 520 ? "end" : "start"}
          size={15}
          color={size >= 0 ? "#1D4ED8" : "#C2410C"}
        >
          {`${tag} = ${num(size)}`}
        </Words>
        <rect
          x={cardX}
          y={cardY}
          width={cardWide}
          height="36"
          rx="10"
          fill="#fff"
          stroke="#1E3A8A"
          strokeWidth="1.5"
          opacity="0.94"
        />
        <Words x={cardX + cardWide / 2} y={cardY + 24} size={17} halo={false}>
          {spec.name}
        </Words>
        <rect
          y="346"
          width="640"
          height="34"
          fill={full ? "#DCFCE7" : "#fff"}
        />
        <Words x={320} y={369} size={17} color={full ? "#15803D" : "#1E293B"}>
          {text}
        </Words>
      </>
    );
  }
  return {
    title: spec.title,
    control: {
      id: "v",
      label: `Place of the strip: ${letter}`,
      min: from,
      max: to,
      step: (to - from) / 200,
      initial: spec.start ?? from + (to - from) * 0.4,
      display: (v) => (pi ? `${num(v / Math.PI)}π` : num(v)),
    },
    readouts: (v) => [
      [
        lying ? "Length of the strip" : "Height of the strip",
        num(Math.abs(f(v))),
      ],
      [
        times > 1 ? `Area so far, ${times} parts` : "Area so far",
        num(spec.upTo(v) * times),
      ],
      ["Whole area", spec.total],
    ],
    scene: Scene,
    area: { f, range: [from, to], upTo: spec.upTo },
  };
}
