import React from "react";
import { num, Person, px, Tag, type Story } from "../../shared/frames";
import { Bench, BENCH, Cone, Measure } from "../../shared/bench";
import { BLUE, RED, Words } from "../../shared/graph";
import {
  balloon,
  balloonRows,
  cone,
  coneRows,
  cube,
  cubeRows,
} from "../3d-models/controls";

const PI = Math.PI;

/* ---------- Cube ---------- */

function Block({ x, layer }: { x: number; layer: number }) {
  const k = 15.5;
  const [s, d, e] = [x * k, x * k * 0.38, layer * k];
  const [left, base] = [44, 346];
  const face = (points: number[][], fill: string, opacity = 1) => (
    <path
      d={`M${points.map(([a, b]) => `${px(a)} ${px(b)}`).join("L")}Z`}
      fill={fill}
      fillOpacity={opacity}
      stroke="#1E3A8A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
  const top = base - s;
  const right = left + s;
  const lines = Math.max(0, Math.ceil(x) - 1);
  return (
    <g>
      {face(
        [
          [left, base],
          [right, base],
          [right, top],
          [left, top],
        ],
        "#60A5FA",
      )}
      {face(
        [
          [left, top],
          [right, top],
          [right + d, top - d],
          [left + d, top - d],
        ],
        "#BFDBFE",
      )}
      {face(
        [
          [right, base],
          [right + d, base - d],
          [right + d, top - d],
          [right, top],
        ],
        "#2563EB",
      )}
      {/* One small square is 1 cm² */}
      <g stroke="#fff" opacity="0.5">
        {Array.from({ length: lines }, (_, i) => (i + 1) * k).map((c) => (
          <path
            key={c}
            d={`M${px(left + c)} ${base}V${px(top)}l${px(d)} ${px(-d)}M${left} ${px(base - c)}H${px(right)}l${px(d)} ${px(-d)}`}
            fill="none"
          />
        ))}
      </g>
      {/* The three new layers */}
      <g>
        {face(
          [
            [left, top],
            [right, top],
            [right, top - e],
            [left, top - e],
          ],
          "#FACC15",
          0.75,
        )}
        {face(
          [
            [left, top - e],
            [right, top - e],
            [right + d, top - d - e],
            [left + d, top - d - e],
          ],
          "#FDE68A",
          0.75,
        )}
        {face(
          [
            [right, base],
            [right + e, base],
            [right + e, top],
            [right, top],
          ],
          "#FACC15",
          0.75,
        )}
        {face(
          [
            [right + e, base],
            [right + d + e, base - d],
            [right + d + e, top - d],
            [right + e, top],
          ],
          "#FDE68A",
          0.75,
        )}
      </g>
      <Measure
        from={[left, base + 18]}
        to={[right, base + 18]}
        away={0}
        color={RED}
      >
        x
      </Measure>
    </g>
  );
}
function EdgeCube({ v: x }: { v: number }) {
  return (
    <Bench
      id="edge-cube"
      tint={["#EFF6FF", "#DCE9FB"]}
      graph={{
        f: (u) => 9 * u * u,
        x: [0, 14],
        y: [0, 1900],
        v: x,
        names: ["x (cm)", "dV/dt (cm³/s)"],
      }}
      lines={[
        `x = ${num(x, 1)} cm, dx/dt = 3 cm/s`,
        "dV/dt = 3x² · dx/dt",
        `= 9 × ${num(x * x, 1)} = ${num(9 * x * x, 0)} cm³/s`,
      ]}
    >
      <Words x={14} y={28} anchor="start" size={16}>
        Three faces get a new layer
      </Words>
      <Block x={x} layer={0.55} />
    </Bench>
  );
}
export const edgeCube: Story = {
  title: "The edge of a cube grows evenly and three new layers appear",
  control: cube.edge,
  readouts: cubeRows.edge,
  scene: EdgeCube,
  phone: BENCH,
  caption: (x) =>
    `Yellow is the new layer on three faces. Each face has x² = ${num(x * x, 1)} cm², so a larger cube grows faster.`,
};
function VolumeCube({ v: x }: { v: number }) {
  return (
    <Bench
      id="volume-cube"
      tint={["#F0FDF4", "#D7F3E1"]}
      graph={{
        f: (u) => 32 / u,
        x: [1.6, 14],
        y: [0, 20],
        v: x,
        names: ["x (cm)", "dS/dt (cm²/s)"],
      }}
      lines={[
        "dV/dt = 8 cm³/s, always",
        `dx/dt = 8/(3x²) = ${num(8 / (3 * x * x), 3)}`,
        `dS/dt = 32/x = ${num(32 / x, 2)} cm²/s`,
      ]}
    >
      <Words x={14} y={28} anchor="start" size={16}>
        {x < 6 ? "Small cube: thick layer" : "Large cube: thin layer"}
      </Words>
      <Block x={x} layer={Math.min(1.6, 24 / (3 * x * x))} />
    </Bench>
  );
}
export const volumeCube: Story = {
  title: "The volume of a cube grows evenly, so the new layer gets thinner",
  control: cube.volume,
  readouts: cubeRows.volume,
  scene: VolumeCube,
  phone: BENCH,
  caption: () =>
    "Each second brings the same volume. On a large cube it is spread over large faces, so the yellow layer is thin.",
};

/* ---------- Balloon ---------- */

function Ball({
  id,
  cx,
  cy,
  r,
  tint,
}: {
  id: string;
  cx: number;
  cy: number;
  r: number;
  tint: [light: string, main: string, dark: string];
}) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={tint[0]} />
          <stop offset="0.55" stopColor={tint[1]} />
          <stop offset="1" stopColor={tint[2]} />
        </radialGradient>
      </defs>
      <circle cx={px(cx)} cy={px(cy)} r={px(r)} fill={`url(#${id})`} />
    </>
  );
}
const Radius = ({
  cx,
  cy,
  r,
  text,
}: {
  cx: number;
  cy: number;
  r: number;
  text: string;
}) => (
  <g>
    <line
      x1={px(cx)}
      x2={px(cx + r)}
      y1={px(cy)}
      y2={px(cy)}
      stroke="#1E293B"
      strokeWidth="3"
    />
    <circle cx={px(cx)} cy={px(cy)} r="4.5" fill="#1E293B" />
    <Words x={cx + r / 2} y={cy - 9} size={15}>
      {text}
    </Words>
  </g>
);

function Pumping({ v: r }: { v: number }) {
  const k = 6.6;
  const [cx, base] = [236, 318];
  const cy = base - r * k;
  return (
    <Bench
      id="pumping"
      tint={["#E0F2FE", "#F2FBFF"]}
      graph={{
        f: (u) => 225 / (PI * u * u),
        x: [3, 20],
        y: [0, 5],
        v: r,
        names: ["r (cm)", "dr/dt (cm/s)"],
      }}
      lines={[
        "dV/dt = 900 cm³/s, always",
        "dr/dt = 900/(4πr²)",
        `= ${num(225 / (PI * r * r), 3)} cm/s`,
      ]}
    >
      <rect y="336" width="640" height="44" fill="#BAE0B0" />
      <Ball
        id="pump-ball"
        cx={cx}
        cy={cy}
        r={r * k}
        tint={["#FFE4E6", "#FB7185", "#BE123C"]}
      />
      <path d={`M${cx - 7} ${base + 10}h14l-4 -12h-6Z`} fill="#9F1239" />
      <path
        d={`M${cx} ${base + 10}Q${cx} 352 150 350`}
        fill="none"
        stroke="#334155"
        strokeWidth="5"
      />
      <rect x="126" y="292" width="24" height="62" rx="4" fill="#2563EB" />
      <path
        d="M138 292V262M122 262H154"
        stroke="#334155"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Person x={74} y={354} size={0.9} shirt="#F59E0B" right={74} left={12} />
      <Radius cx={cx} cy={cy} r={r * k} text={`r = ${num(r, 1)}`} />
    </Bench>
  );
}
export const pumping: Story = {
  title: "A boy pumps the same gas in each second into a round balloon",
  control: balloon.pump,
  readouts: balloonRows.pump,
  scene: Pumping,
  phone: BENCH,
  caption: (r) =>
    r < 8
      ? "The balloon is small: the same gas makes the radius grow fast."
      : "The balloon is large: the same gas is spread over a large surface, so the radius grows slowly.",
};

function Skin({ v: r }: { v: number }) {
  const k = 13;
  const [cx, cy] = [194, 196];
  return (
    <Bench
      id="skin-ball"
      tint={["#FEF3C7", "#FFFBEB"]}
      graph={{
        f: (u) => 4 * PI * u * u,
        x: [0, 12],
        y: [0, 1950],
        v: r,
        names: ["r (cm)", "dV/dr (cm³/cm)"],
      }}
      lines={[
        "dV/dr = 4πr²",
        `= 4π × ${num(r, 1)}² = ${num(4 * r * r, 0)}π`,
        "= surface of the balloon",
      ]}
    >
      <circle
        cx={cx}
        cy={cy}
        r={px(r * k + 6)}
        fill="none"
        stroke="#F59E0B"
        strokeWidth="12"
        opacity="0.75"
      />
      <Ball
        id="skin-in"
        cx={cx}
        cy={cy}
        r={r * k}
        tint={["#EDE9FE", "#A78BFA", "#5B21B6"]}
      />
      <Radius cx={cx} cy={cy} r={r * k} text={`r = ${num(r, 1)} cm`} />
      <Words x={14} y={28} anchor="start" size={16} color="#B45309">
        The new volume is a thin skin
      </Words>
    </Bench>
  );
}
export const thinSkin: Story = {
  title: "A balloon gets one thin skin when its radius grows a little",
  control: balloon.skin,
  readouts: balloonRows.skin,
  scene: Skin,
  phone: BENCH,
  caption: (r) =>
    `The orange skin covers the whole surface 4πr² = ${num(4 * r * r, 0)}π cm². That is why dV/dr = 4πr².`,
};

function Fish({
  x,
  y,
  color,
  flip,
}: {
  x: number;
  y: number;
  color: string;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-20 0l-16 -12v24Z" fill={color} />
      <ellipse rx="24" ry="13" fill={color} />
      <circle cx="13" cy="-3" r="3" fill="#0F172A" />
    </g>
  );
}
function AirBubble({ v: r }: { v: number }) {
  const k = 52;
  const [cx, cy] = [196, 196];
  return (
    <Bench
      id="air-bubble"
      tint={["#7DD3FC", "#0369A1"]}
      graph={{
        f: (u) => 2 * PI * u * u,
        x: [0, 2.6],
        y: [0, 46],
        v: r,
        names: ["r (cm)", "dV/dt (cm³/s)"],
      }}
      lines={[
        "dr/dt = ½ cm/s, always",
        "dV/dt = 4πr² × ½ = 2πr²",
        `= ${num(2 * r * r, 2)}π cm³/s`,
      ]}
    >
      <path d="M0 356Q90 340 190 354T388 350V380H0Z" fill="#D9B77A" />
      <path
        d="M34 356q-12 -32 4 -62q-14 -28 6 -58M62 358q12 -30 -2 -54"
        stroke="#15803D"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />
      <Fish x={62} y={70} color="#FB923C" />
      <Fish x={334} y={330} color="#FACC15" flip />
      <circle
        cx={cx}
        cy={cy}
        r={px(r * k)}
        fill="#fff"
        fillOpacity="0.38"
        stroke="#fff"
        strokeWidth="4"
      />
      <ellipse
        cx={px(cx - r * k * 0.42)}
        cy={px(cy - r * k * 0.46)}
        rx={px(r * k * 0.2)}
        ry={px(r * k * 0.12)}
        fill="#fff"
        opacity="0.9"
        transform={`rotate(-40 ${px(cx - r * k * 0.42)} ${px(cy - r * k * 0.46)})`}
      />
      <line
        x1={cx}
        x2={px(cx + r * k)}
        y1={cy}
        y2={cy}
        stroke="#1E293B"
        strokeWidth="3"
      />
      <circle cx={cx} cy={cy} r="4.5" fill="#1E293B" />
      <Tag x={cx + 10} y={Math.min(340, cy + r * k + 22)}>
        {`r = ${num(r)} cm`}
      </Tag>
    </Bench>
  );
}
export const airBubble: Story = {
  title: "An air bubble grows under water",
  control: balloon.bubble,
  readouts: balloonRows.bubble,
  scene: AirBubble,
  phone: BENCH,
  caption: () =>
    "The radius grows evenly, ½ cm each second. But a large bubble has a large surface, so its volume grows faster.",
};

function Stretch({ v: x }: { v: number }) {
  const k = 15;
  const r = 0.75 * (2 * x + 1);
  const [cx, cy] = [194, 186];
  return (
    <Bench
      id="stretch"
      tint={["#FCE7F3", "#FDF2F8"]}
      graph={{
        f: (u) => (27 / 8) * PI * (2 * u + 1) ** 2,
        x: [0, 3],
        y: [0, 540],
        v: x,
        names: ["x", "dV/dx"],
      }}
      lines={[
        `diameter = 3(2x + 1)/2 = ${num(2 * r)}`,
        `radius = 3(2x + 1)/4 = ${num(r)}`,
        `dV/dx = ${num((27 / 8) * (2 * x + 1) ** 2)}π`,
      ]}
    >
      <path
        d={`M${cx} ${px(cy + r * k * 1.9)}q14 26 0 52q-14 26 4 56`}
        fill="none"
        stroke="#9D174D"
        strokeWidth="3"
      />
      <Ball
        id="stretch-ball"
        cx={cx}
        cy={cy}
        r={r * k * 1.9}
        tint={["#CCFBF1", "#2DD4BF", "#0F766E"]}
      />
      <Measure
        from={[cx - r * k * 1.9, cy]}
        to={[cx + r * k * 1.9, cy]}
        away={-14}
        color="#1E293B"
      >
        diameter
      </Measure>
      <Words x={14} y={28} anchor="start" size={16}>
        {`x = ${num(x)}`}
      </Words>
    </Bench>
  );
}
export const stretching: Story = {
  title: "The diameter of a balloon depends on the number x",
  control: balloon.stretch,
  readouts: balloonRows.stretch,
  scene: Stretch,
  phone: BENCH,
  caption: (x) =>
    `For x = ${num(x)} the diameter is 3(2x + 1)/2 = ${num(1.5 * (2 * x + 1))}. A larger x makes a larger balloon.`,
};

/* ---------- Sand cone ---------- */

function Sand({ v: h }: { v: number }) {
  const k = 4.9;
  const [cx, base] = [192, 326];
  const [r, high] = [6 * h * k, h * k * 1];
  return (
    <Bench
      id="sand"
      tint={["#BAE6FD", "#FEF3C7"]}
      graph={{
        f: (u) => 1 / (3 * PI * u * u),
        x: [0.6, 6],
        y: [0, 0.2],
        v: h,
        names: ["h (cm)", "dh/dt (cm/s)"],
      }}
      lines={[
        `h = ${num(h, 1)} cm, r = 6h = ${num(6 * h, 1)} cm`,
        "dV/dt = 36πh² · dh/dt = 12",
        `dh/dt = 1/(3πh²) = ${num(1 / (3 * PI * h * h), 4)}`,
      ]}
    >
      <rect y="316" width="640" height="64" fill="#D6B370" />
      <path d={`M${cx - 15} 0h30v88h-30Z`} fill="#64748B" />
      <path d={`M${cx - 20} 82h40v14h-40Z`} fill="#334155" />
      <rect
        x={cx - 6}
        y="96"
        width="12"
        height={px(base - high - 96)}
        fill="#EAB308"
      />
      <Cone id="sand" cx={cx} base={base} r={r} h={high} tilt={0.06} />
      <Measure
        from={[cx, base + 34]}
        to={[cx + r, base + 34]}
        away={0}
        color={BLUE}
      >
        r = 6h
      </Measure>
      <path
        d={`M${cx} ${px(base - high)}V${base}`}
        stroke={RED}
        strokeWidth="3"
        strokeDasharray="5 4"
      />
      <Tag x={cx + 70} y={px(base - high - 30)}>{`h = ${num(h, 1)} cm`}</Tag>
    </Bench>
  );
}
export const sandCone: Story = {
  title: "Sand falls from a pipe and makes a flat cone",
  control: cone,
  readouts: coneRows,
  scene: Sand,
  phone: BENCH,
  caption: () =>
    "The cone always has the same shape: r = 6h. A larger cone needs more sand to grow, so the height rises slowly.",
};
