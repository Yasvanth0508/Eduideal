import React from "react";
import { Arrow, Ball, DARK, draw, move, Scene, show, type Props } from "./kit";
import { COLOURS, Label, MINT, Pill, Result, ROSE, SKY, SUN } from "./scenes";

/* Scenes of the Physics cards. Like the other ones, each card fills a scene
   with its own words, and lines take the ink of the card. */

const INK = "var(--ink)";
type Tagged = Props & { tag?: string };
type Point = [number, number];
const path = (points: Point[]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
const sample = (f: (t: number) => Point, count = 60) =>
  Array.from({ length: count + 1 }, (_, i) => f(i / count));
/** Point at an angle in degrees, with 0 to the right and 90 upwards. */
const around = (x: number, y: number, r: number, degrees: number): Point => [
  x + r * Math.cos((degrees * Math.PI) / 180),
  y - r * Math.sin((degrees * Math.PI) / 180),
];

/** Shapes of graphs: from 0 to 1 on both axes. */
const CURVES = {
  line: (t: number) => 0.92 * t,
  low: (t: number) => 0.45 * t,
  falling: (t: number) => 0.92 - 0.8 * t,
  inverse: (t: number) => 0.1 / (t + 0.1),
  square: (t: number) => 0.012 / (t + 0.11) ** 2,
  parabola: (t: number) => 0.92 * t * t,
  rise: (t: number) => 0.85 * (1 - Math.exp(-4.5 * t)),
  decay: (t: number) => 0.92 * Math.exp(-3.4 * t),
  sine: (t: number) => 0.5 + 0.42 * Math.sin(4 * Math.PI * t),
  cosine: (t: number) => 0.5 + 0.3 * Math.cos(4 * Math.PI * t),
  opposite: (t: number) => 0.5 - 0.3 * Math.cos(4 * Math.PI * t),
  peak: (t: number) => 0.9 / (1 + 60 * (t - 0.5) ** 2),
  sharp: (t: number) => 0.95 / (1 + 260 * (t - 0.5) ** 2),
  shell: (t: number) => (t < 0.35 ? 0.02 : 0.9 * (0.35 / t) ** 2),
  ball: (t: number) => (t < 0.35 ? (0.9 * t) / 0.35 : 0.9 * (0.35 / t) ** 2),
  hill: (t: number) => (t < 0.35 ? 0.9 : (0.9 * 0.35) / t),
  start: (t: number) => Math.max(0.02, (1.3 * (t - 0.32)) / 0.96),
  later: (t: number) => Math.max(0.02, (1.3 * (t - 0.55)) / 0.96),
  stopping: (t: number) => (t < 0.18 ? 0.02 : 0.85 * (1 - Math.exp(-7 * (t - 0.18)))),
  stoppingLow: (t: number) => (t < 0.18 ? 0.02 : 0.45 * (1 - Math.exp(-7 * (t - 0.18)))),
  diode: (t: number) => 0.03 + 0.9 * Math.exp(9 * (t - 1)),
  binding: (t: number) => 0.9 * (1 - Math.exp(-14 * t)) * (1 - 0.22 * t),
  well: (t: number) => 0.32 + 0.6 * Math.exp(-14 * t) - 0.75 * (t * 5) * Math.exp(-6 * t) * 0.6,
  single: (t: number) => {
    const x = (t - 0.5) * 22;
    return 0.04 + 0.88 * (Math.abs(x) < 1e-6 ? 1 : Math.sin(x) / x) ** 2;
  },
  fringes: (t: number) => 0.04 + 0.86 * Math.cos((t - 0.5) * 16) ** 2,
  humps: (t: number) => 0.03 + 0.85 * Math.abs(Math.sin(3 * Math.PI * t)),
  half: (t: number) => 0.03 + 0.85 * Math.max(0, Math.sin(4 * Math.PI * t)),
} as const;

/** Graph with one or more curves that draw themselves. */
export function Graph({
  on, curves, x, y, middle = false, tag,
}: Tagged & {
  curves: { shape: keyof typeof CURVES; label?: string }[];
  x: string;
  y: string;
  /** The x axis runs through the middle, for waves. */
  middle?: boolean;
}) {
  const [left, right, top, base] = [54, 322, 34, 214];
  const axis = middle ? (top + base) / 2 : base;
  return (
    <Scene label={`Graph of ${y} against ${x}. ${curves.map((c) => c.label ?? "").join(", ")}`}>
      <Arrow from={[left, base + 4]} to={[left, top - 14]} color={INK} size={5} />
      <Arrow from={[left, axis]} to={[right + 16, axis]} color={INK} size={5} />
      <Label x={26} y={top - 4} text={y} width={46} size={22} />
      <Label x={right - 14} y={base + 24} text={x} width={110} size={20} />
      {curves.map(({ shape, label }, i) => {
        const at = (t: number): Point => [left + t * (right - left), base - CURVES[shape](t) * (base - top)];
        return (
          <g key={shape}>
            <path d={path(sample(at, 120))} fill="none" stroke={COLOURS[i]} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={100} style={draw(on, 101, 0.4 + i * 0.4)} />
            {label && (
              <g style={show(on, 1.1 + i * 0.3)}>
                <circle cx={66 + i * 126} cy={base + 24} r={7} fill={COLOURS[i]} />
                <Label x={66 + i * 126 + 14 + Math.min(92, label.length * 10) / 2} y={base + 24} text={label} width={92} size={17} />
              </g>
            )}
          </g>
        );
      })}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Two bodies that pull or push each other. */
export function Pair({
  on, a, b, pull = false, tag,
}: Tagged & { a: string; b: string; pull?: boolean }) {
  const way = pull ? 1 : -1;
  return (
    <Scene label={`${a} and ${b} ${pull ? "attract" : "repel"} each other.`}>
      <path d="M110 128H250" stroke={INK} strokeWidth={4} strokeDasharray="3 12" strokeLinecap="round" />
      {[a, b].map((name, i) => {
        const side = i ? -1 : 1;
        const x = i ? 262 : 98;
        return (
          <g key={i} style={move(on, `translateX(${side * way * -16}px)`, "none", 0.4)}>
            <Ball x={x} y={128} r={40} fill={i ? ROSE : SUN} ink={DARK}>{name}</Ball>
            <g style={show(on, 0.8)}>
              <Arrow from={[x - side * way * 30, 198]} to={[x + side * way * 40, 198]} color={INK} size={8} />
            </g>
          </g>
        );
      })}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Field lines of one charge. `surface` draws a closed surface around it. */
export function FieldLines({
  on, name = "+", inwards = false, surface = false, tag,
}: Tagged & { name?: string; inwards?: boolean; surface?: boolean }) {
  return (
    <Scene label={`Field lines point ${inwards ? "to" : "away from"} the charge ${name}.`}>
      <g style={show(on, 0.5)}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => {
          const near = around(180, 124, 44, turn);
          const far = around(180, 124, 108, turn);
          return <Arrow key={turn} from={inwards ? far : near} to={inwards ? near : far} color={INK} size={5} />;
        })}
      </g>
      {surface && <circle cx={180} cy={124} r={76} fill={MINT} fillOpacity={0.35} stroke={MINT} strokeWidth={5} strokeDasharray="10 9" style={show(on, 1)} />}
      <Ball x={180} y={124} r={32} fill={SUN} ink={DARK}>{name}</Ball>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** A dipole or bar magnet that turns into the field. */
export function Turning({
  on, a = "−", b = "+", field = "E", tag,
}: Tagged & { a?: string; b?: string; field?: string }) {
  return (
    <Scene label={`A dipole with ends ${a} and ${b} turns into the field ${field}.`}>
      {[36, 128, 220].map((y) => (
        <g key={y} opacity={0.75}><Arrow from={[24, y]} to={[326, y]} color={INK} size={4} /></g>
      ))}
      <Label x={344} y={36} text={field} width={24} size={24} />
      <g style={{ ...move(on, "rotate(-52deg)", "rotate(0deg)", 0.6), transformOrigin: "180px 128px" }}>
        <rect x={104} y={108} width={152} height={40} rx={20} fill="#fff" />
        <Ball x={112} y={128} r={31} fill={SKY} ink={DARK}>{a}</Ball>
        <Ball x={248} y={128} r={31} fill={ROSE} ink={DARK}>{b}</Ball>
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Two charged plates with their field, and a slab between them if wanted. */
export function Plates({ on, slab, tag }: Tagged & { slab?: string }) {
  return (
    <Scene label={`Two charged plates${slab ? ` with ${slab} between them` : ""}.`}>
      {[72, 110, 148, 186].map((y) => (
        <g key={y} style={show(on, 0.5)}><Arrow from={[104, y]} to={[252, y]} color={INK} size={5} /></g>
      ))}
      {slab && (
        <g style={move(on, "translateY(-150px)", "none", 0.5)}>
          <rect x={134} y={44} width={92} height={170} rx={10} fill={MINT} />
          <Label x={180} y={128} text={slab} width={78} size={24} fill={DARK} />
        </g>
      )}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={i ? 262 : 70} y={34} width={28} height={190} rx={8} fill={i ? SKY : ROSE} />
          <path d={i ? "M290 128H346" : "M70 128H14"} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          {[62, 106, 150, 194].map((y) => (
            <Label key={y} x={i ? 276 : 84} y={y} text={i ? "−" : "+"} size={26} fill={DARK} />
          ))}
        </g>
      ))}
      <Result on={on} text={tag} />
    </Scene>
  );
}

type Part = { kind: "R" | "C" | "L" | "lamp" | "box" | "diode"; label: string };
function PartOf({ x, y, part, width = 74 }: { x: number; y: number; part: Part; width?: number }) {
  const w = width / 2;
  const cover = <rect x={x - w + 4} y={y - 6} width={2 * w - 8} height={12} fill="var(--ground, transparent)" />;
  const line = { fill: "none", stroke: INK, strokeWidth: 6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (part.kind === "C")
    return (
      <g>
        <path d={`M${x - w} ${y}H${x - 9}M${x + 9} ${y}H${x + w}M${x - 9} ${y - 22}V${y + 22}M${x + 9} ${y - 22}V${y + 22}`} {...line} />
        <Label x={x} y={y - 38} text={part.label} width={width} size={20} />
      </g>
    );
  if (part.kind === "L")
    return (
      <g>
        <path d={`M${x - w} ${y}h${w - 30}q0-20 10-20t10 20q0-20 10-20t10 20q0-20 10-20t10 20H${x + w}`} {...line} />
        <Label x={x} y={y - 38} text={part.label} width={width} size={20} />
      </g>
    );
  if (part.kind === "diode")
    return (
      <g>
        <path d={`M${x - w} ${y}H${x + w}`} {...line} />
        <path d={`M${x - 16} ${y - 19}V${y + 19}L${x + 14} ${y}Z`} fill={SUN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${x + 16} ${y - 20}V${y + 20}`} {...line} />
        <Label x={x} y={y - 38} text={part.label} width={width} size={20} />
      </g>
    );
  return (
    <g>
      {cover}
      <path d={`M${x - w} ${y}H${x + w}`} {...line} />
      {part.kind === "lamp" ? (
        <circle cx={x} cy={y} r={24} fill={SUN} />
      ) : (
        <rect x={x - w + 5} y={y - 18} width={2 * w - 10} height={36} rx={9} fill={part.kind === "R" ? SUN : MINT} />
      )}
      <Label x={x} y={y} text={part.label} width={width - 20} size={20} fill={DARK} />
    </g>
  );
}
/** One loop with a cell or an AC source. Parts are in series or in parallel. */
export function Circuit({
  on, source = "cell", parts, parallel = false, tag,
}: Tagged & { source?: "cell" | "ac" | "none"; parts: Part[]; parallel?: boolean }) {
  const rows = parallel ? parts.map((_, i) => 44 + (i * 92) / Math.max(1, parts.length - 1)) : [70];
  const slot = 252 / parts.length;
  const line = { fill: "none", stroke: INK, strokeWidth: 6, strokeLinejoin: "round", strokeLinecap: "round" } as const;
  return (
    <Scene label={`Circuit with ${parts.map((p) => p.label).join(", ")} in ${parallel ? "parallel" : "series"}.`}>
      <path d={`M156 218H40V${rows[0]}M204 218H320V${rows[0]}`} {...line} />
      {parallel
        ? parts.map((part, i) => (
            <g key={part.label}>
              <path d={`M40 ${rows[i]}H138M222 ${rows[i]}H320`} {...line} />
              <PartOf x={180} y={rows[i]} part={part} width={84} />
            </g>
          ))
        : parts.map((part, i) => {
            const x = 54 + slot * (i + 0.5);
            const w = Math.min(84, slot - 4);
            return (
              <g key={part.label}>
                <path d={`M${i ? x - slot / 2 : 40} 70H${x - w / 2}M${x + w / 2} 70H${i === parts.length - 1 ? 320 : x + slot / 2}`} {...line} />
                <PartOf x={x} y={70} part={part} width={w} />
              </g>
            );
          })}
      {source === "none" ? (
        <path d="M156 218H204" {...line} />
      ) : source === "cell" ? (
        <path d="M156 218H168M168 194V242M192 206V230M192 218H204" {...line} />
      ) : (
        <>
          <circle cx={180} cy={218} r={24} fill="#fff" stroke={INK} strokeWidth={5} />
          <path d="M166 218Q173 202 180 218T194 218" fill="none" stroke={DARK} strokeWidth={4} strokeLinecap="round" />
        </>
      )}
      <g style={show(on, 0.6)}>
        <Arrow from={[40, parallel ? 206 : 176]} to={[40, parallel ? 160 : 126]} color={SUN} size={7} />
        <Label x={64} y={parallel ? 182 : 150} text="I" size={24} />
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Wheatstone bridge. */
export function Bridge({ on, arms, tag }: Tagged & { arms: [string, string, string, string] }) {
  const places: Point[] = [[120, 76], [240, 76], [120, 180], [240, 180]];
  return (
    <Scene label={`Bridge with the arms ${arms.join(", ")}. No current in the middle.`}>
      <path d="M54 128 180 24 306 128 180 232ZM180 24V232M54 128H20M306 128H340" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      {arms.map((arm, i) => (
        <Pill key={arm} x={places[i][0]} y={places[i][1]} text={arm} w={52} h={40} size={22} fill={COLOURS[i]} style={show(on, 0.3 + i * 0.15)} />
      ))}
      <circle cx={180} cy={128} r={27} fill="#fff" />
      <g style={{ ...move(on, "rotate(40deg)", "rotate(0deg)", 0.7), transformOrigin: "180px 138px" }}>
        <path d="M180 138V110" stroke="#E0262F" strokeWidth={5} strokeLinecap="round" />
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Field circles around a straight current. */
export function WireField({ on, tag }: Tagged) {
  return (
    <Scene label="Magnetic field lines are circles around the current.">
      {[38, 67, 96].map((r, i) => {
        const at = around(180, 124, r, 38);
        return (
          <g key={r} style={show(on, 0.4 + i * 0.3)}>
            <circle cx={180} cy={124} r={r} fill="none" stroke={INK} strokeWidth={5} opacity={1 - i * 0.22} />
            <path d="M8 9 0-6-8 9" transform={`translate(${at[0]} ${at[1]}) rotate(-38)`} fill="none" stroke={SUN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      <circle cx={180} cy={124} r={22} fill={SUN} />
      <circle cx={180} cy={124} r={7} fill={DARK} />
      <Label x={180} y={240} text="current comes out" size={18} style={show(on, 1.1)} />
      <Result on={on} text={tag} y={280} />
    </Scene>
  );
}

/** A coil. With `magnet`, a bar magnet moves into it. */
export function Coil({ on, magnet = false, core, tag }: Tagged & { magnet?: boolean; core?: string }) {
  const start = magnet ? 176 : 66;
  const turns = magnet ? 5 : 8;
  return (
    <Scene label={magnet ? "A magnet moves into a coil and a current flows." : "Field inside a long coil."}>
      {Array.from({ length: turns }, (_, i) => (
        <path key={i} d={`M${start + i * 30} 178A14 56 0 0 1 ${start + i * 30} 66`} fill="none" stroke={INK} strokeWidth={6} />
      ))}
      {core && (
        <g style={show(on, 0.5)}>
          <rect x={30} y={98} width={300} height={48} rx={14} fill={MINT} />
          <Label x={180} y={208} text={core} size={22} />
        </g>
      )}
      {magnet ? (
        <g style={move(on, "translateX(-34px)", "translateX(46px)", 0.5)}>
          <rect x={44} y={100} width={56} height={44} rx={6} fill={SKY} />
          <rect x={100} y={100} width={56} height={44} rx={6} fill={ROSE} />
          <Label x={72} y={122} text="S" size={24} fill={DARK} />
          <Label x={128} y={122} text="N" size={24} fill={DARK} />
        </g>
      ) : (
        !core && <g style={show(on, 0.6)}>{[98, 122, 146].map((y) => <Arrow key={y} from={[24, y]} to={[334, y]} color={SUN} size={6} />)}</g>
      )}
      {Array.from({ length: turns }, (_, i) => (
        <path key={i} d={`M${start + i * 30} 66A14 56 0 0 1 ${start + i * 30} 178`} fill="none" stroke={INK} strokeWidth={8} />
      ))}
      {magnet && (
        <g style={show(on, 1)}>
          <circle cx={236} cy={222} r={20} fill="#fff" />
          <path d="M236 230 246 210" stroke="#E0262F" strokeWidth={4} strokeLinecap="round" />
          <path d="M176 178V222H216M296 178V222H256" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** A charge that runs in a circle. The dots are a field that points out of the page. */
export function Orbit({ on, name = "+q", tag }: Tagged & { name?: string }) {
  return (
    <Scene label="A charge moves in a circle in a magnetic field.">
      {[60, 120, 180, 240, 300].flatMap((x) =>
        [36, 96, 156, 216].map((y) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={5} fill={INK} opacity={0.55} />
        )),
      )}
      <circle cx={180} cy={126} r={78} fill="none" stroke={SUN} strokeWidth={7} style={draw(on, 492, 0.5)} />
      <Ball x={102} y={126} r={25} fill={MINT} ink={DARK}>{name}</Ball>
      <g style={show(on, 1)}>
        <Arrow from={[102, 98]} to={[102, 40]} color={INK} size={6} />
        <Label x={84} y={46} text="v" size={24} />
        <Arrow from={[132, 126]} to={[182, 126]} color={ROSE} size={6} />
        <Label x={196} y={126} text="F" size={24} />
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Two arrows and their sum, or the angle between them. */
export function Arrows({
  on, a, b, sum, angle = 90, tag,
}: Tagged & { a: string; b: string; sum?: string; angle?: number }) {
  const from: Point = [angle > 90 ? 190 : 96, 206];
  const right = around(from[0], from[1], 170 - (angle > 90 ? 60 : 0), 0);
  const up = around(from[0], from[1], 140, angle);
  const end: Point = [right[0] + up[0] - from[0], right[1] + up[1] - from[1]];
  return (
    <Scene label={`${a} and ${b}${sum ? ` add up to ${sum}` : ""}.`}>
      <Arrow from={from} to={right} color={SUN} size={9} />
      <Arrow from={from} to={up} color={MINT} size={9} />
      <Label x={right[0] + 16} y={right[1] + 22} text={a} width={70} size={24} />
      <Label x={up[0] - 34} y={up[1] - 2} text={b} width={60} size={24} />
      {sum && (
        <g style={show(on, 0.8)}>
          <path d={path([right, end, up])} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="4 9" />
          <Arrow from={from} to={end} color={ROSE} size={9} />
          <Label x={(from[0] + end[0]) / 2 + 26} y={(from[1] + end[1]) / 2 + 14} text={sum} width={90} size={24} />
        </g>
      )}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Lens or mirror with two rays that form the image. */
export function Optics({
  on, kind, tag,
}: Tagged & { kind: "convex" | "concave" | "mirror" }) {
  const glass = {
    convex: "M180 26Q210 128 180 230 150 128 180 26Z",
    concave: "M160 26H200Q182 128 200 230H160Q178 128 160 26Z",
    mirror: "",
  }[kind];
  const rays = {
    convex: ["M60 78H180L318 196", "M60 78 318 185.5"],
    concave: ["M60 78H180L318 26", "M60 78 318 185.5"],
    mirror: ["M60 78H256L112 208", "M60 78 267 128 122 163"],
  }[kind];
  return (
    <Scene label={`Rays and image of a ${kind === "mirror" ? "concave mirror" : `${kind} lens`}.`}>
      <path d="M20 128H340" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
      {kind === "mirror" ? (
        <path d="M242 24Q292 128 242 232" fill="none" stroke={SKY} strokeWidth={12} strokeLinecap="round" />
      ) : (
        <path d={glass} fill={SKY} fillOpacity={0.85} stroke={INK} strokeWidth={3} />
      )}
      <Arrow from={[60, 128]} to={[60, 78]} color={MINT} size={8} />
      {rays.map((ray, i) => (
        <path key={ray} d={ray} fill="none" stroke={SUN} strokeWidth={5} strokeLinejoin="round" style={draw(on, 460, 0.4 + i * 0.3)} />
      ))}
      {kind === "concave" && <path d="M180 78 116 102" stroke={SUN} strokeWidth={4} strokeDasharray="4 8" style={show(on, 1)} />}
      <g style={show(on, 1.2)}>
        <Arrow
          from={kind === "concave" ? [118, 128] : kind === "mirror" ? [170, 128] : [292, 128]}
          to={kind === "concave" ? [118, 103] : kind === "mirror" ? [170, 153] : [292, 175]}
          color={ROSE}
          size={7}
        />
      </g>
      <Label x={48} y={148} text="object" width={70} size={17} />
      <Label x={kind === "concave" ? 118 : kind === "mirror" ? 196 : 292} y={kind === "concave" ? 148 : kind === "mirror" ? 178 : 106} text="image" width={70} size={17} style={show(on, 1.2)} />
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Light at a surface: it bends, or it stays inside. */
export function Surface({
  on, top, bottom, total = false, tag,
}: Tagged & { top: string; bottom: string; total?: boolean }) {
  return (
    <Scene label={total ? `Light is totally reflected inside ${bottom}.` : `Light bends when it goes from ${top} into ${bottom}.`}>
      <rect x={20} y={128} width={320} height={106} rx={12} fill={SKY} fillOpacity={0.75} />
      <path d="M180 24V234" stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
      <path d="M20 128H340" stroke={INK} strokeWidth={5} />
      {total ? (
        <g style={show(on, 0.4)}>
          <Arrow from={[76, 224]} to={[174, 134]} color={SUN} size={7} />
          <Arrow from={[186, 134]} to={[284, 224]} color={ROSE} size={7} />
        </g>
      ) : (
        <>
          <Arrow from={[76, 34]} to={[176, 124]} color={SUN} size={7} />
          <g style={show(on, 0.6)}><Arrow from={[180, 128]} to={[226, 226]} color={ROSE} size={7} /></g>
          <Label x={156} y={66} text="i" size={24} />
          <Label x={194} y={204} text="r" size={24} fill={DARK} />
        </>
      )}
      <Label x={284} y={100} text={top} width={100} size={20} />
      <Label x={total ? 64 : 292} y={156} text={bottom} width={90} size={20} fill={DARK} />
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Prism that spreads white light. */
export function Prism({ on, tag }: Tagged) {
  const rainbow = ["#EF4444", "#F59E0B", "#FDE047", "#22C55E", "#3B82F6", "#8B5CF6"];
  return (
    <Scene label="A prism splits white light into colours.">
      <path d="M180 34 276 212H84Z" fill="#fff" fillOpacity={0.55} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M16 176 132 128" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      <path d="M16 176 132 128" stroke={INK} strokeWidth={2} strokeDasharray="5 7" />
      {rainbow.map((colour, i) => (
        <path key={colour} d={`M132 128 ${226 + i * 2} ${122 + i * 4}L344 ${136 + i * 17}`} fill="none" stroke={colour} strokeWidth={7} strokeLinecap="round" style={draw(on, 330, 0.4 + i * 0.1)} />
      ))}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Two lenses in a row: microscope or telescope. */
export function TwoLenses({ on, small, large, tag }: Tagged & { small: string; large: string }) {
  return (
    <Scene label={`Instrument with ${small} and ${large}.`}>
      <path d="M20 124H340" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
      <path d="M92 50Q118 124 92 198 66 124 92 50Z" fill={SKY} stroke={INK} strokeWidth={3} />
      <path d="M268 74Q302 124 268 174 234 124 268 74Z" fill={MINT} stroke={INK} strokeWidth={3} />
      <path d="M16 70 92 84 206 142 268 158 340 134M16 100 92 124 206 142 268 104 340 80" fill="none" stroke={SUN} strokeWidth={5} strokeLinejoin="round" style={draw(on, 420, 0.4)} />
      <g style={show(on, 1.1)}><Arrow from={[206, 124]} to={[206, 146]} color={ROSE} size={6} /></g>
      <Label x={92} y={222} text={small} width={150} size={19} />
      <Label x={268} y={222} text={large} width={150} size={19} />
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Two slits, their waves and the bands on the screen. */
export function Slits({ on, single = false, tag }: Tagged & { single?: boolean }) {
  const from = single ? [124] : [92, 156];
  return (
    <Scene label={`${single ? "One slit" : "Two slits"} and bright bands on a screen.`}>
      {[24, 44, 64].map((x) => <path key={x} d={`M${x} 34V214`} stroke={INK} strokeWidth={4} opacity={0.6} />)}
      <path d={single ? "M94 24V106M94 142V224" : "M94 24V80M94 104V144M94 168V224"} stroke={INK} strokeWidth={11} strokeLinecap="round" />
      <g style={show(on, 0.5)}>
        {from.flatMap((y) =>
          [34, 62, 90, 118].map((r) => {
            const a = around(94, y, r, 48);
            const b = around(94, y, r, -48);
            return <path key={`${y} ${r}`} d={`M${a.join(" ")}A${r} ${r} 0 0 1 ${b.join(" ")}`} fill="none" stroke={y < 124 ? SUN : MINT} strokeWidth={4} opacity={0.9} />;
          }),
        )}
      </g>
      <rect x={278} y={20} width={56} height={208} rx={6} fill={DARK} />
      <g style={show(on, 1)}>
        {(single ? [44, 72, 100, 148, 176, 204] : [28, 62, 96, 152, 186, 220]).map((y) => (
          <rect key={y} x={284} y={y - 6} width={44} height={12} rx={4} fill={SUN} opacity={single ? 0.55 : 0.95} />
        ))}
        <rect x={284} y={single ? 108 : 118} width={44} height={single ? 32 : 12} rx={4} fill={SUN} />
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Electric and magnetic part of a light wave. */
export function EmWave({ on, tag }: Tagged) {
  const wave = (height: number, tilt: number) =>
    path(sample((t) => [40 + t * 264 + Math.sin(t * 4 * Math.PI) * tilt, 122 - Math.sin(t * 4 * Math.PI) * height], 100));
  return (
    <Scene label="Electric and magnetic fields swing at right angles to each other.">
      <Arrow from={[24, 122]} to={[336, 122]} color={INK} size={5} />
      <path d={wave(78, 0)} fill="none" stroke={SUN} strokeWidth={7} style={draw(on, 900, 0.3)} />
      <path d={wave(-30, 26)} fill="none" stroke={SKY} strokeWidth={7} style={draw(on, 900, 0.7)} />
      <Label x={72} y={28} text="E" size={26} />
      <Label x={106} y={180} text="B" size={26} style={show(on, 1)} />
      <Label x={326} y={146} text="c" size={26} />
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Photon in, electron out. */
export function Photo({ on, tag }: Tagged) {
  return (
    <Scene label="Light falls on a metal and an electron leaves it.">
      <path d={path(sample((t) => [48 + t * 118 + Math.sin(t * 20) * 9, 30 + t * 128 - Math.sin(t * 20) * 9], 80))} fill="none" stroke={SUN} strokeWidth={7} strokeLinecap="round" style={draw(on, 420, 0.2)} />
      <Label x={128} y={42} text="photon hν" width={120} size={20} />
      <rect x={40} y={170} width={280} height={56} rx={12} fill="#CBD5E1" />
      <Label x={96} y={198} text="metal" size={20} fill={DARK} />
      <g style={move(on, "translate(-86px,112px)", "none", 0.9)}>
        <Ball x={270} y={78} r={23} fill={SKY} ink={DARK}>e⁻</Ball>
      </g>
      <g style={show(on, 1.4)}><Arrow from={[204, 154]} to={[246, 106]} color={INK} size={6} /></g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Energy levels and one jump. The first level is the lowest. */
export function Levels({
  on, levels, from, to, out, tag,
}: Tagged & { levels: string[]; from: number; to: number; out?: string }) {
  const y = (i: number) => 214 - (levels.length === 1 ? 0 : 184 * Math.sqrt(i / (levels.length - 1)));
  return (
    <Scene label={`Energy levels ${levels.join(", ")}. Jump from ${levels[from]} to ${levels[to]}.`}>
      {levels.map((level, i) => (
        <g key={level}>
          <path d={`M124 ${y(i)}H292`} stroke={COLOURS[i % COLOURS.length]} strokeWidth={8} strokeLinecap="round" />
          <Label x={64} y={y(i)} text={level} width={104} size={18} />
        </g>
      ))}
      <g style={show(on, 0.7)}>
        <Arrow from={[190, y(from) + (from > to ? 8 : -8)]} to={[190, y(to) + (from > to ? -9 : 9)]} color={INK} size={6} />
        {out && <Label x={258} y={(y(from) + y(to)) / 2} text={out} width={104} size={20} />}
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Atom with its nucleus and electrons on orbits. */
export function Atom({ on, core = "+", shells = 2, tag }: Tagged & { core?: string; shells?: number }) {
  return (
    <Scene label={`Atom with ${shells} orbits around the nucleus.`}>
      {Array.from({ length: shells }, (_, i) => {
        const r = 104 - (shells - 1 - i) * 34;
        const [x, y] = around(180, 124, r, 30 + i * 130);
        return (
          <g key={r}>
            <circle cx={180} cy={124} r={r} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="7 8" />
            <g style={{ ...move(on, `rotate(${-120 - i * 40}deg)`, "rotate(0deg)", 0.3), transformOrigin: "180px 124px" }}>
              <circle cx={x} cy={y} r={12} fill={COLOURS[(i + 1) % 4]} />
            </g>
          </g>
        );
      })}
      <Ball x={180} y={124} r={29} fill={SUN} ink={DARK}>{core}</Ball>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Bright lines of hydrogen, and the same lines dark in white light. */
export function SpectrumLines({ on, tag }: Tagged) {
  // 410, 434, 486 and 656 nm on a scale from 400 to 700 nm.
  const lines: [number, string][] = [[410, "#A855F7"], [434, "#6366F1"], [486, "#22D3EE"], [656, "#EF4444"]];
  const x = (nm: number) => 24 + ((nm - 400) / 300) * 312;
  const id = React.useId();
  return (
    <Scene label="Emission lines of hydrogen and the same lines dark in absorption.">
      <linearGradient id={id}>
        {["#7C3AED", "#3B82F6", "#22C55E", "#FDE047", "#F97316", "#DC2626"].map((colour, i) => (
          <stop key={colour} offset={i / 5} stopColor={colour} />
        ))}
      </linearGradient>
      <Label x={180} y={26} text="emission" size={20} />
      <rect x={24} y={44} width={312} height={66} rx={8} fill={DARK} />
      <Label x={180} y={138} text="absorption" size={20} />
      <rect x={24} y={156} width={312} height={66} rx={8} fill={`url(#${id})`} />
      {lines.map(([nm, colour], i) => (
        <g key={nm} style={show(on, 0.4 + i * 0.2)}>
          <path d={`M${x(nm)} 44V110`} stroke={colour} strokeWidth={6} />
          <path d={`M${x(nm)} 156V222`} stroke={DARK} strokeWidth={6} />
        </g>
      ))}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Alpha particles that fly past a nucleus. */
export function Scattering({ on, tag }: Tagged) {
  return (
    <Scene label="Most alpha particles go straight on. A few turn back.">
      {["M20 40H336", "M20 76Q210 78 330 58", "M20 112Q170 112 214 26", "M20 128H150M150 128 40 146", "M20 176Q210 174 330 194", "M20 212H336"].map((d, i) => (
        <path key={d} d={d} fill="none" stroke={i === 3 ? ROSE : SUN} strokeWidth={6} strokeLinecap="round" style={draw(on, 420, 0.3 + i * 0.12)} />
      ))}
      <Ball x={192} y={128} r={27} fill={MINT} ink={DARK}>+Ze</Ball>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Reaction with balls: what goes in and what comes out. */
export function Reaction({
  on, left, right, energy = true, tag,
}: Tagged & { left: string[]; right: string[]; energy?: boolean }) {
  const column = (names: string[], x: number, first: number) =>
    names.map((name, i) => {
      const y = 126 + (i - (names.length - 1) / 2) * 84;
      return <Ball key={name + i} x={x} y={y} r={names.length > 2 ? 32 : 38} fill={COLOURS[(first + i) % 5]} ink={DARK}>{name}</Ball>;
    });
  return (
    <Scene label={`${left.join(" and ")} give ${right.join(" and ")}${energy ? " and energy" : ""}.`}>
      {column(left, 74, 0)}
      <Arrow from={[128, 126]} to={[226, 126]} color={INK} size={8} />
      {energy && <Label x={176} y={96} text="energy" size={20} style={show(on, 1)} />}
      <g style={move(on, "translateX(-34px)", "none", 0.5)}>
        <g style={show(on, 0.4)}>{column(right, 286, left.length)}</g>
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Valence and conduction band. */
export function Bands({
  on, solids, tag,
}: Tagged & { solids: { name: string; gap: number; note: string; bands?: [string, string] }[];
}) {
  const slot = 336 / solids.length;
  return (
    <Scene label={solids.map(({ name, note }) => `${name}: ${note}`).join(". ")}>
      {solids.map(({ name, gap, note, bands }, i) => {
        const x = 12 + slot * (i + 0.5);
        const w = bands ? 220 : Math.min(96, slot - 14);
        const top = 172 - gap;
        return (
          <g key={name}>
            <rect x={x - w / 2} y={172} width={w} height={44} rx={8} fill={SKY} />
            <g style={move(on, `translateY(${gap / 2}px)`, "none", 0.4)}>
              <rect x={x - w / 2} y={top - 44} width={w} height={44} rx={8} fill={SUN} fillOpacity={0.92} />
              {bands && <Label x={x} y={top - 22} text={bands[0]} width={w - 20} size={20} fill={DARK} />}
            </g>
            {bands && <Label x={x} y={194} text={bands[1]} width={w - 20} size={20} fill={DARK} />}
            {gap > 24 && <Label x={x} y={172 - gap / 2} text={note} width={w} size={18} style={show(on, 1)} />}
            <Label x={x} y={234} text={name} width={slot - 6} size={18} />
          </g>
        );
      })}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** p-n junction. The middle layer gets narrow or wide with the bias. */
export function Junction({
  on, bias, tag,
}: Tagged & { bias: "none" | "forward" | "reverse" }) {
  const width = { none: 1, forward: 0.4, reverse: 1.8 }[bias];
  const dots = [40, 74, 108].flatMap((x) => [84, 122, 160].map((y) => [x, y]));
  return (
    <Scene label={`p-n junction, ${bias} bias.`}>
      <rect x={18} y={60} width={162} height={126} rx={12} fill={ROSE} />
      <rect x={180} y={60} width={162} height={126} rx={12} fill={SKY} />
      <rect x={160} y={60} width={40} height={126} fill="#fff" style={{ ...move(on, "scaleX(1)", `scaleX(${width})`, 0.5), transformOrigin: "180px 123px" }} />
      {dots.map(([x, y]) => (
        <g key={`${x} ${y}`}>
          <circle cx={x} cy={y} r={7} fill="none" stroke={DARK} strokeWidth={3} />
          <circle cx={360 - x} cy={y} r={7} fill={DARK} />
        </g>
      ))}
      <Label x={76} y={34} text="p" size={28} />
      <Label x={284} y={34} text="n" size={28} />
      {bias !== "none" && (
        <g style={show(on, 0.4)}>
          <path d="M46 186V226H158M314 186V226H202" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <Pill x={180} y={226} text={bias === "forward" ? "+  −" : "−  +"} w={64} h={38} size={24} />
        </g>
      )}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Small magnets in a solid: mixed, in line or against the field. */
export function Domains({
  on, state, tag,
}: Tagged & { state: "against" | "weak" | "strong" }) {
  const mixed = [40, 160, 250, 310, 95, 200, 20, 130, 275, 340, 70, 215];
  return (
    <Scene label={`Small magnets in the field: ${state}.`}>
      <Arrow from={[24, 24]} to={[336, 24]} color={INK} size={6} />
      <rect x={34} y={54} width={292} height={170} rx={16} fill="#fff" fillOpacity={0.92} />
      {mixed.map((turn, i) => {
        const x = 80 + (i % 4) * 67;
        const y = 86 + Math.floor(i / 4) * 54;
        const end = state === "against" ? 180 : state === "strong" ? 0 : ((turn + 180) % 360 - 180) * 0.45;
        return (
          <g key={i} style={{ ...move(on, `rotate(${turn}deg)`, `rotate(${end}deg)`, 0.5), transformOrigin: `${x}px ${y}px` }}>
            <Arrow from={[x - 20, y]} to={[x + 20, y]} color={state === "against" ? "#1D6FD1" : "#D61F4E"} size={5} />
          </g>
        );
      })}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** B–H loop of iron: a wide or a narrow one. */
export function Hysteresis({ on, wide = true, tag }: Tagged & { wide?: boolean }) {
  const [shift, steep, high] = wide ? [0.34, 3.2, 74] : [0.1, 11, 92];
  const height = (h: number) => 126 - high * Math.tanh(h * steep);
  // One branch up and the other one back.
  const up = sample((t): Point => [52 + 256 * t, height(t * 2 - 1 - shift)]);
  const back = sample((t): Point => [308 - 256 * t, height(1 - t * 2 + shift)]);
  return (
    <Scene label="Hysteresis loop of a ferromagnet.">
      <Arrow from={[180, 236]} to={[180, 14]} color={INK} size={4} />
      <Arrow from={[24, 126]} to={[338, 126]} color={INK} size={4} />
      <Label x={202} y={20} text="B" size={22} />
      <Label x={334} y={148} text="H" size={22} />
      <path d={`${path([...up, ...back])}Z`} fill={SUN} fillOpacity={0.28} stroke={SUN} strokeWidth={7} strokeLinejoin="round" style={draw(on, 1100, 0.4)} />
      <g style={show(on, 1.3)}>
        <circle cx={180} cy={height(shift)} r={8} fill={ROSE} />
        <circle cx={180 - shift * 128} cy={126} r={8} fill={MINT} />
      </g>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Colour band with names below and above. */
export function Spectrum({
  on, names, tag,
}: Tagged & { names: string[] }) {
  const slot = 328 / names.length;
  const colours = ["#94A3B8", "#F59E0B", "#EF4444", "#22C55E", "#8B5CF6", "#0EA5E9", "#EC4899"];
  return (
    <Scene label={names.join(", ")}>
      <path d={path(sample((t) => [16 + 328 * t, 60 + 30 * Math.sin(2 * Math.PI * (1.2 * t + 7 * t ** 3))], 300))} fill="none" stroke={INK} strokeWidth={5} style={draw(on, 1300, 0.2)} />
      {names.map((name, i) => {
        const x = 16 + slot * (i + 0.5);
        return (
          <g key={name} style={show(on, 0.3 + i * 0.12)}>
            <rect x={x - slot / 2 + 2} y={118} width={slot - 4} height={58} rx={9} fill={colours[i % 7]} />
            <Label x={x} y={i % 2 ? 214 : 194} text={name} width={slot * 1.7} size={17} />
          </g>
        );
      })}
      <Label x={62} y={240} text="long λ" size={18} />
      <Label x={296} y={240} text="short λ" size={18} />
      <Result on={on} text={tag} />
    </Scene>
  );
}
