/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Meaning of Displacement Current

> **Definition:** Displacement current is the current which is produced in a region in which the **electric field**, and hence the **electric flux**, **changes with time**.

Between the plates of a capacitor there is no wire and no charge flows across the gap. Still a magnetic field is found there while the capacitor is being charged. The displacement current explains it.

### 1.2 Ampere Circuital Law and Maxwell's Correction

According to Ampere circuital law:

$$\oint \vec{B} \cdot \vec{dl} = \mu_0 I$$

But according to Maxwell, there is another current wherever the electric flux changes. It is called **displacement current ($I_D$)**.

$$\oint \vec{B} \cdot \vec{dl} = \mu_0 (I + I_D)$$

This rule is called the **Ampere-Maxwell law**, where:

- $I_D$ → Displacement current
- $I$ → Conduction current (flow of charges in a wire)

### 1.3 Derivation of Displacement Current

Let $q$ be the charge on the plates of a capacitor. By Gauss's law, the electric flux between the plates is

$$\phi = \frac{q}{\varepsilon_0}$$

Differentiating both sides with respect to time:

$$\frac{d\phi}{dt} = \frac{d(q/\varepsilon_0)}{dt}$$

$$\frac{d\phi}{dt} = \frac{1}{\varepsilon_0}\frac{dq}{dt}$$

The rate at which the charge on the plates changes is the current:

$$\because \frac{dq}{dt} = I_D$$

$$\frac{d\phi}{dt} = \frac{1}{\varepsilon_0} I_D$$

$$\varepsilon_0 \frac{d\phi}{dt} = I_D$$

$$\therefore \boxed{I_D = \varepsilon_0 \frac{d\phi}{dt}}$$

In the wires there is only conduction current. Between the plates there is only displacement current. Both have the **same value**.

### 1.4 Ampere-Maxwell Law in Final Form

Now, the Ampere-Maxwell law can be written as:

$$\boxed{\oint \vec{B} \cdot \vec{dl} = \mu_0\left(I + \varepsilon_0 \frac{d\phi}{dt}\right)}$$

where $\mu_0$ = permeability of free space $= 4\pi \times 10^{-7}$ T m/A

### 2.1 Gauss's Law in Electrostatics

$$\boxed{\oint_S \vec{E} \cdot \vec{dS} = \frac{q}{\varepsilon_0}}$$

This equation is **Gauss's law in electrostatics**. Electric charges are the sources of electric field lines.

### 2.2 Gauss's Law in Magnetostatics

$$\boxed{\oint_S \vec{B} \cdot \vec{dS} = 0}$$

This equation is **Gauss's law in magnetostatics**. A single magnetic pole does not exist, so magnetic field lines are closed.

### 2.3 Faraday's Law of Electromagnetic Induction

$$\boxed{\oint \vec{E} \cdot \vec{dl} = -\frac{d}{dt}\int_S \vec{B} \cdot \vec{dS}}$$

This equation is **Faraday's law of electromagnetic induction**. A changing magnetic field produces an electric field.

### 2.4 Ampere-Maxwell Law

$$\boxed{\oint \vec{B} \cdot \vec{dl} = \mu_0\left(I + \varepsilon_0 \frac{d\phi_E}{dt}\right)}$$

This equation is the **Ampere-Maxwell law**. A current and also a changing electric field produce a magnetic field.

### 3.1 Meaning of Electromagnetic Waves

> **Definition:** Electromagnetic waves are those waves in which electric and magnetic field vectors change **sinusoidally** and are **perpendicular to each other** as well as at right angles to the **direction of propagation** of the wave.

A changing electric field produces a magnetic field, and a changing magnetic field produces an electric field. In this way the two fields keep each other going while the wave travels.

### 3.2 Graphical Representation

- The **electric field $\vec{E}$** oscillates along the **x-axis**.
- The **magnetic field $\vec{B}$** oscillates along the **y-axis**.
- The wave travels along the **z-axis**.
- The distance after which the wave repeats itself is one **wavelength** ($\lambda$).

### 3.3 Equation of Electromagnetic Waves

$$\boxed{E = E_x = E_0 \sin(kz - \omega t)}$$

$$\boxed{B = B_y = B_0 \sin(kz - \omega t)}$$

Here:

- $k = \dfrac{2\pi}{\lambda}$ is called the **wave number**.
- $\lambda$ = wavelength
- $\omega = 2\pi\nu$ is the angular frequency.
- $\nu$ = frequency in hertz.

The speed of the wave is

$$c = \frac{\omega}{k} = \nu\lambda$$

### 4.1 Speed in Vacuum or Free Space

The speed of electromagnetic waves in vacuum or free space is given by:

$$\boxed{c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}}$$

Its value is $3 \times 10^{8}$ m/s, the **speed of light**. It is the same for all wavelengths.

### 4.2 Speed in a Medium

The speed of electromagnetic waves in a medium is given by:

$$\boxed{v = \frac{c}{\sqrt{\mu_r \varepsilon_r}}}$$

Here $\mu_r$ is the relative permeability and $\varepsilon_r$ is the relative permittivity of the medium.

### 4.3 Values of Constants

In these formulas,

- $\mu_0 = 4\pi \times 10^{-7}\ \dfrac{\text{Wb}}{\text{A m}}$
- $\varepsilon_0 = 8.85 \times 10^{-12}\ \dfrac{\text{C}^2}{\text{N m}^2}$

### 5.1 Production and Propagation

1. They are produced by an **accelerated** or **oscillating charge**. A charge at rest or in uniform motion does not produce them.
2. They do **not require any material medium** for their propagation.
3. They travel in free space with the speed of light, i.e. $3 \times 10^{8}$ m/s.

### 5.2 Relation between Electric and Magnetic Fields

4. The amplitudes of electric field and magnetic field are related to each other by the formula:

$$c = \frac{E_0}{B_0}$$

5. The cross-product $\vec{E} \times \vec{B}$ gives the **direction of propagation** of the wave.
6. The directions of variation of electric field and magnetic field are always **perpendicular** to each other.

### 5.3 Speed in Medium, Phase and Radiation Pressure

7. The speed of electromagnetic wave in a medium is **less** than the speed of light in vacuum.
8. Both fields are in the **same phase**: they are largest together and zero together.
9. Electromagnetic waves carry momentum and exert **radiation pressure** on a surface. The force is the momentum given to the surface in each second, $F = \dfrac{\Delta p}{\Delta t}$.

### 6.1 Speed

In a medium, the speed of an EM wave is given by:

$$\boxed{v = \frac{1}{\sqrt{\mu\varepsilon}}}$$

$\mu$ and $\varepsilon$ are the permeability and the permittivity of the medium respectively.

### 6.2 Energy Density

> **Definition:** Energy density refers to the **energy stored per unit volume** in the wave.

The energy density of the electric field is given by:

$$u_E = \frac{1}{2}\varepsilon_0 E^2$$

Similarly, the energy density of the magnetic field is given by:

$$u_m = \frac{B^2}{2\mu_0}$$

The total energy density is given by:

$$u = \frac{1}{2}\varepsilon_0 E^2 + \frac{B^2}{2\mu_0}$$

In an electromagnetic wave both parts are **equal**.

### 6.3 Average Energy Density

The average energy density is given by:

$$u_{av} = \frac{1}{4}\varepsilon_0 E_0^2 + \frac{1}{4\mu_0}B_0^2 = \frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}$$

- $E_0$ = peak value of electric field.
- $B_0$ = peak value of magnetic field.

The unit of energy density is J/m³.

### 6.4 Intensity

> **Definition:** The quantity of **energy** crossing per **unit area** per **unit time** through a surface, in a direction perpendicular to the surface, is called **intensity**. Its unit is W/m².

$$I = u_{av} \times c = \frac{1}{2}\varepsilon_0 c E_0^2$$

Also,

$$I = \frac{\text{Energy}}{\text{Area} \times \text{Time}}, \qquad \text{Power } (P) = \frac{\text{Energy}}{\text{Time}}$$

A small source of power $P$ sends its energy equally in all directions. At the distance $r$ the energy passes through a sphere of area $4\pi r^2$:

$$\boxed{I = \frac{P}{4\pi r^2}}$$

### 7.1 Momentum on a Completely Absorbing Surface

When an EM wave of total energy $U$ falls on a **completely absorbing** surface, the momentum given to the surface is:

$$\boxed{p = \frac{\text{Energy}}{\text{speed}} = \frac{U}{c}}$$

### 7.2 Momentum on a Totally Reflecting Surface

When it falls on a **totally reflecting** surface, the wave goes back with the opposite momentum. So the momentum given to the surface is twice as large:

$$\boxed{p = \frac{2U}{c}}$$

### 7.3 Magnetic and Electric Field

Let $E_0$ indicate the maximum value of electric field and $B_0$ indicate the maximum magnetic field. Then,

$$\boxed{c = \frac{E_0}{B_0}}$$

where $c$ is the speed of EM waves in vacuum. As $c$ is very large, $B_0$ in tesla is a very small number.

### 8.1 Meaning of Electromagnetic Spectrum

> **Definition:** The whole range of the electromagnetic waves arranged in the **order of their wavelength or frequency** is known as the **electromagnetic spectrum**.

### 8.2 Waves in the Spectrum

In the order of **decreasing wavelength** and increasing frequency it consists of the following waves:

- Radio waves
- Microwaves
- Infrared rays
- Visible light
- Ultraviolet rays
- X-rays
- γ-rays (Gamma rays)

### 8.3 Wavelength and Frequency Table

| Wave type | Wavelength in m | Frequency in Hz |
|---|---|---|
| Radio wave | $0.3$ to $6 \times 10^{2}$ | $10^{9}$ to $5 \times 10^{5}$ |
| Microwave | $10^{-3}$ to $0.3$ | $3 \times 10^{11}$ to $1 \times 10^{9}$ |
| Infrared wave | $8 \times 10^{-7}$ to $1 \times 10^{-3}$ | $4 \times 10^{14}$ to $3 \times 10^{11}$ |
| Visible light | $4 \times 10^{-7}$ to $8 \times 10^{-7}$ | $8 \times 10^{14}$ to $4 \times 10^{14}$ |
| Ultraviolet | $6 \times 10^{-9}$ to $4 \times 10^{-7}$ | $5 \times 10^{16}$ to $8 \times 10^{14}$ |
| X-rays | $1 \times 10^{-13}$ to $3 \times 10^{-8}$ | $3 \times 10^{21}$ to $1 \times 10^{16}$ |
| Gamma rays | $0.6 \times 10^{-14}$ to $1 \times 10^{-10}$ | $5 \times 10^{22}$ to $3 \times 10^{18}$ |

> **Note:** There is **no sharp boundary** between one kind of wave and the next. The ranges overlap.

### 9.1 Radio Waves

- Used in Amplitude Modulation (AM).
- Used in Frequency Modulation (FM).
- Used in cell phones.
- Used in television broadcasting.

### 9.2 Microwaves

- Used for **cooking** in a microwave oven.
- Used in the **RADAR** system for aircraft navigation.
- Used to measure the speed of a vehicle or of a cricket ball.

**Source:** Klystron valve or magnetron valve.

### 9.3 Infrared Wave

- Used in physiotherapy to treat muscular strain.
- Used in solar water heater and cookers.
- Used in weather forecasting and TV remote.
- Used in thermal imaging sensors.
- Infrared rays are readily absorbed by the water molecules present in most substances and increase their **thermal motion**. So they are also called **heat waves**.
- Used to send signals in fog, as this wave scatters less due to its longer wavelength.

**Source:** Hot bodies; vibration of atoms and molecules.

### 9.4 Visible Light

- It lets us see the beautiful world.
- Used in cinema halls to show a movie on the screen.
- Used in the laser (**L**ight **A**mplification by **S**timulated **E**mission of **R**adiation).

### 9.5 Ultraviolet Rays

- Used to **destroy bacteria** on surgical instruments.
- Used in burglar alarms.
- Used in **water purifiers**.
- Used in eye surgery (LASIK).

### 9.6 X-Rays

- Used to detect **fractured bones**.
- Used to treat some skin diseases and certain forms of cancer.
- Used in security checks to find hidden metal or explosives.
- Used to detect cracks in bridges and other structures.

### 9.7 Gamma Rays

- Used in the treatment of **cancer** (radiotherapy): they destroy cancer cells.
- Used to produce nuclear reactions.

### 10.1 Microwave Oven

> **Definition:** It is a device used in the kitchen for heating and cooking food with **microwaves**.

### 10.2 Principle of Working

- The basic principle of working of the oven is to create microwave radiations of suitable frequency in the working space of the oven where the food is to be cooked.
- The frequency of the radiation is chosen to match the resonant frequency of rotation of the **water molecules**. It is about **2.45 GHz**. In this situation, the energy from the wave is transferred efficiently to the kinetic energy of the molecule.

### 10.3 Heating of Food

- When microwaves of this frequency fall on food items containing **water**, like fruit and vegetables, the water molecules absorb this radiation. Their energy increases and the molecules share their energies with neighbouring food molecules. Due to this, the entire food gets heated.

### 10.4 Precautions

- In a microwave oven we should use **porcelain vessels** and **not metal containers**. Electric charges can gather on metal, which may give an electric shock, and the metal may even melt.

### 10.5 Poynting Vector

> **Definition:** The energy transported by EM waves per unit area per second is called the **Poynting vector ($\vec{S}$)**.

$$\boxed{\vec{S} = \frac{\vec{E} \times \vec{B}}{\mu_0}}$$

Its direction is the direction in which the wave travels. Its unit is W/m².
`;
