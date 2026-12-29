import {
  bestDetail,
  CHAIN,
  closedDetail,
  firstDetail,
  POWER,
  PRODUCT,
  QUOTIENT,
  rangeDetail,
  secondDetail,
  signDetail,
  SQUARE,
} from "../../shared/detail-parts";
import { detail, type Details } from "../../shared/exercises";

const x = String.raw;
const { PI, E } = Math;
const LOG: [string, string] = [
  x`(\log x)' = \frac1x,\quad \log e = 1`,
  "Derivative of the logarithm, and its value at e.",
];
const TRIG: [string, string] = [
  x`(\sin x)' = \cos x,\quad (\cos x)' = -\sin x`,
  "Derivatives of sine and cosine.",
];

export const detailsMisc6: Details = {
  "1": [
    secondDetail(
      1,
      [QUOTIENT, LOG],
      [],
      [
        "Differentiate top and bottom",
        x`Top: $\log x$ becomes $\dfrac1x$. Bottom: $x$ becomes 1.`,
        1.4,
      ],
      [
        "Use the quotient rule",
        x`$x\times\dfrac1x = 1$. So
$$f'(x) = \frac{1-\log x}{x^2}$$`,
        2,
      ],
      [
        "Find the flat place",
        x`$$1-\log x = 0$$
$$\log x = 1$$
$$x = e$$
$e$ is a special number, about 2.72.`,
        E,
      ],
      [
        "Differentiate again",
        x`$1-\log x$ becomes $-\dfrac1x$. $x^2$ becomes $2x$. The new top is
$$-x-2x(1-\log x)$$
$$= -3x+2x\log x$$
Divide by $x$. The new bottom is $x^3$.
$$f''(x) = \frac{2\log x-3}{x^3}$$`,
        3.5,
      ],
      [
        "Hill or valley?",
        x`At $x = e$ we have $\log e = 1$.
$$2\times 1-3 = -1$$
The bottom $e^3$ is positive. So $f''(e)$ is negative: a hill, **maximum**.`,
        E,
      ],
    ),
    firstDetail(
      1,
      [QUOTIENT, LOG],
      [],
      [
        "Differentiate and find the flat place",
        x`$$f'(x) = \frac{1-\log x}{x^2}$$
The top is 0 if $\log x = 1$, that is at $x = e$.`,
        E,
      ],
      [
        "A little before e",
        x`Take $x = 1$. Then $\log 1 = 0$, and $1-0 = 1$. Positive: the curve goes up.`,
        1,
      ],
      [
        "A little after e",
        x`Take $x = 8$. Then $\log 8$ is about 2.08, and $1-2.08$ is negative. The curve goes down. First up, then down: a **maximum** at $x = e$.`,
        8,
      ],
    ),
  ],
  "2": [
    detail(
      [
        [
          x`A = \frac12\,b\,h`,
          "Area of a triangle: half of base times height.",
        ],
        [
          x`h = \sqrt{s^2-\frac{b^2}{4}}`,
          "Pythagoras: the height cuts the base into two halves.",
        ],
        CHAIN,
      ],
      [
        ["b", "the base. It never changes"],
        ["s", "the length of each equal side"],
        ["h", "the height"],
        ["A", "the area"],
      ],
      [
        "Picture the question",
        x`A triangle stands on a fixed base. Its two equal sides get shorter, 3 cm in each second. So the top comes down and the area gets smaller.
$$\frac{ds}{dt} = -3$$`,
        14,
      ],
      [
        "Find the height",
        x`The height cuts the triangle into two right triangles. Each has the short side $\dfrac b2$ and the long side $s$.
$$h^2 = s^2-\left(\frac b2\right)^2$$
$$h = \sqrt{s^2-\frac{b^2}{4}}$$`,
        13,
      ],
      ["Write the area", x`$$A = \frac b2\sqrt{s^2-\frac{b^2}{4}}$$`, 12],
      [
        "Differentiate the root",
        x`One over two times the root, times the inside changed. $s^2$ becomes $2s$, and $\dfrac{b^2}{4}$ is fixed.
$$\frac{2s}{2\sqrt{\ \ }} = \frac{s}{\sqrt{\ \ }}$$
$$\frac{dA}{dt} = \frac{b\,s}{2h}\cdot\frac{ds}{dt}$$`,
        11,
      ],
      [
        "The special moment: s = b",
        x`Now all three sides are equal.
$$h = \sqrt{b^2-\frac{b^2}{4}} = \sqrt{\frac{3b^2}{4}} = \frac{\sqrt3}{2}\,b$$`,
        10,
      ],
      [
        "Put everything in",
        x`$2h = \sqrt3\,b$. So
$$\frac{dA}{dt} = \frac{b\times b}{\sqrt3\,b}\times(-3) = -\frac{3b}{\sqrt3}$$
$\dfrac{3}{\sqrt3} = \sqrt3$. So the rate is $-\sqrt3\,b$.`,
        10,
      ],
      [
        "Say the result",
        x`Minus means: the area gets smaller. It decreases by $\sqrt3\,b$ cm² in each second.`,
        10,
      ],
    ),
  ],
  "3": [
    signDetail(
      [QUOTIENT, TRIG, [x`\sin^2x+\cos^2x = 1`, "This is always true."]],
      [
        "Make it short first",
        x`In the top, $-2x-x\cos x$ is the same as $-x(2+\cos x)$. This is $-x$ times the bottom! So the bottom cancels there.
$$f(x) = \frac{4\sin x}{2+\cos x}-x$$`,
        0.5,
      ],
      [
        "Differentiate the fraction",
        x`Top: $4\sin x$ becomes $4\cos x$. Bottom: $2+\cos x$ becomes $-\sin x$. The new top is
$$4\cos x(2+\cos x)+4\sin^2x$$
$$= 8\cos x+4\cos^2x+4\sin^2x$$
$$= 8\cos x+4$$`,
        1,
      ],
      [
        "Do not forget −x",
        x`$-x$ becomes $-1$.
$$f'(x) = \frac{8\cos x+4}{(2+\cos x)^2}-1$$`,
        1.3,
      ],
      [
        "Make one fraction",
        x`$(2+\cos x)^2 = 4+4\cos x+\cos^2x$. Take it away from the top.
$$4\cos x-\cos^2x = \cos x(4-\cos x)$$
$$f'(x) = \frac{\cos x\,(4-\cos x)}{(2+\cos x)^2}$$`,
        PI / 2,
      ],
      [
        "Which part decides the sign?",
        x`The bottom is a square: positive. $4-\cos x$ is at least 3: positive. So **only $\cos x$** decides.`,
        2.5,
      ],
      [
        "Look at one full turn",
        x`- From $0^\circ$ to $90^\circ$ the cosine is positive: up
- From $90^\circ$ to $270^\circ$ it is negative: down
- From $270^\circ$ to $360^\circ$ it is positive: up`,
        (3 * PI) / 2,
      ],
      [
        "Say the result",
        x`Increasing for $0 < x < \dfrac{\pi}{2}$ and $\dfrac{3\pi}{2} < x < 2\pi$. Decreasing for $\dfrac{\pi}{2} < x < \dfrac{3\pi}{2}$.`,
        5.5,
      ],
    ),
  ],
  "4": [
    signDetail(
      [
        POWER,
        [x`\frac{1}{x^3} = x^{-3}`, "One over x³ is x with the power −3."],
      ],
      [
        "What do we need?",
        "The slope tells us where the curve goes up and where it goes down. At $x = 0$ the function has no value, so we never use 0.",
        -2,
      ],
      [
        "Differentiate",
        x`$x^3$ becomes $3x^2$. $x^{-3}$: bring $-3$ down, the power becomes $-4$.
$$f'(x) = 3x^2-\frac{3}{x^4}$$`,
        -1.7,
      ],
      ["Make one fraction", x`$$f'(x) = \frac{3(x^6-1)}{x^4}$$`, -1.4],
      [
        "Where is it flat?",
        x`$$x^6 = 1$$
$$x = 1\ \text{ or }\ x = -1$$`,
        -1,
      ],
      [
        "Test some numbers",
        x`$x^4$ is positive, so look at $x^6-1$.
- $x = -2$: $64-1 = 63$, up
- $x = -0.5$: a small number minus 1, down
- $x = 0.5$: a small number minus 1, down
- $x = 2$: $64-1 = 63$, up`,
        1.4,
      ],
      [
        "Say the result",
        x`Increasing for $x < -1$ and $x > 1$. Decreasing for $-1 < x < 0$ and $0 < x < 1$.`,
        1.8,
      ],
    ),
  ],
  "5": [
    bestDetail(
      [
        [
          x`(a\cos\theta,\ b\sin\theta)`,
          "Every point of the ellipse can be written like this.",
        ],
        [
          x`A = \frac12\times\text{base}\times\text{height}`,
          "Area of a triangle.",
        ],
        PRODUCT,
      ],
      [
        [
          "a, b",
          "half of the width and half of the height of the ellipse. They are fixed",
        ],
        [x`\theta`, "a number that moves the two free corners"],
        ["A", "the area of the triangle"],
      ],
      [
        "Picture the question",
        "One corner of the triangle is fixed at the left end of the ellipse. The other two corners slide, one above and one below. When is the triangle largest?",
        25,
      ],
      [
        "Name the corners",
        x`Fixed corner: $(-a,0)$. Free corners: $(a\cos\theta,\ b\sin\theta)$ above, and the same with a minus below.`,
        30,
      ],
      [
        "Base and height",
        x`The base goes from the lower to the upper corner: $2b\sin\theta$. The height goes from $-a$ to $a\cos\theta$: $a+a\cos\theta$.
$$A = \frac12\times 2b\sin\theta\times a(1+\cos\theta)$$
$$= ab\sin\theta(1+\cos\theta)$$`,
        40,
      ],
      [
        "Differentiate",
        x`$\sin\theta$ becomes $\cos\theta$. $1+\cos\theta$ becomes $-\sin\theta$.
$$\cos\theta(1+\cos\theta)-\sin^2\theta$$
Write $\sin^2\theta = 1-\cos^2\theta$.
$$= 2\cos^2\theta+\cos\theta-1$$`,
        50,
      ],
      [
        "Find the flat place",
        x`$$(2\cos\theta-1)(\cos\theta+1) = 0$$
$\cos\theta = -1$ gives no triangle. So
$$\cos\theta = \frac12$$
$$\theta = 60^\circ$$`,
        60,
      ],
      [
        "Hill or valley?",
        x`Before $60^\circ$ the cosine is more than $\dfrac12$, so the derivative is positive: up. After $60^\circ$ it is negative: down. So it is a **maximum**.`,
        60,
      ],
      [
        "Find the area",
        x`$\sin 60^\circ = \dfrac{\sqrt3}{2}$ and $1+\dfrac12 = \dfrac32$.
$$\frac{\sqrt3}{2}\times\frac32 = \frac{3\sqrt3}{4}$$
The largest area is $\dfrac{3\sqrt3}{4}\,ab$.`,
        60,
      ],
    ),
  ],
  "6": [
    bestDetail(
      [
        [
          x`\text{volume} = \text{length}\times\text{breadth}\times\text{depth}`,
          "Volume of a tank.",
        ],
        [
          x`\text{cost} = \text{area}\times\text{price}`,
          "Price for each square metre.",
        ],
        POWER,
      ],
      [
        ["x, y", "length and breadth of the base in metres"],
        ["C", "the total cost in rupees"],
      ],
      [
        "Picture the question",
        "We build an open tank. It is 2 m deep and must hold 8 m³ of water. The base costs ₹ 70 for each m², the walls ₹ 45 for each m². We want to pay as little as possible.",
        0.9,
      ],
      [
        "Find y",
        x`$$x\times y\times 2 = 8$$
$$xy = 4$$
$$y = \frac4x$$`,
        1.1,
      ],
      [
        "Cost of the base",
        x`The base always has 4 m².
$$4\times 70 = 280$$`,
        1.3,
      ],
      [
        "Cost of the walls",
        x`Two walls have the area $2x$, two walls have $2y$. Together $4x+4y$.
$$45\times 4 = 180$$
$$\text{walls} = 180(x+y) = 180\left(x+\frac4x\right)$$`,
        1.5,
      ],
      [
        "Differentiate the total",
        x`280 is fixed. $x$ becomes 1. $\dfrac4x$ becomes $-\dfrac{4}{x^2}$.
$$\frac{dC}{dx} = 180\left(1-\frac{4}{x^2}\right)$$`,
        1.8,
      ],
      [
        "Find the flat place",
        x`$$\frac{4}{x^2} = 1$$
$$x^2 = 4$$
$$x = 2$$
Then $y = \dfrac42 = 2$ too. The base is a square.`,
        2,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $\dfrac{1440}{x^3}$. It is positive: a valley, **minimum**.`,
        2,
      ],
      [
        "Find the cost",
        x`$$180\times(2+2) = 720$$
$$280+720 = 1000$$
The cheapest tank costs ₹ 1000.`,
        2,
      ],
    ),
  ],
  "7": [
    bestDetail(
      [
        [
          x`2\pi r+4x = k`,
          "Edge of the circle plus edge of the square. The sum is fixed.",
        ],
        [x`A = \pi r^2+x^2`, "Both areas together."],
        POWER,
      ],
      [
        ["r", "the radius of the circle"],
        ["x", "the side of the square"],
        ["k", "the fixed sum of the perimeters"],
        ["A", "both areas together"],
      ],
      [
        "Picture the question",
        "One wire of fixed length makes a circle and a square. We want both areas together to be as small as possible. We must show that then the side is twice the radius.",
        1.2,
      ],
      [
        "Find x",
        x`$$4x = k-2\pi r$$
$$x = \frac{k-2\pi r}{4}$$`,
        1.6,
      ],
      [
        "Write the area with r only",
        x`$$A = \pi r^2+\frac{(k-2\pi r)^2}{16}$$`,
        2,
      ],
      [
        "Differentiate",
        x`$\pi r^2$ becomes $2\pi r$. In the second part bring the 2 down. The inside gives $-2\pi$.
$$\frac{2\times(-2\pi)}{16} = -\frac{\pi}{4}$$
$$\frac{dA}{dr} = 2\pi r-\frac{\pi(k-2\pi r)}{4}$$`,
        2.4,
      ],
      [
        "Find the flat place",
        x`Multiply by 4 and divide by $\pi$.
$$8r = k-2\pi r$$
But $k-2\pi r$ is $4x$.
$$8r = 4x$$
$$x = 2r$$`,
        2.8,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $2\pi+\dfrac{\pi^2}{2}$. It is positive: a valley, **minimum**. So the area is least when the side is twice the radius.`,
        2.8,
      ],
    ),
  ],
  "8": [
    bestDetail(
      [
        [
          x`x+2y+\frac{\pi x}{2} = 10`,
          "The frame: bottom, two sides and the half circle.",
        ],
        [
          x`A = xy+\frac12\pi\left(\frac x2\right)^2`,
          "Rectangle plus half circle.",
        ],
        POWER,
      ],
      [
        ["x", "the width of the window in metres"],
        ["y", "the height of the rectangle in metres"],
        ["A", "the area. More area means more light"],
      ],
      [
        "Picture the question",
        "A window has a rectangle below and a half circle on top. The frame around it is 10 m long. Which size lets in the most light?",
        1.2,
      ],
      [
        "The half circle",
        x`Its diameter is $x$, so its radius is $\dfrac x2$. Half of the edge of a circle is $\pi$ times the radius: $\dfrac{\pi x}{2}$.`,
        1.6,
      ],
      [
        "Find y",
        x`$$2y = 10-x-\frac{\pi x}{2}$$
$$y = 5-\frac x2-\frac{\pi x}{4}$$`,
        2,
      ],
      [
        "Write the area with x only",
        x`$$xy = 5x-\frac{x^2}{2}-\frac{\pi x^2}{4}$$
Half circle: $\dfrac{\pi x^2}{8}$. Add both.
$$A = 5x-\frac{x^2}{2}-\frac{\pi x^2}{8}$$`,
        2.3,
      ],
      ["Differentiate", x`$$\frac{dA}{dx} = 5-x-\frac{\pi x}{4}$$`, 2.6],
      [
        "Find the flat place",
        x`Multiply by 4.
$$20 = 4x+\pi x = x(\pi+4)$$
$$x = \frac{20}{\pi+4}$$
This is about 2.80 m.`,
        2.8,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $-1-\dfrac{\pi}{4}$. It is negative: a hill, **maximum**.`,
        2.8,
      ],
      [
        "Find the height",
        x`$$2y = 10-x\left(1+\frac{\pi}{2}\right)$$
With this $x$ we get $y = \dfrac{10}{\pi+4}$, about 1.40 m. It is exactly half of the width.`,
        2.8,
      ],
    ),
  ],
  "9": [
    bestDetail(
      [
        [
          x`\sin\theta = \frac{b}{\text{lower piece}},\quad \cos\theta = \frac{a}{\text{upper piece}}`,
          "Two small right triangles at P.",
        ],
        [
          x`l = \frac{b}{\sin\theta}+\frac{a}{\cos\theta}`,
          "The whole hypotenuse.",
        ],
      ],
      [
        ["a, b", "the distances of P from the two sides. They are fixed"],
        [x`\theta`, "the angle at the base"],
        ["l", "the length of the hypotenuse"],
      ],
      [
        "Picture the question",
        "P is a fixed nail. A stick lies on the nail and touches a wall and the floor. We turn the stick around the nail. When is it shortest?",
        28,
      ],
      [
        "Two pieces",
        x`P cuts the hypotenuse into two pieces.
$$\text{lower piece} = \frac{b}{\sin\theta}$$
$$\text{upper piece} = \frac{a}{\cos\theta}$$`,
        33,
      ],
      [
        "Differentiate",
        x`$\dfrac{1}{\cos\theta}$ becomes $\dfrac{\sin\theta}{\cos^2\theta}$. $\dfrac{1}{\sin\theta}$ becomes $-\dfrac{\cos\theta}{\sin^2\theta}$.
$$\frac{dl}{d\theta} = \frac{a\sin\theta}{\cos^2\theta}-\frac{b\cos\theta}{\sin^2\theta}$$`,
        40,
      ],
      [
        "Find the flat place",
        x`$$a\sin^3\theta = b\cos^3\theta$$
$$\tan^3\theta = \frac ba$$
$$\tan\theta = \frac{b^{\frac13}}{a^{\frac13}}$$`,
        48.8,
      ],
      [
        "Hill or valley?",
        x`For a smaller angle $a\sin^3\theta$ is smaller than $b\cos^3\theta$: down. For a larger angle it is up. First down, then up: a **minimum**.`,
        48.8,
      ],
      [
        "Draw a small triangle",
        x`Opposite side $b^{\frac13}$, near side $a^{\frac13}$. The long side is
$$H = \sqrt{a^{\frac23}+b^{\frac23}}$$
$$\sin\theta = \frac{b^{\frac13}}{H},\qquad \cos\theta = \frac{a^{\frac13}}{H}$$`,
        48.8,
      ],
      [
        "Find the length",
        x`$b$ divided by $b^{\frac13}$ is $b^{\frac23}$. The same for $a$.
$$l = b^{\frac23}H+a^{\frac23}H$$
$$= \left(a^{\frac23}+b^{\frac23}\right)H$$
$H$ is the root of the same bracket. So
$$l = \left(a^{\frac23}+b^{\frac23}\right)^{\frac32}$$`,
        48.8,
      ],
    ),
  ],
  "10": [
    firstDetail(
      -1.6,
      [
        PRODUCT,
        [
          x`+\ \text{ to }\ +`,
          "If the sign stays the same, it is no hill and no valley: a point of inflexion.",
        ],
      ],
      [],
      [
        "Differentiate both factors",
        x`$(x-2)^4$ becomes $4(x-2)^3$. $(x+1)^3$ becomes $3(x+1)^2$.
$$f'(x) = 4(x-2)^3(x+1)^3$$
$$+\ 3(x-2)^4(x+1)^2$$`,
        -1.4,
      ],
      [
        "Take out what both parts have",
        x`Both have $(x-2)^3(x+1)^2$. What is left:
$$4(x+1)+3(x-2) = 7x-2$$
$$f'(x) = (x-2)^3(x+1)^2(7x-2)$$`,
        -1,
      ],
      ["Find the flat places", x`$$x = 2,\quad x = -1,\quad x = \frac27$$`, 0],
      [
        "Test four numbers",
        x`$(x+1)^2$ is never negative. Look at the other two factors.
- $x = -1.5$: $(-)\times(-)$ is plus, up
- $x = 0$: $(-)\times(-)$ is plus, up
- $x = 1$: $(-)\times(+)$ is minus, down
- $x = 3$: $(+)\times(+)$ is plus, up`,
        1,
      ],
      [
        "Read the three places",
        x`- At $x = -1$: up, up. **Point of inflexion**.
- At $x = \dfrac27$: up, down. **Local maximum**.
- At $x = 2$: down, up. **Local minimum**.`,
        2 / 7,
      ],
    ),
  ],
  "11": [
    closedDetail(
      0,
      [TRIG, [x`\sin 30^\circ = \frac12`, "Also at 150°."]],
      [
        "Differentiate",
        x`$\cos^2x$ becomes $2\cos x\times(-\sin x)$. $\sin x$ becomes $\cos x$.
$$f'(x) = -2\cos x\sin x+\cos x$$
$$= \cos x(1-2\sin x)$$`,
        0.2,
      ],
      [
        "Find the flat places",
        x`First factor: $\cos x = 0$ at $90^\circ$.
Second factor: $\sin x = \dfrac12$ at $30^\circ$ and $150^\circ$.`,
        PI / 6,
      ],
      [
        "Make the list",
        x`$0^\circ,\ 30^\circ,\ 90^\circ,\ 150^\circ,\ 180^\circ$. Five numbers to test.`,
        PI / 6,
      ],
      [
        "Calculate the values",
        x`- $0^\circ$: $1+0$, that is 1
- $30^\circ$: $\dfrac34+\dfrac12$, that is $\dfrac54$
- $90^\circ$: $0+1$, that is 1
- $150^\circ$: $\dfrac34+\dfrac12$, that is $\dfrac54$
- $180^\circ$: $1+0$, that is 1`,
        PI / 2,
      ],
      [
        "Compare",
        x`The largest value is $\dfrac54$, the smallest value is 1.`,
        (5 * PI) / 6,
      ],
    ),
    rangeDetail(
      [[x`\cos^2x = 1-\sin^2x`, "So we need only the sine."], SQUARE],
      [
        ["f(x)", "the value of the function at $x$"],
        ["\\sin x", "between $0^\\circ$ and $180^\\circ$ it goes from 0 to 1"],
      ],
      ["Use the sine only", x`$$f(x) = 1-\sin^2x+\sin x$$`, 0.2],
      [
        "Make a square",
        x`$\left(\sin x-\dfrac12\right)^2 = \sin^2x-\sin x+\dfrac14$. So
$$1+\frac14 = \frac54$$
$$f(x) = \frac54-\left(\sin x-\frac12\right)^2$$`,
        PI / 6,
      ],
      [
        "Largest value",
        x`The square can only take something away. It is 0 at $\sin x = \dfrac12$. So the largest value is $\dfrac54$.`,
        PI / 6,
      ],
      [
        "Smallest value",
        x`The sine goes from 0 to 1. So it is at most $\dfrac12$ away from $\dfrac12$. The square is at most $\dfrac14$.
$$\frac54-\frac14 = 1$$
The smallest value is 1.`,
        PI / 2,
      ],
    ),
  ],
  "12": [
    bestDetail(
      [
        [x`V = \frac13\pi R'^2h`, "Volume of the cone."],
        ["R'^2+(h-r)^2 = r^2", "Pythagoras in the triangle inside the sphere."],
        POWER,
      ],
      [
        ["r", "the radius of the sphere. It is fixed"],
        ["h", "the altitude (height) of the cone"],
        ["R'", "the radius of the base of the cone"],
      ],
      [
        "Picture the question",
        "Put a cone into a ball. A high cone is thin, a low cone is flat. Which height gives the largest cone?",
        1.05,
      ],
      [
        "Find the triangle",
        x`The middle of the ball is $h-r$ above the base. So
$$R'^2 = r^2-(h-r)^2$$`,
        1.12,
      ],
      [
        "Open the square",
        x`$$(h-r)^2 = h^2-2hr+r^2$$
$$R'^2 = 2hr-h^2$$`,
        1.18,
      ],
      [
        "Write the volume with h only",
        x`$$V = \frac{\pi}{3}(2rh^2-h^3)$$`,
        1.24,
      ],
      [
        "Differentiate and find the flat place",
        x`$$\frac{dV}{dh} = \frac{\pi}{3}(4rh-3h^2)$$
$$h(4r-3h) = 0$$
$h$ is not 0. So
$$h = \frac{4r}{3}$$`,
        1.333,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $\dfrac{\pi}{3}(4r-6h)$. With $h = \dfrac{4r}{3}$ we get $4r-8r = -4r$. Negative: a **maximum**. So the altitude is $\dfrac{4r}{3}$.`,
        1.333,
      ],
    ),
  ],
  "13": [
    detail(
      [
        [
          x`f'(c) = \frac{f(x_2)-f(x_1)}{x_2-x_1}`,
          "Mean Value Theorem: somewhere between two points the tangent has the same slope as the line through both points.",
        ],
        [
          x`x_1 < x_2\ \Rightarrow\ f(x_1) < f(x_2)`,
          "This is the meaning of “increasing”.",
        ],
      ],
      [
        [
          "x_1, x_2",
          "any two places between $a$ and $b$. $x_1$ is the smaller one",
        ],
        ["c", "a place between $x_1$ and $x_2$"],
        ["f'(c)", "the slope of the curve at $c$"],
      ],
      [
        "What must we show?",
        "We know: the slope is positive everywhere. We must show: a larger $x$ always gives a larger value. It sounds clear, but in maths we must **prove** it.",
        3.6,
      ],
      [
        "Take two places",
        x`$$x_1 < x_2$$
So $x_2-x_1$ is positive.`,
        4,
      ],
      [
        "Draw a line through both points",
        x`Its slope is “up divided by right”.
$$\frac{f(x_2)-f(x_1)}{x_2-x_1}$$`,
        4.4,
      ],
      [
        "Use the Mean Value Theorem",
        x`Think of a car. If it drives 60 km in one hour, then at some moment it drives exactly 60 km/h. In the same way there is a place $c$ where the curve has exactly this slope.`,
        4.8,
      ],
      [
        "Use what is given",
        x`The slope is positive everywhere, so also at $c$. So the fraction is positive.
Its bottom is positive too. Then its top must be positive.
$$f(x_2)-f(x_1) > 0$$`,
        5.2,
      ],
      [
        "Say the result",
        x`$$f(x_2) > f(x_1)$$
The larger $x$ has the larger value. This works for any two places. So $f$ is increasing on $(a,b)$.`,
        5.6,
      ],
    ),
  ],
  "14": [
    bestDetail(
      [
        [x`V = \pi r^2h`, "Volume of a cylinder."],
        [
          x`r^2+\left(\frac h2\right)^2 = R^2`,
          "Pythagoras: half of the height, the radius, and the radius of the sphere.",
        ],
        POWER,
      ],
      [
        ["R", "the radius of the sphere. It is fixed"],
        ["r", "the radius of the cylinder"],
        ["h", "the height of the cylinder"],
      ],
      [
        "Picture the question",
        "Put a tin into a glass ball. A high tin is thin, a low tin is flat. Which height gives the largest tin?",
        0.5,
      ],
      [
        "Find r²",
        x`The middle of the ball is the middle of the tin.
$$r^2 = R^2-\frac{h^2}{4}$$`,
        0.7,
      ],
      [
        "Write the volume with h only",
        x`$$V = \pi\left(R^2h-\frac{h^3}{4}\right)$$`,
        0.9,
      ],
      [
        "Differentiate",
        x`$R$ is fixed.
$$\frac{dV}{dh} = \pi\left(R^2-\frac{3h^2}{4}\right)$$`,
        1,
      ],
      [
        "Find the flat place",
        x`$$\frac{3h^2}{4} = R^2$$
$$h^2 = \frac{4R^2}{3}$$
$$h = \frac{2R}{\sqrt3}$$`,
        1.155,
      ],
      [
        "Hill or valley?",
        x`The second derivative is $-\dfrac{3\pi h}{2}$. It is negative: a hill, **maximum**.`,
        1.155,
      ],
      [
        "Find the volume",
        x`$$r^2 = R^2-\frac{R^2}{3} = \frac{2R^2}{3}$$
$$V = \pi\times\frac{2R^2}{3}\times\frac{2R}{\sqrt3}$$
$$= \frac{4\pi R^3}{3\sqrt3}$$`,
        1.155,
      ],
    ),
  ],
  "15": [
    bestDetail(
      [
        [x`V = \pi r^2x`, "Volume of the cylinder."],
        [
          x`\tan\alpha = \frac{r}{h-x}`,
          "In the small cone that is left above the cylinder.",
        ],
        PRODUCT,
      ],
      [
        ["h", "the height of the cone. It is fixed"],
        [x`\alpha`, "the semi-vertical angle of the cone. It is fixed"],
        ["x", "the height of the cylinder"],
        ["r", "the radius of the cylinder"],
      ],
      [
        "Picture the question",
        "Put a tin under a paper hat. A high tin must be thin. Which height gives the largest tin?",
        0.7,
      ],
      [
        "Find r",
        x`Above the tin a small cone is left. Its height is $h-x$.
$$r = (h-x)\tan\alpha$$`,
        0.62,
      ],
      [
        "Write the volume with x only",
        x`$$V = \pi\tan^2\alpha\cdot x(h-x)^2$$
$\pi\tan^2\alpha$ is only a fixed number. It waits in front.`,
        0.55,
      ],
      [
        "Differentiate",
        x`$x$ becomes 1. $(h-x)^2$ becomes $-2(h-x)$.
$$(h-x)^2-2x(h-x)$$
$$= (h-x)(h-3x)$$`,
        0.45,
      ],
      [
        "Find the flat place",
        x`$h-x = 0$ gives no tin. So
$$h-3x = 0$$
$$x = \frac h3$$`,
        0.333,
      ],
      [
        "Hill or valley?",
        x`$h-x$ is positive. A little before $\dfrac h3$ the bracket $h-3x$ is positive: up. A little after it is negative: down. So it is a **maximum**.`,
        0.333,
      ],
      [
        "Find the volume",
        x`$$h-\frac h3 = \frac{2h}{3}$$
$$\frac h3\times\frac{4h^2}{9} = \frac{4h^3}{27}$$
$$V = \frac{4}{27}\pi h^3\tan^2\alpha$$`,
        0.333,
      ],
    ),
  ],
  "16": [
    detail(
      [[x`V = \pi r^2h`, "Volume of a cylinder."], CHAIN],
      [
        ["r", "the radius of the tank: 10 m. It never changes"],
        ["h", "the depth of the wheat"],
        ["V", "the volume of the wheat"],
      ],
      [
        "What do we know?",
        x`In each hour 314 m³ of wheat come into the tank.
$$\frac{dV}{dt} = 314$$
$$r = 10$$`,
        1,
      ],
      [
        "What do we need?",
        x`How many metres does the wheat rise in one hour? This is $\dfrac{dh}{dt}$.`,
        2,
      ],
      [
        "Write the volume",
        x`$$10\times 10 = 100$$
$$V = 100\pi h$$`,
        3,
      ],
      [
        "Differentiate",
        x`$100\pi$ is a fixed number.
$$\frac{dV}{dt} = 100\pi\cdot\frac{dh}{dt}$$`,
        4,
      ],
      [
        "Put the numbers",
        x`Take $\pi$ as 3.14.
$$100\times 3.14 = 314$$
$$314 = 314\cdot\frac{dh}{dt}$$
$$\frac{dh}{dt} = \frac{314}{314} = 1$$
The wheat rises 1 m in each hour: option (A).`,
        5,
      ],
    ),
  ],
};
