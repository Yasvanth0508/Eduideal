import React from "react";
import {
  Bubble,
  num,
  Outdoors,
  Person,
  px,
  Tag,
  type Story,
} from "../../shared/frames";
import { useLook } from "../../shared/device";

const PI = Math.PI;

/** A stone falls into a lake. */
function Pond({ v: r }: { v: number }) {
  const { phone } = useLook();
  const [cx, cy, k, tilt] = [392, 262, 15, 0.42];
  const far = r * k;
  const rings = Array.from({ length: 6 }, (_, i) => far - i * 27).filter(
    (x) => x > 6,
  );
  const band = 0.7 * k;
  return (
    <>
      <Outdoors ground={150} id="pond" />
      <defs>
        <radialGradient id="pond-water">
          <stop offset="0" stopColor="#5CC3F2" />
          <stop offset="1" stopColor="#1E86C9" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy + 4} rx="244" ry="108" fill="#D9B77A" />
      <ellipse cx={cx} cy={cy} rx="234" ry="100" fill="url(#pond-water)" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={px(far + band)}
        ry={px((far + band) * tilt)}
        fill="#FACC15"
        opacity={r > 0.4 ? 0.85 : 0}
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={px(far)}
        ry={px(far * tilt)}
        fill="#8FE0FF"
      />
      {rings.map((x, i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={px(x)}
          ry={px(x * tilt)}
          fill="none"
          stroke="#fff"
          strokeWidth={px(4 - i * 0.5)}
          opacity={px(0.95 - i * 0.14)}
        />
      ))}
      {[
        [602, 170],
        [22, 200],
        [560, 158],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-5" y="-14" width="10" height="28" fill="#8A5A33" />
          <circle cy="-32" r="24" fill="#3C9A4B" />
          <circle cx="-9" cy="-40" r="13" fill="#57B65E" />
        </g>
      ))}
      <ellipse cx={cx} cy={cy - 2} rx="8" ry="6" fill="#475569" />
      {r > 0.6 && (
        <g>
          <line
            x1={cx}
            y1={cy}
            x2={px(cx + far)}
            y2={cy}
            stroke="#C0222E"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <Tag x={cx + far / 2} y={cy + 24}>{`r = ${num(r, 1)} cm`}</Tag>
        </g>
      )}
      {!phone && (
        <Person
          x={92}
          y={352}
          size={1.12}
          shirt="#2563EB"
          left={25}
          right={118}
        />
      )}
      <Bubble
        x={10}
        y={62}
        to={[84, 196]}
        lines={
          r < 0.5 ? ["Watch my stone!"] : ["The wave runs", "5 cm every second"]
        }
      />
    </>
  );
}
export const pond: Story = {
  title: "A stone falls into a quiet lake and a circular wave spreads out",
  control: {
    id: "r",
    label: "Radius of the wave",
    unit: "cm",
    min: 0,
    max: 14,
    step: 0.1,
    initial: 3,
  },
  readouts: (r) => [
    ["Time after the splash", `${num(r / 5, 1)} s`],
    ["Enclosed area", `${num(PI * r * r, 0)} cm²`],
    ["dA/dt = 2πr × 5", `${num(10 * r, 0)}π cm²/s`],
  ],
  scene: Pond,
  phone: { view: [150, 96, 484, 284], text: 1.35 },
  caption: (r) =>
    r < 0.5
      ? "The stone falls into the water."
      : `The yellow ring comes next. It is as long as the wave: 2πr = ${num(2 * r, 1)}π cm.`,
};

/** Ring of width dr around a disc. It is the area that comes next. */
function ring(cx: number, cy: number, far: number, band: number) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={px(far + band / 2)}
      fill="none"
      stroke="#C0222E"
      strokeOpacity="0.55"
      strokeWidth={band}
      strokeDasharray="7 5"
    />
  );
}
function Radius({
  cx,
  cy,
  far,
  text,
}: {
  cx: number;
  cy: number;
  far: number;
  text: string;
}) {
  return (
    <g>
      <line
        x1={cx}
        y1={cy}
        x2={px(cx + far)}
        y2={cy}
        stroke="#C0222E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="5" fill="#C0222E" />
      <Tag x={cx + far / 2} y={cy - 22}>
        {text}
      </Tag>
    </g>
  );
}

function Chapati({ v: r }: { v: number }) {
  const [cx, cy, k] = [410, 200, 24];
  const far = r * k;
  return (
    <>
      <rect width="640" height="380" fill="#FFE9C9" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 80} 0V118M0 ${i * 40}H640`}
          stroke="#F6D3A0"
          strokeWidth="2"
        />
      ))}
      <rect y="118" width="640" height="262" fill="#B9784A" />
      <path
        d="M0 170H640M0 236H640M0 306H640"
        stroke="#A5683D"
        strokeWidth="3"
      />
      <circle cx={cx} cy={cy + 6} r="172" fill="#8C5530" opacity="0.5" />
      <circle cx={cx} cy={cy} r="170" fill="#E3B27C" />
      <circle cx={cx} cy={cy} r="156" fill="#EDC18E" />
      {ring(cx, cy, far, 12)}
      <circle
        cx={cx}
        cy={cy}
        r={px(far)}
        fill="#FBE7BE"
        stroke="#E5BE80"
        strokeWidth="3"
      />
      {[
        [0.3, 0.4],
        [-0.5, 0.2],
        [0.1, -0.6],
        [-0.25, -0.3],
        [0.62, -0.2],
        [-0.1, 0.72],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={px(cx + x * far)}
          cy={px(cy + y * far)}
          r={px(3 + far / 26)}
          fill="#D79A52"
          opacity="0.6"
        />
      ))}
      <g transform={`rotate(-38 ${cx} ${cy}) translate(0 ${px(far + 34)})`}>
        <rect
          x={cx - 100}
          y={cy - 15}
          width="200"
          height="30"
          rx="15"
          fill="#A5612F"
        />
        <rect
          x={cx - 100}
          y={cy - 11}
          width="200"
          height="8"
          rx="4"
          fill="#C98A52"
        />
        <rect
          x={cx - 128}
          y={cy - 7}
          width="28"
          height="14"
          rx="7"
          fill="#7A4522"
        />
        <rect
          x={cx + 100}
          y={cy - 7}
          width="28"
          height="14"
          rx="7"
          fill="#7A4522"
        />
      </g>
      <Radius cx={cx} cy={cy} far={far} text={`r = ${num(r, 1)} cm`} />
      <Person
        x={98}
        y={366}
        size={1.25}
        girl
        shirt="#C0222E"
        right={62}
        left={15}
      />
      <Bubble
        x={12}
        y={28}
        to={[96, 192]}
        lines={["Each time I roll,", "a ring is added"]}
      />
    </>
  );
}
export const chapati: Story = {
  title: "A chapati is rolled out and its radius grows",
  control: {
    id: "r",
    label: "Radius of the chapati",
    unit: "cm",
    min: 0.5,
    max: 6,
    step: 0.1,
    initial: 2,
  },
  readouts: (r) => [
    ["Area A = πr²", `${num(PI * r * r, 1)} cm²`],
    ["Edge of the circle", `${num(2 * PI * r, 1)} cm`],
    ["dA/dr = 2πr", `${num(2 * r, 1)}π cm²/cm`],
  ],
  scene: Chapati,
  phone: { view: [222, 14, 376, 362] },
  caption: (r) =>
    `Each time she rolls, a thin ring is added. The ring is 2πr = ${num(2 * r, 1)}π cm long.`,
};

function Pizza({ v: r }: { v: number }) {
  const [cx, cy, k] = [410, 196, 21];
  const far = r * k;
  return (
    <>
      <rect width="640" height="380" fill="#E8F3FF" />
      <path
        d="M0 0H640V34Q600 58 560 34Q520 58 480 34Q440 58 400 34Q360 58 320 34Q280 58 240 34Q200 58 160 34Q120 58 80 34Q40 58 0 34Z"
        fill="#C0222E"
      />
      <rect y="250" width="640" height="130" fill="#334155" />
      <rect y="250" width="640" height="10" fill="#475569" />
      <circle cx={cx} cy={cy + 7} r="166" fill="#0F172A" opacity="0.18" />
      <circle cx={cx} cy={cy} r="164" fill="#CBD5E1" />
      <circle cx={cx} cy={cy} r="154" fill="#E2E8F0" />
      {ring(cx, cy, far, 11)}
      <circle cx={cx} cy={cy} r={px(far)} fill="#D9903D" />
      <circle cx={cx} cy={cy} r={px(far * 0.9)} fill="#D93A2B" />
      <circle cx={cx} cy={cy} r={px(far * 0.86)} fill="#FFD25E" />
      {[
        [0.35, 0.35],
        [-0.45, 0.25],
        [0.05, -0.55],
        [-0.3, -0.35],
        [0.55, -0.2],
        [-0.05, 0.62],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={px(cx + x * far)}
          cy={px(cy + y * far)}
          r={px(far * 0.115)}
          fill="#C0222E"
          stroke="#9B1722"
          strokeWidth="1.5"
        />
      ))}
      {[
        [0.1, 0.1],
        [-0.65, -0.05],
        [0.4, -0.55],
        [-0.3, 0.6],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${px(cx + x * far - far * 0.06)} ${px(cy + y * far)}q${px(far * 0.06)} ${px(-far * 0.09)} ${px(far * 0.12)} 0`}
          fill="none"
          stroke="#2F9E44"
          strokeWidth={px(2 + far / 50)}
          strokeLinecap="round"
        />
      ))}
      <Radius cx={cx} cy={cy} far={far} text={`r = ${num(r, 1)} cm`} />
      <Person
        x={98}
        y={372}
        size={1.25}
        shirt="#F8FAFC"
        pants="#1E293B"
        right={64}
        left={15}
      />
      <path
        d="M72 208Q62 182 82 180Q88 164 102 174Q120 166 124 182Q140 188 126 208Z"
        fill="#fff"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      <Bubble
        x={12}
        y={74}
        to={[96, 170]}
        lines={["How fast does", "the area grow?"]}
      />
    </>
  );
}
export const pizza: Story = {
  title: "A pizza grows and its area grows with the radius",
  control: {
    id: "r",
    label: "Radius of the pizza",
    unit: "cm",
    min: 1,
    max: 7,
    step: 0.1,
    initial: 3,
  },
  readouts: (r) => [
    ["Area A = πr²", `${num(r * r, 1)}π cm²`],
    ["dA/dr = 2πr", `${num(2 * r, 1)}π cm²/cm`],
  ],
  scene: Pizza,
  phone: { view: [226, 14, 368, 362] },
  caption: (r) =>
    `A little more radius adds the red ring. It is 2πr = ${num(2 * r, 1)}π cm long.`,
};

function Paint({ v: r }: { v: number }) {
  const [cx, cy, k] = [404, 192, 11];
  const far = r * k;
  return (
    <>
      <rect width="640" height="380" fill="#F1F5F9" />
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 64} 0V380M0 ${i * 64}H640`}
          stroke="#D7E0EA"
          strokeWidth="3"
        />
      ))}
      {ring(cx, cy, far, 11)}
      <circle cx={cx} cy={cy} r={px(far)} fill="#2563EB" />
      <circle cx={cx} cy={cy} r={px(far * 0.78)} fill="#3B82F6" />
      <circle cx={cx} cy={cy} r={px(far * 0.46)} fill="#7DB2FF" />
      <ellipse
        cx={px(cx - far * 0.42)}
        cy={px(cy - far * 0.46)}
        rx={px(far * 0.22)}
        ry={px(far * 0.1)}
        fill="#fff"
        opacity="0.55"
        transform={`rotate(-38 ${px(cx - far * 0.42)} ${px(cy - far * 0.46)})`}
      />
      {/* The bucket pours into the middle. */}
      <path
        d={`M300 60Q${cx - 24} 74 ${cx} ${cy}`}
        fill="none"
        stroke="#2563EB"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g transform="translate(274 52) rotate(58)">
        <path d="M-26 -30H26L20 34H-20Z" fill="#94A3B8" />
        <path d="M-24 -10H24L22 14H-22Z" fill="#C0222E" />
        <ellipse cy="-30" rx="26" ry="8" fill="#1D4ED8" />
      </g>
      <Radius cx={cx} cy={cy} far={far} text={`r = ${num(r, 1)} cm`} />
      {[1, 2, 3, 4].map((i) => {
        const a = (i / 4) * PI * 2 + 0.6;
        return (
          <path
            key={i}
            d={`M${px(cx + Math.cos(a) * (far + 16))} ${px(cy + Math.sin(a) * (far + 16))}l${px(Math.cos(a) * 16)} ${px(Math.sin(a) * 16)}`}
            stroke="#F59E0B"
            strokeWidth="5"
            strokeLinecap="round"
          />
        );
      })}
      <Person
        x={100}
        y={362}
        size={1.25}
        shirt="#F59E0B"
        right={132}
        left={18}
      />
      <Bubble
        x={14}
        y={82}
        to={[98, 186]}
        lines={["The radius grows", "3 cm per second"]}
      />
    </>
  );
}
export const paint: Story = {
  title: "Paint is poured on the floor and spreads in a circle",
  control: {
    id: "r",
    label: "Radius of the paint",
    unit: "cm",
    min: 0.5,
    max: 14,
    step: 0.1,
    initial: 4,
  },
  readouts: (r) => [
    ["Time", `${num(r / 3, 1)} s`],
    ["Area A = πr²", `${num(r * r, 1)}π cm²`],
    ["dA/dt = 2πr × 3", `${num(6 * r, 1)}π cm²/s`],
  ],
  scene: Paint,
  phone: { view: [212, 4, 384, 372] },
  caption: (r) =>
    `The radius always grows 3 cm per second, but the red ring gets longer: 2πr = ${num(2 * r, 1)}π cm.`,
};

const BULBS = ["#FACC15", "#EF4444", "#22C55E", "#38BDF8", "#F472B6"];
function Lights({ v: r }: { v: number }) {
  const { phone } = useLook();
  const [cx, cy, k] = [420, 142, 10];
  const far = r * k;
  const long = 2 * PI * r * 6;
  const count = 24;
  return (
    <>
      <rect width="640" height="380" fill="#172554" />
      <rect y="292" width="640" height="88" fill="#0F1B45" />
      {Array.from({ length: 26 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 97) % 640}
          cy={(i * 53) % 250}
          r={1 + (i % 3) * 0.6}
          fill="#fff"
          opacity="0.6"
        />
      ))}
      <circle
        cx={cx}
        cy={cy}
        r={px(far)}
        fill="#1E3A8A"
        stroke="#FDE68A"
        strokeWidth="4"
      />
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * PI * 2;
        const [x, y] = [px(cx + Math.cos(a) * far), px(cy + Math.sin(a) * far)];
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="9" fill={BULBS[i % 5]} opacity="0.3" />
            <circle cx={x} cy={y} r="5" fill={BULBS[i % 5]} />
          </g>
        );
      })}
      <line
        x1={cx}
        y1={cy}
        x2={px(cx + far)}
        y2={cy}
        stroke="#fff"
        strokeWidth="3.5"
      />
      <Tag x={cx + far / 2} y={cy + 24}>{`r = ${num(r, 1)} cm`}</Tag>
      {/* The same string of lights, laid out straight. */}
      <line
        x1="150"
        y1="332"
        x2={px(150 + long)}
        y2="332"
        stroke="#FDE68A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {Array.from({ length: count + 1 }, (_, i) => (
        <circle
          key={i}
          cx={px(150 + (long * i) / count)}
          cy="332"
          r="5"
          fill={BULBS[i % 5]}
        />
      ))}
      <Tag
        x={Math.max(300, 150 + long / 2)}
        y={306}
        color="#F59E0B"
      >{`the ring laid out: C = ${num(2 * PI * r, 1)} cm`}</Tag>
      {!phone && (
        <Person
          x={84}
          y={350}
          size={1.2}
          girl
          shirt="#22C55E"
          right={84}
          left={16}
        />
      )}
      <Bubble
        x={12}
        y={52}
        to={[82, 176]}
        lines={["Any size: the ring", "grows equally fast!"]}
      />
    </>
  );
}
export const lights: Story = {
  title:
    "A ring of lights gets larger; below it the same ring is laid out straight",
  control: {
    id: "r",
    label: "Radius of the ring",
    unit: "cm",
    min: 1,
    max: 12,
    step: 0.1,
    initial: 4,
  },
  readouts: (r) => [
    ["Circumference C = 2πr", `${num(2 * r, 1)}π cm`],
    ["dr/dt", "0.7 cm/s"],
    ["dC/dt = 2π × 0.7", "1.4π cm/s"],
  ],
  scene: Lights,
  phone: { view: [140, 8, 494, 364], text: 1.3 },
  caption: () =>
    "The string of lights below is the ring laid out straight. It grows by the same length each second.",
};
