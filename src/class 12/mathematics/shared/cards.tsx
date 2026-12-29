import React from "react";
import { texWidth, typeset } from "./plain-text";

/** White card with a coloured edge. Its sizes follow the picture. */
export function Card({
  place: [left, top, width, height],
  frame: [across, down],
  font,
  color,
  name,
  tex,
  text,
}: {
  place: [left: number, top: number, width: number, height: number];
  frame: [width: number, height: number];
  font: number;
  color: string;
  name: string;
  tex?: string;
  text?: string;
}) {
  const size = (n: number) => `${((n / across) * 100).toFixed(3)}cqw`;
  const main = tex
    ? Math.min(font * 1.2, (width - 16) / (texWidth(tex) + 0.01))
    : font;
  return (
    <div
      className="pointer-events-none absolute flex flex-col items-center justify-center overflow-hidden bg-white text-center leading-tight text-slate-900"
      style={{
        left: `${(left / across) * 100}%`,
        top: `${(top / down) * 100}%`,
        width: `${(width / across) * 100}%`,
        height: `${(height / down) * 100}%`,
        borderRadius: size(9),
        boxShadow: `inset 0 ${size(3.6)} 0 ${color}, inset 0 0 0 1px #CBD5E1`,
        paddingTop: size(3),
      }}
    >
      <span
        className="font-bold"
        style={{ fontSize: size(font * 0.82), color }}
      >
        {name}
      </span>
      {tex ? (
        <span
          className="whitespace-nowrap [&_.katex]:!text-[1em]"
          style={{ fontSize: size(main), marginTop: size(2) }}
          dangerouslySetInnerHTML={{ __html: typeset(tex) }}
        />
      ) : (
        <span
          className="whitespace-nowrap font-semibold"
          style={{ fontSize: size(main) }}
        >
          {text}
        </span>
      )}
    </div>
  );
}
