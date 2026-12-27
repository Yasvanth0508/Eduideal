import katex from "katex";

export const typeset = (tex: string) =>
  // Large fractions, so that small numbers stay easy to read.
  katex.renderToString(
    tex.includes("\\frac")
      ? `\\footnotesize ${tex.replaceAll("\\frac", "\\dfrac")}`
      : tex,
    { throwOnError: false, strict: false },
  );

/** About the width of a formula, in units of its letter size. */
export function texWidth(tex: string) {
  const flat = tex
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, b) =>
      a.length > b.length ? a : b,
    )
    .replace(/\\(vec|hat|overrightarrow|text)\s?/g, "")
    .replace(/\\sqrt/g, "R")
    .replace(/\\(lambda|mu|theta|alpha|quad)/g, "m")
    .replace(/\\[a-z]+/g, "m")
    .replace(/[{}_^\\ ]/g, "");
  const signs = (flat.match(/[=+−-]/g) ?? []).length;
  return flat.length * 0.47 + signs * 0.62 + 0.6;
}
