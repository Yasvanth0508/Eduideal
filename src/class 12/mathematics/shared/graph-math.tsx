import React from "react";
import { useLook } from "./device";
import { num, px } from "./frames";

type Pair = [low: number, high: number];
type Mark = [at: number, name: string];
type Fn = (x: number) => number;
const INK = "#1E293B";

/** Places of numbers inside a box of the picture. */
export function scale(
  [x0, x1]: Pair,
  [y0, y1]: Pair,
  [left, top, width, height]: [number, number, number, number],
) {
  return {
    X: (x: number) => px(left + ((x - x0) / (x1 - x0)) * width),
    Y: (y: number) => px(top + height - ((y - y0) / (y1 - y0)) * height),
  };
}
/** Round steps for the numbers on an axis. */
export function steps([low, high]: Pair, count = 7): Mark[] {
  const rough = (high - low) / count;
  const ten = 10 ** Math.floor(Math.log10(rough));
  const size = [1, 2, 5, 10].find((n) => n * ten >= rough)! * ten;
  const marks: Mark[] = [];
  for (let i = Math.ceil(low / size); i * size <= high + 1e-9; i++)
    marks.push([i * size, num(i * size, 4)]);
  return marks;
}
/** Path of a curve. It is broken where the function has no value. */
export function trace(
  f: Fn,
  [from, to]: Pair,
  X: Fn,
  Y: Fn,
  [low, high]: Pair,
  count = 160,
) {
  let path = "";
  let pen = false;
  const reach = high - low;
  for (let i = 0; i <= count; i++) {
    const x = from + ((to - from) * i) / count;
    const y = f(x);
    if (!Number.isFinite(y)) {
      pen = false;
      continue;
    }
    const at = Math.min(high + reach, Math.max(low - reach, y));
    path += `${pen ? "L" : "M"}${X(x)} ${Y(at)}`;
    pen = true;
  }
  return path;
}

export function Words({
  x,
  y,
  size = 15,
  color = INK,
  anchor = "middle",
  weight = 700,
  halo = true,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  /** White edge, so that the text stays clear over lines. */
  halo?: boolean;
  children: string;
}) {
  const { text } = useLook();
  return (
    <text
      x={px(x)}
      y={px(y)}
      textAnchor={anchor}
      fontSize={px(size * text)}
      fontWeight={weight}
      fill={color}
      stroke={halo ? "#fff" : undefined}
      strokeWidth={halo ? 4 : undefined}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}
