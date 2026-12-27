import React from "react";
import { px } from "./frames";
import { GOOD } from "./people";

/* Cards with numbers beside a picture, or below it on a phone. */

export interface Fact {
  name: string;
  value: string;
  color?: string;
  /** The value that we look for. */
  ok?: boolean;
}
/** On a phone four cards stand in two rows. */
export const perRow = (n: number) => (n > 3 ? 2 : n);
/** Room for the cards below a picture. */
export const cardsHigh = (n: number) =>
  n ? 66 * Math.ceil(n / perRow(n)) + 10 : 0;

/** Two lines of nearly the same length. One line, if there is no space. */
export function halves(text: string): string[] {
  const words = text.split(" ");
  if (words.length < 2) return [text];
  const cuts = words
    .slice(1)
    .map((_, i) => [
      words.slice(0, i + 1).join(" "),
      words.slice(i + 1).join(" "),
    ]);
  const longest = (two: string[]) => Math.max(...two.map((s) => s.length));
  return cuts.reduce((a, b) => (longest(b) < longest(a) ? b : a));
}
/** A name in one line. In two lines, if it would be too small. */
export function Label({
  text,
  x,
  y,
  width,
  size,
  small,
  color = "#475569",
}: {
  text: string;
  x: number;
  /** Middle of the text. */
  y: number;
  width: number;
  size: number;
  /** Below this size the text goes to two lines. */
  small: number;
  color?: string;
}) {
  const fit = (s: string) => width / (s.length * 0.55);
  const lines = Math.min(size, fit(text)) >= small ? [text] : halves(text);
  const font = Math.min(
    lines.length > 1 ? (size + small) / 2 : size,
    ...lines.map(fit),
  );
  return (
    <text textAnchor="middle" fontSize={px(font)} fontWeight="600" fill={color}>
      {lines.map((line, i) => (
        <tspan
          key={line}
          x={px(x)}
          y={px(y + font * (0.35 + 1.08 * (i - (lines.length - 1) / 2)))}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}

export function FactCards({
  list,
  phone,
  side = 184,
  top,
}: {
  list: Fact[];
  phone: boolean;
  /** Width of the column on a computer. */
  side?: number;
  /** End of the picture on a phone. */
  top: number;
}) {
  const row = perRow(list.length);
  const [cw, ch] = phone
    ? [(360 - 8 * (row + 1)) / row, 58]
    : [side - 18, Math.min(92, (380 - 10 * (list.length + 1)) / list.length)];
  return (
    <>
      {list.map(({ name, value, color = "#334155", ok }, i) => {
        const [cx, cy] = phone
          ? [8 + (i % row) * (cw + 8), top + 8 + Math.floor(i / row) * (ch + 8)]
          : [9, 10 + i * (ch + 10)];
        const tone = ok ? GOOD : color;
        const text = ok ? `${value} ✓` : value;
        return (
          <g key={i}>
            <rect
              x={px(cx)}
              y={px(cy)}
              width={px(cw)}
              height={px(ch)}
              rx="10"
              fill={ok ? "#ECFDF5" : "#fff"}
              stroke={tone}
              strokeWidth="2"
            />
            <Label
              text={name}
              x={cx + cw / 2}
              y={cy + ch * 0.28}
              width={cw - 10}
              size={phone ? 11.5 : 13.5}
              small={phone ? 10 : 11.5}
            />
            <text
              x={px(cx + cw / 2)}
              y={px(cy + ch * 0.8)}
              textAnchor="middle"
              fontSize={px(
                Math.min(phone ? 16 : 20, (cw - 12) / (text.length * 0.58)),
              )}
              fontWeight="800"
              fill={tone}
            >
              {text}
            </text>
          </g>
        );
      })}
    </>
  );
}
