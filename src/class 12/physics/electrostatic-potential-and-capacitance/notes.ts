/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Electric Potential
> **Definition:** The work done by an external force in bringing a **unit positive charge from infinity to a point**, without acceleration, is called the **electric potential** at that point.

- It is a **scalar** quantity.
- It is denoted by $V$.

$$\boxed{V = \frac{W}{q}}$$

Where,
- $V$ = electric potential
- $W$ = work done
- $q$ = charge

### 1.2 SI Unit and Dimension of Electric Potential
- **SI unit:** $\dfrac{\text{J}}{\text{C}} = \text{J C}^{-1} = \text{volt (V)}$
- **Dimension:**

$$\text{Dimension} = \frac{[ML^2T^{-2}]}{[AT]} = [ML^2T^{-3}A^{-1}]$$

### 1.3 Potential Difference
> **Definition:** The difference in the electric potential between two points in an electric field is called **potential difference**.

- It is denoted by $V$.
- Its SI unit is **volt**.
- Its dimension is $[ML^2T^{-3}A^{-1}]$.

$$\boxed{V_{AB} = V_A - V_B}$$

Where,
- $V_{AB}$ = potential difference between A and B
- $V_A$ = electric potential of A
- $V_B$ = electric potential of B

### 1.4 Electric Potential due to a Point Charge
- Bring a unit positive charge from infinity towards a charge $q$. At a distance $x$ the force on it is:

$$F = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{x^2}$$

- The force changes with distance, so we add up the work for small steps. Moving inwards by $dx$ against the repulsion needs the work:

$$dW = -\frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{x^2}\,dx$$

- The total work from infinity to the distance $r$ is the potential:

$$V = -\int_{\infty}^{r}\frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{x^2}\,dx$$

$$V = \frac{q}{4\pi\varepsilon_0}\left[\frac{1}{x}\right]_{\infty}^{r}$$

$$\boxed{V = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r}}$$

- The potential of a **positive** charge is positive and that of a **negative** charge is negative.
- $V$ falls as $\dfrac{1}{r}$, while the field $E$ falls faster, as $\dfrac{1}{r^2}$.

### 1.5 Solved Example 1
**Question:** Find electric potential at 2 cm distance from a charge of 5 µC.

**Solution**
- Given:
  - $r = 2\ \text{cm} = 2\times10^{-2}\ \text{m}$
  - $q = 5\ \mu\text{C} = 5\times10^{-6}\ \text{C}$
- Formula:

$$V = \frac{1}{4\pi\varepsilon_0}\cdot\frac{q}{r}$$

$$= \frac{9\times10^{9}\times5\times10^{-6}}{2\times10^{-2}}$$

$$= \frac{45\times10^{3}}{2\times10^{-2}}$$

$$= 22.5\times10^{3}\times10^{2}$$

$$= 22.5\times10^{5}$$

$$\boxed{= 2.25\times10^{6}\ \text{V}}$$

### 2.1 Case (i): Potential at an Axial Point of the Dipole

- Consider an electric dipole consisting of two point charges $-q$ and $+q$, separated by a small distance $2l$.
- Let P be a point on the axis of the dipole at distance $x$ from its centre O.
- Electric potential at point P due to the dipole is:

$$V = V_1 + V_2$$

$$V = \frac{-kq}{(l+x)} + \frac{kq}{(x-l)}$$

$$V = kq\left[\frac{1}{(x-l)} - \frac{1}{(x+l)}\right]$$

$$V = kq\left[\frac{(x+l) - (x-l)}{(x+l)(x-l)}\right]$$

$$V = kq\left[\frac{2l}{x^2-l^2}\right]$$

$$V = \frac{kp}{x^2-l^2} \qquad [\because\ p = q \times 2l]$$

- For a short dipole $l^2 \ll x^2$, so $l^2$ can be left out:

$$\boxed{V = \frac{kp}{x^2}}$$

- On the side of $-q$ the potential is $V = -\dfrac{kp}{x^2}$.

### 2.2 Case (ii): Potential at an Equatorial Point of the Dipole (Broadside-on)

- Consider an electric dipole consisting of charges $-q$ and $+q$, separated by distance $2l$.
- Let M be a point at distance $x$ from the centre O of the dipole.
- Electric potential at point M due to the dipole is:

$$V = V_1 + V_2$$

$$V = \frac{-kq}{\sqrt{x^2+l^2}} + \frac{kq}{\sqrt{x^2+l^2}}$$

$$\boxed{V_{equatorial} = 0}$$

- The potential is zero here, but the **electric field is not zero**.

### 2.3 Case (iii): Potential at Any General Point due to a Dipole $(r, \theta)$
- Consider an electric dipole consisting of two point charges $-q$ and $+q$, separated by distance $2l$.
- We have to find $V$ at point M at a distance $r$ from the centre O.
- $\overrightarrow{OM}$ makes an angle $\theta$ with the dipole moment $\vec p$.
- Divide the dipole $\vec p$ into two components:
  - $p\cos\theta$ along the axis
  - $p\sin\theta$ perpendicular to the axis

- Net potential at point M due to the dipole:

$$V_M = \text{potential due to } p\cos\theta\ (\text{axial}) + \text{potential due to } p\sin\theta\ (\text{equatorial})$$

$$V_M = \frac{kp\cos\theta}{r^2} + 0$$

$$\boxed{V_M = \frac{kp\cos\theta}{r^2}}$$

- For a point charge $V \propto \dfrac{1}{r}$, but for a dipole $V \propto \dfrac{1}{r^2}$.

### 3.1 Electric Potential due to a System of Charges

- Let $N$ point charges $q_1, q_2, q_3, \dots, q_N$ be at distances $r_1, r_2, r_3, \dots, r_N$ from a point P.
- As electric potential is a **scalar** quantity, the total potential at point P is equal to the **algebraic sum** of all the individual potentials.

$$V = V_1 + V_2 + V_3 + \dots + V_N$$

$$V = k\left[\frac{q_1}{r_1} + \frac{q_2}{r_2} + \frac{q_3}{r_3} + \dots + \frac{q_N}{r_N}\right]$$

$$\boxed{V = k\sum_{i=1}^{N}\frac{q_i}{r_i}}$$

### 3.2 Relation between Electric Field and Potential: Case (i), Uniform Electric Field

- Consider an electric field due to $+q$ located at origin O. Let A and B be adjacent points separated by $dr$.
- The force required to move a test charge $q_0$ against the electric field $\vec E$ is:

$$\vec F = -q_0\vec E$$

- The work done to move a test charge from A to B is:

$$W = \vec F\cdot d\vec r$$

$$W = -q_0\,\vec E\cdot d\vec r \qquad \text{..... (i)}$$

- Also, work $=$ charge $\times$ potential difference:

$$W = q_0(V_B - V_A) = q_0\,dV \qquad \text{..... (ii)}$$

- Equating the two expressions for work:

$$-q_0\,\vec E\cdot d\vec r = q_0\,dV$$

$$dV = -\vec E\cdot d\vec r$$

$$\boxed{E = -\frac{dV}{dr}}$$

### 3.3 Relation between Electric Field and Potential: Case (ii), Non-Uniform Electric Field
$$\boxed{\Delta V = \int_{r_1}^{r_2} dV = -\int_{r_1}^{r_2}\vec E\cdot d\vec r}$$

- **SI unit of $E$:** $\text{N C}^{-1}$ or $\text{V m}^{-1}$
- Components of the field:

$$E_x = -\frac{\partial V}{\partial x}, \qquad E_y = -\frac{\partial V}{\partial y} \qquad \text{and} \qquad E_z = -\frac{\partial V}{\partial z}$$

> **Note:** The electric field points in the direction in which the potential **decreases fastest**.
>
> Its magnitude is given by the change in magnitude of potential per unit displacement normal to the equipotential surface at the point.

### 4.1 Potential due to a Hollow or Solid Conducting Sphere
Let the sphere have radius $R$ and charge $Q$.

**(i) Outside, at distance $r$ from the centre $(R < r)$**

$$\vec E_P = \frac{kQ}{r^2}$$

$$\Delta V = -\int \vec E\cdot d\vec r$$

$$V_P - V_\infty = -\int_{\infty}^{P} \vec E\cdot d\vec r = -\int_{\infty}^{P}\frac{kQ}{r^2}\cdot dr$$

$$V_P - V_\infty = -kQ\int_{\infty}^{r}\frac{1}{r^2}\cdot dr = -kQ\left[-\frac{1}{r}\right]_{\infty}^{r}$$

$$V_P - 0 = -kQ\left[-\frac{1}{r} - \left(-\frac{1}{\infty}\right)\right]$$

$$\boxed{V_P = \frac{kQ}{r}}$$

**(ii) On the surface $(r = R)$**

$$\boxed{V_S = \frac{kQ}{R}}$$

**(iii) Inside, at distance $r$ from the centre $(R > r)$**

$$\vec E_P = 0$$

$$\Delta V = -\int_{S}^{P}\vec E\cdot d\vec r$$

$$V_P - V_S = -\int_{S}^{P} 0\cdot dr$$

$$V_P - V_S = 0$$

$$V_P = V_S$$

$$\boxed{V_P = \frac{kQ}{R}\ \text{(constant)}}$$

### 4.2 Potential due to a Non-Conducting Sphere
Let the sphere have radius $R$ and charge $Q$ distributed uniformly.

**(i) Outside the sphere at distance $r$ from the centre**

$$\vec E_P = \frac{kQ}{r^2}$$

$$\Delta V = -\int_{\infty}^{P} E\cdot dr$$

$$V_P - V_\infty = -\int_{\infty}^{P}\frac{kQ}{r^2}\cdot dr$$

$$V_P - 0 = -kQ\int_{\infty}^{r}\frac{1}{r^2}\cdot dr$$

$$V_P = -kQ\left[-\frac{1}{r}\right]_{\infty}^{r}$$

$$V_P = -kQ\left[-\frac{1}{r} + \frac{1}{\infty}\right]$$

$$\boxed{V_P = \frac{kQ}{r}}$$

**(ii) At the surface $(r = R)$**

$$\boxed{V_S = \frac{kQ}{R}}$$

**(iii) Inside the sphere at distance $r$ from the centre**

$$\vec E_{P,\text{inside}} = \frac{kQr}{R^3}$$

$$\Delta V = -\int_{S}^{P} E\cdot dr$$

$$V_P - V_S = -\int_{R}^{r}\frac{kQr}{R^3}\cdot dr$$

$$V_P - V_S = -\frac{kQ}{R^3}\int_{R}^{r} r\cdot dr$$

$$V_P - V_S = -\frac{kQ}{R^3}\left[\frac{r^2}{2}\right]_{R}^{r}$$

$$V_P - V_S = -\frac{kQ}{R^3}\left[\frac{r^2}{2} - \frac{R^2}{2}\right]$$

$$V_P - \frac{kQ}{R} = -\frac{kQr^2}{2R^3} + \frac{kQR^2}{2R^3}$$

$$V_P - \frac{kQ}{R} = -\frac{kQr^2}{2R^3} + \frac{kQ}{2R}$$

$$V_P = \frac{kQ}{2R} + \frac{kQ}{R} - \frac{kQr^2}{2R^3}$$

$$V_P = \frac{3kQ}{2R} - \frac{kQr^2}{2R^3}$$

$$\boxed{V_P = \frac{kQ}{2R}\left[3 - \frac{r^2}{R^2}\right]}$$

**Potential at the centre $(r = 0)$**

$$V_C = \frac{kQ}{R}\times\frac{3}{2}$$

$$\boxed{V_C = \frac{3V_S}{2}}$$

- So the potential is **highest at the centre** of a uniformly charged positive sphere.

### 4.3 Equipotential Surfaces
> **Definition:** An equipotential surface is a surface with a **constant value of potential** at all points on the surface.

- **For a point charge $q$:** concentric spheres with the charge as the centre of the sphere are equipotential surfaces.
- **For a linear charge:** concentric cylinders with the linear charge as the axis of the cylinder are equipotential surfaces.

### 4.4 Properties of Equipotential Surfaces
1. The potential difference between any two points on an equipotential surface is **zero**.
2. **No work** is done by the electric force in moving a charge on an equipotential surface.
3. The direction of the electric field is always **perpendicular** to the equipotential surface.

$$dV = -\vec E\cdot d\vec r$$

$$0 = -\vec E\cdot d\vec r \qquad [\because\ \text{the dot product is zero only when } \theta = 90^\circ]$$

4. **No two equipotential surfaces can intersect** each other.
5. Equipotential surfaces are **closer** in the direction (region) of **strong field** and **farther apart** in regions of **weak electric field**.

$$\boxed{E = -\frac{dV}{dr} \qquad \text{or} \qquad dr = -\frac{dV}{E}}$$

### 4.5 Equipotential Surfaces of Various Systems
**(a) Single charge $q$**
- Equipotential surfaces are **spherical surfaces** centred at the charge.
- Electric field lines are **radial**: outwards for a positive charge and inwards for a negative charge.

**(b) Dipole**
- Equipotential surfaces are **close together** in the region between the two charges, where the field is strong.
- The plane midway between the charges is at **zero potential**.

**(c) Uniform electric field**
- The lines of force are **parallel straight lines**, and they are **perpendicular** to the equipotential surfaces.
- The surfaces are **equally spaced parallel planes**.

### 5.1 Definition
> The **electric potential energy** of a system of point charges may be defined as the **amount of work done in assembling the charges** at their locations by bringing them in from infinity.

### 5.2 Potential Energy of a System of Two Point Charges

- Let a charge $q_1$ be at a point $P_1$ in space. The electric potential due to $q_1$ at point $P_2$, at distance $r_{12}$ from $P_1$, will be:

$$V_1 = \frac{kq_1}{r_{12}}$$

- If charge $q_2$ is moved in from infinity to point $P_2$, the work required is:

$$W_2 = V_1 \times q_2$$

$$W_2 = \frac{kq_1}{r_{12}}\times q_2 = \frac{kq_1q_2}{r_{12}}$$

- Also, $W_1 = 0$.
- As the work done is stored as potential energy $U$ of the system $(q_1 + q_2)$:

$$\boxed{U = W_1 + W_2 = \frac{kq_1q_2}{r_{12}}}$$

- Like charges: $U$ is **positive**. Unlike charges: $U$ is **negative**.

### 5.3 Potential Energy of a System of $N$ Point Charges

- Add $\dfrac{kq_iq_j}{r_{ij}}$ for every pair of charges, and count **each pair only once**.

$$\boxed{U = \frac{1}{2}\,k\sum_{i=1}^{N}\ \sum_{\substack{j=1\\ j\neq i}}^{N}\frac{q_iq_j}{r_{ij}}}$$

- The factor $\frac{1}{2}$ is needed because the double sum meets every pair twice.
- For three charges:

$$U = k\left[\frac{q_1q_2}{r_{12}} + \frac{q_2q_3}{r_{23}} + \frac{q_1q_3}{r_{13}}\right]$$

### 5.4 Potential Energy in an External Field
- The electric potential at a given point in an external field is the **potential energy of a unit positive charge** at that point. So a charge $q$ has the potential energy $qV(\vec r)$.
- We know that:
  - Work done in bringing $q_1$ from $\infty$ to $\vec r_1$ against the external field $= q_1V(\vec r_1)$.
  - Work done in bringing $q_2$ from $\infty$ to $\vec r_2$ against the external field $= q_2V(\vec r_2)$.
  - Work done on $q_2$ against the force exerted by $q_1$:

$$V = \frac{W}{q} \quad\Rightarrow\quad W = Vq = \frac{kq_1}{r_{12}}\times q_2 = \frac{kq_1q_2}{r_{12}}$$

- Total potential energy of the system $=$ the work done in assembling the two charges:

$$\boxed{U = q_1V(\vec r_1) + q_2V(\vec r_2) + \frac{kq_1q_2}{r_{12}}}$$

### 5.5 Potential Energy of a Dipole in a Uniform Electric Field

- Consider an electric dipole in a uniform electric field $\vec E$ with dipole moment $\vec p$, making an angle $\theta$ with the field.
- Two equal and opposite forces form a **couple**. The torque exerted by the couple is:

$$\tau = \text{force} \times \text{lever arm distance}$$

$$\tau = qE\times 2a\sin\theta \qquad [\because\ p = q\times 2a]$$

$$\boxed{\tau = pE\sin\theta}$$

- If the dipole is rotated through a small angle $d\theta$ against the torque acting on it, the small work done is:

$$dW = \tau\,d\theta$$

$$dW = pE\sin\theta\cdot d\theta$$

- The work done in rotating the dipole from $\theta_1$ to $\theta_2$ is:

$$W = \int_{\theta_1}^{\theta_2} dW = \int_{\theta_1}^{\theta_2} pE\sin\theta\cdot d\theta$$

$$= pE\left[-\cos\theta\right]_{\theta_1}^{\theta_2}$$

$$= -pE(\cos\theta_2 - \cos\theta_1)$$

$$= pE(\cos\theta_1 - \cos\theta_2)$$

- The work done is stored as potential energy $U$ of the dipole:

$$\boxed{U = pE(\cos\theta_1 - \cos\theta_2)}$$

- If the dipole is initially held **perpendicular** to the direction of the field $(\theta_1 = 90^\circ)$ and then makes an angle $\theta$ with the field $(\theta_2 = \theta)$, the potential energy is:

$$U = pE(\cos 90^\circ - \cos\theta) = pE(0 - \cos\theta)$$

$$U = -pE\cos\theta$$

$$\therefore\quad \boxed{U = -pE\cos\theta = -\vec p\cdot\vec E}$$

### 5.6 Special Cases
**(1) Position of stable equilibrium**
- At $\theta = 0^\circ$ (parallel):

$$U = -pE\cos 0^\circ = -pE$$

- Thus, the potential energy is **minimum** when $\theta = 0^\circ$ (parallel).

**(2) Position of zero energy**
- When $\theta = 90^\circ$:

$$U = -pE\cos 90^\circ = 0$$

- Thus, the potential energy is **zero** when $\theta = 90^\circ$ (perpendicular).

**(3) Position of unstable equilibrium**
- When $\theta = 180^\circ$:

$$U = -pE\cos 180^\circ = pE$$

- Thus, the potential energy is **maximum** when $\theta = 180^\circ$ (antiparallel).

### 6.1 Electric Capacitance of a Conductor
> **Definition:** Capacitance is defined as the **measure of the ability of a conductor to hold charge**.

$$\text{Capacitance} = \frac{\text{charge}}{\text{potential}} \qquad\Rightarrow\qquad \boxed{C = \frac{Q}{V}}$$

- The capacitance of a conductor may be defined as the **charge required to increase the potential of the conductor by a unit amount**.

### 6.2 Factors on which Capacitance Depends
1. Size and shape of the conductor.
2. Nature of the surrounding medium.
3. Presence of other conductors in its neighbourhood.

- **SI unit:** farad $(\text{F})$, where $1\ \text{F} = 1\ \text{C V}^{-1}$. One farad is very large, so we use $\mu\text{F}$, $\text{nF}$ and $\text{pF}$.
- **Dimension:** $[M^{-1}L^{-2}T^{4}A^{2}]$

### 6.3 Capacitance of an Isolated Spherical Conductor
- Let an isolated spherical conductor of radius $R$ have charge $Q$ distributed on its surface.
- The potential at any point on the surface is:

$$V = \frac{kQ}{R}$$

- The capacitance is then:

$$C = \frac{Q}{V}$$

$$C = \frac{Q}{\dfrac{kQ}{R}} = \frac{R}{k} = 4\pi\varepsilon_0 R$$

$$\boxed{C = 4\pi\varepsilon_0 R}$$

### 6.4 Parallel Plate Capacitor
- It is the **simplest and most widely used** capacitor.
- It consists of **two large plane parallel conducting plates** separated by a small distance.

**Derivation**
- Let the area of each plate be $A$, let $d$ be the distance between the two plates, $\pm\sigma$ be the uniform charge density, and $\pm Q$ be the charge on each plate.

**Outer region (outside the plates):**

$$E = \frac{\sigma}{2\varepsilon_0} - \frac{\sigma}{2\varepsilon_0} = 0$$

**Inner region (between the plates):**

$$E = \frac{\sigma}{2\varepsilon_0} + \frac{\sigma}{2\varepsilon_0} = \frac{\sigma}{\varepsilon_0}$$

- Potential difference between the plates:

$$V = E\cdot d = \frac{\sigma d}{\varepsilon_0}$$

- Also,

$$C = \frac{Q}{V}$$

$$C = \frac{\sigma A}{\dfrac{\sigma d}{\varepsilon_0}} = \frac{\varepsilon_0 A}{d}$$

$$\boxed{C = \frac{\varepsilon_0 A}{d}}$$

**Factors on which the capacitance of a parallel plate capacitor depends:**
1. Area of plate
2. Distance between plates
3. Permittivity of the medium between the plates

- $C$ does **not** depend on the charge or on the voltage.

### 7.1 Capacitor with a Partially Filled Dielectric

- Consider a parallel plate capacitor with plate area $A$ and separation $d$.
- Consider that charge $q$ is given to the capacitor and the potential difference is $V$. Then, by definition, the capacitance of a parallel plate capacitor is:

$$C = \frac{q}{V} \qquad \text{..... (1)}$$

- The surface charge density on the plate becomes:

$$\sigma = \frac{q}{A} \qquad \text{..... (2)}$$

- Let a dielectric slab of thickness $t$ with dielectric constant $K$ be introduced partially between the plates.
- Electric field in the air region:

$$E_1 = \frac{\sigma}{\varepsilon_0}$$

- Electric field inside the dielectric slab:

$$E_2 = \frac{\sigma}{\varepsilon_0 K}$$

- The potential difference is field times distance for each part, so:

$$V = E_1(d-t) + E_2\cdot t$$

- Using the above equations:

$$V = \frac{q}{A\varepsilon_0}\left[(d-t) + \frac{t}{K}\right]$$

- Putting the value in equation (1):

$$C = \frac{q}{\dfrac{q}{A\varepsilon_0}\left[(d-t) + \dfrac{t}{K}\right]}$$

$$\therefore\quad \boxed{C = \frac{A\varepsilon_0}{\left[(d-t) + \dfrac{t}{K}\right]}}$$

**Special cases**
- **Case (1): If $t = 0$ (not filled):**

$$C = \frac{A\varepsilon_0}{d}$$

- **Case (2): If $t = d$ (fully filled):**

$$C = \frac{A\varepsilon_0 K}{d}$$

The capacitance becomes $K$ times larger.

- **Case (3): If several slabs of different thickness are kept:**

$$\boxed{C = \frac{\varepsilon_0 A}{d - (t_1+t_2+t_3) + \dfrac{t_1}{K_1} + \dfrac{t_2}{K_2} + \dfrac{t_3}{K_3}}}$$

### 7.2 Combination of Capacitors
#### (1) Capacitors in Series
> When the **negative plate** of one capacitor is connected to the **positive plate** of the second, and the negative plate of the second to the positive plate of the third, and so on, the capacitors are said to be **in series**.

- Consider three capacitors $C_1$, $C_2$ and $C_3$ all connected in series between two points A and B. The voltages across them add up:

$$V = V_1 + V_2 + V_3 \qquad \text{..... (1)}$$

- As all capacitors are connected in series, $q_1 = q_2 = q_3 = q$.
- Now,

$$q = C_1V_1, \qquad q = C_2V_2, \qquad q = C_3V_3 \qquad \text{..... (A)}$$

- Putting this in equation (1):

$$V = \frac{q}{C_1} + \frac{q}{C_2} + \frac{q}{C_3}$$

$$V = q\left[\frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3}\right] \qquad \text{..... (2)}$$

- If the equivalent capacitance is $C_s$, then:

$$q = C_sV \quad\Rightarrow\quad V = \frac{q}{C_s} \qquad \text{..... (B)}$$

- From (2) and (B):

$$\frac{q}{C_s} = q\left[\frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3}\right]$$

$$\boxed{\frac{1}{C_s} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3}}$$

**Properties of series combination**
1. The reciprocal of the equivalent capacitance is equal to the sum of the reciprocals of the individual capacitances.
2. The equivalent capacitance is **smaller** than the smallest individual capacitance.
3. The charge on each capacitor is **the same**.
4. The potential difference across any capacitor is **inversely proportional** to its capacitance.

#### (2) Capacitors in Parallel
> When the **positive plates** of all capacitors are connected to one common point and the **negative plates** to another common point, the capacitors are said to be **in parallel**.

- The battery supplies the sum of the three charges:

$$q = q_1 + q_2 + q_3 \qquad \text{..... (1)}$$

- As all capacitors are connected between the same two points:

$$V_1 = V_2 = V_3 = V \qquad \text{..... (2)}$$

- Now,

$$q_1 = C_1V, \qquad q_2 = C_2V, \qquad q_3 = C_3V$$

- Putting these values in equation (1):

$$q = C_1V + C_2V + C_3V$$

$$q = V(C_1 + C_2 + C_3) \qquad \text{..... (3)}$$

- If the equivalent capacitance is $C$, then $q = CV$. Using equation (3):

$$CV = V(C_1 + C_2 + C_3)$$

$$C = C_1 + C_2 + C_3$$

$$\boxed{C_{eq} = C_1 + C_2 + C_3}$$

**Properties of parallel combination**
1. $C_{eq}$ is equal to the **sum** of the individual capacitances.
2. The equivalent capacitance is **larger** than the largest individual capacitance.
3. The potential difference across each capacitor is **the same**.
4. The charge on each capacitor is **proportional** to its capacitance.

### 8.1 Energy Stored in a Capacitor
> The work done in charging a capacitor is called the **energy of the capacitor**.

- Let us consider a capacitor which at any instant has charge $q$ and potential $V$. To charge the capacitor by an additional amount of charge $dq$, the work done is:

$$dW = V\,dq$$

- Since $V = \dfrac{q}{C}$:

$$W = \int_{0}^{q} dq\times\frac{q}{C}$$

$$= \frac{1}{C}\int_{0}^{q} q\cdot dq$$

$$= \frac{1}{C}\left[\frac{q^2}{2}\right]_{0}^{q}$$

$$= \frac{1}{C}\left[\frac{q^2}{2} - \frac{0^2}{2}\right]$$

$$W = \frac{q^2}{2C}$$

- Substituting $q = CV$:

$$W = \frac{1}{2C}(CV)^2$$

$$W = \frac{1}{2}\cdot\frac{C^2V^2}{C}$$

$$W = \frac{CV^2}{2}$$

$$W = \frac{1}{2}CV^2$$

- This work done is stored in the form of **potential energy**:

$$\boxed{U = \frac{1}{2}CV^2}$$

- In terms of $Q$ and $V$:

$$\boxed{U = \frac{1}{2}QV}$$

- In terms of $Q$ and $C$:

$$\boxed{U = \frac{Q^2}{2C}}$$

### 8.2 Behaviour of a Conductor in an Electrostatic Field
1. The net electrostatic field is **zero** in the interior of a conductor.
2. Just outside the surface of a charged conductor, the electric field is **normal** to the surface.
3. The net charge in the interior of a conductor is **zero**, and any excess charge resides on its **surface**.
4. The potential is **constant** within and on the surface of the conductor.
5. The electric field at the surface of a charged conductor is **proportional to the surface charge density**.
6. The electric field is **zero** in the cavity of a hollow charged conductor.

### 8.3 Energy Density of an Electric Field
- The presence of an electric field implies stored energy; the energy is stored in the electric field.
- Consider a parallel plate capacitor having plate area $A$ and plate separation $d$. Then the capacitance of the parallel plate capacitor is:

$$C = \frac{\varepsilon_0 A}{d}$$

- If $\sigma$ is the surface charge density on the capacitor, then the electric field between the plates is:

$$E = \frac{\sigma}{\varepsilon_0} \qquad\Rightarrow\qquad \sigma = E\varepsilon_0$$

- The charge on either plate of the capacitor is:

$$q = \sigma A = \varepsilon_0 EA$$

- Energy stored in the capacitor:

$$U = \frac{q^2}{2C}$$

$$U = \frac{(\varepsilon_0 EA)^2}{2\dfrac{\varepsilon_0 A}{d}} = \frac{1}{2}\varepsilon_0E^2Ad$$

- The energy stored per unit volume of the electric field, i.e., the **energy density**, is:

$$u = \frac{U}{Ad} = \frac{1}{2}\varepsilon_0E^2$$

$$\boxed{u = \frac{1}{2}\varepsilon_0E^2}$$

### 8.4 Redistribution of Charge (When Two Conductors Are Connected)

- Let us consider two capacitors or conductors with parameters $q_1, C_1, V_1$ and $q_2, C_2, V_2$. We connect both conductors with a wire of **negligible resistance**.

**Before connection**

$$q_1 = C_1V_1, \qquad q_2 = C_2V_2$$

**After connection**

$$\text{Total charge} = q_1 + q_2$$

$$\text{Total capacitance} = C_1 + C_2$$

$$V_{common} = \frac{\text{total charge}}{\text{total capacitance}} = \frac{q_1 + q_2}{C_1 + C_2}$$

$$\boxed{V_{common} = \frac{C_1V_1 + C_2V_2}{C_1 + C_2}}$$

- Charge flows until both conductors have the **same potential**. The total charge is conserved, but some energy is **lost as heat**:

$$\boxed{\Delta U = \frac{1}{2}\cdot\frac{C_1C_2}{C_1+C_2}\,(V_1 - V_2)^2}$$

### 9.1 Dielectric
> **Definition:** A **dielectric** is an insulator. It does **not allow charge to flow** through it, but charges can still exert **electrostatic force** on each other through it.

- **Examples:** glass, wax, pure water, air, rubber, etc.

### 9.2 Types of Dielectrics
Dielectrics are of **two types**:
1. Polar dielectric
2. Non-polar dielectric

**(i) Polar Dielectric**
> A dielectric whose molecules have the **centre of positive charge separated** from the centre of negative charge. Each molecule has a **permanent dipole moment**.

- **Examples:** HCl, NH₃, H₂O, etc.

**(ii) Non-Polar Dielectric**
> A dielectric whose molecules have the **centre of positive charge at the same place** as the centre of negative charge. The molecules have **no permanent dipole moment**.

- **Examples:** N₂, H₂, O₂, CO₂, CH₄, benzene, etc.

### 9.3 Polarisation of Dielectrics
- Both polar and non-polar dielectrics develop a **net dipole moment** in the presence of an external electric field.
- This is called **polarisation of dielectrics**.
- In a **non-polar** dielectric the field pulls the positive and negative charges slightly apart. In a **polar** dielectric the field turns the molecules towards its own direction.
- The charges that appear on the two faces make a field $\vec E_{in}$ **opposite** to the applied field, so the field inside becomes smaller.

### 9.4 Polarisation Density $(P)$
> The **induced dipole moment developed per unit volume** of a dielectric when placed in an external field is called **polarisation density**.

### 9.5 Electric Susceptibility $(\chi)$
- The polarisation $\vec P$ is **proportional** to the resultant electric field $\vec E$ existing in the dielectric.

$$\vec P \propto \vec E$$

$$\boxed{\vec P = \varepsilon_0\chi\vec E}$$

- Where $\chi$ is the proportionality constant, called **electric susceptibility**.

$$\boxed{\chi = \frac{P}{\varepsilon_0E}}$$

- Thus, the ratio of polarisation density to $\varepsilon_0$ times the electric field is called the **electric susceptibility** of the dielectric.

### 9.6 Dielectric Constant $(K)$ or Relative Permittivity $(\varepsilon_r)$
> The ratio of the **original electric field** $\vec E_0$ and the **reduced electric field** $\vec E = \vec E_0 - \vec E_{in}$ in the dielectric is called the **dielectric constant**.

$$K = \frac{E_0}{E_0 - E_{in}} \qquad \text{and} \qquad K = \varepsilon_r$$

$$\boxed{K = \frac{E_0}{E}}$$

- It is related to the susceptibility by:

$$\boxed{K = 1 + \chi}$$

### 9.7 Dielectric Strength
> The **maximum electric field** that can exist in a dielectric **without causing the breakdown** of its insulating property is called the **dielectric strength** of the material.

- **Unit of dielectric strength:** $\text{V m}^{-1}$ or $\text{kV mm}^{-1}$.
- For air it is about $3\times10^{6}\ \text{V m}^{-1}$.

### 10.1 Problem: Zero Potential from Two Charges 16 cm Apart
**Question:** Two charges $5\times10^{-8}\ \text{C}$ and $-3\times10^{-8}\ \text{C}$ are located 16 cm apart. At what point(s) on the line joining the two charges is the electric potential zero? Take the potential at infinity to be zero.

**Solution**
- Given:
  - $q_1 = 5\times10^{-8}\ \text{C}$
  - $q_2 = -3\times10^{-8}\ \text{C}$
  - $r_{12} = 16\ \text{cm}$

**Case I: When the point is between the charges**

- For zero potential, $V = 0$:

$$V_1 + V_2 = 0$$

$$\frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1}{r_1} + \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_2}{r_2} = 0$$

$$\frac{1}{4\pi\varepsilon_0}\left(\frac{q_1}{r_1} + \frac{q_2}{r_2}\right) = 0$$

$$\frac{q_1}{r_1} + \frac{q_2}{r_2} = 0$$

$$\frac{5\times10^{-8}}{x} + \frac{(-3\times10^{-8})}{16-x} = 0$$

$$\frac{5\times10^{-8}}{x} = \frac{3\times10^{-8}}{16-x}$$

$$3x = 80 - 5x$$

$$3x + 5x = 80$$

$$8x = 80$$

$$\boxed{x = 10\ \text{cm}}$$

**Case II: When the point is outside the charges**

- For zero potential, $V = 0$:

$$V_1 + V_2 = 0$$

$$\frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1}{r_1} + \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_2}{r_2} = 0$$

$$\frac{1}{4\pi\varepsilon_0}\left(\frac{q_1}{r_1} + \frac{q_2}{r_2}\right) = 0$$

$$\frac{q_1}{r_1} + \frac{q_2}{r_2} = 0$$

$$\frac{5\times10^{-8}}{x} + \frac{(-3\times10^{-8})}{x-16} = 0$$

$$\frac{5\times10^{-8}}{x} = \frac{3\times10^{-8}}{x-16}$$

$$3x = 5x - 80$$

$$3x - 5x = -80$$

$$-2x = -80$$

$$x = \frac{80}{2}$$

$$\boxed{x = 40\ \text{cm}}$$

- The potential is zero 10 cm and 40 cm from the positive charge, on the side of the negative charge.

### 10.2 Problem: Zero Potential from Two Charges 15 cm Apart
**Question:** Two charges $3\times10^{-8}\ \text{C}$ and $-2\times10^{-8}\ \text{C}$ are located 15 cm apart. At what point on the line joining the two charges is the electric potential zero? Take the potential at infinity to be zero.

**Solution**
- Given:
  - $q_1 = 3\times10^{-8}\ \text{C}$
  - $q_2 = -2\times10^{-8}\ \text{C}$
  - $r_{12} = 15\ \text{cm}$

**Case I: When the point is between the charges**

- For zero potential, $V = 0$:

$$V_1 + V_2 = 0$$

$$\frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1}{x} + \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_2}{r_2} = 0$$

$$\frac{1}{4\pi\varepsilon_0}\left(\frac{q_1}{x} + \frac{q_2}{r_2}\right) = 0$$

$$\frac{3\times10^{-8}}{x} + \frac{(-2\times10^{-8})}{15-x} = 0$$

$$\frac{3\times10^{-8}}{x} = \frac{2\times10^{-8}}{15-x}$$

$$2x = 45 - 3x$$

$$2x + 3x = 45$$

$$5x = 45$$

$$\boxed{x = 9\ \text{cm}}$$

**Case II: When the point is outside the charges**

- For zero potential, $V = 0$:

$$V_1 + V_2 = 0$$

$$\frac{1}{4\pi\varepsilon_0}\cdot\frac{q_1}{x} + \frac{1}{4\pi\varepsilon_0}\cdot\frac{q_2}{x-15} = 0$$

$$\frac{3\times10^{-8}}{x} + \frac{(-2\times10^{-8})}{x-15} = 0$$

$$\frac{3\times10^{-8}}{x} = \frac{2\times10^{-8}}{x-15}$$

$$2x = 3x - 45$$

$$2x - 3x = -45$$

$$-x = -45$$

$$\boxed{x = 45\ \text{cm}}$$

- The potential is zero 9 cm and 45 cm from the positive charge, on the side of the negative charge.

### 10.3 Problem: Smaller Distance and a Dielectric of Constant 6
**Question:** A parallel plate capacitor with air between the plates has a capacitance of $8\ \text{pF}$ $(1\ \text{pF} = 10^{-12}\ \text{F})$. What will be the capacitance if the distance between the plates is reduced by half, and the space between them is filled with a substance of dielectric constant 6?

**Solution**
- Given:
  - $C_1 = \dfrac{\varepsilon_0 A}{d} = 8\ \text{pF}$
  - $\varepsilon_{r1} = 1$, $\quad d_1 = d$
  - $\varepsilon_{r2} = 6$, $\quad d_2 = \dfrac{d}{2}$
  - $C_2 = ?$
- General formula:

$$C = \frac{\varepsilon_0\varepsilon_r A}{d}$$

$$C_1 = \frac{\varepsilon_0\varepsilon_{r1}A}{d_1} \qquad \text{..... (I)}$$

$$C_2 = \frac{\varepsilon_0\varepsilon_{r2}A}{d_2} \qquad \text{..... (II)}$$

- Dividing (I) by (II):

$$\frac{C_1}{C_2} = \frac{\dfrac{\varepsilon_0\varepsilon_{r1}A}{d_1}}{\dfrac{\varepsilon_0\varepsilon_{r2}A}{d_2}}$$

$$\frac{C_1}{C_2} = \frac{\varepsilon_{r1}}{d_1}\times\frac{d_2}{\varepsilon_{r2}}$$

$$\frac{8}{C_2} = \frac{1}{d}\times\frac{d/2}{6}$$

$$\frac{8}{C_2} = \frac{1}{12}$$

$$\boxed{C_2 = 96\ \text{pF}}$$

### 10.4 Problem: Mica Sheet Inserted in a Capacitor (Supply Connected and Disconnected)
**Question:** The plates of an air capacitor of $18\ \text{pF}$ are 3 mm apart and are joined to a $100\ \text{V}$ supply, so its charge is $1.8\times10^{-9}\ \text{C}$. Explain what would happen if a 3 mm thick mica sheet (of dielectric constant $= 6$) were inserted between the plates.

**(a) While the voltage supply remained connected**

**Solution**
- Capacitance after insertion:

$$C = \frac{\varepsilon_0\varepsilon_r A}{d}$$

$$C = \frac{\varepsilon_0 A}{d}\times\varepsilon_r$$

$$C = 18\ \text{pF}\times 6$$

$$\boxed{C = 108\ \text{pF}}$$

- Given: $V = 100\ \text{V}$
- Charge:

$$Q = CV$$

$$Q = 108\times10^{-12}\times10^{2}$$

$$= 108\times10^{-10}$$

$$\boxed{= 1.08\times10^{-8}\ \text{C}}$$

- The voltage stays at $100\ \text{V}$. The supply gives the extra charge.

**(b) After the supply was disconnected**

**Solution**
- The charge cannot change now.
- Given: $C = 108\ \text{pF}$, $\quad Q = 1.8\times10^{-9}\ \text{C}$

$$V = \frac{Q}{C}$$

$$= \frac{1.8\times10^{-9}}{108\times10^{-12}}$$

$$\boxed{= 16.7\ \text{V}}$$

### 10.5 Problem: Energy Stored in a 900 pF Capacitor Charged by a 100 V Battery
**Question:** A $900\ \text{pF}$ capacitor is charged by a $100\ \text{V}$ battery. How much electrostatic energy is stored by the capacitor?

**Solution**
- Given:
  - $C = 900\ \text{pF} = 900\times10^{-12}\ \text{F} = 9\times10^{-10}\ \text{F}$
  - $V = 100\ \text{V}$
  - $U = ?$

$$U = \frac{1}{2}CV^2$$

$$= \frac{1}{2}\times9\times10^{-10}\times100^2$$

$$= \frac{1}{2}\times9\times10^{-10}\times10^{4}$$

$$= 4.5\times10^{-10}\times10^{4}$$

$$\boxed{= 4.5\times10^{-6}\ \text{J}}$$

### 10.6 Problem: Charged Capacitor Joined to an Uncharged One
**Question:** The $900\ \text{pF}$ capacitor, charged to $100\ \text{V}$, is disconnected from the battery and connected to another $900\ \text{pF}$ capacitor. What is the electrostatic energy stored by the system?

**Solution**
- Given:
  - $C_1 = 900\ \text{pF} = 9\times10^{-10}\ \text{F}$, $\quad V_1 = 100\ \text{V}$
  - $C_2 = 900\ \text{pF} = 9\times10^{-10}\ \text{F}$, $\quad V_2 = 0$
  - Final energy $= ?$

- Energy lost as heat when the capacitors share charge:

$$\Delta U = \frac{1}{2}\cdot\frac{C_1C_2}{C_1+C_2}\,(V_1 - V_2)^2$$

$$= \frac{1}{2}\times\frac{9\times10^{-10}\times9\times10^{-10}}{9\times10^{-10}+9\times10^{-10}}\times(100-0)^2$$

$$= \frac{1}{2}\times\frac{81\times10^{-20}}{18\times10^{-10}}\times10^{4}$$

$$= \frac{1}{2}\times4.5\times10^{-10}\times10^{4}$$

$$\boxed{\Delta U = 2.25\times10^{-6}\ \text{J}}$$

- Final energy $=$ initial energy $-$ energy lost:

$$U_{final} = 4.5\times10^{-6} - 2.25\times10^{-6}\ \text{J}$$

$$\boxed{= 2.25\times10^{-6}\ \text{J}}$$

- The common potential is $50\ \text{V}$. Half of the energy is lost as heat and radiation.
`;
