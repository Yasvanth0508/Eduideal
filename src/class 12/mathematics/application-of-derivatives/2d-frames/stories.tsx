import React from "react";
import {
  Arrow,
  Bubble,
  num,
  Outdoors,
  Person,
  px,
  Tag,
  type Story,
} from "../../shared/frames";
import { Split, useLook } from "../../shared/device";

/* ---------- Rectangle ---------- */

/** Length x shrinks 5 cm per minute, width y grows 4 cm per minute. */
function Screen({ v: t }: { v: number }) {
  const { phone } = useLook();
  const k = 25;
  const [x0, y0] = [186, 336];
  const [x, y] = [8 - 5 * t, 6 + 4 * t];
  const [w, h] = [x * k, y * k];
  const [lost, won] = [Math.min(w, 0.9 * k), 0.72 * k];
  return (
    <>
      <rect width="640" height="380" fill="#EDE9FE" />
      <circle cx="560" cy="70" r="90" fill="#DDD6FE" />
      <circle cx="60" cy="40" r="60" fill="#DDD6FE" />
      <rect y="336" width="640" height="44" fill="#6D5BA8" />
      <defs>
        <linearGradient id="screen-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect
        x={x0}
        y={px(y0 - h - won)}
        width={px(w)}
        height={px(won)}
        fill="#22C55E"
        opacity="0.75"
      />
      <rect
        x={x0}
        y={px(y0 - h)}
        width={px(w)}
        height={px(h)}
        fill="url(#screen-fill)"
        stroke="#1E3A8A"
        strokeWidth="4"
      />
      {Array.from({ length: Math.ceil(x) - 1 }, (_, i) => (
        <line
          key={`x${i}`}
          x1={x0 + (i + 1) * k}
          x2={x0 + (i + 1) * k}
          y1={px(y0 - h)}
          y2={y0}
          stroke="#fff"
          opacity="0.32"
        />
      ))}
      {Array.from({ length: Math.ceil(y) - 1 }, (_, i) => (
        <line
          key={`y${i}`}
          x1={x0}
          x2={px(x0 + w)}
          y1={y0 - (i + 1) * k}
          y2={y0 - (i + 1) * k}
          stroke="#fff"
          opacity="0.32"
        />
      ))}
      <rect
        x={px(x0 + w - lost)}
        y={px(y0 - h)}
        width={px(lost)}
        height={px(h)}
        fill="#EF4444"
        opacity="0.6"
      />
      <Arrow
        from={[x0 + w / 2, y0 - h - won - 2]}
        to={[x0 + w / 2, y0 - h - won - 42]}
        color="#16A34A"
      />
      <Tag x={x0 + w / 2} y={358}>{`x = ${num(x, 1)} cm`}</Tag>
      <Tag x={x0 - 44} y={y0 - h / 2}>{`y = ${num(y, 1)}`}</Tag>
      <Person
        x={x0 + w + 62}
        y={336}
        shirt="#EF4444"
        flip
        right={86}
        left={70}
      />
      <Arrow from={[x0 + w + 62, 358]} to={[x0 + w + 8, 358]} color="#EF4444" />
      {!phone && (
        <Person x={62} y={336} girl shirt="#16A34A" left={14} right={40} />
      )}
      <Bubble
        x={10}
        y={86}
        to={[62, 198]}
        lines={
          t < 0
            ? ["Getting shorter", "but taller"]
            : t > 0.05
              ? ["Now the red", "side wins"]
              : ["Look now!"]
        }
      />
    </>
  );
}
export const screen: Story = {
  title: "A rectangle gets shorter and wider at the same time",
  control: {
    id: "t",
    label: "Time",
    unit: "min",
    min: -0.9,
    max: 0.8,
    step: 0.05,
    initial: -0.6,
    display: (t) => num(t, 2),
  },
  readouts: (t) => {
    const [x, y] = [8 - 5 * t, 6 + 4 * t];
    return [
      ["Perimeter 2(x + y)", `${num(2 * (x + y), 1)} cm`],
      ["Area xy", `${num(x * y, 1)} cm²`],
      ["dA/dt = 4x − 5y", `${num(4 * x - 5 * y, 1)} cm²/min`],
    ];
  },
  scene: Screen,
  phone: { view: [80, 26, 552, 354], text: 1.4 },
  caption: (t) => {
    const [won, lost] = [4 * (8 - 5 * t), 5 * (6 + 4 * t)];
    return `Green comes in on top: ${num(won, 1)} cm² per minute. Red goes away at the side: ${num(lost, 1)} cm² per minute.`;
  },
};

/* ---------- Ladder ---------- */

function Ladder({ v: x }: { v: number }) {
  const k = 47;
  const [wall, floor] = [176, 334];
  const y = Math.sqrt(Math.max(0, 25 - x * x));
  const [fx, fy, tx, ty] = [wall + x * k, floor, wall, floor - y * k];
  const [ux, uy] = [(tx - fx) / (5 * k), (ty - fy) / (5 * k)];
  const [nx, ny] = [-uy * 7, ux * 7];
  const drop = Math.min(120, (x / Math.max(y, 0.05)) * 46);
  return (
    <>
      <Outdoors ground={floor} id="ladder" />
      <rect y="66" width={wall} height={floor - 66} fill="#D9653F" />
      {Array.from({ length: 14 }, (_, r) => (
        <g key={r} stroke="#F3B79E" strokeWidth="2">
          <line x1="0" x2={wall} y1={66 + r * 20} y2={66 + r * 20} />
          {Array.from({ length: 5 }, (_, c) => {
            const at = c * 44 + (r % 2 ? 22 : 0);
            return at < wall && r < 13 ? (
              <line key={c} x1={at} x2={at} y1={66 + r * 20} y2={86 + r * 20} />
            ) : null;
          })}
        </g>
      ))}
      <path d={`M-10 70L${wall / 2} 8L${wall + 16} 70Z`} fill="#7F1D1D" />
      <rect
        x="44"
        y="118"
        width="74"
        height="70"
        rx="4"
        fill="#FDE68A"
        stroke="#fff"
        strokeWidth="6"
      />
      <path d="M81 118V188M44 153H118" stroke="#fff" strokeWidth="5" />
      <rect x="50" y="244" width="60" height="90" rx="4" fill="#92400E" />
      <circle cx="99" cy="292" r="4" fill="#FDE68A" />
      <g stroke="#C0222E" strokeWidth="2.5" strokeDasharray="6 6">
        <line x1={wall} y1={floor + 2} x2={px(fx)} y2={floor + 2} />
        <line x1={wall + 2} y1={floor} x2={wall + 2} y2={px(ty)} />
      </g>
      <g stroke="#F59E0B" strokeWidth="7" strokeLinecap="round">
        <line
          x1={px(fx + nx)}
          y1={px(fy + ny - 4)}
          x2={px(tx + nx + 6)}
          y2={px(ty + ny)}
        />
        <line
          x1={px(fx - nx)}
          y1={px(fy - ny - 4)}
          x2={px(tx - nx + 6)}
          y2={px(ty - ny)}
        />
        {Array.from({ length: 11 }, (_, i) => {
          const s = ((i + 0.6) / 11.4) * 5 * k;
          const [rx, ry] = [fx + ux * s + 2, fy + uy * s - 3];
          return (
            <line
              key={i}
              x1={px(rx + nx)}
              y1={px(ry + ny)}
              x2={px(rx - nx)}
              y2={px(ry - ny)}
              strokeWidth="5"
              stroke="#FBBF24"
            />
          );
        })}
      </g>
      {/* A cat sits on the top and goes down with the ladder. */}
      <g transform={`translate(${wall + 14} ${px(ty - 14)})`}>
        <ellipse rx="16" ry="11" fill="#334155" />
        <circle cx="14" cy="-11" r="9" fill="#334155" />
        <path d="M7 -17L9 -27L14 -19ZM15 -19L21 -26L22 -15Z" fill="#334155" />
        <circle cx="12" cy="-12" r="1.8" fill="#FDE047" />
        <circle cx="18" cy="-12" r="1.8" fill="#FDE047" />
        <path
          d="M-14 2Q-28 -4 -22 -18"
          fill="none"
          stroke="#334155"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
      <Arrow
        from={[wall + 52, ty]}
        to={[wall + 52, Math.min(floor - 4, ty + drop)]}
        color="#2563EB"
        width={6}
      />
      <path
        d={`M${px(fx + 6)} ${floor - 10}L${px(fx + 86)} ${floor - 58}`}
        stroke="#78350F"
        strokeWidth="4"
      />
      <Arrow
        from={[fx + 10, floor + 26]}
        to={[fx + 60, floor + 26]}
        color="#C0222E"
        width={6}
      />
      <Person
        x={fx + 118}
        y={floor + 6}
        size={1.05}
        shirt="#2563EB"
        left={64}
        right={50}
      />
      <Tag x={(wall + fx) / 2} y={floor + 27}>{`x = ${num(x, 1)} m`}</Tag>
      <Tag
        x={wall - 52}
        y={floor - Math.max(26, (y * k) / 2)}
        color="#2563EB"
      >{`y = ${num(y, 2)} m`}</Tag>
      <Tag x={(fx + tx) / 2 + 48} y={(fy + ty) / 2 - 22} color="#F59E0B">
        5 m
      </Tag>
      <Bubble
        x={330}
        y={20}
        to={[356, 74]}
        lines={
          x < 3
            ? ["The foot moves 2 cm/s,", "the top falls slowly"]
            : ["Now the top", "falls much faster!"]
        }
      />
    </>
  );
}
export const ladder: Story = {
  title: "A boy pulls the foot of a ladder away from the wall",
  control: {
    id: "x",
    label: "Foot of the ladder from the wall",
    unit: "m",
    min: 0.5,
    max: 4.9,
    step: 0.05,
    initial: 1.5,
  },
  readouts: (x) => {
    const y = Math.sqrt(25 - x * x);
    return [
      ["Height y = √(25 − x²)", `${num(y, 2)} m`],
      ["Foot moves out", "2 cm/s"],
      ["Top moves down (x/y) × 2", `${num((2 * x) / y, 2)} cm/s`],
    ];
  },
  scene: Ladder,
  phone: { view: [60, 60, 512, 320], text: 1.35 },
  caption: (x) =>
    x < 3
      ? "He pulls the foot 2 cm each second. The top still moves down slowly."
      : "The foot moves as before, but now the top falls much faster.",
};

/* ---------- Roller coaster on y = (x³ + 2)/6 ---------- */

const height = (x: number) => (x ** 3 + 2) / 6;
function Coaster({ v: x }: { v: number }) {
  const { text } = useLook();
  const X = (a: number) => 330 + a * 54;
  const Y = (b: number) => 196 - b * 7.6;
  const y = height(x);
  const slope = (x * x) / 2;
  const track = Array.from({ length: 101 }, (_, i) => -5 + i / 10);
  const angle = (Math.atan((slope * 7.6) / 54) * 180) / Math.PI;
  const hit = Math.abs(Math.abs(x) - 4) < 0.08;
  const [dx, dy] = [38, (38 / 54) * slope * 7.6];
  return (
    <>
      <Outdoors ground={352} id="coaster" />
      <g stroke="#CBD5E1" strokeWidth="1.2">
        {[-4, -2, 2, 4].map((a) => (
          <line key={a} x1={X(a)} x2={X(a)} y1="26" y2="352" />
        ))}
      </g>
      {track
        .filter((_, i) => i % 6 === 0)
        .map((a) => (
          <line
            key={a}
            x1={px(X(a))}
            x2={px(X(a))}
            y1={px(Y(height(a)))}
            y2="352"
            stroke="#94A3B8"
            strokeWidth="4"
          />
        ))}
      <g stroke="#475569" strokeWidth="2">
        <line x1="40" x2="620" y1={Y(0)} y2={Y(0)} />
        <line x1={X(0)} x2={X(0)} y1="20" y2="360" />
      </g>
      <g fontSize="13" fontWeight="600" fill="#334155">
        {[-4, -2, 2, 4].map((a) => (
          <text key={a} x={X(a)} y={Y(0) + 17} textAnchor="middle">
            {num(a)}
          </text>
        ))}
        <text x="624" y={Y(0) + 5}>
          x
        </text>
        <text x={X(0) + 8} y="26">
          y
        </text>
      </g>
      {["#7F1D1D", "#EF4444"].map((color, i) => (
        <polyline
          key={color}
          points={track.map((a) => `${px(X(a))},${px(Y(height(a)))}`).join(" ")}
          fill="none"
          stroke={color}
          strokeWidth={i ? 6 : 11}
          strokeLinejoin="round"
        />
      ))}
      {[4, -4].map((a) => (
        <g key={a} transform={`translate(${X(a)} ${px(Y(height(a)))})`}>
          <circle
            r="15"
            fill="#FACC15"
            opacity={hit && Math.sign(x) === Math.sign(a) ? 0.9 : 0.35}
          />
          <path
            d="M0 -10L3 -3L10 -3L4.5 1.5L6.5 9L0 4.5L-6.5 9L-4.5 1.5L-10 -3L-3 -3Z"
            fill="#B45309"
          />
        </g>
      ))}
      <Arrow from={[X(x), Y(y)]} to={[X(x) + dx, Y(y)]} color="#2563EB" />
      <Arrow
        from={[X(x) + dx, Y(y)]}
        to={[X(x) + dx, Y(y) - dy]}
        color="#16A34A"
      />
      <g transform={`translate(${px(X(x))} ${px(Y(y))}) rotate(${px(-angle)})`}>
        <circle cx="-3" cy="-29" r="9" fill="#E0A878" />
        <path
          d="M-13 -30Q-12 -42 -2 -41Q9 -40 7 -29Q0 -36 -13 -30Z"
          fill="#2B211C"
        />
        <path
          d="M-24 -20H20Q28 -20 26 -8L24 -4H-22Z"
          fill="#2563EB"
          stroke="#1E3A8A"
          strokeWidth="2"
        />
        <circle cx="-13" cy="-2" r="6" fill="#1E293B" />
        <circle cx="14" cy="-2" r="6" fill="#1E293B" />
      </g>
      <Tag
        x={X(x) + (x > 2.6 ? -70 : 66)}
        y={Y(y) - 52 * (text > 1 ? 1.35 : 1)}
      >{`(${num(x, 1)}, ${num(y, 1)})`}</Tag>
      <Bubble
        x={18}
        y={24}
        to={hit ? [330, 24] : [120, 100]}
        lines={
          hit
            ? ["Here y changes exactly", "8 times as fast as x!"]
            : [`y changes ${num(slope, 1)} times`, "as fast as x"]
        }
      />
    </>
  );
}
export const coaster: Story = {
  title: "A car runs on the curve 6y = x³ + 2",
  control: {
    id: "x",
    label: "Position x",
    min: -5,
    max: 5,
    step: 0.1,
    initial: 1,
  },
  readouts: (x) => [
    ["y = (x³ + 2)/6", num(height(x), 2)],
    ["dy/dt ÷ dx/dt = x²/2", num((x * x) / 2, 2)],
  ],
  scene: Coaster,
  phone: { view: [30, 14, 600, 360], text: 1.6 },
  caption: (x) =>
    Math.abs(Math.abs(x) - 4) < 0.08
      ? "Here y changes exactly 8 times as fast as x. This is the point we look for."
      : `Blue: one step along x. Green: how much y changes. Here y changes ${num((x * x) / 2, 1)} times as fast as x.`,
};

/* ---------- Cost and revenue ---------- */

const TOYS = ["#EF4444", "#F59E0B", "#22C55E", "#38BDF8", "#A855F7"];
function money({
  title,
  factory,
  most,
  start,
  name,
  total,
  rate,
}: {
  title: string;
  factory: boolean;
  most: number;
  start: number;
  name: string;
  total: (x: number) => number;
  rate: (x: number) => number;
}): Story {
  const id = `${name}-${most}`;
  function Shop({ v: x }: { v: number }) {
    const [left, right, top, floor] = [386, 612, 74, 300];
    const low = total(0) * 0.92;
    const high = total(most);
    const X = (a: number) => left + ((right - left) * a) / most;
    const Y = (b: number) => floor - ((floor - top) * (b - low)) / (high - low);
    const units = Math.round(x);
    const slope = rate(x);
    const reach = most * 0.24;
    const curve = Array.from({ length: 41 }, (_, i) => (most * i) / 40);
    return (
      <Split
        from={0}
        to={[358, 42]}
        below={[40, 394]}
        left={
          <>
            <rect
              width="640"
              height="380"
              fill={factory ? "#E0F2FE" : "#FEF3C7"}
            />
            <rect
              y="318"
              width="640"
              height="62"
              fill={factory ? "#64748B" : "#D9A05B"}
            />
            {factory ? (
              <g>
                <path
                  d="M0 70L60 36V70L120 36V70L180 36V70L240 36V70L300 36V70H346V96H0Z"
                  fill="#94A3B8"
                />
                <rect
                  x="8"
                  y="252"
                  width="332"
                  height="22"
                  rx="11"
                  fill="#334155"
                />
                {Array.from({ length: 11 }, (_, i) => (
                  <circle
                    key={i}
                    cx={24 + i * 30}
                    cy="263"
                    r="7"
                    fill="#94A3B8"
                  />
                ))}
                <path
                  d="M22 274V320M326 274V320"
                  stroke="#475569"
                  strokeWidth="10"
                />
              </g>
            ) : (
              <g>
                <path d="M0 26H346V66H0Z" fill="#C0222E" />
                {Array.from({ length: 6 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${i * 58} 66h58q-29 34 -58 0Z`}
                    fill={i % 2 ? "#fff" : "#EF4444"}
                  />
                ))}
                <rect
                  x="8"
                  y="252"
                  width="332"
                  height="70"
                  rx="6"
                  fill="#92400E"
                />
                <rect
                  x="8"
                  y="244"
                  width="332"
                  height="14"
                  rx="6"
                  fill="#B45309"
                />
              </g>
            )}
            {/* Every unit is one toy box. */}
            {Array.from({ length: units }, (_, i) => {
              const [c, r] = [i % 5, Math.floor(i / 5)];
              return (
                <g
                  key={i}
                  transform={`translate(${141 + c * 40} ${(factory ? 218 : 210) - r * 35})`}
                >
                  <rect
                    width="34"
                    height="32"
                    rx="4"
                    fill={TOYS[(c + r) % 5]}
                    stroke="#1E293B"
                    strokeOpacity="0.25"
                    strokeWidth="2"
                  />
                  <path
                    d="M17 0V32M0 13H34"
                    stroke="#fff"
                    strokeWidth="4"
                    opacity="0.85"
                  />
                </g>
              );
            })}
            <Person
              x={66}
              y={344}
              size={1.12}
              girl={!factory}
              shirt={factory ? "#F59E0B" : "#2563EB"}
              right={74}
              left={20}
            />
            <Tag x={232} y={300}>{`x = ${num(x, 1)} units`}</Tag>
            <Bubble
              x={14}
              y={104}
              to={[64, 190]}
              lines={["One more unit:", `about ₹ ${num(slope, 2)}`]}
            />
          </>
        }
        right={
          <>
            <rect
              x="358"
              y="42"
              width="272"
              height="286"
              rx="14"
              fill="#fff"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <path
              d={`M${left} ${top - 6}V${floor}H${right + 6}`}
              fill="none"
              stroke="#475569"
              strokeWidth="2.5"
            />
            <polyline
              points={curve
                .map((a) => `${px(X(a))},${px(Y(total(a)))}`)
                .join(" ")}
              fill="none"
              stroke="#2563EB"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line
              x1={px(X(x - reach))}
              y1={px(Y(total(x) - slope * reach))}
              x2={px(X(x + reach))}
              y2={px(Y(total(x) + slope * reach))}
              stroke="#C0222E"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle
              cx={px(X(x))}
              cy={px(Y(total(x)))}
              r="8"
              fill="#FACC15"
              stroke="#1E293B"
              strokeWidth="2.5"
            />
            <text
              x={left - 6}
              y="62"
              fontSize="13"
              fontWeight="700"
              fill="#334155"
            >
              {name}(x) in ₹
            </text>
            <text
              x={right}
              y={floor + 18}
              textAnchor="end"
              fontSize="13"
              fontWeight="700"
              fill="#334155"
            >
              units x
            </text>
          </>
        }
      />
    );
  }
  Shop.displayName = id;
  return {
    title,
    control: {
      id: "x",
      label: factory ? "Units produced" : "Units sold",
      min: 0,
      max: most,
      step: 1,
      initial: start,
    },
    readouts: (x) => [
      [
        factory ? "Total cost C(x)" : "Total revenue R(x)",
        `₹ ${num(total(x), 2)}`,
      ],
      [
        factory ? "Marginal cost dC/dx" : "Marginal revenue dR/dx",
        `₹ ${num(rate(x), 3)}`,
      ],
    ],
    scene: Shop,
    phone: { view: [0, 0, 352, 692] },
    caption: (x) =>
      `Red line: at ${num(x, 0)} units, one more unit ${factory ? "costs" : "brings in"} about ₹ ${num(rate(x), 2)} more.`,
  };
}
export const factory = money({
  title: "A toy factory: the slope of the cost curve is the marginal cost",
  factory: true,
  most: 20,
  start: 6,
  name: "C",
  total: (x) => 0.007 * x ** 3 - 0.003 * x ** 2 + 15 * x + 4000,
  rate: (x) => 0.021 * x ** 2 - 0.006 * x + 15,
});
export const shop = money({
  title: "A toy shop: the slope of the revenue curve is the marginal revenue",
  factory: false,
  most: 10,
  start: 3,
  name: "R",
  total: (x) => 13 * x ** 2 + 26 * x + 15,
  rate: (x) => 26 * x + 26,
});
export const shopTwo = money({
  title:
    "Another toy shop: the slope of the revenue curve is the marginal revenue",
  factory: false,
  most: 20,
  start: 5,
  name: "R",
  total: (x) => 3 * x ** 2 + 36 * x + 5,
  rate: (x) => 6 * x + 36,
});
