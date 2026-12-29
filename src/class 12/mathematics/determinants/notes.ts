/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Determinant of a 2 × 2 Matrix

> **Definition:** Every square matrix $A$ has a number, its **determinant** $|A|$ (also $\det A$ or $\Delta$).

$$\boxed{\begin{vmatrix}a & b\\ c & d\end{vmatrix} = ad-bc}$$

Main diagonal **minus** the other diagonal. For a matrix with one entry, $|a| = a$.

### 1.2 Determinant of a 3 × 3 Matrix

Choose one row or one column. **Take the one with the most zeros.** Multiply each number with its 2 × 2 determinant, and use the sign of its place:

$$\begin{vmatrix}+ & - & +\\ - & + & -\\ + & - & +\end{vmatrix}$$

$$\Delta = a_{11}\begin{vmatrix}a_{22} & a_{23}\\ a_{32} & a_{33}\end{vmatrix}-a_{12}\begin{vmatrix}a_{21} & a_{23}\\ a_{31} & a_{33}\end{vmatrix}+a_{13}\begin{vmatrix}a_{21} & a_{22}\\ a_{31} & a_{32}\end{vmatrix}$$

Every row and every column gives the same result.

### 1.3 A Number Times a Matrix

> **Remember:** $|kA| = k^n|A|$ for an $n\times n$ matrix. So $|2A| = 4|A|$ for order 2, and $|3A| = 27|A|$ for order 3.

### 1.4 Area of a Triangle

$$\boxed{\Delta = \frac12\begin{vmatrix}x_1 & y_1 & 1\\ x_2 & y_2 & 1\\ x_3 & y_3 & 1\end{vmatrix}}$$

- An area is never negative. Take the value without a minus sign.
- If the area is **given**, use both signs: $\pm$.
- Area 0 means: the three points are on one line (**collinear**).

### 2.1 Minors and Cofactors

> **Definition:** Cover row $i$ and column $j$. The determinant of the rest is the **minor** $M_{ij}$. With the sign of the place it is the **cofactor** $A_{ij}$.

$$\boxed{A_{ij} = (-1)^{i+j}M_{ij}}$$

A row with its **own** cofactors gives $\Delta$. A row with the cofactors of **another** row gives 0.

### 2.2 Adjoint

> **Definition:** Write all cofactors into a matrix and turn it (rows become columns). This is the **adjoint** $\text{adj}\,A$.

For a 2 × 2 matrix: swap two numbers, change two signs.

$$\text{adj}\begin{bmatrix}a & b\\ c & d\end{bmatrix} = \begin{bmatrix}d & -b\\ -c & a\end{bmatrix}$$

$$A(\text{adj}\,A) = (\text{adj}\,A)A = |A|I$$

### 2.3 Inverse

> **Definition:** $A$ is **singular**, if $|A| = 0$. Then it has no inverse. $A$ is **nonsingular**, if $|A|\ne 0$.

$$\boxed{A^{-1} = \frac{1}{|A|}\,\text{adj}\,A}$$

| Rule | |
|---|---|
| $(AB)^{-1} = B^{-1}A^{-1}$ | the order **changes** |
| $\lvert AB\rvert = \lvert A\rvert\cdot\lvert B\rvert$ | product of determinants |
| $\lvert\text{adj}\,A\rvert = \lvert A\rvert^{n-1}$ | order $n$ |
| $\lvert A^{-1}\rvert = \frac{1}{\lvert A\rvert}$ | |

### 3.1 Matrix Method

Write the equations as $AX = B$: numbers in front of the letters, unknown letters, right sides.

$$\boxed{X = A^{-1}B}$$

### 3.2 Consistent or Not?

> **Definition:** A system is **consistent**, if it has at least one solution. Otherwise it is **inconsistent**.

| $\lvert A\rvert$ | $(\text{adj}\,A)B$ | System |
|---|---|---|
| $\ne 0$ | | exactly one solution |
| $= 0$ | $\ne O$ | no solution, inconsistent |
| $= 0$ | $= O$ | infinitely many solutions, or none |
`;
