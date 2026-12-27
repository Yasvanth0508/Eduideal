import { bridge, ride, type Joint } from "./ride";

/* Roads of exercise 5.1. */

const PI = Math.PI;
/** A place where all three numbers are equal. */
const good = (x: number, value: string, name?: string): Joint => ({
  x,
  name,
  left: value,
  right: value,
  value,
  ok: true,
});
const outside = (x: number, name?: string): Joint => ({
  x,
  name,
  left: "–",
  right: "–",
  value: "–",
  ok: false,
  outside: true,
});
const jump = (
  x: number,
  left: string,
  right: string,
  value: string,
  dot?: number,
): Joint => ({ x, left, right, value, dot, ok: false });

export const r1 = ride({
  title: "f(x) = 5x − 3 as a straight road",
  pieces: [{ f: "5x-3", from: -4, to: 6 }],
  joints: [good(-3, "−18"), good(0, "−3"), good(5, "22")],
  x: [-4, 6],
  y: [-26, 34],
  end: "The road is straight. There is no gap at −3, at 0 and at 5.",
});
export const r2 = ride({
  title: "f(x) = 2x² − 1 near x = 3",
  pieces: [{ f: "2x^2-1", from: 0, to: 4.2 }],
  joints: [good(3, "17")],
  x: [0, 4.2],
  y: [-4, 38],
  end: "The road has no gap at x = 3.",
});
export const r3a = ride({
  title: "f(x) = x − 5",
  pieces: [{ f: "x-5", from: -3, to: 9 }],
  joints: [good(3, "c − 5", "c")],
  x: [-3, 9],
  y: [-9, 7],
  end: "This works at every place c. The road has no gap at all.",
});
export const r3b = ride({
  title: "f(x) = 1/(x − 5), x ≠ 5",
  pieces: [
    { f: "\\frac{1}{x-5}", from: 0, to: 4.999 },
    { f: "\\frac{1}{x-5}", from: 5.001, to: 10 },
  ],
  joints: [outside(5)],
  x: [0, 10],
  y: [-3, 3.4],
  end: "5 is not in the domain. At all other places the road has no gap.",
});
export const r3c = ride({
  title: "f(x) = (x² − 25)/(x + 5), x ≠ −5",
  pieces: [
    { f: "\\frac{x^2-25}{x+5}", from: -9, to: -5 },
    { f: "\\frac{x^2-25}{x+5}", from: -5, to: 3 },
  ],
  joints: [{ ...outside(-5), left: "−10", right: "−10" }],
  x: [-9, 3],
  y: [-17, 2],
  end: "Only the place −5 is missing, and −5 is not in the domain. So f is continuous.",
});
export const r3d = ride({
  title: "f(x) = |x − 5|",
  pieces: [{ f: "|x-5|", from: 0, to: 10 }],
  joints: [good(5, "0")],
  x: [0, 10],
  y: [-1.2, 7],
  end: "There is a sharp corner at 5, but no gap. So f is continuous.",
});
export const r4 = ride({
  title: "f(x) = xⁿ at x = n, here for n = 2",
  pieces: [{ f: "x^2", from: 0, to: 3.2 }],
  joints: [good(2, "4 = 2²")],
  x: [0, 3.2],
  y: [-1.4, 12],
  end: "The same works for every n: left, right and value are nⁿ.",
});
export const r5 = ride({
  title: "A road with a cliff at x = 1",
  pieces: [
    { f: "x", from: -1.6, to: 1 },
    { f: "5", from: 1, to: 3.6 },
  ],
  joints: [good(0, "0"), jump(1, "1", "5", "1"), good(2, "5")],
  x: [-1.6, 3.6],
  y: [-2.4, 7.4],
  end: "Continuous at 0 and at 2, but not at 1.",
});
export const r6 = ride({
  title: "Two straight roads that do not fit together",
  pieces: [
    { f: "2x+3", from: -1.6, to: 2 },
    { f: "2x-3", from: 2, to: 5 },
  ],
  joints: [jump(2, "7", "1", "7")],
  x: [-1.6, 5],
  y: [-2.4, 11],
  end: "Only at x = 2 the road is broken.",
});
export const r7 = ride({
  title: "Three roads, two places to check",
  pieces: [
    { f: "|x|+3", from: -6.6, to: -3 },
    { f: "-2x", from: -3, to: 3 },
    { f: "6x+2", from: 3, to: 5 },
  ],
  joints: [good(-3, "6"), jump(3, "−6", "20", "20", 20)],
  x: [-6.6, 5],
  y: [-12, 36],
  end: "At −3 the roads fit together. At 3 there is a cliff.",
});
export const r8 = ride({
  title: "|x|/x is −1 on the left and 1 on the right",
  pieces: [
    { f: "-1", from: -3, to: 0 },
    { f: "1", from: 0, to: 3 },
  ],
  joints: [jump(0, "−1", "1", "0", 0)],
  x: [-3, 3],
  y: [-2.2, 2.4],
  end: "The road jumps at 0, and the single stone at 0 does not help.",
});
export const r9 = ride({
  title: "x/|x| is −1 for x < 0",
  pieces: [{ f: "-1", from: -3, to: 3 }],
  joints: [good(0, "−1")],
  x: [-3, 3],
  y: [-2.4, 1.6],
  end: "The function is −1 everywhere. There is no gap.",
});
export const r10 = ride({
  title: "x² + 1 on the left, x + 1 on the right",
  pieces: [
    { f: "x^2+1", from: -2, to: 1 },
    { f: "x+1", from: 1, to: 4 },
  ],
  joints: [good(1, "2")],
  x: [-2, 4],
  y: [-1, 7],
  end: "Both roads meet at the height 2. There is no gap.",
});
export const r11 = ride({
  title: "x³ − 3 on the left, x² + 1 on the right",
  pieces: [
    { f: "x^3-3", from: 0, to: 2 },
    { f: "x^2+1", from: 2, to: 3.3 },
  ],
  joints: [good(2, "5")],
  x: [0, 3.3],
  y: [-5, 14],
  end: "Both roads meet at the height 5. There is no gap.",
});
export const r12 = ride({
  title: "x¹⁰ − 1 on the left, x² on the right",
  pieces: [
    { f: "x^{10}-1", from: -0.6, to: 1 },
    { f: "x^2", from: 1, to: 2.1 },
  ],
  joints: [jump(1, "0", "1", "0")],
  x: [-0.6, 2.1],
  y: [-2, 5],
  end: "Only at x = 1 the road is broken.",
});
export const r13 = ride({
  title: "x + 5 on the left, x − 5 on the right",
  pieces: [
    { f: "x+5", from: -3, to: 1 },
    { f: "x-5", from: 1, to: 5 },
  ],
  joints: [jump(1, "6", "−4", "6")],
  x: [-3, 5],
  y: [-7, 9],
  end: "f is not continuous: at x = 1 there is a cliff.",
});
export const r14 = ride({
  title: "A road with two steps",
  pieces: [
    { f: "3", from: 0, to: 1 },
    { f: "4", from: 1, to: 3 },
    { f: "5", from: 3, to: 10 },
  ],
  joints: [jump(1, "3", "4", "3"), jump(3, "4", "5", "5", 5)],
  x: [0, 10],
  y: [-0.6, 8],
  end: "The road is broken at x = 1 and at x = 3.",
});
export const r15 = ride({
  title: "2x, then 0, then 4x",
  pieces: [
    { f: "2x", from: -2.4, to: 0 },
    { f: "0", from: 0, to: 1 },
    { f: "4x", from: 1, to: 2.6 },
  ],
  joints: [good(0, "0"), jump(1, "0", "4", "0")],
  x: [-2.4, 2.6],
  y: [-6, 12.4],
  end: "At 0 the roads fit together. Only at 1 there is a cliff.",
});
export const r16 = ride({
  title: "Flat, then up, then flat again",
  pieces: [
    { f: "-2", from: -3.4, to: -1 },
    { f: "2x", from: -1, to: 1 },
    { f: "2", from: 1, to: 3.4 },
  ],
  joints: [good(-1, "−2"), good(1, "2")],
  x: [-3.4, 3.4],
  y: [-3.6, 4.4],
  end: "All three roads fit together. f is continuous everywhere.",
});
export const b17 = bridge({
  title: "Close the road at x = 3 (here with b = 1)",
  letter: "a",
  second: ["b", () => 1],
  pieces: [
    { f: "ax+1", from: 0, to: 3 },
    { f: "bx+3", from: 3, to: 5.4 },
  ],
  x: [0, 5.4],
  y: [-1.6, 11],
  k: [0, 3, 0.5],
  joints: [{ x: 3 }],
  found: [5 / 3, "5/3"],
  end: "a = 5/3 and b = 1: the difference is 2/3. So a = b + 2/3.",
});
export const b18 = bridge({
  title: "Can λ close the road at x = 0?",
  letter: "λ",
  pieces: [
    { f: "\\lambda(x^2-2x)", from: -2, to: 0 },
    { f: "4x+1", from: 0, to: 1.5 },
  ],
  x: [-2, 1.5],
  y: [-4.4, 8],
  k: [-1.5, 1.5, 0.5],
  joints: [{ x: 0 }],
  found: null,
  end: "",
  never:
    "The left road always ends at the height 0, but the right road begins at 1. No λ can close this gap.",
});
export const r19 = ride({
  title: "g(x) = x − [x]: a road like a saw",
  pieces: [-2, -1, 0, 1, 2].map((n) => ({
    f: n < 0 ? `x+${-n}` : `x-${n}`,
    from: n,
    to: n + 1,
  })),
  joints: [-1, 0, 1, 2].map((n) => jump(n, "1", "0", "0", 0)),
  x: [-1.9, 2.9],
  y: [-0.8, 1.9],
  first: -1.5,
  end: "At every integer the road falls from 1 down to 0.",
});
export const r20 = ride({
  title: "f(x) = x² − sin x + 5 near x = π",
  pieces: [{ f: "x^2-\\sin x+5", from: 0, to: 4.6 }],
  joints: [good(PI, "π² + 5", "π")],
  x: [0, 4.6],
  y: [-3, 32],
  end: "The road has no gap at π.",
});
const wave = (title: string, f: string, value: string) =>
  ride({
    title,
    pieces: [{ f, from: -2.6, to: 5 }],
    joints: [good(PI / 4, value, "π/4")],
    x: [-2.6, 5],
    y: [-2.4, 2.6],
    end: "Waves without any gap. The same is true at every other place.",
  });
export const r21a = wave("f(x) = sin x + cos x", "\\sin x+\\cos x", "√2");
export const r21b = wave("f(x) = sin x − cos x", "\\sin x-\\cos x", "0");
export const r21c = wave("f(x) = sin x · cos x", "\\sin x\\cos x", "1/2");
const poles = (
  title: string,
  f: string,
  places: [number, string][],
  x: [number, number],
  end: string,
) => {
  const edges = [x[0], ...places.map(([p]) => p), x[1]];
  return ride({
    title,
    pieces: edges
      .slice(1)
      .map((to, i) => ({ f, from: edges[i] + 1e-4, to: to - 1e-4 })),
    joints: places.map(([p, name]) => outside(p, name)),
    x,
    y: [-4, 4.4],
    end,
  });
};
export const r22a = ride({
  title: "y = cos x",
  pieces: [{ f: "\\cos x", from: -2.6, to: 7 }],
  joints: [good(0, "1"), good(PI, "−1", "π")],
  x: [-2.6, 7],
  y: [-1.9, 2.1],
  end: "The cosine road has no gap at all.",
});
export const r22b = poles(
  "y = cosec x",
  "\\csc x",
  [
    [0, "0"],
    [PI, "π"],
  ],
  [-2.2, 5.4],
  "cosec x is missing at 0, π, 2π … because sin x is 0 there.",
);
export const r22c = poles(
  "y = sec x",
  "\\sec x",
  [
    [-PI / 2, "−π/2"],
    [PI / 2, "π/2"],
  ],
  [-3.4, 3.4],
  "sec x is missing at π/2, 3π/2 … because cos x is 0 there.",
);
export const r22d = poles(
  "y = cot x",
  "\\cot x",
  [
    [0, "0"],
    [PI, "π"],
  ],
  [-2.2, 5.4],
  "cot x is missing at 0, π, 2π … because sin x is 0 there.",
);
export const r23 = ride({
  title: "sin x/x on the left, x + 1 on the right",
  pieces: [
    { f: "\\frac{\\sin x}{x}", from: -9, to: -1e-6 },
    { f: "x+1", from: 0, to: 3 },
  ],
  joints: [{ ...good(0, "1"), dot: 1 }],
  x: [-9, 3],
  y: [-1.4, 4.6],
  end: "The waves on the left end at the height 1, and there the straight road begins.",
});
export const r24 = ride({
  title: "x² sin(1/x): smaller and smaller waves",
  pieces: [
    {
      f: "x^2\\sin\\left(\\frac1x\\right)",
      from: -0.32,
      to: -1e-6,
      dense: true,
    },
    { f: "x^2\\sin\\left(\\frac1x\\right)", from: 1e-6, to: 0.32, dense: true },
  ],
  joints: [{ ...good(0, "0"), dot: 0 }],
  x: [-0.32, 0.32],
  y: [-0.05, 0.055],
  end: "The waves get flat near 0. The road has no gap.",
});
export const r25 = ride({
  title: "sin x − cos x, and the value −1 at x = 0",
  pieces: [{ f: "\\sin x-\\cos x", from: -3, to: 4 }],
  joints: [good(0, "−1")],
  x: [-3, 4],
  y: [-2.6, 2.4],
  end: "The stone at 0 has exactly the height of the road: −1.",
});
export const b26 = bridge({
  title: "Lift the road up to the stone at x = π/2",
  letter: "k",
  pieces: [
    { f: "\\frac{k\\cos x}{\\pi-2x}", from: -0.4, to: PI / 2 },
    { f: "\\frac{k\\cos x}{\\pi-2x}", from: PI / 2, to: 3.6 },
  ],
  x: [-0.4, 3.6],
  y: [-1.2, 5],
  k: [0, 9, 2, 0.1],
  joints: [{ x: PI / 2, name: "π/2" }],
  dot: 3,
  found: [6, "6"],
  end: "k = 6: the limit k/2 is 3, and the value is also 3.",
});
export const b27 = bridge({
  title: "Lift the left road until both ends meet",
  letter: "k",
  pieces: [
    { f: "kx^2", from: 0, to: 2 },
    { f: "3", from: 2, to: 4 },
  ],
  x: [0, 4],
  y: [-1.4, 7],
  k: [0, 1.5, 0.3, 0.01],
  joints: [{ x: 2 }],
  found: [0.75, "3/4"],
  end: "k = 3/4: the left road ends at 4k = 3.",
});
export const b28 = bridge({
  title: "Tilt the left road until both ends meet",
  letter: "k",
  pieces: [
    { f: "kx+1", from: 0, to: PI },
    { f: "\\cos x", from: PI, to: 6.2 },
  ],
  x: [0, 6.2],
  y: [-3, 3],
  k: [-1.2, 0.4, 0, 0.01],
  joints: [{ x: PI, name: "π" }],
  found: [-2 / PI, "−2/π"],
  end: "k = −2/π ≈ −0.64: the left road ends at −1, exactly where the cosine begins.",
});
export const b29 = bridge({
  title: "Tilt the left road until both ends meet",
  letter: "k",
  pieces: [
    { f: "kx+1", from: 0, to: 5 },
    { f: "3x-5", from: 5, to: 7.4 },
  ],
  x: [0, 7.4],
  y: [-3, 20],
  k: [0, 3, 0.6, 0.05],
  joints: [{ x: 5 }],
  found: [1.8, "9/5"],
  end: "k = 9/5: the left road ends at 5k + 1 = 10, and there the right road begins.",
});
export const b30 = bridge({
  title: "Build a straight ramp from 5 up to 21",
  letter: "a",
  second: ["b", (a) => 5 - 2 * a],
  pieces: [
    { f: "5", from: -1, to: 2 },
    { f: "ax+b", from: 2, to: 10 },
    { f: "21", from: 10, to: 13 },
  ],
  x: [-1, 13],
  y: [-4, 30],
  k: [0, 3, 0.5, 0.05],
  joints: [{ x: 2 }, { x: 10 }],
  found: [2, "2"],
  end: "a = 2 and b = 1: the ramp begins at 5 and ends at 21.",
});
export const r31 = ride({
  title: "f(x) = cos(x²)",
  pieces: [{ f: "\\cos(x^2)", from: -3.2, to: 3.2, dense: true }],
  joints: [good(1.3, "cos c²", "c")],
  x: [-3.2, 3.2],
  y: [-2, 2.2],
  end: "The waves get narrow, but there is no gap.",
});
export const r32 = ride({
  title: "f(x) = |cos x|",
  pieces: [{ f: "|\\cos x|", from: -2.8, to: 6, dense: true }],
  joints: [good(PI / 2, "0", "π/2")],
  x: [-2.8, 6],
  y: [-0.7, 2],
  end: "The road has sharp corners, but no gap.",
});
export const r33 = ride({
  title: "f(x) = sin |x|",
  pieces: [{ f: "\\sin|x|", from: -5.4, to: 5.4, dense: true }],
  joints: [good(0, "0")],
  x: [-5.4, 5.4],
  y: [-2, 2.2],
  end: "Left and right are mirror pictures, and they meet at 0. There is no gap.",
});
export const r34 = ride({
  title: "f(x) = |x| − |x + 1|",
  pieces: [
    { f: "1", from: -4, to: -1 },
    { f: "-2x-1", from: -1, to: 0 },
    { f: "-1", from: 0, to: 3 },
  ],
  joints: [good(-1, "1"), good(0, "−1")],
  x: [-4, 3],
  y: [-2.2, 2.6],
  end: "Three straight roads that fit together. There is no point of discontinuity.",
});
export const stairs10 = ride({
  title: "f(x) = [x]: stairs instead of a road",
  pieces: [
    { f: "0", from: 0, to: 1 },
    { f: "1", from: 1, to: 2 },
    { f: "2", from: 2, to: 3 },
  ],
  joints: [jump(1, "0", "1", "1", 1), jump(2, "1", "2", "2", 2)],
  x: [0, 3],
  y: [-0.7, 3.4],
  end: "At 1 and at 2 the road jumps. A road with a jump has no slope there.",
});
