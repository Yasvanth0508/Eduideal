import React, { useId } from "react";
import { num, px, type Story } from "../../shared/frames";
import { scale, steps, Words } from "../../shared/graph";
import { problems } from "../problems";
import {
  corners,
  cut,
  endless,
  meets,
  valueOf,
  type Problem,
  type Spot,
} from "../region";

const COLORS = ["#2563EB", "#D97706", "#7C3AED"];
/** Writes 1.0526 as 20/19, and whole numbers as they are. */
export function fraction(n: number) {
  for (const below of [1, 2, 3, 4, 5, 19]) {
    const top = n * below;
    if (Math.abs(top - Math.round(top)) < 1e-6)
      return `${num(Math.round(top))}${below === 1 ? "" : `/${below}`}`;
  }
  return num(n);
}
const spotName = ([x, y]: Spot) => `(${fraction(x)}, ${fraction(y)})`;
const signed = (n: number, letter: string, first = false) => {
  const size = Math.abs(n) === 1 ? "" : num(Math.abs(n));
  const sign = n < 0 ? "−" : first ? "" : "+";
  return `${sign}${first ? "" : " "}${size}${letter}`;
};
export const objective = ({ p, q }: Problem) =>
  `${signed(p, "x", true)} ${signed(q, "y")}`;

interface Look {
  title: string;
  /** Range of the slider for Z. */
  z: [number, number];
  step: number;
  start: number;
  /** Text when the line stands at its best place. */
  best: Record<string, string>;
  /** Place of each line name: part of the way along the visible line. */
  names: number[];
}

function regionStory(problem: Problem, look: Look): Story {
  const { rules, p, q, wide, high } = problem;
  const { X, Y } = scale([0, wide], [0, high], [46, 24, 346, 316]);
  // Drawn a little beyond the paper, so that an open region has no edge there.
  const shape = cut({ rules, wide: wide * 1.08, high: high * 1.12 });
  const open = endless(problem);
  const points = corners(problem);
  const values = points.map((spot) => valueOf(problem, spot));
  const [least, most] = [Math.min(...values), Math.max(...values)];
  const path = (list: Spot[]) =>
    list.length ? `M${list.map(([x, y]) => `${X(x)} ${Y(y)}`).join("L")}Z` : "";
  /** Visible part of a x + b y = c. */
  const line = (a: number, b: number, c: number): [Spot, Spot] | null => {
    const ends: Spot[] = [];
    const [w, h] = [wide * 1.04, high * 1.04];
    const [x0, y0] = [-wide * 0.05, -high * 0.05];
    if (Math.abs(b) > 1e-9)
      for (const x of [x0, w]) {
        const y = (c - a * x) / b;
        if (y >= y0 - 1e-9 && y <= h + 1e-9) ends.push([x, y]);
      }
    if (Math.abs(a) > 1e-9)
      for (const y of [y0, h]) {
        const x = (c - b * y) / a;
        if (x >= x0 - 1e-9 && x <= w + 1e-9) ends.push([x, y]);
      }
    return ends.length > 1 ? [ends[0], ends[ends.length - 1]] : null;
  };
  const near = (a: number, b: number) =>
    Math.abs(a - b) <= look.step * 0.6 + 1e-9;
  const goalOf = (z: number) =>
    Object.keys(look.best).find((key) => near(Number(key), z));

  function Scene({ v: z }: { v: number }) {
    const id = useId().replaceAll(":", "");
    const best = goalOf(z);
    const now = line(p, q, z);
    const touch = meets(problem, z);
    const tone = best !== undefined ? "#16A34A" : "#C0222E";
    const rows = points.map((spot, i) => ({ spot, value: values[i] }));
    const top = 62;
    return (
      <>
        <defs>
          <clipPath id={`${id}-paper`}>
            <rect x="32" y="12" width="374" height="342" />
          </clipPath>
          <pattern
            id={`${id}-dots`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <rect width="12" height="12" fill="#BBF7D0" />
            <path d="M0 12L12 0" stroke="#4ADE80" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="#F8FAFC" />
        <rect x="32" y="12" width="374" height="342" fill="#fff" />
        <g clipPath={`url(#${id}-paper)`}>
          <g stroke="#E2E8F0">
            {steps([0, wide], 6).map(([x]) => (
              <line key={x} x1={X(x)} x2={X(x)} y1="12" y2="354" />
            ))}
            {steps([0, high], 6).map(([y]) => (
              <line key={y} x1="32" x2="406" y1={Y(y)} y2={Y(y)} />
            ))}
          </g>
          <path d={path(shape)} fill={`url(#${id}-dots)`} />
          {rules.map(({ a, b, c, name }, i) => {
            const ends = line(a, b, c);
            if (!ends) return null;
            const [[x0, y0], [x1, y1]] = ends;
            const t = look.names[i];
            const [sx, sy] = [X(x0 + t * (x1 - x0)), Y(y0 + t * (y1 - y0))];
            const turn =
              (Math.atan2(Y(y1) - Y(y0), X(x1) - X(x0)) * 180) / Math.PI;
            const flat =
              turn > 90 ? turn - 180 : turn < -90 ? turn + 180 : turn;
            return (
              <g key={name}>
                <line
                  x1={X(x0)}
                  y1={Y(y0)}
                  x2={X(x1)}
                  y2={Y(y1)}
                  stroke={COLORS[i]}
                  strokeWidth="4"
                />
                <g transform={`translate(${sx} ${sy}) rotate(${px(flat)})`}>
                  <Words x={0} y={-8} size={14.5} color={COLORS[i]}>
                    {name}
                  </Words>
                </g>
              </g>
            );
          })}
          {now && (
            <line
              x1={X(now[0][0])}
              y1={Y(now[0][1])}
              x2={X(now[1][0])}
              y2={Y(now[1][1])}
              stroke={tone}
              strokeWidth="5"
              strokeDasharray="12 7"
              strokeLinecap="round"
            />
          )}
        </g>
        <g stroke="#1E293B" strokeWidth="2.4">
          <line x1="32" x2="414" y1={Y(0)} y2={Y(0)} />
          <line x1={X(0)} x2={X(0)} y1="8" y2="356" />
        </g>
        <path d={`M421 ${Y(0)}l-10 -5v10Z`} fill="#1E293B" />
        <path d={`M${X(0)} 3l-5 10h10Z`} fill="#1E293B" />
        <Words x={412} y={Y(0) - 9} size={15}>
          x
        </Words>
        <Words x={X(0) + 13} y={16} size={15}>
          y
        </Words>
        {steps([0, wide], 6).map(([x, name]) =>
          x < 1e-9 || X(x) > 392 ? null : (
            <Words
              key={x}
              x={X(x)}
              y={Y(0) + 19}
              size={13.5}
              weight={600}
              color="#475569"
            >
              {name}
            </Words>
          ),
        )}
        {steps([0, high], 6).map(([y, name]) =>
          y < 1e-9 || Y(y) < 26 ? null : (
            <Words
              key={y}
              x={X(0) - 7}
              y={Y(y) + 5}
              size={13.5}
              weight={600}
              color="#475569"
              anchor="end"
            >
              {name}
            </Words>
          ),
        )}
        {points.map((spot, i) => {
          const hit = near(values[i], z);
          return (
            <g key={i}>
              <circle
                cx={X(spot[0])}
                cy={Y(spot[1])}
                r={hit ? 10 : 7}
                fill={hit ? "#F59E0B" : "#1E293B"}
                stroke="#fff"
                strokeWidth="2.5"
              />
              <Words
                x={X(spot[0]) + (spot[0] > wide * 0.7 ? -10 : 10)}
                y={Y(spot[1]) - 12}
                size={14.5}
                anchor={spot[0] > wide * 0.7 ? "end" : "start"}
              >
                {spotName(spot)}
              </Words>
            </g>
          );
        })}
        {open && (
          <Words
            x={X(wide * 0.72)}
            y={Y(high * 0.84)}
            size={14.5}
            color="#166534"
          >
            goes on without end ↗
          </Words>
        )}
        {!shape.length && (
          <Words x={226} y={210} size={17} color="#B91C1C">
            No common region
          </Words>
        )}
        {/* Table of the corner points */}
        <rect
          x="422"
          y="12"
          width="208"
          height={rows.length ? 40 + rows.length * 30 : 74}
          rx="12"
          fill="#fff"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        {rows.length ? (
          <>
            <Words x={478} y={36} size={14.5} color="#475569" halo={false}>
              Corner
            </Words>
            <Words x={580} y={36} size={14.5} color="#475569" halo={false}>
              {`Z = ${objective(problem)}`}
            </Words>
            {rows.map(({ spot, value }, i) => {
              const hit = near(value, z);
              const end =
                (problem.goal !== "min" && Math.abs(value - most) < 1e-9) ||
                (problem.goal !== "max" && Math.abs(value - least) < 1e-9);
              return (
                <g key={i}>
                  {hit && (
                    <rect
                      x="427"
                      y={top + i * 30 - 17}
                      width="198"
                      height="26"
                      rx="6"
                      fill="#FEF3C7"
                    />
                  )}
                  <Words x={478} y={top + 2 + i * 30} size={15.5} halo={false}>
                    {spotName(spot)}
                  </Words>
                  <Words
                    x={580}
                    y={top + 2 + i * 30}
                    size={16}
                    halo={false}
                    color={end ? "#C0222E" : "#1E293B"}
                  >
                    {fraction(value)}
                  </Words>
                </g>
              );
            })}
          </>
        ) : (
          <>
            <Words x={526} y={42} size={15} halo={false}>
              No corner points:
            </Words>
            <Words x={526} y={66} size={15} halo={false}>
              no feasible region
            </Words>
          </>
        )}
        <rect
          x="422"
          y="248"
          width="208"
          height="106"
          rx="12"
          fill={best !== undefined ? "#DCFCE7" : "#fff"}
          stroke={best !== undefined ? "#16A34A" : "#CBD5E1"}
          strokeWidth="1.5"
        />
        <line
          x1="438"
          x2="476"
          y1="270"
          y2="270"
          stroke={tone}
          strokeWidth="5"
          strokeDasharray="12 7"
          strokeLinecap="round"
        />
        <Words x={552} y={276} size={17} halo={false}>
          {`Z = ${best !== undefined ? fraction(Number(best)) : num(z, 1)}`}
        </Words>
        {(best !== undefined
          ? look.best[best]
          : touch
            ? "The line meets|the region."
            : shape.length
              ? "No point of|the region."
              : "No point at all."
        )
          .split("|")
          .map((text, i) => (
            <Words
              key={i}
              x={526}
              y={306 + i * 23}
              size={15}
              halo={false}
              color={best !== undefined ? "#166534" : "#475569"}
            >
              {text}
            </Words>
          ))}
      </>
    );
  }
  return {
    title: look.title,
    control: {
      id: "z",
      label: `Move the line ${objective(problem)} = Z`,
      min: look.z[0],
      max: look.z[1],
      step: look.step,
      initial: look.start,
      display: (z) => {
        const best = goalOf(z);
        return best !== undefined ? fraction(Number(best)) : num(z, 1);
      },
    },
    readouts: (z) => [
      ["Value of Z", goalOf(z) ? fraction(Number(goalOf(z))) : num(z, 1)],
      ["Does the line meet the region?", meets(problem, z) ? "Yes" : "No"],
      [
        "Corner points",
        points.length ? points.map(spotName).join(" ") : "none",
      ],
    ],
    scene: Scene,
  };
}

export const region1 = regionStory(problems.q1, {
  title: "Region x + y ≤ 4 and the moving line 3x + 4y = Z",
  z: [0, 20],
  step: 0.1,
  start: 4,
  best: { 16: "Maximum: the line|only touches (0, 4)." },
  names: [0.62],
});
export const region2 = regionStory(problems.q2, {
  title: "Region of question 2 and the moving line −3x + 4y = Z",
  z: [-20, 18],
  step: 0.2,
  start: 8,
  best: { [-12]: "Minimum: the line|only touches (4, 0)." },
  names: [0.76, 0.18],
});
export const region3 = regionStory(problems.q3, {
  title: "Region of question 3 and the moving line 5x + 3y = Z",
  z: [0, 16],
  step: 0.05,
  start: 3,
  best: { [235 / 19]: "Maximum at|(20/19, 45/19)." },
  names: [0.78, 0.2],
});
export const region4 = regionStory(problems.q4, {
  title: "Open region of question 4 and the moving line 3x + 5y = Z",
  z: [3, 18],
  step: 0.1,
  start: 13,
  best: { 7: "Minimum at|(3/2, 1/2)." },
  names: [0.3, 0.27],
});
export const region5 = regionStory(problems.q5, {
  title: "Region of question 5 and the moving line 3x + 2y = Z",
  z: [0, 24],
  step: 0.1,
  start: 6,
  best: { 18: "Maximum: the line|only touches (4, 3)." },
  names: [0.76, 0.75],
});
export const region6 = regionStory(problems.q6, {
  title: "Open region of question 6 and the moving line x + 2y = Z",
  z: [2, 14],
  step: 0.1,
  start: 11,
  best: { 6: "Minimum on the whole|edge (6, 0) to (0, 3)." },
  names: [0.5, 0.72],
});
export const region7 = regionStory(problems.q7, {
  title: "Region of question 7 and the moving line 5x + 10y = Z",
  z: [150, 720],
  step: 5,
  start: 450,
  best: {
    300: "Minimum: the line|only touches (60, 0).",
    600: "Maximum on the edge|(120, 0) to (60, 30).",
  },
  names: [0.66, 0.35, 0.82],
});
export const region8 = regionStory(problems.q8, {
  title: "Region of question 8 and the moving line x + 2y = Z",
  z: [40, 460],
  step: 5,
  start: 250,
  best: {
    100: "Minimum on the edge|(0, 50) to (20, 40).",
    400: "Maximum: the line|only touches (0, 200).",
  },
  names: [0.6, 0.8, 0.62],
});
export const region9 = regionStory(problems.q9, {
  title: "Open region of question 9 and the moving line −x + 2y = Z",
  z: [-8, 9],
  step: 0.1,
  start: -4,
  best: { 1: "Largest corner value.|But Z can still grow!" },
  names: [0.86, 0.3, 0.2],
});
export const region10 = regionStory(problems.q10, {
  title: "Two half planes that never meet",
  z: [0, 10],
  step: 0.1,
  start: 4,
  best: {},
  names: [0.3, 0.72],
});
