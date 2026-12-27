/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is a Linear Programming Problem?

> **Definition:** Find the **largest** or the **smallest** value of $Z = ax+by$, while $x$ and $y$ must obey some **linear rules**.

| Word | Meaning |
|---|---|
| **Objective function** | $Z = ax+by$, the value to maximise or minimise |
| **Constraints** | the rules, for example $x+y \le 4$ |
| **Decision variables** | $x$ and $y$, with $x \ge 0,\ y \ge 0$ |

### 1.2 The Feasible Region

> **Definition:** The **feasible region** contains all points that obey **all rules** at the same time.

1. Draw the line of each rule. Two points are enough: put $x = 0$, then $y = 0$.
2. Test the origin $(0,0)$. If the rule is true, take the side of the origin. If not, take the other side.
3. The common part of all sides is the feasible region.

### 1.3 Corner Point Method

> **Theorem:** If $Z$ has a largest or a smallest value, it is reached at a **corner point** of the feasible region.

1. Find all **corner points**.
2. Find **$Z$ at each corner point**.
3. The largest value is $M$, the smallest is $m$.

- **Closed region:** $M$ is the maximum and $m$ is the minimum.
- **Open region:** $M$ is the maximum only if $ax+by > M$ has **no point in common** with the region. $m$ is the minimum only if $ax+by < m$ has no point in common with it.

### 1.4 Special Cases

| What you see | Result |
|---|---|
| Two corners have the same best value | Every point of the edge between them is a solution |
| Open region, and $Z$ can still grow | No maximum |
| The rules have no common part | No feasible region, no solution |
`;
