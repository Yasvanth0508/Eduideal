/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Magnet

- A **magnet** is a rock or a piece of metal that can **pull magnetic materials** such as iron, cobalt and nickel towards itself.

### 1.2 Bar Magnet

- A **bar magnet** is a rectangular magnet.
- It has **two poles**: North pole and South pole.

$$\text{North pole} = +m, \qquad \text{South pole} = -m$$

- Here, **m** is the pole strength.

### 1.3 Properties of Bar Magnet

- It is a **permanent magnet**. It keeps its magnetism for a long time, but strong heating, hammering or dropping can destroy it.
- Like poles **repel** each other, unlike poles **attract** each other.
- When freely suspended, the north pole of the magnet points towards the **geographic north**.
- When a bar magnet is cut **across its length** into two equal parts, the pole strength does not change, but the **dipole moment of each part is half**, because the length is half.
- When it is cut **along its length** into two equal parts, the pole strength is half, so the dipole moment of each part is again half.

- Its attraction is **strongest at the poles** and weakest at the middle.
- A single pole, a **monopole**, never exists. Every piece of a magnet has two poles.

### 1.4 Basic Properties of Magnet

- **Attractive property:** A magnet attracts ferromagnetic materials like iron, cobalt and nickel.
- **Repulsive property:** Like magnetic poles repel each other and unlike magnetic poles attract each other.
- **Directive property:** A freely suspended magnet always points in a north-south direction.
- **Pair property:** Magnetic poles always exist in **pairs**.
- **Magnetic induction:** A magnet induces magnetism in a magnetic substance placed near it. This phenomenon is called **magnetic induction**.

### 1.5 Repulsion is the Surer Test of Magnetism

- A magnet can attract another magnet. Also, it can attract magnetic substances like iron, nickel, cobalt etc. However, a magnet can **repel** another magnet only.
- So, **repulsion is the surer test of magnetism**.

### 2.1 Magnetic Dipole

- An arrangement of two equal and opposite magnetic poles separated by a small distance is called a **magnetic dipole**.

### 2.2 Magnetic Dipole Moment

- The magnetic dipole moment is the **product of the pole strength and the magnetic length**.
### 2.3 Coulomb's Law of Magnetic Force

The force (repulsion or attraction) between two magnetic poles (in a medium) is directly proportional to the product of their pole strengths, and inversely proportional to the square of the distance between them.

i.e.,

$$F \propto m\,m_0$$

$$F \propto \frac{1}{r^2}$$

$$F \propto \frac{m\,m_0}{r^2}$$

$$\boxed{F = \frac{\mu_0}{4\pi}\,\frac{m\,m_0}{r^2}}$$

- This is the force in vacuum or in air.

### 2.4 Pole Strength and Magnetic Length
- The magnetic length $2l$ is the distance between the two poles. The poles lie a little inside the ends, so:

$$\text{magnetic length} \approx \frac{5}{6}\times\text{geometric length}$$

- The dipole moment is a **vector quantity**, directed from the **S-pole to the N-pole**.

$$\boxed{\vec{M} = m \times 2\vec{l}}$$

- For a current loop the dipole moment is:

$$\boxed{\vec{M} = I\vec{A}}$$

- Here, $m$ is the pole strength and $2\vec{l}$ is the magnetic length.
- **SI unit:** $\text{A m} \times \text{m} = \text{A m}^2$

### 3.1 Magnetic Field

- The **space around a magnet or a current** in which a magnetic force can be felt is called the **magnetic field**.

### 3.2 Magnetic Lines of Force

- These are **imaginary lines** which come out of the north pole and enter the south pole. A small north pole would be pushed along such a line.

### 3.3 Properties of Magnetic Lines

1. The tangent drawn to the magnetic field lines gives the direction of the magnetic field.
2. The closeness or density of the field lines is directly proportional to the strength of the field.
3. **Outside** the magnet, the field lines run from the north pole to the south pole.
4. **Inside** the magnet, they run from the south pole to the north pole.
5. Magnetic field lines never intersect with each other.
   - **Reason:** If they intersect each other, there will be two directions of magnetic field at one point, which is not possible.
6. So magnetic field lines always form **closed loops**. They have no beginning and no end.

### 3.4 Magnetic Field Intensity

- It is the **force on a unit north pole** placed at the point. It is also the force on a unit positive charge that moves with unit velocity at right angles to the field.

$$B = \frac{F}{m_0}$$

$$B = \frac{\mu_0}{4\pi}\,\frac{m\,m_0}{r^2}\cdot\frac{1}{m_0}$$

$$\boxed{B = \frac{\mu_0\, m}{4\pi\, r^2}}$$

- **SI unit:** tesla, $1\ \text{T} = 1\ \text{N A}^{-1}\text{m}^{-1}$.

### 4.1 Magnetic Field Intensity due to a Dipole on Axial Line

Let us have a bar magnet NS having length $2l$. O is the mid-point of the magnetic dipole. Let $m$ = pole strength of each pole of the magnet (magnetic dipole). Let P be any point on the axial line of the magnet at a distance $r$ from the centre of the magnetic dipole.

Let $OP = r$, $\therefore NP = (r-l)$ and $SP = (r+l)$.

Let a unit north pole be placed at P. Then the magnetic field at P due to the N-pole of the magnet:

$$B_1 = \frac{\mu_0}{4\pi}\,\frac{m}{(NP)^2} = \frac{\mu_0}{4\pi}\,\frac{m}{(r-l)^2} \quad \text{away from the magnet}$$

Magnetic field at P due to the S-pole of the magnet:

$$B_2 = \frac{\mu_0}{4\pi}\,\frac{m}{(SP)^2} = \frac{\mu_0}{4\pi}\,\frac{m}{(r+l)^2} \quad \text{towards the magnet}$$

The north pole is nearer, so $B_1 > B_2$.

The magnetic field at P due to the bar magnet is $B = B_1 - B_2$ (in magnitude):

$$B = \frac{\mu_0}{4\pi}\left[\frac{m}{(r-l)^2} - \frac{m}{(r+l)^2}\right]$$

$$B = \frac{\mu_0 m}{4\pi}\left[\frac{(r+l)^2 - (r-l)^2}{(r^2-l^2)^2}\right]$$

$$B = \frac{\mu_0 m}{4\pi}\,\frac{4rl}{(r^2-l^2)^2} = \frac{\mu_0}{4\pi}\,\frac{2r\,(m\cdot 2l)}{(r^2-l^2)^2} \qquad [\because m(2l) = M]$$

$$\boxed{B = \frac{\mu_0}{4\pi}\,\frac{2Mr}{(r^2-l^2)^2}}$$

**For a short magnet or a small magnetic dipole**, i.e., when $l^2 \ll r^2$:

$$B = \frac{\mu_0}{4\pi}\,\frac{2Mr}{(r^2)^2}$$

$$\boxed{\vec{B} = \frac{\mu_0}{4\pi}\,\frac{2\vec{M}}{r^3}}$$

- On the axis the field points in the **same direction** as $\vec M$.

### 4.2 Magnetic Field Intensity due to a Dipole on Equatorial Line

Consider a bar magnet of length $2l$. Let P be the point on the equatorial line at a distance $r$ from the centre of the magnet. Let $m$ be the pole strength of each pole.

Magnetic field at point P due to the north pole:

$$B_N = \frac{\mu_0}{4\pi}\cdot\frac{m}{(r^2+l^2)} \qquad \text{---(i)}$$

Magnetic field at point P due to the south pole:

$$B_S = \frac{\mu_0}{4\pi}\cdot\frac{m}{(r^2+l^2)} \qquad \text{---(ii)}$$

From (i) and (ii):

$$B_S = B_N$$

Let $\theta$ be the angle at N or S between the magnet and the line to P. Then $B_N$ and $B_S$ are inclined at the angle $2\theta$, therefore:

$$B_{eq} = \sqrt{B_N^2 + B_S^2 + 2B_N B_S\cos 2\theta}$$

$$[\because B_N = B_S]$$

$$= \sqrt{2B_N^2 + 2B_N^2\cos 2\theta} = \sqrt{2B_N^2(1+\cos 2\theta)}$$

$$= \sqrt{2B_N^2 \times 2\cos^2\theta} \qquad [\because 1+\cos 2\theta = 2\cos^2\theta]$$

$$B_{eq} = 2B_N\cos\theta$$

Using equation (i), we get:

$$B_{eq} = 2\times\frac{\mu_0}{4\pi}\cdot\frac{m}{(r^2+l^2)}\cos\theta$$

$$= 2\times\frac{\mu_0}{4\pi}\cdot\frac{m}{(r^2+l^2)}\cdot\frac{l}{\sqrt{r^2+l^2}} \qquad \left[\because \cos\theta = \frac{l}{\sqrt{r^2+l^2}}\right]$$

$$\boxed{B_{eq} = \frac{\mu_0}{4\pi}\cdot\frac{M}{(r^2+l^2)^{3/2}}} \qquad [\because m\times 2l = M]$$

**If $l \ll r$**, then:

$$\boxed{B_{eq} = \frac{\mu_0}{4\pi}\cdot\frac{M}{r^3}}$$

- On the equatorial line the field points **opposite** to $\vec M$:

$$\vec{B}_{eq} = -\frac{\mu_0}{4\pi}\cdot\frac{\vec{M}}{r^3}$$

- At the same distance from a short magnet, the axial field is **twice** the equatorial field.

### 5.1 Torque Acting on a Dipole in Uniform Magnetic Field

Consider a dipole of pole strength $+m$ and $-m$, separated by a distance $2l$, placed in uniform magnetic field $B$.

$$F_1 = mB$$

$$F_2 = mB \qquad [B = \tfrac{F}{m}]$$

These forces are equal, opposite and parallel, but they do not act along the same line. So they form a **couple** and produce a torque.

$$\tau = \text{either force} \times \text{perpendicular distance}$$

The perpendicular distance between the two forces is $2l\sin\theta$, where $\theta$ is the angle between the magnet and the field.

$$\because \tau = mB \times 2l\sin\theta \qquad [\because M = m\times 2l]$$

$$\boxed{\tau = MB\sin\theta}$$

or

$$\boxed{\vec{\tau} = \vec{M}\times\vec{B}}$$

- **SI unit of torque:** N m. From $M = \dfrac{\tau}{B\sin\theta}$ the unit of $M$ is $\text{J T}^{-1}$, which is the same as $\text{A m}^2$.

**Special cases**

1. **If $\theta = 0^\circ$:** $\tau = 0$ (**stable equilibrium**).
2. **If $\theta = 180^\circ$:** $\tau = 0$ (**unstable equilibrium**), $\{\sin 180^\circ = 0\}$.
3. **If $\theta = 90^\circ$:** $\tau = MB\sin 90^\circ$, so $\tau = MB$ (**maximum torque**).

### 5.2 Potential Energy of a Dipole in Magnetic Field

Let $dW$ be the small amount of work done in rotating a dipole through an angle $d\theta$.

$$dW = \tau\times d\theta$$

$$dW = MB\sin\theta\,d\theta$$

Integrating on both sides:

$$\int_0^W dW = \int_{\theta_1}^{\theta_2} MB\sin\theta\,d\theta$$

$$[W]_0^W = MB\int_{\theta_1}^{\theta_2}\sin\theta\,d\theta$$

$$[W - 0] = MB\left[-\cos\theta\right]_{\theta_1}^{\theta_2}$$

$$W = -MB\left[\cos\theta_2 - \cos\theta_1\right]$$

$$U = W = MB\left[\cos\theta_1 - \cos\theta_2\right]$$

The potential energy of the dipole is zero when $\vec{M}\perp\vec{B}$. So, the potential energy of the dipole in any orientation $\theta$ can be obtained by putting $\theta_1 = 90^\circ$ and $\theta_2 = \theta$ in the above equation.

$$U = MB\left[\cos 90^\circ - \cos\theta\right]$$

$$U = -MB\cos\theta$$

$$\boxed{U = -\vec{M}\cdot\vec{B}}$$

**Special cases**

1. **If $\theta = 0^\circ$:** $U = -MB$ (**minimum**), (**stable equilibrium**).
2. **If $\theta = 180^\circ$:** $U = MB$ (**maximum**), $\{\cos 180^\circ = -1\}$, (**unstable equilibrium**).
3. **If $\theta = 90^\circ$:** $U = 0$.

### 6.1 Statement

- The net magnetic flux $(\phi)$ through any closed surface is always **zero**.
- So the number of magnetic field lines that **leave** any closed surface is always equal to the number that **enter** it.

$$\boxed{\phi_m = \oint \vec{B}\cdot d\vec{S} = 0}$$

### 6.2 Reasons

1. Isolated magnetic poles, called **monopoles**, do not exist.
2. Magnetic poles always exist in **unlike pairs of equal strength**.

### 7.1 Causes of Earth's Magnetism

The exact cause of the earth's magnetic field is not completely known. The most accepted idea is the **dynamo effect**: electric currents in the molten metal of the core. These causes have been suggested:

1. There is a **metallic molten charged fluid** in the core of the earth. The radius of this fluid is about **3500 km**. Due to the motion of this fluid inside the earth, large circulating currents are produced. These currents magnetise the earth.
2. In the outer layers of earth's atmosphere, gases are in the **ionised state**. Due to rotation of earth, these ions also move and hence they constitute the current. These currents may be the reason for magnetism of earth.
3. Every substance is made up of protons and electrons. When earth rotates, every substance on the earth or inside the earth will rotate. Hence there is motion of protons and electrons, and due to this, currents are produced. This may be the reason of magnetism of earth.

### 7.2 Magnetic Elements of Earth

- These are the elements which completely specify the **magnitude and direction** of the magnetic field at any point on earth.

**There are three magnetic elements:**

1. Angle of declination $(\theta)$.
2. Angle of dip or magnetic inclination $(\delta)$.
3. Horizontal component of the earth's field $(H)$.

### 7.3 Magnetic Declination

- At a place, it is the **angle between the magnetic meridian and the geographic meridian**. It tells how far a compass needle points away from the true north.

$$\theta = \text{Magnetic declination}$$

**Definitions**

1. **Geographic axis:** the line joining the geographic north and south poles. The earth turns about it.
2. **Magnetic axis:** the line joining the magnetic poles of the earth. It is tilted by about $11^\circ$ to the geographic axis.
3. **Magnetic meridian:** the vertical plane at a place that contains the magnetic axis of a freely suspended magnet.
4. **Geographic meridian:** the vertical plane at a place that contains the geographic axis.

**Evidence that the earth is a magnet**

1. A freely suspended magnet always comes to rest in the N–S direction.
2. Neutral points are found near a bar magnet, where its field cancels the field of the earth.
3. A soft iron bar buried in the N–S direction becomes magnetised.

### 7.4 Magnetic Inclination / Angle of Dip $(\delta)$

- It is the **angle between the total magnetic field of the earth and the horizontal**, measured in the magnetic meridian.
- It is $0^\circ$ at the magnetic equator and $90^\circ$ at the magnetic poles. In the northern half of the earth the north end of the needle dips down.

### 7.5 Horizontal Component

- It is the **component of the earth's total field $R$ in the horizontal direction**. A compass needle turns along it.

$$H = R\cos\delta \qquad \text{---(1)}$$

$$V = R\sin\delta \qquad \text{---(2)}$$

Divide (2) by (1):

$$\frac{V}{H} = \frac{R\sin\delta}{R\cos\delta}$$

$$\boxed{\frac{V}{H} = \tan\delta}$$

- If $\delta = 45^\circ$, then $\tan\delta = 1$ and $V = H$.

Now, squaring and adding (1) and (2):

$$H^2 + V^2 = R^2\cos^2\delta + R^2\sin^2\delta$$

$$H^2 + V^2 = R^2\left(\cos^2\delta + \sin^2\delta\right)$$

$$\sqrt{H^2+V^2} = R$$

$$\therefore\; \boxed{R = \sqrt{H^2+V^2}}$$

### 8.1 Magnetic Permeability

- Magnetic permeability (denoted as $\mu$) is defined as the ratio of the magnetic induction $B$ (the magnetic flux density) developed in a material to the strength of the magnetic field $H$ (the magnetic field intensity) that produces it.

$$\boxed{\mu = \frac{B}{H}}$$

- The **relative permeability** compares the material with vacuum:

$$\boxed{\mu_r = \frac{\mu}{\mu_0} = \frac{B}{B_0}}$$

- Where $B$ = flux density in the material and $B_0$ = flux density in vacuum for the same $H$. $\mu_r$ has **no unit**.

### 8.2 Magnetic Field Strength or Magnetic Field Induction

- It is equal to the force experienced by a unit positive charge moving with unit velocity perpendicular to the direction of magnetic field.

$$F = qvB\sin\theta$$

$$B = \frac{F}{qv} \qquad [\because \theta = 90^\circ]$$

- With $q = 1\ \text{C}$ and $v = 1\ \text{m/s}$, the number for $B$ in tesla is equal to the number for $F$ in newton.

### 8.3 Magnetising Force or Magnetising Intensity

- **SI unit:** $\text{A m}^{-1}$
- It is the **number of ampere turns per unit length** of the toroid or solenoid that magnetises the material.

$$\boxed{H = nI} \qquad [\because n = \tfrac{N}{l}]$$

Also, we know that:

$$B = \mu nI$$

$$\boxed{B = \mu H} \qquad [\because nI = H]$$

For vacuum:

$$\boxed{B_0 = \mu_0 H}$$

- In other words, $H$ measures the **ability of a field to magnetise** a substance. It does not depend on the material.

### 8.4 Intensity of Magnetisation

- It is the **magnetic moment developed per unit volume** of the material when it is placed in a magnetic field.

$$I = \frac{M}{V}$$

$$I = \frac{m\times 2l}{A\times 2l}$$

$$\boxed{I = \frac{m}{A}} \qquad \text{where } m = \text{pole strength}, \quad A = \text{area}$$

- **SI unit:** $\text{A m}^{-1}$, the same as for $H$.
- The total field in the material is:

$$\boxed{B = \mu_0(H + I)}$$

### 8.5 Magnetic Susceptibility

- It is the **ratio of the intensity of magnetisation to the magnetising intensity**.

$$\boxed{\chi_m = \frac{I}{H}}$$

- $\chi_m$ is a **scalar quantity** without a unit. It tells how easily a substance can be magnetised.
- **Relation with permeability:** put $I = \chi_mH$ in $B = \mu_0(H+I)$:

$$B = \mu_0(1+\chi_m)H$$

$$\boxed{\mu_r = 1 + \chi_m}$$

### 9.1 Paramagnetic Substance

1. These substances are **weakly attracted** by a magnetic field.
2. Magnetic field lines become **denser** inside paramagnetic substances.
3. In a magnetic field they are weakly magnetised **in the direction of the field**.
4. Fill a U-tube with a paramagnetic solution and put one arm between the poles of a strong magnet. The level in that arm **rises**.
5. They tend to move **from the weaker to the stronger** part of a field.
6. Their **relative** permeability is **slightly greater than 1**.
7. Susceptibility is small and **positive**.
8. Their atoms have a permanent magnetic moment, but heat keeps them in random directions. So the susceptibility **falls when the temperature rises** (Curie's law, $\chi_m \propto \dfrac{1}{T}$).
   - **E.g.:** Aluminium, sodium etc.

### 9.2 Diamagnetic Substance

1. They are **weakly repelled** by a magnetic field.
2. They tend to move **from the stronger to the weaker** part of a field.
3. In a magnetic field they are weakly magnetised **opposite to the field**. The field lines are pushed out a little.
4. Fill a U-tube with a diamagnetic liquid and put one arm between the poles of a strong magnet. The level in that arm **falls**.
5. Their **relative** permeability is **slightly less than 1**.
6. Susceptibility is small and **negative**.
7. Their susceptibility does **not depend on temperature**.
8. The resultant magnetic moment of each atom is **zero** without a field.
   - **E.g.:** Water, NaCl, Si, Cu, Gold.

### 9.3 Ferromagnetic Substance

1. Ferromagnetic substances are **strongly attracted** by the field. So, in a non-uniform field, they tend to stick at the poles where the field is strongest.
2. Their atoms have a permanent dipole moment. In small regions called **domains** all these moments point the same way.
3. No liquid is ferromagnetic.
4. They move **quickly from the weaker to the stronger** part of a field.
5. The magnetic susceptibility is very large and **positive**.
6. Their **relative** permeability is **much greater than 1**, often more than 1000.
7. Above the **Curie temperature** the domains break up and the substance becomes paramagnetic.
   - **E.g.:** Iron, cobalt, nickel.

### 10.1 B-H Curve or Hysteresis Curve

This curve shows how the magnetic induction $B$ of a ferromagnetic material changes with the magnetising intensity $H$. The field $B$ always **lags behind** $H$. This is called **hysteresis**.

**From the curve, we observe these points:**

1. **O to A:** An unmagnetised sample is placed in a solenoid and the current is increased. $B$ rises and then hardly changes any more. This is **saturation**.
2. **A to B:** $H$ is reduced to zero, but $B$ does not become zero. The value of $B$ at $H = 0$ is the **retentivity**.
3. **B to C:** The current is reversed and slowly increased until $B = 0$. The value of $H$ needed for this is the **coercivity**.
4. **C to D:** The reversed current is increased further. The sample reaches **saturation in the reverse direction**.
5. **D to E to A:** The current is reduced to zero, turned round again and increased. The curve closes at A and the cycle repeats.

**Note:**

1. For the core of an **electromagnet** we need a high permeability and a **low coercivity and low retentivity**, so that the magnetism disappears when the current is switched off. Soft iron is suitable.
2. For a **permanent magnet** we need a **high retentivity and a high coercivity**. Steel and alnico are suitable.
3. The **area of the loop** shows the energy lost as heat in each cycle. A smaller loop means less loss. That is why transformer cores have a narrow loop.

### 10.2 Hysteresis Curve of Soft Iron and Steel

- The hysteresis loop of soft iron is **tall and narrow**, whereas the loop of steel is **short and wide**.
- The loop of soft iron cuts the $B$-axis a little higher than the loop of steel, but its **coercivity is much smaller**. So a weak reverse field or a small shock removes its magnetism.
- Steel has a **large coercivity**, so it keeps its magnetism.
`;
