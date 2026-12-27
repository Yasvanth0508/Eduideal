/** Lesson text for Exercise 6.1. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is a Rate of Change?

> **Definition:** If $y$ depends on $x$, then $\dfrac{dy}{dx}$ is the **rate of change of $y$ with respect to $x$**. It tells how fast $y$ changes when $x$ changes a little.

- At one point $x = x_0$ we write $\left.\dfrac{dy}{dx}\right|_{x=x_0}$ or $f'(x_0)$.
- The unit is always **unit of $y$ per unit of $x$**. Area in cm² and radius in cm give cm²/cm.

**Example:** A circle has the area $A = \pi r^2$.

$$\frac{dA}{dr} = \frac{d}{dr}\left(\pi r^2\right) = 2\pi r$$

At $r = 5$ cm the area grows at $10\pi$ cm² for each cm of the radius.

### 1.2 Rates with Time: the Chain Rule

Often we know how fast the **radius** grows, but we need how fast the **area** grows. The chain rule connects the two.

$$\boxed{\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}}$$

If both $x$ and $y$ depend on the time $t$, we can also write:

$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0$$

**Example:** A wave on a lake moves out at 4 cm/s. At $r = 10$ cm:

$$\frac{dA}{dt} = 2\pi r\cdot\frac{dr}{dt} = 2\pi(10)(4) = 80\pi\ \text{cm}^2/\text{s}$$

### 1.3 Plus or Minus?

| Sign of the rate | Meaning | Words in the question |
|---|---|---|
| $\dfrac{dy}{dt} > 0$ | $y$ gets larger | increasing, growing, pumped in |
| $\dfrac{dy}{dt} < 0$ | $y$ gets smaller | decreasing, leaking, sliding down |

> **Common mistake:** “The length is decreasing at 5 cm/min” means $\dfrac{dx}{dt} = -5$. Do not forget the minus sign.

For a rectangle with the sides $x$ and $y$ both sides can change at the same time:

$$\frac{dP}{dt} = 2\left(\frac{dx}{dt}+\frac{dy}{dt}\right)$$
$$\frac{dA}{dt} = x\,\frac{dy}{dt}+y\,\frac{dx}{dt}$$

### 1.4 Rates of the Common Shapes

| Shape | Formula | Rate with time |
|---|---|---|
| Circle, area | $A = \pi r^2$ | $\dfrac{dA}{dt} = 2\pi r\dfrac{dr}{dt}$ |
| Circle, edge | $C = 2\pi r$ | $\dfrac{dC}{dt} = 2\pi\dfrac{dr}{dt}$ |
| Cube, volume | $V = x^3$ | $\dfrac{dV}{dt} = 3x^2\dfrac{dx}{dt}$ |
| Cube, surface | $S = 6x^2$ | $\dfrac{dS}{dt} = 12x\dfrac{dx}{dt}$ |
| Sphere, volume | $V = \dfrac{4}{3}\pi r^3$ | $\dfrac{dV}{dt} = 4\pi r^2\dfrac{dr}{dt}$ |

**Two steps for the cube:** If the volume rate is given and the surface rate is asked, first find $\dfrac{dx}{dt}$.

$$\frac{dx}{dt} = \frac{1}{3x^2}\cdot\frac{dV}{dt}\ \Rightarrow\ \frac{dS}{dt} = 12x\cdot\frac{1}{3x^2}\cdot\frac{dV}{dt} = \frac{4}{x}\cdot\frac{dV}{dt}$$

### 1.5 Two Quantities Tied Together

Sometimes the formula has two changing letters. Use the **extra relation** in the question.

- **Sand cone:** the height is one-sixth of the radius, so $r = 6h$. Put it into the volume first:

$$V = \frac{1}{3}\pi r^2h = \frac{1}{3}\pi(6h)^2h = 12\pi h^3$$

- **Ladder of length $l$:** the wall, the ground and the ladder make a right triangle. Differentiate the relation itself:

$$x^2+y^2 = l^2\ \Rightarrow\ 2x\frac{dx}{dt}+2y\frac{dy}{dt} = 0\ \Rightarrow\ \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$$

### 1.6 Marginal Cost and Marginal Revenue

> **Definition:** **Marginal cost** is the rate of change of the total cost $C(x)$ with the number of units $x$. **Marginal revenue** is the rate of change of the total revenue $R(x)$ with the number of units sold.

$$\boxed{MC = \frac{dC}{dx}} \qquad \boxed{MR = \frac{dR}{dx}}$$

In easy words: it is **about the cost, or the income, of one more unit**.

**Example:** $R(x) = 3x^2+36x+5$ gives $MR = 6x+36$. At $x = 5$ the marginal revenue is ₹ 66.

### 1.7 Four Steps for Every Sum

1. **Given:** write the known rate and the moment, with units and signs.
2. **Formula:** write the area, volume or relation with one letter only.
3. **Differentiate** with the chain rule.
4. **Put the values** at the end, never before you differentiate.

> **Common mistake:** If you put $r = 10$ into $A = \pi r^2$ first, you get a constant, and its derivative is zero. Differentiate first.
`;
