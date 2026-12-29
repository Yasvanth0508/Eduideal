import { withModels, type Question } from "../shared/exercises";

import type { Story } from "../shared/frames";
import { track, type TrackSpec } from "../shared/track";
import { thread, wheel } from "./2d-frames/tracks";
import { threadModel, wheelModel } from "./3d-models/stories";
import { free, paramWay, spread, type Pair } from "./ways";

const x = String.raw;
const A: Pair = ["a", "a fixed number"];
type Info = Parameters<typeof paramWay>[0];
const make = (
  n: number,
  topic: string,
  info: Info,
  spec:
    | Story
    | (Omit<TrackSpec, "title" | "path" | "speeds" | "slope" | "letter"> & {
        title?: string;
        slope?: string;
      }),
): Question => {
  const { letter = "t" } = info;
  const story =
    "control" in spec
      ? spec
      : track({
          title: topic,
          path: [info.x, info.y],
          speeds: [info.dx, info.dy],
          slope: info.result,
          letter: letter === x`\theta` ? "θ" : letter,
          label: letter === x`\theta` ? "Angle θ" : "Time t",
          ...spec,
        });
  return {
    n,
    ask: x`$x$ and $y$ are connected parametrically. Without eliminating the parameter, find $\dfrac{dy}{dx}$.
$$x = ${info.x}$$
$$y = ${info.y}$$`,
    topic,
    story,
    ways: spread(story, [paramWay(info)]),
    answer: x`$\dfrac{dy}{dx} = ${info.result}$`,
  };
};
const T = x`\theta`;
const track11 = track({
  title: "x = √(a^(sin⁻¹ t)), y = √(a^(cos⁻¹ t)) for a = 3",
  path: [x`\sqrt{a^{\sin^{-1}t}}`, x`\sqrt{a^{\cos^{-1}t}}`],
  speeds: [
    x`\frac{\sqrt{a^{\sin^{-1}t}}\log a}{2\sqrt{1-t^2}}`,
    x`-\frac{\sqrt{a^{\cos^{-1}t}}\log a}{2\sqrt{1-t^2}}`,
  ],
  slope: x`-\frac yx`,
  rest: { a: 3 },
  t: [-0.96, 0.96],
  view: { x: [-1, 5], y: [-0.4, 3.9] },
  tall: { x: [-0.3, 4], y: [-0.5, 4.4] },
  end: "The product x · y is the same at every place. So the slope is −y/x.",
});

export const questions56: Question[] = withModels(
  [
    make(
      1,
      "Run to the right, and climb faster and faster",
      {
        x: "2at^2",
        y: "at^4",
        dx: "4at",
        dy: "4at^3",
        ratio: x`\frac{4at^3}{4at}`,
        result: "t^2",
        used: ["power"],
        letters: [A],
        end: "At $t = 0$ the run begins. After that the slope grows with $t^2$.",
      },
      {
        title: "x = 2at², y = at⁴ for a = 1",
        rest: { a: 1 },
        t: [0.05, 1.45],
        view: { x: [-1.2, 7], y: [-0.6, 5.4] },
        tall: { x: [-0.6, 5.4], y: [-0.8, 5.6] },
        end: "The slope is t². The path gets steeper and steeper.",
      },
    ),
    make(
      2,
      "Run on a straight line, forward and back",
      {
        letter: T,
        x: x`a\cos\theta`,
        y: x`b\cos\theta`,
        dx: x`-a\sin\theta`,
        dy: x`-b\sin\theta`,
        ratio: x`\frac{-b\sin\theta}{-a\sin\theta}`,
        result: x`\frac ba`,
        used: ["cos"],
        letters: [["a,\\ b", "fixed numbers"]],
        end: "The slope is always the same. So the path is a straight line.",
      },
      {
        title: "x = a cos θ, y = b cos θ for a = 3 and b = 2",
        rest: { a: 3, b: 2 },
        t: [0.1, 3.04],
        view: { x: [-5.4, 5.4], y: [-3.4, 3.4] },
        tall: { x: [-4, 4], y: [-4.2, 4.2] },
        end: "The slope is always b/a = 2/3. The path is straight.",
      },
    ),
    make(
      3,
      "Over the hill",
      {
        x: x`\sin t`,
        y: x`\cos 2t`,
        dx: x`\cos t`,
        dy: x`-2\sin 2t`,
        how: ["", "Chain rule: the inside $2t$ gives the factor 2."],
        ratio: x`\frac{-2\sin 2t}{\cos t} = \frac{-4\sin t\cos t}{\cos t}`,
        result: x`-4\sin t`,
        used: ["sin", "cos", "chain", "double"],
      },
      {
        title: "x = sin t, y = cos 2t",
        t: [-1.4, 1.4],
        view: { x: [-2.4, 2.4], y: [-1.4, 1.9] },
        tall: { x: [-1.4, 1.4], y: [-1.6, 2] },
        end: "Up on the left side, down on the right side. On the top the slope is 0.",
      },
    ),
    make(
      4,
      "Down a slide",
      {
        x: "4t",
        y: x`\frac4t`,
        dx: "4",
        dy: x`-\frac{4}{t^2}`,
        how: [
          "",
          x`Write $\frac4t = 4t^{-1}$. The power rule gives $-4t^{-2}$.`,
        ],
        ratio: x`\frac{-\frac{4}{t^2}}{4}`,
        result: x`-\frac{1}{t^2}`,
        used: ["power"],
      },
      {
        title: "x = 4t, y = 4/t",
        t: [0.45, 2.4],
        view: { x: [-1.4, 14], y: [-0.9, 10] },
        tall: { x: [-0.8, 10.4], y: [-1, 11] },
        step: 2,
        end: "The slope is always negative: the path goes down.",
      },
    ),
    make(
      5,
      "A path with a loop",
      {
        letter: T,
        x: x`\cos\theta-\cos 2\theta`,
        y: x`\sin\theta-\sin 2\theta`,
        dx: x`-\sin\theta+2\sin 2\theta`,
        dy: x`\cos\theta-2\cos 2\theta`,
        how: ["Chain rule: the inside $2\\theta$ gives the factor 2.", ""],
        ratio: x`\frac{\cos\theta-2\cos 2\theta}{2\sin 2\theta-\sin\theta}`,
        result: x`\frac{\cos\theta-2\cos 2\theta}{2\sin 2\theta-\sin\theta}`,
        used: ["sin", "cos", "chain"],
      },
      {
        title: "x = cos θ − cos 2θ, y = sin θ − sin 2θ",
        t: [0, 6.283],
        first: 1,
        view: { x: [-3.6, 2.6], y: [-2.2, 2.2] },
        tall: { x: [-2.4, 1.8], y: [-2.4, 2.4] },
        end: "Once around: the path is closed.",
      },
    ),
    make(
      6,
      "A nail in a rolling wheel",
      {
        letter: T,
        x: x`a(\theta-\sin\theta)`,
        y: x`a(1+\cos\theta)`,
        dx: x`a(1-\cos\theta)`,
        dy: x`-a\sin\theta`,
        ratio: x`\frac{-a\sin\theta}{a(1-\cos\theta)}`,
        result: x`-\cot\frac{\theta}{2}`,
        used: ["sin", "cos"],
        letters: [["a", "radius of the wheel"]],
        steps: [
          [
            "Use half angles",
            x`$$\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$$
$$1-\cos\theta = 2\sin^2\frac{\theta}{2}$$
$$\frac{-2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\sin^2\frac{\theta}{2}} = -\cot\frac{\theta}{2}$$`,
          ],
        ],
        more: [
          [x`1-\cos\theta = 2\sin^2\frac{\theta}{2}`, "Half angle formula."],
        ],
        end: "The wheel hangs below a rail and rolls. The nail draws this path.",
      },
      wheel,
    ),
    make(
      7,
      "A path that needs the triple angle",
      {
        x: x`\frac{\sin^3t}{\sqrt{\cos 2t}}`,
        y: x`\frac{\cos^3t}{\sqrt{\cos 2t}}`,
        dx: x`\frac{\sin^2t\cos t(3-4\sin^2t)}{(\cos 2t)^{\frac32}}`,
        dy: x`\frac{\cos^2t\sin t(3-4\cos^2t)}{(\cos 2t)^{\frac32}}`,
        how: [
          x`Quotient rule and chain rule. The derivative of $\sqrt{\cos 2t}$ is $\frac{-\sin 2t}{\sqrt{\cos 2t}}$.
$$\frac{3\sin^2t\cos t\cos 2t+\sin^3t\sin 2t}{(\cos 2t)^{\frac32}}$$
Use $\sin 2t = 2\sin t\cos t$ and $\cos 2t = 1-2\sin^2t$.`,
          x`In the same way:
$$\frac{-3\cos^2t\sin t\cos 2t+\cos^3t\sin 2t}{(\cos 2t)^{\frac32}}$$
Use $\cos 2t = 2\cos^2t-1$.`,
        ],
        ratio: x`\frac{\cos t(3-4\cos^2t)}{\sin t(3-4\sin^2t)}`,
        result: x`-\cot 3t`,
        used: ["quotient", "chain", "double"],
        more: [
          [x`\sin 3t = 3\sin t-4\sin^3t`, "Triple angle."],
          [x`\cos 3t = 4\cos^3t-3\cos t`, "Triple angle."],
        ],
        steps: [
          [
            "Triple angles",
            x`Upper part: $3\cos t-4\cos^3t = -\cos 3t$.
Lower part: $3\sin t-4\sin^3t = \sin 3t$.
$$\frac{-\cos 3t}{\sin 3t} = -\cot 3t$$`,
          ],
        ],
      },
      {
        title: "x = sin³t/√(cos 2t), y = cos³t/√(cos 2t)",
        t: [-0.66, 0.66],
        first: 0.3,
        view: { x: [-0.9, 0.9], y: [0.45, 1.5] },
        tall: { x: [-0.65, 0.65], y: [0.3, 1.7] },
        step: 0.25,
        end: "The slope is −cot 3t.",
      },
    ),
    make(
      8,
      "A dog on a leash",
      {
        x: x`a\left(\cos t+\log\tan\frac t2\right)`,
        y: x`a\sin t`,
        dx: x`\frac{a\cos^2t}{\sin t}`,
        dy: x`a\cos t`,
        how: [
          x`The derivative of $\log\tan\frac t2$ needs three layers:
$$\frac{1}{\tan\frac t2}\cdot\sec^2\frac t2\cdot\frac12 = \frac{1}{2\sin\frac t2\cos\frac t2} = \frac{1}{\sin t}$$
So
$$\frac{dx}{dt} = a\left(-\sin t+\frac{1}{\sin t}\right) = a\cdot\frac{1-\sin^2t}{\sin t}$$`,
          "",
        ],
        ratio: x`\frac{a\cos t\cdot\sin t}{a\cos^2t}`,
        result: x`\tan t`,
        used: ["sin", "cos", "log", "tan", "one"],
        letters: [["a", "length of the leash"]],
        end: "The dog always runs in the direction of the leash. The leash has the angle $t$, so the slope is $\\tan t$.",
      },
      {
        title: "A boy pulls a dog on a leash (a = 3)",
        kind: "leash",
        rest: { a: 3 },
        t: [0.14, 1.5],
        view: { x: [-7.4, 2.4], y: [-1.2, 4.2] },
        tall: { x: [-6, 1.6], y: [-2.6, 5.2] },
        end: "The slope is tan t: exactly the direction of the leash.",
      },
    ),
    make(
      9,
      "A path that opens like a bowl on its side",
      {
        letter: T,
        x: x`a\sec\theta`,
        y: x`b\tan\theta`,
        dx: x`a\sec\theta\tan\theta`,
        dy: x`b\sec^2\theta`,
        ratio: x`\frac{b\sec^2\theta}{a\sec\theta\tan\theta}`,
        result: x`\frac{b}{a\sin\theta}`,
        used: ["sec", "tan"],
        letters: [["a,\\ b", "fixed numbers"]],
        steps: [
          [
            "Cancel",
            x`$$\frac{b\sec\theta}{a\tan\theta} = \frac{b}{a}\cdot\frac{1}{\cos\theta}\cdot\frac{\cos\theta}{\sin\theta}$$`,
          ],
        ],
        end: x`This is $\frac ba\,\text{cosec}\,\theta$.`,
      },
      {
        title: "x = a sec θ, y = b tan θ for a = 2 and b = 1",
        rest: { a: 2, b: 1 },
        t: [-1.15, 1.15],
        first: 0.6,
        view: { x: [-1.4, 7], y: [-2.7, 2.7] },
        tall: { x: [-0.8, 5.4], y: [-3.4, 3.4] },
        end: "The slope is (b/a) cosec θ.",
      },
    ),
    make(
      10,
      "A thread comes off a spool",
      {
        letter: T,
        x: x`a(\cos\theta+\theta\sin\theta)`,
        y: x`a(\sin\theta-\theta\cos\theta)`,
        dx: x`a\theta\cos\theta`,
        dy: x`a\theta\sin\theta`,
        how: [
          x`Product rule for $\theta\sin\theta$: $\sin\theta+\theta\cos\theta$.
$$a(-\sin\theta+\sin\theta+\theta\cos\theta)$$`,
          x`Product rule for $\theta\cos\theta$: $\cos\theta-\theta\sin\theta$.
$$a(\cos\theta-\cos\theta+\theta\sin\theta)$$`,
        ],
        ratio: x`\frac{a\theta\sin\theta}{a\theta\cos\theta}`,
        result: x`\tan\theta`,
        used: ["product", "sin", "cos"],
        letters: [["a", "radius of the spool"]],
        end: "The end of the thread draws this path.",
      },
      thread,
    ),
    {
      n: 11,
      ask: x`If $x = \sqrt{a^{\sin^{-1}t}}$, $y = \sqrt{a^{\cos^{-1}t}}$, show that $\dfrac{dy}{dx} = -\dfrac yx$.`,
      topic: "Two roots with inverse functions",
      story: track11,
      ways: spread(track11, [
        free(
          "Multiply x and y",
          x`$\sin^{-1}t+\cos^{-1}t = \frac{\pi}{2}$. So the product is a fixed number.`,
          [
            [
              x`\sin^{-1}t+\cos^{-1}t = \frac{\pi}{2}`,
              "Both angles together are a right angle.",
            ],
            "implicit",
            "product",
          ],
          [
            ["a", "a fixed positive number"],
            ["t", "the parameter"],
          ],
          [
            [
              "Multiply",
              x`$$xy = \sqrt{a^{\sin^{-1}t+\cos^{-1}t}} = \sqrt{a^{\frac{\pi}{2}}}$$
This is a fixed number.`,
            ],
            [
              "Derivative",
              x`$$y+x\frac{dy}{dx} = 0\ \Rightarrow\ \frac{dy}{dx} = -\frac yx$$
(Shown)`,
            ],
          ],
          [
            "Multiply x and y",
            x`$$xy = \sqrt{a^{\sin^{-1}t}}\cdot\sqrt{a^{\cos^{-1}t}}$$
$$= \sqrt{a^{\sin^{-1}t+\cos^{-1}t}}$$`,
          ],
          [
            "Use the rule for both angles",
            x`$$xy = \sqrt{a^{\frac{\pi}{2}}}$$
There is no $t$ any more. So $xy$ is a fixed number.`,
          ],
          [
            "Derivative of both sides",
            x`Product rule on the left, 0 on the right.
$$y+x\frac{dy}{dx} = 0$$`,
          ],
          [
            "Solve",
            x`$$\frac{dy}{dx} = -\frac yx$$
(Shown)`,
          ],
        ),
        free(
          "Two speeds",
          "Find the derivative of x and of y for t. Then divide.",
          ["param", "logs", "asin", "acos"],
          [
            ["a", "a fixed positive number"],
            ["t", "the parameter"],
          ],
          [
            [
              "Derivatives",
              x`$$\frac{dx}{dt} = \frac{x\log a}{2\sqrt{1-t^2}}$$
$$\frac{dy}{dt} = \frac{-y\log a}{2\sqrt{1-t^2}}$$`,
            ],
            [
              "Divide",
              x`$$\frac{dy}{dx} = -\frac yx$$
(Shown)`,
            ],
          ],
          ["Logarithm of x", x`$$\log x = \frac12\sin^{-1}t\cdot\log a$$`],
          [
            "Derivative of x",
            x`$$\frac1x\cdot\frac{dx}{dt} = \frac{\log a}{2\sqrt{1-t^2}}$$
$$\frac{dx}{dt} = \frac{x\log a}{2\sqrt{1-t^2}}$$`,
          ],
          [
            "The same for y",
            x`The derivative of $\cos^{-1}t$ has a minus.
$$\frac{dy}{dt} = \frac{-y\log a}{2\sqrt{1-t^2}}$$`,
          ],
          [
            "Divide",
            x`$\log a$ and the root cancel.
$$\frac{dy}{dx} = \frac{-y}{x}$$
(Shown)`,
          ],
        ),
      ]),
      answer: x`$\dfrac{dy}{dx} = -\dfrac yx$`,
    },
  ],
  { "6": wheelModel, "10": threadModel },
);
