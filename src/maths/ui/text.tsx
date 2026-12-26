import React from "react";
import katex from "katex";

export { Tex } from "./tex";

const options = { throwOnError: false, strict: false } as const;

interface Piece {
  text: string;
  maths: boolean;
  bold: boolean;
  marked: boolean;
  /** Full stop or comma that must not move to the next line alone. */
  tail?: string;
}
/** Long words inside a formula cannot wrap on a phone. This takes them out. */
function wordsOut(tex: string): { text: string; maths: boolean }[] {
  if (!/\\text\{[^{}]{8,}\}/.test(tex) || tex.includes("\\begin"))
    return [{ text: tex, maths: true }];
  const list: { text: string; maths: boolean }[] = [];
  let [depth, start] = [0, 0];
  for (let i = 0; i < tex.length; i++) {
    if (!depth && tex.startsWith("\\text{", i)) {
      const end = tex.indexOf("}", i);
      if (tex.slice(start, i).trim())
        list.push({ text: tex.slice(start, i), maths: true });
      list.push({ text: tex.slice(i + 6, end), maths: false });
      i = end;
      start = end + 1;
    } else if (tex[i] === "\\") i++;
    else if (tex[i] === "{") depth++;
    else if (tex[i] === "}") depth--;
  }
  if (tex.slice(start).trim())
    list.push({ text: tex.slice(start), maths: true });
  return list;
}
/** Splits a line with $maths$, **bold** and ==marker==. */
export function pieces(line: string): Piece[] {
  const list: Piece[] = [];
  let [bold, marked, text] = [false, false, ""];
  const push = (maths = false, value = text) => {
    if (value) list.push({ text: value, maths, bold, marked });
    if (!maths) text = "";
  };
  for (let i = 0; i < line.length; i++) {
    const two = line.slice(i, i + 2);
    if (line[i] === "$") {
      push();
      const end = line.indexOf("$", i + 1);
      if (end < 0) throw new Error(`Open maths in "${line}"`);
      for (const part of wordsOut(line.slice(i + 1, end)))
        if (part.maths) push(true, part.text);
        else list.push({ ...part, bold, marked });
      i = end;
    } else if (two === "**" || two === "==") {
      push();
      if (two === "**") bold = !bold;
      else marked = !marked;
      i++;
    } else text += line[i];
  }
  push();
  if (bold || marked) throw new Error(`Open mark in "${line}"`);
  for (let i = 0; i < list.length - 1; i++) {
    const [here, next] = [list[i], list[i + 1]];
    const mark = /^[.,;:?!)”]+/.exec(next.text)?.[0];
    if (!here.maths || next.maths || !mark || here.text.length > 24) continue;
    here.tail = mark;
    next.text = next.text.slice(mark.length);
  }
  return list;
}

/** A long list of pairs may go on in the next line. */
const breakable = (tex: string) =>
  tex.replace(/\),((?:\\ |\s)*)\(/g, "),$1\\allowbreak (");

/** Plain words with maths inside. */
export function Say({ children }: { children: string }) {
  const list = pieces(children);
  const groups: { marked: boolean; list: Piece[] }[] = [];
  for (const piece of list) {
    const last = groups.at(-1);
    if (last && last.marked === piece.marked) last.list.push(piece);
    else groups.push({ marked: piece.marked, list: [piece] });
  }
  const one = ({ text, maths, bold, tail }: Piece, i: number) => {
    const formula = maths && (
      <span
        dangerouslySetInnerHTML={{
          __html: katex.renderToString(breakable(text), options),
        }}
      />
    );
    const inner = !maths ? (
      text
    ) : tail ? (
      <span className="whitespace-nowrap">
        {formula}
        {tail}
      </span>
    ) : (
      formula
    );
    return bold ? (
      <strong key={i}>{inner}</strong>
    ) : (
      <React.Fragment key={i}>{inner}</React.Fragment>
    );
  };
  return (
    <>
      {groups.map((group, i) =>
        group.marked ? (
          <mark key={i}>{group.list.map(one)}</mark>
        ) : (
          <React.Fragment key={i}>{group.list.map(one)}</React.Fragment>
        ),
      )}
    </>
  );
}
