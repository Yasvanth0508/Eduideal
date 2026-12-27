import { way, type Exercise } from "../shared/exercises";
import * as picture from "./2d-frames/miscellaneous";
import * as shape from "./2d-frames/optimum";
import * as models from "./3d-models/stories";
import { sheetMisc } from "./formula-sheet";

const x = String.raw;
const { PI, E } = Math;

const FIRST =
  "Find where the derivative is zero. Then see how its sign changes there: $+$ to $-$ is a maximum, $-$ to $+$ is a minimum.";
const SECOND =
  "Write the quantity with one letter only. Solve $f'(x) = 0$ and check the sign of $f''(x)$.";
const SIGN =
  "Find the derivative. Where it is positive the function increases, and where it is negative the function decreases.";

export const miscellaneous6: Exercise = {
  id: "miscellaneous",
  title: "Miscellaneous Exercise",
  about: "Mixed questions of chapter 6",
  sheet: sheetMisc,
  questions: [
    {
      n: 1,
      ask: x`Show that the function given by $f(x) = \dfrac{\log x}{x}$ has maximum at $x = e$.`,
      topic: "Logarithm",
      story: picture.logOverX,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "Differentiate with the quotient rule",
            x`$$f'(x) = \frac{x\cdot\frac1x-\log x\cdot 1}{x^2} = \frac{1-\log x}{x^2}$$`,
            1,
          ],
          [
            "Solve f′(x) = 0",
            x`$$1-\log x = 0$$
$$\log x = 1\ \Rightarrow\ x = e$$`,
            E,
          ],
          [
            "Find f″(x)",
            x`$$f''(x) = \frac{x^2\left(-\frac1x\right)-(1-\log x)\cdot 2x}{x^4}$$
$$= \frac{-x-2x+2x\log x}{x^4} = \frac{2\log x-3}{x^3}$$`,
            4,
          ],
          [
            "Check at x = e",
            x`$$f''(e) = \frac{2-3}{e^3} = -\frac{1}{e^3} < 0$$
So $f$ has a maximum at $x = e$. Its value is $\dfrac1e$.`,
            E,
          ],
        ),
        way(
          "First derivative test",
          FIRST,
          [
            "Differentiate and solve",
            x`$$f'(x) = \frac{1-\log x}{x^2} = 0\ \Rightarrow\ x = e$$`,
            E,
          ],
          [
            "Look at the sign",
            x`$x^2$ is positive, so $1-\log x$ decides the sign.
- $x < e$: $\log x < 1$, so $f'(x) > 0$
- $x > e$: $\log x > 1$, so $f'(x) < 0$
The sign goes from $+$ to $-$. So it is a maximum.`,
            6,
          ],
        ),
      ],
      answer: x`$f(x)$ has a maximum at $x = e$. (Proved)`,
    },
    {
      n: 2,
      ask: x`The two equal sides of an isosceles triangle with fixed base $b$ are decreasing at the rate of 3 cm per second. How fast is the area decreasing when the two equal sides are equal to the base?`,
      topic: "Triangle",
      story: picture.isosceles,
      ways: [
        way(
          "Chain rule",
          "Write the area with the side $s$ only. Then differentiate with respect to time.",
          [
            "What is given",
            x`Let each equal side be $s$. The base $b$ is fixed.
$$\frac{ds}{dt} = -3\ \text{cm/s}$$
We need $\dfrac{dA}{dt}$ at the moment when $s = b$.`,
            14,
          ],
          [
            "Find the height",
            x`The height cuts the base into two halves.
$$h = \sqrt{s^2-\frac{b^2}{4}}$$`,
            13,
          ],
          [
            "Write the area",
            x`$$A = \frac12\,b\,h = \frac{b}{2}\sqrt{s^2-\frac{b^2}{4}}$$`,
            12,
          ],
          [
            "Differentiate with respect to time",
            x`$$\frac{dA}{dt} = \frac{b}{2}\cdot\frac{2s}{2\sqrt{s^2-\frac{b^2}{4}}}\cdot\frac{ds}{dt}$$
$$= \frac{bs}{2\sqrt{s^2-\frac{b^2}{4}}}\cdot\frac{ds}{dt}$$`,
            11,
          ],
          [
            "Put s = b",
            x`$$\sqrt{b^2-\frac{b^2}{4}} = \frac{\sqrt3}{2}\,b$$
$$\frac{dA}{dt} = \frac{b\cdot b}{2\cdot\frac{\sqrt3}{2}b}\times(-3) = \frac{-3b}{\sqrt3} = -\sqrt3\,b$$
The minus sign says that the area gets smaller. In the picture $b = 10$ cm, so the rate is $17.32$ cm²/s.`,
            10,
          ],
        ),
      ],
      answer: x`The area decreases at $\sqrt3\,b$ cm²/s.`,
    },
    {
      n: 3,
      ask: x`Find the intervals in which the function $f$ given by $f(x) = \dfrac{4\sin x-2x-x\cos x}{2+\cos x}$ is (i) increasing (ii) decreasing.`,
      topic: "Sign of the slope",
      story: picture.swingStory,
      ways: [
        way(
          "Sign of the derivative",
          SIGN,
          [
            "Make it simple first",
            x`Take $x$ outside in the last two parts.
$$f(x) = \frac{4\sin x-x(2+\cos x)}{2+\cos x}$$
$$= \frac{4\sin x}{2+\cos x}-x$$`,
            0.5,
          ],
          [
            "Differentiate",
            x`$$f'(x) = \frac{4\cos x(2+\cos x)+4\sin^2 x}{(2+\cos x)^2}-1$$
$$= \frac{8\cos x+4}{(2+\cos x)^2}-1$$
$$= \frac{8\cos x+4-4-4\cos x-\cos^2 x}{(2+\cos x)^2}$$
$$= \frac{\cos x\,(4-\cos x)}{(2+\cos x)^2}$$`,
            1,
          ],
          [
            "What decides the sign?",
            x`$4-\cos x$ is always positive, and the bottom is a square. So $f'(x)$ has the same sign as $\cos x$.
$$\cos x = 0\ \Rightarrow\ x = \frac{\pi}{2}\ \text{ or }\ x = \frac{3\pi}{2}\quad\text{in }[0,2\pi]$$`,
            PI / 2,
          ],
          [
            "Read the intervals",
            x`- $0 < x < \dfrac{\pi}{2}$: $\cos x > 0$, increasing
- $\dfrac{\pi}{2} < x < \dfrac{3\pi}{2}$: $\cos x < 0$, decreasing
- $\dfrac{3\pi}{2} < x < 2\pi$: $\cos x > 0$, increasing`,
            3,
          ],
        ),
      ],
      answer: x`(i) Increasing for $0 < x < \dfrac{\pi}{2}$ and $\dfrac{3\pi}{2} < x < 2\pi$  (ii) Decreasing for $\dfrac{\pi}{2} < x < \dfrac{3\pi}{2}$`,
    },
    {
      n: 4,
      ask: x`Find the intervals in which the function $f$ given by $f(x) = x^3+\dfrac{1}{x^3},\ x \ne 0$ is (i) increasing (ii) decreasing.`,
      topic: "Sign of the slope",
      story: picture.reciprocal,
      ways: [
        way(
          "Sign of the derivative",
          SIGN,
          [
            "Differentiate",
            x`$$f(x) = x^3+x^{-3}$$
$$f'(x) = 3x^2-3x^{-4} = 3x^2-\frac{3}{x^4}$$
$$= \frac{3(x^6-1)}{x^4}$$`,
            -1.7,
          ],
          [
            "Find where the slope is zero",
            x`$$x^6 = 1\ \Rightarrow\ x = 1\ \text{ or }\ x = -1$$
At $x = 0$ the function has no value.`,
            -1,
          ],
          [
            "Check the sign",
            x`$x^4$ is positive. So $x^6-1$ decides the sign.
- $x < -1$ or $x > 1$: $x^6 > 1$, so $f'(x) > 0$
- $-1 < x < 1$ and $x \ne 0$: $x^6 < 1$, so $f'(x) < 0$`,
            1.4,
          ],
        ),
      ],
      answer: x`(i) Increasing for $x < -1$ and $x > 1$  (ii) Decreasing for $-1 < x < 0$ and $0 < x < 1$`,
    },
    {
      n: 5,
      ask: x`Find the maximum area of an isosceles triangle inscribed in the ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2} = 1$ with its vertex at one end of the major axis.`,
      topic: "Triangle in an ellipse",
      story: picture.inEllipse,
      ways: [
        way(
          "Use the angle θ",
          "Each point of the ellipse can be written as $(a\\cos\\theta, b\\sin\\theta)$. So the area has only one letter.",
          [
            "Place the triangle",
            x`Let the vertex be $(-a,0)$. The other two corners are
$$(a\cos\theta,\ b\sin\theta)\ \text{ and }\ (a\cos\theta,\,-b\sin\theta)$$
$$\text{base} = 2b\sin\theta,\qquad \text{height} = a+a\cos\theta$$`,
            30,
          ],
          [
            "Write the area",
            x`$$A = \frac12\cdot 2b\sin\theta\cdot a(1+\cos\theta)$$
$$= ab\sin\theta\,(1+\cos\theta)$$`,
            45,
          ],
          [
            "Differentiate",
            x`$$\frac{dA}{d\theta} = ab\left[\cos\theta(1+\cos\theta)-\sin^2\theta\right]$$
$$= ab\left(2\cos^2\theta+\cos\theta-1\right)$$
$$= ab(2\cos\theta-1)(\cos\theta+1)$$`,
            55,
          ],
          [
            "Solve dA/dθ = 0",
            x`$$\cos\theta = \frac12\ \Rightarrow\ \theta = \frac{\pi}{3}$$
($\cos\theta = -1$ gives no triangle.)
For a smaller $\theta$ the derivative is $+$, for a larger $\theta$ it is $-$. So it is a maximum.`,
            60,
          ],
          [
            "Find the area",
            x`$$A = ab\cdot\frac{\sqrt3}{2}\left(1+\frac12\right) = \frac{3\sqrt3}{4}\,ab$$`,
            60,
          ],
        ),
      ],
      answer: x`The maximum area is $\dfrac{3\sqrt3}{4}\,ab$.`,
    },
    {
      n: 6,
      ask: x`A tank with rectangular base and rectangular sides, open at the top is to be constructed so that its depth is 2 m and volume is 8 m³. If building of tank costs ₹ 70 per sq metres for the base and ₹ 45 per square metre for sides. What is the cost of least expensive tank?`,
      topic: "Tank",
      story: picture.tank,
      solid: models.tank,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "Name the lengths",
            x`Let the base be $x$ m by $y$ m. The depth is 2 m.
$$2xy = 8\ \Rightarrow\ xy = 4\ \Rightarrow\ y = \frac4x$$`,
            0.9,
          ],
          [
            "Cost of the base",
            x`The base has the area $xy = 4$ m².
$$4\times 70 = 280$$`,
            1.2,
          ],
          [
            "Cost of the sides",
            x`Two sides are $2x$ and two sides are $2y$.
$$\text{area} = 2(2x+2y) = 4(x+y)$$
$$\text{cost} = 45\times 4(x+y) = 180\left(x+\frac4x\right)$$`,
            1.5,
          ],
          [
            "Make the total smallest",
            x`$$C = 280+180\left(x+\frac4x\right)$$
$$\frac{dC}{dx} = 180\left(1-\frac{4}{x^2}\right) = 0\ \Rightarrow\ x = 2$$
$$\frac{d^2C}{dx^2} = \frac{1440}{x^3} > 0$$
So the cost is a minimum at $x = 2$.`,
            2,
          ],
          [
            "Find the cost",
            x`$$C = 280+180(2+2) = 280+720 = 1000$$
The base is a square of 2 m by 2 m.`,
            2,
          ],
        ),
      ],
      answer: "The least expensive tank costs ₹ 1000.",
    },
    {
      n: 7,
      ask: x`The sum of the perimeter of a circle and square is $k$, where $k$ is some constant. Prove that the sum of their areas is least when the side of square is double the radius of the circle.`,
      topic: "Circle and square",
      story: picture.pair,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "What is fixed",
            x`Let $r$ be the radius and $x$ the side of the square.
$$2\pi r+4x = k\ \Rightarrow\ x = \frac{k-2\pi r}{4}$$
(The picture uses $k = 40$.)`,
            1.2,
          ],
          [
            "Write the sum of the areas",
            x`$$A = \pi r^2+x^2 = \pi r^2+\frac{(k-2\pi r)^2}{16}$$`,
            2,
          ],
          [
            "Solve dA/dr = 0",
            x`$$\frac{dA}{dr} = 2\pi r+\frac{2(k-2\pi r)(-2\pi)}{16}$$
$$= 2\pi r-\frac{\pi(k-2\pi r)}{4} = 0$$
$$8r = k-2\pi r$$`,
            2.8,
          ],
          [
            "Check",
            x`$$\frac{d^2A}{dr^2} = 2\pi+\frac{\pi^2}{2} > 0$$
So the sum of the areas is a minimum.`,
            2.8,
          ],
          [
            "Compare x and r",
            x`From the first step $k-2\pi r = 4x$.
$$8r = 4x\ \Rightarrow\ x = 2r$$
The side is double the radius.`,
            2.8,
          ],
        ),
      ],
      answer: x`The sum of the areas is least when $x = 2r$. (Proved)`,
    },
    {
      n: 8,
      ask: "A window is in the form of a rectangle surmounted by a semicircular opening. The total perimeter of the window is 10 m. Find the dimensions of the window to admit maximum light through the whole opening.",
      topic: "Window",
      story: picture.windowStory,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "Name the lengths",
            x`Let the length of the rectangle be $x$ and its breadth $y$. The semicircle has the radius $\dfrac{x}{2}$. The line between the two parts does not belong to the perimeter.
$$x+2y+\frac{\pi x}{2} = 10$$
$$y = 5-\frac{x}{2}-\frac{\pi x}{4}$$`,
            1.2,
          ],
          [
            "Write the area",
            x`More area gives more light.
$$A = xy+\frac12\pi\left(\frac{x}{2}\right)^2$$
$$= 5x-\frac{x^2}{2}-\frac{\pi x^2}{4}+\frac{\pi x^2}{8}$$
$$= 5x-\frac{x^2}{2}-\frac{\pi x^2}{8}$$`,
            2,
          ],
          [
            "Solve dA/dx = 0",
            x`$$\frac{dA}{dx} = 5-x-\frac{\pi x}{4} = 0$$
$$x\cdot\frac{4+\pi}{4} = 5\ \Rightarrow\ x = \frac{20}{\pi+4}$$`,
            2.8,
          ],
          [
            "Check",
            x`$$\frac{d^2A}{dx^2} = -1-\frac{\pi}{4} < 0$$
So the area is a maximum.`,
            2.8,
          ],
          [
            "Find the breadth",
            x`$$y = 5-\frac{x(2+\pi)}{4} = 5-\frac{5(2+\pi)}{\pi+4}$$
$$= \frac{5\pi+20-10-5\pi}{\pi+4} = \frac{10}{\pi+4}$$
That is about $x = 2.80$ m and $y = 1.40$ m.`,
            2.8,
          ],
        ),
      ],
      answer: x`Length $\dfrac{20}{\pi+4}$ m and breadth $\dfrac{10}{\pi+4}$ m (radius of the semicircle $\dfrac{10}{\pi+4}$ m)`,
    },
    {
      n: 9,
      ask: x`A point on the hypotenuse of a triangle is at distance $a$ and $b$ from the sides of the triangle. Show that the minimum length of the hypotenuse is $\left(a^{\frac23}+b^{\frac23}\right)^{\frac32}$.`,
      topic: "Triangle",
      story: picture.hypotenuse,
      ways: [
        way(
          "Use the angle θ",
          "The point P cuts the hypotenuse into two pieces. Write each piece with the angle θ.",
          [
            "Write the two pieces",
            x`Let $\theta$ be the angle at the base. P has the distance $b$ from the base and $a$ from the upright side.
$$\text{lower piece} = \frac{b}{\sin\theta},\qquad \text{upper piece} = \frac{a}{\cos\theta}$$
$$l = a\sec\theta+b\,\text{cosec}\,\theta$$`,
            28,
          ],
          [
            "Differentiate",
            x`$$\frac{dl}{d\theta} = a\sec\theta\tan\theta-b\,\text{cosec}\,\theta\cot\theta$$
$$= \frac{a\sin\theta}{\cos^2\theta}-\frac{b\cos\theta}{\sin^2\theta}$$`,
            38,
          ],
          [
            "Solve dl/dθ = 0",
            x`$$a\sin^3\theta = b\cos^3\theta$$
$$\tan^3\theta = \frac{b}{a}\ \Rightarrow\ \tan\theta = \frac{b^{\frac13}}{a^{\frac13}}$$`,
            48.8,
          ],
          [
            "Check",
            x`$$\frac{dl}{d\theta} = \frac{a\sin^3\theta-b\cos^3\theta}{\sin^2\theta\cos^2\theta}$$
For a smaller $\theta$ it is $-$, for a larger $\theta$ it is $+$. So it is a minimum.`,
            48.8,
          ],
          [
            "Find the length",
            x`From $\tan\theta$ we get $\sec\theta$ and $\text{cosec}\,\theta$.
$$\sec\theta = \frac{\sqrt{a^{\frac23}+b^{\frac23}}}{a^{\frac13}},\qquad \text{cosec}\,\theta = \frac{\sqrt{a^{\frac23}+b^{\frac23}}}{b^{\frac13}}$$
$$l = \sqrt{a^{\frac23}+b^{\frac23}}\left(a^{\frac23}+b^{\frac23}\right)$$
$$= \left(a^{\frac23}+b^{\frac23}\right)^{\frac32}$$`,
            48.8,
          ],
        ),
      ],
      answer: x`Minimum length $= \left(a^{\frac23}+b^{\frac23}\right)^{\frac32}$. (Proved)`,
    },
    {
      n: 10,
      ask: x`Find the points at which the function $f$ given by $f(x) = (x-2)^4(x+1)^3$ has (i) local maxima (ii) local minima (iii) point of inflexion`,
      topic: "Three kinds of points",
      story: picture.inflexion,
      ways: [
        way(
          "First derivative test",
          "Find where the derivative is zero. If its sign changes, it is a maximum or a minimum. If the sign stays the same, it is a point of inflexion.",
          [
            "Differentiate",
            x`$$f'(x) = 4(x-2)^3(x+1)^3$$
$$\qquad\quad+\,3(x-2)^4(x+1)^2$$
$$= (x-2)^3(x+1)^2\,[4(x+1)+3(x-2)]$$
$$= (x-2)^3(x+1)^2(7x-2)$$`,
            -1.4,
          ],
          ["Solve f′(x) = 0", x`$$x = -1,\qquad x = \frac27,\qquad x = 2$$`, 0],
          [
            "Near x = 2/7",
            x`Left of $\dfrac27$: $(-)(+)(-) = +$. Right of $\dfrac27$: $(-)(+)(+) = -$.
The sign goes from $+$ to $-$: **local maximum**.`,
            2 / 7,
          ],
          [
            "Near x = 2",
            x`Left of 2: $(-)(+)(+) = -$. Right of 2: $(+)(+)(+) = +$.
The sign goes from $-$ to $+$: **local minimum**.`,
            2,
          ],
          [
            "Near x = −1",
            x`$(x+1)^2$ is a square. So the sign does not change. On both sides $f'(x) = (-)(+)(-) = +$.
The curve is flat for a moment and climbs on: **point of inflexion**.`,
            -1,
          ],
        ),
      ],
      answer: x`(i) Local maximum at $x = \dfrac27$  (ii) Local minimum at $x = 2$  (iii) Point of inflexion at $x = -1$`,
    },
    {
      n: 11,
      ask: x`Find the absolute maximum and minimum values of the function $f$ given by $f(x) = \cos^2x+\sin x,\ x\in[0,\pi]$`,
      topic: "Closed interval",
      story: picture.wave,
      ways: [
        way(
          "Compare the values",
          "On a closed interval, compare the values at the critical points and at the two end points.",
          [
            "Differentiate",
            x`$$f'(x) = -2\cos x\sin x+\cos x$$
$$= \cos x\,(1-2\sin x)$$`,
            0.2,
          ],
          [
            "Solve f′(x) = 0",
            x`$$\cos x = 0\ \Rightarrow\ x = \frac{\pi}{2}$$
$$\sin x = \frac12\ \Rightarrow\ x = \frac{\pi}{6}\ \text{ or }\ x = \frac{5\pi}{6}$$`,
            PI / 6,
          ],
          [
            "Find the values",
            x`$$f(0) = 1+0 = 1$$
$$f\left(\frac{\pi}{6}\right) = \frac34+\frac12 = \frac54$$
$$f\left(\frac{\pi}{2}\right) = 0+1 = 1$$
$$f\left(\frac{5\pi}{6}\right) = \frac34+\frac12 = \frac54$$
$$f(\pi) = 1+0 = 1$$`,
            PI / 2,
          ],
          [
            "Compare",
            x`The largest value is $\dfrac54$ and the smallest value is 1.`,
            (5 * PI) / 6,
          ],
        ),
        way(
          "Complete the square",
          "Write everything with $\\sin x$. Then it is a simple square.",
          ["Use sin x only", x`$$\cos^2x+\sin x = 1-\sin^2x+\sin x$$`, 0.3],
          [
            "Complete the square",
            x`$$= \frac54-\left(\sin x-\frac12\right)^2$$`,
            PI / 6,
          ],
          [
            "Read the result",
            x`On $[0,\pi]$ the value of $\sin x$ goes from 0 to 1.
- The square is 0 at $\sin x = \dfrac12$. This gives the maximum $\dfrac54$.
- The square is largest, $\dfrac14$, at $\sin x = 0$ or $1$. This gives the minimum $\dfrac54-\dfrac14 = 1$.`,
            PI / 2,
          ],
        ),
      ],
      answer: x`Absolute maximum value $\dfrac54$, absolute minimum value $1$.`,
    },
    {
      n: 12,
      ask: x`Show that the altitude of the right circular cone of maximum volume that can be inscribed in a sphere of radius $r$ is $\dfrac{4r}{3}$.`,
      topic: "Cone in a sphere",
      story: shape.coneInBall,
      solid: models.coneInBall,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "Find the relation",
            x`Let the cone have the base radius $R'$ and the altitude $h$. (In the picture the radius of the sphere is called $R$.) The centre of the sphere is $h-r$ above the base.
$$R'^2 = r^2-(h-r)^2 = 2rh-h^2$$`,
            1.15,
          ],
          [
            "Write the volume with h only",
            x`$$V = \frac13\pi R'^2h = \frac{\pi}{3}\left(2rh^2-h^3\right)$$`,
            1.2,
          ],
          [
            "Solve dV/dh = 0",
            x`$$\frac{dV}{dh} = \frac{\pi}{3}\left(4rh-3h^2\right) = \frac{\pi h}{3}(4r-3h) = 0$$
$$h = \frac{4r}{3}$$`,
            1.333,
          ],
          [
            "Check",
            x`$$\frac{d^2V}{dh^2} = \frac{\pi}{3}(4r-6h)$$
At $h = \dfrac{4r}{3}$ it is $-\dfrac{4\pi r}{3} < 0$. So the volume is a maximum.`,
            1.333,
          ],
        ),
      ],
      answer: x`The altitude is $\dfrac{4r}{3}$. (Proved)`,
    },
    {
      n: 13,
      ask: x`Let $f$ be a function defined on $[a,b]$ such that $f'(x) > 0$, for all $x\in(a,b)$. Then prove that $f$ is an increasing function on $(a,b)$.`,
      topic: "Proof",
      story: picture.proof,
      ways: [
        way(
          "Mean Value Theorem",
          "Between any two points there is a tangent that is parallel to the line through them.",
          [
            "Take two points",
            x`Let $x_1$ and $x_2$ be any two numbers in $(a,b)$ with
$$x_1 < x_2$$`,
            3.8,
          ],
          [
            "Use the Mean Value Theorem",
            x`$f$ has a derivative at every point of $(a,b)$, so it is also continuous on $[x_1,x_2]$. Then there is a number $c$ between $x_1$ and $x_2$ with
$$f'(c) = \frac{f(x_2)-f(x_1)}{x_2-x_1}$$`,
            4.6,
          ],
          [
            "Use f′(x) > 0",
            x`$f'(c) > 0$ is given, so the fraction is positive. Its bottom $x_2-x_1$ is positive too.
$$f(x_2)-f(x_1) > 0$$`,
            5.2,
          ],
          [
            "Conclusion",
            x`$$x_1 < x_2\ \Rightarrow\ f(x_1) < f(x_2)$$
This is true for any two points of $(a,b)$. So $f$ is increasing on $(a,b)$.`,
            5.6,
          ],
        ),
      ],
      answer: x`$f$ is an increasing function on $(a,b)$. (Proved)`,
    },
    {
      n: 14,
      ask: x`Show that the height of the cylinder of maximum volume that can be inscribed in a sphere of radius $R$ is $\dfrac{2R}{\sqrt3}$. Also find the maximum volume.`,
      topic: "Cylinder in a sphere",
      story: shape.canInBall,
      solid: models.canInBall,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "Find the relation",
            x`Let the cylinder have the radius $r$ and the height $h$. The centre of the sphere is in the middle of the cylinder.
$$r^2+\left(\frac{h}{2}\right)^2 = R^2$$
$$r^2 = R^2-\frac{h^2}{4}$$`,
            0.5,
          ],
          [
            "Write the volume with h only",
            x`$$V = \pi r^2h = \pi\left(R^2h-\frac{h^3}{4}\right)$$`,
            0.8,
          ],
          [
            "Solve dV/dh = 0",
            x`$$\frac{dV}{dh} = \pi\left(R^2-\frac{3h^2}{4}\right) = 0$$
$$h^2 = \frac{4R^2}{3}\ \Rightarrow\ h = \frac{2R}{\sqrt3}$$`,
            1.155,
          ],
          [
            "Check",
            x`$$\frac{d^2V}{dh^2} = -\frac{3\pi h}{2} < 0$$
So the volume is a maximum.`,
            1.155,
          ],
          [
            "Find the volume",
            x`$$r^2 = R^2-\frac{R^2}{3} = \frac{2R^2}{3}$$
$$V = \pi\cdot\frac{2R^2}{3}\cdot\frac{2R}{\sqrt3} = \frac{4\pi R^3}{3\sqrt3}$$`,
            1.155,
          ],
        ),
      ],
      answer: x`Height $\dfrac{2R}{\sqrt3}$ (proved), maximum volume $\dfrac{4\pi R^3}{3\sqrt3}$`,
    },
    {
      n: 15,
      ask: x`Show that height of the cylinder of greatest volume which can be inscribed in a right circular cone of height $h$ and semi vertical angle $\alpha$ is one-third that of the cone and the greatest volume of cylinder is $\dfrac{4}{27}\pi h^3\tan^2\alpha$.`,
      topic: "Cylinder in a cone",
      story: shape.canInCone,
      solid: models.canInCone,
      ways: [
        way(
          "Second derivative test",
          SECOND,
          [
            "Find the relation",
            x`Let the cylinder have the height $x$ and the radius $r$. Above it a small cone is left, with the height $h-x$.
$$\tan\alpha = \frac{r}{h-x}$$
$$r = (h-x)\tan\alpha$$`,
            0.7,
          ],
          [
            "Write the volume with x only",
            x`$$V = \pi r^2x = \pi x(h-x)^2\tan^2\alpha$$`,
            0.55,
          ],
          [
            "Differentiate",
            x`$$\frac{dV}{dx} = \pi\tan^2\alpha\left[(h-x)^2-2x(h-x)\right]$$
$$= \pi\tan^2\alpha\,(h-x)(h-3x)$$`,
            0.45,
          ],
          [
            "Solve and check",
            x`$x = h$ gives no cylinder. So $x = \dfrac{h}{3}$.
$$\frac{d^2V}{dx^2} = \pi\tan^2\alpha\,(6x-4h)$$
At $x = \dfrac{h}{3}$ it is $-2\pi h\tan^2\alpha < 0$. So the volume is a maximum.`,
            0.333,
          ],
          [
            "Find the volume",
            x`$$V = \pi\cdot\frac{h}{3}\left(h-\frac{h}{3}\right)^2\tan^2\alpha$$
$$= \pi\cdot\frac{h}{3}\cdot\frac{4h^2}{9}\tan^2\alpha = \frac{4}{27}\pi h^3\tan^2\alpha$$`,
            0.333,
          ],
        ),
      ],
      answer: x`Height $\dfrac{h}{3}$ and greatest volume $\dfrac{4}{27}\pi h^3\tan^2\alpha$. (Proved)`,
    },
    {
      n: 16,
      ask: "A cylindrical tank of radius 10 m is being filled with wheat at the rate of 314 cubic metre per hour. Then the depth of the wheat is increasing at the rate of",
      options: ["1 m/h", "0.1 m/h", "1.1 m/h", "0.5 m/h"],
      topic: "Tank",
      story: picture.wheat,
      solid: models.wheat,
      ways: [
        way(
          "Chain rule",
          "The radius stays 10 m. So the volume depends only on the depth.",
          [
            "What is given",
            x`$$\frac{dV}{dt} = 314\ \text{m}^3/\text{h},\qquad r = 10\ \text{m}$$
We need $\dfrac{dh}{dt}$.`,
            1,
          ],
          ["Write the volume", x`$$V = \pi r^2h = \pi(10)^2h = 100\pi h$$`, 2],
          [
            "Differentiate and put the value",
            x`$$\frac{dV}{dt} = 100\pi\cdot\frac{dh}{dt}$$
$$314 = 100\times 3.14\times\frac{dh}{dt}$$
$$\frac{dh}{dt} = \frac{314}{314} = 1$$
The wheat rises 1 m in each hour. This is option (A).`,
            5,
          ],
        ),
      ],
      answer: "(A) 1 m/h",
    },
  ],
};
