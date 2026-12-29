/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What does sin⁻¹ mean?

> **Definition:** $\sin y = x$ asks for the value of an angle. $\sin^{-1}x = y$ goes **backwards**: it asks for the angle of a value.

$$\boxed{\sin^{-1}x = y\ \Leftrightarrow\ \sin y = x}$$

Many angles have the same sine. So the book chooses one part of the circle, the **principal value branch**. There every value belongs to exactly one angle.

> **Remember:** $\sin^{-1}x$ is **not** $\dfrac{1}{\sin x}$.

### 1.2 The Six Branches

| Function | We may put in | The angle lies in |
|---|---|---|
| $\sin^{-1}$ | $[-1,1]$ | $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ |
| $\cos^{-1}$ | $[-1,1]$ | $[0,\pi]$ |
| $\tan^{-1}$ | $\mathbf R$ | $\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ |
| $\cot^{-1}$ | $\mathbf R$ | $(0,\pi)$ |
| $\sec^{-1}$ | $\mathbf R-(-1,1)$ | $[0,\pi]-\left\{\frac{\pi}{2}\right\}$ |
| $\operatorname{cosec}^{-1}$ | $\mathbf R-(-1,1)$ | $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]-\{0\}$ |

### 1.3 Values with a Minus Sign

First find the angle $\theta$ of the positive value. Then:

| Function | Angle of the negative value |
|---|---|
| $\sin^{-1}$, $\tan^{-1}$, $\operatorname{cosec}^{-1}$ | $-\theta$ |
| $\cos^{-1}$, $\cot^{-1}$, $\sec^{-1}$ | $\pi-\theta$ |

**Example:** $\sin^{-1}\left(-\dfrac12\right) = -\dfrac{\pi}{6}$, but $\cos^{-1}\left(-\dfrac12\right) = \pi-\dfrac{\pi}{3} = \dfrac{2\pi}{3}$.

### 2.1 Cancelling

$$\sin(\sin^{-1}x) = x$$
$$\sin^{-1}(\sin\theta) = \theta\quad \text{only in the branch}$$

If the angle is outside, look for an angle **in the branch** with the same value.

### 2.2 The Trick: Replace x

A good choice makes roots and long brackets short.

| You see | Put |
|---|---|
| $\sqrt{a^2-x^2}$ | $x = a\sin\theta$ |
| $\sqrt{1+x^2}$ | $x = \tan\theta$ |
| $\sqrt{1+x}$ and $\sqrt{1-x}$ | $x = \cos 2\theta$ |
| $3x-4x^3$ | $x = \sin\theta$ |
| $4x^3-3x$ | $x = \cos\theta$ |

### 2.3 Sum of Two Angles

Read $\tan A$ and $\tan B$ from right triangles. Then

$$\boxed{\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}}$$
`;
