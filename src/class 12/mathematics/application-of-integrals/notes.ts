/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Area with Thin Strips

> **Definition:** Cut the region under a curve into very thin strips. One strip has the height $y$ and the width $dx$. The **definite integral** adds all strips and gives the **exact area**.

$$dA = y\,dx$$
$$\boxed{A = \int_a^b y\,dx = \int_a^b f(x)\,dx}$$

This is the area between the curve $y = f(x)$, the $x$-axis and the lines $x = a$ and $x = b$.

### 1.2 Power Curves

For $y = x^n$ the integral is easy.

$$\int_a^b x^n\,dx = \left[\frac{x^{n+1}}{n+1}\right]_a^b = \frac{b^{n+1}-a^{n+1}}{n+1}$$

### 1.3 Flat Strips

If the region touches the **$y$-axis**, use flat strips. One strip has the length $x$ and the thickness $dy$.

$$\boxed{A = \int_c^d x\,dy = \int_c^d g(y)\,dy}$$

### 1.4 Circle and Ellipse

Both have four equal quarters. So find one quarter and multiply by 4.

| Curve | Equation | Area |
|---|---|---|
| Circle | $x^2+y^2 = r^2$ | $\pi r^2$ |
| Ellipse | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2} = 1$ | $\pi ab$ |

You need this integral:

$$\int\sqrt{a^2-x^2}\,dx$$
$$= \frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac{x}{a}+C$$

### 2.1 When the Curve Goes Below the Axis

> **Remember:** Below the $x$-axis the integral is **negative**. An area is never negative, so take the **absolute value**.

If the curve crosses the axis at $x = c$, cut the integral there.

$$\boxed{A = \left|\int_a^c f(x)\,dx\right|+\left|\int_c^b f(x)\,dx\right|}$$

### 2.2 Curves with a Modulus

First write the function without the modulus. Then cut the integral at the corner.

$$|x+3| = \begin{cases}-(x+3) & x < -3\\ x+3 & x \ge -3\end{cases}$$

### 2.3 Four Steps for Every Area

1. **Sketch** the curve and the lines.
2. Choose **upright strips** ($y\,dx$) or **flat strips** ($x\,dy$).
3. Find the **limits**, and cut where the curve crosses the axis.
4. **Integrate** and put the limits. Write “square units” in the answer.
`;
