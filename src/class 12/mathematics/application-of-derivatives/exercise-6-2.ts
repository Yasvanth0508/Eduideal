import { way, type Exercise, type Line } from "../shared/exercises";
import * as picture from "./2d-frames/increasing";
import { sheet62 } from "./formula-sheet";

const x = String.raw;
const SIGN =
  "Find the derivative. Where it is positive the function increases, and where it is negative the function decreases.";
const test = (...lines: Line[]) =>
  way("Sign of the derivative", SIGN, ...lines);

export const exercise62: Exercise = {
  id: "6.2",
  title: "Exercise 6.2",
  about: "Increasing and decreasing functions",
  sheet: sheet62,
  questions: [
    {
      n: 1,
      ask: x`Show that the function given by $f(x) = 3x+17$ is increasing on $\mathbf{R}$.`,
      topic: "Straight line",
      story: picture.line,
      ways: [
        test(
          [
            "What we must show",
            x`$\mathbf{R}$ means all real numbers. We must show that $f'(x) > 0$ for every real $x$.`,
            -6,
          ],
          [
            "Differentiate",
            x`$$f(x) = 3x+17$$
$$f'(x) = 3\cdot 1+0 = 3$$`,
            -2,
          ],
          [
            "Check the sign",
            x`$$f'(x) = 3 > 0$$
There is no $x$ in the derivative. So the slope is 3 everywhere, and the line never stops climbing.`,
            4,
          ],
        ),
        way(
          "Use the definition",
          "Take any two numbers. Show that the larger number always gives the larger value.",
          [
            "Take two numbers",
            x`Let $x_1$ and $x_2$ be any two real numbers with
$$x_1 < x_2$$`,
            -6,
          ],
          [
            "Build f on both sides",
            x`Multiply by 3. It is positive, so the sign $<$ stays.
$$3x_1 < 3x_2$$
Add 17 on both sides.
$$3x_1+17 < 3x_2+17$$`,
            -1,
          ],
          [
            "Read the result",
            x`$$f(x_1) < f(x_2)$$
The larger $x$ gives the larger value, for any two real numbers. This is the definition of an increasing function.`,
            4,
          ],
        ),
      ],
      answer: x`$f(x) = 3x+17$ is increasing on $\mathbf{R}$. (Proved)`,
    },
    {
      n: 2,
      ask: x`Show that the function given by $f(x) = e^{2x}$ is increasing on $\mathbf{R}$.`,
      topic: "Exponential",
      story: picture.exponential,
      ways: [
        test(
          [
            "What we must show",
            x`We must show that $f'(x) > 0$ for every real $x$.`,
            -1.5,
          ],
          [
            "Differentiate",
            x`The derivative of $e^{u}$ is $e^{u}$ times the derivative of $u$. Here $u = 2x$.
$$f'(x) = e^{2x}\cdot\frac{d}{dx}(2x) = 2e^{2x}$$`,
            0,
          ],
          [
            "Check the sign",
            x`A power of $e$ is never zero and never negative.
$$e^{2x} > 0\ \Rightarrow\ 2e^{2x} > 0$$
$$f'(x) > 0\ \text{ for all } x\in\mathbf{R}$$`,
            0.8,
          ],
        ),
      ],
      answer: x`$f(x) = e^{2x}$ is increasing on $\mathbf{R}$. (Proved)`,
    },
    {
      n: 3,
      ask: x`Show that the function given by $f(x) = \sin x$ is`,
      topic: "Sine",
      parts: [
        {
          label: "(a)",
          ask: x`increasing in $\left(0,\dfrac{\pi}{2}\right)$`,
          story: picture.sineUp,
          ways: [
            test(
              [
                "Differentiate",
                x`$$f(x) = \sin x$$
$$f'(x) = \cos x$$`,
                0.3,
              ],
              [
                "Sign of cos x here",
                x`$\left(0,\dfrac{\pi}{2}\right)$ is the first quadrant. There $\cos x$ is positive.
$$f'(x) = \cos x > 0$$`,
                0.8,
              ],
              [
                "Conclusion",
                x`The derivative is positive, so $\sin x$ climbs from 0 to 1.`,
                1.45,
              ],
            ),
          ],
          answer: x`$\sin x$ is increasing in $\left(0,\dfrac{\pi}{2}\right)$. (Proved)`,
        },
        {
          label: "(b)",
          ask: x`decreasing in $\left(\dfrac{\pi}{2},\pi\right)$`,
          story: picture.sineDown,
          ways: [
            test(
              ["Differentiate", x`$$f'(x) = \cos x$$`, 1.7],
              [
                "Sign of cos x here",
                x`$\left(\dfrac{\pi}{2},\pi\right)$ is the second quadrant. There $\cos x$ is negative.
$$f'(x) = \cos x < 0$$`,
                2.3,
              ],
              [
                "Conclusion",
                x`The derivative is negative, so $\sin x$ falls from 1 back to 0.`,
                3,
              ],
            ),
          ],
          answer: x`$\sin x$ is decreasing in $\left(\dfrac{\pi}{2},\pi\right)$. (Proved)`,
        },
        {
          label: "(c)",
          ask: x`neither increasing nor decreasing in $(0,\pi)$`,
          story: picture.sineBoth,
          ways: [
            test(
              [
                "Use the parts (a) and (b)",
                x`$$f'(x) > 0\ \text{ in }\left(0,\frac{\pi}{2}\right)$$
$$f'(x) < 0\ \text{ in }\left(\frac{\pi}{2},\pi\right)$$`,
                0.8,
              ],
              [
                "Look at the whole interval",
                x`The curve first climbs and then falls. At $x = \dfrac{\pi}{2}$ the slope is 0 and the sign changes.`,
                Math.PI / 2,
              ],
              [
                "Conclusion",
                x`$f'(x)$ does not keep one sign in $(0,\pi)$. So the function is neither increasing nor decreasing there.`,
                2.4,
              ],
            ),
          ],
          answer: x`$\sin x$ is neither increasing nor decreasing in $(0,\pi)$. (Proved)`,
        },
      ],
    },
    {
      n: 4,
      ask: x`Find the intervals in which the function $f$ given by $f(x) = 2x^2-3x$ is (a) increasing (b) decreasing`,
      topic: "Parabola",
      story: picture.parabola4,
      ways: [
        test(
          [
            "Differentiate",
            x`$$f(x) = 2x^2-3x$$
$$f'(x) = 4x-3$$`,
            -0.6,
          ],
          [
            "Find where the slope is zero",
            x`$$4x-3 = 0$$
$$x = \frac{3}{4}$$
This point cuts the number line into two parts: $\left(-\infty,\dfrac34\right)$ and $\left(\dfrac34,\infty\right)$.`,
            0.75,
          ],
          [
            "Test the left part",
            x`Take $x = 0$, which is less than $\dfrac34$.
$$f'(0) = 4(0)-3 = -3 < 0$$
So $f$ is decreasing in $\left(-\infty,\dfrac34\right)$.`,
            0,
          ],
          [
            "Test the right part",
            x`Take $x = 1$, which is more than $\dfrac34$.
$$f'(1) = 4(1)-3 = 1 > 0$$
So $f$ is increasing in $\left(\dfrac34,\infty\right)$.`,
            1,
          ],
        ),
        way(
          "Lowest point of the parabola",
          "Complete the square. An upward parabola falls before its lowest point and climbs after it.",
          [
            "Complete the square",
            x`$$2x^2-3x = 2\left(x^2-\frac{3}{2}x\right)$$
$$= 2\left[\left(x-\frac34\right)^2-\frac{9}{16}\right]$$
$$= 2\left(x-\frac34\right)^2-\frac98$$`,
            0,
          ],
          [
            "Find the lowest point",
            x`A square is never negative. The smallest value comes when the bracket is zero, at $x = \dfrac34$.`,
            0.75,
          ],
          [
            "Read both sides",
            x`The number 2 before the square is positive, so the parabola opens upwards. It falls to the left of $x = \dfrac34$ and climbs to the right of it.`,
            1.6,
          ],
        ),
      ],
      answer: x`(a) Increasing in $\left(\dfrac34,\infty\right)$  (b) Decreasing in $\left(-\infty,\dfrac34\right)$`,
    },
    {
      n: 5,
      ask: x`Find the intervals in which the function $f$ given by $f(x) = 2x^3-3x^2-36x+7$ is (a) increasing (b) decreasing`,
      topic: "Cubic",
      story: picture.cubic5,
      ways: [
        test(
          [
            "Differentiate",
            x`$$f(x) = 2x^3-3x^2-36x+7$$
$$f'(x) = 6x^2-6x-36$$`,
            -3.5,
          ],
          [
            "Factorise",
            x`Take 6 outside. Then find two numbers with the product $-6$ and the sum $-1$. They are $-3$ and $2$.
$$f'(x) = 6(x^2-x-6)$$
$$f'(x) = 6(x-3)(x+2)$$`,
            -3,
          ],
          [
            "Find where the slope is zero",
            x`$$f'(x) = 0\ \Rightarrow\ x = -2\ \text{ or }\ x = 3$$
These points make three intervals: $(-\infty,-2)$, $(-2,3)$ and $(3,\infty)$.`,
            -2,
          ],
          [
            "Check the sign in each interval",
            x`| Interval | Sign of $f'(x)$ | Function |
|---|---|---|
| $(-\infty,-2)$ | $(-)(-) = +$ | increasing |
| $(-2,3)$ | $(-)(+) = -$ | decreasing |
| $(3,\infty)$ | $(+)(+) = +$ | increasing |`,
            0,
          ],
          [
            "Read the picture",
            x`The curve climbs to the hill at $x = -2$, falls to the valley at $x = 3$, and climbs again.`,
            4,
          ],
        ),
      ],
      answer: x`(a) Increasing in $(-\infty,-2)$ and $(3,\infty)$  (b) Decreasing in $(-2,3)$`,
    },
    {
      n: 6,
      ask: "Find the intervals in which the following functions are strictly increasing or decreasing:",
      topic: "Five functions",
      parts: [
        {
          label: "(a)",
          ask: x`$x^2+2x-5$`,
          story: picture.six.a,
          ways: [
            test(
              [
                "Differentiate",
                x`$$f(x) = x^2+2x-5$$
$$f'(x) = 2x+2 = 2(x+1)$$`,
                -3,
              ],
              [
                "Find where the slope is zero",
                x`$$2(x+1) = 0\ \Rightarrow\ x = -1$$`,
                -1,
              ],
              [
                "Check both sides",
                x`- If $x < -1$, then $x+1$ is negative, so $f'(x) < 0$.
- If $x > -1$, then $x+1$ is positive, so $f'(x) > 0$.`,
                1,
              ],
            ),
          ],
          answer: x`Strictly decreasing for $x < -1$, strictly increasing for $x > -1$.`,
        },
        {
          label: "(b)",
          ask: x`$10-6x-2x^2$`,
          story: picture.six.b,
          ways: [
            test(
              [
                "Differentiate",
                x`$$f(x) = 10-6x-2x^2$$
$$f'(x) = -6-4x$$`,
                -3.5,
              ],
              [
                "Find where the slope is zero",
                x`$$-6-4x = 0$$
$$x = -\frac{6}{4} = -\frac32$$`,
                -1.5,
              ],
              [
                "Check both sides",
                x`- At $x = -2$: $f'(-2) = -6+8 = 2 > 0$. So $f$ is increasing for $x < -\dfrac32$.
- At $x = 0$: $f'(0) = -6 < 0$. So $f$ is decreasing for $x > -\dfrac32$.`,
                0,
              ],
            ),
          ],
          answer: x`Strictly increasing for $x < -\dfrac32$, strictly decreasing for $x > -\dfrac32$.`,
        },
        {
          label: "(c)",
          ask: x`$-2x^3-9x^2-12x+1$`,
          story: picture.six.c,
          ways: [
            test(
              [
                "Differentiate and factorise",
                x`$$f'(x) = -6x^2-18x-12$$
$$= -6(x^2+3x+2)$$
$$= -6(x+1)(x+2)$$`,
                -2.7,
              ],
              [
                "Find where the slope is zero",
                x`$$x = -2\ \text{ and }\ x = -1$$
They make three intervals.`,
                -2,
              ],
              [
                "Check the sign in each interval",
                x`| Interval | Sign of $f'(x)$ | Function |
|---|---|---|
| $x < -2$ | $-(-)(-) = -$ | decreasing |
| $-2 < x < -1$ | $-(-)(+) = +$ | increasing |
| $x > -1$ | $-(+)(+) = -$ | decreasing |`,
                -1.5,
              ],
            ),
          ],
          answer: x`Strictly increasing for $-2 < x < -1$, strictly decreasing for $x < -2$ and $x > -1$.`,
        },
        {
          label: "(d)",
          ask: x`$6-9x-x^2$`,
          story: picture.six.d,
          ways: [
            test(
              [
                "Differentiate",
                x`$$f(x) = 6-9x-x^2$$
$$f'(x) = -9-2x$$`,
                -8,
              ],
              [
                "Find where the slope is zero",
                x`$$-9-2x = 0\ \Rightarrow\ x = -\frac92$$`,
                -4.5,
              ],
              [
                "Check both sides",
                x`- At $x = -5$: $f'(-5) = -9+10 = 1 > 0$. So $f$ is increasing for $x < -\dfrac92$.
- At $x = 0$: $f'(0) = -9 < 0$. So $f$ is decreasing for $x > -\dfrac92$.`,
                -1,
              ],
            ),
          ],
          answer: x`Strictly increasing for $x < -\dfrac92$, strictly decreasing for $x > -\dfrac92$.`,
        },
        {
          label: "(e)",
          ask: x`$(x+1)^3(x-3)^3$`,
          story: picture.six.e,
          ways: [
            test(
              [
                "Differentiate with the product rule",
                x`$$f'(x) = 3(x+1)^2(x-3)^3$$
$$\qquad\quad+\,(x+1)^3\cdot 3(x-3)^2$$`,
                -1.7,
              ],
              [
                "Take out the common factors",
                x`Both parts contain $3(x+1)^2(x-3)^2$.
$$f'(x)$$
$$= 3(x+1)^2(x-3)^2\,[(x-3)+(x+1)]$$
$$= 3(x+1)^2(x-3)^2(2x-2)$$
$$= 6(x+1)^2(x-3)^2(x-1)$$`,
                0,
              ],
              [
                "Find where the slope is zero",
                x`$$x = -1,\quad x = 1,\quad x = 3$$`,
                1,
              ],
              [
                "Check the sign",
                x`$(x+1)^2$ and $(x-3)^2$ are squares, so they are never negative. Only $(x-1)$ decides the sign.
- If $x < 1$, then $f'(x) < 0$, except at $x = -1$, where it is 0.
- If $x > 1$, then $f'(x) > 0$, except at $x = 3$, where it is 0.`,
                2.2,
              ],
            ),
          ],
          answer: x`Strictly increasing in $(1,3)$ and $(3,\infty)$, strictly decreasing in $(-\infty,-1)$ and $(-1,1)$.`,
        },
      ],
    },
    {
      n: 7,
      ask: x`Show that $y = \log(1+x)-\dfrac{2x}{2+x},\ x > -1$, is an increasing function of $x$ throughout its domain.`,
      topic: "Logarithm",
      story: picture.log7,
      ways: [
        test(
          [
            "Differentiate each part",
            x`For the fraction use the quotient rule.
$$\frac{d}{dx}\log(1+x) = \frac{1}{1+x}$$
$$\frac{d}{dx}\left(\frac{2x}{2+x}\right) = \frac{(2+x)\cdot 2-2x\cdot 1}{(2+x)^2}$$
$$= \frac{4}{(2+x)^2}$$`,
            -0.6,
          ],
          [
            "Make one fraction",
            x`$$\frac{dy}{dx} = \frac{1}{1+x}-\frac{4}{(2+x)^2}$$
$$= \frac{(2+x)^2-4(1+x)}{(1+x)(2+x)^2}$$
$$= \frac{4+4x+x^2-4-4x}{(1+x)(2+x)^2}$$
$$= \frac{x^2}{(1+x)(2+x)^2}$$`,
            1,
          ],
          [
            "Check the sign of each factor",
            x`- $x^2 \ge 0$, because it is a square.
- $(2+x)^2 > 0$, because it is a square and $x \ne -2$.
- $1+x > 0$, because the domain is $x > -1$.
So $\dfrac{dy}{dx} \ge 0$ in the whole domain.`,
            2.5,
          ],
          [
            "The point x = 0",
            x`The derivative is zero only at the single point $x = 0$. The curve is flat there for a moment, but it never falls. So $y$ is increasing for all $x > -1$.`,
            0,
          ],
        ),
      ],
      answer: x`$y$ is increasing throughout its domain $x > -1$. (Proved)`,
    },
    {
      n: 8,
      ask: x`Find the values of $x$ for which $y = [x(x-2)]^2$ is an increasing function.`,
      topic: "Two valleys",
      story: picture.square8,
      ways: [
        test(
          [
            "Differentiate",
            x`Write $y = (x^2-2x)^2$ and use the chain rule.
$$\frac{dy}{dx} = 2(x^2-2x)\cdot(2x-2)$$`,
            -0.3,
          ],
          [
            "Factorise",
            x`$$\frac{dy}{dx} = 2x(x-2)\cdot 2(x-1)$$
$$= 4x(x-1)(x-2)$$`,
            0.5,
          ],
          [
            "Find where the slope is zero",
            x`$$x = 0,\quad x = 1,\quad x = 2$$
They make four intervals.`,
            1,
          ],
          [
            "Check the sign in each interval",
            x`| Interval | Signs of the factors | Function |
|---|---|---|
| $x < 0$ | $(-)(-)(-) = -$ | decreasing |
| $0 < x < 1$ | $(+)(-)(-) = +$ | increasing |
| $1 < x < 2$ | $(+)(+)(-) = -$ | decreasing |
| $x > 2$ | $(+)(+)(+) = +$ | increasing |`,
            2.25,
          ],
        ),
      ],
      answer: x`$y$ is increasing for $0 < x < 1$ and for $x > 2$.`,
    },
    {
      n: 9,
      ask: x`Prove that $y = \dfrac{4\sin\theta}{(2+\cos\theta)}-\theta$ is an increasing function of $\theta$ in $\left[0,\dfrac{\pi}{2}\right]$.`,
      topic: "Angle θ",
      story: picture.theta9,
      ways: [
        test(
          [
            "Differentiate with the quotient rule",
            x`$\dfrac{dy}{d\theta}$ is the derivative of the fraction minus the derivative of $\theta$, which is 1.
$$\frac{(2+\cos\theta)\cdot 4\cos\theta-4\sin\theta\,(-\sin\theta)}{(2+\cos\theta)^2}-1$$
$$= \frac{8\cos\theta+4\cos^2\theta+4\sin^2\theta}{(2+\cos\theta)^2}-1$$`,
            0.2,
          ],
          [
            "Use sin²θ + cos²θ = 1",
            x`$$\frac{dy}{d\theta} = \frac{8\cos\theta+4}{(2+\cos\theta)^2}-1$$`,
            0.5,
          ],
          [
            "Make one fraction",
            x`$$= \frac{8\cos\theta+4-(4+4\cos\theta+\cos^2\theta)}{(2+\cos\theta)^2}$$
$$= \frac{4\cos\theta-\cos^2\theta}{(2+\cos\theta)^2}$$
$$= \frac{\cos\theta\,(4-\cos\theta)}{(2+\cos\theta)^2}$$`,
            0.8,
          ],
          [
            "Check the sign",
            x`For $0 \le \theta < \dfrac{\pi}{2}$:
- $\cos\theta > 0$
- $4-\cos\theta > 0$, because $\cos\theta$ is never more than 1
- $(2+\cos\theta)^2 > 0$
So $\dfrac{dy}{d\theta} > 0$. At the end $\theta = \dfrac{\pi}{2}$ it becomes 0.`,
            1.2,
          ],
          [
            "Conclusion",
            x`$y$ is continuous on $\left[0,\dfrac{\pi}{2}\right]$ and its derivative is positive inside. So $y$ is increasing on the whole interval.`,
            Math.PI / 2,
          ],
        ),
      ],
      answer: x`$y$ is an increasing function of $\theta$ in $\left[0,\dfrac{\pi}{2}\right]$. (Proved)`,
    },
    {
      n: 10,
      ask: x`Prove that the logarithmic function is increasing on $(0,\infty)$.`,
      topic: "Logarithm",
      story: picture.log10,
      ways: [
        test(
          ["Write the function", x`$$f(x) = \log x,\qquad x > 0$$`, 0.4],
          ["Differentiate", x`$$f'(x) = \frac{1}{x}$$`, 1],
          [
            "Check the sign",
            x`On $(0,\infty)$ the number $x$ is positive, so $\dfrac1x$ is positive too.
$$f'(x) = \frac1x > 0$$
The curve climbs more and more slowly, but it always climbs.`,
            5,
          ],
        ),
      ],
      answer: x`The logarithmic function is increasing on $(0,\infty)$. (Proved)`,
    },
    {
      n: 11,
      ask: x`Prove that the function $f$ given by $f(x) = x^2-x+1$ is neither strictly increasing nor decreasing on $(-1,1)$.`,
      topic: "Parabola",
      story: picture.parabola11,
      ways: [
        test(
          [
            "Differentiate",
            x`$$f(x) = x^2-x+1$$
$$f'(x) = 2x-1$$`,
            -0.7,
          ],
          [
            "Find where the slope is zero",
            x`$$2x-1 = 0\ \Rightarrow\ x = \frac12$$
The point $\dfrac12$ lies **inside** the interval $(-1,1)$.`,
            0.5,
          ],
          [
            "Check both sides",
            x`- In $\left(-1,\dfrac12\right)$: at $x = 0$, $f'(0) = -1 < 0$, so $f$ is decreasing.
- In $\left(\dfrac12,1\right)$: at $x = 0.8$, $f'(0.8) = 0.6 > 0$, so $f$ is increasing.`,
            0.8,
          ],
          [
            "Conclusion",
            x`The function first falls and then climbs inside $(-1,1)$. So on the whole interval it is neither strictly increasing nor strictly decreasing.`,
            0.95,
          ],
        ),
      ],
      answer: x`$f$ is neither strictly increasing nor decreasing on $(-1,1)$. (Proved)`,
    },
    {
      n: 12,
      ask: x`Which of the following functions are decreasing on $\left(0,\dfrac{\pi}{2}\right)$?`,
      options: [x`$\cos x$`, x`$\cos 2x$`, x`$\cos 3x$`, x`$\tan x$`],
      topic: "Which one?",
      parts: [
        {
          label: "(A)",
          ask: x`$\cos x$`,
          story: picture.twelve.a,
          ways: [
            test(
              ["Differentiate", x`$$f'(x) = -\sin x$$`, 0.3],
              [
                "Check the sign",
                x`In $\left(0,\dfrac{\pi}{2}\right)$ we have $\sin x > 0$.
$$f'(x) = -\sin x < 0$$
So $\cos x$ is decreasing.`,
                1,
              ],
            ),
          ],
          answer: x`(A) $\cos x$ is decreasing on $\left(0,\dfrac{\pi}{2}\right)$.`,
        },
        {
          label: "(B)",
          ask: x`$\cos 2x$`,
          story: picture.twelve.b,
          ways: [
            test(
              ["Differentiate", x`$$f'(x) = -2\sin 2x$$`, 0.3],
              [
                "Find the range of 2x",
                x`Multiply the interval by 2.
$$0 < x < \frac{\pi}{2}\ \Rightarrow\ 0 < 2x < \pi$$`,
                0.8,
              ],
              [
                "Check the sign",
                x`Between 0 and $\pi$ the sine is positive.
$$\sin 2x > 0\ \Rightarrow\ f'(x) = -2\sin 2x < 0$$
So $\cos 2x$ is decreasing.`,
                1.3,
              ],
            ),
          ],
          answer: x`(B) $\cos 2x$ is decreasing on $\left(0,\dfrac{\pi}{2}\right)$.`,
        },
        {
          label: "(C)",
          ask: x`$\cos 3x$`,
          story: picture.twelve.c,
          ways: [
            test(
              [
                "Differentiate",
                x`$$f'(x) = -3\sin 3x$$
$$0 < x < \frac{\pi}{2}\ \Rightarrow\ 0 < 3x < \frac{3\pi}{2}$$`,
                0.3,
              ],
              [
                "First part",
                x`If $0 < 3x < \pi$, that is $0 < x < \dfrac{\pi}{3}$, then $\sin 3x > 0$ and $f'(x) < 0$. The function is decreasing.`,
                0.7,
              ],
              [
                "Second part",
                x`If $\pi < 3x < \dfrac{3\pi}{2}$, that is $\dfrac{\pi}{3} < x < \dfrac{\pi}{2}$, then $\sin 3x < 0$ and $f'(x) > 0$. The function is increasing.`,
                1.3,
              ],
            ),
          ],
          answer: x`$\cos 3x$ first decreases and then increases. So it is **not** a correct option.`,
        },
        {
          label: "(D)",
          ask: x`$\tan x$`,
          story: picture.twelve.d,
          ways: [
            test(
              ["Differentiate", x`$$f'(x) = \sec^2 x$$`, 0.4],
              [
                "Check the sign",
                x`A square is positive.
$$f'(x) = \sec^2 x > 0$$
So $\tan x$ is increasing, not decreasing.`,
                1,
              ],
            ),
          ],
          answer: x`$\tan x$ is increasing. So it is **not** a correct option. The correct options are (A) and (B).`,
        },
      ],
    },
    {
      n: 13,
      ask: x`On which of the following intervals is the function $f$ given by $f(x) = x^{100}+\sin x-1$ decreasing?`,
      options: [
        x`$(0,1)$`,
        x`$\left(\dfrac{\pi}{2},\pi\right)$`,
        x`$\left(0,\dfrac{\pi}{2}\right)$`,
        "None of these",
      ],
      topic: "Which interval?",
      story: picture.power13,
      ways: [
        test(
          [
            "Differentiate",
            x`$$f'(x) = 100x^{99}+\cos x$$
For a decreasing function we need $f'(x) < 0$. We test each interval.`,
            0.3,
          ],
          [
            "Option (A): (0, 1)",
            x`Here $x^{99} > 0$. Also $1 < \dfrac{\pi}{2}$, so $\cos x > 0$.
$$f'(x) = (+)+(+) > 0$$
The function is increasing.`,
            0.8,
          ],
          [
            "Option (B): (π/2, π)",
            x`Now $\cos x$ is negative, but never less than $-1$. And $x > 1$, so $100x^{99} > 100$.
$$f'(x) > 100-1 = 99 > 0$$
The function is increasing.`,
            1.8,
          ],
          [
            "Option (C): (0, π/2)",
            x`Here $x^{99} > 0$ and $\cos x > 0$. So $f'(x) > 0$ again.
The function is not decreasing in any of the three intervals.`,
            1,
          ],
        ),
      ],
      answer: "(D) None of these",
    },
    {
      n: 14,
      ask: x`For what values of $a$ the function $f$ given by $f(x) = x^2+ax+1$ is increasing on $[1,2]$?`,
      topic: "Find a",
      story: picture.findA,
      ways: [
        test(
          [
            "Differentiate",
            x`$$f(x) = x^2+ax+1$$
$$f'(x) = 2x+a$$`,
            -5,
          ],
          [
            "Write the condition",
            x`$f$ is increasing if $f'(x) > 0$ inside $[1,2]$.
$$2x+a > 0\ \Rightarrow\ a > -2x$$
This must be true for **every** $x$ of the interval.`,
            -3,
          ],
          [
            "Find the hardest x",
            x`On $[1,2]$ the value of $-2x$ goes from $-2$ down to $-4$. Its largest value is $-2$, at $x = 1$.
If $a$ is more than this largest value, it is more than all the others.
$$a > -2$$`,
            -2,
          ],
          [
            "Look at the picture",
            x`The lowest point of the parabola is at $x = -\dfrac{a}{2}$. For $a > -2$ it lies to the left of $x = 1$. So the whole green part climbs.`,
            0,
          ],
        ),
      ],
      answer: x`$a > -2$ (the answer in the book). The border value $a = -2$ also works, because then only the end point $x = 1$ has the slope 0.`,
    },
    {
      n: 15,
      ask: x`Let $\mathbf{I}$ be any interval disjoint from $[-1,1]$. Prove that the function $f$ given by $f(x) = x+\dfrac1x$ is increasing on $\mathbf{I}$.`,
      topic: "Two branches",
      story: picture.branch15,
      ways: [
        test(
          [
            "What disjoint means",
            x`$\mathbf{I}$ has no point in common with $[-1,1]$. So for each $x$ in $\mathbf{I}$, either $x < -1$ or $x > 1$.`,
            -3,
          ],
          [
            "Differentiate",
            x`$$f(x) = x+x^{-1}$$
$$f'(x) = 1-\frac{1}{x^2} = \frac{x^2-1}{x^2}$$`,
            2,
          ],
          [
            "Check the sign",
            x`If $x < -1$ or $x > 1$, then $x^2 > 1$.
$$x^2-1 > 0\ \text{ and }\ x^2 > 0$$
$$f'(x) = \frac{x^2-1}{x^2} > 0$$
So $f$ is increasing on $\mathbf{I}$. Only the part between $-1$ and $1$ falls.`,
            3,
          ],
        ),
      ],
      answer: x`$f(x) = x+\dfrac1x$ is increasing on $\mathbf{I}$. (Proved)`,
    },
    {
      n: 16,
      ask: x`Prove that the function $f$ given by $f(x) = \log\sin x$ is increasing on $\left(0,\dfrac{\pi}{2}\right)$ and decreasing on $\left(\dfrac{\pi}{2},\pi\right)$.`,
      topic: "Logarithm",
      story: picture.logSin,
      ways: [
        test(
          [
            "Differentiate with the chain rule",
            x`The derivative of $\log u$ is $\dfrac1u$ times the derivative of $u$. Here $u = \sin x$.
$$f'(x) = \frac{1}{\sin x}\cdot\cos x = \cot x$$`,
            0.4,
          ],
          [
            "In (0, π/2)",
            x`Sine and cosine are both positive in the first quadrant.
$$f'(x) = \cot x > 0$$
So $f$ is increasing.`,
            0.9,
          ],
          [
            "In (π/2, π)",
            x`In the second quadrant $\cos x$ is negative and $\sin x$ is positive.
$$f'(x) = \cot x < 0$$
So $f$ is decreasing.`,
            2.3,
          ],
        ),
      ],
      answer: x`$\log\sin x$ is increasing on $\left(0,\dfrac{\pi}{2}\right)$ and decreasing on $\left(\dfrac{\pi}{2},\pi\right)$. (Proved)`,
    },
    {
      n: 17,
      ask: x`Prove that the function $f$ given by $f(x) = \log|\cos x|$ is decreasing on $\left(0,\dfrac{\pi}{2}\right)$ and increasing on $\left(\dfrac{3\pi}{2},2\pi\right)$.`,
      topic: "Logarithm",
      story: picture.logCos,
      ways: [
        test(
          [
            "Differentiate with the chain rule",
            x`The derivative of $\log|u|$ is $\dfrac1u$ times the derivative of $u$. Here $u = \cos x$.
$$f'(x) = \frac{1}{\cos x}\cdot(-\sin x) = -\tan x$$`,
            0.4,
          ],
          [
            "In (0, π/2)",
            x`In the first quadrant $\tan x > 0$.
$$f'(x) = -\tan x < 0$$
So $f$ is decreasing.`,
            1,
          ],
          [
            "In (3π/2, 2π)",
            x`In the fourth quadrant $\tan x < 0$.
$$f'(x) = -\tan x > 0$$
So $f$ is increasing.`,
            5.5,
          ],
        ),
      ],
      answer: x`$\log|\cos x|$ is decreasing on $\left(0,\dfrac{\pi}{2}\right)$ and increasing on $\left(\dfrac{3\pi}{2},2\pi\right)$. (Proved)`,
    },
    {
      n: 18,
      ask: x`Prove that the function given by $f(x) = x^3-3x^2+3x-100$ is increasing in $\mathbf{R}$.`,
      topic: "Cubic",
      story: picture.cubic18,
      ways: [
        test(
          ["Differentiate", x`$$f'(x) = 3x^2-6x+3$$`, -2],
          [
            "Factorise",
            x`$$f'(x) = 3(x^2-2x+1)$$
$$= 3(x-1)^2$$`,
            0,
          ],
          [
            "Check the sign",
            x`A square is never negative.
$$f'(x) = 3(x-1)^2 \ge 0\ \text{ for all } x\in\mathbf{R}$$
It is zero only at the single point $x = 1$. The curve is flat there for a moment and then climbs again.`,
            1,
          ],
          [
            "Conclusion",
            x`$f'(x)$ is never negative, so $f$ never falls. It is increasing in $\mathbf{R}$.`,
            4,
          ],
        ),
      ],
      answer: x`$f(x) = x^3-3x^2+3x-100$ is increasing in $\mathbf{R}$. (Proved)`,
    },
    {
      n: 19,
      ask: x`The interval in which $y = x^2e^{-x}$ is increasing is`,
      options: [
        x`$(-\infty,\infty)$`,
        x`$(-2,0)$`,
        x`$(2,\infty)$`,
        x`$(0,2)$`,
      ],
      topic: "Which interval?",
      story: picture.bump19,
      ways: [
        test(
          [
            "Differentiate with the product rule",
            x`$$\frac{dy}{dx} = x^2\cdot(-e^{-x})+e^{-x}\cdot 2x$$`,
            -0.5,
          ],
          [
            "Take out the common factor",
            x`$$\frac{dy}{dx} = e^{-x}(2x-x^2)$$
$$= x\,e^{-x}(2-x)$$`,
            0.5,
          ],
          [
            "Find where the slope is zero",
            x`$e^{-x}$ is never zero. So
$$x = 0\ \text{ or }\ x = 2$$`,
            2,
          ],
          [
            "Check the sign",
            x`$e^{-x}$ is always positive. Look at $x(2-x)$ only.
- $x < 0$: $(-)(+) = -$, decreasing
- $0 < x < 2$: $(+)(+) = +$, increasing
- $x > 2$: $(+)(-) = -$, decreasing`,
            1,
          ],
        ),
      ],
      answer: x`(D) $(0,2)$`,
    },
  ],
};
