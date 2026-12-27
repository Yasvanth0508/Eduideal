/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Order and Degree

> **Definition:** An equation with $x$, $y$ and **derivatives** of $y$ is a **differential equation**.

It tells how a thing changes. We look for the function $y$ itself.

- **Order:** the highest derivative in the equation.
- **Degree:** the power of this highest derivative.

| Equation | Order | Degree |
|---|---|---|
| $y'+5y = 0$ | 1 | 1 |
| $(y''')^2+(y'')^3 = 0$ | 3 | 2 |
| $y''+\cos(y') = 0$ | 2 | not defined |

> **Careful:** If a derivative is inside $\sin$, $\cos$, $e$ or $\log$, there is **no** degree.

### 1.2 General and Particular Solution

A **solution** is a function that fits to the equation. Test it: find $y'$, put everything in, and compare both sides.

- **General solution:** has as many free constants as the order. It is a whole family of curves.
- **Particular solution:** no free constant. It is one single curve, for example the one through a given point.

### 2.1 Separate the Variables

Use it if you can bring all $y$ to one side and all $x$ to the other side.

$$\boxed{\frac{dy}{dx} = g(x)\,h(y)\ \Rightarrow\ \int\frac{dy}{h(y)} = \int g(x)\,dx}$$

1. Separate.
2. Integrate both sides. Write only **one** $+C$.
3. If a point is given, put it in and find $C$.

> **Tip:** If all parts are logarithms, write the constant as $\log C$. Then everything goes into one logarithm.

### 2.2 Growth

If the speed of growth is **proportional** to the amount, the amount grows like $e^{kt}$.

$$\frac{dP}{dt} = kP\ \Rightarrow\ P = P_0\,e^{kt}$$

Money with $5\%$ per year: $k = \frac{5}{100}$. Bacteria and radioactive materials follow the same law.

### 3.1 Homogeneous Equations

> **Definition:** The equation is **homogeneous**, if the slope depends only on $\frac yx$.

Test: write $\lambda x$ and $\lambda y$. The factor $\lambda$ must cancel. In short: every part has the same total power.

$$\boxed{y = vx,\quad\frac{dy}{dx} = v+x\frac{dv}{dx}}$$

Then you can separate $v$ and $x$. If $\frac xy$ is inside, put $x = vy$.

### 3.2 Linear Equations

$$\frac{dy}{dx}+Py = Q$$

$P$ and $Q$ depend only on $x$. Multiply with the **integrating factor**:

$$\text{IF} = e^{\int P\,dx}$$
$$\boxed{y\cdot\text{IF} = \int(Q\cdot\text{IF})\,dx+C}$$

Why does it work? After multiplying, the left side is exactly the derivative of $y\cdot\text{IF}$.

> **Tip:** Sometimes it is easier to look for $x$: write $\frac{dx}{dy}+P_1x = Q_1$, and exchange both letters.

### 3.3 Which Method?

| What you see | Method |
|---|---|
| All $y$ can go to one side | separate |
| Only $\frac yx$, or equal powers everywhere | $y = vx$ |
| $y$ stands alone, without powers | integrating factor |
`;
