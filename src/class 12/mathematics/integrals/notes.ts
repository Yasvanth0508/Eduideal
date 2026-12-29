/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Integration is Differentiation Backwards

You know the slope of a road at every place. Which road is it? This search is called **integration**.

> **Definition:** If $\frac{d}{dx}F(x) = f(x)$, then $F$ is an **anti derivative** (integral) of $f$.

$$\boxed{\int f(x)\,dx = F(x)+C}$$

If you lift the road, its slope stays the same. So there are many right roads. The **constant of integration** $C$ stands for all of them.

### 1.2 Table of Integrals

| $f(x)$ | $\int f(x)\,dx$ | $f(x)$ | $\int f(x)\,dx$ |
|---|---|---|---|
| $x^n$, $n\ne -1$ | $\frac{x^{n+1}}{n+1}$ | $\sec^2x$ | $\tan x$ |
| $\frac1x$ | $\log\lvert x\rvert$ | $\text{cosec}^2x$ | $-\cot x$ |
| $e^x$ | $e^x$ | $\sec x\tan x$ | $\sec x$ |
| $\sin x$ | $-\cos x$ | $\frac{1}{1+x^2}$ | $\tan^{-1}x$ |
| $\cos x$ | $\sin x$ | $\frac{1}{\sqrt{1-x^2}}$ | $\sin^{-1}x$ |

Write $+C$ at the end of every result.

### 1.3 Two Easy Rules

$$\int(f+g)\,dx = \int f\,dx+\int g\,dx$$
$$\int k\,f\,dx = k\int f\,dx$$

> **Careful:** There is **no** rule like this for products and quotients. First multiply or divide, then integrate.

### 2.1 Substitution

This is the **chain rule backwards**. Look for a function whose derivative is also there, and call it $t$.

$$\boxed{\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt}$$

1. Put $t = g(x)$.
2. Then $dt = g'(x)\,dx$.
3. Integrate with $t$. Go back to $x$ at the end.

### 2.2 Powers and Products of Sine and Cosine

Change them first. Then each part is in the table.

$$\sin^2x = \frac{1-\cos 2x}{2}$$
$$\cos^2x = \frac{1+\cos 2x}{2}$$

If a power is **odd**, keep one factor for $dt$. Change the rest with $\sin^2x+\cos^2x = 1$.

### 2.3 Six Special Integrals

| Below stands | Result |
|---|---|
| $x^2+a^2$ | $\frac1a\tan^{-1}\frac xa$ |
| $x^2-a^2$ | $\frac{1}{2a}\log\left\lvert\frac{x-a}{x+a}\right\rvert$ |
| $a^2-x^2$ | $\frac{1}{2a}\log\left\lvert\frac{a+x}{a-x}\right\rvert$ |
| $\sqrt{a^2-x^2}$ | $\sin^{-1}\frac xa$ |
| $\sqrt{x^2+a^2}$ | $\log\left\lvert x+\sqrt{x^2+a^2}\right\rvert$ |
| $\sqrt{x^2-a^2}$ | $\log\left\lvert x+\sqrt{x^2-a^2}\right\rvert$ |

If there is also a part with $x$, **complete the square** first: $x^2+2x+2 = (x+1)^2+1$.

### 3.1 Partial Fractions

A large fraction is hard. Split it into small ones.

$$\frac{px+q}{(x-a)(x-b)} = \frac{A}{x-a}+\frac{B}{x-b}$$

| Factor below | Small fractions |
|---|---|
| $(x-a)(x-b)$ | $\frac{A}{x-a}+\frac{B}{x-b}$ |
| $(x-a)^2$ | $\frac{A}{x-a}+\frac{B}{(x-a)^2}$ |
| $x^2+bx+c$ without factors | $\frac{Bx+C}{x^2+bx+c}$ |

> **Remember:** If the power on top is not smaller than the power below, **divide first**.

### 3.2 Integration by Parts

This is the **product rule backwards**.

$$\int uv\,dx = u\int v\,dx-\int\left(u'\int v\,dx\right)dx$$

Which function is $u$? Take the one that comes first in this list: **i**nverse function, **l**ogarithm, **a**lgebraic function ($x$, $x^2$), **t**rigonometric function, **e**xponential function. Short: **ILATE**.

A special case:

$$\boxed{\int e^x\left[f(x)+f'(x)\right]dx = e^xf(x)+C}$$

### 3.3 Square Roots

$$\int\sqrt{a^2-x^2}\,dx = \frac x2\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac xa+C$$

With $x^2+a^2$ or $x^2-a^2$ below the root the second part is a logarithm.

### 4.1 Definite Integral

Water flows into a tank. $f(x)$ is the flow. How much water is there at the end?

> **Second fundamental theorem:** If $F$ is an anti derivative of $f$, then

$$\boxed{\int_a^bf(x)\,dx = F(b)-F(a)}$$

It is the area below the graph. Parts **below** the axis count as minus. Here we need no $C$.

### 4.2 Substitution with New Borders

Change the borders together with the letter. Then you need not go back to $x$.

$$\int_a^bf(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)}f(t)\,dt$$

### 4.3 Properties that Save Work

| Property | Use it, if |
|---|---|
| $\int_a^bf\,dx = \int_a^cf\,dx+\int_c^bf\,dx$ | there is an absolute value |
| $\int_0^af(x)\,dx = \int_0^af(a-x)\,dx$ | sine and cosine change places |
| $\int_{-a}^af\,dx = 0$, if $f(-x) = -f(x)$ | the borders are $-a$ and $a$ |
| $\int_{-a}^af\,dx = 2\int_0^af\,dx$, if $f(-x) = f(x)$ | the borders are $-a$ and $a$ |

> **Best trick:** Read the area from the other side. Add both integrals. Often the sum is only a rectangle.
`;
