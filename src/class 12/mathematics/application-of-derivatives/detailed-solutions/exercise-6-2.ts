import {
  POWER,
  PRODUCT,
  QUOTIENT,
  signDetail,
  SLOPE,
  tryNumbers,
} from "../../shared/detail-parts";
import { detail, type Details } from "../../shared/exercises";

const x = String.raw;
const { PI } = Math;
const CHAIN: [string, string] = [
  x`f(g(x))' = f'(g(x))\cdot g'(x)`,
  "Chain rule: outside changed, times inside changed.",
];
const SQUARE: [string, string] = [
  "(\\text{anything})^2 \\ge 0",
  "A square is never negative.",
];
const PLAN =
  "Think of a walk along the curve from left to right. If the ground goes up, the function is **increasing**. If it goes down, it is **decreasing**. The derivative is the slope of the ground. So we only have to find out where it is positive and where it is negative.";

export const details62: Details = {
  "1": [
    signDetail(
      [["(ax+b)' = a", "The slope of a straight line is the number before x."]],
      ["What do we need?", PLAN, -6],
      [
        "Differentiate 3x",
        x`$3x$ grows by 3 when $x$ grows by 1. So its derivative is 3.`,
        -4,
      ],
      [
        "Differentiate 17",
        x`17 is a fixed number. It never changes, so its derivative is 0.
$$f'(x) = 3+0 = 3$$`,
        -2,
      ],
      [
        "Look at the sign",
        x`3 is positive. And there is no $x$ in it. So the slope is 3 at **every** place.`,
        1,
      ],
      [
        "Say the result",
        x`The line goes up everywhere. So $f$ is increasing for all real numbers.`,
        4,
      ],
    ),
    detail(
      [
        [
          x`x_1 < x_2\ \Rightarrow\ f(x_1) < f(x_2)`,
          "Increasing means: the larger number gives the larger value.",
        ],
      ],
      [
        ["x_1", "the smaller number"],
        ["x_2", "the larger number"],
      ],
      [
        "The idea",
        "We do not use a derivative now. We take two numbers and show that the larger one always gets the larger value.",
        -6,
      ],
      [
        "Try it with two numbers",
        x`Take 1 and 2.
$$3\times 1+17 = 20$$
$$3\times 2+17 = 23$$
23 is larger than 20. Good. But we must show it for **all** numbers.`,
        1,
      ],
      ["Take any two numbers", x`$$x_1 < x_2$$`, -3],
      [
        "Multiply by 3",
        x`3 is positive. So the smaller side stays the smaller side.
$$3x_1 < 3x_2$$`,
        -1,
      ],
      [
        "Add 17",
        x`Both sides get the same. So nothing turns around.
$$3x_1+17 < 3x_2+17$$`,
        2,
      ],
      [
        "Read the result",
        x`$$f(x_1) < f(x_2)$$
The larger number has the larger value, always. So $f$ is increasing.`,
        4,
      ],
    ),
  ],
  "2": [
    signDetail(
      [
        [x`\frac{d}{dx}e^{x} = e^{x}`, "The power of e stays the same."],
        ["e^{\\text{anything}} > 0", "A power of e is always positive."],
        CHAIN,
      ],
      ["What do we need?", PLAN, -1.5],
      [
        "Differentiate the outside",
        x`$e^{\square}$ stays $e^{\square}$. So we first write $e^{2x}$ again.`,
        -1,
      ],
      [
        "Differentiate the inside",
        x`The inside is $2x$. Its derivative is 2. Multiply both.
$$f'(x) = 2e^{2x}$$`,
        0,
      ],
      [
        "Look at the sign",
        x`$e$ is about 2.7. Any power of it is positive, even $e^{-5}$. And 2 is positive too.
$$2e^{2x} > 0$$`,
        0.4,
      ],
      [
        "Say the result",
        x`The slope is positive everywhere. So the function is increasing for all real numbers.`,
        0.8,
      ],
    ),
  ],
  "3 (a)": [
    signDetail(
      [[x`\frac{d}{dx}\sin x = \cos x`, "The derivative of sine is cosine."]],
      ["What do we need?", PLAN, 0.2],
      ["Differentiate", x`$$f'(x) = \cos x$$`, 0.4],
      [
        "Where are we?",
        x`$\left(0,\dfrac{\pi}{2}\right)$ means: from $0^\circ$ to $90^\circ$. This is the first quadrant.`,
        0.8,
      ],
      [
        "Sign of cos x",
        x`In the first quadrant the cosine is positive. For example $\cos 60^\circ = \dfrac12$.
$$f'(x) = \cos x > 0$$`,
        1.1,
      ],
      [
        "Say the result",
        x`The slope is positive. So $\sin x$ goes up: it is increasing.`,
        1.45,
      ],
    ),
  ],
  "3 (b)": [
    signDetail(
      [[x`\frac{d}{dx}\sin x = \cos x`, "The derivative of sine is cosine."]],
      ["What do we need?", PLAN, 1.65],
      ["Differentiate", x`$$f'(x) = \cos x$$`, 1.8],
      [
        "Where are we?",
        x`$\left(\dfrac{\pi}{2},\pi\right)$ means: from $90^\circ$ to $180^\circ$. This is the second quadrant.`,
        2.1,
      ],
      [
        "Sign of cos x",
        x`In the second quadrant the cosine is negative. For example $\cos 120^\circ = -\dfrac12$.
$$f'(x) = \cos x < 0$$`,
        2.5,
      ],
      [
        "Say the result",
        x`The slope is negative. So $\sin x$ goes down: it is decreasing.`,
        3,
      ],
    ),
  ],
  "3 (c)": [
    signDetail(
      [[x`\frac{d}{dx}\sin x = \cos x`, "The derivative of sine is cosine."]],
      [
        "What does the question mean?",
        x`“Neither increasing nor decreasing in $(0,\pi)$” means: on this whole piece the curve does not only go up, and does not only go down.`,
        0.3,
      ],
      [
        "First half",
        x`From part (a): between $0$ and $\dfrac{\pi}{2}$ the curve goes **up**.`,
        0.8,
      ],
      [
        "The middle",
        x`At $x = \dfrac{\pi}{2}$ the slope is $\cos 90^\circ = 0$. The curve is flat. It is the top of the hill.`,
        PI / 2,
      ],
      [
        "Second half",
        x`From part (b): between $\dfrac{\pi}{2}$ and $\pi$ the curve goes **down**.`,
        2.4,
      ],
      [
        "Say the result",
        x`First up, then down. So on the whole piece it is neither increasing nor decreasing.`,
        2.8,
      ],
    ),
  ],
  "4": [
    signDetail(
      [POWER],
      ["What do we need?", PLAN, -0.6],
      [
        "Differentiate",
        x`$2x^2$: bring the 2 down, $2\times 2 = 4$, so it becomes $4x$. $-3x$ becomes $-3$.
$$f'(x) = 4x-3$$`,
        -0.3,
      ],
      [
        "Where is the curve flat?",
        x`Flat means: slope 0.
$$4x-3 = 0$$
$$4x = 3$$
$$x = \frac34$$`,
        0.75,
      ],
      [
        "Cut the number line",
        x`At $\dfrac34$ the curve can turn. So we get two parts: left of $\dfrac34$ and right of $\dfrac34$. We test one easy number in each part.`,
        0.75,
      ],
      ...tryNumbers(
        (n) => 4 * n - 3,
        (n) => x`4\times ${n}-3`,
        [
          [x`left of $\frac34$`, 0],
          [x`right of $\frac34$`, 1],
        ],
      ),
      [
        "Say the result",
        x`(a) Increasing in $\left(\dfrac34,\infty\right)$. (b) Decreasing in $\left(-\infty,\dfrac34\right)$.`,
        1.6,
      ],
    ),
    detail(
      [SQUARE, ["(p-q)^2 = p^2-2pq+q^2", "Square of a difference."]],
      [
        ["x", "a place on the ground"],
        ["f(x)", "the height of the curve there"],
      ],
      [
        "The idea",
        "This curve is a parabola that opens upwards, like a bowl. A bowl goes down until its lowest point, and then up. So we only need the **lowest point**.",
        -0.6,
      ],
      ["Take 2 outside", x`$$2x^2-3x = 2\left(x^2-\frac32x\right)$$`, 0],
      [
        "Make a square",
        x`Take half of $\dfrac32$: this is $\dfrac34$.
$$\left(x-\frac34\right)^2 = x^2-\frac32x+\frac{9}{16}$$
We have $\dfrac{9}{16}$ too much, so we take it away again.
$$x^2-\frac32x = \left(x-\frac34\right)^2-\frac{9}{16}$$`,
        0.4,
      ],
      [
        "Put the 2 back",
        x`$$2\times\frac{9}{16} = \frac98$$
$$f(x) = 2\left(x-\frac34\right)^2-\frac98$$`,
        0.6,
      ],
      [
        "Find the lowest point",
        x`A square is never negative. It is smallest when it is 0, at $x = \dfrac34$. There is the bottom of the bowl.`,
        0.75,
      ],
      [
        "Say the result",
        x`Left of $\dfrac34$ the bowl goes down: decreasing. Right of $\dfrac34$ it goes up: increasing.`,
        1.6,
      ],
    ),
  ],
  "5": [
    signDetail(
      [POWER],
      ["What do we need?", PLAN, -4],
      [
        "Differentiate each part",
        x`$2x^3$ becomes $6x^2$. $-3x^2$ becomes $-6x$. $-36x$ becomes $-36$. 7 becomes 0.
$$f'(x) = 6x^2-6x-36$$`,
        -3.5,
      ],
      [
        "Take 6 outside",
        x`All three numbers can be divided by 6.
$$f'(x) = 6(x^2-x-6)$$`,
        -3,
      ],
      [
        "Make two brackets",
        x`Find two numbers. Multiplied they give $-6$, added they give $-1$. They are $-3$ and $2$.
$$(-3)\times 2 = -6$$
$$-3+2 = -1$$
$$f'(x) = 6(x-3)(x+2)$$`,
        -2.5,
      ],
      [
        "Where is the curve flat?",
        x`A product is 0 if one bracket is 0.
$$x = 3\ \text{ or }\ x = -2$$
These two places cut the number line into three parts.`,
        -2,
      ],
      ...tryNumbers(
        (n) => 6 * n * n - 6 * n - 36,
        (n) => x`6\times ${n}^2-6\times ${n}-36`,
        [
          ["left of −2", -3],
          ["between −2 and 3", 0],
          ["right of 3", 4],
        ],
      ),
      [
        "Say the result",
        x`Increasing in $(-\infty,-2)$ and in $(3,\infty)$. Decreasing in $(-2,3)$.`,
        5,
      ],
    ),
  ],
  "6 (a)": [
    signDetail(
      [POWER],
      ["What do we need?", PLAN, -4],
      [
        "Differentiate",
        x`$x^2$ becomes $2x$. $2x$ becomes 2. $-5$ becomes 0.
$$f'(x) = 2x+2$$`,
        -3,
      ],
      [
        "Where is the curve flat?",
        x`$$2x+2 = 0$$
$$2x = -2$$
$$x = -1$$`,
        -1,
      ],
      ...tryNumbers(
        (n) => 2 * n + 2,
        (n) => x`2\times ${n}+2`,
        [
          ["left of −1", -3],
          ["right of −1", 1],
        ],
      ),
      [
        "Say the result",
        x`Strictly decreasing for $x < -1$. Strictly increasing for $x > -1$.`,
        2,
      ],
    ),
  ],
  "6 (b)": [
    signDetail(
      [POWER],
      ["What do we need?", PLAN, -4],
      [
        "Differentiate",
        x`10 becomes 0. $-6x$ becomes $-6$. $-2x^2$ becomes $-4x$.
$$f'(x) = -6-4x$$`,
        -3,
      ],
      [
        "Where is the curve flat?",
        x`$$-6-4x = 0$$
$$4x = -6$$
$$x = \frac{-6}{4} = -\frac32$$`,
        -1.5,
      ],
      ...tryNumbers(
        (n) => -6 - 4 * n,
        (n) => x`-6-4\times ${n}`,
        [
          [x`left of $-\frac32$`, -2],
          [x`right of $-\frac32$`, 0],
        ],
      ),
      [
        "Say the result",
        x`Strictly increasing for $x < -\dfrac32$. Strictly decreasing for $x > -\dfrac32$.`,
        1,
      ],
    ),
  ],
  "6 (c)": [
    signDetail(
      [POWER],
      ["What do we need?", PLAN, -3],
      [
        "Differentiate",
        x`$-2x^3$ becomes $-6x^2$. $-9x^2$ becomes $-18x$. $-12x$ becomes $-12$. 1 becomes 0.
$$f'(x) = -6x^2-18x-12$$`,
        -2.7,
      ],
      ["Take −6 outside", x`$$f'(x) = -6(x^2+3x+2)$$`, -2.5],
      [
        "Make two brackets",
        x`Two numbers with the product 2 and the sum 3: they are 1 and 2.
$$f'(x) = -6(x+1)(x+2)$$
So the curve is flat at $x = -1$ and at $x = -2$.`,
        -2,
      ],
      ...tryNumbers(
        (n) => -6 * n * n - 18 * n - 12,
        (n) => x`-6\times ${n}^2-18\times ${n}-12`,
        [
          ["left of −2", -3],
          ["between −2 and −1", -1.5],
          ["right of −1", 0],
        ],
      ),
      [
        "Say the result",
        x`Strictly increasing for $-2 < x < -1$. Strictly decreasing for $x < -2$ and for $x > -1$.`,
        -1.5,
      ],
    ),
  ],
  "6 (d)": [
    signDetail(
      [POWER],
      ["What do we need?", PLAN, -9],
      [
        "Differentiate",
        x`6 becomes 0. $-9x$ becomes $-9$. $-x^2$ becomes $-2x$.
$$f'(x) = -9-2x$$`,
        -8,
      ],
      [
        "Where is the curve flat?",
        x`$$-9-2x = 0$$
$$2x = -9$$
$$x = -\frac92$$`,
        -4.5,
      ],
      ...tryNumbers(
        (n) => -9 - 2 * n,
        (n) => x`-9-2\times ${n}`,
        [
          [x`left of $-\frac92$`, -5],
          [x`right of $-\frac92$`, 0],
        ],
      ),
      [
        "Say the result",
        x`Strictly increasing for $x < -\dfrac92$. Strictly decreasing for $x > -\dfrac92$.`,
        1,
      ],
    ),
  ],
  "6 (e)": [
    signDetail(
      [PRODUCT, CHAIN, SQUARE],
      ["What do we need?", PLAN, -1.8],
      [
        "Two factors",
        x`$(x+1)^3$ and $(x-3)^3$ are multiplied. So we need the product rule. First differentiate each one: 3 down, power 2.
$$(x+1)^3\ \to\ 3(x+1)^2$$
$$(x-3)^3\ \to\ 3(x-3)^2$$`,
        -1.5,
      ],
      [
        "Use the product rule",
        x`$$f'(x) = 3(x+1)^2(x-3)^3$$
$$+\ 3(x+1)^3(x-3)^2$$`,
        -0.5,
      ],
      [
        "Take out what both parts have",
        x`Both parts contain $3(x+1)^2(x-3)^2$. The first part has one $(x-3)$ left, the second one has $(x+1)$ left.
$$(x-3)+(x+1) = 2x-2 = 2(x-1)$$
$$f'(x) = 6(x+1)^2(x-3)^2(x-1)$$`,
        0,
      ],
      [
        "Where is the curve flat?",
        x`$$x = -1,\quad x = 3,\quad x = 1$$
But two factors are squares. They are never negative. So only $(x-1)$ decides the sign.`,
        1,
      ],
      ...tryNumbers(
        (n) => 6 * (n + 1) ** 2 * (n - 3) ** 2 * (n - 1),
        (n) => x`6(${n}+1)^2(${n}-3)^2(${n}-1)`,
        [
          ["left of −1", -2],
          ["between −1 and 1", 0],
          ["between 1 and 3", 2],
          ["right of 3", 4],
        ],
      ),
      [
        "Say the result",
        x`Strictly decreasing in $(-\infty,-1)$ and $(-1,1)$. Strictly increasing in $(1,3)$ and $(3,\infty)$.`,
        2.5,
      ],
    ),
  ],
  "7": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\log x = \frac1x`,
          "The derivative of log is one over x.",
        ],
        QUOTIENT,
        SQUARE,
      ],
      [
        "What do we need?",
        x`We must show that the slope is never negative for $x > -1$. Then the curve never goes down.`,
        -0.7,
      ],
      [
        "Differentiate the first part",
        x`$$\frac{d}{dx}\log(1+x) = \frac{1}{1+x}$$`,
        -0.4,
      ],
      [
        "Differentiate the fraction",
        x`Top: $2x$, changed: 2. Bottom: $2+x$, changed: 1.
$$\frac{(2+x)\cdot 2-2x\cdot 1}{(2+x)^2}$$
$$2(2+x)-2x = 4+2x-2x = 4$$
$$\frac{d}{dx}\left(\frac{2x}{2+x}\right) = \frac{4}{(2+x)^2}$$`,
        0.4,
      ],
      [
        "Put both together",
        x`$$\frac{dy}{dx} = \frac{1}{1+x}-\frac{4}{(2+x)^2}$$`,
        1,
      ],
      [
        "Make one fraction",
        x`The common bottom is $(1+x)(2+x)^2$. The top is then
$$(2+x)^2-4(1+x)$$
$$= 4+4x+x^2-4-4x = x^2$$
Everything goes away, only $x^2$ is left!
$$\frac{dy}{dx} = \frac{x^2}{(1+x)(2+x)^2}$$`,
        2,
      ],
      [
        "Look at the sign of each factor",
        x`- $x^2$ is a square: never negative.
- $(2+x)^2$ is a square: positive.
- $1+x$ is positive, because $x > -1$.
So the slope is never negative.`,
        3.5,
      ],
      [
        "One flat place",
        x`Only at $x = 0$ the slope is 0. The curve is flat there for one moment and then goes on upwards. So $y$ is increasing everywhere.`,
        0,
      ],
    ),
  ],
  "8": [
    signDetail(
      [CHAIN, POWER],
      ["What do we need?", PLAN, -0.6],
      [
        "Differentiate the outside",
        x`Write $y = (x^2-2x)^2$. The outside is a square: 2 down.
$$2(x^2-2x)$$`,
        -0.3,
      ],
      [
        "Times the inside changed",
        x`$x^2-2x$ becomes $2x-2$.
$$\frac{dy}{dx} = 2(x^2-2x)(2x-2)$$`,
        0.2,
      ],
      [
        "Make simple factors",
        x`$x^2-2x = x(x-2)$ and $2x-2 = 2(x-1)$.
$$\frac{dy}{dx} = 4x(x-1)(x-2)$$
The curve is flat at $x = 0$, $x = 1$ and $x = 2$.`,
        1,
      ],
      ...tryNumbers(
        (n) => 4 * n * (n - 1) * (n - 2),
        (n) => x`4\times ${n}(${n}-1)(${n}-2)`,
        [
          ["left of 0", -0.5],
          ["between 0 and 1", 0.5],
          ["between 1 and 2", 1.5],
          ["right of 2", 2.5],
        ],
      ),
      [
        "Say the result",
        x`$y$ is increasing for $0 < x < 1$ and for $x > 2$.`,
        2.6,
      ],
    ),
  ],
  "9": [
    signDetail(
      [
        QUOTIENT,
        [
          x`\sin^2\theta+\cos^2\theta = 1`,
          "This is always true. It makes long expressions short.",
        ],
      ],
      [
        "What do we need?",
        x`We must show that $\dfrac{dy}{d\theta}$ is positive for the angles between $0^\circ$ and $90^\circ$. ($\theta$ is an angle, say: theta.)`,
        0.1,
      ],
      [
        "Differentiate top and bottom",
        x`Top: $4\sin\theta$ becomes $4\cos\theta$. Bottom: $2+\cos\theta$ becomes $-\sin\theta$. The last part $-\theta$ becomes $-1$.`,
        0.3,
      ],
      [
        "Use the quotient rule",
        x`The top of the new fraction is
$$(2+\cos\theta)\,4\cos\theta+4\sin^2\theta$$
$$= 8\cos\theta+4\cos^2\theta+4\sin^2\theta$$`,
        0.5,
      ],
      [
        "Use sin² + cos² = 1",
        x`$4\cos^2\theta+4\sin^2\theta = 4$. So
$$\frac{dy}{d\theta} = \frac{8\cos\theta+4}{(2+\cos\theta)^2}-1$$`,
        0.7,
      ],
      [
        "Bring −1 into the fraction",
        x`$$(2+\cos\theta)^2 = 4+4\cos\theta+\cos^2\theta$$
Take this away from the top.
$$8\cos\theta+4-4-4\cos\theta-\cos^2\theta$$
$$= 4\cos\theta-\cos^2\theta$$
$$= \cos\theta\,(4-\cos\theta)$$`,
        0.9,
      ],
      [
        "Look at the sign",
        x`$$\frac{dy}{d\theta} = \frac{\cos\theta\,(4-\cos\theta)}{(2+\cos\theta)^2}$$
- $\cos\theta$ is positive between $0^\circ$ and $90^\circ$.
- $\cos\theta$ is at most 1, so $4-\cos\theta$ is at least 3.
- The bottom is a square.
All parts are positive.`,
        1.2,
      ],
      [
        "Say the result",
        x`The slope is positive inside, and only at the end $\dfrac{\pi}{2}$ it is 0. So $y$ is increasing in $\left[0,\dfrac{\pi}{2}\right]$.`,
        PI / 2,
      ],
    ),
  ],
  "10": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\log x = \frac1x`,
          "The derivative of log is one over x.",
        ],
      ],
      [
        "What do we need?",
        x`$(0,\infty)$ means: all positive numbers. The logarithm has values only there. We must show that its slope is positive.`,
        0.4,
      ],
      ["Differentiate", x`$$f'(x) = \frac1x$$`, 1],
      [
        "Try some numbers",
        x`At $x = 2$ the slope is $\dfrac12$. At $x = 8$ it is $\dfrac18$. It gets smaller, but it is still positive.`,
        2,
      ],
      [
        "Why is it always positive?",
        x`1 is positive and $x$ is positive. Plus divided by plus gives plus.
$$\frac1x > 0$$`,
        5,
      ],
      [
        "Say the result",
        x`The slope is always positive. So the logarithm is increasing on $(0,\infty)$.`,
        8,
      ],
    ),
  ],
  "11": [
    signDetail(
      [POWER],
      [
        "What does the question mean?",
        x`We look at the piece from $-1$ to $1$. We must show: on this piece the curve goes down **and** up. Then it is neither only increasing nor only decreasing.`,
        -0.8,
      ],
      [
        "Differentiate",
        x`$x^2$ becomes $2x$. $-x$ becomes $-1$. 1 becomes 0.
$$f'(x) = 2x-1$$`,
        -0.5,
      ],
      [
        "Where is the curve flat?",
        x`$$2x-1 = 0$$
$$2x = 1$$
$$x = \frac12$$
This place is **inside** our piece.`,
        0.5,
      ],
      ...tryNumbers(
        (n) => 2 * n - 1,
        (n) => x`2\times ${n}-1`,
        [
          [x`from $-1$ to $\frac12$`, 0],
          [x`from $\frac12$ to $1$`, 0.8],
        ],
      ),
      [
        "Say the result",
        x`First down, then up. So $f$ is neither strictly increasing nor decreasing on $(-1,1)$.`,
        0.95,
      ],
    ),
  ],
  "12 (A)": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\cos x = -\sin x`,
          "The derivative of cosine is minus sine.",
        ],
      ],
      [
        "What do we need?",
        x`We test each function between $0^\circ$ and $90^\circ$. Decreasing means: the slope is negative everywhere there.`,
        0.2,
      ],
      ["Differentiate", x`$$f'(x) = -\sin x$$`, 0.5],
      [
        "Sign of sin x",
        x`Between $0^\circ$ and $90^\circ$ the sine is positive. With the minus in front it becomes negative.
$$-\sin x < 0$$`,
        1,
      ],
      [
        "Say the result",
        x`The slope is negative. So $\cos x$ is decreasing. (A) is a correct option.`,
        1.4,
      ],
    ),
  ],
  "12 (B)": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\cos 2x = -2\sin 2x`,
          "Cosine becomes minus sine. The inside 2x gives a 2 in front.",
        ],
      ],
      [
        "What do we need?",
        x`Is the slope of $\cos 2x$ negative everywhere between $0^\circ$ and $90^\circ$?`,
        0.2,
      ],
      ["Differentiate", x`$$f'(x) = -2\sin 2x$$`, 0.4],
      [
        "How large is 2x?",
        x`$x$ goes from $0^\circ$ to $90^\circ$. So $2x$ is double: it goes from $0^\circ$ to $180^\circ$.`,
        0.8,
      ],
      [
        "Sign of sin 2x",
        x`Between $0^\circ$ and $180^\circ$ the sine is positive. With the minus it becomes negative.
$$-2\sin 2x < 0$$`,
        1.2,
      ],
      [
        "Say the result",
        x`$\cos 2x$ is decreasing. (B) is a correct option too.`,
        1.4,
      ],
    ),
  ],
  "12 (C)": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\cos 3x = -3\sin 3x`,
          "Cosine becomes minus sine. The inside 3x gives a 3 in front.",
        ],
      ],
      [
        "What do we need?",
        x`Is the slope of $\cos 3x$ negative everywhere between $0^\circ$ and $90^\circ$?`,
        0.2,
      ],
      ["Differentiate", x`$$f'(x) = -3\sin 3x$$`, 0.3],
      [
        "How large is 3x?",
        x`$3x$ goes from $0^\circ$ to $270^\circ$. That is more than $180^\circ$. So we must look at two parts.`,
        0.5,
      ],
      [
        "Until 3x = 180°",
        x`This is $x$ up to $60^\circ$. The sine is positive, so the slope is negative: the curve goes down.`,
        0.7,
      ],
      [
        "After 3x = 180°",
        x`From $60^\circ$ to $90^\circ$ the sine of $3x$ is negative. Minus times minus is plus: the curve goes **up**.`,
        1.3,
      ],
      [
        "Say the result",
        x`It goes down and then up. So $\cos 3x$ is **not** decreasing on the whole piece. (C) is wrong.`,
        1.4,
      ],
    ),
  ],
  "12 (D)": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\tan x = \sec^2x`,
          "The derivative of tangent is secant squared.",
        ],
        SQUARE,
      ],
      [
        "What do we need?",
        x`Is the slope of $\tan x$ negative between $0^\circ$ and $90^\circ$?`,
        0.2,
      ],
      ["Differentiate", x`$$f'(x) = \sec^2x$$`, 0.5],
      [
        "Look at the sign",
        x`This is a square, and it is not 0. So it is positive.`,
        1,
      ],
      [
        "Say the result",
        x`The curve goes up. $\tan x$ is increasing, so (D) is wrong. The correct options are (A) and (B).`,
        1.3,
      ],
    ),
  ],
  "13": [
    signDetail(
      [
        POWER,
        [x`\frac{d}{dx}\sin x = \cos x`, "The derivative of sine is cosine."],
      ],
      [
        "What do we need?",
        x`Three pieces are given. On which piece is the slope negative? We test one after the other.`,
        0.3,
      ],
      [
        "Differentiate",
        x`$x^{100}$: 100 down, power 99. $\sin x$ becomes $\cos x$. $-1$ becomes 0.
$$f'(x) = 100x^{99}+\cos x$$`,
        0.5,
      ],
      [
        "Option (A): from 0 to 1",
        x`$x$ is positive, so $100x^{99}$ is positive. 1 radian is about $57^\circ$, so $\cos x$ is positive too. Plus and plus is plus: the curve goes up.`,
        0.8,
      ],
      [
        "Option (B): from π/2 to π",
        x`Here $\cos x$ is negative, but it is never less than $-1$. And $x$ is more than 1, so $100x^{99}$ is more than 100.
$$100-1 = 99$$
The slope is more than 99: the curve goes up very steeply.`,
        1.8,
      ],
      [
        "Option (C): from 0 to π/2",
        x`Both parts are positive again. The curve goes up.`,
        1,
      ],
      [
        "Say the result",
        x`On none of the three pieces the function is decreasing. So the answer is (D).`,
        2.5,
      ],
    ),
  ],
  "14": [
    detail(
      [
        POWER,
        [
          "f'(x) > 0\\ \\text{ on }\\ [1,2]",
          "The curve must go up on the whole piece from 1 to 2.",
        ],
      ],
      [
        ["a", "the unknown number that we want"],
        ["x", "a place between 1 and 2"],
        SLOPE,
      ],
      [
        "Picture the question",
        "The number $a$ pushes the parabola to the left or to the right. We want the green part from 1 to 2 to go **only up**. Which $a$ are allowed?",
        -5,
      ],
      [
        "Differentiate",
        x`$x^2$ becomes $2x$. $ax$ becomes $a$, because $a$ is a fixed number. 1 becomes 0.
$$f'(x) = 2x+a$$`,
        -4,
      ],
      [
        "The slope must be positive",
        x`$$2x+a > 0$$
$$a > -2x$$
This must be true for **every** $x$ from 1 to 2.`,
        -3,
      ],
      [
        "Which x is the hardest?",
        x`At $x = 1$: $a$ must be more than $-2$. At $x = 2$: $a$ must be more than $-4$.
More than $-2$ is the harder rule. If it is true, the other one is true too.`,
        -2,
      ],
      [
        "Say the result",
        x`$$a > -2$$
At $a = -2$ exactly, only the first point is flat. This also works.`,
        -1,
      ],
      [
        "Check with a number",
        x`Take $a = 0$. The slope is $2x$. At 1 it is 2, at 2 it is 4. Both are positive. Right!`,
        0,
      ],
    ),
  ],
  "15": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\left(\frac1x\right) = -\frac{1}{x^2}`,
          "One over x becomes minus one over x squared.",
        ],
        SQUARE,
      ],
      [
        "What does disjoint mean?",
        x`Disjoint means: nothing in common. Our interval $\mathbf{I}$ has no number from $-1$ to $1$. So each $x$ in it is **less than $-1$** or **more than 1**.`,
        -3,
      ],
      [
        "Differentiate",
        x`$x$ becomes 1. $\dfrac1x$ becomes $-\dfrac{1}{x^2}$.
$$f'(x) = 1-\frac{1}{x^2}$$`,
        2,
      ],
      ["Make one fraction", x`$$f'(x) = \frac{x^2-1}{x^2}$$`, 2.5],
      [
        "Try two numbers",
        x`At $x = 2$: $\dfrac{4-1}{4} = \dfrac34$, positive. At $x = -3$: $\dfrac{9-1}{9} = \dfrac89$, positive.`,
        2,
      ],
      [
        "Why is it always positive?",
        x`If $x$ is less than $-1$ or more than 1, then $x^2$ is more than 1. So $x^2-1$ is positive. The bottom is a square, also positive.`,
        3,
      ],
      [
        "Say the result",
        x`The slope is positive on $\mathbf{I}$. So $f$ is increasing on $\mathbf{I}$.`,
        3.5,
      ],
    ),
  ],
  "16": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\log u = \frac1u\cdot\frac{du}{dx}`,
          "One over the inside, times the derivative of the inside.",
        ],
        [x`\frac{\cos x}{\sin x} = \cot x`, "Cosine divided by sine."],
      ],
      ["What do we need?", PLAN, 0.3],
      [
        "Differentiate",
        x`The inside is $\sin x$. Its derivative is $\cos x$.
$$f'(x) = \frac{1}{\sin x}\cdot\cos x = \cot x$$`,
        0.5,
      ],
      [
        "From 0° to 90°",
        x`Sine is positive and cosine is positive. Plus divided by plus is plus. So the curve goes **up**.`,
        0.9,
      ],
      [
        "From 90° to 180°",
        x`Sine is positive, but cosine is negative. Minus divided by plus is minus. So the curve goes **down**.`,
        2.3,
      ],
      [
        "Say the result",
        x`Increasing on $\left(0,\dfrac{\pi}{2}\right)$, decreasing on $\left(\dfrac{\pi}{2},\pi\right)$.`,
        PI / 2,
      ],
    ),
  ],
  "17": [
    signDetail(
      [
        [
          x`\frac{d}{dx}\log|u| = \frac1u\cdot\frac{du}{dx}`,
          "One over the inside, times the derivative of the inside.",
        ],
        [x`\frac{\sin x}{\cos x} = \tan x`, "Sine divided by cosine."],
      ],
      ["What do we need?", PLAN, 0.3],
      [
        "Differentiate",
        x`The inside is $\cos x$. Its derivative is $-\sin x$.
$$f'(x) = \frac{-\sin x}{\cos x} = -\tan x$$`,
        0.6,
      ],
      [
        "From 0° to 90°",
        x`The tangent is positive. With the minus the slope is negative. So the curve goes **down**.`,
        1,
      ],
      [
        "From 270° to 360°",
        x`This is the fourth quadrant. The tangent is negative there. Minus times minus is plus. So the curve goes **up**.`,
        5.5,
      ],
      [
        "Say the result",
        x`Decreasing on $\left(0,\dfrac{\pi}{2}\right)$, increasing on $\left(\dfrac{3\pi}{2},2\pi\right)$.`,
        5.8,
      ],
    ),
  ],
  "18": [
    signDetail(
      [POWER, ["(p-q)^2 = p^2-2pq+q^2", "Square of a difference."], SQUARE],
      [
        "What do we need?",
        x`We must show that the slope is never negative, for any real number.`,
        -2,
      ],
      [
        "Differentiate",
        x`$x^3$ becomes $3x^2$. $-3x^2$ becomes $-6x$. $3x$ becomes 3. $-100$ becomes 0.
$$f'(x) = 3x^2-6x+3$$`,
        -1,
      ],
      ["Take 3 outside", x`$$f'(x) = 3(x^2-2x+1)$$`, 0],
      [
        "See the square",
        x`$x^2-2x+1$ is exactly $(x-1)^2$.
$$f'(x) = 3(x-1)^2$$`,
        0.5,
      ],
      [
        "Look at the sign",
        x`A square is never negative, and 3 is positive. So the slope is never negative. Only at $x = 1$ it is 0.`,
        1,
      ],
      [
        "Say the result",
        x`The curve never goes down. At $x = 1$ it is flat for one moment, then it goes on upwards. So $f$ is increasing in $\mathbf{R}$.`,
        4,
      ],
    ),
  ],
  "19": [
    signDetail(
      [
        PRODUCT,
        [
          x`\frac{d}{dx}e^{-x} = -e^{-x}`,
          "The power of e stays, and the inside gives a minus.",
        ],
      ],
      ["What do we need?", PLAN, -0.8],
      [
        "Differentiate both factors",
        x`$x^2$ becomes $2x$. $e^{-x}$ becomes $-e^{-x}$.`,
        -0.5,
      ],
      [
        "Use the product rule",
        x`$$\frac{dy}{dx} = 2x\,e^{-x}-x^2e^{-x}$$`,
        0.3,
      ],
      [
        "Take out what both parts have",
        x`Both have $x$ and $e^{-x}$.
$$\frac{dy}{dx} = x\,e^{-x}(2-x)$$`,
        0.8,
      ],
      [
        "Where is the curve flat?",
        x`$e^{-x}$ is never 0. So only
$$x = 0\ \text{ or }\ x = 2$$`,
        2,
      ],
      [
        "Test the three parts",
        x`$e^{-x}$ is always positive. So look at $x(2-x)$ only.
- $x = -1$: $(-1)\times 3$ is negative: down
- $x = 1$: $1\times 1$ is positive: **up**
- $x = 3$: $3\times(-1)$ is negative: down`,
        1,
      ],
      [
        "Say the result",
        x`The function is increasing between 0 and 2. This is option (D).`,
        1.5,
      ],
    ),
  ],
};
