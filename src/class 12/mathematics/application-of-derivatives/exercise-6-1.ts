import type { Exercise } from "../shared/exercises";
import * as models from "./3d-models/stories";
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
  questions: [
    {
      n: 1,
      ask: x`Find the rate of change of the area of a circle with respect to its radius $r$ when (a) $r = 3$ cm (b) $r = 4$ cm`,
      topic: "Circle",
      story: chapati,
      steps: [
        {
          title: "Given",
          text: x`A circle with the radius $r$. We need $\dfrac{dA}{dr}$ at $r = 3$ and at $r = 4$.`,
          at: 2,
        },
        {
          title: "Formula",
          text: x`$$A = \pi r^2$$
$$\Rightarrow\quad \frac{dA}{dr} = 2\pi r$$`,
          at: 3,
        },
        {
          title: "Put (a) r = 3 cm",
          text: x`$$\frac{dA}{dr} = 2\pi(3) = 6\pi$$`,
          at: 3,
        },
        {
          title: "Put (b) r = 4 cm",
          text: x`$$\frac{dA}{dr} = 2\pi(4) = 8\pi$$`,
          at: 4,
        },
      ],
      answer: x`(a) $6\pi$ cm²/cm  (b) $8\pi$ cm²/cm`,
    },
    {
      n: 2,
      ask: x`The volume of a cube is increasing at the rate of 8 cm³/s. How fast is the surface area increasing when the length of an edge is 12 cm?`,
      topic: "Cube",
      story: models.cubeVolume,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dV}{dt} = 8$ cm³/s and the edge $x = 12$ cm. Find $\dfrac{dS}{dt}$.`,
          at: 6,
        },
        { title: "Formulas", text: x`$$V = x^3,\qquad S = 6x^2$$`, at: 9 },
        {
          title: "First find dx/dt",
          text: x`$$\frac{dV}{dt} = 3x^2\frac{dx}{dt} = 8$$
$$\Rightarrow\quad \frac{dx}{dt} = \frac{8}{3x^2}$$`,
          at: 12,
        },
        {
          title: "Then the surface",
          text: x`$$\frac{dS}{dt} = 12x\cdot\frac{dx}{dt} = 12x\cdot\frac{8}{3x^2} = \frac{32}{x}$$
$$= \frac{32}{12} = \frac{8}{3}$$`,
          at: 12,
        },
      ],
      answer: x`The surface area increases at $\dfrac{8}{3}$ cm²/s.`,
    },
    {
      n: 3,
      ask: x`The radius of a circle is increasing uniformly at the rate of 3 cm/s. Find the rate at which the area of the circle is increasing when the radius is 10 cm.`,
      topic: "Circle",
      story: paint,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dr}{dt} = 3$ cm/s and $r = 10$ cm. Find $\dfrac{dA}{dt}$.`,
          at: 4,
        },
        {
          title: "Formula",
          text: x`$$A = \pi r^2$$
$$\Rightarrow\quad \frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}$$`,
          at: 7,
        },
        {
          title: "Put the values",
          text: x`$$\frac{dA}{dt} = 2\pi(10)(3) = 60\pi$$`,
          at: 10,
        },
      ],
      answer: x`The area increases at $60\pi$ cm²/s.`,
    },
    {
      n: 4,
      ask: x`An edge of a variable cube is increasing at the rate of 3 cm/s. How fast is the volume of the cube increasing when the edge is 10 cm long?`,
      topic: "Cube",
      story: models.cubeEdge,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dx}{dt} = 3$ cm/s and the edge $x = 10$ cm. Find $\dfrac{dV}{dt}$.`,
          at: 5,
        },
        {
          title: "Formula",
          text: x`$$V = x^3$$
$$\Rightarrow\quad \frac{dV}{dt} = 3x^2\,\frac{dx}{dt}$$
In the model you see the $3x^2$: three new layers, each with the area $x^2$.`,
          at: 8,
        },
        {
          title: "Put the values",
          text: x`$$\frac{dV}{dt} = 3(10)^2(3) = 900$$`,
          at: 10,
        },
      ],
      answer: x`The volume increases at 900 cm³/s.`,
    },
    {
      n: 5,
      ask: x`A stone is dropped into a quiet lake and waves move in circles at the speed of 5 cm/s. At the instant when the radius of the circular wave is 8 cm, how fast is the enclosed area increasing?`,
      topic: "Circle",
      story: pond,
      steps: [
        {
          title: "Given",
          text: x`The speed of the wave is the rate of the radius: $\dfrac{dr}{dt} = 5$ cm/s. At this moment $r = 8$ cm.`,
          at: 3,
        },
        {
          title: "Formula",
          text: x`$$A = \pi r^2$$
$$\Rightarrow\quad \frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}$$`,
          at: 6,
        },
        {
          title: "Put the values",
          text: x`$$\frac{dA}{dt} = 2\pi(8)(5) = 80\pi$$`,
          at: 8,
        },
      ],
      answer: x`The enclosed area increases at $80\pi$ cm²/s.`,
    },
    {
      n: 6,
      ask: x`The radius of a circle is increasing at the rate of 0.7 cm/s. What is the rate of increase of its circumference?`,
      topic: "Circle",
      story: lights,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dr}{dt} = 0.7$ cm/s. Find $\dfrac{dC}{dt}$. No radius is given, and we will see why.`,
          at: 3,
        },
        {
          title: "Formula",
          text: x`$$C = 2\pi r$$
$$\Rightarrow\quad \frac{dC}{dt} = 2\pi\,\frac{dr}{dt}$$
There is no $r$ on the right side. The size of the circle does not matter.`,
          at: 6,
        },
        {
          title: "Put the value",
          text: x`$$\frac{dC}{dt} = 2\pi(0.7) = 1.4\pi$$`,
          at: 10,
        },
      ],
      answer: x`The circumference increases at $1.4\pi$ cm/s.`,
    },
    {
      n: 7,
      ask: x`The length $x$ of a rectangle is decreasing at the rate of 5 cm/minute and the width $y$ is increasing at the rate of 4 cm/minute. When $x = 8$ cm and $y = 6$ cm, find the rates of change of (a) the perimeter, and (b) the area of the rectangle.`,
      topic: "Rectangle",
      story: screen,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dx}{dt} = -5$ (decreasing) and $\dfrac{dy}{dt} = +4$ (increasing), in cm/min. At this moment $x = 8$ and $y = 6$.`,
          at: -0.6,
        },
        {
          title: "(a) Perimeter",
          text: x`$$P = 2(x+y)$$
$$\frac{dP}{dt} = 2\left(\frac{dx}{dt}+\frac{dy}{dt}\right)$$
$$= 2(-5+4) = -2$$`,
          at: 0,
        },
        {
          title: "(b) Area",
          text: x`Use the product rule for $A = xy$.
$$\frac{dA}{dt} = x\frac{dy}{dt}+y\frac{dx}{dt}$$
$$= 8(4)+6(-5) = 2$$
In the picture: green won 32, red lost 30.`,
          at: 0,
        },
      ],
      answer: x`(a) The perimeter decreases at 2 cm/min.  (b) The area increases at 2 cm²/min.`,
    },
    {
      n: 8,
      ask: x`A balloon, which always remains spherical on inflation, is being inflated by pumping in 900 cubic centimetres of gas per second. Find the rate at which the radius of the balloon increases when the radius is 15 cm.`,
      topic: "Sphere",
      story: models.pump,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dV}{dt} = 900$ cm³/s and $r = 15$ cm. Find $\dfrac{dr}{dt}$.`,
          at: 6,
        },
        {
          title: "Formula",
          text: x`$$V = \frac{4}{3}\pi r^3$$
$$\Rightarrow\quad \frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}$$`,
          at: 10,
        },
        {
          title: "Put the values",
          text: x`$$900 = 4\pi(15)^2\,\frac{dr}{dt} = 900\pi\,\frac{dr}{dt}$$
$$\Rightarrow\quad \frac{dr}{dt} = \frac{1}{\pi}$$`,
          at: 15,
        },
      ],
      answer: x`The radius increases at $\dfrac{1}{\pi}$ cm/s.`,
    },
    {
      n: 9,
      ask: x`A balloon, which always remains spherical has a variable radius. Find the rate at which its volume is increasing with the radius when the later is 10 cm.`,
      topic: "Sphere",
      story: models.skin,
      steps: [
        {
          title: "Given",
          text: x`A sphere with $r = 10$ cm. “With the radius” means: find $\dfrac{dV}{dr}$. There is no time here.`,
          at: 5,
        },
        {
          title: "Formula",
          text: x`$$V = \frac{4}{3}\pi r^3$$
$$\Rightarrow\quad \frac{dV}{dr} = 4\pi r^2$$
This is the surface of the sphere: the new volume is one thin skin.`,
          at: 7,
        },
        {
          title: "Put the value",
          text: x`$$\frac{dV}{dr} = 4\pi(10)^2 = 400\pi$$`,
          at: 10,
        },
      ],
      answer: x`The volume increases at $400\pi$ cm³/cm.`,
    },
    {
      n: 10,
      ask: x`A ladder 5 m long is leaning against a wall. The bottom of the ladder is pulled along the ground, away from the wall, at the rate of 2 cm/s. How fast is its height on the wall decreasing when the foot of the ladder is 4 m away from the wall?`,
      topic: "Ladder",
      story: ladder,
      steps: [
        {
          title: "Given",
          text: x`Let the foot be $x$ from the wall and the top at the height $y$. $\dfrac{dx}{dt} = 2$ cm/s and $x = 4$ m.`,
          at: 2,
        },
        {
          title: "Relation",
          text: x`Wall, ground and ladder make a right triangle.
$$x^2+y^2 = 5^2$$
$$\text{At } x = 4:\quad y = \sqrt{25-16} = 3\ \text{m}$$`,
          at: 4,
        },
        {
          title: "Differentiate",
          text: x`$$2x\frac{dx}{dt}+2y\frac{dy}{dt} = 0$$
$$\Rightarrow\quad \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$$`,
          at: 4,
        },
        {
          title: "Put the values",
          text: x`$$\frac{dy}{dt} = -\frac{4}{3}\cdot 2 = -\frac{8}{3}$$
The minus sign says that the height gets smaller.`,
          at: 4,
        },
      ],
      answer: x`The height decreases at $\dfrac{8}{3}$ cm/s.`,
    },
    {
      n: 11,
      ask: x`A particle moves along the curve $6y = x^3+2$. Find the points on the curve at which the $y$-coordinate is changing 8 times as fast as the $x$-coordinate.`,
      topic: "Curve",
      story: coaster,
      steps: [
        {
          title: "Given",
          text: x`The curve $6y = x^3+2$ and the condition $\dfrac{dy}{dt} = 8\,\dfrac{dx}{dt}$.`,
          at: 1,
        },
        {
          title: "Differentiate the curve",
          text: x`$$6\,\frac{dy}{dt} = 3x^2\,\frac{dx}{dt}$$`,
          at: 2.5,
        },
        {
          title: "Use the condition",
          text: x`$$6\cdot 8\,\frac{dx}{dt} = 3x^2\,\frac{dx}{dt}$$
$$\Rightarrow\quad x^2 = 16$$
$$\Rightarrow\quad x = \pm 4$$`,
          at: 4,
        },
        {
          title: "Find y",
          text: x`$$x = 4:\quad y = \frac{64+2}{6} = 11$$
$$x = -4:\quad y = \frac{-64+2}{6} = -\frac{31}{3}$$`,
          at: -4,
        },
      ],
      answer: x`The points are $(4,\,11)$ and $\left(-4,\,-\dfrac{31}{3}\right)$.`,
    },
    {
      n: 12,
      ask: x`The radius of an air bubble is increasing at the rate of $\dfrac{1}{2}$ cm/s. At what rate is the volume of the bubble increasing when the radius is 1 cm?`,
      topic: "Sphere",
      story: models.bubble,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dr}{dt} = \dfrac{1}{2}$ cm/s and $r = 1$ cm. Find $\dfrac{dV}{dt}$.`,
          at: 0.5,
        },
        {
          title: "Formula",
          text: x`$$V = \frac{4}{3}\pi r^3$$
$$\Rightarrow\quad \frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}$$`,
          at: 0.8,
        },
        {
          title: "Put the values",
          text: x`$$\frac{dV}{dt} = 4\pi(1)^2\cdot\frac{1}{2} = 2\pi$$`,
          at: 1,
        },
      ],
      answer: x`The volume increases at $2\pi$ cm³/s.`,
    },
    {
      n: 13,
      ask: x`A balloon, which always remains spherical, has a variable diameter $\dfrac{3}{2}(2x+1)$. Find the rate of change of its volume with respect to $x$.`,
      topic: "Sphere",
      story: models.stretch,
      steps: [
        {
          title: "Given",
          text: x`Diameter $= \dfrac{3}{2}(2x+1)$. The radius is half of it: $r = \dfrac{3}{4}(2x+1)$.`,
          at: 0.5,
        },
        {
          title: "Volume with x only",
          text: x`$$V = \frac{4}{3}\pi\left[\frac{3}{4}(2x+1)\right]^3$$
$$= \frac{9\pi}{16}(2x+1)^3$$`,
          at: 1.2,
        },
        {
          title: "Differentiate",
          text: x`The bracket $2x+1$ gives one more factor 2.
$$\frac{dV}{dx} = \frac{9\pi}{16}\cdot 3(2x+1)^2\cdot 2$$
$$= \frac{27\pi}{8}(2x+1)^2$$`,
          at: 2,
        },
      ],
      answer: x`$\dfrac{dV}{dx} = \dfrac{27\pi}{8}(2x+1)^2$`,
    },
    {
      n: 14,
      ask: x`Sand is pouring from a pipe at the rate of 12 cm³/s. The falling sand forms a cone on the ground in such a way that the height of the cone is always one-sixth of the radius of the base. How fast is the height of the sand cone increasing when the height is 4 cm?`,
      topic: "Cone",
      story: models.sand,
      steps: [
        {
          title: "Given",
          text: x`$\dfrac{dV}{dt} = 12$ cm³/s and $h = \dfrac{r}{6}$, so $r = 6h$. Find $\dfrac{dh}{dt}$ at $h = 4$ cm.`,
          at: 2,
        },
        {
          title: "Volume with h only",
          text: x`$$V = \frac{1}{3}\pi r^2h = \frac{1}{3}\pi(6h)^2h = 12\pi h^3$$`,
          at: 3,
        },
        {
          title: "Differentiate",
          text: x`$$\frac{dV}{dt} = 36\pi h^2\,\frac{dh}{dt}$$`,
          at: 4,
        },
        {
          title: "Put the values",
          text: x`$$12 = 36\pi(4)^2\,\frac{dh}{dt}$$
$$\Rightarrow\quad \frac{dh}{dt} = \frac{12}{576\pi} = \frac{1}{48\pi}$$`,
          at: 4,
        },
      ],
      answer: x`The height increases at $\dfrac{1}{48\pi}$ cm/s.`,
    },
    {
      n: 15,
      ask: x`The total cost $C(x)$ in Rupees associated with the production of $x$ units of an item is given by $C(x) = 0.007x^3-0.003x^2+15x+4000$. Find the marginal cost when 17 units are produced.`,
      topic: "Cost",
      story: factory,
      steps: [
        {
          title: "Given",
          text: x`The cost $C(x)$ and $x = 17$ units. Marginal cost means $\dfrac{dC}{dx}$.`,
          at: 6,
        },
        {
          title: "Differentiate",
          text: x`$$\frac{dC}{dx} = 0.021x^2-0.006x+15$$
The fixed cost 4000 goes away.`,
          at: 12,
        },
        {
          title: "Put x = 17",
          text: x`$$MC = 0.021(289)-0.006(17)+15$$
$$= 6.069-0.102+15 = 20.967$$`,
          at: 17,
        },
      ],
      answer: x`The marginal cost is ₹ 20.967 (about ₹ 20.97).`,
    },
    {
      n: 16,
      ask: x`The total revenue in Rupees received from the sale of $x$ units of a product is given by $R(x) = 13x^2+26x+15$. Find the marginal revenue when $x = 7$.`,
      topic: "Revenue",
      story: shop,
      steps: [
        {
          title: "Given",
          text: x`The revenue $R(x)$ and $x = 7$ units. Marginal revenue means $\dfrac{dR}{dx}$.`,
          at: 3,
        },
        {
          title: "Differentiate",
          text: x`$$MR = \frac{dR}{dx} = 26x+26$$`,
          at: 5,
        },
        {
          title: "Put x = 7",
          text: x`$$MR = 26(7)+26 = 182+26 = 208$$`,
          at: 7,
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
      steps: [
        {
          title: "Given",
          text: x`A circle and $r = 6$ cm. Find $\dfrac{dA}{dr}$.`,
          at: 3,
        },
        {
          title: "Formula and value",
          text: x`$$A = \pi r^2$$
$$\Rightarrow\quad \frac{dA}{dr} = 2\pi r = 2\pi(6) = 12\pi$$`,
          at: 6,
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
      steps: [
        {
          title: "Given",
          text: x`The revenue $R(x)$ and $x = 15$. Find $\dfrac{dR}{dx}$.`,
          at: 5,
        },
        {
          title: "Differentiate and put x = 15",
          text: x`$$MR = \frac{dR}{dx} = 6x+36 = 6(15)+36 = 126$$`,
          at: 15,
        },
      ],
      answer: "(D) 126",
    },
  ],
};
