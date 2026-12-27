/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is a Relation?

> **Definition:** A **relation** $R$ in a set $A$ is a list of pairs $(a,b)$ with $a$ and $b$ from $A$. It is a **subset of** $A\times A$. If $(a,b)\in R$, we say: $a$ is **related** to $b$.

Draw an arrow from $a$ to $b$ for every pair. Two relations have special names:

| Name | Pairs |
|---|---|
| **Empty relation** | no pair: $R = \phi$ |
| **Universal relation** | all pairs: $R = A\times A$ |

### 1.2 Three Properties

| Property | Rule | In the picture |
|---|---|---|
| **Reflexive** | $(a,a)\in R$ for every $a\in A$ | everybody has a loop |
| **Symmetric** | $(a,b)\in R\Rightarrow (b,a)\in R$ | every arrow has a way back |
| **Transitive** | $(a,b),(b,c)\in R\Rightarrow (a,c)\in R$ | every chain has its short way |

> **Remember:** For **no** one example is enough. For **yes** it must be true for all elements.

### 1.3 Equivalence Relation and Classes

> **Definition:** A relation that is **reflexive, symmetric and transitive** is called an **equivalence relation**.

It puts the elements into groups. The group of $a$ is its **equivalence class**:

$$\boxed{[a] = \{x\in A : (x,a)\in R\}}$$

- In one class all elements are related to each other.
- Two different classes have no element in common.
- All classes together make the whole set.

### 2.1 One-one Functions

> **Definition:** A function $f : X\to Y$ gives every $x$ of $X$ exactly one $f(x)$ in $Y$. $X$ is the **domain**, $Y$ is the **codomain**.

> **Definition:** $f$ is **one-one** (injective), if different elements have different images. Otherwise it is **many-one**.

$$\boxed{f(x_1) = f(x_2)\ \Rightarrow\ x_1 = x_2}$$

### 2.2 Onto Functions

> **Definition:** $f$ is **onto** (surjective), if every $y$ of $Y$ is the image of some $x$. Then the range is the whole codomain.

$$\boxed{\text{for every } y\ \text{ there is } x:\ f(x) = y}$$

A function that is one-one **and** onto is called **bijective**.

### 2.3 The Light Beam Test

Send a flat line at the graph at every height of the codomain.

| The line meets the graph | Result |
|---|---|
| never more than once | one-one |
| always at least once | onto |
| always exactly once | bijective |

### 2.4 Composition and Inverse

First $f$, then $g$:

$$\boxed{(g\circ f)(x) = g(f(x))}$$

> **Definition:** $f$ is **invertible**, if there is a function $g : Y\to X$ with $g\circ f = I_X$ and $f\circ g = I_Y$. We write $g = f^{-1}$. A function is invertible exactly when it is **one-one and onto**.
`;
