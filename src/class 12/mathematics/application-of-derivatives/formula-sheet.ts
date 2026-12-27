import type { SheetGroup } from "../shared/exercises";

const x = String.raw;
/** Everything that Exercise 6.1 needs. */
export const formulaSheet: SheetGroup[] = [
  {
    title: "Rates",
    formulas: [
      {
        name: "Rate of change",
        tex: x`\frac{dy}{dx} = f'(x)`,
        use: "How fast y changes with x.",
      },
      {
        name: "Chain rule",
        tex: x`\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}`,
        use: "Connects two rates with the time t.",
      },
      {
        name: "Both depend on t",
        tex: x`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`,
        use: "Only if dx/dt is not zero.",
      },
      {
        name: "Power rule",
        tex: x`\frac{d}{dx}\left(x^n\right) = n\,x^{n-1}`,
        use: "Needed in every question.",
      },
      {
        name: "Product rule",
        tex: x`\frac{d}{dt}(xy) = x\frac{dy}{dt}+y\frac{dx}{dt}`,
        use: "When both sides of a rectangle change.",
      },
    ],
  },
  {
    title: "Flat shapes",
    formulas: [
      {
        name: "Area of a circle with r",
        tex: x`A = \pi r^2,\quad \frac{dA}{dr} = 2\pi r`,
        use: "Questions 1 and 17.",
        studio: "area-by-radius",
      },
      {
        name: "Area of a circle with time",
        tex: x`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`,
        use: "Questions 3 and 5.",
        studio: "area-rate",
      },
      {
        name: "Circumference",
        tex: x`C = 2\pi r,\quad \frac{dC}{dt} = 2\pi\,\frac{dr}{dt}`,
        use: "Question 6. The radius does not matter.",
        studio: "circumference-rate",
      },
      {
        name: "Perimeter of a rectangle",
        tex: x`P = 2(x+y),\quad \frac{dP}{dt} = 2\left(\frac{dx}{dt}+\frac{dy}{dt}\right)`,
        use: "Question 7. Decreasing means minus.",
      },
      {
        name: "Area of a rectangle",
        tex: x`A = xy,\quad \frac{dA}{dt} = x\frac{dy}{dt}+y\frac{dx}{dt}`,
        use: "Question 7.",
        studio: "rectangle-area-rate",
      },
    ],
  },
  {
    title: "Solids",
    formulas: [
      {
        name: "Volume of a cube",
        tex: x`V = x^3,\quad \frac{dV}{dt} = 3x^2\,\frac{dx}{dt}`,
        use: "Question 4.",
        studio: "cube-volume-rate",
      },
      {
        name: "Surface of a cube",
        tex: x`S = 6x^2,\quad \frac{dS}{dt} = 12x\,\frac{dx}{dt} = \frac{4}{x}\,\frac{dV}{dt}`,
        use: "Question 2. First find dx/dt from the volume.",
        studio: "cube-surface-rate",
      },
      {
        name: "Volume of a sphere",
        tex: x`V = \frac{4}{3}\pi r^3,\quad \frac{dV}{dt} = 4\pi r^2\,\frac{dr}{dt}`,
        use: "Questions 9, 12 and 13.",
        studio: "sphere-volume-rate",
      },
      {
        name: "Radius of a balloon",
        tex: x`\frac{dr}{dt} = \frac{1}{4\pi r^2}\,\frac{dV}{dt}`,
        use: "Question 8.",
        studio: "balloon-radius-rate",
      },
      {
        name: "Cone with r = 6h",
        tex: x`V = \frac{1}{3}\pi r^2h = 12\pi h^3,\quad \frac{dV}{dt} = 36\pi h^2\,\frac{dh}{dt}`,
        use: "Question 14. Put r = 6h first.",
        studio: "sand-cone-rate",
      },
    ],
  },
  {
    title: "Ladder, cost and revenue",
    formulas: [
      {
        name: "Sliding ladder",
        tex: x`x^2+y^2 = l^2,\quad \frac{dy}{dt} = -\frac{x}{y}\,\frac{dx}{dt}`,
        use: "Question 10. The minus sign means: going down.",
        studio: "ladder-rate",
      },
      {
        name: "Marginal cost",
        tex: x`MC = \frac{dC}{dx}`,
        use: "Question 15. About the cost of one more unit.",
        studio: "marginal-cost",
      },
      {
        name: "Marginal revenue",
        tex: x`MR = \frac{dR}{dx}`,
        use: "Questions 16 and 18.",
        studio: "marginal-revenue",
      },
    ],
  },
];
