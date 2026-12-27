/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is a Matrix?

> **Definition:** A **matrix** is a table of numbers in rows and columns. A matrix with $m$ rows and $n$ columns has the **order** $m\times n$ (say: m by n).

$$\boxed{\text{number of entries} = m\cdot n}$$

$a_{ij}$ is the entry in row $i$ and column $j$. **First the row, then the column.**

### 1.2 Special Matrices

| Name | How it looks |
|---|---|
| **Row matrix**, **column matrix** | only one row, only one column |
| **Square matrix** | $m = n$ |
| **Diagonal matrix** | square, only 0 beside the diagonal |
| **Scalar matrix** | diagonal matrix with equal numbers on the diagonal |
| **Identity matrix** $I$ | 1 on the diagonal, 0 beside it |
| **Zero matrix** $O$ | all entries are 0 |

### 1.3 Equal Matrices

> **Definition:** Two matrices are **equal**, if they have the same order and equal entries at **every** place.

One matrix equation gives many small equations: one for each place.

### 2.1 Add, Subtract, Multiply by a Number

Both matrices must have the **same order**. Take the entries from the same place.

$$(A\pm B)_{ij} = a_{ij}\pm b_{ij}$$
$$(kA)_{ij} = k\,a_{ij}$$

### 2.2 Multiply Two Matrices

> **Remember:** $AB$ exists only if the **columns of A** are as many as the **rows of B**.

$$(m\times n)\cdot(n\times p) = m\times p$$

Row $i$ of $A$ times column $j$ of $B$ gives the entry $c_{ij}$:

$$\boxed{c_{ij} = a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}}$$

- The order matters: in general $AB\ne BA$.
- $AB = O$ is possible even if $A\ne O$ and $B\ne O$.
- $IA = AI = A$.

### 2.3 Powers

$A^2 = A\cdot A$ and $A^3 = A^2\cdot A$. Only square matrices have powers.

> **Careful:** $A^2$ is **not** the matrix with squared entries.

### 3.1 Transpose

> **Definition:** Write the rows of $A$ as columns. The new matrix is the **transpose** $A'$.

| Rule | |
|---|---|
| $(A')' = A$ | turn two times |
| $(kA)' = kA'$ | a number stays |
| $(A+B)' = A'+B'$ | turn each one |
| $(AB)' = B'A'$ | the order **changes** |

### 3.2 Symmetric and Skew Symmetric

> **Definition:** $A$ is **symmetric**, if $A' = A$. $A$ is **skew symmetric**, if $A' = -A$. Then the diagonal is 0.

Every square matrix is the sum of both kinds:

$$\boxed{A = \frac12(A+A')+\frac12(A-A')}$$

### 3.3 Inverse Matrix

> **Definition:** $B$ is the **inverse** of the square matrix $A$, if $AB = BA = I$. We write $B = A^{-1}$.

A matrix has at most one inverse. $(AB)^{-1} = B^{-1}A^{-1}$: the order changes again.
`;
