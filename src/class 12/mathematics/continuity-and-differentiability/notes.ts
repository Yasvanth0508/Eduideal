/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is Continuous?

> **Definition:** $f$ is **continuous** at $c$, if the limit for $x\to c$ and the value $f(c)$ are equal.

$$\boxed{\lim_{x\to c^-}f(x) = \lim_{x\to c^+}f(x) = f(c)}$$

Three numbers must be equal: the height from the **left**, the height from the **right** and the **value**. In easy words: you can draw the graph without lifting the pen.

$f$ is a **continuous function**, if it is continuous at every place of its domain.

### 1.2 Where to Look for a Gap

These functions have no gap in their domain: polynomials, $\sin x$, $\cos x$, $e^x$, $\log x$, $|x|$.

- Sum, difference, product and quotient (if the lower part is not 0) of continuous functions are continuous.
- One continuous function inside another one is continuous.

> **Remember:** If a function has several rules, check **only the places where the rule changes**.

If a letter is missing, make both ends equal and solve.

### 2.1 Differentiable

> **Definition:** $f$ is **differentiable** at $c$, if the graph has exactly one slope there:

$$f'(c) = \lim_{h\to 0}\frac{f(c+h)-f(c)}{h}$$

Every differentiable function is continuous. **The other direction is wrong:** $|x|$ has no gap at 0, but a corner.

### 2.2 Chain Rule

One function is inside another one. Peel it like an onion, from the outside to the inside, and **multiply**:

$$\boxed{\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}}$$

### 2.3 Product and Quotient Rule

$$(uv)' = u'v+uv'$$
$$\left(\frac uv\right)' = \frac{u'v-uv'}{v^2}$$

### 2.4 Important Derivatives

| $f(x)$ | $f'(x)$ | $f(x)$ | $f'(x)$ |
|---|---|---|---|
| $x^n$ | $nx^{n-1}$ | $\sin^{-1}x$ | $\frac{1}{\sqrt{1-x^2}}$ |
| $\sin x$ | $\cos x$ | $\cos^{-1}x$ | $-\frac{1}{\sqrt{1-x^2}}$ |
| $\cos x$ | $-\sin x$ | $\tan^{-1}x$ | $\frac{1}{1+x^2}$ |
| $\tan x$ | $\sec^2x$ | $e^x$ | $e^x$ |
| $\sec x$ | $\sec x\tan x$ | $\log x$ | $\frac1x$ |

### 2.5 Implicit Functions

Sometimes $y$ is not alone, for example $x^2+y^2 = 25$. Take the derivative of **both sides**. Each $y$ brings the factor $\frac{dy}{dx}$. Then solve for $\frac{dy}{dx}$.

### 3.1 Logarithmic Differentiation

Use it, if $x$ is in the base **and** in the exponent, or if there are many factors.

$$\log(u^v) = v\log u$$
$$\log(ab) = \log a+\log b$$

> **Careful:** $\log(u+v)$ is **not** $\log u+\log v$. Give each part its own name.

### 3.2 Parametric Form

$x$ and $y$ both depend on $t$, like the place of a runner on the time.

$$\boxed{\frac{dy}{dx} = \frac{dy/dt}{dx/dt}}$$

### 3.3 Second Derivative

> **Definition:** The derivative of the derivative is the **second derivative** $\frac{d^2y}{dx^2}$, also $y''$ or $y_2$.

It tells how the graph bends: positive like a bowl, negative like a hat.
`;
