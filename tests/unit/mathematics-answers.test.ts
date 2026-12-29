import assert from "node:assert/strict";
import { describe, it } from "node:test";

/** The answers are worked out here again with numbers only. */
type Fn = (x: number) => number;
const { PI, E, sin, cos, tan, sqrt, cbrt, log, abs, exp, atan, asin } = Math;
/** Slope of a function, worked out with two near points. */
const slope = (f: Fn, x: number, d = 1e-5) => (f(x + d) - f(x - d)) / (2 * d);
const near = (value: number, wanted: number, room = 1e-5) =>
  assert.ok(
    abs(value - wanted) <= room * Math.max(1, abs(wanted)),
    `${value} is not ${wanted}`,
  );
/** Place of the largest value, found by trying many points twice. */
function top(f: Fn, from: number, to: number) {
  let [low, high] = [from, to];
  let best = low;
  for (let round = 0; round < 4; round++) {
    const step = (high - low) / 2000;
    for (let i = 0; i <= 2000; i++)
      if (f(low + i * step) > f(best)) best = low + i * step;
    [low, high] = [Math.max(from, best - step), Math.min(to, best + step)];
  }
  return best;
}
const bottom = (f: Fn, from: number, to: number) => top((x) => -f(x), from, to);
const climbs = (f: Fn, from: number, to: number) => {
  for (let i = 1; i <= 400; i++) {
    const [a, b] = [i - 1, i].map((n) => from + ((to - from) * n) / 400);
    if (f(b) <= f(a)) return false;
  }
  return true;
};
const falls = (f: Fn, from: number, to: number) =>
  climbs((x) => -f(x), from, to);

describe("Application of Derivatives, answers", () => {
  it("Exercise 6.1", () => {
    const area = (r: number) => PI * r * r;
    const ball = (r: number) => (4 / 3) * PI * r ** 3;
    near(slope(area, 3), 6 * PI);
    near(slope(area, 4), 8 * PI);
    near(
      slope((t) => 6 * Math.cbrt(12 ** 3 + 8 * t) ** 2, 0),
      8 / 3,
    );
    near(
      slope((t) => area(10 + 3 * t), 0),
      60 * PI,
    );
    near(
      slope((t) => (10 + 3 * t) ** 3, 0),
      900,
    );
    near(
      slope((t) => area(8 + 5 * t), 0),
      80 * PI,
    );
    near(
      slope((t) => 2 * PI * (4 + 0.7 * t), 0),
      1.4 * PI,
    );
    near(
      slope((t) => 2 * (8 - 5 * t + 6 + 4 * t), 0),
      -2,
    );
    near(
      slope((t) => (8 - 5 * t) * (6 + 4 * t), 0),
      2,
    );
    near(
      slope((t) => Math.cbrt((3 * (ball(15) + 900 * t)) / (4 * PI)), 0),
      1 / PI,
    );
    near(slope(ball, 10), 400 * PI);
    // Ladder in centimetres.
    near(
      slope((t) => Math.sqrt(500 ** 2 - (400 + 2 * t) ** 2), 0),
      -8 / 3,
    );
    for (const x of [4, -4])
      near(
        slope((u) => (u ** 3 + 2) / 6, x),
        8,
      );
    near((4 ** 3 + 2) / 6, 11);
    near(((-4) ** 3 + 2) / 6, -31 / 3);
    near(
      slope((t) => ball(1 + t / 2), 0),
      2 * PI,
    );
    for (const x of [0, 1, 2.5])
      near(
        slope((u) => ball(0.75 * (2 * u + 1)), x),
        (27 / 8) * PI * (2 * x + 1) ** 2,
      );
    near(
      slope((t) => Math.cbrt((12 * PI * 4 ** 3 + 12 * t) / (12 * PI)), 0),
      1 / (48 * PI),
    );
    near(
      slope((x) => 0.007 * x ** 3 - 0.003 * x ** 2 + 15 * x + 4000, 17),
      20.967,
    );
    near(
      slope((x) => 13 * x * x + 26 * x + 15, 7),
      208,
    );
    near(slope(area, 6), 12 * PI);
    near(
      slope((x) => 3 * x * x + 36 * x + 5, 15),
      126,
    );
  });
  it("Exercise 6.2", () => {
    const cases: [Fn, up: [number, number][], down: [number, number][]][] = [
      [(x) => 3 * x + 17, [[-9, 9]], []],
      [(x) => exp(2 * x), [[-3, 3]], []],
      [sin, [[0, PI / 2]], [[PI / 2, PI]]],
      [(x) => 2 * x * x - 3 * x, [[3 / 4, 9]], [[-9, 3 / 4]]],
      [
        (x) => 2 * x ** 3 - 3 * x * x - 36 * x + 7,
        [
          [-9, -2],
          [3, 9],
        ],
        [[-2, 3]],
      ],
      [(x) => x * x + 2 * x - 5, [[-1, 9]], [[-9, -1]]],
      [(x) => 10 - 6 * x - 2 * x * x, [[-9, -1.5]], [[-1.5, 9]]],
      [
        (x) => -2 * x ** 3 - 9 * x * x - 12 * x + 1,
        [[-2, -1]],
        [
          [-9, -2],
          [-1, 9],
        ],
      ],
      [(x) => 6 - 9 * x - x * x, [[-9, -4.5]], [[-4.5, 9]]],
      [
        (x) => (x + 1) ** 3 * (x - 3) ** 3,
        [
          [1, 3],
          [3, 9],
        ],
        [
          [-9, -1],
          [-1, 1],
        ],
      ],
      [(x) => log(1 + x) - (2 * x) / (2 + x), [[-0.99, 9]], []],
      [
        (x) => (x * (x - 2)) ** 2,
        [
          [0, 1],
          [2, 9],
        ],
        [
          [-9, 0],
          [1, 2],
        ],
      ],
      [(x) => (4 * sin(x)) / (2 + cos(x)) - x, [[0, PI / 2]], []],
      [log, [[0.01, 99]], []],
      [(x) => x * x - x + 1, [[0.5, 1]], [[-1, 0.5]]],
      [cos, [], [[0, PI / 2]]],
      [(x) => cos(2 * x), [], [[0, PI / 2]]],
      [(x) => cos(3 * x), [[PI / 3, PI / 2]], [[0, PI / 3]]],
      [tan, [[0, 1.57]], []],
      [(x) => x ** 100 + sin(x) - 1, [[0, PI]], []],
      [(x) => x * x - 1.99 * x + 1, [[1, 2]], []],
      [
        (x) => x + 1 / x,
        [
          [-9, -1],
          [1, 9],
        ],
        [],
      ],
      [(x) => log(sin(x)), [[0.01, PI / 2]], [[PI / 2, 3.13]]],
      [
        (x) => log(abs(cos(x))),
        [[1.5 * PI + 0.01, 2 * PI]],
        [[0, PI / 2 - 0.01]],
      ],
      [(x) => x ** 3 - 3 * x * x + 3 * x - 100, [[-9, 9]], []],
      [
        (x) => x * x * exp(-x),
        [[0, 2]],
        [
          [-2, 0],
          [2, 9],
        ],
      ],
    ];
    cases.forEach(([f, up, down], i) => {
      for (const [a, b] of up)
        assert.ok(climbs(f, a, b), `case ${i}: ${a}, ${b}`);
      for (const [a, b] of down)
        assert.ok(falls(f, a, b), `case ${i}: ${a}, ${b}`);
    });
    // Question 14: a little below −2 the function no longer climbs everywhere.
    assert.ok(!climbs((x) => x * x - 2.05 * x + 1, 1, 2));
  });
  it("Exercise 6.3", () => {
    const f7: Fn = (x) => 3 * x ** 4 - 8 * x ** 3 + 12 * x * x - 48 * x + 25;
    near(f7(top(f7, 0, 3)), 25);
    near(f7(bottom(f7, 0, 3)), -39);
    const f10: Fn = (x) => 2 * x ** 3 - 24 * x + 107;
    near(f10(top(f10, 1, 3)), 89);
    near(f10(top(f10, -3, -1)), 139);
    near(
      top((x) => x ** 4 - 62 * x * x + 120 * x + 9, 0, 2),
      1,
      1e-3,
    );
    const f12: Fn = (x) => x + sin(2 * x);
    near(f12(top(f12, 0, 2 * PI)), 2 * PI);
    near(f12(bottom(f12, 0, 2 * PI)), 0);
    const places: [Fn, number, number, wanted: number][] = [
      [(x) => 41 - 72 * x - 18 * x * x, -9, 9, -2],
      [(x) => x * (24 - x), 0, 24, 12],
      [(x) => x * (60 - x) ** 3, 0, 60, 15],
      [(x) => x ** 2 * (35 - x) ** 5, 0, 35, 10],
      [(x) => -(x ** 3) - (16 - x) ** 3, 0, 16, 8],
      [(x) => x * (18 - 2 * x) ** 2, 0, 9, 3],
      [(x) => x * (45 - 2 * x) * (24 - 2 * x), 0, 12, 5],
      [(t) => sin(t) * cos(t), 0, PI / 2, PI / 4],
      [(r) => 75 * r - r ** 3, 0, 8, 5],
      [(r) => -2 * PI * r * r - 200 / r, 0.5, 9, cbrt(50 / PI)],
      [
        (x) => -((x / 4) ** 2) - (28 - x) ** 2 / (4 * PI),
        0,
        28,
        112 / (PI + 4),
      ],
      [(h) => h * h * (2 - h), 0, 2, 4 / 3],
      // Cone with r²h = 1: the curved surface is least at h = √2 r.
      [(r) => -r * sqrt(r * r + r ** -4), 0.1, 5, 2 ** (-1 / 6)],
      [(a) => sin(a) ** 2 * cos(a), 0, PI / 2, atan(sqrt(2))],
      // Cone with r² + rl = 1, written with the angle.
      [(a) => (sin(a) / (1 + sin(a))) ** 1.5 / tan(a), 0.01, 1.5, asin(1 / 3)],
      [(x) => -(x * x + ((x * x) / 2 - 5) ** 2), 0, 9, 2 * sqrt(2)],
    ];
    for (const [f, a, b, wanted] of places) near(top(f, a, b), wanted, 1e-3);
    const cone = (4 / 3) ** 2 * (2 - 4 / 3) * (PI / 3);
    near(cone, ((8 / 27) * 4 * PI) / 3);
    const f28: Fn = (x) => (1 - x + x * x) / (1 + x + x * x);
    near(f28(bottom(f28, -50, 50)), 1 / 3);
    const f29: Fn = (x) => cbrt(x * (x - 1) + 1);
    near(f29(top(f29, 0, 1)), 1);
  });
  it("Miscellaneous Exercise 6", () => {
    near(
      top((x) => log(x) / x, 0.1, 50),
      E,
      1e-3,
    );
    const b = 10;
    near(
      slope((t) => (b / 2) * sqrt((b - 3 * t) ** 2 - (b * b) / 4), 0),
      -sqrt(3) * b,
    );
    const f3: Fn = (x) => (4 * sin(x) - 2 * x - x * cos(x)) / (2 + cos(x));
    assert.ok(climbs(f3, 0, PI / 2) && climbs(f3, 1.5 * PI, 2 * PI));
    assert.ok(falls(f3, PI / 2, 1.5 * PI));
    const f4: Fn = (x) => x ** 3 + x ** -3;
    assert.ok(climbs(f4, -9, -1) && climbs(f4, 1, 9));
    assert.ok(falls(f4, -1, -0.01) && falls(f4, 0.01, 1));
    const f5: Fn = (t) => sin(t) * (1 + cos(t));
    near(f5(top(f5, 0, PI)), (3 * sqrt(3)) / 4);
    const f6: Fn = (x) => 70 * 4 + 45 * 4 * (x + 4 / x);
    near(f6(bottom(f6, 0.1, 9)), 1000);
    const r7 = bottom(
      (r) => PI * r * r + ((1 - 2 * PI * r) / 4) ** 2,
      0,
      0.159,
    );
    near((1 - 2 * PI * r7) / 4, 2 * r7, 1e-3);
    const rest: Fn = (x) => (10 - x - (PI * x) / 2) / 2;
    const x8 = top((x) => x * rest(x) + (PI * x * x) / 8, 0, 3.8);
    near(x8, 20 / (PI + 4), 1e-3);
    near(rest(20 / (PI + 4)), 10 / (PI + 4));
    const f9: Fn = (t) => 2 / cos(t) + 3 / sin(t);
    near(f9(bottom(f9, 0.05, 1.5)), (2 ** (2 / 3) + 3 ** (2 / 3)) ** 1.5);
    const f10: Fn = (x) => (x - 2) ** 4 * (x + 1) ** 3;
    near(top(f10, -1, 1.5), 2 / 7, 1e-3);
    near(bottom(f10, 1, 3), 2, 1e-2);
    assert.ok(climbs(f10, -2, 0));
    const f11: Fn = (x) => cos(x) ** 2 + sin(x);
    near(f11(top(f11, 0, PI)), 5 / 4);
    near(f11(bottom(f11, 0, PI)), 1);
    const f14: Fn = (h) => PI * h * (1 - (h * h) / 4);
    near(top(f14, 0, 2), 2 / sqrt(3), 1e-3);
    near(f14(2 / sqrt(3)), (4 * PI) / (3 * sqrt(3)));
    const f15: Fn = (x) => x * (1 - x) ** 2;
    near(top(f15, 0, 1), 1 / 3, 1e-3);
    near(f15(1 / 3), 4 / 27);
    near(314 / (3.14 * 100), 1);
  });
});

/** Integral of f, added up from many thin strips. */
function total(f: Fn, from: number, to: number, n = 200000) {
  const d = (to - from) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += f(from + (i + 0.5) * d) * d;
  return sum;
}
describe("Application of Integrals, answers", () => {
  it("Exercise 8.1", () => {
    near(4 * total((x) => 3 * sqrt(1 - (x * x) / 16), 0, 4), 12 * PI);
    near(4 * total((x) => 3 * sqrt(1 - (x * x) / 4), 0, 2), 6 * PI);
    near(
      total((x) => sqrt(4 - x * x), 0, 2),
      PI,
    );
    near(
      total((y) => (y * y) / 4, 0, 3),
      9 / 4,
    );
  });
  it("Miscellaneous Exercise 8", () => {
    near(
      total((x) => x ** 2, 1, 2),
      7 / 3,
    );
    near(
      total((x) => x ** 4, 1, 5),
      624.8,
    );
    near(
      total((x) => abs(x + 3), -6, 0),
      9,
    );
    near(
      total((x) => abs(sin(x)), 0, 2 * PI),
      4,
    );
    near(
      total((x) => abs(x ** 3), -2, 1),
      17 / 4,
    );
    near(
      total((x) => abs(x * abs(x)), -1, 1),
      2 / 3,
    );
  });
});

type V = [number, number, number];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const size = (a: V) => sqrt(dot(a, a));
const minus = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cosine = (a: V, b: V) => abs(dot(a, b)) / (size(a) * size(b));
/** Smallest distance, found by moving both points step by step. */
function gap(a1: V, b1: V, a2: V, b2: V) {
  let [s, t] = [0, 0];
  const at = (a: V, b: V, n: number): V => [
    a[0] + n * b[0],
    a[1] + n * b[1],
    a[2] + n * b[2],
  ];
  for (let i = 0; i < 20000; i++) {
    s = dot(minus(at(a2, b2, t), a1), b1) / dot(b1, b1);
    t = dot(minus(at(a1, b1, s), a2), b2) / dot(b2, b2);
  }
  return size(minus(at(a2, b2, t), at(a1, b1, s)));
}
describe("Three Dimensional Geometry, answers", () => {
  it("Exercise 11.1", () => {
    near(cos(PI / 2) ** 2 + cos((3 * PI) / 4) ** 2 + cos(PI / 4) ** 2, 1);
    near(3 * (1 / sqrt(3)) ** 2, 1);
    near(size([-18, 12, -4]), 22);
    near(size([-9 / 11, 6 / 11, -2 / 11]), 1);
    near(size(cross([-3, -5, -3], [6, 10, 6])), 0);
    near(size(minus([-1, 1, 2], [3, 5, -4])), 2 * sqrt(17));
    near(size(minus([-5, -5, -2], [-1, 1, 2])), 2 * sqrt(17));
    near(size(minus([3, 5, -4], [-5, -5, -2])), 2 * sqrt(42));
  });
  it("Exercise 11.2", () => {
    const three: V[] = [
      [12, -3, -4],
      [4, 12, 3],
      [3, -4, 12],
    ];
    near(dot(three[0], three[1]), 0);
    near(dot(three[1], three[2]), 0);
    near(dot(three[2], three[0]), 0);
    near(dot(minus([3, 4, -2], [1, -1, 2]), minus([3, 5, 6], [0, 3, 2])), 0);
    near(
      size(cross(minus([2, 3, 4], [4, 7, 8]), minus([1, 2, 5], [-1, -2, 1]))),
      0,
    );
    near(cosine([3, 2, 6], [1, 2, 2]), 19 / 21);
    near(cosine([1, -1, -2], [3, -5, -4]), 8 / (5 * sqrt(3)));
    near(cosine([2, 5, -3], [-1, 8, 4]), 26 / (9 * sqrt(38)));
    near(cosine([2, 2, 1], [4, 1, 8]), 2 / 3);
    const p = 70 / 11;
    near(dot([-3, (2 * p) / 7, 2], [(-3 * p) / 7, 1, -5]), 0);
    near(dot([7, -5, 1], [1, 2, 3]), 0);
    near(gap([1, 2, 1], [1, -1, 1], [2, -1, -1], [2, 1, 2]), (3 * sqrt(2)) / 2);
    near(gap([-1, -1, -1], [7, -6, 1], [3, 5, 7], [1, -2, 1]), 2 * sqrt(29));
    near(gap([1, 2, 3], [1, -3, 2], [4, 5, 6], [2, 3, 1]), 3 / sqrt(19));
    near(gap([1, -2, 3], [-1, 1, -2], [1, -1, -1], [1, 2, -2]), 8 / sqrt(29));
  });
  it("Miscellaneous Exercise 11", () => {
    const [m, n, q] = [2.3, -1.7, 5.1];
    near(dot([m, n, q], [n - q, q - m, m - n]), 0);
    const k = -10 / 7;
    near(dot([-3, 2 * k, 2], [3 * k, 1, -5]), 0);
    near(gap([6, 2, 2], [1, -2, 2], [-4, 0, -1], [3, -2, -2]), 9);
    near(dot([2, 3, 6], [3, -16, 7]), 0);
    near(dot([2, 3, 6], [3, 8, -5]), 0);
  });
});

describe("Linear Programming, answers", () => {
  type Test = (x: number, y: number) => boolean;
  /** Tries every point of a fine net, and also far away from the origin. */
  function search(ok: Test, z: (x: number, y: number) => number, far: number) {
    let [low, high] = [Infinity, -Infinity];
    const n = 600;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= n; j++) {
        const [x, y] = [(i * far) / n, (j * far) / n];
        if (!ok(x, y)) continue;
        low = Math.min(low, z(x, y));
        high = Math.max(high, z(x, y));
      }
    return [low, high];
  }
  const e = 1e-9;
  it("Exercise 12.1", () => {
    near(
      search(
        (x, y) => x + y <= 4 + e,
        (x, y) => 3 * x + 4 * y,
        6,
      )[1],
      16,
    );
    near(
      search(
        (x, y) => x + 2 * y <= 8 + e && 3 * x + 2 * y <= 12 + e,
        (x, y) => -3 * x + 4 * y,
        6,
      )[0],
      -12,
    );
    near(
      search(
        (x, y) => 3 * x + 5 * y <= 15 + e && 5 * x + 2 * y <= 10 + e,
        (x, y) => 5 * x + 3 * y,
        (600 * 5) / 950,
      )[1],
      235 / 19,
    );
    near(
      search(
        (x, y) => x + 3 * y >= 3 - e && x + y >= 2 - e,
        (x, y) => 3 * x + 5 * y,
        6,
      )[0],
      7,
    );
    near(
      search(
        (x, y) => x + 2 * y <= 10 + e && 3 * x + y <= 15 + e,
        (x, y) => 3 * x + 2 * y,
        6,
      )[1],
      18,
    );
    near(
      search(
        (x, y) => 2 * x + y >= 3 - e && x + 2 * y >= 6 - e,
        (x, y) => x + 2 * y,
        12,
      )[0],
      6,
    );
    const seven = search(
      (x, y) => x + 2 * y <= 120 + e && x + y >= 60 - e && x - 2 * y >= -e,
      (x, y) => 5 * x + 10 * y,
      120,
    );
    near(seven[0], 300);
    near(seven[1], 600);
    const eight = search(
      (x, y) => x + 2 * y >= 100 - e && 2 * x - y <= e && 2 * x + y <= 200 + e,
      (x, y) => x + 2 * y,
      300,
    );
    near(eight[0], 100);
    near(eight[1], 400);
    const nine: Test = (x, y) => x >= 3 && x + y >= 5 - e && x + 2 * y >= 6 - e;
    const grow = (x: number, y: number) => -x + 2 * y;
    // The larger the part we look at, the larger Z gets: no maximum.
    assert.ok(search(nine, grow, 60)[1] > search(nine, grow, 30)[1] + 10);
    assert.equal(
      search(
        (x, y) => x - y <= -1 && -x + y <= 0,
        (x, y) => x + y,
        30,
      )[1],
      -Infinity,
    );
  });
});
