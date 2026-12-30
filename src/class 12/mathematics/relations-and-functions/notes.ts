/** Short lesson text. Checked against the NCERT Class 12 Mathematics textbook. */
export default String.raw`
### 1.1 What is a Relation?

> **Simple analogy:** In your class, some students lend pens to others. Write it as a list: Asha → Ravi, Ravi → Meena. That list is a **relation**. In the picture below the children have the numbers 1 to 6, and an arrow shows who belongs to the list.

> **Definition:** A **relation** $R$ in a set $A$ is a list of pairs $(a,b)$ with $a$ and $b$ from $A$. So $R$ is a **subset of** $A\times A$.

How to read the signs:

| Sign | Say it like this |
|---|---|
| $(a,b)$ | a **pair**: first $a$, then $b$. The order matters |
| $A\times A$ | **all possible pairs** from the set $A$ |
| $(a,b)\in R$ | the pair is in the list: $a$ is **related** to $b$ |
| $(a,b)\notin R$ | the pair is not in the list: $a$ is not related to $b$ |

**Example:** $A=\{1,2,3,4,5,6\}$ with the rule: $b$ is divisible by $a$.

- $4$ is divisible by $2$. So $(2,4)\in R$. Draw an arrow from $2$ to $4$.
- $4$ is not divisible by $3$. So $(3,4)\notin R$. Draw no arrow.
- $2$ is divisible by $2$. So $(2,2)\in R$. This arrow starts and ends at $2$. It is called a **loop**.

### 1.2 Empty and Universal Relation

> **Simple analogy:** Take the students of one class. Rule 1: $a$ is 10 metres taller than $b$. Nobody fits, so the list stays **empty**. Rule 2: $a$ and $b$ study in the same class. Everybody fits with everybody, so the list has **all pairs**.

| Name | Meaning | In signs |
|---|---|---|
| **Empty relation** | no pair is in the list | $R = \phi$ |
| **Universal relation** | every possible pair is in the list | $R = A\times A$ |

$\phi$ is the sign for the **empty set**: a set with nothing in it.

### 1.3 Reflexive Relation

> **Simple analogy:** Every student knows his or her **own** name. So everybody is related to himself or herself. That is **reflexive**, like looking at your own reflection in a mirror.

> **Definition:** $R$ is **reflexive**, if every element is related to **itself**.

$$\boxed{(a,a)\in R\ \text{ for every } a\in A}$$

- **In the picture:** everybody has a loop.
- **How to test:** go to each element and look for its loop. If **one** loop is missing, $R$ is not reflexive.

**Example** with $A=\{1,2,3\}$:

| Relation | Reflexive? | Why |
|---|---|---|
| $\{(1,1),(2,2),(3,3),(1,2)\}$ | Yes | $1$, $2$ and $3$ all have their loop |
| $\{(1,1),(2,2)\}$ | No | $(3,3)$ is missing |

### 1.4 Symmetric Relation

> **Simple analogy:** If Asha shakes hands with Ravi, then Ravi also shakes hands with Asha. It always works both ways: **symmetric**. Lending a pen is different. Asha lends a pen to Ravi, but Ravi does not lend one back.

> **Definition:** $R$ is **symmetric**, if every pair is also there the other way round.

$$\boxed{(a,b)\in R\ \Rightarrow\ (b,a)\in R}$$

The sign $\Rightarrow$ means: **if** the left side is true, **then** the right side is true.

- **In the picture:** every arrow has a way back.
- **How to test:** take each arrow and look for the arrow back. If **one** way back is missing, $R$ is not symmetric.

**Example** with $A=\{1,2,3\}$:

| Relation | Symmetric? | Why |
|---|---|---|
| $\{(1,2),(2,1)\}$ | Yes | $1\to 2$ and also $2\to 1$ |
| $\{(1,2)\}$ | No | $1\to 2$ is there, but $2\to 1$ is missing |

### 1.5 Transitive Relation

> **Simple analogy:** Asha is taller than Ravi. Ravi is taller than Meena. Then you know at once: Asha is taller than Meena. That is **transitive**. Friendship is different. A friend of your friend may not be your friend.

> **Definition:** $R$ is **transitive**, if two arrows in a chain always have a direct arrow from the first to the last.

$$\boxed{(a,b)\in R \text{ and } (b,c)\in R\ \Rightarrow\ (a,c)\in R}$$

- **Chain:** one arrow ends where the next one starts: $a\to b\to c$.
- **Short way:** the direct arrow $a\to c$.
- **How to test:** find each chain and look for its short way. If **one** short way is missing, $R$ is not transitive.

**Example** with $A=\{1,2,3\}$:

| Relation | Transitive? | Why |
|---|---|---|
| $\{(1,2),(2,3),(1,3)\}$ | Yes | the chain $1\to 2\to 3$ has its short way $1\to 3$ |
| $\{(1,2),(2,3)\}$ | No | the short way $1\to 3$ is missing |
| $\{(1,2)\}$ | Yes | there is no chain, so nothing can break the rule |

### 1.6 All Three Tests Together

> **Simple analogy:** Think of a school health check with three counters. A child goes to each counter, one after the other. One counter can say yes and the next one no. A relation is checked in the same way: reflexive, then symmetric, then transitive.

| Test | Look for | It fails, if |
|---|---|---|
| **Reflexive** | a loop at every element | one loop is missing |
| **Symmetric** | a way back for every arrow | one way back is missing |
| **Transitive** | a short way for every chain | one short way is missing |

**Example:** The rule from 1.1 again: $b$ is divisible by $a$.

- **Reflexive: yes.** Every number is divisible by itself.
- **Symmetric: no.** $2$ is divisible by $1$, but $1$ is not divisible by $2$.
- **Transitive: yes.** $2$ is divisible by $1$ and $4$ is divisible by $2$. Then $4$ is also divisible by $1$.

> **Remember:** For **no** one example is enough. For **yes** it must be true for all elements.

### 1.7 Equivalence Relation and Classes

> **Simple analogy:** On sports day the school is divided into Red House and Blue House. You are in the same house as **yourself**. If Asha is in Ravi's house, Ravi is in Asha's house. If Ravi is also in Meena's house, all three are together. The rule passes all three tests, and it splits the school into **groups**. The picture does the same with two groups: odd and even numbers.

> **Definition:** A relation that is **reflexive, symmetric and transitive** is called an **equivalence relation**.

It puts the elements into groups. The group of $a$ is its **equivalence class**:

$$\boxed{[a] = \{x\in A : (x,a)\in R\}}$$

Read it like this: $[a]$ is the set of **all $x$ that are related to $a$**.

**Example:** $A=\{1,2,3,4,5\}$ with the rule: $|a-b|$ is even. The sign $|a-b|$ is the **gap** between the two numbers, never negative.

- $|1-3| = 2$ is even. So $1$ and $3$ are related.
- $|1-2| = 1$ is odd. So $1$ and $2$ are not related.
- This gives two classes: $[1] = \{1,3,5\}$ and $[2] = \{2,4\}$.

What is always true:

- In one class all elements are related to each other.
- Two different classes have no element in common.
- All classes together make the whole set.

### 2.1 What is a Function?

> **Simple analogy:** After school every child goes home to **exactly one** house. No child is left on the road, and no child goes to two houses. Two children may live in the same house. A **function** works like this: the child is $x$ and the house is $f(x)$.

> **Definition:** A function $f : X\to Y$ gives every $x$ of $X$ exactly one $f(x)$ in $Y$.

| Word | Meaning | In the picture |
|---|---|---|
| **Domain** $X$ | all inputs | all children |
| **Codomain** $Y$ | all values that are allowed | all houses |
| **Image** $f(x)$ | the value of one $x$ | the house of one child |
| **Range** | all values that are really used | all houses with a child |

### 2.2 One-one Functions

> **Simple analogy:** Every child gets a **separate** house. No house has two children. In the same way every student in your class has a separate roll number. That is **one-one**.

> **Definition:** $f$ is **one-one** (injective), if different elements have different images. Otherwise it is **many-one**.

$$\boxed{f(x_1) = f(x_2)\ \Rightarrow\ x_1 = x_2}$$

Read it like this: **if** two children are in the same house, **then** it is one and the same child.

- $f(x) = 2x$ is one-one: different numbers have different doubles.
- $f(x) = x^2$ on all real numbers is many-one: $f(2) = 4$ and $f(-2) = 4$.

### 2.3 Onto Functions

> **Simple analogy:** Now look at the houses, not at the children. If **no house is empty**, the function is **onto**. It does not matter if two children share a house, as in the picture below.

> **Definition:** $f$ is **onto** (surjective), if every $y$ of $Y$ is the image of some $x$. Then the range is the whole codomain.

$$\boxed{\text{for every } y\ \text{ there is } x:\ f(x) = y}$$

**Example:** The rule of the picture. Two numbers always share one house:

- $f(1) = 1$ and $f(2) = 1$
- $f(3) = 2$ and $f(4) = 2$
- $f(5) = 3$ and $f(6) = 3$, and so on

Every house $1, 2, 3, \ldots$ gets somebody: onto. But $1$ and $2$ share a house: not one-one.

Do not mix up the two questions:

- **One-one** asks: does a house have **two** children?
- **Onto** asks: is a house **empty**?

### 2.4 Bijective Functions

> **Simple analogy:** Every house has **exactly one** child. No house is shared and no house is empty. It is like an exam hall where every student has one seat and every seat has one student.

> **Definition:** A function that is one-one **and** onto is called **bijective**.

| Function | One-one | Onto | Bijective |
|---|---|---|---|
| a house is empty | possible | No | No |
| a house has two children | No | possible | No |
| every house has exactly one child | Yes | Yes | Yes |

### 2.5 The Light Beam Test

> **Simple analogy:** A lighthouse sends a **flat beam** of light over the sea. The graph is like a hill in its way. Move the beam up and down and count how often it touches the hill. The count tells you if the function is one-one or onto.

The beam at the height $k$ is the line $y = k$. Where it meets the graph, there is an $x$ with $f(x) = k$. So the beam asks: **how many $x$ have the value $k$?** Test every height of the codomain.

| The beam meets the graph | Result |
|---|---|
| never more than once | one-one |
| always at least once | onto |
| always exactly once | bijective |

**Example:** $f(x) = x^2$ on the real numbers.

- At $k = 4$ the beam meets the graph twice, at $2$ and $-2$: not one-one.
- At $k = -1$ the beam meets nothing: not onto.

### 2.6 Composition of Functions

> **Simple analogy:** First you **wash** a shirt, then you **iron** it. The clean shirt from step one goes into step two. The order matters: first ironing and then washing gives a different result.

First $f$, then $g$. The result of $f$ goes into $g$:

$$\boxed{(g\circ f)(x) = g(f(x))}$$

Read $g\circ f$ from **right to left**: $f$ works first.

**Example:** $f(x) = x + 1$ and $g(x) = 2x$.

- $(g\circ f)(3) = g(f(3)) = g(4) = 8$
- $(f\circ g)(3) = f(g(3)) = f(6) = 7$

The results are different. So the order matters.

### 2.7 Inverse of a Function

> **Simple analogy:** You **lock** a door and then **unlock** it. The door is as it was before. An **inverse** function undoes the first one. With the children: start at a house and find its child. This works only if every house has exactly one child.

> **Definition:** $f$ is **invertible**, if there is a function $g : Y\to X$ with $g\circ f = I_X$ and $f\circ g = I_Y$. We write $g = f^{-1}$.

$I_X$ is the **identity function** of $X$. It changes nothing: $I_X(x) = x$. So $g\circ f = I_X$ says: go there and back, and you are where you started.

Why must $f$ be bijective?

- If a house has **two** children, you do not know which child to choose.
- If a house is **empty**, there is no child to find.

> **Remember:** A function is invertible exactly when it is **one-one and onto**.

**Example:** $f(x) = 2x + 3$ on the real numbers. Write $y = 2x + 3$ and solve for $x$: $x = \frac{y-3}{2}$. So $f^{-1}(y) = \frac{y-3}{2}$. Check: $f(1) = 5$ and $f^{-1}(5) = 1$.
`;
