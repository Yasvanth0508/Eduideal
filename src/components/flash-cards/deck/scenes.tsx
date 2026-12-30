import React, { useId } from "react";
import {
  Arrow,
  Ball,
  Beaker,
  DARK,
  draw,
  motion as css,
  move,
  Scene,
  show,
  type Props,
} from "./kit";

/* Scenes that many chapters share. Each card fills one with its own words.
   Lines and loose words take the ink of the card, so they fit any ground. */

const INK = "var(--ink)";
export const SUN = "#FFD23F";
export const ROSE = "#FF8FB1";
export const MINT = "#6EE7C0";
export const SKY = "#7DD3FC";
export const COLOURS = [SUN, MINT, ROSE, SKY, "#FFB37A"];
/** Largest font size at which the words fit into the width. */
const fit = (text: string, width: number, size: number) =>
  Math.min(size, width / (text.length * 0.6));

export function Label({
  x,
  y,
  text,
  width = 340,
  size = 20,
  fill = INK,
  style,
}: {
  x: number;
  y: number;
  text: string;
  width?: number;
  size?: number;
  fill?: string;
  style?: React.CSSProperties;
}) {
  const font = fit(text, width, size);
  return (
    <text
      x={x}
      y={y + font * 0.35}
      textAnchor="middle"
      fontSize={font}
      fontWeight={800}
      fill={fill}
      style={style}
    >
      {text}
    </text>
  );
}
export function Pill({
  x,
  y,
  text,
  w = 120,
  h = 40,
  size = 20,
  fill = "#fff",
  style,
}: {
  x: number;
  y: number;
  text: string;
  w?: number;
  h?: number;
  size?: number;
  fill?: string;
  style?: React.CSSProperties;
}) {
  return (
    <g style={style}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(h / 2, 16)} fill={fill} />
      <Label x={x} y={y} text={text} width={w - 16} size={size} fill={DARK} />
    </g>
  );
}
/** Dark words at the foot of a scene. */
export function Result({ on, text, y = 278 }: { on: boolean; text?: string; y?: number }) {
  if (!text) return null;
  const w = Math.min(340, text.length * 11.5 + 34);
  return (
    <g style={show(on, 1.3)}>
      <rect x={180 - w / 2} y={y - 18} width={w} height={36} rx={18} fill={DARK} />
      <Label x={180} y={y} text={text} width={w - 24} size={19} fill="#fff" />
    </g>
  );
}

/** Substances one under the other, with the reagent beside each arrow. */
export function Steps({
  on,
  items,
  over,
}: Props & { items: string[]; over: string[] }) {
  const gap = items.length === 2 ? 150 : 112;
  const first = items.length === 2 ? 72 : 38;
  return (
    <Scene label={`${items.join(", then ")}. Reagents: ${over.join(", ")}.`}>
      {items.map((item, i) => (
        <g key={item} style={i ? show(on, 0.3 + i * 0.5) : undefined}>
          <Pill x={180} y={first + i * gap} text={item} w={300} h={50} size={24} fill={i ? COLOURS[i - 1] : "#fff"} />
        </g>
      ))}
      {over.map((reagent, i) => (
        <g key={reagent + i}>
          <Arrow from={[92, first + 32 + i * gap]} to={[92, first + gap - 32 + i * gap]} color={INK} size={6} />
          <Label x={222} y={first + gap / 2 + i * gap} text={reagent} width={228} size={20} />
        </g>
      ))}
    </Scene>
  );
}

/** One group leaves and another one takes its place. */
export function Swap({
  on,
  core,
  out,
  into,
  tag,
}: Props & { core: string; out: string; into: string; tag?: string }) {
  return (
    <Scene label={`${into} takes the place of ${out} on ${core}.`}>
      <path d="M130 140H236" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <Ball x={112} y={140} r={46} fill="#fff" ink={DARK}>
        {core}
      </Ball>
      <Ball x={248} y={140} r={36} fill={ROSE} ink={DARK} style={move(on, "none", "translate(66px,-88px)", 0.4)}>
        {out}
      </Ball>
      <Ball x={248} y={140} r={36} fill={MINT} ink={DARK} style={move(on, "translate(52px,96px)", "none", 0.6)}>
        {into}
      </Ball>
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Bars that grow to their real height. `size` is between 0 and 1. */
export function Bars({
  on,
  bars,
  tag,
}: Props & { bars: { label: string; size: number; value?: string; colour?: string }[]; tag?: string }) {
  const slot = 324 / bars.length;
  const base = tag ? 212 : 246;
  return (
    <Scene label={bars.map(({ label, value }) => `${label} ${value ?? ""}`).join(", ")}>
      {bars.map(({ label, size, value, colour }, i) => {
        const height = size * (base - 48);
        const x = 18 + slot * (i + 0.5);
        return (
          <g key={label}>
            <rect
              x={x - slot * 0.34}
              y={base - height}
              width={slot * 0.68}
              height={height}
              rx={7}
              fill={colour ?? COLOURS[i % COLOURS.length]}
              style={{
                ...move(on, `scaleY(${(0.2 / size).toFixed(3)})`, "scaleY(1)", 0.4 + i * 0.12),
                transformOrigin: `${x}px ${base}px`,
              }}
            />
            {value && (
              <Label x={x} y={base - height - 16} text={value} width={slot - 4} size={20} style={show(on, 1.2)} />
            )}
            <Label x={x} y={base + 20} text={label} width={slot - 6} size={19} />
          </g>
        );
      })}
      <path d={`M16 ${base + 3}H344`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Test tubes whose contents change colour or give a solid. */
export function Tubes({
  on,
  tubes,
  tag,
}: Props & {
  tubes: { label: string; before: string; after: string; solid?: string; word?: string }[];
  tag?: string;
}) {
  const slot = 330 / tubes.length;
  return (
    <Scene label={tubes.map(({ label, word }) => `${label}: ${word ?? "changes"}`).join(". ")}>
      {tubes.map(({ label, before, after, solid, word }, i) => {
        const x = 15 + slot * (i + 0.5);
        const liquid = `M${x - 25} 100H${x + 25}V186A25 25 0 0 1 ${x - 25} 186Z`;
        return (
          <g key={label}>
            <path d={`M${x - 28} 54H${x + 28}V186A28 28 0 0 1 ${x - 28} 186Z`} fill="#fff" fillOpacity={0.35} />
            <path d={liquid} fill={before} />
            <path d={liquid} fill={after} style={show(on, 0.7 + i * 0.25)} />
            {solid && (
              <g style={show(on, 1 + i * 0.25)}>
                {[-13, 0, 13, -6, 7].map((dx, k) => (
                  <circle key={k} cx={x + dx} cy={k > 2 ? 186 : 199 - Math.abs(dx) * 0.3} r={8} fill={solid} />
                ))}
              </g>
            )}
            <path d={`M${x - 36} 54H${x + 36}M${x - 28} 54V186A28 28 0 0 0 ${x + 28} 186V54`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            {word && <Pill x={x} y={24} text={word} w={slot - 12} h={34} size={18} style={show(on, 1.2 + i * 0.2)} />}
            <Label x={x} y={236} text={label} width={slot - 6} size={20} />
          </g>
        );
      })}
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Benzene ring. `at` lists the places that react, clockwise from the top. */
export function Ring({
  on,
  top,
  at,
  enter = "",
  tag,
}: Props & { top: string; at: number[]; enter?: string; tag?: string }) {
  // With entering groups the ring is smaller, so that they have room.
  const [middle, radius] = enter ? [140, 62] : [156, 72];
  const corner = (i: number, r = radius) => {
    const turn = ((i * 60 - 90) * Math.PI) / 180;
    return [180 + r * Math.cos(turn), middle + r * Math.sin(turn)];
  };
  const ring = [0, 1, 2, 3, 4, 5].map((i) => corner(i).map((v) => v.toFixed(1)).join(" "));
  return (
    <Scene label={`Benzene ring with ${top}. ${enter || "The group"} goes to the marked places.`}>
      <path d={`M180 ${middle - radius}V46`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`M${ring.join("L")}Z`} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={180} cy={middle} r={radius - 28} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="5 10" strokeLinecap="round" />
      <Pill x={180} y={27} text={top} w={Math.max(76, top.length * 14 + 24)} h={42} size={23} />
      {at.map((i, k) => {
        const [x, y] = corner(i, enter ? 95 : radius);
        const [a, b] = corner(i);
        return (
          <g key={i} style={show(on, 0.6 + k * 0.25)}>
            {enter && <path d={`M${a} ${b}L${x} ${y}`} stroke={INK} strokeWidth={6} />}
            <Ball x={x} y={y} r={enter ? 22 : 15} fill={SUN} ink={DARK}>
              {enter}
            </Ball>
          </g>
        );
      })}
      <Result on={on} text={tag} y={282} />
    </Scene>
  );
}

/** One idea with its kinds. */
export function Tree({
  on,
  root,
  items,
  tag,
}: Props & { root: string; items: string[]; tag?: string }) {
  const rows = items.length > 3 ? 2 : 1;
  const perRow = Math.ceil(items.length / rows);
  const place = (i: number) => {
    const row = Math.floor(i / perRow);
    const slot = 348 / Math.min(perRow, items.length - row * perRow);
    return {
      slot,
      x: 6 + slot * ((i % perRow) + 0.5),
      y: rows === 1 ? 170 : 138 + row * 78,
    };
  };
  return (
    <Scene label={`${root}: ${items.join(", ")}.`}>
      {/* First all lines, so that none of them runs over a word. */}
      {items.map((item, i) => {
        const { x, y } = place(i);
        return (
          <path
            key={item}
            d={`M180 60C180 ${y - 60} ${x} ${y - 70} ${x} ${y - 24}`}
            fill="none"
            stroke={INK}
            strokeWidth={5}
            strokeOpacity={0.7}
            style={show(on, 0.4 + i * 0.2)}
          />
        );
      })}
      {items.map((item, i) => {
        const { x, y, slot } = place(i);
        return (
          <Pill key={item} x={x} y={y} text={item} w={slot - 10} h={rows === 1 ? 62 : 50} size={20} fill={COLOURS[i % COLOURS.length]} style={show(on, 0.4 + i * 0.2)} />
        );
      })}
      <Pill x={180} y={38} text={root} w={Math.min(320, root.length * 15 + 44)} h={50} size={24} />
      <Result on={on} text={tag} />
    </Scene>
  );
}

/** Two things side by side with a sign between them. */
export function Versus({
  on,
  a,
  b,
  sign,
  tag,
}: Props & { a: [string, string]; b: [string, string]; sign: string; tag?: string }) {
  return (
    <Scene label={`${a.join(" ")} ${sign} ${b.join(" ")}`}>
      {[a, b].map(([big, small], i) => {
        const x = 92 + i * 176;
        return (
          <g key={big + i} style={move(on, `translateY(${i ? -12 : 12}px)`, "none", 0.4)}>
            <rect x={x - 80} y={56} width={160} height={164} rx={22} fill={i ? MINT : SUN} />
            <Label x={x} y={108} text={big} width={100} size={42} fill={DARK} />
            <Label x={x} y={184} text={small} width={144} size={20} fill={DARK} />
          </g>
        );
      })}
      <g style={show(on, 1)}>
        <circle cx={180} cy={138} r={27} fill={DARK} />
        <Label x={180} y={137} text={sign} width={48} size={30} fill="#fff" />
      </g>
      <Result on={on} text={tag} y={262} />
    </Scene>
  );
}

/** Crystal field: five d orbitals split into two groups. */
export function Splitting({
  on,
  low,
  high,
  electrons,
  tag,
}: Props & {
  /** Names of the lower and the upper group. */
  low: string;
  high: string;
  /** Electrons in each orbital: three or two low ones first. */
  electrons: number[];
  tag?: string;
}) {
  const lower = low.startsWith("t") ? 3 : 2;
  return (
    <Scene label={`Five orbitals split into ${low} below and ${high} above.`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const isLow = i < lower;
        const count = isLow ? lower : 5 - lower;
        const k = isLow ? i : i - lower;
        const x = 196 + (k - (count - 1) / 2) * 62;
        const y = isLow ? 206 : 70;
        return (
          <g key={i} style={move(on, `translateY(${isLow ? -66 : 70}px) translateX(${(i - 2) * 30 - (k - (count - 1) / 2) * 30}px)`, "none", 0.4)}>
            <path d={`M${x - 24} ${y}H${x + 24}`} stroke={isLow ? MINT : SUN} strokeWidth={9} strokeLinecap="round" />
            <g style={show(on, 1.1 + i * 0.1)}>
              {electrons[i] > 0 && <Arrow from={[x - (electrons[i] > 1 ? 9 : 0), y - 8]} to={[x - (electrons[i] > 1 ? 9 : 0), y - 40]} color={INK} size={4} />}
              {electrons[i] > 1 && <Arrow from={[x + 9, y - 40]} to={[x + 9, y - 8]} color={INK} size={4} />}
            </g>
          </g>
        );
      })}
      <g style={show(on, 1)}>
        <Label x={52} y={70} text={high} size={26} />
        <Label x={52} y={206} text={low} size={26} />
        <Arrow from={[330, 196]} to={[330, 82]} color={INK} size={4} />
        <Label x={312} y={138} text="Δ" size={28} />
      </g>
      <Result on={on} text={tag} y={266} />
    </Scene>
  );
}

const SHAPES = {
  octahedral: [
    [180, 38],
    [180, 238],
    [92, 108],
    [268, 108],
    [92, 172],
    [268, 172],
  ],
  tetrahedral: [
    [180, 38],
    [84, 196],
    [276, 196],
    [204, 226],
  ],
  square: [
    [100, 72],
    [260, 72],
    [100, 208],
    [260, 208],
  ],
} as const;
/** Ligands come to the metal and stay around it. */
export function Complex({
  on,
  metal,
  ligand,
  shape,
  tag,
}: Props & {
  metal: string;
  ligand: string | string[];
  shape: keyof typeof SHAPES;
  tag?: string;
}) {
  return (
    <Scene label={`${SHAPES[shape].length} ligands around ${metal}: ${shape}.`}>
      {SHAPES[shape].map(([x, y], i) => {
        const name = typeof ligand === "string" ? ligand : ligand[i];
        return (
          <g key={i}>
            <path d={`M180 140L${x} ${y}`} stroke={INK} strokeWidth={6} strokeLinecap="round" style={show(on, 1)} />
            <Ball x={x} y={y} r={25} fill={typeof ligand !== "string" && name !== ligand[0] ? ROSE : MINT} ink={DARK} style={move(on, `translate(${((x - 180) * 0.22).toFixed(0)}px,${((y - 140) * 0.14).toFixed(0)}px)`, "none", 0.4)}>
              {name}
            </Ball>
          </g>
        );
      })}
      <Ball x={180} y={140} r={36} fill={SUN} ink={DARK}>
        {metal}
      </Ball>
      <Result on={on} text={tag} y={282} />
    </Scene>
  );
}

/** Beads that join into one chain. */
export function Chain({
  on,
  beads,
  tag,
}: Props & { beads: string[]; tag?: string }) {
  const slot = 330 / beads.length;
  return (
    <Scene label={`Units ${beads.join(", ")} join into a chain.`}>
      <path
        d={beads.map((_, i) => `${i ? "L" : "M"}${15 + slot * (i + 0.5)} ${i % 2 ? 176 : 116}`).join("")}
        fill="none"
        stroke={INK}
        strokeWidth={8}
        strokeLinejoin="round"
        style={draw(on, 520, 0.7)}
      />
      {beads.map((bead, i) => (
        <Ball
          key={i}
          x={15 + slot * (i + 0.5)}
          y={i % 2 ? 176 : 116}
          r={Math.min(36, slot * 0.46)}
          fill={COLOURS[i % COLOURS.length]}
          ink={DARK}
          style={move(on, `translateY(${i % 2 ? 42 : -42}px)`, "none", 0.4)}
        >
          {bead}
        </Ball>
      ))}
      <Result on={on} text={tag} y={266} />
    </Scene>
  );
}

/** A molecule and its mirror image. */
export function Mirror({
  on,
  groups,
  tag,
}: Props & { groups: [string, string, string, string]; tag?: string }) {
  const half = (side: 1 | -1) =>
    [
      [0, -76],
      [side * 58, 6],
      [side * -40, 40],
      [side * 16, 66],
    ].map(([dx, dy], i) => {
      const x = 180 + side * 92 + dx;
      const y = 128 + dy;
      return (
        <g key={i}>
          <path d={`M${180 + side * 92} 128L${x} ${y}`} stroke={INK} strokeWidth={6} />
          <Ball x={x} y={y} r={21} fill={COLOURS[i]} ink={DARK}>
            {groups[i]}
          </Ball>
        </g>
      );
    });
  return (
    <Scene label="A molecule with four different groups and its mirror image.">
      {half(-1)}
      <Ball x={88} y={128} r={17} fill="#fff" ink={DARK}>
        C
      </Ball>
      <path d="M180 26V238" stroke={INK} strokeWidth={5} strokeDasharray="3 12" strokeLinecap="round" />
      <g style={show(on, 0.7)}>
        {half(1)}
        <Ball x={272} y={128} r={17} fill="#fff" ink={DARK}>
          C
        </Ball>
      </g>
      <Result on={on} text={tag} y={272} />
    </Scene>
  );
}

/** A nucleophile goes to the carbon of C=O. */
export function Attack({
  on,
  nu,
  tag,
}: Props & { nu: string; tag?: string }) {
  return (
    <Scene label={`${nu} attacks the carbon of a carbonyl group.`}>
      <path d="M166 132H270M166 154H270" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <Ball x={154} y={143} r={36} fill="#fff" ink={DARK}>
        C
      </Ball>
      <Ball x={282} y={143} r={36} fill={ROSE} ink={DARK}>
        O
      </Ball>
      <Label x={154} y={88} text="δ+" size={26} />
      <Label x={282} y={88} text="δ−" size={26} />
      <Ball x={92} y={216} r={33} fill={MINT} ink={DARK} style={move(on, "translate(-46px,38px)", "none", 0.5)}>
        {nu}
      </Ball>
      <g style={show(on, 0.9)}>
        <path d="M62 178Q74 126 110 132M98 122 112 132 100 144" fill="none" stroke={SUN} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Result on={on} text={tag} y={276} />
    </Scene>
  );
}

/** A key that fits one lock: enzyme and substrate. */
export function LockAndKey({ on, tag }: Props & { tag?: string }) {
  return (
    <Scene label="A substrate fits into the active site of an enzyme and leaves as two products.">
      <path d="M64 116Q64 86 96 86H132V122Q132 146 156 146H204Q228 146 228 122V86H264Q296 86 296 116V196Q296 230 262 230H98Q64 230 64 196Z" fill={MINT} />
      <g style={move(on, "translateY(-72px)", "none", 0.4)}>
        <path d="M138 78H222V122Q222 140 204 140H156Q138 140 138 122Z" fill={SUN} />
        <Label x={180} y={104} text="substrate" width={78} size={18} fill={DARK} />
      </g>
      <Label x={180} y={192} text="enzyme" size={28} fill={DARK} />
      <Result on={on} text={tag} y={268} />
    </Scene>
  );
}

/** Two strands of DNA with their base pairs. */
export function Helix({ on, tag }: Props & { tag?: string }) {
  const pairs = ["A T", "G C", "T A", "C G"];
  return (
    <Scene label="Double helix with the base pairs A–T and G–C.">
      {pairs.map((pair, i) => {
        const y = 48 + i * 54;
        return (
          <g key={pair} style={show(on, 0.4 + i * 0.2)}>
            <rect x={102} y={y - 15} width={76} height={30} rx={8} fill={i % 2 ? SKY : SUN} />
            <rect x={182} y={y - 15} width={76} height={30} rx={8} fill={i % 2 ? MINT : ROSE} />
            <Label x={140} y={y} text={pair[0]} size={21} fill={DARK} />
            <Label x={220} y={y} text={pair[2]} size={21} fill={DARK} />
          </g>
        );
      })}
      <path d="M96 20Q76 58 96 96T96 172 96 236M264 20Q284 58 264 96T264 172 264 236" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <Result on={on} text={tag} y={272} />
    </Scene>
  );
}

/** Two beakers with few and many particles. */
export function TwoBeakers({
  on,
  words,
  tag,
}: Props & { words: [string, string]; tag?: string }) {
  const dots = (x: number, count: number) =>
    Array.from({ length: count }, (_, i) => (
      <circle key={i} className={css.bob} style={{ animationDelay: `${-i * 0.4}s` }} cx={x + 24 + (i % 4) * 28} cy={158 + Math.floor(i / 4) * 28} r={8} fill={SUN} />
    ));
  return (
    <Scene label={`Two beakers, ${words[0]} and ${words[1]}, joined by a wire.`}>
      <path d="M86 150V44H274V150" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Beaker x={22} y={112} w={130} h={128} liquid="#3E8FD8" level={96} edge={INK}>
        {dots(22, 3)}
      </Beaker>
      <Beaker x={208} y={112} w={130} h={128} liquid="#1D5FA8" level={96} edge={INK}>
        {dots(208, 11)}
      </Beaker>
      <rect x={78} y={96} width={16} height={92} rx={4} fill="#C9CEDA" />
      <rect x={266} y={96} width={16} height={92} rx={4} fill="#C9CEDA" />
      <g style={show(on, 0.7)}>
        <Arrow from={[128, 44]} to={[238, 44]} color={SUN} size={7} />
        <Label x={180} y={20} text="e⁻" size={24} />
      </g>
      <Label x={87} y={256} text={words[0]} width={140} size={18} style={show(on, 0.9)} />
      <Label x={273} y={256} text={words[1]} width={140} size={18} style={show(on, 0.9)} />
      <Result on={on} text={tag} y={288} />
    </Scene>
  );
}

/** Object of the rack that fills up when the card is known. */
export const shapeToken = (path: string) =>
  function ChapterToken({ full, color }: { full: boolean; color: string }) {
    const id = useId();
    return (
      <svg viewBox="0 0 24 38" className="h-full w-full" aria-hidden>
        <clipPath id={id}>
          <path d={path} />
        </clipPath>
        <path d={path} fill="#fff" />
        <rect
          width={24}
          height={38}
          fill={color}
          clipPath={`url(#${id})`}
          style={{
            opacity: full ? 1 : 0.32,
            transition: "opacity .5s ease",
          }}
        />
        <path d={path} fill="none" stroke="#3A3A44" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    );
  };
