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

const RAISED = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣ";
const PLAIN = "0123456789-x";
/** Turns "f(x) = 2x³ − √(1 − x)" into TeX. */
export const unicodeTex = (text: string) =>
  text
    .replace(
      /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ˣ]+/g,
      (raised) =>
        `^{${[...raised].map((c) => PLAIN[RAISED.indexOf(c)]).join("")}}`,
    )
    .replace(/\^\(([^)]*)\)/g, "^{$1}")
    .replace(/√\(([^)]*)\)/g, "\\sqrt{$1}")
    .replace(/√(\d+|[a-z])/g, "\\sqrt{$1}")
    .replace(/(?<![a-z\\])(sin|cos|tan|cot|sec|cosec|log)(?![a-z])/g, (word) =>
      word === "cosec" ? "\\operatorname{cosec} " : `\\${word} `,
    )
    .replace(/−/g, "-")
    .replace(/×/g, "\\times ")
    .replace(/·/g, "\\cdot ")
    .replace(/≤/g, "\\le ")
    .replace(/≥/g, "\\ge ")
    .replace(/π/g, "\\pi ")
    .replace(/θ/g, "\\theta ")
    .replace(/α/g, "\\alpha ")
    .replace(/β/g, "\\beta ")
    .replace(/γ/g, "\\gamma ")
    .replace(/λ/g, "\\lambda ")
    .replace(/±/g, "\\pm ")
    .replace(/′/g, "'");
