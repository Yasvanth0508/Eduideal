/** Small calculator for text such as "x/(1+|x|)" or "a<=b^2". No eval. */
type Env = Record<string, number>;
type Node = (env: Env) => number;

const CALLS: Record<string, (x: number) => number> = {
  floor: Math.floor,
  abs: Math.abs,
  sgn: Math.sign,
  sqrt: Math.sqrt,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  exp: Math.exp,
  ln: Math.log,
};

/** Powers that keep the sign for whole exponents, also for negative bases. */
const power = (base: number, up: number) => base ** up;

function parse(source: string): Node {
  const text = source
    .replace(/\s+/g, "")
    .replace(/[−–]/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁴/g, "^4");
  let at = 0;
  /** Inside |…| the next bar closes, outside it opens. */
  let bars = 0;
  const fail = (): never => {
    throw new Error(`Cannot read "${source}"`);
  };

  function sum(): Node {
    let left = product();
    while (text[at] === "+" || text[at] === "-") {
      const minus = text[at++] === "-";
      const [a, b] = [left, product()];
      left = minus ? (e) => a(e) - b(e) : (e) => a(e) + b(e);
    }
    return left;
  }
  function product(): Node {
    let left = signed();
    for (;;) {
      const sign = text[at];
      if (sign === "*" || sign === "/") {
        at++;
        const [a, b] = [left, signed()];
        left = sign === "*" ? (e) => a(e) * b(e) : (e) => a(e) / b(e);
      } else if (sign && (/[a-z([]/i.test(sign) || (sign === "|" && !bars))) {
        // 2x and 3(x+1) mean multiplication.
        const [a, b] = [left, raised()];
        left = (e) => a(e) * b(e);
      } else return left;
    }
  }
  function signed(): Node {
    if (text[at] === "-") {
      at++;
      const a = signed();
      return (e) => -a(e);
    }
    if (text[at] === "+") at++;
    return raised();
  }
  function raised(): Node {
    const base = atom();
    if (text[at] !== "^") return base;
    at++;
    const up = text[at] === "-" ? signed() : raised();
    return (e) => power(base(e), up(e));
  }
  function atom(): Node {
    const number = /^\d+(\.\d+)?/.exec(text.slice(at));
    if (number) {
      at += number[0].length;
      const value = Number(number[0]);
      return () => value;
    }
    const open = text[at];
    if (open === "(" || open === "[" || open === "|") {
      at++;
      const outside = bars;
      bars = open === "|" ? 1 : 0;
      const inner = sum();
      bars = outside;
      const close = open === "(" ? ")" : open === "[" ? "]" : "|";
      if (text[at++] !== close) fail();
      return open === "("
        ? inner
        : open === "["
          ? (e) => Math.floor(inner(e))
          : (e) => Math.abs(inner(e));
    }
    const word = /^[a-z]+/i.exec(text.slice(at))?.[0];
    if (!word) return fail();
    const call = CALLS[word];
    if (call && text[at + word.length] === "(") {
      at += word.length + 1;
      const outside = bars;
      bars = 0;
      const inner = sum();
      bars = outside;
      if (text[at++] !== ")") fail();
      return (e) => call(inner(e));
    }
    if (word.toLowerCase().startsWith("pi")) {
      at += 2;
      return () => Math.PI;
    }
    at += 1;
    return (e) => {
      const value = e[word[0]];
      return value === undefined ? NaN : value;
    };
  }
  const tree = sum();
  if (at < text.length) fail();
  return tree;
}

const functions = new Map<string, (x: number) => number>();
/** Function of x from its text. */
export function fn(source: string) {
  let known = functions.get(source);
  if (!known) {
    const tree = parse(source);
    known = (x) => tree({ x });
    functions.set(source, known);
  }
  return known;
}

const COMPARE: Record<string, (p: number, q: number) => boolean> = {
  "<=": (p, q) => p <= q + 1e-9,
  ">=": (p, q) => p >= q - 1e-9,
  "=": (p, q) => Math.abs(p - q) < 1e-9,
  "<": (p, q) => p < q - 1e-9,
  ">": (p, q) => p > q + 1e-9,
};
/** Rule for a pair, for example "a<=b^2". */
export function rule(source: string) {
  const match = /^(.+?)(<=|>=|=|<|>)(.+)$/.exec(source);
  if (!match) throw new Error(`No comparison in "${source}"`);
  const [left, right] = [parse(match[1]), parse(match[3])];
  const test = COMPARE[match[2]];
  return (a: number, b: number) => test(left({ a, b }), right({ a, b }));
}

/** Left side minus right side of a rule. */
export function gap(source: string) {
  const [left, right] = source.split(/<=|>=|=|<|>/).map(parse);
  return (a: number, b: number) => left({ a, b }) - right({ a, b });
}

/** Short number with a real minus sign. */
export const show = (value: number, digits = 2) =>
  Number(value.toFixed(digits)).toString().replace("-", "−");
