/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is a Rate of Change?

> **Definition:** If $y$ depends on $x$, then $\dfrac{dy}{dx}$ tells how fast $y$ changes when $x$ changes a little. It is the **rate of change of $y$ with respect to $x$**.

$$\boxed{\text{Rate of change} = \frac{dy}{dx} = f'(x)}$$

The unit is always **unit of $y$ per unit of $x$**, for example cm²/cm.

### 1.2 Rates with Time: the Chain Rule

If $y$ depends on $x$, and $x$ changes with the time $t$, then the chain rule joins the two rates.

$$\boxed{\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}}$$

- **Increasing** means a rate with a plus sign.
- **Decreasing** means a rate with a minus sign.

### 1.3 Shapes that Grow

| Shape | Formula | Rate with time |
|---|---|---|
| Circle, area | $A = \pi r^2$ | $\dfrac{dA}{dt} = 2\pi r\dfrac{dr}{dt}$ |
| Circle, edge | $C = 2\pi r$ | $\dfrac{dC}{dt} = 2\pi\dfrac{dr}{dt}$ |
| Cube, volume | $V = x^3$ | $\dfrac{dV}{dt} = 3x^2\dfrac{dx}{dt}$ |
| Cube, surface | $S = 6x^2$ | $\dfrac{dS}{dt} = 12x\dfrac{dx}{dt}$ |
| Sphere, volume | $V = \dfrac43\pi r^3$ | $\dfrac{dV}{dt} = 4\pi r^2\dfrac{dr}{dt}$ |

> **Common mistake:** Never put the value of $r$ before you differentiate. Differentiate first, then put the value.

### 1.4 Two Quantities Tied Together

Use the **extra relation** of the question, so that only one letter is left, or differentiate the relation itself.

- **Sand cone** with $r = 6h$:

$$V = \frac13\pi r^2h = 12\pi h^3$$

- **Ladder** of length $l$:

$$x^2+y^2 = l^2\ \Rightarrow\ \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$$

### 1.5 Marginal Cost and Marginal Revenue

> **Definition:** **Marginal cost** is the rate of change of the total cost. **Marginal revenue** is the rate of change of the total revenue. In easy words: about the cost, or the income, of **one more unit**.

$$\boxed{MC = \frac{dC}{dx}} \qquad \boxed{MR = \frac{dR}{dx}}$$

### 2.1 Increasing and Decreasing Functions

> **Definition:** Walk along the graph from left to right. If you go **up**, the function is **increasing**. If you go **down**, it is **decreasing**.

$$\text{increasing:}\quad x_1 < x_2\ \Rightarrow\ f(x_1) < f(x_2)$$
$$\text{decreasing:}\quad x_1 < x_2\ \Rightarrow\ f(x_1) > f(x_2)$$

**The test with the derivative**

| Sign of $f'(x)$ in the interval | Function |
|---|---|
| $f'(x) > 0$ | increasing |
| $f'(x) < 0$ | decreasing |
| $f'(x) = 0$ everywhere | constant |

### 2.2 How to Find the Intervals

1. Find $f'(x)$ and **factorise** it.
2. Solve $f'(x) = 0$. These points cut the number line into intervals.
3. Test the **sign of $f'(x)$** in each interval.

### 3.1 Hills and Valleys

> **Definition:** A **local maximum** is a point that is higher than all points near it. A **local minimum** is lower than all points near it. A point where $f'(x) = 0$, or where $f'(x)$ does not exist, is a **critical point**.

**First derivative test** at a critical point $c$:

| Sign of $f'(x)$ from left to right | Point $c$ |
|---|---|
| $+$ to $-$ | local maximum |
| $-$ to $+$ | local minimum |
| no change | point of inflexion |

### 3.2 Second Derivative Test

First solve $f'(c) = 0$. Then look at $f''(c)$.

$$\boxed{f''(c) < 0\ \Rightarrow\ \text{maximum}} \qquad \boxed{f''(c) > 0\ \Rightarrow\ \text{minimum}}$$

If $f''(c) = 0$, the test fails. Then use the first derivative test.

### 3.3 Largest and Smallest Value on [a, b]

> **Definition:** The **absolute maximum** is the largest value on the whole interval. The **absolute minimum** is the smallest value.

1. Find the critical points inside $(a,b)$.
2. Find the value of $f$ at these points and at the ends $a$ and $b$.
3. The largest value is the absolute maximum. The smallest is the absolute minimum.

### 3.4 Word Problems

1. Give a letter to the unknown length or number.
2. Write the quantity that must be largest or smallest.
3. Use the given condition, so that **only one letter** is left.
4. Solve $f'(x) = 0$ and check with $f''(x)$.

**Example:** A box from a sheet of 18 cm by 18 cm, with squares of side $x$ cut off:

$$V = x(18-2x)^2$$
$$V'(x) = (18-2x)(18-6x) = 0\ \Rightarrow\ x = 3\ \text{cm}$$
`;
