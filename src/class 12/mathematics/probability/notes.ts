/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 Conditional Probability

Sometimes we know that something **has already happened**. Then many results are no longer possible. We look only at the rest.

> **Definition:** $P(E\mid F)$ is the probability of $E$, **if $F$ has happened**. Say: “P of E given F”.

$$\boxed{P(E\mid F) = \frac{P(E\cap F)}{P(F)}},\quad P(F)\ne 0$$

If all results are equally likely, just count inside of $F$:

$$P(E\mid F) = \frac{n(E\cap F)}{n(F)}$$

> **Remember:** The event that is **given** stands below.

### 1.2 And, Or, Not

| Words | Sign | Formula |
|---|---|---|
| $E$ and $F$ | $E\cap F$ | common part |
| $E$ or $F$ | $E\cup F$ | $P(E)+P(F)-P(E\cap F)$ |
| not $E$ | $E'$ | $1-P(E)$ |
| neither $E$ nor $F$ | $E'\cap F'$ | $1-P(E\cup F)$ |

The rule for “not” also works with a given event: $P(E'\mid F) = 1-P(E\mid F)$.

### 1.3 Multiplication Rule

First $E$, then $F$: multiply. The second fraction is the probability **after** $E$ has happened.

$$\boxed{P(E\cap F) = P(E)\cdot P(F\mid E)}$$

| Without replacement | With replacement |
|---|---|
| The first thing does not go back. | The first thing goes back. |
| The second fraction **changes**. | The second fraction stays the **same**. |

For three steps multiply three fractions.

### 1.4 Independent Events

> **Definition:** $E$ and $F$ are **independent**, if one does not change the probability of the other. This is the test:

$$\boxed{P(E\cap F) = P(E)\cdot P(F)}$$

If $E$ and $F$ are independent, then $E'$ and $F'$, $E$ and $F'$, and $E'$ and $F$ are independent, too.

> **Careful:** Mutually exclusive is something else. It means that both cannot happen together: $P(E\cap F) = 0$.

### 2.1 Total Probability

$A$ can happen in different ways: over $E_1$ or over $E_2$. Multiply along each way. Then add all ways that end with $A$.

$$\boxed{P(A) = P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)}$$

The first events must be **all** possibilities, without overlap. With three ways add three products.

### 2.2 Bayes’ Theorem

Now look **back**: we know that $A$ has happened. Which way was it?

$$P(E_1\mid A) = \frac{P(E_1)P(A\mid E_1)}{P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)}$$

In words: **the asked way divided by all ways that end with $A$**.

| Name | What it is |
|---|---|
| $P(E_1)$ | before we know something (prior) |
| $P(E_1\mid A)$ | after we know that $A$ happened (posterior) |

### 2.3 At Least Once

“At least once” has many cases. The opposite “never” has only one:

$$P(\text{at least once}) = 1-P(\text{never})$$

If one try works with the probability $p$, then for $n$ independent tries:

$$P(\text{at least once}) = 1-(1-p)^n$$
`;
