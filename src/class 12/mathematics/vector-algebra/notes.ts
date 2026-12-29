/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Scalars and Vectors

> **Definition:** A **scalar** has only a size. A **vector** has a size **and** a direction.

| Scalar | Vector |
|---|---|
| mass, time, distance, work | displacement, velocity, force, acceleration |

A vector is drawn as an arrow. The length of the arrow is its size: $|\vec a|$ (**magnitude**).

### 1.2 Kinds of Vectors

| Name | What it means |
|---|---|
| Zero vector $\vec 0$ | length 0 |
| Unit vector $\hat a$ | length 1 |
| Coinitial | same starting point |
| Collinear | parallel to the same line |
| Equal | same length **and** same direction |
| Negative $-\vec a$ | same length, opposite direction |

### 1.3 Components and Length

$\hat i$, $\hat j$, $\hat k$ are steps of length 1 along the three axes. Every vector is made of such steps:

$$\vec a = a_1\hat i+a_2\hat j+a_3\hat k$$
$$\boxed{|\vec a| = \sqrt{a_1^2+a_2^2+a_3^2}}$$

The vector from $P$ to $Q$ is **end minus start**: $\overrightarrow{PQ} = \vec q-\vec p$.

### 1.4 Add and Multiply with a Number

Put the arrows tip to tail. The straight way from start to end is the **sum**:

$$\overrightarrow{AB}+\overrightarrow{BC} = \overrightarrow{AC}$$

With numbers: add all $\hat i$, all $\hat j$ and all $\hat k$.

$\lambda\vec a$ lies on the same line as $\vec a$. It is $|\lambda|$ times as long. A minus turns it around.

### 1.5 Unit Vector and Direction Cosines

$$\hat a = \frac{\vec a}{|\vec a|}$$

The parts of $\hat a$ are the **direction cosines** $l$, $m$, $n$: the cosines of the angles with the axes.

$$l^2+m^2+n^2 = 1$$

### 1.6 Section Formula

$R$ divides the line $PQ$ in the ratio $m : n$.

| Inside | Outside | Middle |
|---|---|---|
| $\frac{m\vec q+n\vec p}{m+n}$ | $\frac{m\vec q-n\vec p}{m-n}$ | $\frac{\vec p+\vec q}{2}$ |

> **Remember:** $m$ stands at the **other** end, at $\vec q$.

### 2.1 Dot Product

> **Definition:** The dot product is a **number**:

$$\boxed{\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta}$$
$$\vec a\cdot\vec b = a_1b_1+a_2b_2+a_3b_3$$

- $\vec a\cdot\vec b = 0$ means a **right angle** (if no vector is $\vec 0$).
- $\vec a\cdot\vec a = |\vec a|^2$.
- With both formulas you find the angle.

### 2.2 Projection

The sun shines from above. The shadow of $\vec a$ on $\vec b$ is the **projection**:

$$\frac{\vec a\cdot\vec b}{|\vec b|}$$

### 2.3 Cross Product

> **Definition:** The cross product is a **vector**. It is perpendicular to $\vec a$ and to $\vec b$. Its length is the area of the parallelogram:

$$\boxed{|\vec a\times\vec b| = |\vec a||\vec b|\sin\theta}$$
$$\vec a\times\vec b = \begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}$$

### 2.4 Rules for the Cross Product

- The order is important: $\vec b\times\vec a = -\vec a\times\vec b$.
- $\vec a\times\vec a = \vec 0$. Parallel vectors make no area.
- $\hat i\times\hat j = \hat k$, $\hat j\times\hat k = \hat i$, $\hat k\times\hat i = \hat j$. Against this order comes a minus.
- A triangle is **half** of the parallelogram.
`;
