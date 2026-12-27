/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Direction Cosines

> **Definition:** A line makes the angles $\alpha, \beta, \gamma$ with the $x$-, $y$- and $z$-axis. The cosines of these angles are its **direction cosines** $l, m, n$. They tell where the line points.

$$l = \cos\alpha,\qquad m = \cos\beta,\qquad n = \cos\gamma$$
$$\boxed{l^2+m^2+n^2 = 1}$$

### 1.2 Direction Ratios

> **Definition:** Any three numbers $a, b, c$ that are **proportional** to $l, m, n$ are **direction ratios** of the line.

For the line through $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ just subtract the coordinates.

$$x_2-x_1,\quad y_2-y_1,\quad z_2-z_1$$

Divide by the length to get the direction cosines.

$$\boxed{l = \frac{a}{\sqrt{a^2+b^2+c^2}}}$$

The same works for $m$ with $b$ and for $n$ with $c$.

### 1.3 Points on One Line

Three points $A, B, C$ are **collinear** if the direction ratios of $AB$ and $BC$ are proportional.

### 2.1 Equation of a Line

> **Remember:** A line needs **one point** $\vec a$ and **one direction** $\vec b$.

$$\boxed{\vec r = \vec a+\lambda\vec b}$$
$$\boxed{\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}}$$

Each number $\lambda$ gives one point of the line.

### 2.2 Angle Between Two Lines

The angle depends **only on the directions**.

$$\boxed{\cos\theta = \left|\frac{\vec b_1\cdot\vec b_2}{|\vec b_1|\,|\vec b_2|}\right|}$$

| Lines | Condition |
|---|---|
| Perpendicular | $a_1a_2+b_1b_2+c_1c_2 = 0$ |
| Parallel | $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$ |

### 2.3 Shortest Distance

> **Definition:** **Skew lines** do not meet and are not parallel. Their **shortest distance** is the length of the piece that is at right angles to both lines.

$$\boxed{d = \left|\frac{(\vec b_1\times\vec b_2)\cdot(\vec a_2-\vec a_1)}{|\vec b_1\times\vec b_2|}\right|}$$

1. Read $\vec a_1, \vec b_1, \vec a_2, \vec b_2$.
2. Find $\vec b_1\times\vec b_2$ and its length.
3. Find the dot product with $\vec a_2-\vec a_1$, and divide.
`;
