"use client";

import React, { useId } from "react";
import { Pill } from "../../inverse-trigonometric-functions/2d-frames/fair";
import { useLook } from "../../shared/device";
import { px, type Story } from "../../shared/frames";
import { Words } from "../../shared/graph-math";
import { BAD, GOOD, Kid, LINK } from "../../shared/people";
import { Air } from "../../shared/scenery";

/* Order and degree as a house: every derivative lives one floor higher. */

const NAMES = ["y", "y′", "y″", "y‴", "y⁗"];
export interface HouseSpec {
  title: string;
  /** The equation in plain text. */
  equation: string;
  /** Names of the floors, if they are not y, y′, y″ … */
  names?: string[];
  /** Floor → how this derivative stands in the equation. */
  lamps: Record<number, string>;
  order: number;
  /** null: a derivative is locked inside sin, cos or e. */
  degree: number | null;
  /** The locked derivative: "sin (y‴)". */
  locked?: string;
  kid?: number;
}
const clamp = (n: number, low = 0, high = 1) =>
  Math.min(high, Math.max(low, n));

/** Building with a lift. `lit` is the text in the window of a floor. */
function Building({
  floors,
  now,
  names,
  lit,
  top,
  crown,
  kid,
}: {
  floors: number;
  /** Floor of the lift. */
  now: number;
  names: string[];
  lit: (floor: number) => {
    text: string;
    on: boolean;
    seen: boolean;
    frame?: string;
  };
  top: string;
  crown?: string;
  kid: number;
}) {
  const { phone } = useLook();
  const [left, wide, ground, roof] = phone
    ? [16, 328, 274, 46]
    : [26, 366, 356, 56];
  const high = (ground - roof) / floors;
  const shaft = phone ? 58 : 70;
  const font = phone ? 13 : 15;
  const lift = clamp(now, 0, floors - 1);
  return (
    <g>
      <path
        d={`M${left - 8} ${roof}H${left + wide + 8}L${left + wide - 14} ${roof - 18}H${left + 14}Z`}
        fill="#7F1D1D"
      />
      <Pill
        at={[left + wide / 2, phone ? 15 : 19]}
        text={top}
        color="#0F172A"
        fill="#0F172A"
        size={Math.min(phone ? 13 : 15, (wide - 20) / (top.length * 0.58))}
      />
      <rect
        x={left}
        y={roof}
        width={wide}
        height={ground - roof}
        fill="#FDF6EC"
        stroke="#7F1D1D"
        strokeWidth="2"
      />
      <rect
        x={left}
        y={roof}
        width={shaft}
        height={ground - roof}
        fill="#CBD5E1"
      />
      {Array.from({ length: floors }, (_, floor) => {
        const y = ground - (floor + 1) * high;
        const { text, on, seen, frame } = lit(floor);
        const [wx, ww] = [left + shaft + 54, wide - shaft - 66];
        const size = Math.min(font, (ww - 14) / (text.length * 0.56));
        return (
          <g key={floor}>
            {floor > 0 && (
              <path
                d={`M${left} ${px(y + high)}h${wide}`}
                stroke="#B08968"
                strokeWidth="3"
              />
            )}
            <text
              x={left + shaft + 27}
              y={px(y + high / 2 + font * 0.42)}
              textAnchor="middle"
              fontSize={font + 5}
              fontWeight="800"
              fill={seen && on ? "#B45309" : "#64748B"}
            >
              {names[floor]}
            </text>
            <rect
              x={wx}
              y={px(y + high * 0.16)}
              width={ww}
              height={px(high * 0.68)}
              rx="7"
              fill={!seen ? "#94A3B8" : on ? "#FDE68A" : "#475569"}
              stroke={frame ?? (seen && on ? "#D97706" : "#334155")}
              strokeWidth={frame ? 4 : 2}
            />
            <text
              x={wx + ww / 2}
              y={px(y + high / 2 + size * 0.36)}
              textAnchor="middle"
              fontSize={px(size)}
              fontWeight="700"
              fill={!seen ? "#E2E8F0" : on ? "#451A03" : "#CBD5E1"}
            >
              {seen ? text : "?"}
            </text>
          </g>
        );
      })}
      {crown && (
        <Pill
          at={[left + wide / 2, roof - 1]}
          text={crown}
          color={GOOD}
          fill={GOOD}
          size={phone ? 12.5 : 14}
        />
      )}
      <path
        d={`M${left + shaft / 2} ${roof}V${px(ground - (lift + 1) * high + 4)}`}
        stroke="#475569"
        strokeWidth="2"
      />
      <g
        transform={`translate(${left + shaft / 2} ${px(ground - lift * high - 3)})`}
      >
        <rect
          x={-shaft / 2 + 5}
          y={px(-high + 9)}
          width={shaft - 10}
          height={px(high - 9)}
          rx="6"
          fill="#fff"
          stroke="#1E3A8A"
          strokeWidth="2.4"
        />
        <Kid
          name=""
          at={[0, -(high - 9) * 0.42]}
          i={kid}
          size={Math.min(0.62, (high - 14) / 62)}
        />
      </g>
    </g>
  );
}
/** Card beside the house. */
const Info = ({
  at: [x, y],
  wide,
  high,
  title,
  text,
  color,
}: {
  at: [number, number];
  wide: number;
  high: number;
  title: string;
  text: string;
  color: string;
}) => {
  const { phone } = useLook();
  const size = Math.min(phone ? 16 : 21, (wide - 16) / (text.length * 0.56));
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={wide}
        height={high}
        rx="12"
        fill="#fff"
        stroke={color}
        strokeWidth="2.4"
      />
      <text
        x={x + wide / 2}
        y={px(y + high * 0.33)}
        textAnchor="middle"
        fontSize={px(
          Math.min(phone ? 12 : 14, (wide - 12) / (title.length * 0.54)),
        )}
        fontWeight="600"
        fill="#475569"
      >
        {title}
      </text>
      <text
        x={x + wide / 2}
        y={px(y + high * 0.74)}
        textAnchor="middle"
        fontSize={px(size)}
        fontWeight="800"
        fill={color}
      >
        {text}
      </text>
    </g>
  );
};
const Back = () => {
  const { phone } = useLook();
  const id = useId();
  return (
    <g key={id}>
      <Air W={phone ? 360 : 640} H={phone ? 360 : 380} />
      <rect
        y={phone ? 272 : 354}
        width={phone ? 360 : 640}
        height="110"
        fill="#86C36B"
      />
    </g>
  );
};

/** Which floor is the highest one with a light? This is the order. */
export function house({
  title,
  equation,
  names = NAMES,
  lamps,
  order,
  degree,
  locked,
  kid = 1,
}: HouseSpec): Story {
  const floors = Math.min(names.length, order + 2);
  const top = floors - 1;
  const end = top + 1;
  const best = (v: number) =>
    Math.max(
      -1,
      ...Object.keys(lamps)
        .map(Number)
        .filter((floor) => floor <= v + 0.35),
    );
  const done = (v: number) => v > top + 0.45;
  const answer = degree === null ? "not defined" : String(degree);
  return {
    title,
    control: {
      id: "floor",
      label: "Go up in the house",
      min: 0,
      max: end,
      step: 0.05,
      initial: Math.min(1, order),
      display: (v) =>
        done(v) ? "all floors seen" : `floor ${Math.round(Math.min(v, top))}`,
    },
    readouts: (v) => [
      ["Highest light so far", best(v) >= 0 ? names[best(v)] : "none"],
      ["Order", done(v) ? String(order) : "…"],
      ["Degree", done(v) ? answer : "…"],
    ],
    phone: { view: [0, 0, 360, 360] },
    scene: function HouseOfDerivatives({ v }) {
      const { phone } = useLook();
      const ready = done(v);
      const [x, y, w, h] = phone ? [16, 286, 158, 62] : [420, 74, 196, 86];
      return (
        <>
          <Back />
          <Building
            floors={floors}
            now={v}
            names={names}
            top={equation}
            kid={kid}
            lit={(floor) => ({
              text: lamps[floor] ?? "not in the equation",
              on: lamps[floor] !== undefined,
              seen: v >= floor - 0.35,
              frame:
                ready && floor === order
                  ? GOOD
                  : ready && degree === null && lamps[floor] === locked
                    ? BAD
                    : undefined,
            })}
          />
          <Info
            at={[x, y]}
            wide={w}
            high={h}
            title={ready ? "order: highest light" : "highest light so far"}
            text={ready ? String(order) : best(v) >= 0 ? names[best(v)] : "—"}
            color={ready ? GOOD : "#B45309"}
          />
          <Info
            at={phone ? [x + 170, y] : [x, y + 108]}
            wide={w}
            high={h}
            title={
              degree === null && ready
                ? `${locked} is locked in`
                : "degree: power of this light"
            }
            text={ready ? answer : "?"}
            color={!ready ? "#64748B" : degree === null ? BAD : LINK}
          />
          {!phone && (
            <Words x={518} y={312} size={13.5} color="#14532D" halo={false}>
              {ready ? "All floors are checked." : "Move the slider to go up."}
            </Words>
          )}
        </>
      );
    },
    caption: (v) =>
      !done(v)
        ? "Every derivative lives one floor higher. A light means: this derivative is in the equation."
        : degree === null
          ? `The highest light is on floor ${order}. But ${locked} is locked inside another function, so there is no degree.`
          : `The highest light is ${names[order]}: order ${order}. It has the power ${degree}: degree ${degree}.`,
  };
}

/** Every integration brings one constant. A condition gives it a number. */
export function constants({
  title,
  order,
  fix,
  kid = 2,
}: {
  title: string;
  order: number;
  /** All constants get a number: particular solution. */
  fix?: boolean;
  kid?: number;
}): Story {
  const low = ["₀", "₁", "₂", "₃", "₄"];
  const steps = (v: number) => Math.floor(v + 1e-6);
  return {
    title,
    control: {
      id: "steps",
      label: fix ? "Use the conditions" : "Integrate, one floor down",
      min: 0,
      max: order,
      step: 0.05,
      initial: 1,
      display: (v) =>
        fix ? `${steps(v)} used` : `${steps(v)} times integrated`,
    },
    readouts: (v) => [
      ["Order", String(order)],
      fix
        ? ["Constants with a number", String(steps(v))]
        : ["Integrations", String(steps(v))],
      ["Free constants", String(fix ? order - steps(v) : steps(v))],
    ],
    phone: { view: [0, 0, 360, 360] },
    scene: function Constants({ v }) {
      const { phone } = useLook();
      const [x, y, w, h] = phone ? [16, 286, 158, 62] : [420, 74, 196, 86];
      const count = steps(v);
      return (
        <>
          <Back />
          <Building
            floors={order + 1}
            now={fix ? 0 : order - v}
            names={NAMES}
            top={
              fix
                ? `particular solution, order ${order}`
                : `equation of order ${order}`
            }
            kid={kid}
            lit={(floor) => {
              const k = order - floor;
              if (floor === order)
                return { text: "the equation", on: true, seen: true };
              return fix
                ? {
                    text:
                      k <= count
                        ? `C${low[k]} = a number`
                        : `C${low[k]} is free`,
                    on: k > count,
                    seen: true,
                  }
                : { text: `+ C${low[k]}`, on: true, seen: k <= count };
            }}
          />
          <Info
            at={[x, y]}
            wide={w}
            high={h}
            title={fix ? "conditions used" : "integrations"}
            text={String(count)}
            color="#B45309"
          />
          <Info
            at={phone ? [x + 170, y] : [x, y + 108]}
            wide={w}
            high={h}
            title="free constants"
            text={String(fix ? order - count : count)}
            color={count === order ? GOOD : LINK}
          />
        </>
      );
    },
    caption: (v) =>
      fix
        ? steps(v) === order
          ? "Every constant has a number now. In a particular solution no constant is free."
          : "Each condition gives one constant a number."
        : steps(v) === order
          ? `From the top floor down to y we integrate ${order} times. So the general solution has ${order} constants.`
          : "One floor down means: integrate once. This brings one new constant.",
  };
}
