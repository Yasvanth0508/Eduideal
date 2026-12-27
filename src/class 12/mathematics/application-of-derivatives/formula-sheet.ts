import { sheet } from "../shared/exercises";

const x = String.raw;

/** Exercise 6.1: rates of change. */
export const sheet61 = sheet({
  Rates: [
    ["Rate of change", x`\frac{dy}{dx} = f'(x)`, "How fast y changes with x."],
    [
      "Chain rule",
      x`\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}`,
      "Connects two rates with the time t.",
    ],
    [
      "Both depend on t",
      x`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
      "Only if dx/dt is not zero.",
    ],
    [
      "Power rule",
      x`\frac{d}{dx}\left(x^n\right) = n\,x^{n-1}`,
      "Needed in every question.",
    ],
    [
      "Product rule",
      x`\frac{d}{dt}(xy) = x\frac{dy}{dt}+y\frac{dx}{dt}`,
      "When both sides of a rectangle change.",
    ],
  ],
  "Flat shapes": [
    [
      "Circle, area with r",
      x`A = \pi r^2,\quad \frac{dA}{dr} = 2\pi r`,
      "Questions 1 and 17.",
      "area-by-radius",
    ],
    [
      "Circle, area with time",
      x`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`,
      "Questions 3 and 5.",
      "area-rate",
    ],
    [
      "Circumference",
      x`C = 2\pi r,\quad \frac{dC}{dt} = 2\pi\,\frac{dr}{dt}`,
      "Question 6. The radius does not matter.",
      "circumference-rate",
    ],
    [
      "Rectangle, perimeter",
      x`P = 2(x+y),\quad \frac{dP}{dt} = 2\left(\frac{dx}{dt}+\frac{dy}{dt}\right)`,
      "Question 7. Decreasing means minus.",
    ],
    [
      "Rectangle, area",
      x`A = xy,\quad \frac{dA}{dt} = x\frac{dy}{dt}+y\frac{dx}{dt}`,
      "Question 7.",
      "rectangle-area-rate",
    ],
  ],
  Solids: [
    [
      "Cube, volume",
      x`V = x^3,\quad \frac{dV}{dt} = 3x^2\,\frac{dx}{dt}`,
      "Question 4.",
      "cube-volume-rate",
    ],
    [
      "Cube, surface",
      x`S = 6x^2,\quad \frac{dS}{dt} = 12x\,\frac{dx}{dt}`,
      "Question 2. First find dx/dt from the volume.",
      "cube-surface-rate",
    ],
    [
      "Sphere, volume",
      x`V = \frac{4}{3}\pi r^3,\quad \frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}`,
      "Questions 9, 12 and 13.",
      "sphere-volume-rate",
    ],
    [
      "Balloon, radius",
      x`\frac{dr}{dt} = \frac{1}{4\pi r^2}\,\frac{dV}{dt}`,
      "Question 8.",
      "balloon-radius-rate",
    ],
    [
      "Cone with r = 6h",
      x`V = 12\pi h^3,\quad \frac{dV}{dt} = 36\pi h^2\,\frac{dh}{dt}`,
      "Question 14. Put r = 6h first.",
      "sand-cone-rate",
    ],
  ],
  "Ladder, cost and revenue": [
    [
      "Sliding ladder",
      x`x^2+y^2 = l^2,\quad \frac{dy}{dt} = -\frac{x}{y}\,\frac{dx}{dt}`,
      "Question 10. The minus sign means: going down.",
      "ladder-rate",
    ],
    [
      "Marginal cost and revenue",
      x`MC = \frac{dC}{dx},\quad MR = \frac{dR}{dx}`,
      "Questions 15, 16 and 18. About one more unit.",
      "marginal-cost",
    ],
  ],
});

/** Exercise 6.2: increasing and decreasing. */
export const sheet62 = sheet({
  "The test": [
    [
      "Increasing",
      x`f'(x) > 0`,
      "In the whole interval. Single points with f′ = 0 are allowed.",
      "slope-of-a-cubic",
    ],
    ["Decreasing", x`f'(x) < 0`, "In the whole interval."],
    ["Constant", x`f'(x) = 0`, "At every point of the interval."],
    ["Points that cut the line", x`f'(x) = 0`, "Solve it after factorising."],
  ],
  "Definition without derivative": [
    [
      "Increasing",
      x`x_1 < x_2\ \Rightarrow\ f(x_1) < f(x_2)`,
      "Question 1, second approach.",
    ],
    [
      "Decreasing",
      x`x_1 < x_2\ \Rightarrow\ f(x_1) > f(x_2)`,
      "The larger x gives the smaller value.",
    ],
  ],
  "Turning point of a parabola": [
    [
      "For ax² + bx + c",
      x`x = -\frac{b}{2a}`,
      "Questions 4, 6 and 11.",
      "parabola-turning-point",
    ],
  ],
  "Derivatives you need": [
    ["Power", x`\frac{d}{dx}\,x^n = n\,x^{n-1}`, "Polynomials."],
    ["Exponential", x`\frac{d}{dx}\,e^{ax} = a\,e^{ax}`, "Questions 2 and 19."],
    [
      "Logarithm",
      x`\frac{d}{dx}\log|u| = \frac{1}{u}\cdot\frac{du}{dx}`,
      "Questions 7, 10, 16 and 17.",
    ],
    [
      "Sine and cosine",
      x`\frac{d}{dx}\sin ax = a\cos ax,\quad \frac{d}{dx}\cos ax = -a\sin ax`,
      "Questions 3, 9 and 12.",
    ],
    ["Tangent", x`\frac{d}{dx}\tan x = \sec^2x`, "Question 12."],
  ],
  "Product and quotient": [
    ["Product rule", x`(uv)' = u'v+uv'`, "Questions 6 (e) and 19."],
    [
      "Quotient rule",
      x`\left(\frac{u}{v}\right)' = \frac{u'v-uv'}{v^2}`,
      "Questions 7 and 9.",
    ],
  ],
  "Signs of angles": [
    ["First quadrant", x`\sin,\ \cos,\ \tan > 0`, "From 0 to π/2."],
    ["Second quadrant", x`\sin > 0,\ \ \cos,\ \tan < 0`, "From π/2 to π."],
    ["Fourth quadrant", x`\cos > 0,\ \ \sin,\ \tan < 0`, "From 3π/2 to 2π."],
  ],
});

const shapes = {
  circle: [
    "Circle",
    x`A = \pi r^2,\quad C = 2\pi r`,
    "Area and circumference.",
  ],
  cylinder: [
    "Cylinder",
    x`V = \pi r^2h,\quad S = 2\pi r^2+2\pi rh`,
    "Volume and total surface.",
    "can-surface",
  ],
  cone: [
    "Cone",
    x`V = \frac13\pi r^2h,\quad S = \pi rl+\pi r^2`,
    "Volume and total surface. The curved surface is πrl.",
  ],
  slant: ["Slant height", x`l^2 = r^2+h^2`, "Right triangle in the cone."],
  sphere: ["Sphere", x`V = \frac43\pi R^3`, "Volume."],
} as const;

/** Exercise 6.3: maxima and minima. */
export const sheet63 = sheet({
  "Find the point": [
    ["Critical point", x`f'(c) = 0`, "Or f′(c) does not exist."],
    [
      "Parabola ax² + bx + c",
      x`x = -\frac{b}{2a}`,
      "Turning point.",
      "parabola-turning-point",
    ],
  ],
  "First derivative test": [
    ["Local maximum", x`f'(x):\ +\ \to\ -`, "The curve climbs, then falls."],
    ["Local minimum", x`f'(x):\ -\ \to\ +`, "The curve falls, then climbs."],
    ["Point of inflexion", x`\text{no change of sign}`, "Neither of them."],
  ],
  "Second derivative test": [
    ["Local maximum", x`f'(c) = 0,\quad f''(c) < 0`, "The curve bends down."],
    ["Local minimum", x`f'(c) = 0,\quad f''(c) > 0`, "The curve bends up."],
    ["Test fails", x`f''(c) = 0`, "Use the first derivative test."],
  ],
  "Closed interval [a, b]": [
    [
      "Absolute maximum",
      x`\max\{f(a),\ f(c),\ f(b)\}`,
      "c stands for each critical point.",
    ],
    [
      "Absolute minimum",
      x`\min\{f(a),\ f(c),\ f(b)\}`,
      "c stands for each critical point.",
    ],
  ],
  "Known ranges": [
    ["Square and modulus", x`u^2 \ge 0,\quad |u| \ge 0`, "Questions 1 and 2."],
    ["Sine and cosine", x`-1 \le \sin u \le 1`, "Questions 2, 8 and 9."],
    [
      "One sine",
      x`\sin x+\cos x = \sqrt2\sin\left(x+\frac{\pi}{4}\right)`,
      "Question 9.",
    ],
  ],
  "Volumes and surfaces": [
    shapes.circle,
    shapes.cylinder,
    shapes.cone,
    shapes.slant,
    shapes.sphere,
  ],
  "Ready functions": [
    ["Product, sum S", x`P = x(S-x)`, "Question 13.", "largest-product"],
    [
      "Open box",
      x`V = x(L-2x)(B-2x)`,
      "Questions 17 and 18.",
      "open-box-volume",
    ],
    [
      "Cone in a sphere",
      x`V = \frac{\pi}{3}\left(2Rh^2-h^3\right)`,
      "Question 23.",
      "cone-in-sphere",
    ],
  ],
});

/** Miscellaneous exercise of chapter 6. */
export const sheetMisc = sheet({
  "Maximum and minimum": [
    ["Critical point", x`f'(c) = 0`, "Solve it first."],
    ["Maximum", x`f''(c) < 0`, "Or f′ goes from + to −."],
    ["Minimum", x`f''(c) > 0`, "Or f′ goes from − to +."],
    ["Point of inflexion", x`f'(c) = 0,\ \text{same sign}`, "Question 10."],
  ],
  "Increasing and rates": [
    ["Increasing", x`f'(x) > 0`, "Questions 3, 4 and 13."],
    ["Decreasing", x`f'(x) < 0`, "Questions 3 and 4."],
    [
      "Chain rule",
      x`\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}`,
      "Questions 2 and 16.",
    ],
    [
      "Mean Value Theorem",
      x`f'(c) = \frac{f(x_2)-f(x_1)}{x_2-x_1}`,
      "Question 13.",
    ],
  ],
  "Flat shapes": [
    [
      "Isosceles triangle",
      x`h = \sqrt{s^2-\frac{b^2}{4}},\quad A = \frac12bh`,
      "Question 2.",
    ],
    ["Point of an ellipse", x`(a\cos\theta,\ b\sin\theta)`, "Question 5."],
    [
      "Window",
      x`x+2y+\frac{\pi x}{2} = P`,
      "Question 8. x is the length of the rectangle.",
    ],
    ["Hypotenuse", x`l = a\sec\theta+b\,\text{cosec}\,\theta`, "Question 9."],
  ],
  "Volumes and surfaces": [
    shapes.circle,
    shapes.cylinder,
    shapes.cone,
    shapes.sphere,
  ],
  "One solid inside another": [
    [
      "Cone in a sphere",
      x`r^2 = 2Rh-h^2,\quad h = \frac{4R}{3}`,
      "Question 12. The largest cone.",
      "cone-in-sphere",
    ],
    [
      "Cylinder in a sphere",
      x`r^2 = R^2-\frac{h^2}{4},\quad h = \frac{2R}{\sqrt3}`,
      "Question 14. The largest cylinder.",
      "cylinder-in-sphere",
    ],
    [
      "Cylinder in a cone",
      x`r = (h-x)\tan\alpha,\quad x = \frac{h}{3}`,
      "Question 15. The largest cylinder.",
    ],
  ],
});
