/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Magnetic Flux

- The total number of magnetic field lines crossing through any surface normally, when it is placed in a magnetic field, is known as the **magnetic flux** of that surface.

$$\phi = \vec{B}\cdot\vec{A} = BA\cos\theta$$

- Where $\theta$ is the angle between the **area vector** and the magnetic field.

- It is a **scalar quantity**.
- **SI unit:** weber (Wb) or T m².
- **CGS unit:** maxwell (Mx).

$$1\ \text{Wb} = 10^8\ \text{maxwell}$$

**Dimension of magnetic flux**

$$[\phi] = [B]\,[A] = [ML^0T^{-2}A^{-1}]\,[L^2]$$

$$[\phi] = [ML^2T^{-2}A^{-1}]$$

### 1.2 Electromagnetic Induction

- The phenomenon of producing an **induced e.m.f.** in a conductor or conducting coil due to changing magnetic flux is called **electromagnetic induction**.

### 2.1 Statement

- Whenever the **magnetic flux** linked with a closed conductor **changes**, an e.m.f. is induced in it. This induced e.m.f. lasts as long as the change in magnetic flux continues in the coil.

### 2.2 From Experiment

- When the magnet is moved towards the coil, the magnetic flux through the coil changes. Due to this change in flux, an electromotive force (emf) is induced in the coil, causing the **galvanometer** to show a deflection.
- When the magnet is moved away from the coil, the magnetic flux through the coil changes again. Due to this change in magnetic flux, an emf is induced in the coil, and the galvanometer shows a deflection in the **opposite direction**.
- If the magnet does not move, the magnetic flux through the coil remains constant. As a result, **no emf** is induced, and the galvanometer shows no deflection.

### 3.1 Statement

- The magnitude of the induced e.m.f. in a closed conductor or a coil is directly proportional to the **rate of change of magnetic flux** linked with the coil.

$$\varepsilon \propto \frac{d\phi}{dt}$$

$$\varepsilon = k\,\frac{d\phi}{dt}, \qquad k \text{ is the constant of proportionality.}$$

In SI units $k = 1$. The negative sign shows the direction of the emf (Lenz's law):

$$\boxed{\varepsilon = -\frac{d\phi}{dt}}$$

- When the magnet is moved **faster**, the flux changes faster and hence **more emf** will be induced.
- When the magnet is moved **slower**, the flux changes slowly and hence **less emf** will be induced.

> **Note:** Faraday's laws are in accordance with conservation of energy.

### 3.2 For N Number of Turns

$$\boxed{\varepsilon = -N\frac{d\phi}{dt}}$$

- Here $\phi$ is the flux through one turn. Each turn adds the same emf.
- The **negative sign** shows that the induced emf will always **oppose the change in flux**.

### 4.1 By Changing Magnetic Field

- If we change the **magnetic field**, the flux will change, and due to the change in magnetic flux, emf will be induced.

### 4.2 By Changing Area

- If we change the **area**, the magnetic flux will change, and due to the change in magnetic flux, emf will be induced.

### 4.3 Derivation: Motional EMF

- When a conductor is moved in a magnetic field, then due to the change in magnetic flux, emf is induced across its ends. This emf is called **motional emf**.

Let PQRT be a rectangular metallic frame. The uniform magnetic field $B$ is perpendicular to the frame. Let XY be a wire of length $l$ which can slide over it, at a distance $x$ from the side QR. Let $v$ be the constant velocity given to the wire, and let $dx$ be its small displacement (from XY to X′Y′) in the time $dt$.

Flux linked with area QXYR:

$$\phi_1 = BA\cos\theta, \qquad \theta = 0^\circ$$

$$\phi_1 = BA$$

$$\boxed{\phi_1 = Bxl} \qquad \text{---(1)}$$

Flux linked with area QX′Y′R:

$$\phi_2 = BA\cos\theta, \qquad \theta = 0^\circ$$

$$\phi_2 = BA$$

$$\phi_2 = B(x+dx)l$$

Change in flux:

$$d\phi = \phi_2 - \phi_1$$

$$d\phi = B(x+dx)l - Bxl$$

$$d\phi = Bxl + B\,dx\,l - Bxl$$

$$d\phi = B\,dx\,l$$

Dividing both sides by $dt$:

$$\frac{d\phi}{dt} = \frac{B\,l\,dx}{dt}$$

Since $\dfrac{dx}{dt} = v$, the magnitude of the emf is

$$\boxed{|\varepsilon| = Blv}$$

### 4.4 By Changing Orientation

- If we change the **orientation** of the coil, the flux will change, and due to the change in flux, emf will be induced.

### 5.1 Statement of Lenz's Law

- The direction of the induced e.m.f. is always such that it **opposes the change in magnetic flux** that produces it.

$$\varepsilon = -\frac{d\phi}{dt} \qquad \text{or} \qquad \varepsilon = -N\frac{d\phi}{dt}$$

### 5.2 Direction of Induced Current

- Look at the coil from the side of the magnet.
- When the N-pole of the magnet moves **towards** the coil, the near face of the coil becomes a **north** pole and repels the magnet.
- When the N-pole of the magnet moves **away** from the coil, the near face of the coil becomes a **south** pole and attracts the magnet.
- If the induced pole is north, then the direction of current is **anticlockwise**.
- If the induced pole is south, then the direction of current is **clockwise**.

### 5.3 Lenz's Law and Energy Conservation

- Lenz's law is in accordance with the law of conservation of energy.
- Let a magnet stand on the right side of a coil, with its N-pole facing the coil. When the N-pole of the magnet is moved towards the coil, the right face of the coil acquires north polarity. Thus, work has to be done against the force of **repulsion** in bringing the magnet closer to the coil.
- When the N-pole of the magnet is moved away, a south pole develops on the right face of the coil. Therefore, work has to be done against the force of **attraction** in taking the magnet away from the coil.
- This **mechanical work** in moving the magnet with respect to the coil changes into **electrical energy**, producing induced current. Hence, energy transformation takes place.
- Hence, we can say that **Lenz's law is a consequence of conservation of energy**.

### 6.1 Self Induction

- **Self induction** is the phenomenon in which a changing current in a coil induces an electromotive force (EMF) within the same coil. This EMF opposes the change in current, so it is also called **back emf**.
- The tendency of a coil to resist changes in its own current is called **self-inductance**.
- The induced EMF is proportional to the rate of change of current.

### 6.2 Experiment

Let a coil be connected with a cell or a battery with a tapping key.

- As the key is switched on, current starts flowing through the coil from P₁ to P₂. As current never reaches its maximum value instantaneously, i.e., it takes a certain finite time, the flux linked with the coil changes during this time and hence a current gets induced in the coil.
- According to Lenz's law, the direction of induced current opposes the **increase** in current flowing in the coil. So the direction of induced current is from **P₂ to P₁**.
- As the key is switched off, current starts reducing in the circuit. It can never reach its minimum value instantaneously, i.e., it takes a certain finite time. During this time the flux linked with the coil changes, and hence current gets induced in the circuit. This induced current will oppose the **decay** of current in the circuit. So its direction is from **P₁ to P₂**, the same as the main current.

### 6.3 Coefficient of Self Induction or Self Inductance

We know that the total flux linked with a coil is always directly proportional to the current flowing through the coil.

$$\phi \propto I$$

$$\phi = LI$$

where $L$ is the constant of proportionality called **self inductance**. It depends on the size, the shape and the number of turns of the coil and on the material of its core.

Also,

$$\varepsilon = -\frac{d\phi}{dt}$$

$$\varepsilon = -\frac{d[LI]}{dt}$$

$$\varepsilon = -L\frac{dI}{dt}$$

$$\frac{dt\times\varepsilon}{dI} = -L$$

or

$$\boxed{L = \frac{-\varepsilon}{dI/dt}}$$

- **SI unit:** henry (H) = weber/ampere = volt second/ampere.

So, **self inductance is defined as the magnitude of the emf induced in the coil if the rate of change of current in the coil is unity.**

### 6.4 Define 1 Henry

$$1\ \text{H} = \frac{1\ \text{V}}{1\ \text{A/s}}$$

Self inductance is said to be **1 henry** if an emf of 1 volt is induced in the coil, provided the rate of change of current in the coil is 1 ampere per second.

### 6.5 Dimension of L

$$L = \frac{\varepsilon}{dI/dt} = \frac{[ML^2T^{-3}A^{-1}]}{[AT^{-1}]}$$

$$\boxed{L = [ML^2T^{-2}A^{-2}]}$$

### 7.1 Inductance of a Long Solenoid

Let a solenoid of $N$ number of turns, length $l$ and area of cross-section $A$ be considered, and let $I$ be the current flowing through the solenoid. Let $B$ be the magnetic field inside the solenoid.

$$\phi \propto I$$

$$\phi = LI \qquad \text{---(1)}$$

Also,

$$\phi = NBA \qquad \text{---(2)}$$

Magnetic field inside a long solenoid:

$$B = \mu_0 n I$$

$$B = \mu_0\frac{N}{l}I \qquad \text{---(3)}, \qquad \{\because n = \tfrac{N}{l}\}$$

Put equation (3) in equation (2):

$$LI = N\,\mu_0\frac{N}{l}\,IA$$

The current cancels, so **L is independent of the current**:

$$\boxed{L = \frac{\mu_0 N^2 A}{l}}$$

For a medium of permeability $\mu_m$ instead of air:

$$L = \frac{\mu_m N^2 A}{l}$$

Also, $\mu_r = \dfrac{\mu_m}{\mu_0}$, so:

$$\boxed{L = \frac{\mu_0\mu_r N^2 A}{l}}$$

### 8.1 Mutual Induction

- **Mutual induction** is the property of two coils by virtue of which a **changing current** in one coil (the **primary**) changes the flux through the other coil (the **secondary**), and so an emf is induced in the secondary coil.

### 8.2 Experiment

Let $P_1P_2$ be the primary coil and $S_1S_2$ be the secondary coil. Let $S_1S_2$ be connected with a galvanometer, whereas $P_1P_2$ is connected with a cell along with a key.

- When the key is pressed, the current in the primary coil **grows**. The flux linked with the secondary coil changes, and hence a current gets induced in the secondary coil.
- When the current is **steady**, the flux is constant and the galvanometer shows no deflection.
- When the key is released, the current **falls** and the galvanometer deflects in the opposite direction.

### 8.3 Coefficient of Mutual Induction

The flux linked with the secondary coil is directly proportional to the current flowing through the primary coil.

$$\phi_2 \propto I_1$$

$$\phi_2 = MI_1$$

where $M$ is the constant of proportionality called **mutual inductance** or the coefficient of mutual induction.

$$\varepsilon_2 = -\frac{d\phi_2}{dt}$$

$$\varepsilon_2 = -\frac{d(MI_1)}{dt}$$

$$\varepsilon_2 = -M\frac{dI_1}{dt}$$

$$\frac{-\varepsilon_2}{dI_1/dt} = M$$

$$\boxed{M = \frac{-\varepsilon_2}{dI_1/dt}}$$

- **SI unit:** henry (H).

So, **mutual inductance is defined as the magnitude of the emf induced in the secondary coil provided the rate of change of current in the primary coil is unity.**

### 8.4 Define 1 Henry (Mutual Inductance)

$$1\ \text{H} = \frac{1\ \text{V}}{1\ \text{A/s}}$$

Hence, mutual inductance is said to be **1 henry** if an emf of 1 V is induced in the secondary coil, provided the rate of change of current in the primary coil is 1 A/s.

### 9.1 Mutual Inductance of Two Solenoids

Let two long **coaxial** coils each have length $l$. Let P₁P₂ be the primary (inner) coil and S₁S₂ be the secondary (outer) coil. Let $N_1$ and $N_2$ be the number of turns of the primary and secondary coil respectively.

Let the primary coil have area of cross-section $A$. Its field exists only inside it, so the same area $A$ counts for the flux through the secondary coil.

We know that the flux linked with the secondary coil is directly proportional to the current flowing in the primary coil.

As we know that,

$$\phi_2 = MI_1 \qquad \text{---(1)}$$

$$\phi_2 = N_2 B_1 A \qquad \text{---(2)}$$

Magnetic field inside the primary solenoid:

$$B_1 = \mu_0 n_1 I_1$$

$$B_1 = \frac{\mu_0 N_1 I_1}{l} \qquad \text{---(3)}$$

Put (3) in (2):

$$\phi_2 = \frac{N_2\mu_0 N_1 I_1 A}{l} \qquad \text{---(4)}$$

From (1) and (4):

$$MI_1 = \frac{N_2\mu_0 N_1 I_1 A}{l}$$

$$\boxed{M = \frac{\mu_0 N_1 N_2 A}{l}}$$

### 10.1 EMF across a Rotating Rod

Let a rod of length $l$ rotate about one of its ends with angular velocity $\omega$. The uniform magnetic field $B$ is perpendicular to the plane in which it rotates. The fixed end does not move and the speed grows evenly to $v$ at the other end, so we use the **average velocity**.

$$\varepsilon = Bl\,V_{avg}$$

$$V_{avg} = \frac{u+v}{2} = \frac{0+v}{2} = \frac{v}{2}$$

$$\boxed{\varepsilon = \frac{Blv}{2}}$$

Also, $v = l\omega$ [relation between linear velocity and angular velocity]:

$$\varepsilon = \frac{Bl(l\omega)}{2} = \frac{Bl^2\omega}{2}$$

$$\boxed{\varepsilon = \frac{Bl^2\omega}{2}}$$

$$\omega = \frac{2\pi}{T} \quad \text{or} \quad 2\pi\nu$$

### 10.2 EMF Induced by Changing Orientation: Derivation

Let a rectangular metallic frame having $N$ number of turns and area $A$ be rotated with angular velocity $\omega$ in a uniform magnetic field $B$. Let the normal drawn on the plane of the coil make an angle $\theta$ with $B$ at the time $t$, starting from $\theta = 0^\circ$ at $t = 0$.

$$\phi = NBA\cos\theta \qquad \text{---(1)}$$

$$\omega = \frac{\theta}{t}$$

$$\theta = \omega t \qquad \text{---(2)}$$

Put (2) in (1):

$$\phi = NBA\cos\omega t$$

Differentiating on both sides with respect to $t$:

$$\frac{d\phi}{dt} = NBA\,\frac{d(\cos\omega t)}{dt}$$

$$\frac{d\phi}{dt} = NBA(-\sin\omega t)\,\omega$$

$$\frac{d\phi}{dt} = -NBA\omega\sin\omega t \qquad \text{---(3)}$$

Now, according to Faraday's law and Lenz's law:

$$\varepsilon = -\frac{d\phi}{dt} \qquad \text{or} \qquad -\varepsilon = \frac{d\phi}{dt} \qquad \text{---(4)}$$

From (3) and (4):

$$-\varepsilon = -NBA\omega\sin\omega t$$

$$\varepsilon = NBA\omega\sin\omega t \qquad \text{---(5)}$$

Now, $\varepsilon = \varepsilon_0$ (**maximum**) if $\sin\omega t = 1$, that is when the plane of the coil is parallel to $B$.

$$\varepsilon_0 = NBA\omega \qquad \text{---(6)}$$

Put (6) in (5):

$$\varepsilon = NBA\omega\sin\omega t$$

$$\boxed{\varepsilon = \varepsilon_0\sin\omega t}$$

This emf changes its direction after every half turn. It is an **alternating emf**, and this is the principle of the **AC generator**.
`;
