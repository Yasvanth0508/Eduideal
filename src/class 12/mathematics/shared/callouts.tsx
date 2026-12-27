import React from "react";
import katex from "katex";

/** Name and equation of a line, written beside the picture. */
export interface Note {
  name: string;
  tex: string;
}
export interface Callout extends Note {
  color: string;
  left: number;
  top: number;
}
/** All boxes have the same size, in units of the 640 wide picture. */
export const BOX = { width: 304, height: 68 };
export const typeset = (tex: string) =>
  // Large fractions, so that small numbers stay easy to read.
  katex.renderToString(
    tex.includes("\\frac")
      ? `\\footnotesize ${tex.replaceAll("\\frac", "\\dfrac")}`
      : tex,
    {
      throwOnError: false,
      strict: false,
    },
  );

/** Boxes over a picture that is 640 units wide. The arrows are in the picture. */
export function Callouts({
  items,
  height,
}: {
  items: Callout[];
  height: number;
}) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {items.map(({ name, tex, color, left, top }) => (
        <div
          key={name}
          className="absolute flex flex-col items-center justify-center overflow-hidden rounded-[1.4cqw] border border-slate-300 bg-white text-center text-slate-900"
          style={{
            left: `${(left / 640) * 100}%`,
            top: `${(top / height) * 100}%`,
            width: `${(BOX.width / 640) * 100}%`,
            height: `${(BOX.height / height) * 100}%`,
            borderLeft: `max(3px, 0.7cqw) solid ${color}`,
          }}
        >
          <span
            className="font-semibold leading-tight text-slate-600"
            style={{ fontSize: "max(9px, 1.95cqw)" }}
          >
            {name}
          </span>
          <span
            className="mt-[0.8cqw] whitespace-nowrap leading-tight [&_.katex]:!text-[1em]"
            style={{ fontSize: "max(min(11px, 2.8cqw), 2.5cqw)" }}
            dangerouslySetInnerHTML={{ __html: typeset(tex) }}
          />
        </div>
      ))}
    </div>
  );
}
