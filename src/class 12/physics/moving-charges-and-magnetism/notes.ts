/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Oersted's Experiment

According to Oersted, when electric current flows through a conducting wire, the **magnetic needle near it deflects**. When the flow of current is **reversed**, the deflection of the needle also becomes **opposite**. This experiment is called **Oersted's experiment**.

- The deflection grows when the current is larger or when the needle is closer to the wire.
- It shows that **moving charges produce a magnetic field**.

### 1.2 Ampère's Swimming Rule

Imagine a man who swims along the wire **in the direction of the current** and faces the needle. The **north pole** of the needle deflects towards his **left hand** and the south pole towards his right hand. This is **Ampère's swimming rule**.

- The word **"SNOW"** helps to remember this: if the current flows from **S**outh to **N**orth in a wire **O**ver the needle, the north pole turns to the **W**est.

> **Note:** So a magnet is not the only source of a magnetic field.

### 1.3 Sources of Magnetic Field

- Current carrying wire
- Moving electron
- Moving charged particles

### 2.1 Magnet

A body which **attracts magnetic substances** such as iron, nickel and cobalt is called a **magnet**.

- It has two poles, a **north pole** and a **south pole**.

### 2.2 Magnetic Field

The **space around a magnet or a current** in which a magnetic force acts is called the **magnetic field**.

- It is a **vector quantity**.
- It is denoted by **$\vec{B}$**.
- Its magnitude is equal to the magnetic force on a **unit pole strength**.

$$B = \frac{\text{Magnetic Force}}{\text{Pole Strength}}$$

$$\boxed{B = \frac{F}{m}}$$

- For a moving charge the same field is given by $B = \dfrac{F}{qv\sin\theta}$. The field is 1 tesla if a charge of 1 C moving at 1 m/s at right angles to it feels a force of 1 N.

### 2.3 SI and CGS Units of Magnetic Field

- **SI unit** = Tesla (T)
- **CGS unit** = Gauss (G)
- **Relation between Tesla and Gauss:** $1\ \text{T} = 10^4\ \text{G}$

### 2.4 Dimension of Magnetic Field

$$B = \frac{F}{m}$$

Since $m = IL$:

$$B = \frac{[MLT^{-2}]}{[A][L]}$$

$$\boxed{[B] = [ML^0T^{-2}A^{-1}]}$$

### 2.5 Direction of Magnetic Field

**(1) In straight wire carrying current**

The direction of magnetic field is given by **Maxwell's right hand thumb rule**.

**Maxwell's right hand thumb rule:** It states that if we hold a straight current carrying conductor with our right hand such that the thumb points in the direction of the current, then the curled fingers indicate the direction of the magnetic field lines.

**(2) In closed loop carrying current**

The direction of magnetic field is given by **right hand screw rule**.

**Right hand screw rule:** It states that if we hold the screw in the right hand in such a way that the direction of rotation of the screw is in the direction of current, then the direction of motion of the screw gives the direction of magnetic field.

- At the **centre** of a circular loop the field line is **straight**, along the axis of the loop. Near the wire the lines are circles.
- The field at the centre is **perpendicular to the plane** of the loop.

### 3.1 Statement of Biot-Savart's Law

When electric current flows through a conducting wire, the magnetic field due to a small length of the conductor is:

- directly proportional to the flowing current,
- directly proportional to the small length, and
- directly proportional to $\sin\theta$,

while it is **inversely proportional to the square of the distance**.

i.e.,

$$dB \propto I\,dl$$

$$dB \propto \sin\theta$$

$$dB \propto \frac{1}{r^2}$$

Combining all factors:

$$dB \propto \frac{I\,dl\sin\theta}{r^2}$$

$$dB = \frac{k\,I\,dl\sin\theta}{r^2}, \qquad \because k = \frac{\mu_0}{4\pi} = 10^{-7}\ \text{T m A}^{-1}$$

$$\boxed{dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl\sin\theta}{r^2}}$$

Where $k$ is the proportionality constant and $\mu_0$ is the permeability of free space.

### 3.2 Biot-Savart's Law in Vector Form

- $dl\sin\theta$ is the size of the cross product $d\vec l\times\hat r$, where $\hat r$ is the unit vector from the element to the point:

$$d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,(d\vec{l}\times\hat{r})}{r^2}, \qquad \because \hat{r} = \frac{\vec{r}}{r}$$

$$\boxed{d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,(d\vec{l}\times\vec{r})}{r^3}}$$

- The direction of $d\vec{B}$ is perpendicular to the plane containing $d\vec{l}$ and $\vec{r}$.

### 3.3 Units and Dimension of $\mu_0$

**Unit:**

$$dB = \frac{\mu_0\,I\,dl\sin\theta}{4\pi\,r^2}$$

- $4\pi$ and $\sin\theta$ are pure numbers without a unit, so for the units:

$$\mu_0 = \frac{dB\,r^2}{I\,dl}$$

$$\text{unit of } \mu_0 = \frac{\text{T m}^2}{\text{A m}}$$

$$\boxed{\text{unit of } \mu_0 = \text{T m A}^{-1}}$$

- Its value is $\mu_0 = 4\pi\times10^{-7}\ \text{T m A}^{-1}$.

**Dimension:**

$$\mu_0 = \frac{dB\,r^2}{I\,dl}$$

$$[\mu_0] = \frac{[MT^{-2}A^{-1}][L^2]}{[A][L]}$$

$$\boxed{[\mu_0] = [MLT^{-2}A^{-2}]}$$

### 4.1 Magnetic Field due to Straight Current Carrying Conductor

Let us consider a straight current carrying conductor $XY$ in which current $I$ is flowing. There is a point $P$ at distance $a$ where we have to find the magnetic field due to the current carrying conductor.

Consider a small element $dl$ of the wire at a distance $r$ from P. It is seen from P under the small angle $d\phi$. The angle between $r$ and the perpendicular $a$ is $\phi$. The magnetic field at P due to this element by Biot-Savart's law:

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl\sin\theta}{r^2} \qquad \text{---(1)}$$

The part of the element across the line $r$ is a tiny length $s$. It can be written in two ways:

$$s = dl\sin\theta \qquad \text{---(2)}$$

$$s = r\,d\phi \qquad \text{---(3)}$$

From equations (2) and (3):

$$r\,d\phi = dl\sin\theta$$

From equation (1):

$$dB = \frac{\mu_0}{4\pi}\times\frac{I\times r\,d\phi}{r^2}$$

$$dB = \frac{\mu_0}{4\pi}\times\frac{I\,d\phi}{r} \qquad \text{---(4)}$$

In the right triangle with the sides $a$ and $r$:

$$\cos\phi = \frac{a}{r}$$

$$r = \frac{a}{\cos\phi}$$

From equation (4):

$$dB = \frac{\mu_0}{4\pi}\times\frac{I\,d\phi}{a/\cos\phi}$$

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\cos\phi\,d\phi}{a}$$

Therefore, the magnetic field at P due to the whole current carrying conductor:

$$B = \int_{-\phi_1}^{+\phi_2} dB = \int_{-\phi_1}^{+\phi_2}\frac{\mu_0}{4\pi}\,\frac{I\cos\phi\,d\phi}{a}$$

$$B = \frac{\mu_0}{4\pi}\,\frac{I}{a}\left[\sin\phi\right]_{-\phi_1}^{+\phi_2}$$

$$B = \frac{\mu_0}{4\pi}\,\frac{I}{a}\left[\sin\phi_2 - \sin(-\phi_1)\right]$$

$$\boxed{B = \frac{\mu_0}{4\pi}\,\frac{I}{a}\left[\sin\phi_1 + \sin\phi_2\right]}$$

### 4.2 Infinitely Long Current Carrying Conductor

If the current carrying conductor is infinitely long, then:

$$\phi_1 = \phi_2 = 90^\circ$$

Therefore, the magnetic field due to this current carrying conductor at P:

$$B = \frac{\mu_0}{4\pi}\,\frac{I}{a}\left[\sin 90^\circ + \sin 90^\circ\right]$$

$$B = \frac{\mu_0}{4\pi}\,\frac{I}{a}\times 2$$

$$\boxed{B = \frac{\mu_0}{2\pi}\,\frac{I}{a}}$$

### 4.3 Direction of Magnetic Field

- The magnetic field lines of a straight current carrying conductor are **concentric circles** with the wire at the centre and in a plane perpendicular to the wire.
- Look at the wire from above. If the current comes **up towards you**, the field circles are **anticlockwise**. If it goes **down away from you**, they are **clockwise**.

### 5.1 Magnetic Field at the Centre of a Current Carrying Loop

Let us consider a circular loop of radius $r$ carrying current $I$. We wish to calculate its magnetic field at the centre $O$. The entire loop can be divided into a large number of small current elements. Let us consider an element $dl$.

According to Biot-Savart law, the magnetic field at O due to this element $dl$:

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl\sin 90^\circ}{r^2}, \qquad \because \sin 90^\circ = 1$$

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{r^2}$$

The magnetic field due to the whole circular current loop at the centre O:

$$B = \int dB = \int\frac{\mu_0}{4\pi}\,\frac{I\,dl}{r^2}$$

$$= \frac{\mu_0}{4\pi}\times\frac{I}{r^2}\int dl, \qquad \because \int dl = 2\pi r$$

$$= \frac{\mu_0}{4\pi}\times\frac{I}{r^2}\times 2\pi r$$

$$\boxed{B = \frac{\mu_0 I}{2r}}$$

If there are $N$ turns, then:

$$\boxed{B = \frac{\mu_0 N I}{2r}}$$

- If the current is flowing anticlockwise in the loop, the direction of the magnetic field will be ⊙ outward.
- If the current is flowing clockwise, the direction of the magnetic field will be ⊗ inward.

### 5.2 Magnetic Field along the Axis of a Current Carrying Loop

Let us consider a circular loop of wire of radius $a$ carrying current $I$. We have to find the magnetic field at an axial point $P$ at distance $r$ from the centre $O$.

Consider a current element $dl$ at the top of the loop and another one at the bottom of the loop. Each is at a distance $x$ from P.

According to Biot-Savart law:

$$dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl\sin 90^\circ}{x^2} = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{x^2}$$

Let $\phi$ be the angle between the axis OP and the line from the element to P. Then $dB$ can be resolved into two components:

1. $dB\sin\phi$ in the direction of the axis.
2. $dB\cos\phi$ perpendicular to the axis.

The components $dB\cos\phi$ neutralise each other. Therefore, the total magnetic field will be due to the component $dB\sin\phi$.

Therefore, the magnetic field at P:

$$B = \int dB\sin\phi = \int\frac{\mu_0}{4\pi}\,\frac{I\,dl}{x^2}\sin\phi$$

$$\because x^2 = a^2 + r^2, \qquad \sin\phi = \frac{a}{x} = \frac{a}{(a^2+r^2)^{1/2}}$$

$$B = \int\frac{\mu_0}{4\pi}\times\frac{I\times a}{(a^2+r^2)^{1/2}}\times\frac{1}{(a^2+r^2)}\,dl$$

$$B = \frac{\mu_0\,I\,a}{4\pi\,(a^2+r^2)^{3/2}}\int dl, \qquad \because \int dl = 2\pi a$$

$$B = \frac{\mu_0\,I\,a\times 2\pi a}{4\pi\,(a^2+r^2)^{3/2}}$$

$$\boxed{B = \frac{\mu_0\,I\,a^2}{2\,(a^2+r^2)^{3/2}}}$$

**At the centre** ($r = 0$):

$$B = \frac{\mu_0\,I\,a^2}{2\,a^3}$$

$$\boxed{B = \frac{\mu_0 I}{2a}}$$

### 6.1 Statement of Ampère's Circuital Law

It states that the **line integral of the magnetic field over a closed loop is equal to $\mu_0$ times the net current enclosed** by the loop.

$$\boxed{\oint \vec{B}\cdot d\vec{l} = \mu_0 I}$$

- Here $I$ is the **total current through the loop**. Currents outside the loop do not count.

### 6.2 Proof of Ampère's Circuital Law

Let a wire carrying current $I$ be placed. Then the magnetic field develops around it in the form of concentric circles.

Let $r$ be the radius of the Ampèrian loop.

The line integral of the field over this loop is $\oint \vec{B}\cdot d\vec{l}$:

$$\oint \vec{B}\cdot d\vec{l} = \oint B\,dl\cos\theta$$

$$= \oint B\,dl\cos 0^\circ$$

$$= B\oint dl = B\,[dl]_0^{2\pi r}$$

$$= B\,[2\pi r - 0]$$

$$\therefore \oint \vec{B}\cdot d\vec{l} = B\,2\pi r \qquad \text{---(1)}$$

The magnetic field at the distance $r$ from the long wire:

$$B = \frac{2\mu_0 I}{4\pi r} \qquad \text{---(2)}$$

Put equation (2) in equation (1):

$$\oint \vec{B}\cdot d\vec{l} = \frac{2\mu_0 I}{4\pi r}\times 2\pi r$$

$$\boxed{\oint \vec{B}\cdot d\vec{l} = \mu_0 I}$$

**Hence proved.**

### 6.3 Application of Ampère's Circuital Law

**(i) Magnetic field due to infinitely long straight wire carrying current**

$P$ is a point at a distance $r$ from the current carrying straight wire having current $I$. We have to find the magnetic field at $P$.

$$\oint \vec{B}\cdot d\vec{l} = \oint B\,dl\cos\theta, \qquad \theta = 0^\circ$$

$$= \oint B\cdot dl\cos 0^\circ$$

$$= \oint B\,dl$$

$$= B\oint dl$$

$$= B\,2\pi r \qquad \text{---(1)}$$

Apply Ampère's circuital law:

$$\oint \vec{B}\cdot d\vec{l} = \mu_0 I \qquad \text{---(2)}$$

From (1) and (2):

$$B\,2\pi r = \mu_0 I$$

$$\boxed{B = \frac{\mu_0 I}{2\pi r}}$$

**(ii) Magnetic field due to hollow cylinder**

In a hollow cylinder the current flows only **on its surface**. There is no current inside. Consider a long hollow cylinder of radius $R$ carrying a current $I$.

**Case I: Magnetic field inside the cylinder** ($r < R$)

- A loop inside the cylinder encloses no current, so the magnetic field inside is **zero**.

**Case II: Magnetic field outside the cylinder** ($r > R$)

Consider a point $P$ at a distance $r$ from the centre of the cylinder ($r > R$).

Net magnetic field at P:

$$\oint \vec{B}\cdot d\vec{l} = \oint B\,dl\cos\theta, \qquad \theta = 0^\circ, \quad \cos 0^\circ = 1$$

$$= B\oint dl$$

$$\oint \vec{B}\cdot d\vec{l} = B\,2\pi r \qquad \text{---(1)}$$

Applying Ampère's circuital law:

$$\oint \vec{B}\cdot d\vec{l} = \mu_0 I \qquad \text{---(2)}$$

From (1) and (2):

$$B\,2\pi r = \mu_0 I$$

$$\boxed{B = \frac{\mu_0 I}{2\pi r}}$$

**Case III: Magnetic field on the surface of the cylinder** ($r = R$)

When point P lies on the surface of the cylinder, then:

$$\boxed{B = \frac{\mu_0 I}{2\pi R}}$$

- **Graph:** $B$ is zero up to $r = R$. It jumps to its largest value at the surface and then falls as $\dfrac{1}{r}$.

**(iii) Magnetic field due to solid cylinder**

In a solid cylinder the current is spread **uniformly over the whole cross-section**.

Consider a long solid cylinder of radius $R$ carrying current $I$.

**Case I: Magnetic field inside the cylinder** ($r < R$)

Consider a point $P$ inside the cylinder at a distance $r$ from the centre of the cylinder.

Current enclosed within the Amperian loop of radius $r$:

$$\frac{I'}{\pi r^2} = \frac{I}{\pi R^2} \quad \Rightarrow \quad I' = \frac{I\,r^2}{R^2}$$

Net magnetic field at P:

$$\oint \vec{B}\cdot d\vec{l} = \oint B\,dl\cos\theta = B\oint dl$$

$$\oint \vec{B}\cdot d\vec{l} = B\cdot 2\pi r \qquad \text{---(1)}$$

Apply Ampère's circuital law:

$$\oint \vec{B}\cdot d\vec{l} = \mu_0 I' \qquad \text{---(2)}$$

Equating (1) and (2):

$$B\,2\pi r = \mu_0 I'$$

$$B\,2\pi r = \frac{\mu_0 I r^2}{R^2}$$

$$B = \frac{\mu_0 I r^2}{R^2\,2\pi r}$$

$$\boxed{B = \frac{\mu_0 I r}{2\pi R^2}}$$

- Inside the solid cylinder, $B \propto r$.

**Case II: Magnetic field on the surface of the cylinder** ($r = R$)

$$B = \frac{\mu_0 I R}{2\pi R^2}$$

$$\boxed{B = \frac{\mu_0 I}{2\pi R}}$$

**Case III: Magnetic field outside the cylinder** ($r > R$)

Now the loop encloses the whole current $I$.

$$\boxed{B = \frac{\mu_0 I}{2\pi r}}$$

- **Graph:** $B$ rises along a straight line from the axis, is largest at $r = R$ and then falls as $\dfrac{1}{r}$.

### 7.1 Solenoid

A **solenoid** is an insulated long wire closely wound in the form of a helix.

- Its length is very long as compared to its diameter.
- We use a solenoid to make a **strong and uniform magnetic field** inside it. Outside, the field is very weak.

### 7.2 Magnetic Field of a Solenoid

Let us consider a solenoid in which current $i$ is flowing in every turn. Let there be $n$ turns per unit length.

Let us consider a rectangular Ampèrian closed path $PQRS$ where $PQ = L$.

According to Ampère's circuital law:

$$\oint_{PQRS}\vec{B}\cdot d\vec{l} = \int_P^Q\vec{B}\cdot d\vec{l} + \int_Q^R\vec{B}\cdot d\vec{l} + \int_R^S\vec{B}\cdot d\vec{l} + \int_S^P\vec{B}\cdot d\vec{l}$$

$$\because \int_Q^R\vec{B}\cdot d\vec{l} = \int_S^P\vec{B}\cdot d\vec{l} = 0, \qquad \because \theta = 90^\circ$$

and

$$\int_R^S\vec{B}\cdot d\vec{l} = 0, \qquad \because B = 0$$

Therefore,

$$\int_{PQRS}\vec{B}\cdot d\vec{l} = \int_P^Q\vec{B}\cdot d\vec{l} = \int_P^Q B\,dl\cos 0^\circ = B\int_P^Q dl = BL \qquad \text{---(1)}$$

The number of turns on PQ $= nL$

Net current through the path $= nLi \qquad \text{---(2)}$

By Ampère's circuital law:

$$\oint_{PQRS}\vec{B}\cdot d\vec{l} = \mu_0\, i_{net}$$

$$BL = \mu_0 \times nLi$$

$$\boxed{B = \mu_0 n i}$$

**The magnetic field near any end of the solenoid:**

$$\boxed{B = \frac{1}{2}\mu_0 n i}$$

### 7.3 Magnetic Field of a Toroid

An endless solenoid in the form of a ring is called a **toroid**.

Let $r$ be the mean radius of the toroid, $n$ be the number of turns per unit length, and $i$ be the current.

Therefore, by Ampère's circuital law:

$$\oint\vec{B}\cdot d\vec{l} = \mu_0 \times \text{total current bounded by closed path}$$

The net current bounded in the closed path:

$$i_{net} = 2\pi r \times n \times i$$

$$\because \vec{B} \text{ and } d\vec{l} \text{ are in the same direction}, \quad \therefore \theta = 0$$

So,

$$\oint B\,dl\cos 0^\circ = \mu_0 \times 2\pi r \times n i$$

$$B\oint dl = \mu_0 \times 2\pi r \times n i$$

$$B \times 2\pi r = \mu_0 \times 2\pi r \times n i$$

$$\boxed{B = \mu_0 n i}$$

> **Note:** There will be no magnetic field outside the toroid and also in the empty space surrounded by the toroid.

### 8.1 Force on a Charged Particle in a Uniform Magnetic Field

Let a charge $q$ be thrown in a uniform magnetic field $B$ with a velocity $v$ at an angle $\theta$.

In the presence of a magnetic field, a charged particle experiences a force given by:

$$F \propto q$$

$$F \propto B$$

$$F \propto v\sin\theta \qquad \text{(magnetic Lorentz force)}$$

- The magnetic force is always **perpendicular to both** $\vec v$ and $\vec B$. So it changes the direction of motion but not the speed, and it does **no work**.

On combining:

$$F \propto qBv\sin\theta$$

$$F = k\,qBv\sin\theta, \qquad \because k = 1$$

$$\boxed{F = qBv\sin\theta}$$

In vector form:

$$\boxed{\vec F = q(\vec v\times\vec B)}$$

**Note (i):** If a charged particle is thrown parallel to the magnetic field, then $\theta = 0^\circ$ and

$$F = qBv\sin 0^\circ = 0$$

**Note (ii):** If a charged particle is thrown antiparallel to a uniform magnetic field, then $\theta = 180^\circ$ and

$$F = qBv\sin 180^\circ = 0$$

### 8.2 Fleming's Left Hand Rule

Keep the thumb, the forefinger and the middle finger of the **left hand** perpendicular to each other. If the **forefinger** points along the **magnetic field** and the **middle finger** along the **current**, then the **thumb** points along the **force**.

- For a positive charge the current is along its velocity. For an electron it is opposite to its velocity.

**Momentum of a charged particle** with kinetic energy $K$, accelerated through a voltage $V$:

$$\boxed{p = \sqrt{2mK} = \sqrt{2mqV}}$$

### 8.3 Motion of a Charged Particle in a Uniform Magnetic Field

Let a charged particle having charge $q$ be thrown in a uniform magnetic field $B$ with velocity $v$ at an angle $\theta$ with the magnetic field.

Resolve $v$ into two components: $v_1 = v\cos\theta$ **along** the field and $v_2 = v\sin\theta$ **perpendicular** to it.

**Radius of circular path**

In the presence of a magnetic field, a charged particle experiences a force given by:

$$F = qBv\sin\theta$$

$$F = qBv_2 \qquad \text{---(1)}, \qquad \because [v_2 = v\sin\theta]$$

This force is the centripetal force of the circular motion:

$$F = \frac{mv_2^2}{r} \qquad \text{---(2)}$$

From (1) and (2):

$$qBv_2 = \frac{mv_2^2}{r}$$

$$\boxed{r = \frac{mv_2}{qB} = \frac{mv\sin\theta}{qB}} \qquad \text{---(3)}$$

- So $r \propto v_2$: a faster particle moves in a larger circle.

**Time period**

Time taken to cover one complete circle is given by:

$$\text{Time} = \frac{\text{Distance}}{\text{Speed}} = \frac{2\pi r}{v_2}$$

Putting equation (3):

$$T = \frac{2\pi m v_2}{v_2\, qB}$$

$$\boxed{T = \frac{2\pi m}{qB}}$$

- The time period does **not depend on the speed or on the radius**, because $r \propto v_2$.
- From here, $T \propto \frac{1}{B}$, i.e., if the magnetic field increases, the time taken to complete one circle decreases.

**Frequency**

$$\nu = \frac{1}{T}$$

$$\boxed{\nu = \frac{qB}{2\pi m}}$$

**Angular frequency**

$$\omega = 2\pi\nu$$

$$\omega = \frac{2\pi qB}{2\pi m}$$

$$\boxed{\omega = \frac{qB}{m}}$$

**From the above discussion:**

- The component $v\sin\theta$ provides the circular motion, whereas $v\cos\theta$ provides linear (straight line) motion.
- Due to this combined effect, the motion of the charged particle becomes **helical**.
- The distance moved along the field in one turn is the **pitch**:

$$\boxed{\text{pitch} = v_1T = \frac{2\pi mv\cos\theta}{qB}}$$

### 8.4 Lorentz Force

When a charge is moving in a uniform electric and magnetic field, then both electric and magnetic forces act on it. The resultant of these forces is called the **Lorentz force**. So,

$$\vec{F} = \vec{F}_e + \vec{F}_m \qquad \text{---(1)}$$

$$\vec{F}_e = q\vec{E} \qquad \text{---(2)}$$

$$\vec{F}_m = q(\vec{v}\times\vec{B}) \qquad \text{---(3)}$$

Putting equations (2) and (3) in equation (1):

$$\vec{F} = q\vec{E} + q(\vec{v}\times\vec{B})$$

This is called the **Lorentz force**:

$$\boxed{\vec{F} = q\left[\vec{E} + (\vec{v}\times\vec{B})\right]}$$

- The size of the magnetic part is $qvB\sin\theta$.

**Special case 1:** The charged particle is thrown perpendicular to the magnetic field, i.e., $\theta = 90^\circ$. The magnetic force has its largest size:

$$F_m = qvB\sin 90^\circ = qvB$$

> **Note:** The Lorentz force can be **zero** when $\vec E$, $\vec B$ and $\vec v$ are perpendicular to each other and the electric and the magnetic force are **opposite and equal**:
>
> $$qE = qvB$$
>
> $$\boxed{v = \frac{E}{B}}$$

**Special case 2:** If a charged particle is thrown parallel or antiparallel to the magnetic field, i.e., $\theta = 0^\circ$ or $180^\circ$, then $\sin\theta = 0$ and only the electric force is left:

$$\vec{F} = q\vec{E}$$

### 8.5 Velocity Filter

A **velocity filter** is an arrangement of crossed electric and magnetic fields in a region that allows us to choose charged particles with a specific velocity from a beam, regardless of their mass and charge.

**Principle:** It is based on the Lorentz force.

The charged particles move along the $x$-axis, the electric field is along the $y$-axis and the magnetic field is along the $z$-axis. The directions are chosen so that the electric and the magnetic force are opposite.

The electric field, the magnetic field and the velocity are all perpendicular to each other. The net force on the charged particle is zero for the velocity:

$$\boxed{v = \frac{E}{B}}$$

Particles with this velocity go **straight** through. All the others are deflected to one side or the other. Thus, we get charged particles of the required velocity.

### 9.1 Force on a Current Carrying Conductor in a Uniform Magnetic Field

When a current carrying conductor is placed in a uniform magnetic field, then due to the motion of free electrons inside the conductor, a magnetic force acts on it.

- Length of current carrying conductor $= L$
- Area of cross-section $= A$
- Number of free electrons per unit volume $= n$
- Drift velocity of free electrons $= v_d$

Force on one free electron:

$$F' = e\,v_d\,B\sin\theta$$

Total number of free electrons in the current carrying conductor:

$$N = nAL$$

Net force on the current carrying conductor:

$$F = N \times F'$$

$$F = nAL\,e\,v_d\,B\sin\theta$$

$$F = (n e A v_d)\,BL\sin\theta, \qquad \because i = n e A v_d$$

$$\boxed{F = iBL\sin\theta}$$

In vector form:

$$\boxed{\vec F = i(\vec L\times\vec B)}$$

**Special cases:**

1. **If $\theta = 0^\circ$:** $F = 0$. This means if a current carrying conductor is placed parallel to the direction of the magnetic field, it experiences no force.
2. **If $\theta = 90^\circ$:** $F_{max} = iBL$. This means a current carrying conductor placed perpendicular to the direction of the magnetic field experiences maximum force.

### 9.2 Two Parallel Conductors in Each Other's Field

Let two parallel conductors carrying currents $I_1$ and $I_2$ be placed at distance $r$ apart.

Each conductor lies in the **magnetic field of its neighbour**. This field is perpendicular to the conductor, so a force acts on both of them.

### 9.3 Force between Two Parallel Current Carrying Conductors

If two parallel current carrying conductors are placed a short distance apart, then one conductor applies a magnetic force on the other. If the currents are in the same direction, there will be an **attractive force**, and if they carry current in opposite directions, there will be a **repulsion**.

Let P, Q and R, S be two infinitely long current carrying conductors, $i_1$ and $i_2$ are the currents flowing through them, and these are placed at a distance $r$.

The magnetic field on conductor RS due to current carrying conductor PQ:

$$B_1 = \frac{\mu_0 i_1}{2\pi r}$$

The magnetic force on a length $L$ of the conductor RS:

$$F = i_2 B_1 L\sin 90^\circ$$

$$F = i_2 B_1 L$$

$$F = i_2 \times \frac{\mu_0}{2\pi}\times\frac{i_1}{r}\times L$$

$$\boxed{\frac{F}{L} = \frac{\mu_0}{2\pi}\,\frac{i_1 i_2}{r}}$$

- The conductor PQ feels an equal and opposite force.

### 9.4 Definition of Ampère

If $i_1 = i_2 = 1\ \text{A}$ and $r = 1\ \text{m}$:

$$\frac{F}{L} = \frac{\mu_0}{2\pi} = 2\times 10^{-7}\ \text{N/m}$$

**1 ampere** is the steady current which, when kept in each of two very long, straight, parallel and thin conductors placed **1 metre apart in vacuum**, makes them exert a force of $2\times 10^{-7}$ newton **per metre of length** on each other.

### 10.1 Torque on a Current Loop: Magnetic Dipole

When a rectangular current carrying loop is placed in a uniform magnetic field $B$, it experiences a torque.

Let a current carrying loop $ABCD$ be placed such that the magnetic field is in the plane of the loop.

The arms AD and BC are parallel to the field, so the field exerts no force on them:

$$F = iBl\sin 0^\circ$$

$$F = 0$$

The magnetic forces on arms AB and CD are $F_1$ and $F_2$:

$$F_1 = F_2 = ibB\sin 90^\circ = ibB$$

Therefore, the net force on the loop is zero. There is a torque on the loop due to the forces $F_1$ and $F_2$.

Let $BC = a$ and $AB = b$.

The resultant torque on the loop:

$$\tau = \tau_1 + \tau_2$$

$$\tau = F_1\times\frac{a}{2} + F_2\times\frac{a}{2}$$

$$\tau = ibB\frac{a}{2} + ibB\frac{a}{2}$$

$$\tau = i(ab)B$$

$$\boxed{\tau = iAB}$$

Here $A = ab$ is the area of the loop.

If the magnetic moment $\vec m$, which is **normal to the loop**, makes an angle $\theta$ with the field, the lever arm of each force becomes smaller:

$$\text{lever arm} = \frac{a}{2}\sin\theta$$

$$\tau = \tau_1 + \tau_2$$

$$\tau = F_1\times\frac{a}{2}\sin\theta + F_2\times\frac{a}{2}\sin\theta$$

$$\tau = ibBa\sin\theta$$

$$\tau = i(ab)B\sin\theta$$

$$\boxed{\tau = iAB\sin\theta}$$

Because $m = iA$, where $m$ is the magnetic dipole moment:

$$\boxed{\tau = mB\sin\theta} \qquad \text{or} \qquad \boxed{\vec\tau = \vec m\times\vec B}$$

- If there are $N$ turns in the rectangular coil, then the magnetic moment will be:

$$\boxed{m = NiA}$$

- The S.I. unit of magnetic moment is **A m²**.
- An electron moving round the nucleus with angular momentum $L$ is a tiny current loop too. Its magnetic moment is $\vec\mu = -\dfrac{e}{2m_e}\vec L$.

**Special cases:**

1. **If the plane of the coil is perpendicular to the magnetic field**, i.e., $\theta = 0^\circ$:

$$\tau = NBIA\sin 0^\circ$$

$$\tau = NBIA \times 0$$

$$\tau_{min} = 0$$

2. **If the plane of the coil is parallel to the magnetic field**, i.e., $\theta = 90^\circ$:

$$\tau_{max} = NIAB\sin 90^\circ = NIAB$$

### 10.2 Radial Magnetic Field

A field is called **radial** when its lines point along the radii of a cylinder. Then the **plane of the coil is parallel to the field in every position**, so the angle between $\vec m$ and $\vec B$ is always $\theta = 90^\circ$.

- The torque keeps its largest value $NIAB$ at every deflection, so the scale is **uniform**.

- It is made with **concave cylindrical pole pieces** of a horse-shoe magnet and a **soft iron core** inside the coil.

### 10.3 Moving Coil Galvanometer

An instrument which **detects and measures small currents** is called a **moving coil galvanometer**. It can be changed into an ammeter or a voltmeter.

**Construction**

The galvanometer consists of a coil with many turns, free to rotate about a fixed axis in a uniform radial magnetic field. There is a cylindrical soft iron core which makes the field radial and also increases the strength of the magnetic field.

**Principle**

When a current flows through the coil, it experiences a torque:

$$\tau = NIAB\sin\theta, \qquad \theta = 90^\circ$$

$$\because \tau = NIAB \qquad \text{---(1)}$$

The magnetic torque tends to rotate the coil, then the spring provides a counter torque which is directly proportional to the deflection angle $\phi$. This deflection $\phi$ is indicated on the scale by a pointer attached to the spring.

$$\tau \propto \phi$$

$$\tau = K\phi \qquad \text{---(2)}$$

where $K$ is a constant, which is the **torsional constant** of the spring.

- The restoring torque per unit twist is called the **torsional constant**.

At equilibrium, from equations (1) and (2):

$$NIAB = K\phi$$

$$\boxed{\frac{\phi}{i} = \frac{NAB}{K}} \qquad \text{→ current sensitivity } \left(\frac{\phi}{i}\right)$$

- If we increase the number of turns, then the current sensitivity increases.

$$\because i = \frac{V}{R}$$

$$\frac{\phi}{V/R} = \frac{NAB}{K}$$

$$\boxed{\frac{\phi}{V} = \left(\frac{NAB}{K}\right)\frac{1}{R}}$$

- $\dfrac{\phi}{V}$ is called the **voltage sensitivity**.
- If we double the number of turns, the resistance $R$ of the coil doubles too. So the voltage sensitivity **does not change**.

### 10.4 Shunt

A **shunt** is a **small resistance connected in parallel** with a galvanometer. Most of the current passes through it, so the galvanometer is protected.

As G and S are in parallel, the potential across G = the potential across S:

$$\boxed{I_g G = (I - I_g)\,S}$$

### 10.5 Conversion of Galvanometer into Ammeter

An ammeter is joined **in series**, so its resistance must be **very small**. Otherwise it would change the current that it measures. We connect a small shunt $S$ in parallel with the galvanometer. Here $i$ is the largest current to be measured and $i_g$ is the full-scale current of the galvanometer.

$$i_g G - (i - i_g)S = 0$$

$$i_g G = (i - i_g)S$$

$$S = \frac{i_g G}{i - i_g}$$

$$\boxed{S = \left(\frac{i_g}{i - i_g}\right)G}$$

- Resistance of the ammeter $= \dfrac{GS}{G+S}$. It is smaller than $S$.

### 10.6 Conversion of Galvanometer into Voltmeter

A voltmeter is joined **in parallel**, so its resistance must be **very large**. Then it takes almost no current from the circuit. We connect a large resistance $R$ in series with the galvanometer.

$$V = i_gG + i_gR$$

$$i_gR = V - i_gG$$

$$\boxed{R = \frac{V}{i_g} - G}$$

- Resistance of the voltmeter $= G + R$.
`;
