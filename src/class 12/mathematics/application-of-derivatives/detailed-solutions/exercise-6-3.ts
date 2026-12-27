import {
  bestDetail,
  closedDetail,
  firstDetail,
  POWER,
  PRODUCT,
  QUOTIENT,
  rangeDetail,
  secondDetail,
  SQUARE,
} from "../../shared/detail-parts";
import { detail, type Detail, type Details } from "../../shared/exercises";

const x = String.raw;
const { PI, SQRT2 } = Math;
const F: Detail["letters"] = [["f(x)", "the value of the function at $x$"]];
const SINE: [string, string] = [
  x`-1 \le \sin(\text{anything}) \le 1`,
  "The sine is never more than 1 and never less than −1.",
];
const MOD: [string, string] = [
  x`|\text{anything}| \ge 0`,
  "The absolute value is a distance. It is never negative.",
];
const TRIG: [string, string] = [
  x`(\sin x)' = \cos x,\quad (\cos x)' = -\sin x`,
  "Derivatives of sine and cosine.",
];
const VALUE_45: [string, string] = [
  x`\sin 45^\circ = \cos 45^\circ = \frac{1}{\sqrt2}`,
  "At 45° sine and cosine are equal.",
];

export const details63: Details = {
  "1 (i)": [
    rangeDetail(
      [SQUARE],
      F,
      [
        "What do we need?",
        "The smallest and the largest value that this function can have. We look at the square, because we know something about squares.",
        -0.8,
      ],
      [
        "Look at the square",
        x`$(2x-1)^2$ is a number times itself. It can be 0 or positive, but never negative.
$$(2x-1)^2 \ge 0$$`,
        -0.4,
      ],
      [
        "Add 3",
        x`If the square is at least 0, then the square plus 3 is at least 3.
$$f(x) \ge 3$$
So 3 is the smallest value.`,
        0,
      ],
      [
        "Where does it happen?",
        x`The square must be 0.
$$2x-1 = 0$$
$$x = \frac12$$`,
        0.5,
      ],
      [
        "Is there a largest value?",
        x`Take a large $x$, for example $x = 100$.
$$2\times 100-1 = 199$$
$$199\times 199+3 = 39604$$
A larger $x$ gives an even larger value. So there is no maximum.`,
        1.9,
      ],
    ),
    secondDetail(
      -0.8,
      [POWER],
      [],
      [
        "Differentiate",
        x`Bring the 2 down. The inside $2x-1$ gives one more 2.
$$f'(x) = 2(2x-1)\times 2 = 4(2x-1)$$`,
        -0.3,
      ],
      [
        "Find the flat place",
        x`$$4(2x-1) = 0$$
$$2x = 1$$
$$x = \frac12$$`,
        0.5,
      ],
      [
        "Hill or valley?",
        x`$f'(x) = 8x-4$, so $f''(x) = 8$. This is positive: a valley. So we have a **minimum**.`,
        0.5,
      ],
      [
        "Find the value",
        x`$$2\times\frac12-1 = 0$$
$$0^2+3 = 3$$
The minimum value is 3. The bowl goes up without end, so there is no maximum.`,
        0.5,
      ],
    ),
  ],
  "1 (ii)": [
    rangeDetail(
      [SQUARE, ["(p+q)^2 = p^2+2pq+q^2", "Square of a sum."]],
      F,
      [
        "The idea",
        "We hide $x$ inside a square. Then we can use: a square is never negative.",
        -1.8,
      ],
      [
        "Find the square",
        x`$9x^2$ is $(3x)^2$. And $12x$ is $2\times 3x\times 2$. So we need $(3x+2)^2$.
$$(3x+2)^2 = 9x^2+12x+4$$`,
        -1.5,
      ],
      [
        "Correct the number",
        x`We have 4 at the end, but we want 2. So take 2 away.
$$f(x) = (3x+2)^2-2$$`,
        -1.2,
      ],
      [
        "Use the square",
        x`The square is at least 0. So the value is at least $0-2 = -2$.
$$f(x) \ge -2$$`,
        -1,
      ],
      [
        "Where does it happen?",
        x`$$3x+2 = 0$$
$$x = -\frac23$$
The square grows without end, so there is no maximum.`,
        -2 / 3,
      ],
    ),
    secondDetail(
      -1.6,
      [POWER],
      [],
      [
        "Differentiate",
        x`$9x^2$ becomes $18x$. $12x$ becomes 12. 2 becomes 0.
$$f'(x) = 18x+12$$`,
        -1.2,
      ],
      [
        "Find the flat place",
        x`$$18x = -12$$
$$x = -\frac{12}{18} = -\frac23$$`,
        -2 / 3,
      ],
      [
        "Hill or valley?",
        x`$f''(x) = 18$ is positive: a valley. So it is a **minimum**.`,
        -2 / 3,
      ],
      [
        "Find the value",
        x`$$9\times\frac49 = 4$$
$$12\times\left(-\frac23\right) = -8$$
$$4-8+2 = -2$$`,
        -2 / 3,
      ],
    ),
  ],
  "1 (iii)": [
    rangeDetail(
      [SQUARE],
      F,
      [
        "The idea",
        "There is a **minus** before the square. So the square can only take something away from 10.",
        -2,
      ],
      [
        "Look at the square",
        x`$$(x-1)^2 \ge 0$$
With the minus in front it is 0 or negative.
$$-(x-1)^2 \le 0$$`,
        -1,
      ],
      [
        "Add 10",
        x`10 plus something that is 0 or negative is at most 10.
$$f(x) \le 10$$
So 10 is the largest value.`,
        0,
      ],
      [
        "Where does it happen?",
        x`$$x-1 = 0$$
$$x = 1$$
On both sides the curve falls without end. So there is no minimum.`,
        1,
      ],
    ),
    secondDetail(
      -2,
      [POWER],
      [],
      ["Differentiate", x`$$f'(x) = -2(x-1)$$`, -1],
      [
        "Find the flat place",
        x`$$-2(x-1) = 0$$
$$x = 1$$`,
        1,
      ],
      [
        "Hill or valley, and the value",
        x`$f''(x) = -2$ is negative: a hill. So it is a **maximum**.
$$-(1-1)^2+10 = 10$$`,
        1,
      ],
    ),
  ],
  "1 (iv)": [
    rangeDetail(
      [
        [
          "x^3 = x\\times x\\times x",
          "Three equal factors. A negative number stays negative.",
        ],
      ],
      [["g(x)", "the value of the function at $x$"]],
      [
        "What do we need?",
        "Is there a largest or a smallest value? Let us try large numbers.",
        -1.5,
      ],
      [
        "Large positive numbers",
        x`$$10\times 10\times 10+1 = 1001$$
$$100\times 100\times 100+1 = 1000001$$
It never stops. So there is no largest value.`,
        1.9,
      ],
      [
        "Large negative numbers",
        x`$$(-10)\times(-10)\times(-10)+1 = -999$$
It goes down without end. So there is no smallest value.`,
        -1.9,
      ],
      [
        "What about the flat place?",
        x`The slope is $3x^2$. It is 0 at $x = 0$. But left and right of it the slope is positive. So the curve goes up, is flat for a moment, and goes up again. It is no hill and no valley.`,
        0,
      ],
    ),
  ],
  "2 (i)": [
    rangeDetail(
      [MOD],
      F,
      [
        "What does | | mean?",
        x`The absolute value takes away the minus sign: $|5| = 5$ and $|-5| = 5$. So it is never negative.`,
        -5,
      ],
      [
        "Use it",
        x`$$|x+2| \ge 0$$
Take 1 away on both sides.
$$|x+2|-1 \ge -1$$`,
        -4,
      ],
      [
        "Where is it equal to −1?",
        x`The absolute value must be 0.
$$x+2 = 0$$
$$x = -2$$
So the smallest value is $-1$.`,
        -2,
      ],
      [
        "Is there a largest value?",
        x`At $x = 100$ the value is $|102|-1 = 101$. It grows without end. So there is no maximum. The graph is a V, and both arms go up.`,
        1,
      ],
    ),
  ],
  "2 (ii)": [
    rangeDetail(
      [MOD],
      [["g(x)", "the value of the function at $x$"]],
      [
        "The idea",
        "The minus before the absolute value turns the V upside down. So now we get a **top**.",
        -4,
      ],
      [
        "Use the absolute value",
        x`$$|x+1| \ge 0$$
$$-|x+1| \le 0$$`,
        -3,
      ],
      [
        "Add 3",
        x`$$-|x+1|+3 \le 3$$
So 3 is the largest value.`,
        -2,
      ],
      [
        "Where does it happen?",
        x`$$x+1 = 0$$
$$x = -1$$
Both arms go down without end. So there is no minimum.`,
        -1,
      ],
    ),
  ],
  "2 (iii)": [
    rangeDetail(
      [SINE],
      [["h(x)", "the value of the function at $x$"]],
      [
        "The idea",
        "A sine goes up and down like a swing. It never leaves the space between $-1$ and $1$.",
        0,
      ],
      [
        "Range of the sine",
        x`$$-1 \le \sin 2x \le 1$$
The 2 makes the swing faster, but not higher.`,
        0.4,
      ],
      [
        "Add 5",
        x`$$-1+5 = 4$$
$$1+5 = 6$$
So all values lie between 4 and 6.`,
        PI / 4,
      ],
      [
        "Are 4 and 6 really reached?",
        x`At $x = \dfrac{\pi}{4}$ we get $\sin 90^\circ = 1$, so the value is 6. At $x = \dfrac{3\pi}{4}$ we get $\sin 270^\circ = -1$, so the value is 4. Yes!`,
        (3 * PI) / 4,
      ],
    ),
  ],
  "2 (iv)": [
    rangeDetail(
      [SINE, MOD],
      F,
      [
        "The idea",
        "Start inside: first the sine, then add 3, then the absolute value.",
        0,
      ],
      ["Range of the sine", x`$$-1 \le \sin 4x \le 1$$`, 0.2],
      [
        "Add 3",
        x`$$-1+3 = 2$$
$$1+3 = 4$$
$$2 \le \sin 4x+3 \le 4$$`,
        PI / 8,
      ],
      [
        "The absolute value",
        x`All numbers from 2 to 4 are positive already. So the absolute value changes nothing. The largest value is 4 and the smallest value is 2.`,
        (3 * PI) / 8,
      ],
    ),
  ],
  "2 (v)": [
    rangeDetail(
      [
        [
          "-1 < x < 1",
          "The round brackets say: the ends −1 and 1 do not belong to it.",
        ],
      ],
      [["h(x)", "the value of the function at $x$"]],
      [
        "Look at the interval",
        x`$x\in(-1,1)$ means: $x$ is between $-1$ and $1$, but it is never exactly $-1$ or $1$.`,
        -0.8,
      ],
      [
        "Which values are possible?",
        x`Add 1 everywhere.
$$0 < x+1 < 2$$
So the value is always between 0 and 2.`,
        0,
      ],
      [
        "Can we reach 2?",
        x`Take $x = 0.9$: the value is 1.9. Take $x = 0.99$: the value is 1.99. We come nearer and nearer to 2, but we never get there.`,
        0.98,
      ],
      [
        "Say the result",
        x`For each value there is a still larger one. So there is no largest value. In the same way there is no smallest value near 0.`,
        0.9,
      ],
    ),
  ],
  "3 (i)": [
    secondDetail(
      -2,
      [POWER],
      [],
      ["Differentiate", x`$$f'(x) = 2x$$`, -1],
      [
        "Find the flat place",
        x`$$2x = 0$$
$$x = 0$$`,
        0,
      ],
      [
        "Hill or valley?",
        x`$f''(x) = 2$ is positive: a valley. So $x = 0$ is a **local minimum**.`,
        0,
      ],
      ["Find the value", x`$$0\times 0 = 0$$`, 0],
    ),
    firstDetail(
      -2,
      [POWER],
      [],
      [
        "Find the flat place",
        x`$$f'(x) = 2x = 0$$
$$x = 0$$`,
        0,
      ],
      [
        "A little before",
        x`Take $x = -1$. The slope is $2\times(-1) = -2$. Minus: the curve goes down.`,
        -1,
      ],
      [
        "A little after",
        x`Take $x = 1$. The slope is $2\times 1 = 2$. Plus: the curve goes up. First down, then up: a **minimum**. The value is 0.`,
        1,
      ],
    ),
  ],
  "3 (ii)": [
    secondDetail(
      -1.8,
      [POWER],
      [],
      [
        "Differentiate",
        x`$x^3$ becomes $3x^2$. $-3x$ becomes $-3$.
$$g'(x) = 3x^2-3$$`,
        -1.5,
      ],
      [
        "Find the flat places",
        x`$$3x^2 = 3$$
$$x^2 = 1$$
$$x = 1\ \text{ or }\ x = -1$$`,
        -1,
      ],
      [
        "Hill or valley?",
        x`$g''(x) = 6x$.
- At $x = 1$: $6\times 1 = 6$, positive: a valley, **minimum**.
- At $x = -1$: $6\times(-1) = -6$, negative: a hill, **maximum**.`,
        0,
      ],
      [
        "Find the values",
        x`$$1-3 = -2$$
$$-1+3 = 2$$
Local minimum value $-2$, local maximum value 2.`,
        1,
      ],
    ),
    firstDetail(
      -1.8,
      [POWER],
      [],
      [
        "Find the flat places",
        x`$$g'(x) = 3x^2-3 = 3(x-1)(x+1)$$
$$x = 1\ \text{ or }\ x = -1$$`,
        -1,
      ],
      [
        "Test three numbers",
        x`- $x = -2$: $3\times 4-3 = 9$, up
- $x = 0$: $3\times 0-3 = -3$, down
- $x = 2$: $3\times 4-3 = 9$, up`,
        0,
      ],
      [
        "Read the result",
        x`At $x = -1$: up, then down. This is a **maximum**. At $x = 1$: down, then up. This is a **minimum**.`,
        -1,
      ],
      [
        "Find the values",
        x`$$-1+3 = 2$$
$$1-3 = -2$$`,
        1,
      ],
    ),
  ],
  "3 (iii)": [
    secondDetail(
      0.3,
      [TRIG, VALUE_45],
      [],
      ["Differentiate", x`$$h'(x) = \cos x-\sin x$$`, 0.5],
      [
        "Find the flat place",
        x`$$\cos x = \sin x$$
Between $0^\circ$ and $90^\circ$ they are equal only at $45^\circ$.
$$x = \frac{\pi}{4}$$`,
        PI / 4,
      ],
      [
        "Hill or valley?",
        x`$h''(x) = -\sin x-\cos x$. At $45^\circ$ both are $\dfrac{1}{\sqrt2}$. So we get
$$-\frac{1}{\sqrt2}-\frac{1}{\sqrt2} = -\frac{2}{\sqrt2} = -\sqrt2$$
Negative: a hill, **maximum**.`,
        PI / 4,
      ],
      [
        "Find the value",
        x`$$\frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$
This is about 1.41.`,
        PI / 4,
      ],
    ),
  ],
  "3 (iv)": [
    secondDetail(
      0.5,
      [TRIG, VALUE_45],
      [],
      [
        "Differentiate",
        x`$-\cos x$ becomes $+\sin x$.
$$f'(x) = \cos x+\sin x$$`,
        1,
      ],
      [
        "Find the flat places",
        x`$$\sin x = -\cos x$$
Divide by $\cos x$.
$$\tan x = -1$$
The tangent is $-1$ at $135^\circ$ and at $315^\circ$.
$$x = \frac{3\pi}{4}\ \text{ or }\ x = \frac{7\pi}{4}$$`,
        1.8,
      ],
      [
        "Hill or valley at 135°?",
        x`$f''(x) = -\sin x+\cos x$. At $135^\circ$ the sine is $\dfrac{1}{\sqrt2}$ and the cosine is $-\dfrac{1}{\sqrt2}$.
$$-\frac{1}{\sqrt2}-\frac{1}{\sqrt2} = -\sqrt2$$
Negative: a hill, **maximum**.`,
        (3 * PI) / 4,
      ],
      [
        "Hill or valley at 315°?",
        x`Now the signs are turned around.
$$\frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$
Positive: a valley, **minimum**.`,
        (7 * PI) / 4,
      ],
      [
        "Find the values",
        x`$f(x) = \sin x-\cos x$. At $135^\circ$ it is $\sqrt2$, at $315^\circ$ it is $-\sqrt2$.`,
        (3 * PI) / 4,
      ],
    ),
  ],
  "3 (v)": [
    secondDetail(
      0,
      [POWER],
      [],
      [
        "Differentiate",
        x`$x^3$ becomes $3x^2$. $-6x^2$ becomes $-12x$. $9x$ becomes 9. 15 becomes 0.
$$f'(x) = 3x^2-12x+9$$`,
        0,
      ],
      [
        "Find the flat places",
        x`Take 3 outside: $3(x^2-4x+3)$. Two numbers with the product 3 and the sum $-4$ are $-1$ and $-3$.
$$f'(x) = 3(x-1)(x-3)$$
$$x = 1\ \text{ or }\ x = 3$$`,
        1,
      ],
      [
        "Hill or valley?",
        x`$f''(x) = 6x-12$.
- At $x = 1$: $6-12 = -6$, negative: a hill, **maximum**.
- At $x = 3$: $18-12 = 6$, positive: a valley, **minimum**.`,
        2,
      ],
      [
        "Find the values",
        x`$$1-6+9+15 = 19$$
$$27-54+27+15 = 15$$`,
        3,
      ],
    ),
    firstDetail(
      0,
      [POWER],
      [],
      [
        "Find the flat places",
        x`$$f'(x) = 3(x-1)(x-3)$$
$$x = 1\ \text{ or }\ x = 3$$`,
        1,
      ],
      [
        "Test three numbers",
        x`- $x = 0$: $3\times(-1)\times(-3) = 9$, up
- $x = 2$: $3\times 1\times(-1) = -3$, down
- $x = 4$: $3\times 3\times 1 = 9$, up`,
        2,
      ],
      [
        "Read the result",
        x`At $x = 1$: up, then down. This is a **maximum**, value 19. At $x = 3$: down, then up. This is a **minimum**, value 15.`,
        3,
      ],
    ),
  ],
  "3 (vi)": [
    secondDetail(
      1,
      [POWER, [x`\frac2x = 2x^{-1}`, "One over x is x with the power −1."]],
      [],
      [
        "Differentiate",
        x`$\dfrac x2$ becomes $\dfrac12$. $2x^{-1}$: bring $-1$ down, the power becomes $-2$.
$$g'(x) = \frac12-\frac{2}{x^2}$$`,
        1.5,
      ],
      [
        "Find the flat place",
        x`$$\frac12 = \frac{2}{x^2}$$
Multiply by $2x^2$.
$$x^2 = 4$$
$x$ must be positive, so $x = 2$.`,
        2,
      ],
      [
        "Hill or valley?",
        x`$g''(x) = \dfrac{4}{x^3}$. At $x = 2$ it is
$$\frac{4}{2\times 2\times 2} = \frac48 = \frac12$$
Positive: a valley, **minimum**.`,
        2,
      ],
      ["Find the value", x`$$\frac22+\frac22 = 1+1 = 2$$`, 2],
    ),
  ],
  "3 (vii)": [
    firstDetail(
      -2,
      [QUOTIENT, SQUARE],
      [],
      [
        "Differentiate",
        x`The top is 1, so it becomes 0. The bottom $x^2+2$ becomes $2x$.
$$g'(x) = \frac{-2x}{(x^2+2)^2}$$`,
        -1,
      ],
      [
        "Find the flat place",
        x`A fraction is 0 if its top is 0.
$$-2x = 0$$
$$x = 0$$`,
        0,
      ],
      [
        "A little before and after",
        x`The bottom is a square, so it is positive. Look only at $-2x$.
- $x = -1$: $-2\times(-1) = 2$, up
- $x = 1$: $-2\times 1 = -2$, down
First up, then down: a **maximum**.`,
        0.6,
      ],
      ["Find the value", x`$$\frac{1}{0+2} = \frac12$$`, 0],
    ),
    rangeDetail(
      [
        SQUARE,
        [
          x`\frac{1}{\text{small}}\ \text{ is large}`,
          "If the top is fixed, the fraction is largest when the bottom is smallest.",
        ],
      ],
      [["g(x)", "the value of the function at $x$"]],
      [
        "The idea",
        "One cake is shared. Few people: large pieces. Many people: small pieces. So we look for the **smallest bottom**.",
        -2,
      ],
      [
        "Find the smallest bottom",
        x`$x^2$ is at least 0. So $x^2+2$ is at least 2. It is exactly 2 at $x = 0$.`,
        0,
      ],
      ["Read the result", x`The largest value is $\dfrac12$, at $x = 0$.`, 0],
    ),
  ],
  "3 (viii)": [
    firstDetail(
      0.2,
      [
        PRODUCT,
        [
          x`\left(\sqrt u\right)' = \frac{u'}{2\sqrt u}`,
          "Derivative of a root.",
        ],
      ],
      [],
      [
        "Differentiate both factors",
        x`$x$ becomes 1. In $\sqrt{1-x}$ the inside becomes $-1$, so the root becomes $\dfrac{-1}{2\sqrt{1-x}}$.`,
        0.3,
      ],
      [
        "Use the product rule",
        x`$$f'(x) = \sqrt{1-x}-\frac{x}{2\sqrt{1-x}}$$`,
        0.4,
      ],
      [
        "Make one fraction",
        x`The common bottom is $2\sqrt{1-x}$. A root times itself is the inside.
$$2(1-x)-x = 2-3x$$
$$f'(x) = \frac{2-3x}{2\sqrt{1-x}}$$`,
        0.5,
      ],
      [
        "Find the flat place",
        x`$$2-3x = 0$$
$$x = \frac23$$`,
        2 / 3,
      ],
      [
        "A little before and after",
        x`The bottom is positive. Look at $2-3x$.
- $x = 0.5$: $2-3\times 0.5 = 0.5$, up
- $x = 0.8$: $2-3\times 0.8 = -0.4$, down
First up, then down: a **maximum**.`,
        0.8,
      ],
      [
        "Find the value",
        x`$$1-\frac23 = \frac13$$
$$\frac23\times\frac{1}{\sqrt3} = \frac{2}{3\sqrt3}$$
Multiply top and bottom by $\sqrt3$.
$$\frac{2}{3\sqrt3} = \frac{2\sqrt3}{9}$$`,
        2 / 3,
      ],
    ),
  ],
  "4 (i)": [
    detail(
      [
        ["f'(x) = 0", "Only a flat place can be a maximum or a minimum."],
        [x`(e^x)' = e^x`, "The power of e stays the same."],
      ],
      F,
      [
        "The idea",
        "A hill top and a valley bottom are always flat. If the curve is **nowhere flat**, it has no hill and no valley.",
        -2,
      ],
      ["Differentiate", x`$$f'(x) = e^x$$`, -1],
      [
        "Can it be 0?",
        x`$e$ is about 2.7. A power of a positive number is always positive. Even $e^{-10}$ is a tiny positive number. So the slope is never 0.`,
        1,
      ],
      [
        "Say the result",
        x`There is no flat place. So $e^x$ has no maximum and no minimum.`,
        2,
      ],
    ),
  ],
  "4 (ii)": [
    detail(
      [
        ["g'(x) = 0", "Only a flat place can be a maximum or a minimum."],
        [x`(\log x)' = \frac1x`, "The derivative of log is one over x."],
      ],
      [["g(x)", "the value of the function at $x$. Here $x$ must be positive"]],
      [
        "The idea",
        "A hill top and a valley bottom are always flat. So we look for a flat place.",
        0.6,
      ],
      ["Differentiate", x`$$g'(x) = \frac1x$$`, 1],
      [
        "Can it be 0?",
        x`The top of the fraction is 1. It is never 0. So the fraction is never 0. For $x = 100$ it is 0.01: small, but not 0.`,
        4,
      ],
      [
        "Say the result",
        x`There is no flat place. So $\log x$ has no maximum and no minimum.`,
        8,
      ],
    ),
  ],
  "4 (iii)": [
    detail(
      [
        ["h'(x) = 0", "Only a flat place can be a maximum or a minimum."],
        POWER,
        [
          "b^2-4ac < 0",
          "Then the equation ax² + bx + c = 0 has no real solution.",
        ],
      ],
      [
        ["h(x)", "the value of the function at $x$"],
        ["a, b, c", "the three numbers of the equation. Here 3, 2 and 1"],
      ],
      [
        "The idea",
        "A hill top and a valley bottom are always flat. So we look for a flat place.",
        -2,
      ],
      [
        "Differentiate",
        x`$x^3$ becomes $3x^2$. $x^2$ becomes $2x$. $x$ becomes 1. 1 becomes 0.
$$h'(x) = 3x^2+2x+1$$`,
        -1,
      ],
      [
        "Can it be 0?",
        x`Use the test number $b^2-4ac$ with $a = 3,\ b = 2,\ c = 1$.
$$2^2-4\times 3\times 1 = 4-12 = -8$$
It is negative. So there is no solution.`,
        0,
      ],
      [
        "Say the result",
        x`The curve is nowhere flat. So $h$ has no maximum and no minimum.`,
        1,
      ],
    ),
  ],
  "5 (i)": [
    closedDetail(
      -2,
      [POWER],
      [
        "Find the flat places",
        x`$$f'(x) = 3x^2 = 0$$
$$x = 0$$`,
        0,
      ],
      [
        "Make the list",
        x`Flat place: 0. Ends: $-2$ and 2. So we test three numbers.`,
        0,
      ],
      [
        "Calculate the values",
        x`$$(-2)\times(-2)\times(-2) = -8$$
$$0\times 0\times 0 = 0$$
$$2\times 2\times 2 = 8$$`,
        -2,
      ],
      [
        "Compare",
        x`The largest number is 8, at $x = 2$. The smallest number is $-8$, at $x = -2$.`,
        2,
      ],
    ),
  ],
  "5 (ii)": [
    closedDetail(
      0,
      [TRIG, VALUE_45],
      [
        "Find the flat places",
        x`$$f'(x) = \cos x-\sin x = 0$$
Sine and cosine are equal at $45^\circ$.
$$x = \frac{\pi}{4}$$`,
        PI / 4,
      ],
      [
        "Make the list",
        x`Flat place: $\dfrac{\pi}{4}$. Ends: 0 and $\pi$.`,
        0.4,
      ],
      [
        "Calculate the values",
        x`At 0: $\sin 0+\cos 0$
$$0+1 = 1$$
At $\dfrac{\pi}{4}$:
$$\frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$
At $\pi$: $\sin 180^\circ+\cos 180^\circ$
$$0-1 = -1$$`,
        2,
      ],
      [
        "Compare",
        x`$\sqrt2$ is about 1.41. This is the largest value. The smallest value is $-1$.`,
        PI,
      ],
    ),
  ],
  "5 (iii)": [
    closedDetail(
      -2,
      [POWER],
      [
        "Find the flat places",
        x`$4x$ becomes 4. $-\dfrac12x^2$ becomes $-x$.
$$f'(x) = 4-x = 0$$
$$x = 4$$`,
        4,
      ],
      ["Make the list", x`Flat place: 4. Ends: $-2$ and $4.5$.`, 0],
      ["Value at −2", x`$$4\times(-2)-\frac12\times 4 = -8-2 = -10$$`, -2],
      ["Value at 4", x`$$4\times 4-\frac12\times 16 = 16-8 = 8$$`, 4],
      [
        "Value at 4.5",
        x`$$4\times 4.5-\frac12\times 20.25$$
$$= 18-10.125 = 7.875$$`,
        4.5,
      ],
      [
        "Compare",
        x`The largest value is 8, at $x = 4$. The smallest value is $-10$, at $x = -2$.`,
        -2,
      ],
    ),
  ],
  "5 (iv)": [
    closedDetail(
      -3,
      [POWER],
      [
        "Find the flat places",
        x`$$f'(x) = 2(x-1) = 0$$
$$x = 1$$
This is also the right end.`,
        1,
      ],
      ["Make the list", x`We test only $-3$ and 1.`, -1],
      [
        "Calculate the values",
        x`$$(-3-1)^2+3 = 16+3 = 19$$
$$(1-1)^2+3 = 0+3 = 3$$`,
        -3,
      ],
      [
        "Compare",
        x`The largest value is 19, at $x = -3$. The smallest value is 3, at $x = 1$.`,
        1,
      ],
    ),
  ],
  "6": [
    secondDetail(
      -4.5,
      [POWER],
      [
        ["p(x)", "the profit"],
        ["x", "the number that the company can choose"],
      ],
      [
        "Differentiate",
        x`41 becomes 0. $-72x$ becomes $-72$. $-18x^2$ becomes $-36x$.
$$p'(x) = -72-36x$$`,
        -4,
      ],
      [
        "Find the flat place",
        x`$$-36x = 72$$
$$x = \frac{72}{-36} = -2$$`,
        -2,
      ],
      [
        "Hill or valley?",
        x`$p''(x) = -36$ is negative: a hill, **maximum**.`,
        -2,
      ],
      [
        "Calculate the parts",
        x`$$-72\times(-2) = 144$$
$$-18\times(-2)\times(-2) = -72$$`,
        -2,
      ],
      [
        "Add",
        x`$$41+144-72 = 113$$
The largest profit is 113.`,
        -2,
      ],
    ),
    rangeDetail(
      [SQUARE, ["(p+q)^2 = p^2+2pq+q^2", "Square of a sum."]],
      [["p(x)", "the profit"]],
      [
        "The idea",
        "We write the profit as a fixed number **minus** a square. The square can only make it smaller. So the fixed number is the largest profit.",
        -4.5,
      ],
      [
        "Take −18 outside",
        x`$$72\div 18 = 4$$
$$p(x) = 41-18(x^2+4x)$$`,
        -4,
      ],
      [
        "Make a square",
        x`$(x+2)^2 = x^2+4x+4$. So $x^2+4x$ is the square minus 4.
$$p(x) = 41-18\left[(x+2)^2-4\right]$$`,
        -3,
      ],
      [
        "Open the bracket",
        x`$$18\times 4 = 72$$
$$41+72 = 113$$
$$p(x) = 113-18(x+2)^2$$`,
        -2.5,
      ],
      [
        "Read the result",
        x`The square is never negative. So the profit is at most 113. It is 113 at $x = -2$.`,
        -2,
      ],
    ),
  ],
  "7": [
    closedDetail(
      0,
      [POWER],
      [
        "Differentiate",
        x`$3x^4$ becomes $12x^3$. $-8x^3$ becomes $-24x^2$. $12x^2$ becomes $24x$. $-48x$ becomes $-48$.
$$f'(x) = 12x^3-24x^2$$
$$+\ 24x-48$$`,
        0.5,
      ],
      ["Take 12 outside", x`$$f'(x) = 12(x^3-2x^2+2x-4)$$`, 1],
      [
        "Make two brackets",
        x`Two pairs: $x^3-2x^2 = x^2(x-2)$ and $2x-4 = 2(x-2)$. Both have $(x-2)$.
$$f'(x) = 12(x-2)(x^2+2)$$`,
        1.5,
      ],
      [
        "Find the flat places",
        x`$x^2+2$ is at least 2, so it is never 0. Only $x = 2$ is left. The list is: 0, 2 and 3.`,
        2,
      ],
      ["Value at 0", x`Every part with $x$ is 0. So the value is 25.`, 0],
      [
        "Value at 2",
        x`$$3\times 16-8\times 8+12\times 4$$
$$48-64+48-96+25 = -39$$`,
        2,
      ],
      ["Value at 3", x`$$243-216+108-144+25 = 16$$`, 3],
      [
        "Compare",
        x`The largest value is 25, at $x = 0$. The smallest value is $-39$, at $x = 2$.`,
        2,
      ],
    ),
  ],
  "8": [
    closedDetail(
      0,
      [TRIG],
      [
        "Differentiate",
        x`Sine becomes cosine. The inside $2x$ gives a 2.
$$f'(x) = 2\cos 2x$$`,
        0.4,
      ],
      [
        "When is the cosine 0?",
        x`At $90^\circ,\ 270^\circ,\ 450^\circ,\ 630^\circ$. These are the values of $2x$. Take half of each.
$$x = 45^\circ,\ 135^\circ,\ 225^\circ,\ 315^\circ$$`,
        PI / 4,
      ],
      [
        "Calculate the values",
        x`- At $45^\circ$: $\sin 90^\circ = 1$
- At $135^\circ$: $\sin 270^\circ = -1$
- At $225^\circ$: $\sin 450^\circ = 1$
- At $315^\circ$: $\sin 630^\circ = -1$
- At both ends the value is 0.`,
        (3 * PI) / 4,
      ],
      [
        "Compare",
        x`The largest value is 1. It is reached at $45^\circ$ and $225^\circ$, that is at $\dfrac{\pi}{4}$ and $\dfrac{5\pi}{4}$.`,
        (5 * PI) / 4,
      ],
    ),
    rangeDetail(
      [SINE],
      [["x", "a place between 0 and $2\\pi$"]],
      [
        "The idea",
        "The sine is never more than 1. So we only ask: where is it **exactly 1**?",
        0.2,
      ],
      [
        "How large is 2x?",
        x`$x$ goes from $0^\circ$ to $360^\circ$. So $2x$ goes from $0^\circ$ to $720^\circ$. These are two full turns.`,
        0.4,
      ],
      [
        "Where is the sine 1?",
        x`In each turn once: at $90^\circ$ and at $90^\circ+360^\circ = 450^\circ$.`,
        PI / 4,
      ],
      [
        "Go back to x",
        x`Take half.
$$90\div 2 = 45$$
$$450\div 2 = 225$$
$45^\circ$ is $\dfrac{\pi}{4}$ and $225^\circ$ is $\dfrac{5\pi}{4}$.`,
        (5 * PI) / 4,
      ],
    ),
  ],
  "9": [
    detail(
      [
        [
          x`\sin(A+B) = \sin A\cos B+\cos A\sin B`,
          "Sine of a sum. We use it backwards.",
        ],
        VALUE_45,
        SINE,
      ],
      [["x", "any angle"]],
      [
        "The idea",
        "Two waves are added. The sum is again **one** wave, only higher. If we write it as one sine, we can read the largest value.",
        0,
      ],
      [
        "Take √2 outside",
        x`$$\sin x+\cos x = \sqrt2\left(\frac{\sin x}{\sqrt2}+\frac{\cos x}{\sqrt2}\right)$$
Nothing has changed, because $\sqrt2\times\dfrac{1}{\sqrt2} = 1$.`,
        0.2,
      ],
      [
        "See cos 45° and sin 45°",
        x`$\dfrac{1}{\sqrt2}$ is $\cos 45^\circ$ and also $\sin 45^\circ$. So the bracket is
$$\sin x\cos 45^\circ+\cos x\sin 45^\circ$$
$$= \sin(x+45^\circ)$$`,
        0.4,
      ],
      [
        "Read the largest value",
        x`$$\sin x+\cos x = \sqrt2\,\sin(x+45^\circ)$$
The sine is at most 1. So the largest value is $\sqrt2$, about 1.41. It comes at $x = 45^\circ$.`,
        PI / 4,
      ],
    ),
    secondDetail(
      0,
      [TRIG, VALUE_45],
      [],
      ["Differentiate", x`$$f'(x) = \cos x-\sin x$$`, 0.4],
      [
        "Find the flat place",
        x`$$\cos x = \sin x$$
This happens at $45^\circ$.
$$x = \frac{\pi}{4}$$`,
        PI / 4,
      ],
      [
        "Hill or valley?",
        x`$f''(x) = -\sin x-\cos x$. At $45^\circ$ this is
$$-\frac{1}{\sqrt2}-\frac{1}{\sqrt2} = -\sqrt2$$
Negative: a hill, **maximum**.`,
        PI / 4,
      ],
      [
        "Find the value",
        x`$$\frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$`,
        PI / 4,
      ],
    ),
  ],
  "10 In [1, 3]": [
    closedDetail(
      1,
      [POWER],
      [
        "Differentiate",
        x`$2x^3$ becomes $6x^2$. $-24x$ becomes $-24$.
$$f'(x) = 6x^2-24$$`,
        1.5,
      ],
      [
        "Find the flat places",
        x`$$6x^2 = 24$$
$$x^2 = 4$$
$$x = 2\ \text{ or }\ x = -2$$
Only 2 lies between 1 and 3. The list is: 1, 2 and 3.`,
        2,
      ],
      [
        "Calculate the values",
        x`$$2\times 1-24\times 1+107 = 85$$
$$2\times 8-24\times 2+107 = 75$$
$$2\times 27-24\times 3+107 = 89$$`,
        2.5,
      ],
      [
        "Compare",
        x`The largest value is 89. It comes at the end $x = 3$, not at the flat place!`,
        3,
      ],
    ),
  ],
  "10 In [−3, −1]": [
    closedDetail(
      -3,
      [POWER],
      [
        "Find the flat places",
        x`$$6x^2-24 = 0$$
$$x = 2\ \text{ or }\ x = -2$$
Now only $-2$ lies in the interval.`,
        -2,
      ],
      ["Make the list", x`We test $-3$, $-2$ and $-1$.`, -2.5],
      [
        "Calculate the values",
        x`$$2\times(-27)-24\times(-3)+107 = 125$$
$$2\times(-8)-24\times(-2)+107 = 139$$
$$2\times(-1)-24\times(-1)+107 = 129$$`,
        -1,
      ],
      ["Compare", x`The largest value is 139, at $x = -2$.`, -2],
    ),
  ],
  "11": [
    detail(
      [
        [
          "f'(1) = 0",
          "The maximum is at x = 1, inside the interval. So the curve is flat there.",
        ],
        POWER,
      ],
      [
        ["a", "the unknown number that we want"],
        ["f(x)", "the function of the question"],
      ],
      [
        "Picture the question",
        "The number $a$ moves the top of the curve. We want the top to stand exactly above 1.",
        60,
      ],
      [
        "Differentiate",
        x`$x^4$ becomes $4x^3$. $-62x^2$ becomes $-124x$. $ax$ becomes $a$. 9 becomes 0.
$$f'(x) = 4x^3-124x+a$$`,
        80,
      ],
      [
        "The top is flat",
        x`At $x = 1$ the slope must be 0. Put $x = 1$.
$$4\times 1-124\times 1+a = 0$$`,
        100,
      ],
      [
        "Solve",
        x`$$4-124 = -120$$
$$-120+a = 0$$
$$a = 120$$`,
        120,
      ],
      [
        "Is it really a top?",
        x`$f''(x) = 12x^2-124$. At $x = 1$:
$$12-124 = -112$$
Negative: a hill. Right!`,
        120,
      ],
    ),
  ],
  "12": [
    closedDetail(
      0,
      [
        TRIG,
        [
          x`\cos 120^\circ = -\frac12`,
          "Also at 240°, and again one turn later.",
        ],
      ],
      [
        "Differentiate",
        x`$x$ becomes 1. $\sin 2x$ becomes $2\cos 2x$.
$$f'(x) = 1+2\cos 2x$$`,
        0.5,
      ],
      [
        "When is it 0?",
        x`$$2\cos 2x = -1$$
$$\cos 2x = -\frac12$$`,
        0.8,
      ],
      [
        "Find the angles",
        x`$2x$ goes from $0^\circ$ to $720^\circ$. The cosine is $-\dfrac12$ at $120^\circ,\ 240^\circ,\ 480^\circ,\ 600^\circ$. Take half.
$$x = 60^\circ,\ 120^\circ,\ 240^\circ,\ 300^\circ$$`,
        PI / 3,
      ],
      [
        "Values at the flat places",
        x`$60^\circ$ is $\dfrac{\pi}{3} \approx 1.05$, and $\sin 120^\circ \approx 0.87$.
- $\dfrac{\pi}{3}$: about $1.05+0.87$, that is 1.91
- $\dfrac{2\pi}{3}$: about $2.09-0.87$, that is 1.23
- $\dfrac{4\pi}{3}$: about $4.19+0.87$, that is 5.05
- $\dfrac{5\pi}{3}$: about $5.24-0.87$, that is 4.37`,
        (4 * PI) / 3,
      ],
      [
        "Values at the ends",
        x`At 0: $0+\sin 0$ is 0. At $2\pi$: $2\pi+\sin 720^\circ$ is $2\pi$, about 6.28.`,
        2 * PI,
      ],
      [
        "Compare",
        x`The largest value is $2\pi$. The smallest value is 0. Both are at the ends.`,
        0,
      ],
    ),
  ],
  "13": [
    bestDetail(
      [["P = x(24-x)", "Product of the two numbers."], POWER],
      [
        ["x", "the first number"],
        ["24-x", "the second number"],
        ["P", "their product"],
      ],
      [
        "Try some numbers",
        x`The sum must be 24.
$$4\times 20 = 80$$
$$10\times 14 = 140$$
$$12\times 12 = 144$$
Equal numbers look good. Let us prove it.`,
        3,
      ],
      [
        "Use one letter only",
        x`Call the first number $x$. Then the second one is what is left from 24: $24-x$.
$$P = x(24-x) = 24x-x^2$$`,
        5,
      ],
      [
        "Differentiate",
        x`$24x$ becomes 24. $-x^2$ becomes $-2x$.
$$P'(x) = 24-2x$$`,
        8,
      ],
      [
        "Find the flat place",
        x`$$2x = 24$$
$$x = 12$$`,
        12,
      ],
      [
        "Hill or valley?",
        x`$P''(x) = -2$ is negative: a hill. So the product is **largest** at $x = 12$. The other number is $24-12 = 12$.`,
        12,
      ],
    ),
    bestDetail(
      [["P = x(24-x)", "Product of the two numbers."], SQUARE],
      [
        ["x", "the first number"],
        ["P", "the product"],
      ],
      [
        "The idea",
        "We write the product as 144 minus a square. The square can only take something away.",
        4,
      ],
      [
        "Make a square",
        x`$(x-12)^2 = x^2-24x+144$. So
$$24x-x^2 = 144-(x-12)^2$$`,
        7,
      ],
      [
        "Read the largest value",
        x`The square is never negative. So $P$ is at most 144. It is 144 if $x-12 = 0$, that is $x = 12$. The other number is 12 too.`,
        12,
      ],
    ),
  ],
  "14": [
    bestDetail(
      [
        ["P = x\\,y^3", "The product of the question."],
        ["x+y = 60", "The sum is fixed."],
        POWER,
      ],
      [
        ["x, y", "the two positive numbers"],
        ["P", "the product that must be largest"],
      ],
      [
        "Use one letter only",
        x`Two letters are too many. The sum is 60, so $x$ is what is left.
$$x = 60-y$$`,
        40,
      ],
      ["Write the product", x`$$P = (60-y)\,y^3 = 60y^3-y^4$$`, 36],
      [
        "Differentiate",
        x`$$60\times 3 = 180$$
$$\frac{dP}{dy} = 180y^2-4y^3$$`,
        30,
      ],
      [
        "Take 4y² outside",
        x`$$180\div 4 = 45$$
$$\frac{dP}{dy} = 4y^2(45-y)$$`,
        25,
      ],
      [
        "Find the flat place",
        x`$y$ is positive, so $4y^2$ is not 0. So
$$45-y = 0$$
$$y = 45$$
$$x = 60-45 = 15$$`,
        15,
      ],
      [
        "Hill or valley?",
        x`$4y^2$ is positive. Look at $45-y$. For $y = 40$ it is 5, up. For $y = 50$ it is $-5$, down. First up, then down: a **maximum**.`,
        15,
      ],
    ),
  ],
  "15": [
    bestDetail(
      [
        ["P = x^2y^5", "The product of the question."],
        ["x+y = 35", "The sum is fixed."],
        PRODUCT,
      ],
      [
        ["x, y", "the two positive numbers"],
        ["P", "the product that must be largest"],
      ],
      [
        "Use one letter only",
        x`$$y = 35-x$$
$$P = x^2(35-x)^5$$`,
        24,
      ],
      [
        "Differentiate both factors",
        x`$x^2$ becomes $2x$. $(35-x)^5$ becomes $-5(35-x)^4$. The minus comes from the inside.`,
        20,
      ],
      [
        "Use the product rule",
        x`$$\frac{dP}{dx} = 2x(35-x)^5$$
$$-\ 5x^2(35-x)^4$$`,
        18,
      ],
      [
        "Take out what both parts have",
        x`Both have $x(35-x)^4$. What is left:
$$2(35-x)-5x = 70-7x = 7(10-x)$$
$$\frac{dP}{dx} = 7x(35-x)^4(10-x)$$`,
        14,
      ],
      [
        "Find the flat place",
        x`$x$ and $35-x$ are positive. So
$$10-x = 0$$
$$x = 10$$
$$y = 35-10 = 25$$`,
        10,
      ],
      [
        "Hill or valley?",
        x`For $x = 9$ the bracket $10-x$ is 1, up. For $x = 11$ it is $-1$, down. First up, then down: a **maximum**.`,
        10,
      ],
    ),
  ],
  "16": [
    bestDetail(
      [["S = x^3+(16-x)^3", "Sum of the two cubes."], POWER],
      [
        ["x", "the first number"],
        ["16-x", "the second number"],
        ["S", "the sum that must be smallest"],
      ],
      [
        "Try some numbers",
        x`$$2^3+14^3 = 8+2744 = 2752$$
$$6^3+10^3 = 216+1000 = 1216$$
$$8^3+8^3 = 512+512 = 1024$$
Equal numbers look good again.`,
        3,
      ],
      ["Write the sum", x`$$S = x^3+(16-x)^3$$`, 4],
      [
        "Differentiate",
        x`$x^3$ becomes $3x^2$. $(16-x)^3$ becomes $-3(16-x)^2$. The minus comes from the inside.
$$S'(x) = 3x^2-3(16-x)^2$$`,
        5,
      ],
      [
        "Find the flat place",
        x`$$x^2 = (16-x)^2$$
Both $x$ and $16-x$ are positive. So they must be equal.
$$x = 16-x$$
$$2x = 16$$
$$x = 8$$`,
        8,
      ],
      [
        "Hill or valley?",
        x`$S''(x) = 6x+6(16-x)$. At $x = 8$:
$$6\times 8+6\times 8 = 96$$
Positive: a valley. So the sum is **smallest** for 8 and 8.`,
        8,
      ],
    ),
  ],
  "17": [
    bestDetail(
      [
        [
          "V = \\text{length}\\times\\text{breadth}\\times\\text{height}",
          "Volume of a box.",
        ],
        PRODUCT,
      ],
      [
        ["x", "the side of each square that is cut off, in cm"],
        ["V", "the volume of the box"],
      ],
      [
        "Picture the question",
        "Take a square paper. Cut a small square from each corner. Fold up the four sides. You get a box without a lid. How large should the small squares be, so that the box holds the most?",
        1,
      ],
      [
        "Name the lengths",
        x`The height of the box is $x$. The base was 18 cm, but at both ends we lose $x$.
$$18-2x$$`,
        1.5,
      ],
      ["Write the volume", x`$$V = (18-2x)(18-2x)\,x = x(18-2x)^2$$`, 2],
      [
        "Differentiate",
        x`$x$ becomes 1. $(18-2x)^2$ becomes $2(18-2x)\times(-2) = -4(18-2x)$.
$$V'(x) = (18-2x)^2-4x(18-2x)$$`,
        2.4,
      ],
      [
        "Take (18 − 2x) outside",
        x`$$18-2x-4x = 18-6x$$
$$V'(x) = (18-2x)(18-6x)$$`,
        2.7,
      ],
      [
        "Find the flat places",
        x`First bracket: $x = 9$. Then nothing is left for the base. So this is not possible.
Second bracket:
$$6x = 18$$
$$x = 3$$`,
        3,
      ],
      [
        "Hill or valley?",
        x`$V''(x) = 24x-144$. At $x = 3$:
$$24\times 3-144 = -72$$
Negative: a hill, **maximum**.`,
        3,
      ],
      [
        "How much does it hold?",
        x`$$18-2\times 3 = 12$$
$$12\times 12\times 3 = 432$$
The box holds 432 cm³. Cut squares of 3 cm.`,
        3,
      ],
    ),
  ],
  "18": [
    bestDetail(
      [
        [
          "V = \\text{length}\\times\\text{breadth}\\times\\text{height}",
          "Volume of a box.",
        ],
        POWER,
      ],
      [
        ["x", "the side of each square that is cut off, in cm"],
        ["V", "the volume of the box"],
      ],
      [
        "Name the lengths",
        x`The height is $x$. From both sides of the sheet we lose $x$ two times.
$$\text{length} = 45-2x$$
$$\text{breadth} = 24-2x$$`,
        1.5,
      ],
      [
        "Multiply length and breadth",
        x`$$45\times 24 = 1080$$
$$-45\times 2-24\times 2 = -138$$
$$(45-2x)(24-2x)$$
$$= 1080-138x+4x^2$$`,
        2.5,
      ],
      [
        "Write the volume",
        x`Multiply by the height $x$.
$$V = 4x^3-138x^2+1080x$$`,
        3,
      ],
      [
        "Differentiate",
        x`$$V'(x) = 12x^2-276x+1080$$
Take 12 outside.
$$V'(x) = 12(x^2-23x+90)$$`,
        4,
      ],
      [
        "Find the flat places",
        x`Two numbers with the product 90 and the sum $-23$: they are $-18$ and $-5$.
$$(x-18)(x-5) = 0$$
$$x = 18\ \text{ or }\ x = 5$$`,
        4.5,
      ],
      [
        "Which one is possible?",
        x`For $x = 18$ the breadth would be $24-36 = -12$. A length cannot be negative. So $x = 5$.`,
        5,
      ],
      [
        "Hill or valley?",
        x`$V''(x) = 24x-276$. At $x = 5$:
$$24\times 5-276 = -156$$
Negative: a hill, **maximum**.`,
        5,
      ],
      [
        "How much does it hold?",
        x`$$35\times 14\times 5 = 2450$$
The box holds 2450 cm³. Cut squares of 5 cm.`,
        5,
      ],
    ),
  ],
  "19": [
    bestDetail(
      [
        [
          x`\cos\theta = \frac{\text{length}}{2r},\quad \sin\theta = \frac{\text{breadth}}{2r}`,
          "In the right triangle with the diagonal 2r.",
        ],
        [x`2\sin\theta\cos\theta = \sin 2\theta`, "Sine of the double angle."],
      ],
      [
        ["r", "the radius of the circle. It is fixed"],
        [x`\theta`, "the angle between the diagonal and the length"],
        ["A", "the area of the rectangle"],
      ],
      [
        "Picture the question",
        "Draw a circle. Put a rectangle inside, so that its four corners touch the circle. It can be long and thin, or nearly a square. Which one has the largest area?",
        15,
      ],
      [
        "The diagonal is fixed",
        x`The diagonal goes through the middle of the circle. So it is always $2r$.
$$\text{length} = 2r\cos\theta$$
$$\text{breadth} = 2r\sin\theta$$`,
        25,
      ],
      [
        "Write the area",
        x`$$A = 2r\cos\theta\times 2r\sin\theta$$
$$= 2r^2\times 2\sin\theta\cos\theta$$
$$= 2r^2\sin 2\theta$$`,
        35,
      ],
      [
        "Find the largest value",
        x`$2r^2$ is fixed. A sine is at most 1. It is 1 at $90^\circ$. So
$$2\theta = 90^\circ$$
$$\theta = 45^\circ$$
(The derivative $4r^2\cos 2\theta$ is 0 there, and $-8r^2$ is negative: a maximum.)`,
        45,
      ],
      [
        "Look at the sides",
        x`At $45^\circ$ cosine and sine are equal. So length and breadth are equal. The rectangle is a **square**.`,
        45,
      ],
    ),
    bestDetail(
      [
        ["x^2+y^2 = (2r)^2", "Pythagoras: the two sides and the diagonal."],
        POWER,
      ],
      [
        ["x, y", "the sides of the rectangle"],
        ["r", "the radius of the circle. It is fixed"],
        ["A", "the area"],
      ],
      [
        "The idea",
        "The area has a root in it, and roots are not nice. But if the area is largest, its **square** is largest too. So we work with $A^2$.",
        15,
      ],
      [
        "Use Pythagoras",
        x`$$x^2+y^2 = 4r^2$$
$$y^2 = 4r^2-x^2$$`,
        25,
      ],
      [
        "Write the square of the area",
        x`$$A^2 = x^2y^2 = x^2(4r^2-x^2)$$
$$= 4r^2x^2-x^4$$`,
        30,
      ],
      [
        "Differentiate",
        x`$r$ is a fixed number.
$$\frac{d(A^2)}{dx} = 8r^2x-4x^3$$
$$= 4x(2r^2-x^2)$$`,
        40,
      ],
      [
        "Find the flat place",
        x`$x$ is not 0. So
$$x^2 = 2r^2$$
Then also $y^2 = 4r^2-2r^2 = 2r^2$. Both sides are equal!`,
        45,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $8r^2-12x^2$. With $x^2 = 2r^2$ it is $8r^2-24r^2 = -16r^2$. Negative: a **maximum**. So the best rectangle is the square.`,
        45,
      ],
    ),
  ],
  "20": [
    bestDetail(
      [
        [
          x`S = 2\pi r^2+2\pi rh`,
          "Surface of a closed cylinder: two circles and one curved wall.",
        ],
        [x`V = \pi r^2h`, "Volume of a cylinder."],
        POWER,
      ],
      [
        ["r", "the radius of the base"],
        ["h", "the height"],
        ["S", "the surface. It is fixed"],
        ["V", "the volume that must be largest"],
      ],
      [
        "Picture the question",
        "You have a fixed amount of metal. You make a closed tin from it. A thin high tin or a wide low tin does not hold much. Which shape holds the most?",
        2.6,
      ],
      [
        "Find h from the surface",
        x`$$2\pi rh = S-2\pi r^2$$
$$h = \frac{S-2\pi r^2}{2\pi r}$$`,
        3,
      ],
      [
        "Write the volume with r only",
        x`Put this $h$ into $V = \pi r^2h$. One $r$ and $\pi$ cancel.
$$V = \frac{r(S-2\pi r^2)}{2} = \frac{Sr-2\pi r^3}{2}$$`,
        3.6,
      ],
      [
        "Differentiate",
        x`$S$ is a fixed number.
$$\frac{dV}{dr} = \frac{S-6\pi r^2}{2}$$`,
        4.2,
      ],
      ["Find the flat place", x`$$S = 6\pi r^2$$`, 5],
      [
        "Hill or valley?",
        x`The second derivative is $-6\pi r$. It is negative: a hill, **maximum**.`,
        5,
      ],
      [
        "Find the height",
        x`Put $S = 6\pi r^2$ into the formula for $h$.
$$h = \frac{6\pi r^2-2\pi r^2}{2\pi r} = \frac{4\pi r^2}{2\pi r} = 2r$$
$2r$ is the diameter. So the height is equal to the diameter.`,
        5,
      ],
    ),
  ],
  "21": [
    bestDetail(
      [
        [x`\pi r^2h = 100`, "The volume is fixed."],
        [x`S = 2\pi r^2+2\pi rh`, "Surface of a closed can."],
        POWER,
      ],
      [
        ["r", "the radius in cm"],
        ["h", "the height in cm"],
        ["S", "the surface: the metal that we need"],
      ],
      [
        "Picture the question",
        "All cans hold 100 cm³ of juice. We want to use as little metal as possible.",
        1.6,
      ],
      ["Find h from the volume", x`$$h = \frac{100}{\pi r^2}$$`, 1.8],
      [
        "Write the surface with r only",
        x`$$2\pi r\times\frac{100}{\pi r^2} = \frac{200}{r}$$
$$S = 2\pi r^2+\frac{200}{r}$$`,
        2,
      ],
      [
        "Differentiate",
        x`$2\pi r^2$ becomes $4\pi r$. $\dfrac{200}{r}$ becomes $-\dfrac{200}{r^2}$.
$$\frac{dS}{dr} = 4\pi r-\frac{200}{r^2}$$`,
        2.3,
      ],
      [
        "Find the flat place",
        x`$$4\pi r = \frac{200}{r^2}$$
Multiply by $r^2$ and divide by $4\pi$.
$$r^3 = \frac{200}{4\pi} = \frac{50}{\pi}$$
$$r = \left(\frac{50}{\pi}\right)^{\frac13}$$
This is about 2.52 cm.`,
        2.52,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $4\pi+\dfrac{400}{r^3}$. Both parts are positive: a valley, **minimum**.`,
        2.52,
      ],
      [
        "Find the height",
        x`$$h = \frac{100}{\pi r^2} = \frac{100r}{\pi r^3}$$
$\pi r^3$ is 50.
$$h = \frac{100r}{50} = 2r$$
So the height is about 5.03 cm: as large as the diameter.`,
        2.52,
      ],
    ),
  ],
  "22": [
    bestDetail(
      [
        [
          x`\text{square} = \left(\frac x4\right)^2`,
          "The wire x makes four equal sides.",
        ],
        [
          x`\text{circle} = \pi r^2,\quad 2\pi r = 28-x`,
          "The rest of the wire makes the edge of the circle.",
        ],
        POWER,
      ],
      [
        ["x", "metres of wire for the square"],
        ["28-x", "metres of wire for the circle"],
        ["A", "both areas together"],
      ],
      [
        "Picture the question",
        "Cut a wire of 28 m into two pieces. Bend one piece into a square and the other one into a circle. Where must we cut, so that both areas together are as small as possible?",
        6,
      ],
      [
        "Side and radius",
        x`$$\text{side} = \frac x4$$
$$r = \frac{28-x}{2\pi}$$`,
        8,
      ],
      [
        "Write the area",
        x`$$4\times 4 = 16$$
$$\pi\times\frac{(28-x)^2}{4\pi^2} = \frac{(28-x)^2}{4\pi}$$
$$A = \frac{x^2}{16}+\frac{(28-x)^2}{4\pi}$$`,
        10,
      ],
      [
        "Differentiate",
        x`$$\frac{2x}{16} = \frac x8$$
The second part gets a minus from the inside.
$$A'(x) = \frac x8-\frac{28-x}{2\pi}$$`,
        13,
      ],
      [
        "Find the flat place",
        x`$$\frac x8 = \frac{28-x}{2\pi}$$
Multiply by $8\pi$.
$$\pi x = 4(28-x) = 112-4x$$
$$(\pi+4)x = 112$$
$$x = \frac{112}{\pi+4}$$`,
        15.68,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $\dfrac18+\dfrac{1}{2\pi}$. It is positive: a valley, **minimum**.`,
        15.68,
      ],
      [
        "The other piece",
        x`$$28-\frac{112}{\pi+4} = \frac{28\pi+112-112}{\pi+4}$$
$$= \frac{28\pi}{\pi+4}$$
So take about 15.68 m for the square and 12.32 m for the circle.`,
        15.68,
      ],
    ),
  ],
  "23": [
    bestDetail(
      [
        [x`V = \frac13\pi r^2h`, "Volume of the cone."],
        [x`\frac43\pi R^3`, "Volume of the sphere."],
        ["r^2+(h-R)^2 = R^2", "Pythagoras in the triangle inside the sphere."],
      ],
      [
        ["R", "the radius of the sphere. It is fixed"],
        ["r", "the radius of the cone"],
        ["h", "the height of the cone"],
      ],
      [
        "Picture the question",
        "Put a paper cone into a glass ball. A very high cone is thin. A very low cone is flat. Somewhere between is the largest one.",
        1.05,
      ],
      [
        "Find the triangle",
        x`Look at the picture: the middle of the ball, the middle of the base and the edge of the base make a right triangle. Its sides are $h-R$, $r$ and $R$.
$$r^2 = R^2-(h-R)^2$$`,
        1.15,
      ],
      [
        "Open the square",
        x`$$(h-R)^2 = h^2-2hR+R^2$$
$$r^2 = 2hR-h^2$$`,
        1.2,
      ],
      [
        "Write the volume with h only",
        x`$$V = \frac{\pi}{3}(2hR-h^2)h$$
$$= \frac{\pi}{3}(2Rh^2-h^3)$$`,
        1.25,
      ],
      [
        "Differentiate and find the flat place",
        x`$$\frac{dV}{dh} = \frac{\pi}{3}(4Rh-3h^2)$$
$$h(4R-3h) = 0$$
$h$ is not 0. So $h = \dfrac{4R}{3}$.`,
        1.333,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $\dfrac{\pi}{3}(4R-6h)$. With $h = \dfrac{4R}{3}$ we get $4R-8R = -4R$. Negative: a **maximum**.`,
        1.333,
      ],
      [
        "Find r²",
        x`$$2R\times\frac{4R}{3} = \frac{8R^2}{3} = \frac{24R^2}{9}$$
$$r^2 = \frac{24R^2}{9}-\frac{16R^2}{9} = \frac{8R^2}{9}$$`,
        1.333,
      ],
      [
        "Find the volume",
        x`$$V = \frac{\pi}{3}\times\frac{8R^2}{9}\times\frac{4R}{3} = \frac{32\pi R^3}{81}$$
Now compare it with the sphere.
$$\frac{32}{81} = \frac{8}{27}\times\frac43$$
So the cone is $\dfrac{8}{27}$ of the sphere.`,
        1.333,
      ],
    ),
  ],
  "24": [
    bestDetail(
      [
        [x`V = \frac13\pi r^2h`, "Volume of a cone. It is fixed."],
        [
          x`S = \pi r\,l,\quad l = \sqrt{r^2+h^2}`,
          "Curved surface of a cone and its slant height.",
        ],
        POWER,
      ],
      [
        ["r", "the radius"],
        ["h", "the height (altitude)"],
        ["l", "the slant height"],
        ["S", "the curved surface that must be smallest"],
      ],
      [
        "Picture the question",
        "All tents have the same space inside. We want to use as little cloth as possible. Which shape is best?",
        3.3,
      ],
      [
        "Find h from the volume",
        x`$$3V = \pi r^2h$$
$$h = \frac{3V}{\pi r^2}$$`,
        3.6,
      ],
      [
        "Work with S²",
        x`The surface has a root. Its square has no root, and both are smallest at the same place.
$$S^2 = \pi^2r^2(r^2+h^2)$$
$$= \pi^2r^4+\pi^2r^2h^2$$`,
        4,
      ],
      [
        "Put h in",
        x`$$h^2 = \frac{9V^2}{\pi^2r^4}$$
$$S^2 = \pi^2r^4+\frac{9V^2}{r^2}$$`,
        4.4,
      ],
      [
        "Differentiate",
        x`$r^4$ becomes $4r^3$. $\dfrac{1}{r^2}$ becomes $-\dfrac{2}{r^3}$.
$$\frac{d(S^2)}{dr} = 4\pi^2r^3-\frac{18V^2}{r^3}$$`,
        4.7,
      ],
      [
        "Find the flat place",
        x`$$4\pi^2r^6 = 18V^2$$
$$2\pi^2r^6 = 9V^2$$
But $9V^2 = \pi^2r^4h^2$, from the second step.
$$2\pi^2r^6 = \pi^2r^4h^2$$
$$h^2 = 2r^2$$`,
        5,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $12\pi^2r^2+\dfrac{54V^2}{r^4}$. Both parts are positive: a valley, **minimum**.`,
        5,
      ],
      [
        "Say the result",
        x`$$h = \sqrt2\,r$$
The height is $\sqrt2$ times the radius.`,
        5,
      ],
    ),
  ],
  "25": [
    bestDetail(
      [
        [
          x`r = l\sin\alpha,\quad h = l\cos\alpha`,
          "In the right triangle with the slant height l.",
        ],
        [x`V = \frac13\pi r^2h`, "Volume of a cone."],
        PRODUCT,
      ],
      [
        ["l", "the slant height. It is fixed"],
        [
          x`\alpha`,
          "the semi-vertical angle: between the height and the slant height (say: alpha)",
        ],
        ["r, h", "radius and height of the cone"],
      ],
      [
        "Picture the question",
        "Take a stick of fixed length and turn it around a line. It draws a cone. If the angle is small, the cone is thin. If the angle is large, the cone is flat. Which angle gives the largest cone?",
        20,
      ],
      [
        "Write the volume with α",
        x`$$r^2h = l^2\sin^2\alpha\times l\cos\alpha$$
$$V = \frac{\pi l^3}{3}\sin^2\alpha\cos\alpha$$`,
        30,
      ],
      [
        "Differentiate both factors",
        x`$\sin^2\alpha$ becomes $2\sin\alpha\cos\alpha$. $\cos\alpha$ becomes $-\sin\alpha$.`,
        38,
      ],
      [
        "Use the product rule",
        x`$$\frac{dV}{d\alpha} = \frac{\pi l^3}{3}\left(2\sin\alpha\cos^2\alpha-\sin^3\alpha\right)$$`,
        45,
      ],
      [
        "Find the flat place",
        x`Divide by $\sin\alpha$. It is not 0.
$$2\cos^2\alpha = \sin^2\alpha$$
Divide by $\cos^2\alpha$.
$$\tan^2\alpha = 2$$
$$\tan\alpha = \sqrt2$$`,
        54.7,
      ],
      [
        "Hill or valley?",
        x`The sign comes from $2-\tan^2\alpha$. For a smaller angle it is positive, up. For a larger angle it is negative, down. First up, then down: a **maximum**.`,
        54.7,
      ],
      [
        "Say the result",
        x`$$\alpha = \tan^{-1}\sqrt2$$
This is about $54.7^\circ$.`,
        54.7,
      ],
    ),
  ],
  "26": [
    bestDetail(
      [
        [
          x`S = \pi r^2+\pi rl`,
          "Whole surface of a cone: the base and the curved part.",
        ],
        [
          x`V = \frac13\pi r^2h,\quad h^2 = l^2-r^2`,
          "Volume of a cone, and Pythagoras.",
        ],
        [x`\sin\alpha = \frac rl`, "The semi-vertical angle."],
      ],
      [
        ["S", "the whole surface. It is fixed"],
        ["r", "the radius"],
        ["l", "the slant height"],
        ["h", "the height"],
        [x`\alpha`, "the semi-vertical angle"],
      ],
      [
        "Picture the question",
        "You have a fixed amount of paper for a closed cone. Which cone holds the most?",
        4.4,
      ],
      [
        "Find l from the surface",
        x`$$\pi rl = S-\pi r^2$$
$$l = \frac{S}{\pi r}-r$$`,
        4.8,
      ],
      [
        "Find l² − r²",
        x`$$l^2 = \frac{S^2}{\pi^2r^2}-\frac{2S}{\pi}+r^2$$
$$l^2-r^2 = \frac{S^2}{\pi^2r^2}-\frac{2S}{\pi}$$`,
        5.1,
      ],
      [
        "Work with V²",
        x`The volume has a root. Its square has no root.
$$V^2 = \frac{\pi^2r^4}{9}(l^2-r^2)$$
$$= \frac{S^2r^2-2\pi Sr^4}{9}$$`,
        5.4,
      ],
      [
        "Differentiate and find the flat place",
        x`$$2S^2r-8\pi Sr^3 = 0$$
Divide by $2Sr$.
$$S = 4\pi r^2$$`,
        6,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $\dfrac19(2S^2-24\pi Sr^2)$. With $\pi r^2 = \dfrac S4$ we get $\dfrac19(2S^2-6S^2)$. Negative: a **maximum**.`,
        6,
      ],
      [
        "Find the angle",
        x`$$l = \frac{4\pi r^2}{\pi r}-r = 4r-r = 3r$$
$$\sin\alpha = \frac{r}{3r} = \frac13$$
$$\alpha = \sin^{-1}\left(\frac13\right)$$`,
        6,
      ],
    ),
  ],
  "27": [
    bestDetail(
      [
        [
          "d^2 = (x-0)^2+(y-5)^2",
          "Square of the distance from the point (0, 5).",
        ],
        ["x^2 = 2y", "The point lies on this curve."],
        POWER,
      ],
      [
        ["(x, y)", "a point of the curve"],
        ["d", "its distance from $(0,5)$"],
      ],
      [
        "Picture the question",
        "A point runs along the curve. A rubber band goes from it to $(0,5)$. Where is the band shortest?",
        0.6,
      ],
      [
        "Work with d²",
        x`The distance has a root. Its square has no root, and both are smallest at the same place.
$$d^2 = x^2+(y-5)^2$$`,
        1,
      ],
      [
        "Use the curve",
        x`Write $2y$ in place of $x^2$.
$$d^2 = 2y+y^2-10y+25$$
$$= y^2-8y+25$$`,
        1.5,
      ],
      [
        "Find the flat place",
        x`$$2y-8 = 0$$
$$y = 4$$
The second derivative is 2, positive: a **minimum**.`,
        2.2,
      ],
      [
        "Find x",
        x`$$x^2 = 2\times 4 = 8$$
$$x = \sqrt8 = 2\sqrt2$$
(Or $-2\sqrt2$ on the left side.) The point is $(2\sqrt2,\ 4)$: option (A).`,
        2 * SQRT2,
      ],
    ),
    detail(
      [
        ["x^2 = 2y", "The point must lie on the curve."],
        [x`d = \sqrt{x^2+(y-5)^2}`, "Distance from (0, 5)."],
      ],
      [
        ["(x, y)", "the point of an option"],
        ["d", "its distance from $(0,5)$"],
      ],
      [
        "The idea",
        "There are only four options. So we can simply test each one.",
        1,
      ],
      [
        "Is the point on the curve?",
        x`- (A) $(2\sqrt2,4)$: $x^2$ is 8, $2y$ is 8. Yes.
- (B) $(2\sqrt2,0)$: $x^2$ is 8, $2y$ is 0. **No.**
- (C) $(0,0)$: 0 and 0. Yes.
- (D) $(2,2)$: 4 and 4. Yes.`,
        2,
      ],
      [
        "Measure the distances",
        x`(A):
$$\sqrt{8+(4-5)^2} = \sqrt9 = 3$$
(C):
$$\sqrt{0+(0-5)^2} = \sqrt{25} = 5$$
(D): $\sqrt{4+9}$, about 3.6`,
        2.5,
      ],
      [
        "Compare",
        x`3 is the smallest distance. So the answer is (A).`,
        2 * SQRT2,
      ],
    ),
  ],
  "28": [
    firstDetail(
      -4,
      [QUOTIENT, POWER],
      [],
      [
        "Differentiate top and bottom",
        x`Top: $1-x+x^2$ becomes $2x-1$. Bottom: $1+x+x^2$ becomes $2x+1$.`,
        -3,
      ],
      [
        "Use the quotient rule",
        x`The new top is: bottom times $(2x-1)$, minus top times $(2x+1)$.
$$2x^3+x^2+x-1$$
$$-\ (2x^3-x^2+x+1)$$
$$= 2x^2-2$$`,
        -2,
      ],
      [
        "Find the flat places",
        x`$$2x^2-2 = 0$$
$$x^2 = 1$$
$$x = 1\ \text{ or }\ x = -1$$`,
        0,
      ],
      [
        "Test three numbers",
        x`The bottom is a square, so look at $2x^2-2$ only.
- $x = -2$: $8-2 = 6$, up
- $x = 0$: $0-2 = -2$, down
- $x = 2$: $8-2 = 6$, up
At $x = 1$: down, then up. This is the **minimum**.`,
        2,
      ],
      [
        "Find the value",
        x`$$\frac{1-1+1}{1+1+1} = \frac13$$
Look at the options: this is (D).`,
        1,
      ],
    ),
  ],
  "29": [
    closedDetail(
      0,
      [
        [
          x`\left(u^{\frac13}\right)' = \frac13u^{-\frac23}\cdot u'`,
          "Power one third: bring it down, then the inside.",
        ],
      ],
      [
        "Look at the inside",
        x`$x(x-1)+1 = x^2-x+1$. The function is the cube root of this.`,
        0.1,
      ],
      [
        "Differentiate",
        x`The inside becomes $2x-1$.
$$f'(x) = \frac{2x-1}{3(x^2-x+1)^{\frac23}}$$`,
        0.3,
      ],
      [
        "Find the flat place",
        x`$$2x-1 = 0$$
$$x = \frac12$$
The list is: 0, $\dfrac12$ and 1.`,
        0.5,
      ],
      [
        "Calculate the inside",
        x`$$0-0+1 = 1$$
$$\frac14-\frac12+1 = \frac34$$
$$1-1+1 = 1$$`,
        0.6,
      ],
      [
        "Take the cube root and compare",
        x`The cube root of 1 is 1. The cube root of $\dfrac34$ is about 0.91. So the largest value is 1: option (C).`,
        1,
      ],
    ),
  ],
};
