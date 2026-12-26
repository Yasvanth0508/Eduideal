/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Alternating EMF

> **Definition:** An electromotive force (emf) whose magnitude changes continuously with time and whose direction reverses periodically is known as an **alternating emf**.

It is given by:

$$\varepsilon = \varepsilon_0 \sin \omega t$$

Here $\varepsilon_0$ is the maximum value (**peak value**) of the emf.

- In general, voltage in India is given as **220 V** and **50 Hz**.
- In USA, it is **110 V** and **60 Hz**.
- These voltages are **rms values** (see 3.3).

### 1.2 Alternating Current

> **Definition:** Alternating current (AC) is an electric current that periodically reverses its direction, and changes its magnitude continuously with time.

It is given by:

$$I = I_0 \sin \omega t$$

where $I_0$ is the maximum value of current.

### 1.3 Direct Current or Steady Current

> **Definition:** A current whose magnitude and direction remain constant with time is called **direct current (DC)** or **steady current**.

- Its frequency is **zero**.
- Its time period $T = \frac{1}{f}$ is therefore **infinite**: the current never reverses.

### 2.1 Average Value or Mean Value of AC

> **Definition:** Mean value of an alternating current is the **total charge** flown in one **half cycle** divided by the time taken to complete the half cycle, i.e. $T/2$.

### 2.2 Derivation of Mean Value of AC

Let $dq$ be the small amount of charge in small time $dt$.

$$dq = I\,dt$$

but

$$I = I_0 \sin \omega t$$

then

$$dq = I_0 \sin \omega t\,dt$$

Integrating on both sides:

$$\int_0^{q} dq = \int_0^{T/2} I_0 \sin \omega t\,dt$$

$$[q]_0^{q} = I_0 \int_0^{T/2} \sin \omega t\,dt$$

$$[q-0] = I_0 \left[-\frac{\cos \omega t}{\omega}\right]_0^{T/2}$$

$$q = \frac{-I_0}{\omega}\left[\cos \omega t\right]_0^{T/2}$$

$$q = \frac{-I_0}{\omega}\left[\cos \omega \frac{T}{2} - \cos 0\right]$$

We know that:

$$\omega = 2\pi f$$

$$\omega = \frac{2\pi}{T}$$

So,

$$q = \frac{-I_0}{\omega}\left[\cos \frac{2\pi}{T} \times \frac{T}{2} - 1\right]$$

$$q = \frac{-I_0}{\omega}\left[\cos \pi - 1\right]$$

$\because \cos \pi = -1$

$$q = \frac{-I_0}{\omega}[-2]$$

$$q = \frac{2I_0}{\omega}$$

$$\boxed{q_{ac} = \frac{2I_0}{\omega}} \qquad \text{...(i)}$$

Let $I_m$ be the value of DC which would generate the same amount of charge.

$$\boxed{q_{DC} = I_m \times \frac{T}{2}} \qquad \text{...(ii)}$$

As per definition, equating (i) and (ii):

$$q_{DC} = q_{AC}$$

$$I_m \times \frac{T}{2} = \frac{2I_0}{\omega} \qquad \because \omega = \frac{2\pi}{T}$$

$$I_m \times \frac{T}{2} = \frac{2I_0T}{2\pi}$$

$$\boxed{I_m = \frac{2I_0}{\pi}}$$

or $I_m = 0.637\,I_0$

So $I_m$ is **63.7 %** of $I_0$.

> **Note:** Average value of alternating current for a complete cycle, i.e. total charge flown in one cycle, is always **zero**.

### 2.3 Average or Mean Value of Alternating EMF

> **Definition:** It is defined as the value of steady emf which would generate the same amount of charge as it generates by alternating emf in the same circuit for half time period.

### 2.4 Derivation of Mean Value of Alternating EMF

Let $dq$ be the small amount of charge in small time $dt$.

$$dq = I\,dt$$

$$dq = \frac{\varepsilon}{R}\,dt$$

We know, $\varepsilon = \varepsilon_0 \sin \omega t$

$$dq = \frac{\varepsilon_0 \sin \omega t}{R}\,dt$$

Integrating on both sides:

$$\int_0^{q} dq = \frac{\varepsilon_0}{R}\int_0^{T/2} \sin \omega t\,dt$$

$$[q-0] = \frac{\varepsilon_0}{R}\left[-\frac{\cos \omega t}{\omega}\right]_0^{T/2}$$

$$q = -\frac{\varepsilon_0}{R\omega}\left[\cos \omega t\right]_0^{T/2}$$

$$q = -\frac{\varepsilon_0}{R\omega}\left[\cos \omega \frac{T}{2} - \cos 0\right]$$

$$q = -\frac{\varepsilon_0}{R\omega}\left[\cos \frac{2\pi}{T} \times \frac{T}{2} - 1\right]$$

$$q = \frac{-\varepsilon_0}{R\omega}[-2]$$

$$\boxed{q_{AC} = \frac{2\varepsilon_0}{R\omega}} \qquad \text{...(i)}$$

Let $\varepsilon_m$ be the value of DC which would generate the same amount of charge.

$$q_{DC} = I_m \times \frac{T}{2}$$

$$\boxed{q_{DC} = \frac{\varepsilon_m}{R} \times \frac{T}{2}} \qquad \text{...(ii)}$$

As per definition, equating (i) and (ii):

$$q_{AC} = q_{DC}$$

$$\frac{2\varepsilon_0}{R\omega} = \frac{\varepsilon_m}{R} \times \frac{T}{2}$$

$$\frac{2\varepsilon_0 \times T}{R \times 2\pi} = \frac{\varepsilon_m}{R} \times \frac{T}{2}$$

$$\frac{2\varepsilon_0}{\pi} = \varepsilon_m$$

$$\therefore \boxed{\varepsilon_m = \frac{2\varepsilon_0}{\pi}}$$

$$\varepsilon_m = 0.637\,\varepsilon_0$$

So $\varepsilon_m$ is **63.7 %** of $\varepsilon_0$.

> **Note:** Average value of alternating emf for a full cycle is **zero**.

### 3.1 RMS Value of Alternating Current

> **Definition:** The RMS value of an AC is the value of the **direct current** that would produce the **same heat** in a given resistance in the same time.

**RMS value of a function**

$$\text{RMS value} = \sqrt{\frac{1}{T}\int_0^{T}[f(t)]^2\,dt}$$

where $T$ = Time period.

**Note from Mathematics**

$$\boxed{\cos(2A) = 1 - 2\sin^2 A}$$

### 3.2 Derivation of RMS Value of Alternating Current

Let $dH$ be the small amount of heat in small time $dt$.

$$dH = I^2R\,dt$$

$$dH = (I_0 \sin \omega t)^2 R\,dt$$

$$dH = I_0^2 \sin^2 \omega t\; R\,dt$$

Integrating on both sides:

$$\int_0^{H} dH = I_0^2 R\int_0^{T} \sin^2 \omega t\,dt$$

$$[H]_0^{H} = I_0^2 R\int_0^{T}\left(\frac{1-\cos 2\omega t}{2}\right)dt \qquad \{2\sin^2\theta = 1-\cos 2\theta\}$$

$$[H-0] = \frac{I_0^2 R}{2}\left[\int_0^{T}(1-\cos 2\omega t)\,dt\right]$$

$$H = \frac{I_0^2 R}{2}\left[\int_0^{T}1\,dt - \int_0^{T}\cos 2\omega t\,dt\right]$$

$$H = \frac{I_0^2 R}{2}\left[[t]_0^{T} - \left[\frac{\sin 2\omega t}{2\omega}\right]_0^{T}\right]$$

$$H = \frac{I_0^2 R}{2}\left[[T-0] - \frac{1}{2\omega}(\sin 2\omega T - \sin 0)\right]$$

$$H = \frac{I_0^2 R}{2}\left[T - \frac{1}{2\omega}\left(\sin 2 \times \frac{2\pi}{T} \times T - \sin 0\right)\right]$$

$$H = \frac{I_0^2 R}{2}\left[T - \frac{1}{2\omega}(\sin 4\pi - 0)\right]$$

$$H = \frac{I_0^2 R}{2}\left[T - \frac{1}{2\omega}(0-0)\right] \qquad \because \sin 4\pi = 0$$

$$\boxed{H_{ac} = \frac{I_0^2 RT}{2}} \qquad \text{...(1)}$$

Let $I_{RMS}$ be the value of DC which would generate the same amount of heat.

$$H_{dc} = I_{RMS}^2 RT \qquad \text{...(2)}$$

As per definition, equate (1) and (2):

$$H_{dc} = H_{ac}$$

$$I_{RMS}^2 RT = \frac{I_0^2 RT}{2}$$

$$I_{RMS}^2 = \frac{I_0^2}{2}$$

Take square root on both sides:

$$\boxed{I_{RMS} = \frac{I_0}{\sqrt{2}}}$$

or $I_{RMS} = 0.707\,I_0$

So $I_{RMS}$ is **70.7 %** of $I_0$.

### 3.3 RMS Value of Alternating EMF

> **Definition:** The root mean square (r.m.s) value of alternating e.m.f. is defined as the value of steady voltage, which would generate the same amount of heat in a given resistance in a given time.

### 3.4 Derivation of RMS Value of Alternating EMF

Let $dH$ be the small amount of heat in small time $dt$.

$$dH = I^2R\,dt$$

$$dH = \left(\frac{\varepsilon}{R}\right)^2 R\,dt$$

$$dH = \frac{\varepsilon^2}{R^2}\,R\,dt$$

$$dH = \frac{\varepsilon^2}{R}\,dt$$

$$dH = \frac{(\varepsilon_0 \sin \omega t)^2}{R}\,dt$$

$$dH = \frac{\varepsilon_0^2 \sin^2 \omega t}{R}\,dt$$

Integrating both sides:

$$\int_0^{H} dH = \frac{\varepsilon_0^2}{R}\int_0^{T} \sin^2 \omega t\,dt$$

$$[H]_0^{H} = \frac{\varepsilon_0^2}{R}\int_0^{T} \sin^2 \omega t\,dt$$

$$[H-0] = \frac{\varepsilon_0^2}{R}\int_0^{T}\left(\frac{1-\cos 2\omega t}{2}\right)dt$$

$$H = \frac{\varepsilon_0^2}{2R}\left[\int_0^{T}1\,dt - \int_0^{T}\cos 2\omega t\,dt\right]$$

$$H = \frac{\varepsilon_0^2}{2R}\left[[t]_0^{T} - \left[\frac{\sin 2\omega t}{2\omega}\right]_0^{T}\right]$$

$$\boxed{H_{ac} = \frac{\varepsilon_0^2 T}{2R}} \qquad \text{...(1)}$$

Let $\varepsilon_{RMS}$ be the value of steady emf which would generate the same amount of heat.

$$H_{dc} = I_{RMS}^2 RT$$

$$H_{dc} = \frac{\varepsilon_{RMS}^2 RT}{R^2}$$

$$H_{dc} = \frac{\varepsilon_{RMS}^2 T}{R} \qquad \text{...(2)}$$

As per definition, equate (1) and (2):

$$H_{dc} = H_{ac}$$

$$\frac{\varepsilon_{RMS}^2 T}{R} = \frac{\varepsilon_0^2 T}{2R}$$

$$\varepsilon_{RMS}^2 = \frac{\varepsilon_0^2}{2}$$

Take square root on both sides:

$$\boxed{\varepsilon_{RMS} = \frac{\varepsilon_0}{\sqrt{2}}}$$

or $\varepsilon_{RMS} = 0.707\,\varepsilon_0$

So $\varepsilon_{RMS}$ is **70.7 %** of $\varepsilon_0$. For the 220 V mains the peak value is $\sqrt{2}\times220 = 311$ V.

### 4.1 Circuit Containing Resistance Only

Let a resistance $R$ be connected with an AC source.

Alternating emf:

$$\varepsilon = \varepsilon_0 \sin \omega t \qquad \text{...(1)}$$

By Ohm's law:

$$I = \frac{\varepsilon}{R}$$

$$I = \frac{\varepsilon_0 \sin \omega t}{R} \qquad \therefore I_0 = \frac{\varepsilon_0}{R}$$

$$I = I_0 \sin \omega t \qquad \text{...(2)}$$

Now compare the phase of equations (1) and (2). It is clear that **$I$ and $\varepsilon$ are in the same phase**.

Also $\phi = 0^\circ$, where $\phi$ is the **phase difference**. The phasors of $\varepsilon$ and $I$ point in the same direction.

### 4.2 Circuit Containing Capacitor Only

Let a capacitor $C$ be connected with an AC source.

$$I = \frac{dq}{dt}$$

$\because q = C\varepsilon$

$$I = \frac{d(C\varepsilon)}{dt}$$

$$\varepsilon = \varepsilon_0 \sin \omega t \qquad \text{...(1)}$$

$$I = \frac{d(C\varepsilon_0 \sin \omega t)}{dt}$$

$$I = C\varepsilon_0 \frac{d(\sin \omega t)}{dt}$$

$$I = C\varepsilon_0 \cos \omega t \cdot \omega$$

$$I = \omega C \varepsilon_0 \cos \omega t$$

$$I = \frac{\varepsilon_0}{\dfrac{1}{\omega C}}\cos \omega t, \qquad I_0 = \frac{\varepsilon_0}{1/\omega C}$$

So $\dfrac{1}{\omega C}$ takes the place of the resistance.

$$I = I_0 \cos \omega t$$

$$I = I_0 \sin\left(\omega t + \frac{\pi}{2}\right) \qquad \text{...(2)}$$

Now on comparing the phase of equations (1) and (2), it is clear that **current leads emf by $\pi/2$** ($\phi = 90^\circ$).

### 4.3 Circuit Containing Inductor Only

Let an inductor $L$ be connected with an AC source. The applied emf balances the back emf of the coil:

$$\varepsilon = L\frac{dI}{dt}$$

$$dI = \frac{\varepsilon\,dt}{L}$$

$$\because \varepsilon = \varepsilon_0 \sin \omega t \qquad \text{...(1)}$$

$$dI = \frac{\varepsilon_0}{L}\sin \omega t\,dt$$

Integrating on both sides:

$$\int dI = \frac{\varepsilon_0}{L}\int \sin \omega t\,dt$$

$$I = \frac{\varepsilon_0}{L}\left(-\frac{\cos \omega t}{\omega}\right)$$

$$I = -\frac{\varepsilon_0}{\omega L}\cos \omega t$$

$$I = -I_0 \cos \omega t$$

$$I = I_0 \sin\left(\omega t - \frac{\pi}{2}\right) \qquad \text{...(2)}$$

**Trigonometric identity used**

- $\cos\theta = \sin(90^\circ-\theta)$
- $\cos\theta = -\sin(\theta - 90^\circ)$
- $\cos\omega t = -\sin\left(\omega t - \dfrac{\pi}{2}\right)$

Comparing (1) and (2), it is clear that **$I$ lags $\varepsilon$ by $\pi/2$** ($\phi = 90^\circ$).

### 5.1 Inductive Reactance

> **Definition:** Inductive reactance is the name given to the **opposition** (by an inductor) to an alternating current. This is measured in ohms, just like resistance.

It is denoted by $X_L$.

$$\boxed{X_L = \omega L}$$

- $\omega$ = Angular frequency
- $L$ = Self inductance

$$X_L = 2\pi f L$$

A higher frequency gives a **larger** inductive reactance.

SI unit is **ohm (Ω)**.

### 5.2 Capacitive Reactance

> **Definition:** Capacitive reactance is the name given to the **opposition** (by a capacitor) to an alternating current. This is measured in ohms, just like resistance.

- It is denoted by $X_C$.

$$\boxed{X_C = \frac{1}{\omega C}}$$

$$X_C = \frac{1}{2\pi f C}$$

- SI unit is **ohm (Ω)**.
- A higher frequency gives a **smaller** capacitive reactance.

> **Note:** For DC the frequency is zero. So the reactance offered by a capacitor to DC is **infinite**. Hence a capacitor **blocks DC**.

### 5.3 Impedance of AC Circuit

- It is the **total opposition** offered by an AC circuit to the current: by $R$, $L$ and $C$ together.
- It is measured in **ohm**.
- It is denoted by **Z**.

### 5.4 LCR Circuit or Impedance Triangle

Let $L$, $C$ and $R$ be connected in **series** with an AC source. The same current flows through all three. $\varepsilon_R$ is in phase with the current, $\varepsilon_L$ leads it by $90^\circ$ and $\varepsilon_C$ lags behind it by $90^\circ$. So $\varepsilon_L$ and $\varepsilon_C$ point in **opposite directions**.

> **Note:** Current and voltage both can lead in an LCR circuit. If $X_L > X_C$ the voltage leads. If $X_C > X_L$ the current leads.

We know the peak values:

- $\varepsilon_R = I_0 R$
- $\varepsilon_C = I_0 X_C$
- $\varepsilon_L = I_0 X_L$

**Net emf of LCR circuit**

$$\varepsilon_0 = \sqrt{(\varepsilon_L - \varepsilon_C)^2 + \varepsilon_R^2}$$

$$\varepsilon_0 = \sqrt{(I_0X_L - I_0X_C)^2 + (I_0R)^2}$$

$$\varepsilon_0 = \sqrt{I_0^2\left[(X_L - X_C)^2 + R^2\right]}$$

$$\varepsilon_0 = I_0\sqrt{(X_L - X_C)^2 + R^2}$$

$$\frac{\varepsilon_0}{I_0} = \sqrt{(X_L - X_C)^2 + R^2}$$

$$\boxed{Z = \sqrt{(X_L - X_C)^2 + R^2}}$$

**Phase difference**

Here $\phi$ is the angle by which the voltage leads the current.

$$\tan\phi = \frac{X_L - X_C}{R}$$

$$\tan\phi = \frac{\varepsilon_L - \varepsilon_C}{\varepsilon_R}$$

**Power factor**

$$\cos\phi = \frac{R}{Z}$$

**Resultant voltage**

$$V = \sqrt{(V_L - V_C)^2 + V_R^2}$$

**Current**

$$I = \frac{V}{Z}$$

### 5.5 R-L Series Circuit

In this circuit there is no capacitor, so $X_C$ is left out.

**Impedance**

$$Z = \sqrt{X_L^2 + R^2}$$

$$\tan\phi = \frac{X_L}{R}$$

$$\phi = \tan^{-1}\left(\frac{X_L}{R}\right)$$

**Power factor**

$$\cos\phi = \frac{R}{Z}$$

**Resultant voltage**

$$V = \sqrt{V_L^2 + V_R^2}$$

In this circuit the **voltage leads** the current by $\phi$.

**Current**

$$I = \frac{V}{Z}$$

### 5.6 R-C Series Circuit

In this circuit there is no inductor, so $X_L$ is left out.

**Impedance**

$$Z = \sqrt{(-X_C)^2 + R^2}$$

Hence

$$Z = \sqrt{X_C^2 + R^2}$$

$$\tan\phi = \frac{X_C}{R}$$

$$\phi = \tan^{-1}\left(\frac{X_C}{R}\right)$$

**Power factor**

$$\cos\phi = \frac{R}{Z}$$

**Resultant voltage**

$$V = \sqrt{V_C^2 + V_R^2}$$

In this circuit the **current leads** the voltage by $\phi$.

**Current**

$$I = \frac{V}{Z}$$

### 6.1 Resonance in RLC Series Circuit

> **Definition:** The resonance of a series RLC circuit occurs when the inductive and capacitive reactances are **equal**. The voltages across L and C then cancel each other because they are 180° apart in phase.

At resonance, $X_L = X_C$

$$Z = \sqrt{R^2}$$

$$Z = R \quad \text{(minimum impedance)}$$

As the impedance is minimum, the current becomes **maximum**.

$$I = \frac{V}{R} \quad \text{(maximum current)}$$

### 6.2 Resonance Frequency

> **Definition:** The frequency at which resonance occurs is called the **resonance frequency**.

At resonance, $X_L = X_C$

$$\omega L = \frac{1}{\omega C}$$

$$2\pi f L = \frac{1}{2\pi f C}$$

$$f^2 = \frac{1}{(2\pi)^2 LC}$$

> When $X_L = X_C$, then the LCR circuit behaves like a purely **resistive circuit**. Under this condition $\phi = 0$.

Taking square root on both sides:

$$\sqrt{f^2} = \sqrt{\frac{1}{(2\pi)^2 LC}}$$

$$\boxed{f = \frac{1}{2\pi\sqrt{LC}}}$$

### 6.3 Resonance Curve

The graph of the current against the frequency is called the **resonance curve**. The current is maximum ($I_{max}$) at the resonance frequency $f$ and falls on both sides of it. A smaller resistance gives a higher and sharper peak.

### 6.4 Quality Factor

> **Definition:** It is defined as the ratio of the potential drop across $L$ or $C$ to the potential drop across $R$ at **resonance**.

$$Q = \frac{\text{Potential drop across L}}{\text{Potential drop across R}}$$

$$Q = \frac{IX_L}{IR} = \frac{\omega_0L}{R}$$

or

$$Q = \frac{\text{Potential drop across C}}{\text{Potential drop across R}}$$

$$Q = \frac{IX_C}{IR} = \frac{1}{\omega_0CR}$$

Putting $\omega_0 = \dfrac{1}{\sqrt{LC}}$ in either of them:

$$\boxed{Q = \frac{1}{R}\sqrt{\frac{L}{C}}}$$

### 7.1 Average Power Associated with RLC Circuit

$$\boxed{P = \frac{\varepsilon_0 I_0 \cos\phi}{2}}$$

or

$$P = \frac{\varepsilon_0}{\sqrt{2}}\,\frac{I_0}{\sqrt{2}}\cos\phi$$

$$\boxed{P = \varepsilon_{RMS}\,I_{RMS}\cos\phi}$$

where $\cos\phi$ is the power factor and is equal to:

$$\text{Power factor} = \frac{R}{\sqrt{R^2 + (X_L - X_C)^2}}$$

$$\therefore \text{power factor} = \cos\phi = \frac{R}{Z} = \frac{\text{Resistance}}{\text{Impedance}}$$

### 7.2 Special Cases

**1) For resistance**

$\phi = 0$

$$P = \varepsilon_{RMS}\,I_{RMS}\cos 0$$

$$P = \varepsilon_{RMS}\,I_{RMS}$$

When $\varepsilon$ and $I$ are both negative, their product $P$ is still **positive**. So a resistor always takes power.

**2) For capacitor**

$\phi = \pi/2 = 90^\circ$

$$P = \varepsilon_{RMS}\,I_{RMS}\cos 90^\circ$$

$$P = 0$$

**3) For inductor**

$\phi = \pi/2 = 90^\circ$

$$P = \varepsilon_{RMS}\,I_{RMS}\cos 90^\circ$$

$$P = 0$$

### 7.3 Power Factor

> **Definition:** It is defined as the ratio of the **true power** to the **apparent power**.

$$P = \varepsilon_{RMS}\,I_{RMS}\cos\phi$$

$$\cos\phi = \frac{P}{\varepsilon_{RMS}\,I_{RMS}} = \frac{\text{True power}}{\text{Apparent power}}$$

### 7.4 Average Power Associated with Capacitor Only and Inductor Only

**Capacitor only:** Capacitors do not dissipate energy. Hence average power used by capacitors is **zero**.

**Inductor only:** Inductors do not dissipate energy. Hence average power used by inductors is **zero**.

> **Note:** Hence all the power consumed in an RLC circuit is consumed by the **resistor only**.

### 7.5 Wattless Current

> **Definition:** The current which consumes zero power is called **wattless current**.

Generally, the current in inductor only or capacitor only is known as wattless current.

### 7.6 Energy Stored in Inductor

When the current in an inductor grows, an emf is induced in it. Work is done against this emf. Its size is

$$\varepsilon = L\frac{dI}{dt}$$

We know that,

$$P = \frac{dw}{dt}$$

$$dw = P\,dt$$

$$dw = \varepsilon I\,dt$$

$$dw = L\frac{dI}{dt}\,I\,dt$$

$$dw = LI\,dI$$

Integrating from zero current to the current $I$:

$$\int_0^{w} dw = L\int_0^{I} I\,dI$$

$$w = \frac{LI^2}{2}$$

This work is stored as **magnetic energy**:

$$\therefore \boxed{U = \frac{1}{2}LI^2}$$

### 8.1 Meaning of LC Oscillation

> **Definition:** An LC oscillation is the repeated **transfer of energy** between an inductor (L) and a capacitor (C) in an electrical circuit.

### 8.2 Charging the Capacitor

When the capacitor is fully charged, all energy is stored in its **electric field**.

One plate carries positive (+) charge and the other carries negative (−) charge. The current is $I = 0$.

### 8.3 Discharging through Inductor

The capacitor discharges through the inductor, creating a current and building up a **magnetic field** around the inductor. The electric field energy converts to magnetic field energy.

The voltage across the capacitor is

$$V = \frac{q}{C}$$

### 8.4 Inductor Charging Capacitor

Once the capacitor is fully discharged, the inductor's magnetic field collapses, inducing a current that charges the capacitor with **opposite polarity**. The magnetic field energy converts back to electric field energy.

### 8.5 Continuous Oscillation

This process repeats, leading to undamped oscillations of charge, current and voltage in the circuit, analogous to the mechanical oscillations of a mass-spring system.

### 8.6 Equation of LC Oscillation Circuit

$$\boxed{\frac{d^2q}{dt^2} + \frac{q}{LC} = 0}$$

This is the equation of simple harmonic motion with the angular frequency

$$\omega = \frac{1}{\sqrt{LC}}$$

### 8.7 Types of Oscillations

There are two types of oscillations:

**(i) Undamped oscillations**

The oscillation in which there is **no loss of energy** is called undamped oscillation.

The amplitude stays the same.

**(ii) Damped oscillations**

The oscillation in which there is **loss of energy** is called damped oscillation. In a real circuit the resistance turns energy into heat.

The amplitude gradually decreases.

### 9.1 Meaning and Principle

> **Definition:** It is the device which is used to **step up** or **step down** an alternating voltage. It does not work with DC.

> **Principle:** It is based on the principle of **mutual induction** (electromagnetic induction).

### 9.2 Construction

A transformer has two coils, the **primary** and the **secondary**, insulated from each other and wound on a **soft iron core**. There are two arrangements.

**(a) Two coils on top of each other**

Both coils are wound together on the central limb of the core.

**(b) Two coils on separate limbs of the core**

The primary is wound on one limb and the secondary on the other limb of the core.

### 9.3 Working

When AC input is given to the primary, current in the primary changes, due to which the flux linked with the coil changes, and due to the change in flux, emf will be induced, which is called **primary emf ($\varepsilon_P$)**.

Due to mutual inductance, the same flux will link to the secondary and hence, due to the change in flux, the emf will be induced in the secondary, called **secondary emf ($\varepsilon_S$)**.

We know,

$$\varepsilon = N\frac{d\phi}{dt}$$

$$\varepsilon_P = N_P\frac{d\phi}{dt} \qquad \text{...(1)}$$

$$\varepsilon_S = N_S\frac{d\phi}{dt} \qquad \text{...(2)}$$

Divide (2) by (1):

$$\frac{\varepsilon_S}{\varepsilon_P} = \frac{N_S\dfrac{d\phi}{dt}}{N_P\dfrac{d\phi}{dt}}$$

$$\boxed{\frac{\varepsilon_S}{\varepsilon_P} = \frac{N_S}{N_P} = k}$$

where $k$ is the **transformation ratio**.

In an **ideal transformer** no energy is lost, so the output power equals the input power ($P = \varepsilon I$):

$$\varepsilon_S I_S = \varepsilon_P I_P$$

$$\boxed{\frac{\varepsilon_S}{\varepsilon_P} = \frac{I_P}{I_S} = k}$$

So when the voltage is stepped **up**, the current is stepped **down** in the same ratio.

### 9.4 Special Cases

| Case | Condition | Turns | EMF | Result |
|---|---|---|---|---|
| (i) | $k > 1$ | $N_S > N_P$ | $\varepsilon_S > \varepsilon_P$ | **Step up** transformer |
| (ii) | $k < 1$ | $N_S < N_P$ | $\varepsilon_S < \varepsilon_P$ | **Step down** transformer |
| (iii) | $k = 1$ | $N_S = N_P$ | $\varepsilon_S = \varepsilon_P$ | Voltage is **unchanged** |

### 9.5 Efficiency of Transformer

> **Definition:** It is defined as the ratio of output power to the input power.

$$\eta = \frac{\text{output power}}{\text{input power}}$$

$$\boxed{\eta = \frac{\varepsilon_S I_S}{\varepsilon_P I_P}}$$

$$\eta\% = \frac{\varepsilon_S I_S}{\varepsilon_P I_P} \times 100$$

For an ideal transformer $\eta = 100\ \%$. A well designed transformer reaches more than 95 %.

### 9.6 Losses due to Transformers

The main types of energy losses in a transformer are:

- **(i) Core Losses (Iron Losses):** Occur in the iron core due to alternating magnetic flux, consisting of **Hysteresis Loss** (energy spent magnetizing/demagnetizing the core) and **Eddy Current Loss** (heat from induced circulating currents). A **laminated** core reduces the eddy currents.
- **(ii) Copper Losses ($I^2R$ losses):** Occur in the windings due to the resistance of the copper wire, generating heat as current flows. These depend on the load. **Thick wire** reduces them.
- **(iii) Flux Leakage:** Some magnetic flux produced by the primary winding doesn't link with the secondary winding.
- **(iv) Humming (vibrations):** Slight energy loss due to core laminations vibrating and producing sound.

### 9.7 Uses of Transformer

- It is used to step down the voltage, for example for welding, where a low voltage and a large current are needed.
- It is used to regulate the voltage in voltage regulators which are used in costly appliances like AC, refrigerators etc.
- It is used in **long distance transmission**: the voltage is stepped up, so the current and the $I^2R$ loss in the lines are small. Near the homes it is stepped down again.

### 10.1 AC Generator / AC Dynamo / Alternator

> **Definition:** It is a device which converts mechanical energy into electrical energy.

> **Principle:** It is based on the phenomenon of electromagnetic induction, i.e. whenever there is a **change in magnetic flux**, emf will be induced.

### 10.2 Construction

The essential parts of the AC generator are:

- **(i) Armature:** ABCD is a rectangular armature coil. It consists of a large number of turns of insulated copper wire wound over a laminated soft iron core.
- **(ii) Field magnet:** 'N' and 'S' are the pole pieces of a strong electromagnet between which the armature coil is rotated. The magnetic field is of the order of 1 to 2 T.
- **(iii) Slip rings:** 'R₁' and 'R₂' are the two hollow metallic rings to which two ends of armature coil are connected. The rings **rotate with the coil**.
- **(iv) Brushes:** B₁ and B₂ are two flexible metal plates or carbon rods. They are fixed and are kept in light contact with 'R₁' and 'R₂' respectively. The function of brushes is to pass on the current from armature coil to external load resistance ($R_L$).

### 10.3 Working

As the armature coil is rotated in the magnetic field, angle 'θ' between the magnetic field and area vector of the coil changes, due to which the magnetic flux linked with the coil changes and hence emf is induced.

To start with, let the plane of the coil be **perpendicular to the magnetic field**. The magnetic flux linked with the coil is maximum at this position.

Now let the coil be rotated. The side AB moves one way across the field while the side CD moves the opposite way. The amount of magnetic flux linked with the coil changes and, according to **Fleming's right hand rule**, the induced currents in the two sides have opposite directions: from A to B in one side and from C to D in the other. So both drive the current round the coil in the same sense, and the current in the external circuit flows in one direction, say from X to Y.

After **half a rotation**, AB and CD have interchanged their positions. Each side now moves the other way, so the induced current in it is reversed. Thus the current in the external circuit flows from Y to X. In this way, **alternating current** and **alternating emf** are produced.

### 10.4 Derivation of Alternating EMF

We know that,

$$\phi = NBA\cos\theta$$

$\because \omega = \dfrac{\theta}{t}$, so $\theta = \omega t$

$$\phi = NBA\cos\omega t$$

Now,

$$\varepsilon = -\frac{d\phi}{dt}$$

$$\varepsilon = -\frac{d(NBA\cos\omega t)}{dt}$$

$$\varepsilon = -NBA\,\frac{d(\cos\omega t)}{dt}$$

$$\varepsilon = -NBA(-\sin\omega t)\,\omega$$

$$\varepsilon = NBA\omega\sin\omega t$$

The emf has its maximum value when $\sin\omega t = 1$:

$$\varepsilon_0 = NBA\omega$$

$$\therefore \boxed{\varepsilon = \varepsilon_0\sin\omega t}$$

This is the equation of alternating emf.

### 10.5 Choke Coil

> **Definition:** A choke coil is an electrical appliance used for **controlling the current** in an AC circuit.

- If we used a resistance 'R' for the same purpose, a lot of energy would be wasted in the form of **heat**. A choke coil has a very small resistance, so its current is almost **wattless** and little energy is lost.
- The choke coil consists of a number of turns of thick copper wire wound closely over a laminated soft iron core.
- The inductive reactance of choke coil can be given as $X_L = \omega L$. The current can be given as:

$$I = \frac{\varepsilon}{X_L}$$

- For reducing **low frequency** alternating current, choke coils with laminated soft iron core are used. They are called **Audio frequency choke**.
- For reducing **high frequency** alternating current, air cored chokes are used. They are called **R.F. choke** (Radio frequency).
`;
