import React from "react";
import { num, px, Tag, type Story } from "../../shared/frames";
import { Bench, BENCH, Can, Cone, Measure } from "../../shared/bench";
import { BLUE, GREEN, RED, trace, Words } from "../../shared/graph";

const { sin, cos, tan, sqrt, cbrt, hypot, PI } = Math;
const deg = PI / 180;
/** Marks the picture when it shows the best place. */
const ready = (v: number, best: number, room: number) =>
  Math.abs(v - best) <= room;

/* ---------- Two numbers with a fixed sum ---------- */

interface Share {
  id: string;
  sum: number;
  title: string;
  /** Names of the two parts. */
  names: [string, string];
  f: (x: number) => number;
  goal: string;
  best: [x: number, name: string];
  top: number;
  from?: number;
  lowest?: boolean;
  lines: (x: number, y: number) => string[];
  shape: "rectangle" | "cubes" | "factors";
  /** How often each part stands in the product. */
  powers?: [number, number];
  start: number;
}
function Cube({
  x,
  y,
  size,
  color,
  shade,
  label,
}: {
  x: number;
  y: number;
  size: number;
  color: string;
  shade: string;
  label: string;
}) {
  const s = px(size);
  const d = px(size * 0.34);
  return (
    <g transform={`translate(${px(x)} ${px(y)})`} strokeLinejoin="round">
      <rect
        y={-s}
        width={s}
        height={s}
        fill={color}
        stroke={shade}
        strokeWidth="2"
      />
      <path
        d={`M0 ${-s}l${d} ${-d}h${s}l${-d} ${d}Z`}
        fill="#fff"
        fillOpacity="0.6"
        stroke={shade}
        strokeWidth="2"
      />
      <path
        d={`M${s} ${-s}l${d} ${-d}v${s}l${-d} ${d}Z`}
        fill={shade}
        fillOpacity="0.65"
        stroke={shade}
        strokeWidth="2"
      />
      <Words x={s / 2} y={size > 30 ? -s / 2 + 6 : 20}>
        {label}
      </Words>
    </g>
  );
}
function shareStory(spec: Share): Story {
  const { sum, f, best } = spec;
  function Scene({ v: x }: { v: number }) {
    const y = sum - x;
    const long = 330;
    const k = long / sum;
    const cut = 28 + x * k;
    const block = 150 / sum;
    const [p, q] = spec.powers ?? [1, 1];
    const factors = [
      ...Array.from({ length: p }, () => [x, BLUE, "#BFDBFE"] as const),
      ...Array.from({ length: q }, () => [y, "#EA580C", "#FED7AA"] as const),
    ];
    const gap = 338 / factors.length;
    return (
      <Bench
        id={spec.id}
        tint={["#FFF7E6", "#FFE7C2"]}
        graph={{
          f,
          x: [0, sum],
          y: [spec.from ?? 0, spec.top],
          v: x,
          names: ["x", spec.goal],
          best,
          lowest: spec.lowest,
        }}
        lines={spec.lines(x, y)}
      >
        {/* The stick with the fixed length */}
        <Words x={193} y={30} size={16}>
          {`The whole stick is always ${sum}`}
        </Words>
        <rect x="28" y="44" width={px(x * k)} height="30" rx="6" fill={BLUE} />
        <rect
          x={px(cut)}
          y="44"
          width={px(y * k)}
          height="30"
          rx="6"
          fill="#EA580C"
        />
        <line
          x1={px(cut)}
          x2={px(cut)}
          y1="36"
          y2="84"
          stroke="#1E293B"
          strokeWidth="3"
        />
        <Words x={28 + (x * k) / 2} y={102} size={17} color={BLUE}>
          {`${spec.names[0]} = ${num(x, 1)}`}
        </Words>
        <Words x={px(cut + (y * k) / 2)} y={102} size={17} color="#C2410C">
          {`${spec.names[1]} = ${num(y, 1)}`}
        </Words>
        {spec.shape === "rectangle" && (
          <g>
            <rect
              x="90"
              y={px(352 - y * 9)}
              width={px(x * 9)}
              height={px(y * 9)}
              fill={ready(x, best[0], 0.15) ? "#86EFAC" : "#FDE68A"}
              stroke="#B45309"
              strokeWidth="3"
            />
            {Array.from({ length: Math.max(0, Math.ceil(x) - 1) }, (_, i) => (
              <line
                key={`a${i}`}
                x1={90 + (i + 1) * 9}
                x2={90 + (i + 1) * 9}
                y1={px(352 - y * 9)}
                y2="352"
                stroke="#B45309"
                opacity="0.3"
              />
            ))}
            {Array.from({ length: Math.max(0, Math.ceil(y) - 1) }, (_, i) => (
              <line
                key={`b${i}`}
                x1="90"
                x2={px(90 + x * 9)}
                y1={352 - (i + 1) * 9}
                y2={352 - (i + 1) * 9}
                stroke="#B45309"
                opacity="0.3"
              />
            ))}
            <Words x={px(90 + (x * 9) / 2)} y={px(357 - (y * 9) / 2)} size={18}>
              {num(x * y, 0)}
            </Words>
            <Words
              x={78}
              y={px(357 - (y * 9) / 2)}
              anchor="end"
              color="#C2410C"
            >
              y
            </Words>
            <Words x={px(90 + (x * 9) / 2)} y={374} color={BLUE}>
              x
            </Words>
          </g>
        )}
        {spec.shape === "cubes" && (
          <g>
            <Cube
              x={34}
              y={340}
              size={x * block * 0.95}
              color="#93C5FD"
              shade="#1D4ED8"
              label="x³"
            />
            <Cube
              x={200}
              y={340}
              size={y * block * 0.95}
              color="#FDBA74"
              shade="#C2410C"
              label="y³"
            />
          </g>
        )}
        {spec.shape === "factors" &&
          factors.map(([size, edge, fill], i) => {
            const high = (size / sum) * 200;
            const wide = Math.min(56, gap - 18);
            const left = 24 + gap * i + (gap - wide) / 2;
            return (
              <g key={i}>
                <rect
                  x={px(left)}
                  y={px(346 - high)}
                  width={px(wide)}
                  height={px(high)}
                  rx="5"
                  fill={fill}
                  stroke={edge}
                  strokeWidth="2.5"
                />
                <Words x={left + wide / 2} y={px(338 - high)} size={15}>
                  {num(size, 0)}
                </Words>
                {i > 0 && (
                  <Words x={24 + gap * i} y={330} size={20}>
                    ×
                  </Words>
                )}
                <Words x={left + wide / 2} y={366} color={edge} size={16}>
                  {i < p ? "x" : "y"}
                </Words>
              </g>
            );
          })}
      </Bench>
    );
  }
  return {
    title: spec.title,
    control: {
      id: "x",
      label: "First number x",
      min: 0,
      max: sum,
      step: sum / 240,
      initial: spec.start,
      display: (x) => num(x, 1),
    },
    readouts: (x) => [
      ["First number x", num(x, 1)],
      [`Second number y = ${sum} − x`, num(sum - x, 1)],
      [spec.goal, num(f(x), 0)],
    ],
    scene: Scene,
    phone: BENCH,
    caption: (x) =>
      Math.abs(x - best[0]) < sum * 0.006
        ? `Here is the ${spec.lowest ? "lowest" : "highest"} point of the curve: x = ${best[1]}, y = ${sum - best[0]}.`
        : `The stick has the length ${sum}. If x gets longer, y gets shorter. Look for the ${spec.lowest ? "lowest" : "highest"} point.`,
  };
}
export const product24 = shareStory({
  id: "sum24",
  sum: 24,
  title:
    "Two numbers with the sum 24. Their product is the area of a rectangle",
  names: ["x", "y"],
  f: (x) => x * (24 - x),
  goal: "P = xy",
  best: [12, "12"],
  top: 160,
  lines: (x, y) => [
    `x + y = 24`,
    `P = ${num(x, 1)} × ${num(y, 1)} = ${num(x * y, 0)}`,
  ],
  shape: "rectangle",
  start: 3,
});
export const product60 = shareStory({
  id: "sum60",
  sum: 60,
  title: "Two numbers with the sum 60. The bars are the factors of xy³",
  names: ["x", "y"],
  f: (x) => x * (60 - x) ** 3,
  goal: "P = xy³",
  best: [15, "15"],
  top: 1.55e6,
  lines: (x, y) => [
    "x + y = 60",
    `P = ${num(x, 0)} × ${num(y, 0)}³`,
    `= ${num(x * y ** 3, 0)}`,
  ],
  shape: "factors",
  powers: [1, 3],
  start: 40,
});
export const product35 = shareStory({
  id: "sum35",
  sum: 35,
  title: "Two numbers with the sum 35. The bars are the factors of x²y⁵",
  names: ["x", "y"],
  f: (x) => x ** 2 * (35 - x) ** 5,
  goal: "P = x²y⁵",
  best: [10, "10"],
  top: 1.12e9,
  lines: (x, y) => [
    "x + y = 35",
    `P = ${num(x, 0)}² × ${num(y, 0)}⁵`,
    `= ${num((x ** 2 * y ** 5) / 1e7, 1)} crore`,
  ],
  shape: "factors",
  powers: [2, 5],
  start: 24,
});
export const cubes16 = shareStory({
  id: "sum16",
  sum: 16,
  title: "Two numbers with the sum 16. Their cubes are shown as blocks",
  names: ["x", "y"],
  f: (x) => x ** 3 + (16 - x) ** 3,
  goal: "S = x³ + y³",
  best: [8, "8"],
  top: 4400,
  lowest: true,
  lines: (x, y) => [
    "x + y = 16",
    `S = ${num(x, 1)}³ + ${num(y, 1)}³`,
    `= ${num(x ** 3 + y ** 3, 0)}`,
  ],
  shape: "cubes",
  start: 3,
});

/* ---------- Box from a sheet of tin ---------- */

function boxStory(
  long: number,
  wide: number,
  best: number,
  most: number,
  start: number,
): Story {
  const volume = (x: number) => x * (long - 2 * x) * (wide - 2 * x);
  const top = volume(best) * 1.18;
  const square = long === wide;
  const id = `box${long}`;
  function Scene({ v: x }: { v: number }) {
    const k = Math.min(168 / wide, 190 / long);
    const [W, H] = [long * k, wide * k];
    const [left, up] = [px(190 - W / 2), 34];
    const c = px(x * k);
    // The folded box, drawn from the front and a little from above.
    const s = k * 0.95;
    const [bw, bd, bh] = [(long - 2 * x) * s, (wide - 2 * x) * s, x * s];
    const [ox, oy] = [px(190 - (bw + bd * 0.42) / 2), 366];
    const at = (a: number, b: number, z: number) =>
      `${px(ox + a * bw + b * bd * 0.42)} ${px(oy - z * bh - b * bd * 0.36)}`;
    const face = (points: string[], fill: string) => (
      <path
        d={`M${points.join("L")}Z`}
        fill={fill}
        stroke="#334155"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    );
    return (
      <Bench
        id={id}
        tint={["#E8F5FF", "#CFE6F7"]}
        graph={{
          f: volume,
          x: [0, wide / 2],
          y: [0, top],
          v: x,
          names: ["x (cm)", "Volume V (cm³)"],
          best: [best, String(best)],
        }}
        lines={[
          `x = ${num(x, 1)} cm`,
          square ? `V = x(${long} − 2x)²` : `V = x(${long} − 2x)(${wide} − 2x)`,
          `V = ${num(volume(x), 0)} cm³`,
        ]}
      >
        <Words x={190} y={24} size={15}>
          {`Tin sheet: ${long} cm × ${wide} cm`}
        </Words>
        <rect
          x={left}
          y={up}
          width={px(W)}
          height={px(H)}
          fill="#CBD5E1"
          stroke="#475569"
          strokeWidth="2.5"
        />
        {[
          [0, 0],
          [W - c, 0],
          [0, H - c],
          [W - c, H - c],
        ].map(([a, b], i) => (
          <rect
            key={i}
            x={px(left + a)}
            y={px(up + b)}
            width={c}
            height={c}
            fill="#FCA5A5"
            stroke={RED}
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        ))}
        <rect
          x={px(left + c)}
          y={px(up + c)}
          width={px(W - 2 * c)}
          height={px(H - 2 * c)}
          fill="#93C5FD"
          stroke={BLUE}
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <Words x={px(left + W / 2)} y={px(up + H / 2 + 6)} size={15}>
          {`${num(long - 2 * x, 1)} × ${num(wide - 2 * x, 1)}`}
        </Words>
        {/* Name of the cut */}
        <Measure
          from={[left - 9, up + c]}
          to={[left - 9, up]}
          away={-10}
          color={RED}
        >
          x
        </Measure>
        <path
          d={`M190 ${px(up + H + 10)}v20m-7 -8l7 8l7 -8`}
          fill="none"
          stroke="#1E293B"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Words x={206} y={px(up + H + 27)} size={14} anchor="start">
          fold up the sides
        </Words>
        {face([at(0, 0, 0), at(1, 0, 0), at(1, 1, 0), at(0, 1, 0)], "#93C5FD")}
        {face([at(0, 1, 0), at(1, 1, 0), at(1, 1, 1), at(0, 1, 1)], "#E2E8F0")}
        {face([at(0, 0, 0), at(0, 1, 0), at(0, 1, 1), at(0, 0, 1)], "#CBD5E1")}
        <g opacity="0.82">
          {face(
            [at(1, 0, 0), at(1, 1, 0), at(1, 1, 1), at(1, 0, 1)],
            "#94A3B8",
          )}
          {face(
            [at(0, 0, 0), at(1, 0, 0), at(1, 0, 1), at(0, 0, 1)],
            "#CBD5E1",
          )}
        </g>
        <Measure
          from={[ox - 12, oy]}
          to={[ox - 12, oy - bh]}
          away={-10}
          color={RED}
        >
          x
        </Measure>
      </Bench>
    );
  }
  return {
    title: `A sheet of ${long} cm by ${wide} cm is cut and folded into an open box`,
    control: {
      id: "x",
      label: "Side of the square cut off",
      unit: "cm",
      min: 0.5,
      max: most,
      step: 0.1,
      initial: start,
    },
    readouts: (x) => [
      ["Height x", `${num(x, 1)} cm`],
      ["Base", `${num(long - 2 * x, 1)} × ${num(wide - 2 * x, 1)} cm`],
      ["Volume", `${num(volume(x), 0)} cm³`],
    ],
    scene: Scene,
    phone: BENCH,
    caption: (x) =>
      Math.abs(x - best) < 0.06
        ? `Cutting ${best} cm gives the largest box.`
        : x < best
          ? "Small squares: the box has a large base but low walls."
          : "Large squares: the walls are high but the base is small.",
  };
}
export const box18 = boxStory(18, 18, 3, 8.5, 1);
export const box45 = boxStory(45, 24, 5, 11.5, 1.5);

/* ---------- Rectangle in a circle ---------- */

function InCircle({ v: t }: { v: number }) {
  const R = 148;
  const [cx, cy] = [192, 190];
  const [w, h] = [R * cos(t * deg), R * sin(t * deg)];
  const best = ready(t, 45, 0.6);
  return (
    <Bench
      id="in-circle"
      tint={["#F3E8FF", "#E9D5FF"]}
      graph={{
        f: (x) => 2 * sin(2 * x * deg),
        x: [0, 90],
        y: [0, 2.4],
        v: t,
        names: ["θ (°)", "Area ÷ r²"],
        best: [45, "45°"],
      }}
      lines={[
        "length = 2r cos θ",
        "breadth = 2r sin θ",
        `A = 2r² sin 2θ = ${num(2 * sin(2 * t * deg))} r²`,
      ]}
    >
      <circle
        cx={cx}
        cy={cy}
        r={R}
        fill="#fff"
        stroke="#7C3AED"
        strokeWidth="5"
      />
      <rect
        x={px(cx - w)}
        y={px(cy - h)}
        width={px(2 * w)}
        height={px(2 * h)}
        fill={best ? "#86EFAC" : "#DDD6FE"}
        stroke={best ? GREEN : "#5B21B6"}
        strokeWidth="4"
      />
      <line
        x1={px(cx - w)}
        y1={px(cy + h)}
        x2={px(cx + w)}
        y2={px(cy - h)}
        stroke="#C0222E"
        strokeWidth="3"
      />
      <path
        d={`M${px(cx - w + 44)} ${px(cy + h)}A44 44 0 0 0 ${px(cx - w + 44 * cos(t * deg))} ${px(cy + h - 44 * sin(t * deg))}`}
        fill="none"
        stroke="#C0222E"
        strokeWidth="3"
      />
      <Words
        x={cx - w + 62 * cos((t * deg) / 2)}
        y={cy + h - 62 * sin((t * deg) / 2) + 6}
        size={17}
        color="#C0222E"
      >
        θ
      </Words>
      <circle cx={cx} cy={cy} r="5" fill="#1E293B" />
      <Words
        x={cx - 34 * sin(t * deg)}
        y={cy - 18 * cos(t * deg)}
        size={17}
        color="#C0222E"
      >
        2r
      </Words>
      {best && (
        <Tag x={cx} y={364} color={GREEN}>
          Now it is a square
        </Tag>
      )}
    </Bench>
  );
}
export const inCircle: Story = {
  title: "A rectangle inside a fixed circle changes its shape",
  control: {
    id: "t",
    label: "Angle θ between the diagonal and the length",
    unit: "°",
    min: 5,
    max: 85,
    step: 1,
    initial: 15,
  },
  readouts: (t) => [
    ["Length 2r cos θ", `${num(2 * cos(t * deg))} r`],
    ["Breadth 2r sin θ", `${num(2 * sin(t * deg))} r`],
    ["Area", `${num(2 * sin(2 * t * deg))} r²`],
  ],
  scene: InCircle,
  phone: BENCH,
  caption: (t) =>
    ready(t, 45, 0.6)
      ? "At 45° the rectangle is a square. Its area is the largest."
      : "The corners stay on the circle, and the diagonal is always 2r. Only the shape changes.",
};

/* ---------- Cylinders ---------- */

const FIXED = 150;
function Tin({ v: r }: { v: number }) {
  const h = FIXED / (2 * r) - r;
  const k = 9;
  const best = ready(r, 5, 0.07);
  return (
    <Bench
      id="tin"
      tint={["#FFF1F2", "#FFE0E3"]}
      graph={{
        f: (x) => PI * (75 * x - x ** 3),
        x: [0, sqrt(75)],
        y: [0, 940],
        v: r,
        names: ["r (cm)", "Volume V (cm³)"],
        best: [5, "5"],
      }}
      lines={[
        `r = ${num(r, 1)}, h = ${num(h, 1)}`,
        "2πr² + 2πrh = 150π, fixed",
        `V = πr²h = ${num(PI * r * r * h, 0)} cm³`,
      ]}
    >
      <rect y="330" width="384" height="50" fill="#F9A8B4" opacity="0.5" />
      <Can
        id="tin"
        cx={190}
        base={336}
        r={r * k}
        h={h * k}
        fill={best ? "#4ADE80" : "#F87171"}
        edge={best ? "#166534" : "#991B1B"}
        top={best ? "#DCFCE7" : "#FECACA"}
      />
      <Measure
        from={[190, 336 - h * k]}
        to={[190 + r * k, 336 - h * k]}
        away={-12}
      >
        r
      </Measure>
      <Measure
        from={[190 + r * k + 24, 336]}
        to={[190 + r * k + 24, 336 - h * k]}
        color={BLUE}
        away={12}
      >
        h
      </Measure>
      <Words x={20} y={30} anchor="start" size={16}>
        {best ? "h = 2r: height = diameter" : "The metal is always the same"}
      </Words>
    </Bench>
  );
}
export const tin: Story = {
  title: "Cylinders with the same total surface but different volumes",
  control: {
    id: "r",
    label: "Radius",
    unit: "cm",
    min: 2.2,
    max: 8,
    step: 0.1,
    initial: 2.6,
  },
  readouts: (r) => [
    ["Diameter 2r", `${num(2 * r, 1)} cm`],
    ["Height h = 75/r − r", `${num(75 / r - r, 1)} cm`],
    ["Volume", `${num(PI * (75 * r - r ** 3), 0)} cm³`],
  ],
  scene: Tin,
  phone: BENCH,
  caption: (r) =>
    ready(r, 5, 0.07)
      ? "Height = diameter: this cylinder holds the most."
      : r < 5
        ? "The cylinder is thin and high. It needs the same metal but holds less."
        : "The cylinder is wide and low. It needs the same metal but holds less.",
};

const bestCan = cbrt(50 / PI);
function Drink({ v: r }: { v: number }) {
  const h = 100 / (PI * r * r);
  const k = 21;
  const best = ready(r, bestCan, 0.03);
  const paint = best ? "#22C55E" : "#EF4444";
  return (
    <Bench
      id="drink"
      tint={["#ECFEFF", "#CDEFF5"]}
      graph={{
        f: (x) => 2 * PI * x * x + 200 / x,
        x: [1, 5],
        y: [80, 215],
        v: r,
        names: ["r (cm)", "Surface S (cm²)"],
        best: [bestCan, "2.52"],
        lowest: true,
      }}
      lines={[
        `r = ${num(r)}, h = ${num(h)}`,
        "πr²h = 100 cm³, fixed",
        `S = 2πr² + 200/r = ${num(2 * PI * r * r + 200 / r, 1)}`,
      ]}
    >
      <rect y="326" width="384" height="54" fill="#0E7490" opacity="0.25" />
      <Can
        id="drink"
        cx={190}
        base={336}
        r={r * k}
        h={h * k}
        fill={paint}
        edge={best ? "#14532D" : "#7F1D1D"}
        top="#E2E8F0"
      />
      <ellipse
        cx={px(190 + r * k * 0.3)}
        cy={px(336 - h * k + 2)}
        rx={px(r * k * 0.3)}
        ry={px(r * k * 0.09)}
        fill="#64748B"
      />
      <Measure from={[190 - r * k, 366]} to={[190 + r * k, 366]} away={-1}>
        2r
      </Measure>
      <Measure
        from={[190 + r * k + 22, 336]}
        to={[190 + r * k + 22, 336 - h * k]}
        color={BLUE}
        away={12}
      >
        h
      </Measure>
      <Words x={16} y={28} anchor="start" size={16}>
        {best ? "Least metal: h = 2r" : "Always 100 cm³ inside"}
      </Words>
    </Bench>
  );
}
export const drink: Story = {
  title: "Closed cans that all hold 100 cm³",
  control: {
    id: "r",
    label: "Radius of the can",
    unit: "cm",
    min: 1.5,
    max: 4.6,
    step: 0.01,
    initial: 1.6,
  },
  readouts: (r) => [
    ["Height h = 100/(πr²)", `${num(100 / (PI * r * r))} cm`],
    ["Volume", "100 cm³"],
    ["Surface area", `${num(2 * PI * r * r + 200 / r, 1)} cm²`],
  ],
  scene: Drink,
  phone: BENCH,
  caption: (r) =>
    ready(r, bestCan, 0.03)
      ? "Height = diameter: this can needs the least metal."
      : "Every can holds 100 cm³. Look how the metal changes with the shape.",
};

/* ---------- Wire ---------- */

const bestWire = 112 / (PI + 4);
function Wire({ v: x }: { v: number }) {
  const side = x / 4;
  const r = (28 - x) / (2 * PI);
  const k = 28;
  const cut = 24 + x * 12;
  return (
    <Bench
      id="wire"
      tint={["#F0FDF4", "#D3F3DE"]}
      graph={{
        f: (v) => (v / 4) ** 2 + (28 - v) ** 2 / (4 * PI),
        x: [0, 28],
        y: [0, 70],
        v: x,
        names: ["x (m)", "Total area (m²)"],
        best: [bestWire, "15.68"],
        lowest: true,
      }}
      lines={[
        `square: ${num(x)} m of wire`,
        `circle: ${num(28 - x)} m of wire`,
        `A = ${num(side ** 2)} + ${num(PI * r * r)} = ${num(side ** 2 + PI * r * r)}`,
      ]}
    >
      <Words x={192} y={28} size={16}>
        Wire of 28 m
      </Words>
      <path
        d={`M24 48H${px(cut)}`}
        stroke={BLUE}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d={`M${px(cut)} 48H360`}
        stroke="#EA580C"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d={`M${px(cut)} 34V62`} stroke="#1E293B" strokeWidth="3" />
      <Words x={24 + x * 6} y={78} size={15} color={BLUE}>
        x
      </Words>
      <Words x={(cut + 360) / 2} y={78} size={15} color="#C2410C">
        28 − x
      </Words>
      <rect
        x="20"
        y={px(352 - side * k)}
        width={px(side * k)}
        height={px(side * k)}
        fill="#BFDBFE"
        stroke={BLUE}
        strokeWidth="5"
      />
      <circle
        cx={px(364 - r * k)}
        cy={px(352 - r * k)}
        r={px(r * k)}
        fill="#FED7AA"
        fillOpacity="0.85"
        stroke="#EA580C"
        strokeWidth="5"
      />
      <Words
        x={Math.max(56, 20 + (side * k) / 2)}
        y={side * k < 84 ? 342 - side * k : 358 - (side * k) / 2}
        size={15}
      >
        {`x/4 = ${num(side)}`}
      </Words>
      <Words
        x={r * k < 40 ? 340 : 364 - r * k}
        y={r * k < 40 ? 340 - 2 * r * k : 358 - r * k}
        size={15}
      >
        {`r = ${num(r)}`}
      </Words>
    </Bench>
  );
}
export const wire: Story = {
  title: "A wire of 28 m is cut into a square and a circle",
  control: {
    id: "x",
    label: "Wire for the square",
    unit: "m",
    min: 4,
    max: 25,
    step: 0.02,
    initial: 6,
    display: (x) => num(x),
  },
  readouts: (x) => [
    ["Side of the square x/4", `${num(x / 4)} m`],
    ["Radius (28 − x)/(2π)", `${num((28 - x) / (2 * PI))} m`],
    ["Total area", `${num((x / 4) ** 2 + (28 - x) ** 2 / (4 * PI))} m²`],
  ],
  scene: Wire,
  phone: BENCH,
  caption: (x) =>
    ready(x, bestWire, 0.06)
      ? "Here the two areas together are smallest."
      : "The blue piece makes the square, the orange piece makes the circle.",
};

/* ---------- Solids inside a sphere ---------- */

const share = (h: number) => (h * h * (2 - h)) / 4;
function ConeInBall({ v: h }: { v: number }) {
  const R = 150;
  const [cx, cy] = [192, 186];
  const r = sqrt(Math.max(0, h * (2 - h)));
  const base = cy - R + h * R;
  const best = ready(h, 4 / 3, 0.012);
  return (
    <Bench
      id="cone-ball"
      tint={["#EFF6FF", "#D7E6FF"]}
      graph={{
        f: share,
        x: [0, 2],
        y: [0, 0.36],
        v: h,
        names: ["h ÷ R", "Cone ÷ sphere"],
        best: [4 / 3, "4/3"],
      }}
      lines={[
        `h = ${num(h)} R, r = ${num(r)} R`,
        "r² = h(2R − h)",
        best
          ? "V = 8/27 of the sphere"
          : `V = ${num(share(h), 3)} of the sphere`,
      ]}
    >
      <defs>
        <radialGradient id="ball-in" cx="0.36" cy="0.3">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#93C5FD" />
        </radialGradient>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={R}
        fill="url(#ball-in)"
        stroke={BLUE}
        strokeWidth="4"
      />
      <Cone
        id="cone-ball"
        cx={cx}
        base={base}
        r={r * R}
        h={h * R}
        tilt={0.2}
        opacity={0.92}
        fill={best ? "#4ADE80" : "#FBBF24"}
        edge={best ? "#166534" : "#92400E"}
        light={best ? "#DCFCE7" : "#FEF3C7"}
      />
      <path
        d={`M${cx} ${cy}V${px(base)}H${px(cx + r * R)}Z`}
        fill="#fff"
        fillOpacity="0.45"
        stroke="#C0222E"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r="5" fill="#1E293B" />
      <Words x={cx + (r * R) / 2 + 12} y={(cy + base) / 2 - 2} color="#C0222E">
        R
      </Words>
      <Words x={cx + (r * R) / 2} y={base + 19} color="#C0222E">
        r
      </Words>
      <Words x={cx - 10} y={(cy + base) / 2 + 6} anchor="end" color="#C0222E">
        h − R
      </Words>
      <Measure from={[13, base]} to={[13, cy - R]} color={BLUE} away={12}>
        h
      </Measure>
    </Bench>
  );
}
export const coneInBall: Story = {
  title: "A cone inside a fixed sphere of radius R",
  control: {
    id: "h",
    label: "Height of the cone",
    unit: "R",
    min: 1,
    max: 1.95,
    step: 0.01,
    initial: 1,
    display: (h) => num(h),
  },
  readouts: (h) => [
    ["Radius of the cone", `${num(sqrt(h * (2 - h)))} R`],
    ["Volume of the cone", `${num((PI / 3) * h * h * (2 - h))} R³`],
    ["Part of the sphere (8/27 = 0.296)", num(share(h), 3)],
  ],
  scene: ConeInBall,
  phone: BENCH,
  caption: (h) =>
    ready(h, 4 / 3, 0.012)
      ? "h = 4R/3: this cone fills 8/27 of the sphere. No cone fills more."
      : "The sphere stays. A higher cone gets a smaller base. Find the largest cone.",
};

const tallest = 2 / sqrt(3);
function CanInBall({ v: h }: { v: number }) {
  const R = 150;
  const [cx, cy] = [192, 186];
  const r = sqrt(1 - (h * h) / 4);
  const best = ready(h, tallest, 0.012);
  return (
    <Bench
      id="can-ball"
      tint={["#ECFDF5", "#CFF5E3"]}
      graph={{
        f: (x) => PI * x * (1 - (x * x) / 4),
        x: [0, 2],
        y: [0, 2.9],
        v: h,
        names: ["h ÷ R", "Volume ÷ R³"],
        best: [tallest, "1.155"],
      }}
      lines={[
        `h = ${num(h)} R, r = ${num(r)} R`,
        "r² = R² − h²/4",
        `V = πr²h = ${num(PI * r * r * h)} R³`,
      ]}
    >
      <defs>
        <radialGradient id="ball-can" cx="0.36" cy="0.3">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#6EE7B7" />
        </radialGradient>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={R}
        fill="url(#ball-can)"
        stroke="#059669"
        strokeWidth="4"
      />
      <Can
        id="can-ball"
        cx={cx}
        base={cy + (h * R) / 2}
        r={r * R}
        h={h * R}
        tilt={0.17}
        opacity={0.88}
        fill={best ? "#4ADE80" : "#F87171"}
        edge={best ? "#166534" : "#991B1B"}
        top={best ? "#DCFCE7" : "#FECACA"}
        back
      />
      <path
        d={`M${cx} ${cy}V${px(cy + (h * R) / 2)}H${px(cx + r * R)}Z`}
        fill="#fff"
        fillOpacity="0.5"
        stroke="#1E293B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r="5" fill="#1E293B" />
      <Words x={cx + (r * R) / 2 + 10} y={cy + (h * R) / 4 - 6}>
        R
      </Words>
      <Words x={cx + (r * R) / 2} y={cy + (h * R) / 2 + 20}>
        r
      </Words>
      <Words x={cx - 8} y={cy + (h * R) / 4 + 6} anchor="end">
        h/2
      </Words>
      <Measure
        from={[13, cy + (h * R) / 2]}
        to={[13, cy - (h * R) / 2]}
        color={BLUE}
        away={12}
      >
        h
      </Measure>
    </Bench>
  );
}
export const canInBall: Story = {
  title: "A cylinder inside a fixed sphere of radius R",
  control: {
    id: "h",
    label: "Height of the cylinder",
    unit: "R",
    min: 0.3,
    max: 1.9,
    step: 0.005,
    initial: 0.5,
    display: (h) => num(h),
  },
  readouts: (h) => [
    ["Radius of the cylinder", `${num(sqrt(1 - (h * h) / 4))} R`],
    ["Volume", `${num(PI * h * (1 - (h * h) / 4))} R³`],
    ["Greatest: 4πR³/(3√3)", `${num((4 * PI) / (3 * sqrt(3)))} R³`],
  ],
  scene: CanInBall,
  phone: BENCH,
  caption: (h) =>
    ready(h, tallest, 0.012)
      ? "h = 2R/√3: this is the largest cylinder in the sphere."
      : "The sphere stays. A higher cylinder must be thinner.",
};

function CanInCone({ v: y }: { v: number }) {
  // The cone has the height h = 1 and the half angle 28°.
  const H = 300;
  const [cx, base] = [190, 340];
  const slope = tan(28 * deg);
  const [R, r] = [H * slope, (1 - y) * H * slope];
  const best = ready(y, 1 / 3, 0.006);
  return (
    <Bench
      id="can-cone"
      tint={["#FFFBEB", "#FCEFC7"]}
      graph={{
        f: (x) => x * (1 - x) ** 2,
        x: [0, 1],
        y: [0, 0.18],
        v: y,
        names: ["x ÷ h", "V ÷ (πh³ tan²α)"],
        best: [1 / 3, "1/3"],
      }}
      lines={[
        `x = ${num(y)} h`,
        `r = (h − x) tan α`,
        best
          ? "V = (4/27) πh³ tan²α"
          : `V = ${num(y * (1 - y) ** 2, 3)} πh³ tan²α`,
      ]}
    >
      <Can
        id="can-cone"
        cx={cx}
        base={base}
        r={r}
        h={y * H}
        tilt={0.2}
        fill={best ? "#4ADE80" : "#60A5FA"}
        edge={best ? "#166534" : "#1E3A8A"}
        top={best ? "#DCFCE7" : "#DBEAFE"}
      />
      <Cone
        id="cone-out"
        cx={cx}
        base={base}
        r={R}
        h={H}
        tilt={0.2}
        opacity={0.42}
      />
      <path
        d={`M${cx} ${base - H}V${base}`}
        stroke="#1E293B"
        strokeWidth="2.5"
        strokeDasharray="6 5"
      />
      <path
        d={`M${cx} ${base - H + 52}A52 52 0 0 0 ${px(cx + 52 * sin(28 * deg))} ${px(base - H + 52 * cos(28 * deg))}`}
        fill="none"
        stroke="#C0222E"
        strokeWidth="3"
      />
      <Words x={cx + 18} y={base - H + 72} color="#C0222E" size={17}>
        α
      </Words>
      <Measure from={[22, base]} to={[22, base - H]} color="#92400E" away={12}>
        h
      </Measure>
      <Measure
        from={[cx + r + 14, base]}
        to={[cx + r + 14, base - y * H]}
        color={BLUE}
        away={12}
      >
        x
      </Measure>
      <Measure from={[cx, base - y * H]} to={[cx + r, base - y * H]} away={-12}>
        r
      </Measure>
    </Bench>
  );
}
export const canInCone: Story = {
  title: "A cylinder inside a fixed cone of height h",
  control: {
    id: "x",
    label: "Height of the cylinder",
    unit: "h",
    min: 0.05,
    max: 0.9,
    step: 0.005,
    initial: 0.7,
    display: (x) => num(x),
  },
  readouts: (x) => [
    ["Height of the cylinder", `${num(x)} h`],
    ["Radius (h − x) tan α", `${num(1 - x)} h tan α`],
    ["Volume (4/27 = 0.148)", `${num(x * (1 - x) ** 2, 3)} πh³tan²α`],
  ],
  scene: CanInCone,
  phone: BENCH,
  caption: (x) =>
    ready(x, 1 / 3, 0.006)
      ? "The cylinder is one third as high as the cone. Now its volume is largest."
      : "The cone stays. A higher cylinder must be thinner.",
};

/* ---------- One cone, three conditions ---------- */

interface ConeSpec {
  id: string;
  title: string;
  /** Radius and height for one value of the slider. */
  size: (v: number) => [r: number, h: number];
  zoom: number;
  control: Story["control"];
  graph: Omit<React.ComponentProps<typeof Bench>["graph"], "v">;
  room: number;
  note: [usual: string, best: string];
  lines: (v: number, r: number, h: number, l: number) => string[];
  readouts: (v: number, r: number, h: number, l: number) => [string, string][];
  tint: [string, string];
}
function coneStory(spec: ConeSpec): Story {
  function Scene({ v }: { v: number }) {
    const [r, h] = spec.size(v);
    const l = hypot(r, h);
    const k = spec.zoom;
    const [cx, base] = [186, 330];
    const best = ready(v, spec.graph.best![0], spec.room);
    const angle = Math.atan2(r, h);
    const arc = Math.min(48, h * k * 0.45);
    return (
      <Bench
        id={spec.id}
        tint={spec.tint}
        graph={{ ...spec.graph, v }}
        lines={spec.lines(v, r, h, l)}
      >
        <Words x={16} y={28} anchor="start" size={16}>
          {spec.note[best ? 1 : 0]}
        </Words>
        <Cone
          id={spec.id}
          cx={cx}
          base={base}
          r={r * k}
          h={h * k}
          fill={best ? "#4ADE80" : "#FBBF24"}
          edge={best ? "#166534" : "#92400E"}
          light={best ? "#DCFCE7" : "#FEF3C7"}
        />
        <path
          d={`M${cx} ${px(base - h * k)}V${base}H${px(cx + r * k)}`}
          fill="none"
          stroke="#1E293B"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        <path
          d={`M${cx} ${px(base - h * k + arc)}A${px(arc)} ${px(arc)} 0 0 0 ${px(cx + arc * sin(angle))} ${px(base - h * k + arc * cos(angle))}`}
          fill="none"
          stroke="#7C3AED"
          strokeWidth="3"
        />
        <Words x={cx - 9} y={base - (h * k) / 2 + 6} anchor="end" color={BLUE}>
          h
        </Words>
        <Words x={cx + (r * k) / 2} y={base + 18} color="#C0222E">
          r
        </Words>
        <Words
          x={cx + (r * k) / 2 + 14}
          y={base - (h * k) / 2 - 6}
          anchor="start"
          color="#15803D"
        >
          l
        </Words>
        <Words
          x={cx + (arc + 16) * sin(angle / 2)}
          y={base - h * k + (arc + 16) * cos(angle / 2) + 5}
          color="#7C3AED"
        >
          α
        </Words>
      </Bench>
    );
  }
  return {
    title: spec.title,
    control: spec.control,
    readouts: (v) => {
      const [r, h] = spec.size(v);
      return spec.readouts(v, r, h, hypot(r, h));
    },
    scene: Scene,
    phone: BENCH,
    caption: (v) =>
      ready(v, spec.graph.best![0], spec.room)
        ? `This is the best cone. ${spec.note[1]}.`
        : `${spec.note[0]}. Look for the ${spec.graph.lowest ? "lowest" : "highest"} point of the curve.`,
  };
}
// Volume 125√2 π/3, so that the best radius is 5.
const HOLD = 125 * sqrt(2);
export const tent = coneStory({
  id: "tent",
  title: "Cones with the same volume but different curved surfaces",
  tint: ["#F0F9FF", "#D4ECFA"],
  size: (r) => [r, HOLD / (r * r)],
  zoom: 14.5,
  control: {
    id: "r",
    label: "Radius of the base",
    unit: "cm",
    min: 3.1,
    max: 9,
    step: 0.05,
    initial: 3.3,
    display: (r) => num(r),
  },
  graph: {
    f: (r) => PI * r * hypot(r, HOLD / (r * r)),
    x: [2.6, 10],
    y: [90, 330],
    names: ["r (cm)", "Curved surface (cm²)"],
    best: [5, "5"],
    lowest: true,
  },
  room: 0.04,
  note: ["The volume is always the same", "Least surface: h = √2 r"],
  lines: (_, r, h, l) => [
    `r = ${num(r)}, h = ${num(h)}`,
    `h ÷ r = ${num(h / r)}   (√2 = 1.41)`,
    `S = πrl = ${num(PI * r * l, 1)} cm²`,
  ],
  readouts: (_, r, h, l) => [
    ["Height", `${num(h)} cm`],
    ["Height ÷ radius", num(h / r)],
    ["Curved surface πrl", `${num(PI * r * l, 1)} cm²`],
  ],
});
const wideAngle = Math.atan(sqrt(2)) / deg;
export const slant = coneStory({
  id: "slant",
  title: "Cones with the same slant height l but different angles",
  tint: ["#FDF4FF", "#F5DDFB"],
  size: (t) => [10 * sin(t * deg), 10 * cos(t * deg)],
  zoom: 17,
  control: {
    id: "a",
    label: "Semi-vertical angle α",
    unit: "°",
    min: 10,
    max: 85,
    step: 0.1,
    initial: 20,
    display: (a) => num(a, 1),
  },
  graph: {
    f: (t) => (1000 * PI * sin(t * deg) ** 2 * cos(t * deg)) / 3,
    x: [0, 90],
    y: [0, 480],
    names: ["α (°)", "Volume (cm³)"],
    best: [wideAngle, "54.7°"],
  },
  room: 0.5,
  note: ["The slant height l = 10 cm is fixed", "Most volume: tan α = √2"],
  lines: (t, r, h) => [
    `r = l sin α = ${num(r)}`,
    `h = l cos α = ${num(h)}`,
    `tan α = ${num(tan(t * deg))}   (√2 = 1.41)`,
    `V = ${num((PI * r * r * h) / 3, 1)} cm³`,
  ],
  readouts: (t, r, h) => [
    ["Radius and height", `${num(r, 1)} and ${num(h, 1)} cm`],
    ["tan α", num(tan(t * deg))],
    ["Volume", `${num((PI * r * r * h) / 3, 1)} cm³`],
  ],
});
export const surface = coneStory({
  id: "surface",
  title: "Cones with the same total surface but different shapes",
  tint: ["#F7FEE7", "#E4F7C5"],
  size: (r) => [r, sqrt(Math.max(0, (144 / r) ** 2 - 288))],
  zoom: 9,
  control: {
    id: "r",
    label: "Radius of the base",
    unit: "cm",
    min: 4.3,
    max: 8.4,
    step: 0.02,
    initial: 4.4,
    display: (r) => num(r),
  },
  graph: {
    f: (r) => (PI / 3) * r * r * sqrt(Math.max(0, (144 / r) ** 2 - 288)),
    x: [3, sqrt(72)],
    y: [300, 700],
    names: ["r (cm)", "Volume (cm³)"],
    best: [6, "6"],
  },
  room: 0.04,
  note: ["πr² + πrl = 144π cm² is fixed", "Most volume: l = 3r"],
  lines: (_, r, h, l) => [
    `r = ${num(r)}, l = ${num(l)}`,
    `sin α = r/l = ${num(r / l, 3)}`,
    `V = ${num((PI * r * r * h) / 3, 1)} cm³`,
  ],
  readouts: (_, r, h, l) => [
    ["Slant height l", `${num(l)} cm`],
    ["sin α = r/l (1/3 = 0.333)", num(r / l, 3)],
    ["Volume", `${num((PI * r * r * h) / 3, 1)} cm³`],
  ],
});

/* ---------- Nearest point of a parabola ---------- */

const nearest = 2 * sqrt(2);
function Nearest({ v: x }: { v: number }) {
  // One unit has the same length on both axes, so distances are true.
  const k = 40;
  const [cx, base] = [192, 336];
  const y = (x * x) / 2;
  const far = hypot(x, y - 5);
  const best = ready(Math.abs(x), nearest, 0.03);
  const at: [number, number] = [px(cx + x * k), px(base - y * k)];
  const curve = trace(
    (u) => (u * u) / 2,
    [-4, 4],
    (u) => px(cx + u * k),
    (u) => px(base - u * k),
    [0, 8.5],
  );
  return (
    <Bench
      id="nearest"
      tint={["#EAF6FF", "#D9F3E3"]}
      graph={{
        f: (u) => hypot(u, (u * u) / 2 - 5),
        x: [-4, 4],
        y: [2.4, 5.6],
        v: x,
        names: ["x", "Distance d"],
        best: [nearest, "2√2"],
        lowest: true,
      }}
      lines={[
        `P = (${num(x)}, ${num(y)})`,
        "d² = x² + (y − 5)²",
        `d = ${num(far, 3)}`,
      ]}
    >
      <g stroke="#B9D9CB">
        {[-4, -3, -2, -1, 1, 2, 3, 4].map((u) => (
          <line key={u} x1={cx + u * k} x2={cx + u * k} y1="10" y2="370" />
        ))}
        {[1, 2, 3, 4, 5, 6, 7, 8].map((u) => (
          <line key={u} x1="10" x2="376" y1={base - u * k} y2={base - u * k} />
        ))}
      </g>
      <path d={curve} fill="none" stroke={BLUE} strokeWidth="5" />
      <path
        d={`M10 ${base}H376M${cx} 8V372`}
        stroke="#1E293B"
        strokeWidth="2.5"
      />
      <line
        x1={cx}
        y1={base - 5 * k}
        x2={at[0]}
        y2={at[1]}
        stroke={best ? GREEN : "#C0222E"}
        strokeWidth="4"
        strokeDasharray="8 5"
      />
      <circle
        cx={cx}
        cy={base - 5 * k}
        r="8"
        fill="#F59E0B"
        stroke="#fff"
        strokeWidth="2"
      />
      <Words x={cx + 12} y={base - 5 * k - 10} anchor="start">
        (0, 5)
      </Words>
      <circle
        cx={at[0]}
        cy={at[1]}
        r="9"
        fill={best ? GREEN : "#C0222E"}
        stroke="#fff"
        strokeWidth="2.5"
      />
      <Words
        x={at[0] + (x > 0 ? 14 : -14)}
        y={at[1] + 22}
        anchor={x > 0 ? "start" : "end"}
        size={17}
      >
        P
      </Words>
      <Words x={112} y={34} color={BLUE} size={17}>
        x² = 2y
      </Words>
    </Bench>
  );
}
export const nearestPoint: Story = {
  title: "A point P moves on the parabola x² = 2y",
  control: {
    id: "x",
    label: "x of the point P",
    min: -3.6,
    max: 3.6,
    step: 0.02,
    initial: 0.6,
    display: (x) => num(x),
  },
  readouts: (x) => [
    ["y = x²/2", num((x * x) / 2)],
    ["Distance from (0, 5)", num(hypot(x, (x * x) / 2 - 5), 3)],
    ["Least distance", "3"],
  ],
  scene: Nearest,
  phone: BENCH,
  caption: (x) =>
    ready(Math.abs(x), nearest, 0.03)
      ? "This point of the parabola is nearest to (0, 5)."
      : "P runs along the parabola. The dashed line is its distance from (0, 5).",
};
