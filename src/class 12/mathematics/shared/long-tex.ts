/* Long formulas on small screens: they are cut into pieces at good places. */

/** Rough number of letters that a formula shows. */
export const widthOf = (tex: string): number => {
  let text = tex.replace(/\\(left|right|displaystyle|quad|,|;)/g, "");
  // A fraction is as wide as its longer part.
  for (let i = 0; i < 6; i++)
    text = text.replace(
      /\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,
      (_, a: string, b: string) => (widthOf(a) > widthOf(b) ? a : b),
    );
  return text
    .replace(/\^\{([^{}]*)\}/g, (_, up: string) =>
      up.slice(0, Math.ceil(up.length * 0.7)),
    )
    .replace(/\\(sin|cos|tan|cot|sec|log|csc)/g, "abc")
    .replace(/\\[a-zA-Z]+/g, "a")
    .replace(/[{}^_]/g, "").length;
};
/** Cuts at + and − outside of all brackets, or in front of a large bracket. */
export function cut(tex: string, most = 30): string[] {
  if (widthOf(tex) <= most) return [tex];
  const parts: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    const large = depth === 0 && i > from && tex.startsWith("\\left[", i);
    if (large || (depth === 0 && i > from && (c === "+" || c === "-"))) {
      parts.push(tex.slice(from, i));
      from = i;
    }
    // The bars of "\\left| … \\right|" belong together, too.
    if (/^\\left(?![a-z])/.test(tex.slice(i, i + 6))) depth++;
    if (/^\\right(?![a-z])/.test(tex.slice(i, i + 7))) depth--;
    if (c === "{" || c === "(" || c === "[") depth++;
    if (c === "}" || c === ")" || c === "]") depth--;
  }
  parts.push(tex.slice(from));
  // Short neighbours stay together.
  const lines: string[] = [];
  for (const part of parts) {
    const last = lines[lines.length - 1];
    if (last !== undefined && widthOf(last + part) <= most)
      lines[lines.length - 1] = last + part;
    else lines.push(part);
  }
  return lines.map((line, i) =>
    i && line.startsWith("\\left[") ? `\\cdot${line}` : line,
  );
}
/** "head = …" on one or more lines. */
export const display = (head: string, tex: string) =>
  cut(tex, head ? 26 : 30)
    .map((line, i) => `$$${i || !head ? "" : `${head} = `}${line}$$`)
    .join("\n");
/** The same inside of a sentence. */
export const inline = (tex: string) =>
  cut(tex)
    .map((line) => `$${line}$`)
    .join(" ");
