import { way, type Exercise } from "../shared/exercises";
import * as models from "./3d-models/stories";
import * as solids from "./2d-frames/solids";
import { sheet61 } from "./formula-sheet";
import { chapati, lights, paint, pizza, pond } from "./2d-frames/circles";
import {
  coaster,
  factory,
  ladder,
  screen,
  shop,
  shopTwo,
} from "./2d-frames/stories";

const x = String.raw;

export const exercise61: Exercise = {
  id: "6.1",
  title: "Exercise 6.1",
  about: "Rate of change of quantities",
  sheet: sheet61,
  questions: [
    {
      n: 1,
      ask: x`Find the rate of change of the area of a circle with respect to its radius $r$ when (a) $r = 3$ cm (b) $r = 4$ cm`,
      topic: "Circle",
      story: chapati,
      ways: [
        {
          name: "Differentiate with respect to r",
          idea: "Write the area with $r$. The derivative $\\dfrac{dA}{dr}$ is the rate that we want.",
          steps: [
            {
              title: "What is given",
              text: x`A circle with the radius $r$. The question says “with respect to its radius”, so we need $\dfrac{dA}{dr}$. There is no time in this question.`,
              at: 2,
            },
            {
              title: "Write the formula",
              text: x`The area of a circle is:
$$A = \pi r^2$$`,
              at: 2.5,
            },
            {
              title: "Differentiate",
              text: x`$\pi$ is only a number, so it stays. The derivative of $r^2$ is $2r$.
$$\frac{dA}{dr} = \pi\cdot\frac{d}{dr}\left(r^2\right) = \pi\cdot 2r = 2\pi r$$
This is the length of the edge. The new area is a thin ring along the edge.`,
              at: 3,
            },
            {
              title: "(a) Put r = 3 cm",
              text: x`$$\frac{dA}{dr} = 2\pi\times 3 = 6\pi$$`,
              at: 3,
            },
            {
              title: "(b) Put r = 4 cm",
              text: x`$$\frac{dA}{dr} = 2\pi\times 4 = 8\pi$$
The larger circle has a longer edge, so its area grows faster.`,
              at: 4,
            },
          ],
        },
      ],
      answer: x`(a) $6\pi$ cm²/cm  (b) $8\pi$ cm²/cm`,
    },
    {
      n: 2,
      ask: x`The volume of a cube is increasing at the rate of 8 cm³/s. How fast is the surface area increasing when the length of an edge is 12 cm?`,
      topic: "Cube",
      story: solids.volumeCube,
      solid: models.cubeVolume,
      ways: [
        {
          name: "Chain rule in two steps",
          idea: "First find how fast the edge grows. Then use it for the surface.",
          steps: [
            {
              title: "What is given",
              text: x`Let the edge of the cube be $x$, its volume $V$ and its surface area $S$.
$$\frac{dV}{dt} = 8\ \text{cm}^3/\text{s},\qquad x = 12\ \text{cm}$$
We need $\dfrac{dS}{dt}$.`,
              at: 6,
            },
            {
              title: "Write the formulas",
              text: x`$$V = x^3$$
$$S = 6x^2$$
Both depend on $x$. So we first find how fast $x$ grows.`,
              at: 9,
            },
            {
              title: "Differentiate the volume",
              text: x`Use the chain rule, because $x$ changes with the time.
$$\frac{dV}{dt} = 3x^2\cdot\frac{dx}{dt}$$`,
              at: 12,
            },
            {
              title: "Find dx/dt",
              text: x`Put $\dfrac{dV}{dt} = 8$ and divide by $3x^2$.
$$8 = 3x^2\cdot\frac{dx}{dt}$$
$$\frac{dx}{dt} = \frac{8}{3x^2}$$`,
              at: 12,
            },
            {
              title: "Differentiate the surface",
              text: x`$$\frac{dS}{dt} = 6\cdot 2x\cdot\frac{dx}{dt} = 12x\cdot\frac{dx}{dt}$$
Now use the $\dfrac{dx}{dt}$ that we found.
$$\frac{dS}{dt} = 12x\cdot\frac{8}{3x^2} = \frac{96x}{3x^2} = \frac{32}{x}$$`,
              at: 12,
            },
            {
              title: "Put x = 12 cm",
              text: x`$$\frac{dS}{dt} = \frac{32}{12} = \frac{8}{3}$$`,
              at: 12,
            },
          ],
        },
        way(
          "Surface from the volume",
          "Write the surface with $V$ only. Then one derivative is enough.",
          [
            "Remove the edge",
            x`$$V = x^3\ \Rightarrow\ x = V^{\frac13}$$
$$S = 6x^2 = 6V^{\frac23}$$`,
            6,
          ],
          [
            "Differentiate with respect to time",
            x`$$\frac{dS}{dt} = 6\cdot\frac23V^{-\frac13}\cdot\frac{dV}{dt} = \frac{4}{V^{\frac13}}\cdot\frac{dV}{dt}$$
Now $V^{\frac13}$ is again the edge $x$.
$$\frac{dS}{dt} = \frac4x\cdot\frac{dV}{dt}$$`,
            9,
          ],
          [
            "Put the values",
            x`$$\frac{dS}{dt} = \frac{4}{12}\times 8 = \frac83$$`,
            12,
          ],
        ),
      ],
      answer: x`The surface area increases at $\dfrac{8}{3}$ cm²/s.`,
    },
    {
      n: 3,
      ask: x`The radius of a circle is increasing uniformly at the rate of 3 cm/s. Find the rate at which the area of the circle is increasing when the radius is 10 cm.`,
      topic: "Circle",
      story: paint,
      ways: [
        {
          name: "Chain rule",
          idea: "The area depends on $r$, and $r$ depends on the time. The chain rule joins the two rates.",
          steps: [
            {
              title: "What is given",
              text: x`$$\frac{dr}{dt} = 3\ \text{cm/s},\qquad r = 10\ \text{cm}$$
We need how fast the area grows with time: $\dfrac{dA}{dt}$.`,
              at: 4,
            },
            {
              title: "Write the formula",
              text: x`$$A = \pi r^2$$`,
              at: 6,
            },
            {
              title: "Differentiate with respect to time",
              text: x`The radius $r$ itself changes with time. So the chain rule gives one more factor $\dfrac{dr}{dt}$.
$$\frac{dA}{dt} = \frac{dA}{dr}\cdot\frac{dr}{dt} = 2\pi r\cdot\frac{dr}{dt}$$`,
              at: 8,
            },
            {
              title: "Put the values",
              text: x`$$\frac{dA}{dt} = 2\pi\times 10\times 3$$
$$= 60\pi$$`,
              at: 10,
            },
            {
              title: "What it means",
              text: x`At this moment about $60\pi \approx 188.5$ cm² of floor are covered in one second. At $r = 5$ cm it was only $30\pi$. Double the radius gives double the rate.`,
              at: 10,
            },
          ],
        },
      ],
      answer: x`The area increases at $60\pi$ cm²/s.`,
    },
    {
      n: 4,
      ask: x`An edge of a variable cube is increasing at the rate of 3 cm/s. How fast is the volume of the cube increasing when the edge is 10 cm long?`,
      topic: "Cube",
      story: solids.edgeCube,
      solid: models.cubeEdge,
      ways: [
        {
          name: "Chain rule",
          idea: "The volume depends on the edge, and the edge depends on the time. The chain rule joins the two rates.",
          steps: [
            {
              title: "What is given",
              text: x`Let the edge of the cube be $x$.
$$\frac{dx}{dt} = 3\ \text{cm/s},\qquad x = 10\ \text{cm}$$
We need $\dfrac{dV}{dt}$.`,
              at: 5,
            },
            {
              title: "Write the formula",
              text: x`$$V = x^3$$`,
              at: 6,
            },
            {
              title: "Differentiate with respect to time",
              text: x`The derivative of $x^3$ is $3x^2$. The chain rule adds the factor $\dfrac{dx}{dt}$.
$$\frac{dV}{dt} = 3x^2\cdot\frac{dx}{dt}$$
In the model you see this $3x^2$: three new layers, each with the area $x^2$.`,
              at: 8,
            },
            {
              title: "Put the values",
              text: x`First square the edge, then multiply.
$$\frac{dV}{dt} = 3\times(10)^2\times 3$$
$$= 3\times 100\times 3 = 900$$`,
              at: 10,
            },
          ],
        },
      ],
      answer: x`The volume increases at 900 cm³/s.`,
    },
    {
      n: 5,
      ask: x`A stone is dropped into a quiet lake and waves move in circles at the speed of 5 cm/s. At the instant when the radius of the circular wave is 8 cm, how fast is the enclosed area increasing?`,
      topic: "Circle",
      story: pond,
      ways: [
        {
          name: "Chain rule",
          idea: "The area depends on $r$, and $r$ depends on the time. The chain rule joins the two rates.",
          steps: [
            {
              title: "What is given",
              text: x`The wave is a circle. Its speed is the rate at which the radius grows.
$$\frac{dr}{dt} = 5\ \text{cm/s},\qquad r = 8\ \text{cm}$$
We need $\dfrac{dA}{dt}$ for the area inside the wave.`,
              at: 3,
            },
            {
              title: "Write the formula",
              text: x`$$A = \pi r^2$$`,
              at: 5,
            },
            {
              title: "Differentiate with respect to time",
              text: x`$$\frac{dA}{dt} = \frac{dA}{dr}\cdot\frac{dr}{dt} = 2\pi r\cdot\frac{dr}{dt}$$
$2\pi r$ is the length of the wave. $\dfrac{dr}{dt}$ is how far it moves in one second.`,
              at: 6.5,
            },
            {
              title: "Put the values",
              text: x`$$\frac{dA}{dt} = 2\pi\times 8\times 5$$
$$= 80\pi$$`,
              at: 8,
            },
            {
              title: "What it means",
              text: x`The speed of the wave stays 5 cm/s, but the area grows faster and faster: $40\pi$ at $r = 4$ cm and $80\pi$ at $r = 8$ cm.`,
              at: 8,
            },
          ],
        },
      ],
      answer: x`The enclosed area increases at $80\pi$ cm²/s.`,
    },
    {
      n: 6,
      ask: x`The radius of a circle is increasing at the rate of 0.7 cm/s. What is the rate of increase of its circumference?`,
      topic: "Circle",
      story: lights,
      ways: [
        {
          name: "Chain rule",
          idea: "The circumference depends on $r$, and $r$ depends on the time.",
          steps: [
            {
              title: "What is given",
              text: x`$$\frac{dr}{dt} = 0.7\ \text{cm/s}$$
We need $\dfrac{dC}{dt}$ for the circumference $C$. No radius is given. Let us see why.`,
              at: 3,
            },
            {
              title: "Write the formula",
              text: x`$$C = 2\pi r$$`,
              at: 5,
            },
            {
              title: "Differentiate with respect to time",
              text: x`$2\pi$ is a number and stays. The derivative of $r$ is $\dfrac{dr}{dt}$.
$$\frac{dC}{dt} = 2\pi\cdot\frac{dr}{dt}$$
There is no $r$ on the right side. So the size of the circle does not matter.`,
              at: 7,
            },
            {
              title: "Put the value",
              text: x`$$\frac{dC}{dt} = 2\pi\times 0.7 = 1.4\pi$$`,
              at: 10,
            },
          ],
        },
      ],
      answer: x`The circumference increases at $1.4\pi$ cm/s.`,
    },
    {
      n: 7,
      ask: x`The length $x$ of a rectangle is decreasing at the rate of 5 cm/minute and the width $y$ is increasing at the rate of 4 cm/minute. When $x = 8$ cm and $y = 6$ cm, find the rates of change of (a) the perimeter, and (b) the area of the rectangle.`,
      topic: "Rectangle",
      story: screen,
      ways: [
        {
          name: "Rules for sum and product",
          idea: "Differentiate the formulas of the perimeter and of the area with respect to time.",
          steps: [
            {
              title: "What is given",
              text: x`Decreasing means a minus sign. Increasing means a plus sign.
$$\frac{dx}{dt} = -5,\qquad \frac{dy}{dt} = +4\quad(\text{cm/min})$$
At this moment $x = 8$ cm and $y = 6$ cm.`,
              at: -0.6,
            },
            {
              title: "(a) Formula for the perimeter",
              text: x`$$P = 2(x+y)$$
Differentiate both sides with respect to time.
$$\frac{dP}{dt} = 2\left(\frac{dx}{dt}+\frac{dy}{dt}\right)$$`,
              at: -0.3,
            },
            {
              title: "(a) Put the values",
              text: x`$$\frac{dP}{dt} = 2(-5+4) = 2(-1) = -2$$
The minus sign says that the perimeter gets smaller.`,
              at: 0,
            },
            {
              title: "(b) Formula for the area",
              text: x`$$A = x\,y$$
Both $x$ and $y$ change, so we need the product rule.
$$\frac{dA}{dt} = x\cdot\frac{dy}{dt}+y\cdot\frac{dx}{dt}$$`,
              at: 0,
            },
            {
              title: "(b) Put the values",
              text: x`$$\frac{dA}{dt} = 8\times 4+6\times(-5)$$
$$= 32-30 = 2$$
In the picture: the green part wins 32, the red part loses 30. So the area still grows a little.`,
              at: 0,
            },
          ],
        },
        way(
          "Write x and y with the time",
          "Let the time be $t$ minutes after this moment. Then both sides are simple expressions of $t$.",
          [
            "Write the sides",
            x`$$x = 8-5t,\qquad y = 6+4t$$
At this moment $t = 0$.`,
            0,
          ],
          [
            "(a) Perimeter",
            x`$$P = 2(x+y) = 2(14-t) = 28-2t$$
$$\frac{dP}{dt} = -2$$`,
            0.2,
          ],
          [
            "(b) Area",
            x`$$A = (8-5t)(6+4t) = 48+2t-20t^2$$
$$\frac{dA}{dt} = 2-40t$$
At $t = 0$ this is 2.`,
            0,
          ],
        ),
      ],
      answer: x`(a) The perimeter decreases at 2 cm/min.  (b) The area increases at 2 cm²/min.`,
    },
    {
      n: 8,
      ask: x`A balloon, which always remains spherical on inflation, is being inflated by pumping in 900 cubic centimetres of gas per second. Find the rate at which the radius of the balloon increases when the radius is 15 cm.`,
      topic: "Sphere",
      story: solids.pumping,
      solid: models.pump,
      ways: [
        {
          name: "Chain rule",
          idea: "Write the volume with $r$, differentiate with respect to time, and solve for $\\dfrac{dr}{dt}$.",
          steps: [
            {
              title: "What is given",
              text: x`The gas that is pumped in is the rate of the volume.
$$\frac{dV}{dt} = 900\ \text{cm}^3/\text{s},\qquad r = 15\ \text{cm}$$
We need $\dfrac{dr}{dt}$.`,
              at: 6,
            },
            {
              title: "Write the formula",
              text: x`The balloon is a sphere.
$$V = \frac{4}{3}\pi r^3$$`,
              at: 9,
            },
            {
              title: "Differentiate with respect to time",
              text: x`The derivative of $r^3$ is $3r^2$. The 3 cancels with the 3 below the line.
$$\frac{dV}{dt} = \frac{4}{3}\pi\cdot 3r^2\cdot\frac{dr}{dt}$$
$$= 4\pi r^2\cdot\frac{dr}{dt}$$`,
              at: 12,
            },
            {
              title: "Put the values",
              text: x`$$900 = 4\pi\times(15)^2\times\frac{dr}{dt}$$
$$900 = 4\pi\times 225\times\frac{dr}{dt}$$
$$900 = 900\pi\times\frac{dr}{dt}$$`,
              at: 15,
            },
            {
              title: "Solve for dr/dt",
              text: x`Divide both sides by $900\pi$.
$$\frac{dr}{dt} = \frac{900}{900\pi} = \frac{1}{\pi}$$
This is about 0.32 cm in one second. At $r = 5$ cm it was 9 times faster.`,
              at: 15,
            },
          ],
        },
      ],
      answer: x`The radius increases at $\dfrac{1}{\pi}$ cm/s.`,
    },
    {
      n: 9,
      ask: x`A balloon, which always remains spherical has a variable radius. Find the rate at which its volume is increasing with the radius when the later is 10 cm.`,
      topic: "Sphere",
      story: solids.thinSkin,
      solid: models.skin,
      ways: [
        {
          name: "Differentiate with respect to r",
          idea: "Write the volume with $r$. The derivative $\\dfrac{dV}{dr}$ is the rate that we want.",
          steps: [
            {
              title: "What is given",
              text: x`A balloon in the shape of a sphere with $r = 10$ cm. The words “increasing **with the radius**” mean: find $\dfrac{dV}{dr}$. There is no time in this question.`,
              at: 5,
            },
            {
              title: "Write the formula",
              text: x`$$V = \frac{4}{3}\pi r^3$$`,
              at: 6,
            },
            {
              title: "Differentiate with respect to r",
              text: x`$$\frac{dV}{dr} = \frac{4}{3}\pi\cdot 3r^2$$
$$= 4\pi r^2$$
This is the surface area of the sphere. The new volume lies like a thin skin on the balloon.`,
              at: 8,
            },
            {
              title: "Put r = 10 cm",
              text: x`$$\frac{dV}{dr} = 4\pi\times(10)^2$$
$$= 4\pi\times 100 = 400\pi$$`,
              at: 10,
            },
          ],
        },
      ],
      answer: x`The volume increases at $400\pi$ cm³/cm.`,
    },
    {
      n: 10,
      ask: x`A ladder 5 m long is leaning against a wall. The bottom of the ladder is pulled along the ground, away from the wall, at the rate of 2 cm/s. How fast is its height on the wall decreasing when the foot of the ladder is 4 m away from the wall?`,
      topic: "Ladder",
      story: ladder,
      ways: [
        {
          name: "Differentiate the relation",
          idea: "Use the Pythagoras theorem and differentiate it as it is. No root is needed.",
          steps: [
            {
              title: "What is given",
              text: x`Let the foot of the ladder be $x$ from the wall, and the top at the height $y$.
$$\text{ladder} = 5\ \text{m},\qquad \frac{dx}{dt} = 2\ \text{cm/s},\qquad x = 4\ \text{m}$$
We need $\dfrac{dy}{dt}$.`,
              at: 2,
            },
            {
              title: "Write the relation",
              text: x`The wall, the ground and the ladder make a right triangle. By the Pythagoras theorem:
$$x^2+y^2 = 5^2$$
$$x^2+y^2 = 25$$`,
              at: 3,
            },
            {
              title: "Find the height at this moment",
              text: x`Put $x = 4$.
$$16+y^2 = 25$$
$$y^2 = 9$$
$$y = 3\ \text{m}$$`,
              at: 4,
            },
            {
              title: "Differentiate the relation",
              text: x`The length 5 never changes, so the right side becomes 0.
$$2x\cdot\frac{dx}{dt}+2y\cdot\frac{dy}{dt} = 0$$
$$2y\cdot\frac{dy}{dt} = -2x\cdot\frac{dx}{dt}$$
$$\frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$$`,
              at: 4,
            },
            {
              title: "Put the values",
              text: x`$$\frac{dy}{dt} = -\frac{4}{3}\times 2 = -\frac{8}{3}$$
$x$ and $y$ are both in metres, so the metres cancel. The answer is in cm/s, like $\dfrac{dx}{dt}$. The minus sign says that the height gets smaller.`,
              at: 4,
            },
          ],
        },
        way(
          "Height as a function of x",
          "Write the height with a root, and use the chain rule.",
          ["Write the height", x`$$y = \sqrt{25-x^2}$$`, 2],
          [
            "Differentiate",
            x`$$\frac{dy}{dx} = \frac{-2x}{2\sqrt{25-x^2}} = \frac{-x}{\sqrt{25-x^2}}$$
$$\frac{dy}{dt} = \frac{-x}{\sqrt{25-x^2}}\cdot\frac{dx}{dt}$$`,
            3,
          ],
          [
            "Put the values",
            x`$$\frac{dy}{dt} = \frac{-4}{\sqrt{25-16}}\times 2 = -\frac43\times 2 = -\frac83$$
The minus sign says that the height gets smaller.`,
            4,
          ],
        ),
      ],
      answer: x`The height decreases at $\dfrac{8}{3}$ cm/s.`,
    },
    {
      n: 11,
      ask: x`A particle moves along the curve $6y = x^3+2$. Find the points on the curve at which the $y$-coordinate is changing 8 times as fast as the $x$-coordinate.`,
      topic: "Curve",
      story: coaster,
      ways: [
        {
          name: "Differentiate with respect to time",
          idea: "Differentiate the equation of the curve with respect to $t$. Then use the condition of the question.",
          steps: [
            {
              title: "What is given",
              text: x`$$6y = x^3+2$$
“$y$ changes 8 times as fast as $x$” means:
$$\frac{dy}{dt} = 8\cdot\frac{dx}{dt}$$`,
              at: 1,
            },
            {
              title: "Differentiate the curve",
              text: x`Differentiate both sides with respect to time. The 2 is a number, so it goes away.
$$6\cdot\frac{dy}{dt} = 3x^2\cdot\frac{dx}{dt}$$`,
              at: 2,
            },
            {
              title: "Use the condition",
              text: x`Put $8\cdot\dfrac{dx}{dt}$ in the place of $\dfrac{dy}{dt}$.
$$6\times 8\cdot\frac{dx}{dt} = 3x^2\cdot\frac{dx}{dt}$$
Now $\dfrac{dx}{dt}$ is on both sides and cancels.
$$48 = 3x^2$$`,
              at: 3,
            },
            {
              title: "Solve for x",
              text: x`$$x^2 = \frac{48}{3} = 16$$
$$x = +4\quad\text{or}\quad x = -4$$`,
              at: 4,
            },
            {
              title: "Find y for x = 4",
              text: x`$$6y = 4^3+2 = 66$$
$$y = \frac{66}{6} = 11$$`,
              at: 4,
            },
            {
              title: "Find y for x = −4",
              text: x`$$6y = (-4)^3+2 = -64+2 = -62$$
$$y = \frac{-62}{6} = -\frac{31}{3}$$`,
              at: -4,
            },
          ],
        },
        way(
          "Use the slope of the curve",
          "“8 times as fast” means that the slope $\\dfrac{dy}{dx}$ is 8.",
          [
            "Write y and differentiate",
            x`$$y = \frac{x^3+2}{6}$$
$$\frac{dy}{dx} = \frac{3x^2}{6} = \frac{x^2}{2}$$`,
            2,
          ],
          [
            "Put the slope equal to 8",
            x`$$\frac{x^2}{2} = 8\ \Rightarrow\ x^2 = 16\ \Rightarrow\ x = \pm 4$$`,
            4,
          ],
          [
            "Find y",
            x`$$x = 4:\quad y = \frac{64+2}{6} = 11$$
$$x = -4:\quad y = \frac{-64+2}{6} = -\frac{31}{3}$$`,
            -4,
          ],
        ),
      ],
      answer: x`The points are $(4,\,11)$ and $\left(-4,\,-\dfrac{31}{3}\right)$.`,
    },
    {
      n: 12,
      ask: x`The radius of an air bubble is increasing at the rate of $\dfrac{1}{2}$ cm/s. At what rate is the volume of the bubble increasing when the radius is 1 cm?`,
      topic: "Sphere",
      story: solids.airBubble,
      solid: models.bubble,
      ways: [
        {
          name: "Chain rule",
          idea: "The volume depends on $r$, and $r$ depends on the time.",
          steps: [
            {
              title: "What is given",
              text: x`$$\frac{dr}{dt} = \frac{1}{2}\ \text{cm/s},\qquad r = 1\ \text{cm}$$
We need $\dfrac{dV}{dt}$.`,
              at: 0.5,
            },
            {
              title: "Write the formula",
              text: x`An air bubble is a sphere.
$$V = \frac{4}{3}\pi r^3$$`,
              at: 0.7,
            },
            {
              title: "Differentiate with respect to time",
              text: x`$$\frac{dV}{dt} = \frac{4}{3}\pi\cdot 3r^2\cdot\frac{dr}{dt}$$
$$= 4\pi r^2\cdot\frac{dr}{dt}$$`,
              at: 0.85,
            },
            {
              title: "Put the values",
              text: x`$$\frac{dV}{dt} = 4\pi\times(1)^2\times\frac{1}{2}$$
$$= 2\pi$$`,
              at: 1,
            },
          ],
        },
      ],
      answer: x`The volume increases at $2\pi$ cm³/s.`,
    },
    {
      n: 13,
      ask: x`A balloon, which always remains spherical, has a variable diameter $\dfrac{3}{2}(2x+1)$. Find the rate of change of its volume with respect to $x$.`,
      topic: "Sphere",
      story: solids.stretching,
      solid: models.stretch,
      ways: [
        {
          name: "Write V with x",
          idea: "Find the radius, put it into the volume, and differentiate with respect to $x$.",
          steps: [
            {
              title: "What is given",
              text: x`$$\text{Diameter} = \frac{3}{2}(2x+1)$$
The question says “with respect to $x$”, so we need $\dfrac{dV}{dx}$.`,
              at: 0.5,
            },
            {
              title: "Find the radius",
              text: x`The radius is half of the diameter.
$$r = \frac{1}{2}\times\frac{3}{2}(2x+1) = \frac{3}{4}(2x+1)$$`,
              at: 0.8,
            },
            {
              title: "Write the volume with x only",
              text: x`$$V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi\left[\frac{3}{4}(2x+1)\right]^3$$
$$= \frac{4}{3}\pi\times\frac{27}{64}(2x+1)^3$$
$$= \frac{9\pi}{16}(2x+1)^3$$`,
              at: 1.2,
            },
            {
              title: "Differentiate with respect to x",
              text: x`The power 3 comes down. The bracket $2x+1$ gives one more factor 2.
$$\frac{dV}{dx} = \frac{9\pi}{16}\times 3(2x+1)^2\times 2$$`,
              at: 1.6,
            },
            {
              title: "Simplify",
              text: x`$$\frac{dV}{dx} = \frac{54\pi}{16}(2x+1)^2$$
$$= \frac{27\pi}{8}(2x+1)^2$$`,
              at: 2,
            },
          ],
        },
        way(
          "Chain rule",
          "Find $\\dfrac{dV}{dr}$ and $\\dfrac{dr}{dx}$, and multiply them.",
          [
            "Find the radius",
            x`$$r = \frac34(2x+1)$$
$$\frac{dr}{dx} = \frac34\times 2 = \frac32$$`,
            0.8,
          ],
          [
            "Differentiate the volume with r",
            x`$$V = \frac43\pi r^3\ \Rightarrow\ \frac{dV}{dr} = 4\pi r^2$$`,
            1.2,
          ],
          [
            "Multiply",
            x`$$\frac{dV}{dx} = 4\pi r^2\cdot\frac32 = 6\pi r^2$$
$$= 6\pi\cdot\frac{9}{16}(2x+1)^2 = \frac{27\pi}{8}(2x+1)^2$$`,
            2,
          ],
        ),
      ],
      answer: x`$\dfrac{dV}{dx} = \dfrac{27\pi}{8}(2x+1)^2$`,
    },
    {
      n: 14,
      ask: x`Sand is pouring from a pipe at the rate of 12 cm³/s. The falling sand forms a cone on the ground in such a way that the height of the cone is always one-sixth of the radius of the base. How fast is the height of the sand cone increasing when the height is 4 cm?`,
      topic: "Cone",
      story: solids.sandCone,
      solid: models.sand,
      ways: [
        {
          name: "One letter only",
          idea: "Use $r = 6h$, so that the volume has only the letter $h$.",
          steps: [
            {
              title: "What is given",
              text: x`The sand that falls is the rate of the volume.
$$\frac{dV}{dt} = 12\ \text{cm}^3/\text{s},\qquad h = 4\ \text{cm}$$
We need $\dfrac{dh}{dt}$.`,
              at: 2,
            },
            {
              title: "Use the extra relation",
              text: x`The height is one-sixth of the radius.
$$h = \frac{r}{6}$$
$$r = 6h$$`,
              at: 2.5,
            },
            {
              title: "Write the volume with h only",
              text: x`$$V = \frac{1}{3}\pi r^2h$$
$$= \frac{1}{3}\pi(6h)^2h$$
$$= \frac{1}{3}\pi\times 36h^2\times h = 12\pi h^3$$`,
              at: 3,
            },
            {
              title: "Differentiate with respect to time",
              text: x`$$\frac{dV}{dt} = 12\pi\cdot 3h^2\cdot\frac{dh}{dt}$$
$$= 36\pi h^2\cdot\frac{dh}{dt}$$`,
              at: 3.5,
            },
            {
              title: "Put the values",
              text: x`$$12 = 36\pi\times(4)^2\times\frac{dh}{dt}$$
$$12 = 576\pi\times\frac{dh}{dt}$$`,
              at: 4,
            },
            {
              title: "Solve for dh/dt",
              text: x`$$\frac{dh}{dt} = \frac{12}{576\pi} = \frac{1}{48\pi}$$
This is very slow, because the cone is already wide. The same sand makes only a thin layer.`,
              at: 4,
            },
          ],
        },
      ],
      answer: x`The height increases at $\dfrac{1}{48\pi}$ cm/s.`,
    },
    {
      n: 15,
      ask: x`The total cost $C(x)$ in Rupees associated with the production of $x$ units of an item is given by $C(x) = 0.007x^3-0.003x^2+15x+4000$. Find the marginal cost when 17 units are produced.`,
      topic: "Cost",
      story: factory,
      ways: [
        {
          name: "Differentiate the cost",
          idea: "The marginal cost is the derivative of the total cost.",
          steps: [
            {
              title: "What is given",
              text: x`$$C(x) = 0.007x^3-0.003x^2$$
$$\qquad +\,15x+4000$$
$x = 17$ units are produced. **Marginal cost** means the rate of change of the cost: $\dfrac{dC}{dx}$.`,
              at: 6,
            },
            {
              title: "Differentiate each part",
              text: x`$$\frac{d}{dx}(0.007x^3) = 0.021x^2$$
$$\frac{d}{dx}(-0.003x^2) = -0.006x$$
$$\frac{d}{dx}(15x) = 15,\qquad \frac{d}{dx}(4000) = 0$$`,
              at: 10,
            },
            {
              title: "Write the marginal cost",
              text: x`$$MC = 0.021x^2-0.006x+15$$
The fixed cost 4000 is gone. It does not depend on the number of units.`,
              at: 14,
            },
            {
              title: "Put x = 17",
              text: x`$$0.021\times(17)^2-0.006\times 17+15$$
$$= 0.021\times 289-0.102+15$$
$$= 6.069-0.102+15$$
$$= 20.967$$`,
              at: 17,
            },
            {
              title: "What it means",
              text: x`One more unit after the 17th costs about ₹ 20.97.`,
              at: 17,
            },
          ],
        },
      ],
      answer: x`The marginal cost is ₹ 20.967 (about ₹ 20.97).`,
    },
    {
      n: 16,
      ask: x`The total revenue in Rupees received from the sale of $x$ units of a product is given by $R(x) = 13x^2+26x+15$. Find the marginal revenue when $x = 7$.`,
      topic: "Revenue",
      story: shop,
      ways: [
        {
          name: "Differentiate the revenue",
          idea: "The marginal revenue is the derivative of the total revenue.",
          steps: [
            {
              title: "What is given",
              text: x`$$R(x) = 13x^2+26x+15$$
$x = 7$ units are sold. **Marginal revenue** means the rate of change of the revenue: $\dfrac{dR}{dx}$.`,
              at: 3,
            },
            {
              title: "Differentiate each part",
              text: x`$$\frac{d}{dx}(13x^2) = 26x$$
$$\frac{d}{dx}(26x) = 26,\qquad \frac{d}{dx}(15) = 0$$`,
              at: 4,
            },
            {
              title: "Write the marginal revenue",
              text: x`$$MR = 26x+26$$`,
              at: 5,
            },
            {
              title: "Put x = 7",
              text: x`$$MR = 26\times 7+26$$
$$= 182+26 = 208$$
One more unit brings about ₹ 208.`,
              at: 7,
            },
          ],
        },
      ],
      answer: x`The marginal revenue is ₹ 208.`,
    },
    {
      n: 17,
      ask: x`The rate of change of the area of a circle with respect to its radius $r$ at $r = 6$ cm is`,
      options: [x`$10\pi$`, x`$12\pi$`, x`$8\pi$`, x`$11\pi$`],
      topic: "Circle",
      story: pizza,
      ways: [
        {
          name: "Differentiate with respect to r",
          idea: "Write the area with $r$ and differentiate.",
          steps: [
            {
              title: "What is given",
              text: x`A circle with $r = 6$ cm. “With respect to its radius” means: find $\dfrac{dA}{dr}$.`,
              at: 3,
            },
            {
              title: "Write the formula and differentiate",
              text: x`$$A = \pi r^2$$
$$\frac{dA}{dr} = \pi\cdot 2r = 2\pi r$$`,
              at: 4.5,
            },
            {
              title: "Put r = 6 cm",
              text: x`$$\frac{dA}{dr} = 2\pi\times 6 = 12\pi$$
This is option (B).`,
              at: 6,
            },
          ],
        },
      ],
      answer: x`(B) $12\pi$`,
    },
    {
      n: 18,
      ask: x`The total revenue in Rupees received from the sale of $x$ units of a product is given by $R(x) = 3x^2+36x+5$. The marginal revenue, when $x = 15$ is`,
      options: ["116", "96", "90", "126"],
      topic: "Revenue",
      story: shopTwo,
      ways: [
        {
          name: "Differentiate the revenue",
          idea: "The marginal revenue is the derivative of the total revenue.",
          steps: [
            {
              title: "What is given",
              text: x`$$R(x) = 3x^2+36x+5,\qquad x = 15$$
Marginal revenue means $\dfrac{dR}{dx}$.`,
              at: 5,
            },
            {
              title: "Differentiate",
              text: x`$$MR = \frac{dR}{dx} = 3\cdot 2x+36+0$$
$$= 6x+36$$`,
              at: 10,
            },
            {
              title: "Put x = 15",
              text: x`$$MR = 6\times 15+36$$
$$= 90+36 = 126$$
This is option (D).`,
              at: 15,
            },
          ],
        },
      ],
      answer: "(D) 126",
    },
  ],
};
