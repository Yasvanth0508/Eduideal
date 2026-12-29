/* TeX → short plain text for the pictures: "\frac{2x}{1+x^2}" → "2x/(1 + x²)". */

const UP: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "+": "⁺",
  "-": "⁻",
  x: "ˣ",
  n: "ⁿ",
  t: "ᵗ",
  m: "ᵐ",
};
const WORDS: Record<string, string> = {
  pi: "π",
  theta: "θ",
  alpha: "α",
  beta: "β",
  phi: "φ",
  cdot: "·",
  times: "×",
  sin: "sin",
  cos: "cos",
  tan: "tan",
  cot: "cot",
  sec: "sec",
  csc: "cosec",
  log: "log",
  left: "",
  right: "",
  lambda: "λ",
};
/** End of the group that begins at i. */
const group = (tex: string, i: number): [inside: string, next: number] => {
  while (tex[i] === " ") i++;
  if (tex[i] !== "{") {
    if (tex[i] === "\\") {
      const word = /^\\[a-zA-Z]+/.exec(tex.slice(i))![0];
      return [word, i + word.length];
    }
    return [tex[i] ?? "", i + 1];
  }
  let depth = 0;
  for (let k = i; k < tex.length; k++) {
    if (tex[k] === "{") depth++;
    if (tex[k] === "}" && --depth === 0) return [tex.slice(i + 1, k), k + 1];
  }
  return [tex.slice(i + 1), tex.length];
};
const wrap = (text: string, tight = false) =>
  (tight ? /[\s·/]|[a-zα-ω\d][a-z]/i : / [+−] /).test(text) &&
  !/^\([^()]*\)[²³⁴]?$/.test(text)
    ? `(${text})`
    : text;
export function say(tex: string): string {
  let out = "";
  let i = 0;
  const word = () => {
    if (/[a-zα-ωπ\d)²³⁻¹ˣ|]$/i.test(out)) out += " ";
  };
  while (i < tex.length) {
    const c = tex[i];
    if (c === "\\") {
      const found = /^\\([a-zA-Z]+|.)/.exec(tex.slice(i))!;
      const name = found[1];
      i += found[0].length;
      if (/^[dt]?frac$/.test(name)) {
        const [top, a] = group(tex, i);
        const [below, b] = group(tex, a);
        i = b;
        const [p, q] = [say(top), say(below)];
        const half = p.length === 1 && q.length === 1 && "½⅓¼⅙⅛".includes("");
        const known: Record<string, string> = {
          "1/2": "½",
          "1/3": "⅓",
          "1/4": "¼",
          "1/6": "⅙",
          "1/8": "⅛",
          "3/2": "3/2",
        };
        out +=
          half && known[`${p}/${q}`]
            ? known[`${p}/${q}`]
            : `${wrap(p)}/${wrap(q, true)}`;
      } else if (name === "sqrt") {
        const [inside, b] = group(tex, i);
        i = b;
        const text = say(inside);
        out += `√${text.length > 1 ? `(${text})` : text}`;
      } else if (WORDS[name] !== undefined) {
        const text = WORDS[name];
        if (/^[a-z]/.test(text)) word();
        out += text === "·" ? " · " : text;
        if (/^[a-z]/.test(text) && !/^\s*[({^|[]/.test(tex.slice(i)))
          out += " ";
      }
      continue;
    }
    if (c === "^") {
      const [inside, b] = group(tex, i + 1);
      i = b;
      out += [...inside].every((k) => UP[k])
        ? [...inside].map((k) => UP[k]).join("")
        : `^(${say(inside)})`;
      if (
        /(sin|cos|tan|cot|sec|log)[⁰-⁹⁻¹²³]+$/.test(out) &&
        !/^\s*[({|]/.test(tex.slice(i))
      )
        out += " ";
      continue;
    }
    if (c === "+" || c === "-") {
      const sign = c === "+" ? "+" : "−";
      const first = !out || /[(\[|/√]\s*$/.test(out);
      out += first ? sign : ` ${sign} `;
    } else if (c !== "{" && c !== "}" && c !== " ") out += c;
    i++;
  }
  return out.replace(/ {2,}/g, " ").replace(/\( /g, "(").trim();
}
