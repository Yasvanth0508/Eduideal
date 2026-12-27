/* Reads a formula in TeX and calculates it. The pictures and the tests use
   exactly the formulas that stand in the solutions. */

type Values = Record<string, number>;
type Node = (v: Values) => number;

const NAMES: Record<string, (x: number) => number> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  cot: (x) => 1 / Math.tan(x),
  sec: (x) => 1 / Math.cos(x),
  cosec: (x) => 1 / Math.sin(x),
  csc: (x) => 1 / Math.sin(x),
  log: Math.log,
};
const BACK: Record<string, (x: number) => number> = {
  sin: Math.asin,
  cos: Math.acos,
  tan: Math.atan,
  cot: (x) => Math.PI / 2 - Math.atan(x),
  sec: (x) => Math.acos(1 / x),
  cosec: (x) => Math.asin(1 / x),
};
const GREEK: Record<string, string> = {
  theta: "θ",
  alpha: "α",
  beta: "β",
  lambda: "λ",
  phi: "φ",
};
type Token = string;
function split(tex: string): Token[] {
  const clean = tex
    .replace(/\\operatorname\{(\w+)\}/g, "\\$1 ")
    .replace(/\\(left|right|displaystyle|quad|,|;|!| )/g, " ")
    .replace(/\\(d|t)frac/g, "\\frac")
    .replace(/\\(cdot|times)/g, " * ")
    .replace(/\\(lvert|rvert)/g, "|")
    .replace(/\\div/g, " / ");
  return clean.match(/\\[a-zA-Z]+|\d+(?:\.\d+)?|[a-zA-Z]|[^\s]/g) ?? [];
}

class Reader {
  private at = 0;
  constructor(private readonly tokens: Token[]) {}
  private peek() {
    return this.tokens[this.at];
  }
  private next() {
    return this.tokens[this.at++];
  }
  private eat(token: string) {
    if (this.peek() !== token)
      throw new Error(
        `Expected ${token}, found ${this.peek()} in ${this.tokens.join(" ")}`,
      );
    this.at++;
  }
  read(): Node {
    const all = this.sum();
    if (this.at < this.tokens.length)
      throw new Error(`Cannot read ${this.peek()} in ${this.tokens.join(" ")}`);
    return all;
  }
  private sum(): Node {
    let sign = 1;
    while (this.peek() === "-" || this.peek() === "+")
      if (this.next() === "-") sign = -sign;
    const first = this.product();
    let all: Node = sign < 0 ? (v) => -first(v) : first;
    while (this.peek() === "+" || this.peek() === "-") {
      const minus = this.next() === "-";
      const [a, b] = [all, this.product()];
      all = minus ? (v) => a(v) - b(v) : (v) => a(v) + b(v);
    }
    return all;
  }
  /** Can a new factor begin here? */
  private starts(token = this.peek()) {
    return (
      token !== undefined && /^(\d|[a-zA-Z]|\(|\[|\{|\\[a-zA-Z])/.test(token)
    );
  }
  private product(): Node {
    let all = this.power();
    for (;;) {
      const token = this.peek();
      if (token === "*" || token === "/") {
        this.next();
        const minus = this.peek() === "-";
        if (minus) this.next();
        const [a, b] = [all, this.power()];
        const s = minus ? -1 : 1;
        all = token === "*" ? (v) => a(v) * b(v) * s : (v) => (a(v) / b(v)) * s;
      } else if (this.starts() || (token === "|" && !this.inBars)) {
        const [a, b] = [all, this.power()];
        all = (v) => a(v) * b(v);
      } else return all;
    }
  }
  private inBars = false;
  /** "^2", "^{x+1}" */
  private exponent(): Node | null {
    if (this.peek() !== "^") return null;
    this.next();
    return this.group();
  }
  private group(): Node {
    if (this.peek() === "{") {
      this.next();
      const inside = this.sum();
      this.eat("}");
      return inside;
    }
    const token = this.next();
    if (/^\d+$/.test(token) && token.length > 1) {
      // "\frac12": every digit counts alone.
      this.at--;
      this.tokens.splice(this.at, 1, token[0], token.slice(1));
      return this.group();
    }
    if (/^\d/.test(token)) return () => Number(token);
    this.at--;
    return this.atom();
  }
  private power(): Node {
    const base = this.atom();
    const up = this.exponent();
    if (!up) return base;
    return (v) => {
      const [b, n] = [base(v), up(v)];
      // Odd roots of negative numbers are not needed here.
      return b ** n;
    };
  }
  private argument(): Node {
    const token = this.peek();
    if (token === "(" || token === "[" || token === "{") return this.power();
    const number = /^\d/.test(token ?? "");
    let all = this.power();
    // "cos 2(ax + b)"
    if (number && this.peek() === "(") {
      const [a, b] = [all, this.power()];
      return (v) => a(v) * b(v);
    }
    // "sin 2x" reads all simple factors.
    while (
      this.peek() !== undefined &&
      /^(\d|[a-zA-Z]|\\(theta|alpha|beta|lambda|phi|pi))/.test(this.peek()!) &&
      !NAMES[this.peek()!.slice(1)]
    ) {
      const [a, b] = [all, this.power()];
      all = (v) => a(v) * b(v);
    }
    return all;
  }
  private atom(): Node {
    const token = this.next();
    if (token === undefined) throw new Error("The formula ends too early");
    if (/^\d/.test(token)) return () => Number(token);
    if (token === "(" || token === "[" || token === "{") {
      const bars = this.inBars;
      this.inBars = false;
      const inside = this.sum();
      this.inBars = bars;
      this.eat({ "(": ")", "[": "]", "{": "}" }[token]!);
      return inside;
    }
    if (token === "|") {
      this.inBars = true;
      const inside = this.sum();
      this.inBars = false;
      this.eat("|");
      return (v) => Math.abs(inside(v));
    }
    if (token === "\\frac") {
      const [top, below] = [this.group(), this.group()];
      return (v) => top(v) / below(v);
    }
    if (token === "\\sqrt") {
      if (this.peek() === "[") {
        this.next();
        const n = Number(this.next());
        this.eat("]");
        const inside = this.group();
        return (v) => {
          const x = inside(v);
          return Math.sign(x) * Math.abs(x) ** (1 / n);
        };
      }
      const inside = this.group();
      return (v) => Math.sqrt(inside(v));
    }
    if (token === "\\pi") return () => Math.PI;
    const name = token.slice(1);
    if (token.startsWith("\\") && NAMES[name]) {
      let f = NAMES[name];
      if (this.peek() === "^") {
        const from = this.at;
        const up = this.exponent()!({});
        if (up === -1) f = BACK[name];
        else if (Number.isNaN(up)) this.at = from;
        else {
          const plain = f;
          f = (x) => plain(x) ** up;
        }
      }
      const inside = this.argument();
      return (v) => f(inside(v));
    }
    const letter = GREEK[name] ?? token;
    if (letter === "e") return () => Math.E;
    if (/^[a-zA-Zθαβλφ]$/.test(letter))
      return (v) => {
        const value = v[letter];
        if (value === undefined) throw new Error(`No value for ${letter}`);
        return value;
      };
    throw new Error(`Cannot read ${token} in ${this.tokens.join(" ")}`);
  }
}
const known = new Map<string, Node>();
/** Function of a formula, for example "x^2\\sin x" with { x: 2 }. */
export function formula(tex: string): (values: Values) => number {
  const old = known.get(tex);
  if (old) return old;
  const made = new Reader(split(tex)).read();
  known.set(tex, made);
  return made;
}
/** The same for one letter. The other letters keep their values. */
export const along =
  (tex: string, letter = "x", rest: Values = {}) =>
  (value: number) =>
    formula(tex)({ ...rest, [letter]: value });
