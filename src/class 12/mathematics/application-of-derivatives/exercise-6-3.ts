import { way, type Exercise, type Line } from "../shared/exercises";
import * as graph from "./2d-frames/extremes";
import * as shape from "./2d-frames/optimum";
import * as models from "./3d-models/stories";
import { sheet63 } from "./formula-sheet";

const x = String.raw;
const { PI, SQRT2 } = Math;

const range = (...lines: Line[]) =>
  way(
    "Read the expression",
    "Use a part whose smallest or largest value is known, for example a square is never negative.",
    ...lines,
  );
const slope = (...lines: Line[]) =>
  way(
    "Use the derivative",
    "The tangent is flat at the highest and at the lowest point. So first solve $f'(x) = 0$.",
    ...lines,
  );
const first = (...lines: Line[]) =>
  way(
    "First derivative test",
    "Find where $f'(x) = 0$. Then see how the sign of $f'(x)$ changes there: $+$ to $-$ is a maximum, $-$ to $+$ is a minimum.",
    ...lines,
  );
const second = (...lines: Line[]) =>
  way(
    "Second derivative test",
    "Find where $f'(x) = 0$. Then put this $x$ into $f''(x)$: negative means maximum, positive means minimum.",
    ...lines,
  );
const closed = (...lines: Line[]) =>
  way(
    "Compare the values",
    "On a closed interval, compare the values at the critical points and at the two end points. Nothing else is needed.",
    ...lines,
  );
const optimum = (...lines: Line[]) =>
  way(
    "Second derivative test",
    "Write the quantity with one letter only. Solve $f'(x) = 0$ and check the sign of $f''(x)$.",
    ...lines,
  );

export const exercise63: Exercise = {
  id: "6.3",
  title: "Exercise 6.3",
  about: "Maxima and minima",
  sheet: sheet63,
  questions: [
    {
      n: 1,
      ask: "Find the maximum and minimum values, if any, of the following functions given by",
      topic: "Largest and smallest",
      parts: [
        {
          label: "(i)",
          ask: x`$f(x) = (2x-1)^2+3$`,
          story: graph.one.i,
          ways: [
            range(
              [
                "Look at the square",
                x`A square is never negative.
$$(2x-1)^2 \ge 0\ \text{ for all } x\in\mathbf{R}$$`,
                -0.8,
              ],
              [
                "Add 3",
                x`$$(2x-1)^2+3 \ge 3$$
$$f(x) \ge 3$$
So the value can never be smaller than 3.`,
                0,
              ],
              [
                "Where is it equal to 3?",
                x`The square must be zero.
$$2x-1 = 0\ \Rightarrow\ x = \frac12$$
The minimum value is $f\left(\dfrac12\right) = 3$.`,
                0.5,
              ],
              [
                "Is there a maximum?",
                x`If $x$ grows, the square grows without end. So there is no maximum value.`,
                1.9,
              ],
            ),
            slope(
              ["Differentiate", x`$$f'(x) = 2(2x-1)\cdot 2 = 4(2x-1)$$`, -0.5],
              [
                "Solve f′(x) = 0",
                x`$$4(2x-1) = 0\ \Rightarrow\ x = \frac12$$`,
                0.5,
              ],
              [
                "Check",
                x`$$f''(x) = 8 > 0$$
So it is a minimum, with the value $f\left(\dfrac12\right) = 0+3 = 3$. The parabola opens upwards, so there is no maximum.`,
                0.5,
              ],
            ),
          ],
          answer: x`Minimum value $3$ at $x = \dfrac12$. No maximum value.`,
        },
        {
          label: "(ii)",
          ask: x`$f(x) = 9x^2+12x+2$`,
          story: graph.one.ii,
          ways: [
            range(
              [
                "Complete the square",
                x`$9x^2+12x$ is the beginning of $(3x+2)^2 = 9x^2+12x+4$.
$$9x^2+12x+2 = (3x+2)^2-2$$`,
                -1.6,
              ],
              [
                "Use the square",
                x`$$(3x+2)^2 \ge 0$$
$$(3x+2)^2-2 \ge -2$$`,
                -1,
              ],
              [
                "Where is it equal to −2?",
                x`$$3x+2 = 0\ \Rightarrow\ x = -\frac23$$
The minimum value is $-2$. The square grows without end, so there is no maximum value.`,
                -2 / 3,
              ],
            ),
            slope(
              [
                "Differentiate and solve",
                x`$$f'(x) = 18x+12 = 0$$
$$x = -\frac{12}{18} = -\frac23$$`,
                -2 / 3,
              ],
              [
                "Check",
                x`$$f''(x) = 18 > 0$$
So it is a minimum.`,
                -2 / 3,
              ],
              [
                "Find the value",
                x`$$f\left(-\frac23\right) = 9\cdot\frac49+12\left(-\frac23\right)+2$$
$$= 4-8+2 = -2$$`,
                -2 / 3,
              ],
            ),
          ],
          answer: x`Minimum value $-2$ at $x = -\dfrac23$. No maximum value.`,
        },
        {
          label: "(iii)",
          ask: x`$f(x) = -(x-1)^2+10$`,
          story: graph.one.iii,
          ways: [
            range(
              [
                "Look at the square",
                x`$$(x-1)^2 \ge 0$$
Multiply by $-1$. The sign turns around.
$$-(x-1)^2 \le 0$$`,
                -2,
              ],
              [
                "Add 10",
                x`$$-(x-1)^2+10 \le 10$$
So the value can never be larger than 10.`,
                0,
              ],
              [
                "Where is it equal to 10?",
                x`$$x-1 = 0\ \Rightarrow\ x = 1$$
The maximum value is 10. The curve falls without end on both sides, so there is no minimum value.`,
                1,
              ],
            ),
            slope(
              [
                "Differentiate and solve",
                x`$$f'(x) = -2(x-1) = 0\ \Rightarrow\ x = 1$$`,
                1,
              ],
              [
                "Check",
                x`$$f''(x) = -2 < 0$$
So it is a maximum, with the value $f(1) = 0+10 = 10$.`,
                1,
              ],
            ),
          ],
          answer: x`Maximum value $10$ at $x = 1$. No minimum value.`,
        },
        {
          label: "(iv)",
          ask: x`$g(x) = x^3+1$`,
          story: graph.one.iv,
          ways: [
            range(
              [
                "Very large x",
                x`If $x$ grows without end, $x^3$ also grows without end. So there is no largest value.`,
                1.9,
              ],
              [
                "Very small x",
                x`If $x$ is a large negative number, $x^3$ is a very large negative number. So there is no smallest value.`,
                -1.9,
              ],
              [
                "The flat point",
                x`$g'(x) = 3x^2$ is zero at $x = 0$. But it is positive on both sides. So the curve does not turn at $x = 0$.`,
                0,
              ],
            ),
          ],
          answer: "Neither a maximum value nor a minimum value.",
        },
      ],
    },
    {
      n: 2,
      ask: "Find the maximum and minimum values, if any, of the following functions given by",
      topic: "Largest and smallest",
      parts: [
        {
          label: "(i)",
          ask: x`$f(x) = |x+2|-1$`,
          story: graph.two.i,
          ways: [
            range(
              [
                "Look at the absolute value",
                x`An absolute value is never negative.
$$|x+2| \ge 0$$
$$|x+2|-1 \ge -1$$`,
                -5,
              ],
              [
                "Where is it equal to −1?",
                x`$$x+2 = 0\ \Rightarrow\ x = -2$$
So the minimum value is $-1$.`,
                -2,
              ],
              [
                "Is there a maximum?",
                x`Both arms of the V go up without end. So there is no maximum value.`,
                1,
              ],
            ),
          ],
          answer: x`Minimum value $-1$ at $x = -2$. No maximum value.`,
        },
        {
          label: "(ii)",
          ask: x`$g(x) = -|x+1|+3$`,
          story: graph.two.ii,
          ways: [
            range(
              [
                "Look at the absolute value",
                x`$$|x+1| \ge 0\ \Rightarrow\ -|x+1| \le 0$$
$$-|x+1|+3 \le 3$$`,
                -4,
              ],
              [
                "Where is it equal to 3?",
                x`$$x+1 = 0\ \Rightarrow\ x = -1$$
So the maximum value is 3. Both arms go down without end, so there is no minimum value.`,
                -1,
              ],
            ),
          ],
          answer: x`Maximum value $3$ at $x = -1$. No minimum value.`,
        },
        {
          label: "(iii)",
          ask: x`$h(x) = \sin(2x)+5$`,
          story: graph.two.iii,
          ways: [
            range(
              [
                "Range of the sine",
                x`The sine of any angle lies between $-1$ and $1$.
$$-1 \le \sin 2x \le 1$$`,
                0,
              ],
              [
                "Add 5",
                x`$$-1+5 \le \sin 2x+5 \le 1+5$$
$$4 \le h(x) \le 6$$`,
                PI / 4,
              ],
              [
                "Check that both values are reached",
                x`$\sin 2x = 1$ at $x = \dfrac{\pi}{4}$, and $\sin 2x = -1$ at $x = \dfrac{3\pi}{4}$. So the maximum is 6 and the minimum is 4.`,
                (3 * PI) / 4,
              ],
            ),
          ],
          answer: x`Minimum value $4$, maximum value $6$.`,
        },
        {
          label: "(iv)",
          ask: x`$f(x) = |\sin 4x+3|$`,
          story: graph.two.iv,
          ways: [
            range(
              ["Range of the sine", x`$$-1 \le \sin 4x \le 1$$`, 0],
              [
                "Add 3",
                x`$$2 \le \sin 4x+3 \le 4$$
All these numbers are positive. So the absolute value changes nothing.`,
                PI / 8,
              ],
              [
                "Read the result",
                x`$$2 \le |\sin 4x+3| \le 4$$
The value 4 is reached at $x = \dfrac{\pi}{8}$ and the value 2 at $x = \dfrac{3\pi}{8}$.`,
                (3 * PI) / 8,
              ],
            ),
          ],
          answer: x`Minimum value $2$, maximum value $4$.`,
        },
        {
          label: "(v)",
          ask: x`$h(x) = x+1,\ x\in(-1,1)$`,
          story: graph.two.v,
          ways: [
            range(
              [
                "Look at the interval",
                x`The round brackets mean that $-1$ and $1$ do **not** belong to the interval.
$$-1 < x < 1$$`,
                -0.8,
              ],
              [
                "Add 1",
                x`$$0 < x+1 < 2$$
$h(x)$ comes as close as we like to 0 and to 2, but it never reaches them.`,
                0.9,
              ],
              [
                "Conclusion",
                x`For each point we can find another one that is still nearer to the end. So there is no largest and no smallest value.`,
                0.98,
              ],
            ),
          ],
          answer: "Neither a maximum value nor a minimum value.",
        },
      ],
    },
    {
      n: 3,
      ask: "Find the local maxima and local minima, if any, of the following functions. Find also the local maximum and the local minimum values, as the case may be:",
      topic: "Hills and valleys",
      parts: [
        {
          label: "(i)",
          ask: x`$f(x) = x^2$`,
          story: graph.three.i,
          ways: [
            second(
              ["Solve f′(x) = 0", x`$$f'(x) = 2x = 0\ \Rightarrow\ x = 0$$`, 0],
              [
                "Use f″(x)",
                x`$$f''(x) = 2 > 0$$
So $x = 0$ is a point of local minimum.`,
                0,
              ],
              ["Find the value", x`$$f(0) = 0^2 = 0$$`, 0],
            ),
            first(
              ["Solve f′(x) = 0", x`$$f'(x) = 2x = 0\ \Rightarrow\ x = 0$$`, 0],
              [
                "Look at the sign on both sides",
                x`- Left, $x < 0$: $f'(x) = 2x < 0$
- Right, $x > 0$: $f'(x) = 2x > 0$
The sign changes from $-$ to $+$. So it is a local minimum with the value $f(0) = 0$.`,
                1,
              ],
            ),
          ],
          answer: x`Local minimum at $x = 0$, local minimum value $0$.`,
        },
        {
          label: "(ii)",
          ask: x`$g(x) = x^3-3x$`,
          story: graph.three.ii,
          ways: [
            second(
              [
                "Solve g′(x) = 0",
                x`$$g'(x) = 3x^2-3 = 3(x-1)(x+1)$$
$$g'(x) = 0\ \Rightarrow\ x = 1\ \text{ or }\ x = -1$$`,
                -1.6,
              ],
              [
                "Use g″(x)",
                x`$$g''(x) = 6x$$
- $g''(1) = 6 > 0$, so $x = 1$ is a local minimum.
- $g''(-1) = -6 < 0$, so $x = -1$ is a local maximum.`,
                -1,
              ],
              [
                "Find the values",
                x`$$g(1) = 1-3 = -2$$
$$g(-1) = -1+3 = 2$$`,
                1,
              ],
            ),
            first(
              [
                "Solve g′(x) = 0",
                x`$$g'(x) = 3(x-1)(x+1) = 0$$
$$x = 1\ \text{ or }\ x = -1$$`,
                -1,
              ],
              [
                "Look at the sign",
                x`| Interval | $g'(x)$ | Curve |
|---|---|---|
| $x < -1$ | $+$ | climbs |
| $-1 < x < 1$ | $-$ | falls |
| $x > 1$ | $+$ | climbs |`,
                0,
              ],
              [
                "Read the result",
                x`At $x = -1$ the sign goes from $+$ to $-$: local maximum, value 2. At $x = 1$ it goes from $-$ to $+$: local minimum, value $-2$.`,
                1,
              ],
            ),
          ],
          answer: x`Local minimum at $x = 1$, value $-2$. Local maximum at $x = -1$, value $2$.`,
        },
        {
          label: "(iii)",
          ask: x`$h(x) = \sin x+\cos x,\ 0 < x < \dfrac{\pi}{2}$`,
          story: graph.three.iii,
          ways: [
            second(
              [
                "Solve h′(x) = 0",
                x`$$h'(x) = \cos x-\sin x = 0$$
$$\sin x = \cos x$$
$$\tan x = 1\ \Rightarrow\ x = \frac{\pi}{4}$$`,
                PI / 4,
              ],
              [
                "Use h″(x)",
                x`$$h''(x) = -\sin x-\cos x$$
$$h''\left(\frac{\pi}{4}\right) = -\frac{1}{\sqrt2}-\frac{1}{\sqrt2} = -\sqrt2 < 0$$
So it is a local maximum.`,
                PI / 4,
              ],
              [
                "Find the value",
                x`$$h\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$`,
                PI / 4,
              ],
            ),
          ],
          answer: x`Local maximum at $x = \dfrac{\pi}{4}$, value $\sqrt2$.`,
        },
        {
          label: "(iv)",
          ask: x`$f(x) = \sin x-\cos x,\ 0 < x < 2\pi$`,
          story: graph.three.iv,
          ways: [
            second(
              [
                "Solve f′(x) = 0",
                x`$$f'(x) = \cos x+\sin x = 0$$
$$\tan x = -1$$
The tangent is negative in the 2nd and in the 4th quadrant.
$$x = \frac{3\pi}{4}\ \text{ or }\ x = \frac{7\pi}{4}$$`,
                1,
              ],
              [
                "Use f″(x)",
                x`$$f''(x) = -\sin x+\cos x$$
- $f''\left(\dfrac{3\pi}{4}\right) = -\dfrac{1}{\sqrt2}-\dfrac{1}{\sqrt2} = -\sqrt2 < 0$: local maximum
- $f''\left(\dfrac{7\pi}{4}\right) = \dfrac{1}{\sqrt2}+\dfrac{1}{\sqrt2} = \sqrt2 > 0$: local minimum`,
                (3 * PI) / 4,
              ],
              [
                "Find the values",
                x`$$f\left(\frac{3\pi}{4}\right) = \frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$
$$f\left(\frac{7\pi}{4}\right) = -\frac{1}{\sqrt2}-\frac{1}{\sqrt2} = -\sqrt2$$`,
                (7 * PI) / 4,
              ],
            ),
          ],
          answer: x`Local maximum at $x = \dfrac{3\pi}{4}$, value $\sqrt2$. Local minimum at $x = \dfrac{7\pi}{4}$, value $-\sqrt2$.`,
        },
        {
          label: "(v)",
          ask: x`$f(x) = x^3-6x^2+9x+15$`,
          story: graph.three.v,
          ways: [
            second(
              [
                "Solve f′(x) = 0",
                x`$$f'(x) = 3x^2-12x+9$$
$$= 3(x^2-4x+3) = 3(x-1)(x-3)$$
$$x = 1\ \text{ or }\ x = 3$$`,
                0,
              ],
              [
                "Use f″(x)",
                x`$$f''(x) = 6x-12$$
- $f''(1) = -6 < 0$: local maximum
- $f''(3) = 6 > 0$: local minimum`,
                1,
              ],
              [
                "Find the values",
                x`$$f(1) = 1-6+9+15 = 19$$
$$f(3) = 27-54+27+15 = 15$$`,
                3,
              ],
            ),
            first(
              ["Solve f′(x) = 0", x`$$f'(x) = 3(x-1)(x-3) = 0$$`, 1],
              [
                "Look at the sign",
                x`| Interval | $f'(x)$ | Curve |
|---|---|---|
| $x < 1$ | $+$ | climbs |
| $1 < x < 3$ | $-$ | falls |
| $x > 3$ | $+$ | climbs |
So $x = 1$ is a local maximum with $f(1) = 19$, and $x = 3$ is a local minimum with $f(3) = 15$.`,
                2,
              ],
            ),
          ],
          answer: x`Local maximum at $x = 1$, value $19$. Local minimum at $x = 3$, value $15$.`,
        },
        {
          label: "(vi)",
          ask: x`$g(x) = \dfrac{x}{2}+\dfrac{2}{x},\ x > 0$`,
          story: graph.three.vi,
          ways: [
            second(
              [
                "Solve g′(x) = 0",
                x`$$g'(x) = \frac12-\frac{2}{x^2} = 0$$
$$x^2 = 4\ \Rightarrow\ x = \pm 2$$
Only $x = 2$ is allowed, because $x > 0$.`,
                2,
              ],
              [
                "Use g″(x)",
                x`$$g''(x) = \frac{4}{x^3}$$
$$g''(2) = \frac48 = \frac12 > 0$$
So it is a local minimum.`,
                2,
              ],
              ["Find the value", x`$$g(2) = \frac22+\frac22 = 2$$`, 2],
            ),
          ],
          answer: x`Local minimum at $x = 2$, value $2$.`,
        },
        {
          label: "(vii)",
          ask: x`$g(x) = \dfrac{1}{x^2+2}$`,
          story: graph.three.vii,
          ways: [
            first(
              [
                "Solve g′(x) = 0",
                x`$$g'(x) = \frac{-2x}{(x^2+2)^2} = 0\ \Rightarrow\ x = 0$$`,
                0,
              ],
              [
                "Look at the sign on both sides",
                x`The lower part is a square, so it is positive. Only $-2x$ decides the sign.
- $x < 0$: $g'(x) > 0$
- $x > 0$: $g'(x) < 0$
The sign goes from $+$ to $-$. So it is a local maximum.`,
                -1,
              ],
              ["Find the value", x`$$g(0) = \frac{1}{0+2} = \frac12$$`, 0],
            ),
            way(
              "Read the expression",
              "A fraction with a fixed top is largest when its bottom is smallest.",
              [
                "Find the smallest bottom",
                x`$$x^2 \ge 0\ \Rightarrow\ x^2+2 \ge 2$$
The bottom is smallest at $x = 0$. There it is 2.`,
                0,
              ],
              [
                "Read the result",
                x`$$\frac{1}{x^2+2} \le \frac12$$
So the largest value is $\dfrac12$, at $x = 0$.`,
                0,
              ],
            ),
          ],
          answer: x`Local maximum at $x = 0$, value $\dfrac12$.`,
        },
        {
          label: "(viii)",
          ask: x`$f(x) = x\sqrt{1-x},\ 0 < x < 1$`,
          story: graph.three.viii,
          ways: [
            first(
              [
                "Differentiate with the product rule",
                x`$$f'(x) = \sqrt{1-x}+x\cdot\frac{-1}{2\sqrt{1-x}}$$
$$= \frac{2(1-x)-x}{2\sqrt{1-x}} = \frac{2-3x}{2\sqrt{1-x}}$$`,
                0.3,
              ],
              [
                "Solve f′(x) = 0",
                x`$$2-3x = 0\ \Rightarrow\ x = \frac23$$`,
                2 / 3,
              ],
              [
                "Look at the sign",
                x`The bottom $2\sqrt{1-x}$ is positive. So $2-3x$ decides the sign: $+$ before $\dfrac23$ and $-$ after it. It is a local maximum.`,
                0.85,
              ],
              [
                "Find the value",
                x`$$f\left(\frac23\right) = \frac23\sqrt{\frac13} = \frac{2}{3\sqrt3} = \frac{2\sqrt3}{9}$$`,
                2 / 3,
              ],
            ),
          ],
          answer: x`Local maximum at $x = \dfrac23$, value $\dfrac{2\sqrt3}{9}$.`,
        },
      ],
    },
    {
      n: 4,
      ask: "Prove that the following functions do not have maxima or minima:",
      topic: "No turning point",
      parts: [
        {
          label: "(i)",
          ask: x`$f(x) = e^x$`,
          story: graph.four.i,
          ways: [
            slope(
              ["Differentiate", x`$$f'(x) = e^x$$`, -1],
              [
                "Can it be zero?",
                x`A power of $e$ is always positive.
$$e^x > 0\ \text{ for all } x\in\mathbf{R}$$
So $f'(x) = 0$ has no solution.`,
                1,
              ],
              [
                "Conclusion",
                x`At a maximum or a minimum the derivative must be zero. There is no such point, so there are no maxima or minima.`,
                2,
              ],
            ),
          ],
          answer: x`$e^x$ has no maxima or minima. (Proved)`,
        },
        {
          label: "(ii)",
          ask: x`$g(x) = \log x$`,
          story: graph.four.ii,
          ways: [
            slope(
              ["Differentiate", x`$$g'(x) = \frac1x,\qquad x > 0$$`, 1],
              [
                "Can it be zero?",
                x`For $x > 0$ the fraction $\dfrac1x$ is always positive. It is never zero.`,
                4,
              ],
              [
                "Conclusion",
                x`There is no critical point, so $\log x$ has no maxima or minima. It only climbs.`,
                8,
              ],
            ),
          ],
          answer: x`$\log x$ has no maxima or minima. (Proved)`,
        },
        {
          label: "(iii)",
          ask: x`$h(x) = x^3+x^2+x+1$`,
          story: graph.four.iii,
          ways: [
            slope(
              ["Differentiate", x`$$h'(x) = 3x^2+2x+1$$`, -1.5],
              [
                "Try to solve h′(x) = 0",
                x`Use the discriminant $b^2-4ac$ of $3x^2+2x+1 = 0$.
$$2^2-4\times 3\times 1 = 4-12 = -8 < 0$$
So there is no real solution.`,
                0,
              ],
              [
                "Conclusion",
                x`The slope is never zero, for any real $x$. So $h$ has no maxima or minima.`,
                1,
              ],
            ),
          ],
          answer: x`$x^3+x^2+x+1$ has no maxima or minima. (Proved)`,
        },
      ],
    },
    {
      n: 5,
      ask: "Find the absolute maximum value and the absolute minimum value of the following functions in the given intervals:",
      topic: "Closed interval",
      parts: [
        {
          label: "(i)",
          ask: x`$f(x) = x^3,\ x\in[-2,2]$`,
          story: graph.five.i,
          ways: [
            closed(
              [
                "Find the critical points",
                x`$$f'(x) = 3x^2 = 0\ \Rightarrow\ x = 0$$`,
                0,
              ],
              [
                "Find the values",
                x`$$f(-2) = -8$$
$$f(0) = 0$$
$$f(2) = 8$$`,
                -2,
              ],
              [
                "Compare",
                x`The largest value is 8, at $x = 2$. The smallest value is $-8$, at $x = -2$.`,
                2,
              ],
            ),
          ],
          answer: x`Absolute minimum value $-8$, absolute maximum value $8$.`,
        },
        {
          label: "(ii)",
          ask: x`$f(x) = \sin x+\cos x,\ x\in[0,\pi]$`,
          story: graph.five.ii,
          ways: [
            closed(
              [
                "Find the critical points",
                x`$$f'(x) = \cos x-\sin x = 0$$
$$\tan x = 1\ \Rightarrow\ x = \frac{\pi}{4}$$`,
                PI / 4,
              ],
              [
                "Find the values",
                x`$$f(0) = 0+1 = 1$$
$$f\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$
$$f(\pi) = 0-1 = -1$$`,
                0,
              ],
              [
                "Compare",
                x`The largest value is $\sqrt2$ and the smallest value is $-1$.`,
                PI,
              ],
            ),
          ],
          answer: x`Absolute minimum value $-1$, absolute maximum value $\sqrt2$.`,
        },
        {
          label: "(iii)",
          ask: x`$f(x) = 4x-\dfrac12x^2,\ x\in\left[-2,\dfrac92\right]$`,
          story: graph.five.iii,
          ways: [
            closed(
              [
                "Find the critical points",
                x`$$f'(x) = 4-x = 0\ \Rightarrow\ x = 4$$`,
                4,
              ],
              [
                "Find the values",
                x`$$f(-2) = -8-\frac12\cdot 4 = -10$$
$$f(4) = 16-\frac12\cdot 16 = 8$$
$$f\left(\frac92\right) = 18-\frac12\cdot\frac{81}{4}$$
$$= 18-\frac{81}{8} = 7.875$$`,
                4.5,
              ],
              [
                "Compare",
                x`The largest value is 8, at $x = 4$. The smallest value is $-10$, at $x = -2$.`,
                -2,
              ],
            ),
          ],
          answer: x`Absolute minimum value $-10$, absolute maximum value $8$.`,
        },
        {
          label: "(iv)",
          ask: x`$f(x) = (x-1)^2+3,\ x\in[-3,1]$`,
          story: graph.five.iv,
          ways: [
            closed(
              [
                "Find the critical points",
                x`$$f'(x) = 2(x-1) = 0\ \Rightarrow\ x = 1$$
This is also an end point of the interval.`,
                1,
              ],
              [
                "Find the values",
                x`$$f(-3) = (-4)^2+3 = 16+3 = 19$$
$$f(1) = 0^2+3 = 3$$`,
                -3,
              ],
              [
                "Compare",
                x`The largest value is 19 and the smallest value is 3.
**Note:** some prints of the answer list in the book give these two numbers in the wrong order. The graph shows the correct order.`,
                1,
              ],
            ),
          ],
          answer: x`Absolute minimum value $3$, absolute maximum value $19$.`,
        },
      ],
    },
    {
      n: 6,
      ask: x`Find the maximum profit that a company can make, if the profit function is given by $p(x) = 41-72x-18x^2$`,
      topic: "Profit",
      story: graph.profit,
      ways: [
        second(
          [
            "Differentiate",
            x`$$p'(x) = -72-36x$$
$$p''(x) = -36$$`,
            -4,
          ],
          [
            "Solve p′(x) = 0",
            x`$$-72-36x = 0$$
$$x = -\frac{72}{36} = -2$$`,
            -2,
          ],
          [
            "Check",
            x`$p''(-2) = -36 < 0$, so the profit is largest at $x = -2$.`,
            -2,
          ],
          [
            "Find the profit",
            x`$$p(-2) = 41-72(-2)-18(-2)^2$$
$$= 41+144-72 = 113$$`,
            -2,
          ],
        ),
        way(
          "Complete the square",
          "Write the profit as a fixed number minus a square. The square can only make it smaller.",
          ["Take −18 outside", x`$$p(x) = 41-18(x^2+4x)$$`, -4],
          [
            "Complete the square",
            x`$$x^2+4x = (x+2)^2-4$$
$$p(x) = 41-18(x+2)^2+72$$
$$= 113-18(x+2)^2$$`,
            -3,
          ],
          [
            "Read the result",
            x`$18(x+2)^2$ is never negative. So $p(x) \le 113$, and the value 113 is reached at $x = -2$.`,
            -2,
          ],
        ),
      ],
      answer: x`The maximum profit is $113$.`,
    },
    {
      n: 7,
      ask: x`Find both the maximum value and the minimum value of $3x^4-8x^3+12x^2-48x+25$ on the interval $[0,3]$.`,
      topic: "Closed interval",
      story: graph.seven,
      ways: [
        closed(
          [
            "Differentiate",
            x`$$f'(x) = 12x^3-24x^2+24x-48$$
$$= 12(x^3-2x^2+2x-4)$$`,
            0.5,
          ],
          [
            "Factorise",
            x`Group the terms.
$$x^3-2x^2+2x-4$$
$$= x^2(x-2)+2(x-2)$$
$$f'(x) = 12(x-2)(x^2+2)$$`,
            1.2,
          ],
          [
            "Solve f′(x) = 0",
            x`$x^2+2$ is always positive. So only $x = 2$ is left.`,
            2,
          ],
          [
            "Find the values",
            x`$$f(0) = 25$$
$$f(2) = 48-64+48-96+25 = -39$$
$$f(3) = 243-216+108-144+25 = 16$$`,
            3,
          ],
          [
            "Compare",
            x`The largest value is 25, at $x = 0$. The smallest value is $-39$, at $x = 2$.`,
            2,
          ],
        ),
      ],
      answer: x`Maximum value $25$ at $x = 0$, minimum value $-39$ at $x = 2$.`,
    },
    {
      n: 8,
      ask: x`At what points in the interval $[0,2\pi]$ does the function $\sin 2x$ attain its maximum value?`,
      topic: "Sine",
      story: graph.eight,
      ways: [
        closed(
          [
            "Solve f′(x) = 0",
            x`$$f'(x) = 2\cos 2x = 0$$
$$2x = \frac{\pi}{2},\ \frac{3\pi}{2},\ \frac{5\pi}{2},\ \frac{7\pi}{2}$$
$$x = \frac{\pi}{4},\ \frac{3\pi}{4},\ \frac{5\pi}{4},\ \frac{7\pi}{4}$$`,
            PI / 4,
          ],
          [
            "Find the values",
            x`$$f\left(\frac{\pi}{4}\right) = f\left(\frac{5\pi}{4}\right) = 1$$
$$f\left(\frac{3\pi}{4}\right) = f\left(\frac{7\pi}{4}\right) = -1$$
$$f(0) = f(2\pi) = 0$$`,
            (3 * PI) / 4,
          ],
          [
            "Compare",
            x`The largest value is 1. It is reached two times.`,
            (5 * PI) / 4,
          ],
        ),
        way(
          "Range of the sine",
          "The sine is never more than 1. So only ask where it is equal to 1.",
          ["Largest value", x`$$\sin 2x \le 1$$`, 0.4],
          [
            "Where is sin 2x = 1?",
            x`If $x$ goes from 0 to $2\pi$, then $2x$ goes from 0 to $4\pi$. There the sine is 1 at
$$2x = \frac{\pi}{2}\ \text{ and }\ 2x = \frac{5\pi}{2}$$
$$x = \frac{\pi}{4}\ \text{ and }\ x = \frac{5\pi}{4}$$`,
            (5 * PI) / 4,
          ],
        ),
      ],
      answer: x`At $x = \dfrac{\pi}{4}$ and $x = \dfrac{5\pi}{4}$.`,
    },
    {
      n: 9,
      ask: x`What is the maximum value of the function $\sin x+\cos x$?`,
      topic: "Sine and cosine",
      story: graph.nine,
      ways: [
        way(
          "One sine",
          "Join the sine and the cosine into one single sine.",
          [
            "Take √2 outside",
            x`$$\sin x+\cos x$$
$$= \sqrt2\left(\frac{1}{\sqrt2}\sin x+\frac{1}{\sqrt2}\cos x\right)$$`,
            0,
          ],
          [
            "Use sin (A + B)",
            x`$\dfrac{1}{\sqrt2}$ is both $\cos\dfrac{\pi}{4}$ and $\sin\dfrac{\pi}{4}$.
$$= \sqrt2\,\sin\left(x+\frac{\pi}{4}\right)$$`,
            0.4,
          ],
          [
            "Read the result",
            x`A sine is never more than 1. So the largest value is $\sqrt2\times 1 = \sqrt2$, for example at $x = \dfrac{\pi}{4}$.`,
            PI / 4,
          ],
        ),
        second(
          [
            "Solve f′(x) = 0",
            x`$$f'(x) = \cos x-\sin x = 0$$
$$\tan x = 1\ \Rightarrow\ x = \frac{\pi}{4},\ \frac{5\pi}{4},\ \dots$$`,
            PI / 4,
          ],
          [
            "Use f″(x)",
            x`$$f''(x) = -\sin x-\cos x$$
It is negative at $x = \dfrac{\pi}{4}$, so this is a maximum.`,
            PI / 4,
          ],
          [
            "Find the value",
            x`$$f\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt2}+\frac{1}{\sqrt2} = \sqrt2$$`,
            PI / 4,
          ],
        ),
      ],
      answer: x`The maximum value is $\sqrt2$.`,
    },
    {
      n: 10,
      ask: x`Find the maximum value of $2x^3-24x+107$ in the interval $[1,3]$. Find the maximum value of the same function in $[-3,-1]$.`,
      topic: "Two intervals",
      parts: [
        {
          label: "In [1, 3]",
          ask: x`$2x^3-24x+107,\ x\in[1,3]$`,
          story: graph.tenA,
          ways: [
            closed(
              [
                "Solve f′(x) = 0",
                x`$$f'(x) = 6x^2-24 = 6(x-2)(x+2)$$
$$x = 2\ \text{ or }\ x = -2$$
Only $x = 2$ lies in $[1,3]$.`,
                2,
              ],
              [
                "Find the values",
                x`$$f(1) = 2-24+107 = 85$$
$$f(2) = 16-48+107 = 75$$
$$f(3) = 54-72+107 = 89$$`,
                1,
              ],
              [
                "Compare",
                x`The largest value is 89. It comes at the end point $x = 3$.`,
                3,
              ],
            ),
          ],
          answer: x`Maximum value $89$ at $x = 3$.`,
        },
        {
          label: "In [−3, −1]",
          ask: x`$2x^3-24x+107,\ x\in[-3,-1]$`,
          story: graph.tenB,
          ways: [
            closed(
              [
                "Critical point in this interval",
                x`$$6(x-2)(x+2) = 0$$
Now only $x = -2$ lies in $[-3,-1]$.`,
                -2,
              ],
              [
                "Find the values",
                x`$$f(-3) = -54+72+107 = 125$$
$$f(-2) = -16+48+107 = 139$$
$$f(-1) = -2+24+107 = 129$$`,
                -3,
              ],
              ["Compare", x`The largest value is 139, at $x = -2$.`, -2],
            ),
          ],
          answer: x`Maximum value $139$ at $x = -2$.`,
        },
      ],
    },
    {
      n: 11,
      ask: x`It is given that at $x = 1$, the function $x^4-62x^2+ax+9$ attains its maximum value, on the interval $[0,2]$. Find the value of $a$.`,
      topic: "Find a",
      story: graph.findTop,
      ways: [
        way(
          "Slope is zero at the maximum",
          "The maximum lies inside the interval. So the derivative must be zero there.",
          [
            "Use the condition",
            x`$x = 1$ lies inside $[0,2]$ and the function is largest there. So
$$f'(1) = 0$$`,
            70,
          ],
          [
            "Differentiate",
            x`$$f(x) = x^4-62x^2+ax+9$$
$$f'(x) = 4x^3-124x+a$$`,
            95,
          ],
          [
            "Put x = 1",
            x`$$4-124+a = 0$$
$$a = 120$$`,
            120,
          ],
          [
            "Check",
            x`$$f''(x) = 12x^2-124$$
$$f''(1) = 12-124 = -112 < 0$$
So it is a maximum. In the picture the top stands exactly over $x = 1$ for $a = 120$.`,
            120,
          ],
        ),
      ],
      answer: x`$a = 120$`,
    },
    {
      n: 12,
      ask: x`Find the maximum and minimum values of $x+\sin 2x$ on $[0,2\pi]$.`,
      topic: "Closed interval",
      story: graph.twelve,
      ways: [
        closed(
          ["Differentiate", x`$$f'(x) = 1+2\cos 2x$$`, 0.5],
          [
            "Solve f′(x) = 0",
            x`$$\cos 2x = -\frac12$$
Here $2x$ lies between 0 and $4\pi$.
$$2x = \frac{2\pi}{3},\ \frac{4\pi}{3},\ \frac{8\pi}{3},\ \frac{10\pi}{3}$$
$$x = \frac{\pi}{3},\ \frac{2\pi}{3},\ \frac{4\pi}{3},\ \frac{5\pi}{3}$$`,
            PI / 3,
          ],
          [
            "Values at the critical points",
            x`$$f\left(\frac{\pi}{3}\right) = \frac{\pi}{3}+\frac{\sqrt3}{2} \approx 1.91$$
$$f\left(\frac{2\pi}{3}\right) = \frac{2\pi}{3}-\frac{\sqrt3}{2} \approx 1.23$$
$$f\left(\frac{4\pi}{3}\right) = \frac{4\pi}{3}+\frac{\sqrt3}{2} \approx 5.05$$
$$f\left(\frac{5\pi}{3}\right) = \frac{5\pi}{3}-\frac{\sqrt3}{2} \approx 4.37$$`,
            (4 * PI) / 3,
          ],
          [
            "Values at the end points",
            x`$$f(0) = 0+\sin 0 = 0$$
$$f(2\pi) = 2\pi+\sin 4\pi = 2\pi \approx 6.28$$`,
            2 * PI,
          ],
          [
            "Compare",
            x`The largest value is $2\pi$ and the smallest value is 0. Both come at the end points.`,
            0,
          ],
        ),
      ],
      answer: x`Maximum value $2\pi$ at $x = 2\pi$, minimum value $0$ at $x = 0$.`,
    },
    {
      n: 13,
      ask: "Find two numbers whose sum is 24 and whose product is as large as possible.",
      topic: "Two numbers",
      story: shape.product24,
      ways: [
        optimum(
          [
            "Write with one letter",
            x`Let one number be $x$. The other one is $24-x$. Their product is
$$P = x(24-x) = 24x-x^2$$`,
            3,
          ],
          [
            "Solve P′(x) = 0",
            x`$$P'(x) = 24-2x = 0$$
$$x = 12$$`,
            8,
          ],
          [
            "Check",
            x`$$P''(x) = -2 < 0$$
So the product is largest at $x = 12$. The other number is $24-12 = 12$, and $P = 144$.`,
            12,
          ],
        ),
        way(
          "Complete the square",
          "Write the product as a fixed number minus a square.",
          [
            "Complete the square",
            x`$$24x-x^2 = 144-(x^2-24x+144)$$
$$P = 144-(x-12)^2$$`,
            5,
          ],
          [
            "Read the result",
            x`The square is never negative. So $P$ is never more than 144, and it is 144 only at $x = 12$. In the picture the rectangle is then a square.`,
            12,
          ],
        ),
      ],
      answer: x`The numbers are $12$ and $12$.`,
    },
    {
      n: 14,
      ask: x`Find two positive numbers $x$ and $y$ such that $x+y = 60$ and $xy^3$ is maximum.`,
      topic: "Two numbers",
      story: shape.product60,
      ways: [
        way(
          "Derivative with one letter",
          "Replace $x$ by $60-y$, so that only $y$ is left. Then use the first derivative.",
          [
            "Write with one letter",
            x`$$x = 60-y$$
$$P = xy^3 = (60-y)y^3 = 60y^3-y^4$$`,
            40,
          ],
          [
            "Differentiate",
            x`$$\frac{dP}{dy} = 180y^2-4y^3 = 4y^2(45-y)$$`,
            30,
          ],
          [
            "Solve dP/dy = 0",
            x`$$4y^2(45-y) = 0\ \Rightarrow\ y = 0\ \text{ or }\ y = 45$$
$y$ must be positive, so $y = 45$ and $x = 60-45 = 15$.`,
            15,
          ],
          [
            "Check",
            x`$4y^2$ is positive. So $\dfrac{dP}{dy}$ is $+$ for $y < 45$ and $-$ for $y > 45$. It is a maximum.`,
            15,
          ],
        ),
      ],
      answer: x`$x = 15$ and $y = 45$`,
    },
    {
      n: 15,
      ask: x`Find two positive numbers $x$ and $y$ such that their sum is 35 and the product $x^2y^5$ is a maximum.`,
      topic: "Two numbers",
      story: shape.product35,
      ways: [
        way(
          "Derivative with one letter",
          "Replace $y$ by $35-x$, so that only $x$ is left. Then use the first derivative.",
          [
            "Write with one letter",
            x`$$y = 35-x$$
$$P = x^2(35-x)^5$$`,
            24,
          ],
          [
            "Differentiate with the product rule",
            x`$$\frac{dP}{dx} = 2x(35-x)^5-5x^2(35-x)^4$$`,
            18,
          ],
          [
            "Take out the common factors",
            x`$$\frac{dP}{dx} = x(35-x)^4\,[2(35-x)-5x]$$
$$= x(35-x)^4(70-7x)$$
$$= 7x(35-x)^4(10-x)$$`,
            14,
          ],
          [
            "Solve dP/dx = 0",
            x`$x$ and $35-x$ are positive, so only the last bracket can be zero.
$$x = 10,\qquad y = 35-10 = 25$$`,
            10,
          ],
          [
            "Check",
            x`For $x < 10$ the derivative is $+$, for $x > 10$ it is $-$. So it is a maximum.`,
            10,
          ],
        ),
      ],
      answer: x`$x = 10$ and $y = 25$`,
    },
    {
      n: 16,
      ask: "Find two positive numbers whose sum is 16 and the sum of whose cubes is minimum.",
      topic: "Two numbers",
      story: shape.cubes16,
      ways: [
        optimum(
          [
            "Write with one letter",
            x`Let the numbers be $x$ and $16-x$.
$$S = x^3+(16-x)^3$$`,
            3,
          ],
          ["Differentiate", x`$$S'(x) = 3x^2-3(16-x)^2$$`, 5],
          [
            "Solve S′(x) = 0",
            x`$$x^2 = (16-x)^2$$
$$x^2 = 256-32x+x^2$$
$$32x = 256\ \Rightarrow\ x = 8$$`,
            8,
          ],
          [
            "Check",
            x`$$S''(x) = 6x+6(16-x) = 96 > 0$$
So the sum of the cubes is smallest at $x = 8$. The other number is $16-8 = 8$.`,
            8,
          ],
        ),
      ],
      answer: x`The numbers are $8$ and $8$.`,
    },
    {
      n: 17,
      ask: "A square piece of tin of side 18 cm is to be made into a box without top, by cutting a square from each corner and folding up the flaps to form the box. What should be the side of the square to be cut off so that the volume of the box is the maximum possible.",
      topic: "Open box",
      story: shape.box18,
      solid: models.box18,
      ways: [
        optimum(
          [
            "Name the lengths",
            x`Let the side of each cut square be $x$ cm. After folding:
- the height of the box is $x$
- each side of the base is $18-2x$, because $x$ is cut off at both ends`,
            1,
          ],
          ["Write the volume", x`$$V = x(18-2x)^2,\qquad 0 < x < 9$$`, 2],
          [
            "Differentiate",
            x`$$V'(x) = (18-2x)^2+x\cdot 2(18-2x)(-2)$$
$$= (18-2x)(18-2x-4x)$$
$$= (18-2x)(18-6x)$$`,
            2.5,
          ],
          [
            "Solve V′(x) = 0",
            x`$$x = 9\ \text{ or }\ x = 3$$
At $x = 9$ nothing is left for the base. So $x = 3$.`,
            3,
          ],
          [
            "Check",
            x`$$V'(x) = 324-144x+12x^2$$
$$V''(x) = 24x-144$$
$$V''(3) = 72-144 = -72 < 0$$
So it is a maximum. The box is $12\times 12\times 3$ cm and holds 432 cm³.`,
            3,
          ],
        ),
      ],
      answer: "The side of the square to be cut off is 3 cm.",
    },
    {
      n: 18,
      ask: "A rectangular sheet of tin 45 cm by 24 cm is to be made into a box without top, by cutting off square from each corner and folding up the flaps. What should be the side of the square to be cut off so that the volume of the box is maximum?",
      topic: "Open box",
      story: shape.box45,
      solid: models.box45,
      ways: [
        optimum(
          [
            "Name the lengths",
            x`Let the side of each cut square be $x$ cm. Then the box has
$$\text{length} = 45-2x$$
$$\text{breadth} = 24-2x$$
$$\text{height} = x$$`,
            1.5,
          ],
          [
            "Write the volume",
            x`$$V = x(45-2x)(24-2x)$$
$$= 4x^3-138x^2+1080x$$`,
            3,
          ],
          [
            "Differentiate and factorise",
            x`$$V'(x) = 12x^2-276x+1080$$
$$= 12(x^2-23x+90)$$
$$= 12(x-18)(x-5)$$`,
            4,
          ],
          [
            "Solve V′(x) = 0",
            x`$$x = 18\ \text{ or }\ x = 5$$
$x = 18$ is not possible, because the breadth is only 24 cm and $24-36$ is negative. So $x = 5$.`,
            5,
          ],
          [
            "Check",
            x`$$V''(x) = 24x-276$$
$$V''(5) = 120-276 = -156 < 0$$
So it is a maximum. The box is $35\times 14\times 5$ cm and holds 2450 cm³.`,
            5,
          ],
        ),
      ],
      answer: "The side of the square to be cut off is 5 cm.",
    },
    {
      n: 19,
      ask: "Show that of all the rectangles inscribed in a given fixed circle, the square has the maximum area.",
      topic: "Rectangle in a circle",
      story: shape.inCircle,
      ways: [
        way(
          "Use the angle",
          "Describe the rectangle with the angle θ between its diagonal and its length.",
          [
            "Name the lengths",
            x`Let the radius of the circle be $r$. The diagonal of the rectangle is the diameter $2r$. With the angle $\theta$:
$$\text{length} = 2r\cos\theta,\qquad \text{breadth} = 2r\sin\theta$$`,
            15,
          ],
          [
            "Write the area",
            x`$$A = 2r\cos\theta\cdot 2r\sin\theta$$
$$= 2r^2\sin 2\theta$$`,
            30,
          ],
          [
            "Find the largest value",
            x`$$\frac{dA}{d\theta} = 4r^2\cos 2\theta = 0$$
$$2\theta = \frac{\pi}{2}\ \Rightarrow\ \theta = \frac{\pi}{4}$$
$$\frac{d^2A}{d\theta^2} = -8r^2\sin 2\theta = -8r^2 < 0$$
So it is a maximum.`,
            45,
          ],
          [
            "Compare the sides",
            x`At $\theta = \dfrac{\pi}{4}$:
$$\text{length} = 2r\cdot\frac{1}{\sqrt2} = \sqrt2\,r$$
$$\text{breadth} = 2r\cdot\frac{1}{\sqrt2} = \sqrt2\,r$$
Both are equal. So the rectangle is a square.`,
            45,
          ],
        ),
        way(
          "Use the sides",
          "Use the Pythagoras theorem. Work with the square of the area, so that there is no root.",
          [
            "Relation of the sides",
            x`Let the sides be $x$ and $y$.
$$x^2+y^2 = (2r)^2 = 4r^2$$
$$y^2 = 4r^2-x^2$$`,
            15,
          ],
          [
            "Square of the area",
            x`$A$ is largest when $A^2$ is largest.
$$A^2 = x^2y^2 = 4r^2x^2-x^4$$`,
            30,
          ],
          [
            "Solve and check",
            x`$$\frac{d}{dx}(A^2) = 8r^2x-4x^3$$
$$= 4x(2r^2-x^2) = 0$$
$$x^2 = 2r^2$$
$$\frac{d^2}{dx^2}(A^2) = 8r^2-12x^2 = -16r^2 < 0$$
So it is a maximum.`,
            45,
          ],
          [
            "Find y",
            x`$$y^2 = 4r^2-2r^2 = 2r^2$$
So $x = y = \sqrt2\,r$. The rectangle is a square.`,
            45,
          ],
        ),
      ],
      answer: "The square has the maximum area. (Proved)",
    },
    {
      n: 20,
      ask: "Show that the right circular cylinder of given surface and maximum volume is such that its height is equal to the diameter of the base.",
      topic: "Cylinder",
      story: shape.tin,
      solid: models.tin,
      ways: [
        optimum(
          [
            "What is fixed",
            x`Let the radius be $r$, the height $h$ and the given total surface $S$.
$$S = 2\pi r^2+2\pi rh$$
$$h = \frac{S-2\pi r^2}{2\pi r}$$
(The picture uses $S = 150\pi$ cm².)`,
            2.6,
          ],
          [
            "Write the volume with r only",
            x`$$V = \pi r^2h = \pi r^2\cdot\frac{S-2\pi r^2}{2\pi r}$$
$$= \frac12\left(Sr-2\pi r^3\right)$$`,
            3.5,
          ],
          [
            "Solve dV/dr = 0",
            x`$$\frac{dV}{dr} = \frac12\left(S-6\pi r^2\right) = 0$$
$$S = 6\pi r^2$$`,
            5,
          ],
          [
            "Check",
            x`$$\frac{d^2V}{dr^2} = -6\pi r < 0$$
So the volume is a maximum.`,
            5,
          ],
          [
            "Find the height",
            x`$$h = \frac{6\pi r^2-2\pi r^2}{2\pi r} = \frac{4\pi r^2}{2\pi r} = 2r$$
$2r$ is the diameter of the base.`,
            5,
          ],
        ),
      ],
      answer: x`For the maximum volume $h = 2r$, so the height is equal to the diameter of the base. (Proved)`,
    },
    {
      n: 21,
      ask: "Of all the closed cylindrical cans (right circular), of a given volume of 100 cubic centimetres, find the dimensions of the can which has the minimum surface area?",
      topic: "Can",
      story: shape.drink,
      solid: models.drink,
      ways: [
        optimum(
          [
            "What is fixed",
            x`The volume is 100 cm³.
$$\pi r^2h = 100\ \Rightarrow\ h = \frac{100}{\pi r^2}$$`,
            1.6,
          ],
          [
            "Write the surface with r only",
            x`A closed can has two discs and one curved wall.
$$S = 2\pi r^2+2\pi rh$$
$$= 2\pi r^2+2\pi r\cdot\frac{100}{\pi r^2}$$
$$= 2\pi r^2+\frac{200}{r}$$`,
            2,
          ],
          [
            "Solve dS/dr = 0",
            x`$$\frac{dS}{dr} = 4\pi r-\frac{200}{r^2} = 0$$
$$r^3 = \frac{200}{4\pi} = \frac{50}{\pi}$$
$$r = \left(\frac{50}{\pi}\right)^{\frac13}$$`,
            2.52,
          ],
          [
            "Check",
            x`$$\frac{d^2S}{dr^2} = 4\pi+\frac{400}{r^3} > 0$$
So the surface is a minimum.`,
            2.52,
          ],
          [
            "Find the height",
            x`$$h = \frac{100}{\pi r^2} = \frac{100\,r}{\pi r^3} = \frac{100\,r}{50} = 2r$$
$$h = 2\left(\frac{50}{\pi}\right)^{\frac13}$$
That is about $r = 2.52$ cm and $h = 5.03$ cm.`,
            2.52,
          ],
        ),
      ],
      answer: x`Radius $\left(\dfrac{50}{\pi}\right)^{\frac13}$ cm and height $2\left(\dfrac{50}{\pi}\right)^{\frac13}$ cm`,
    },
    {
      n: 22,
      ask: "A wire of length 28 m is to be cut into two pieces. One of the pieces is to be made into a square and the other into a circle. What should be the length of the two pieces so that the combined area of the square and the circle is minimum?",
      topic: "Wire",
      story: shape.wire,
      ways: [
        optimum(
          [
            "Name the pieces",
            x`Let $x$ m be used for the square. Then $28-x$ m is left for the circle.
$$\text{side} = \frac{x}{4}$$
$$2\pi r = 28-x\ \Rightarrow\ r = \frac{28-x}{2\pi}$$`,
            6,
          ],
          [
            "Write the area",
            x`$$A = \left(\frac{x}{4}\right)^2+\pi\left(\frac{28-x}{2\pi}\right)^2$$
$$= \frac{x^2}{16}+\frac{(28-x)^2}{4\pi}$$`,
            10,
          ],
          [
            "Solve A′(x) = 0",
            x`$$A'(x) = \frac{x}{8}-\frac{28-x}{2\pi} = 0$$
$$\frac{x}{8} = \frac{28-x}{2\pi}$$
$$\pi x = 4(28-x)$$
$$x(\pi+4) = 112\ \Rightarrow\ x = \frac{112}{\pi+4}$$`,
            15.68,
          ],
          [
            "Check",
            x`$$A''(x) = \frac18+\frac{1}{2\pi} > 0$$
So the area is a minimum.`,
            15.68,
          ],
          [
            "Find the other piece",
            x`$$28-\frac{112}{\pi+4} = \frac{28\pi+112-112}{\pi+4} = \frac{28\pi}{\pi+4}$$
That is about 15.68 m for the square and 12.32 m for the circle.`,
            15.68,
          ],
        ),
      ],
      answer: x`Square: $\dfrac{112}{\pi+4}$ m, circle: $\dfrac{28\pi}{\pi+4}$ m`,
    },
    {
      n: 23,
      ask: x`Prove that the volume of the largest cone that can be inscribed in a sphere of radius $R$ is $\dfrac{8}{27}$ of the volume of the sphere.`,
      topic: "Cone in a sphere",
      story: shape.coneInBall,
      solid: models.coneInBall,
      ways: [
        optimum(
          [
            "Find the relation",
            x`Let the cone have the radius $r$ and the height $h$. The centre of the sphere is $h-R$ above the base. In the right triangle:
$$r^2+(h-R)^2 = R^2$$
$$r^2 = 2hR-h^2$$`,
            1.15,
          ],
          [
            "Write the volume with h only",
            x`$$V = \frac13\pi r^2h = \frac13\pi(2hR-h^2)h$$
$$= \frac{\pi}{3}\left(2Rh^2-h^3\right)$$`,
            1.2,
          ],
          [
            "Solve dV/dh = 0",
            x`$$\frac{dV}{dh} = \frac{\pi}{3}\left(4Rh-3h^2\right) = 0$$
$$h(4R-3h) = 0\ \Rightarrow\ h = \frac{4R}{3}$$`,
            1.333,
          ],
          [
            "Check",
            x`$$\frac{d^2V}{dh^2} = \frac{\pi}{3}(4R-6h)$$
At $h = \dfrac{4R}{3}$ it is $\dfrac{\pi}{3}(4R-8R) = -\dfrac{4\pi R}{3} < 0$. So it is a maximum.`,
            1.333,
          ],
          [
            "Find the volume",
            x`$$r^2 = 2R\cdot\frac{4R}{3}-\frac{16R^2}{9} = \frac{8R^2}{9}$$
$$V = \frac13\pi\cdot\frac{8R^2}{9}\cdot\frac{4R}{3} = \frac{8}{27}\cdot\frac43\pi R^3$$
The last factor $\dfrac43\pi R^3$ is the volume of the sphere.`,
            1.333,
          ],
        ),
      ],
      answer: x`Largest cone $= \dfrac{8}{27}$ of the volume of the sphere. (Proved)`,
    },
    {
      n: 24,
      ask: x`Show that the right circular cone of least curved surface and given volume has an altitude equal to $\sqrt2$ time the radius of the base.`,
      topic: "Cone",
      story: shape.tent,
      solid: models.tent,
      ways: [
        way(
          "Square of the surface",
          "The curved surface has a root. Its square has no root, and both are smallest at the same place.",
          [
            "What is fixed",
            x`Let the radius be $r$, the height $h$ and the given volume $V$.
$$V = \frac13\pi r^2h\ \Rightarrow\ h = \frac{3V}{\pi r^2}$$`,
            3.3,
          ],
          [
            "Square of the curved surface",
            x`$$S = \pi rl = \pi r\sqrt{r^2+h^2}$$
$$S^2 = \pi^2r^2(r^2+h^2) = \pi^2r^4+\pi^2r^2\cdot\frac{9V^2}{\pi^2r^4}$$
$$= \pi^2r^4+\frac{9V^2}{r^2}$$`,
            4,
          ],
          [
            "Set the derivative to zero",
            x`$$\frac{d}{dr}(S^2) = 4\pi^2r^3-\frac{18V^2}{r^3} = 0$$
$$2\pi^2r^6 = 9V^2$$`,
            5,
          ],
          [
            "Check",
            x`$$\frac{d^2}{dr^2}(S^2) = 12\pi^2r^2+\frac{54V^2}{r^4} > 0$$
So the surface is a minimum.`,
            5,
          ],
          [
            "Find the height",
            x`Put $V = \dfrac13\pi r^2h$, so $9V^2 = \pi^2r^4h^2$.
$$2\pi^2r^6 = \pi^2r^4h^2$$
$$h^2 = 2r^2\ \Rightarrow\ h = \sqrt2\,r$$`,
            5,
          ],
        ),
      ],
      answer: x`For the least curved surface $h = \sqrt2\,r$. (Proved)`,
    },
    {
      n: 25,
      ask: x`Show that the semi-vertical angle of the cone of the maximum volume and of given slant height is $\tan^{-1}\sqrt2$.`,
      topic: "Cone",
      story: shape.slant,
      solid: models.slant,
      ways: [
        way(
          "First derivative test",
          "Describe the cone with its semi-vertical angle α. The slant height stays fixed.",
          [
            "Name the lengths",
            x`Let the slant height be $l$ (fixed) and the semi-vertical angle $\alpha$.
$$r = l\sin\alpha,\qquad h = l\cos\alpha$$`,
            20,
          ],
          [
            "Write the volume",
            x`$$V = \frac13\pi r^2h = \frac{\pi l^3}{3}\sin^2\alpha\cos\alpha$$`,
            35,
          ],
          [
            "Differentiate",
            x`$$\frac{dV}{d\alpha} = \frac{\pi l^3}{3}\left(2\sin\alpha\cos^2\alpha-\sin^3\alpha\right)$$
$$= \frac{\pi l^3}{3}\sin\alpha\cos^2\alpha\left(2-\tan^2\alpha\right)$$`,
            45,
          ],
          [
            "Solve dV/dα = 0",
            x`$\sin\alpha$ and $\cos\alpha$ are not zero in a cone. So
$$\tan^2\alpha = 2\ \Rightarrow\ \tan\alpha = \sqrt2$$
$$\alpha = \tan^{-1}\sqrt2 \approx 54.7^\circ$$`,
            54.7,
          ],
          [
            "Check",
            x`If $\alpha$ is a little smaller, then $2-\tan^2\alpha > 0$. If it is a little larger, then $2-\tan^2\alpha < 0$. The sign goes from $+$ to $-$, so it is a maximum.`,
            54.7,
          ],
        ),
      ],
      answer: x`The semi-vertical angle is $\tan^{-1}\sqrt2$. (Proved)`,
    },
    {
      n: 26,
      ask: x`Show that semi-vertical angle of right circular cone of given surface area and maximum volume is $\sin^{-1}\left(\dfrac13\right)$.`,
      topic: "Cone",
      story: shape.surface,
      solid: models.surface,
      ways: [
        way(
          "Square of the volume",
          "The volume has a root. Its square has no root, and both are largest at the same place.",
          [
            "What is fixed",
            x`Let the given total surface be $S$, the radius $r$ and the slant height $l$.
$$S = \pi r^2+\pi rl\ \Rightarrow\ l = \frac{S}{\pi r}-r$$
(The picture uses $S = 144\pi$ cm².)`,
            4.4,
          ],
          [
            "Square of the volume",
            x`Use $h^2 = l^2-r^2$.
$$V^2 = \frac{\pi^2}{9}r^4(l^2-r^2)$$
$$l^2-r^2 = \frac{S^2}{\pi^2r^2}-\frac{2S}{\pi}$$
$$V^2 = \frac19\left(S^2r^2-2\pi Sr^4\right)$$`,
            5,
          ],
          [
            "Set the derivative to zero",
            x`$$\frac{d}{dr}(V^2) = \frac19\left(2S^2r-8\pi Sr^3\right) = 0$$
$$S = 4\pi r^2$$`,
            6,
          ],
          [
            "Check",
            x`$$\frac{d^2}{dr^2}(V^2) = \frac19\left(2S^2-24\pi Sr^2\right)$$
With $\pi r^2 = \dfrac{S}{4}$ this is $\dfrac19(2S^2-6S^2) = -\dfrac{4S^2}{9} < 0$. So it is a maximum.`,
            6,
          ],
          [
            "Find the angle",
            x`$$l = \frac{4\pi r^2}{\pi r}-r = 3r$$
$$\sin\alpha = \frac{r}{l} = \frac13$$
$$\alpha = \sin^{-1}\left(\frac13\right)$$`,
            6,
          ],
        ),
      ],
      answer: x`The semi-vertical angle is $\sin^{-1}\left(\dfrac13\right)$. (Proved)`,
    },
    {
      n: 27,
      ask: x`The point on the curve $x^2 = 2y$ which is nearest to the point $(0,5)$ is`,
      options: [x`$(2\sqrt2,4)$`, x`$(2\sqrt2,0)$`, x`$(0,0)$`, x`$(2,2)$`],
      topic: "Nearest point",
      story: shape.nearestPoint,
      ways: [
        optimum(
          [
            "Write the distance",
            x`Let $P(x,y)$ be a point on the curve and $d$ its distance from $(0,5)$.
$$d^2 = x^2+(y-5)^2$$
On the curve $x^2 = 2y$.
$$d^2 = 2y+(y-5)^2 = y^2-8y+25$$`,
            0.6,
          ],
          [
            "Find the smallest value",
            x`$d$ is smallest when $d^2$ is smallest.
$$\frac{d}{dy}(d^2) = 2y-8 = 0\ \Rightarrow\ y = 4$$
The second derivative is $2 > 0$, so it is a minimum.`,
            2,
          ],
          [
            "Find x",
            x`$$x^2 = 2\times 4 = 8$$
$$x = \pm 2\sqrt2$$
The nearest points are $(2\sqrt2,4)$ and $(-2\sqrt2,4)$. The first one is option (A).`,
            2 * SQRT2,
          ],
        ),
        way(
          "Test the options",
          "In a multiple choice question you can also compare the distances of the given points.",
          [
            "Is the point on the curve?",
            x`Check $x^2 = 2y$ for each option.
- (A): $8 = 2\cdot 4$, yes
- (B): $8 = 2\cdot 0$, no
- (C): $0 = 0$, yes
- (D): $4 = 2\cdot 2$, yes`,
            2,
          ],
          [
            "Compare the distances",
            x`$$\text{(A)}\ \sqrt{8+1} = 3$$
$$\text{(C)}\ \sqrt{0+25} = 5$$
$$\text{(D)}\ \sqrt{4+9} = \sqrt{13} \approx 3.6$$
Option (A) is the nearest.`,
            2 * SQRT2,
          ],
        ),
      ],
      answer: x`(A) $(2\sqrt2,4)$`,
    },
    {
      n: 28,
      ask: x`For all real values of $x$, the minimum value of $\dfrac{1-x+x^2}{1+x+x^2}$ is`,
      options: ["0", "1", "3", x`$\dfrac13$`],
      topic: "Fraction",
      story: graph.fraction,
      ways: [
        slope(
          [
            "Differentiate with the quotient rule",
            x`Let the top be $u = 1-x+x^2$ and the bottom $v = 1+x+x^2$.
$$u' = 2x-1,\qquad v' = 2x+1$$
$$f'(x) = \frac{v\,(2x-1)-u\,(2x+1)}{v^2}$$`,
            -3,
          ],
          [
            "Simplify the top",
            x`$$v\,(2x-1) = 2x^3+x^2+x-1$$
$$u\,(2x+1) = 2x^3-x^2+x+1$$
Subtract the second line from the first one.
$$f'(x) = \frac{2x^2-2}{v^2} = \frac{2(x-1)(x+1)}{(1+x+x^2)^2}$$`,
            0,
          ],
          [
            "Solve and check",
            x`$$f'(x) = 0\ \Rightarrow\ x = 1\ \text{ or }\ x = -1$$
At $x = 1$ the sign goes from $-$ to $+$, so it is a minimum. At $x = -1$ it goes from $+$ to $-$, so it is a maximum.`,
            1,
          ],
          [
            "Find the value",
            x`$$f(1) = \frac{1-1+1}{1+1+1} = \frac13$$
Far to the left and to the right the curve comes near to 1. So $\dfrac13$ is the smallest value of all.`,
            1,
          ],
        ),
      ],
      answer: x`(D) $\dfrac13$`,
    },
    {
      n: 29,
      ask: x`The maximum value of $[x(x-1)+1]^{\frac13},\ 0 \le x \le 1$ is`,
      options: [x`$\left(\dfrac13\right)^{\frac13}$`, x`$\dfrac12$`, "1", "0"],
      topic: "Cube root",
      story: graph.cubeRoot,
      ways: [
        closed(
          [
            "Differentiate",
            x`$$f(x) = (x^2-x+1)^{\frac13}$$
$$f'(x) = \frac{2x-1}{3(x^2-x+1)^{\frac23}}$$`,
            0.2,
          ],
          ["Solve f′(x) = 0", x`$$2x-1 = 0\ \Rightarrow\ x = \frac12$$`, 0.5],
          [
            "Find the values",
            x`$$f(0) = (1)^{\frac13} = 1$$
$$f\left(\frac12\right) = \left(\frac34\right)^{\frac13} \approx 0.909$$
$$f(1) = (1)^{\frac13} = 1$$`,
            0.5,
          ],
          [
            "Compare",
            x`The largest value is 1, at both end points. This is option (C).`,
            1,
          ],
        ),
      ],
      answer: "(C) 1",
    },
  ],
};
