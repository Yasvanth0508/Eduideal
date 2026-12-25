/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Current Electricity
> **Definition:** The study of charges in motion is called **current electricity**.

### 1.2 Electric Current
> **Definition:** The **rate of flow of charge** is called **electric current**.

- We show its direction with an arrow, but currents do not add like vectors, so current is a **scalar**.
- **SI unit:** ampere $(\text{A})$
- **Dimension:** $[A]$
- It is denoted by $I$ or $i$.

### 1.3 Relation between Current, Charge and Time
We know,

$$Q = I\,t$$

$$\therefore\quad \boxed{I = \frac{Q}{t}}$$

Also,

$$Q = ne$$

$$\boxed{I = \frac{ne}{t}}$$

Here,
- $n$ = number of electrons
- $e = 1.6\times10^{-19}\ \text{C}$

### 1.4 Solved Example 1
**Question:** Charge of a conductor is $20\ \mu\text{C}$. How much current will pass through the conductor in 5 minutes? Also find the number of electrons flowing through the conductor.

**Solution**

- Given:
  - $Q = 20\ \mu\text{C} = 20\times10^{-6}\ \text{C} = 2\times10^{-5}\ \text{C}$
  - $t = 5\ \text{min} = 5\times60\ \text{s} = 300\ \text{s}$
  - $I = ?$
  - $n = ?$

**Type I: To find the current**

$$I = \frac{Q}{t}$$

$$= \frac{20\times10^{-6}}{300}$$

$$= \frac{2}{3}\times10^{-7}\ \text{A}$$

$$\boxed{I = 6.67\times10^{-8}\ \text{A}}$$

**Type II: To find the number of electrons**

$$Q = ne$$

$$n = \frac{Q}{e}$$

$$n = \frac{20\times10^{-6}}{1.6\times10^{-19}}$$

$$= 12.5\times10^{13}$$

$$\boxed{n = 1.25\times10^{14}\ \text{electrons}}$$

**The same answer from current and time**

$$I = \frac{ne}{t}$$

$$n = \frac{It}{e}$$

$$= \frac{6.67\times10^{-8}\times300}{1.6\times10^{-19}}$$

$$\boxed{n = 1.25\times10^{14}\ \text{electrons}}$$

### 2.1 Ohm's Law
> When the temperature and other physical conditions stay constant, the **potential difference across the ends of a conductor is directly proportional to the flowing current**.

$$V \propto I$$

$$V = RI$$

$$\boxed{V = IR}$$

Here,
- $R$ = resistance
- $V$ = potential difference
- $I$ = current

### 2.2 Resistance
> The **opposition produced against the flow of current** is called **resistance**.

- It is denoted by $R$.
- From Ohm's law, $V = IR$:

$$\boxed{R = \frac{V}{I}}$$

*(potential difference ÷ current)*

### 2.3 SI Unit and Dimension of Resistance
- **SI unit:**

$$\text{SI unit} = \frac{\text{volt}}{\text{ampere}} = VA^{-1} = \text{ohm } (\Omega)$$

- **Dimension:**

$$\text{Dimension} = \frac{ML^2T^{-3}A^{-1}}{A} = ML^2T^{-3}A^{-2}$$

### 3.1 Resistivity (Specific Resistance)
> The **property of a material** that decides its resistance is called **resistivity**. It equals the resistance of a piece of unit length and unit cross-sectional area.

- It is denoted by $\rho$.

$$\boxed{\rho = \frac{RA}{l}}$$

- It depends on the **material and temperature**, not on the length or thickness of the piece.
- **SI unit:**

$$\frac{\Omega\,\text{m}^2}{\text{m}} = \Omega\,\text{m}$$

- **Dimension:** $[ML^3T^{-3}A^{-2}]$

### 3.2 Current Density
> The current flowing through **unit area held normal to the flow** is called **current density**.

- It is denoted by $\vec J$.
- It is a **vector** quantity.

$$J = \frac{\text{current}}{\text{area}}$$

$$\boxed{J = \frac{I}{A}}$$

- **SI unit:**

$$\text{SI unit} = \frac{\text{ampere}}{\text{m}^2} = \text{A m}^{-2}$$

- **Dimension:**

$$\text{Dimension} = \frac{A}{L^2} = AL^{-2}$$

### 3.3 Conductance
> The **ease with which current flows** through a conductor is called its **conductance**.

- It is denoted by $G$.
- It is the **inverse of resistance**.

$$\boxed{G = \frac{1}{R}}$$

- **SI unit:**

$$\text{SI unit} = \frac{1}{\text{ohm}} = \text{ohm}^{-1} = \text{mho} = \text{Siemens} = \text{S}$$

- **Dimension:**

$$\text{Dimension} = \frac{1}{ML^2T^{-3}A^{-2}} = \boxed{M^{-1}L^{-2}T^{3}A^{2}}$$

### 3.4 Conductivity (Specific Conductance)
> The **property of a material** that decides how well it conducts is called **conductivity**.

- It is denoted by $\sigma$ (sigma).
- It is the **inverse of resistivity**.

$$\text{So,}\quad \boxed{\sigma = \frac{1}{\rho}}$$

- **SI unit:**

$$\text{SI unit} = \frac{1}{\Omega\,\text{m}} = \Omega^{-1}\text{m}^{-1} = \text{mho m}^{-1} = \text{S m}^{-1}$$

- **Dimension:**

$$\text{Dimension} = \frac{1}{ML^3T^{-3}A^{-2}} = M^{-1}L^{-3}T^{3}A^{2}$$

### 4.1 Vector Form of Ohm's Law
- If $E$ is the magnitude of the electric field in a conductor of length $l$, then the potential difference across its ends is:

$$V = El$$

- From Ohm's law we can write:

$$V = IR$$

$$V = \frac{I\rho l}{A}$$

$$El = \frac{I\rho l}{A}$$

$$E = J\rho$$

- As the direction of the electric current density $\vec J$ is the same as $\vec E$, then:

$$\boxed{\vec E = \vec J\rho}$$

or

$$\boxed{\vec J = \sigma\vec E}$$

### 4.2 Types of Resistors
- **Resistor**
  - **Wire-wound resistor:** a wire of an alloy such as manganin, constantan or nichrome wound on a base. These alloys change very little with temperature.
  - **Carbon resistor**
    - Compact
    - Cheap

### 4.3 Resistivities of Different Substances
- **Metals** have low resistivity, in the range of $10^{-8}\ \Omega\text{m}$ to $10^{-6}\ \Omega\text{m}$.
- **Insulators** such as glass, rubber and ceramics have very high resistivity, about $10^{18}$ times that of metals or more.
- **Semiconductors** such as Si and Ge lie between metals and insulators. Their resistivity **falls** as temperature rises.

### 4.4 Colour Code for Carbon Resistors
> A **colour code** is used to indicate the resistance value of a carbon resistor and its percentage accuracy.

| Colour | Letter | Number | Multiplier | Colour | Tolerance |
|---|---|---|---|---|---|
| Black | B | 0 | $10^{0}$ | Gold | ± 5% |
| Brown | B | 1 | $10^{1}$ | Silver | ± 10% |
| Red | R | 2 | $10^{2}$ | No fourth band | ± 20% |
| Orange | O | 3 | $10^{3}$ | | |
| Yellow | Y | 4 | $10^{4}$ | | |
| Green | G | 5 | $10^{5}$ | | |
| Blue | B | 6 | $10^{6}$ | | |
| Violet | V | 7 | $10^{7}$ | | |
| Grey | G | 8 | $10^{8}$ | | |
| White | W | 9 | $10^{9}$ | | |

There are **two systems** of making a colour code.

**(1) First System**
1. The **first band** indicates the **first significant figure**.
2. The **second band** indicates the **second significant figure**.
3. The **third band** indicates the **power of ten** with which the above two significant figures must be multiplied to get the value of $R$ in $\Omega$.
4. The **fourth band** indicates the **tolerance** or possible variation in percentage of the indicated value.
   - If the fourth band is absent, it means the tolerance is $\pm 20\%$.

**(2) Second System**

1. The **colour of the body** gives the **first significant figure**.
2. The **colour of the end** gives the **second significant figure**.
3. The **colour of the dot** gives the **number of zeros** to be placed after the second figure.
4. The **colour of the ring** gives the **percent accuracy** of the indicated value.

### 5.1 Drift Velocity $(V_d)$
> **Definition:** Drift velocity may be defined as the **average velocity gained by the free electrons** of a conductor **in the opposite direction** of the externally applied electric field.

- Electric field of the given conductor:

$$E = \frac{V}{l}$$

- An electron has charge $-e$, so it feels a force opposite to the field:

$$\vec F = -e\vec E$$

### 5.2 Acceleration and Drift Velocity Derivation
- Acceleration of an electron:

$$a = \frac{F}{m} = \frac{-eE}{m}$$

- An electron leaves its last collision with velocity $u_1$ and accelerates for a time $\tau_1$, so its velocity becomes $u_1 + a\tau_1$.
- Drift velocity is the average for all $n$ electrons:

$$V_d = \frac{(u_1 + a\tau_1) + (u_2 + a\tau_2) + \dots + (u_n + a\tau_n)}{n}$$

- After a collision the directions are completely random, so the average of $u_1, u_2, \dots, u_n$ is zero. The average of $\tau_1, \tau_2, \dots, \tau_n$ is the relaxation time $\tau$.

$$V_d = 0 + a\tau$$

$$\boxed{\vec V_d = -\frac{e\vec E\tau}{m}}$$

- The minus sign shows that electrons drift **opposite** to the electric field.

### 5.3 Relation between Drift Velocity and Current

- Let a conductor of length $l$ and cross-sectional area $A$ have a potential difference $V$ across its terminals. The electric field set up inside the conductor is $E = \dfrac{V}{l}$.
- Volume $= Al$
- Number of free electrons per unit volume $= n$
- Total number of free electrons $= n \times Al$
- Charge on $nAl$ electrons $= enAl$
- Time taken by an electron to cross the conductor $= \dfrac{l}{V_d}$
- As current $= \dfrac{q}{t}$:

$$I = \frac{enAl}{l/V_d} = enAV_d$$

$$\boxed{I = enAV_d}$$

- Also, the current density is given by:

$$J = \frac{I}{A} = \frac{enAV_d}{A}$$

$$\boxed{J = enV_d}$$

- In vector form, $\vec J = -en\vec V_d$ for electrons. Their charge is negative, so $\vec J$ points opposite to $\vec V_d$ and along $\vec E$.

### 5.4 Average Relaxation Time $(\tau)$
> **Definition:** It is the **average time that elapses between two successive collisions** of an electron drifting in a conductor.

### 5.5 Average Thermal Velocity
> Even when a conductor is **not connected to any battery**, its free electrons move about at random because of their **temperature**. This is called **thermal velocity**.

- Thermal speed of an electron is of the order of $10^{5}\ \text{m/s}$.
- But the **average thermal velocity is zero**, because the electrons move in all directions equally. So there is no current.

### 5.6 Mobility of Electrons $(\mu)$
> **Definition:** Magnitude of drift velocity per unit electric field.

- It is denoted by $\mu$.
- It is always positive and is given by:

$$\mu = \frac{|V_d|}{E} = \frac{e\tau}{m}$$

$$\boxed{\mu = \frac{e\tau}{m}}$$

- **SI unit of electron mobility** $= \text{m}^2\text{V}^{-1}\text{s}^{-1}$

### 5.7 Relation between Electric Current and Mobility for a Conductor
- In a metallic conductor, the electric current is due to free electrons and is given by:

$$I = enAV_d$$

- But $V_d = \mu E$.

$$\therefore\quad \boxed{I = en A\mu E}$$

### 5.8 Order of Velocities
- Order of drift velocity in a conductor is $10^{-4}\ \text{m/s}$. NCERT gets $1.1\times10^{-3}\ \text{m/s}$ for a copper wire of area $1.0\times10^{-7}\ \text{m}^2$ carrying 1.5 A.
- Order of thermal velocity is $10^{5}\ \text{m/s}$.
- The electric field itself spreads along the wire at nearly the speed of light, $3\times10^{8}\ \text{m/s}$. That is why a bulb lights at once although electrons drift slowly.

### 5.9 Carriers of Current
- In **metals**, free electrons are the charge carriers.
- In **ionised gases**, electrons and positively charged ions are the charge carriers.
- In an **electrolytic** solution, both positive and negative ions are the charge carriers.
- In **semiconductors** like Ge and Si, conduction is due to **electrons and holes**.
- **A hole** is a vacant state from which an electron has been removed; it acts as a **positive charge carrier**.

### 6.1 Resistivity in terms of Electron Density and Relaxation Time
- From the drift velocity:

$$V_d = \frac{eE\tau}{m} = \frac{eV\tau}{ml}$$

- If the cross-sectional area is $A$ and the number of electrons per unit volume is $n$, then:

$$I = V_d\,enA$$

$$I = \frac{eV\tau}{ml}\times enA$$

$$\frac{I}{V} = \frac{ne^2\tau A}{ml} \qquad \text{because } R = \frac{V}{I}$$

$$R = \frac{ml}{ne^2\tau A}$$

- Also $R = \dfrac{\rho l}{A}$. On comparing the two values of $R$, we get:

$$\boxed{\rho = \frac{m}{ne^2\tau}}$$

### 6.2 Temperature Dependence of Resistivity
- The resistivity of any material depends on the **number density of free electrons $(n)$** and the **mean collision time $(\tau)$**.

**(1) In case of metals**
- When a metal is heated its electrons collide more often, so $\tau$ becomes smaller while $n$ hardly changes. As $\rho \propto \dfrac{1}{\tau}$, the resistivity **increases** and the conductivity **decreases**.
- Over a limited range of temperature, the resistivity $\rho$ at temperature $T$ is given by:

$$\rho = \rho_0\left[1 + \alpha(T - T_0)\right] \qquad \text{..... (i)}$$

- Where:
  - $\rho_0$ = resistivity at the reference temperature $T_0$
  - $\alpha$ = temperature coefficient of resistivity, **positive** for metals

$$\boxed{\alpha = \frac{\rho - \rho_0}{\rho_0(T - T_0)}}$$

- Unit of $\alpha = {}^{\circ}\text{C}^{-1}$ or $\text{K}^{-1}$

- Equation (i) can be written in terms of resistance:

$$R_t = R_0(1 + \alpha\Delta t)$$

Where,
- $R_t$ = resistance at $t\,^{\circ}\text{C}$
- $R_0$ = resistance at $0\,^{\circ}\text{C}$
- $\Delta t$ = the rise in temperature

**(2) For semiconductors and insulators**
- $\alpha$ is **negative**, since their resistance **decreases** with the increase in temperature.
- Heating frees many more charge carriers. The increase in $n$ is much larger than the decrease in $\tau$, so $\rho$ falls.

**(3) For alloys like constantan, nichrome and manganin**
- The temperature coefficient of resistance $\alpha$ is **very small** $(\alpha \approx 0)$. So they are used to make **standard resistors**.
- For alloys: $T\uparrow$, $\rho\uparrow$ and conductivity $\downarrow$, but the change is very small. The graph is a nearly flat line that does not start from zero.

### 6.3 Temperature Graphs
- **Metals:** $T\uparrow$, $\rho\uparrow$, conductivity $\downarrow$. The graph is almost a straight line that rises, except at very low temperatures where it bends.
- **Alloys such as nichrome:** the line is nearly flat, because $\alpha$ is very small.
- **Semiconductors, insulators and electrolytes:** $T\uparrow$, $\rho\downarrow$, conductivity $\uparrow$. The curve falls steeply and then flattens.

### 6.4 Ohmic Conductors
> The conductors which **obey Ohm's law** are called **ohmic conductors**.

- For these, the **V–I graph is a straight line passing through the origin**.

### 6.5 Non-Ohmic Conductors
> The conductors which **do not obey Ohm's law** are called **non-ohmic conductors**.

- A non-ohmic situation may be of the following type:
  1. The V–I relationship is **not linear**. A good conductor behaves this way when a large current heats it.
  2. The V–I relationship **depends on the sign of V** for the same size of V, as in a p-n junction diode.
  3. The V–I relationship is **not unique**: more than one V gives the same current, as in **GaAs**.
  4. The V–I graph does **not pass through the origin**. A water voltameter needs a minimum voltage before current flows.
- **Examples:** water voltameter, thyristor, a p-n junction, etc.

### 7.1 Electromotive Force (emf)
> **Definition:** The **potential difference between the two electrodes of a cell when no current is flowing** is called its electromotive force (emf).

- It is denoted by $\mathcal{E}$.
- Unit: volt $(\text{V})$. In spite of its name, emf is **not a force**.
- If the positive electrode is at $V_1$ above the electrolyte and the negative electrode is at $V_2$ below it, then:

$$\mathcal{E} = V_1 - (-V_2)$$

$$\boxed{\mathcal{E} = V_1 + V_2}$$

### 7.2 Internal Resistance
> The **resistance offered by the electrolyte of a cell** to the flow of current between its two electrodes is called **internal resistance**.

- It is denoted by $r$.
- It depends on:
  1. Nature of electrolyte.
  2. Concentration of the electrolyte.
  3. Distance between electrodes $[d\uparrow,\ r\uparrow]$
  4. Temperature of electrolyte $[\text{temp}\uparrow,\ r\downarrow]$
  5. Area of electrode $[A\uparrow,\ r\downarrow]$

### 7.3 Terminal Potential Difference $(V)$
> The **potential difference across the terminals of a cell when a current is being drawn from it** is called its **terminal potential difference**.

- It is **less than the emf** while the cell is supplying current. The drop $Ir$ is lost inside the cell.

### 7.4 Relation between emf $(\mathcal{E})$, Terminal Potential Difference $(V)$ and Internal Resistance $(r)$

$$\boxed{V = \mathcal{E} - Ir}$$

- As $V = IR$ also, the current in the circuit is:

$$\boxed{I = \frac{\mathcal{E}}{R + r}}$$

- The current is maximum when $R = 0$:

$$\boxed{I_{max} = \frac{\mathcal{E}}{r}}$$

> **Note:** The terminal potential difference is less than the emf of the cell.
>
> **Exception:** charging of a cell.
>
> $$\boxed{V = \mathcal{E} + Ir} \qquad\qquad V > \mathcal{E}$$

**Finding the internal resistance from $\mathcal{E}$ and $V$**

$$I = \frac{\mathcal{E}}{R + r}$$

$$\text{By Ohm's law, } I = \frac{V}{R}$$

$$\therefore\quad \frac{\mathcal{E}}{R + r} = \frac{V}{R}$$

$$VR + Vr = \mathcal{E}R$$

$$V(R + r) = \mathcal{E}R$$

$$R + r = \frac{\mathcal{E}R}{V}$$

$$r = \frac{\mathcal{E}R}{V} - R$$

$$\boxed{r = R\left(\frac{\mathcal{E}}{V} - 1\right)}$$

### 7.5 Resistances in Series
> When a number of resistances are connected in series, their **equivalent resistance $(R_s)$ is equal to the sum of the individual resistances**.

$$\boxed{R_s = R_1 + R_2 + R_3 + \dots}$$

- Resistances in series have **the same current** but **different potential differences**.

### 7.6 Resistances in Parallel
> When a number of resistances are connected in parallel, the **reciprocal of their equivalent resistance $(R_p)$ is equal to the sum of the reciprocals of the individual resistances**.

$$\boxed{\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \dots}$$

- Resistances in parallel have **the same potential difference** but **different currents**. $R_p$ is smaller than the smallest resistance.
- For two resistances in parallel:

$$\boxed{R_p = \frac{R_1R_2}{R_1 + R_2}}$$

### 8.1 Kirchhoff's Laws
> These laws enable us to determine the current and voltages in different parts of an electrical circuit.

**First Law: Junction Rule**
- In an electric circuit, the algebraic sum of current at any junction is **zero**. Or, the sum of current **entering** the junction is equal to the sum of current **leaving** that junction.

$$\boxed{\sum I = 0}$$

- **Justification:** This law is based on the **law of conservation of charge**. In a steady current, charge does not collect at any junction.

**Second Law: Loop Rule**
- Around any loop of a network, the sum of changes in potential must be **zero**. Or, the algebraic sum of emfs in any loop of a circuit is equal to the sum of the product of current and resistance in it.

$$\boxed{\sum \Delta V = 0}$$

$$\boxed{\sum \mathcal{E} = \sum IR}$$

- **Justification:** This law is based on the **law of conservation of energy**.
**Sign rule while going around a loop**

- Through a cell from the **negative to the positive** terminal: $\Delta V = +\mathcal{E}$.
- Through a cell from the **positive to the negative** terminal: $\Delta V = -\mathcal{E}$.
- Through a resistor **along** the current: $\Delta V = -IR$.

- Through a resistor **opposite** to the current: $\Delta V = +IR$.

### 8.2 Combination of Cells: Cells in Series
> When the **negative terminal** of one cell is connected to the **positive terminal** of the other cell, and so on, the cells are said to be connected **in series**.

**Notes:**
1. The equivalent emf of a series combination of $n$ cells is equal to the **sum** of their individual emfs.

$$\mathcal{E}_{eq} = \mathcal{E}_1 + \mathcal{E}_2 + \mathcal{E}_3 + \dots + \mathcal{E}_n$$

2. The equivalent internal resistance of a series combination of $n$ cells is equal to the **sum** of their individual internal resistances.

$$r_{eq} = r_1 + r_2 + r_3 + \dots + r_n$$

3. If one of the cells, $\mathcal{E}_2$ say, is turned around **in opposition** to the other cells, its emf enters with a minus sign. Internal resistances still add.

$$\mathcal{E}_{eq} = \mathcal{E}_1 - \mathcal{E}_2 + \mathcal{E}_3 + \dots + \mathcal{E}_n$$

### 8.3 Cells in Parallel
> In this type of combination, the **positive poles of all the cells are connected to a common point** and the **negative poles to another common point**.

- For a parallel combination of $n$ cells:

$$\frac{\mathcal{E}_{eq}}{r_{eq}} = \frac{\mathcal{E}_1}{r_1} + \frac{\mathcal{E}_2}{r_2} + \dots + \frac{\mathcal{E}_n}{r_n}$$

$$\frac{1}{r_{eq}} = \frac{1}{r_1} + \frac{1}{r_2} + \dots + \frac{1}{r_n}$$

- For two cells in parallel:

$$\boxed{\mathcal{E}_{eq} = \frac{\mathcal{E}_1r_2 + \mathcal{E}_2r_1}{r_1 + r_2}, \qquad r_{eq} = \frac{r_1r_2}{r_1 + r_2}}$$

### 8.4 Condition for Maximum Current from a Series Combination of Cells

- Total emf of $n$ cells in series $= n\mathcal{E}$
- Total internal resistance of $n$ cells in series $= nr$
- Total resistance of circuit $= R + nr$
- The current in the circuit is:

$$I = \frac{\text{total emf}}{\text{total resistance}}$$

$$\boxed{I = \frac{n\mathcal{E}}{R + nr}}$$

**Special cases**

**Case (i): If $R \gg nr$, then**

$$\boxed{I = \frac{n\mathcal{E}}{R}}$$

*$n$ times the current $(\mathcal{E}/R)$ that can be drawn from one cell.*

**Case (ii): If $R \ll nr$, then**

$$I = \frac{n\mathcal{E}}{nr} = \frac{\mathcal{E}}{r}$$

$$\boxed{I = \frac{\mathcal{E}}{r}}$$

*The current given by a single cell.*

### 8.5 Condition for Maximum Current from a Parallel Combination of Cells

- Since all the $m$ internal resistances are connected in parallel, their equivalent resistance $R'$ is given by:

$$\frac{1}{R'} = \frac{1}{r} + \frac{1}{r} + \frac{1}{r} + \dots\ (m\ \text{terms}) = \frac{m}{r}$$

$$R' = \frac{r}{m}$$

- Total resistance in the circuit $= R + R' = R + \dfrac{r}{m}$
- Joining $m$ identical cells in parallel only makes a single cell of larger size with the same chemicals. So:
  - Total emf of parallel combination $=$ emf due to a single cell, which is $\mathcal{E}$.
- The current in the circuit is:

$$I = \frac{\mathcal{E}}{R + r/m}$$

$$\boxed{I = \frac{m\mathcal{E}}{mR + r}}$$

**Special cases**

**Case (i): If $R \ll \dfrac{r}{m}$, then**

$$\boxed{I = \frac{m\mathcal{E}}{r}} \quad\Rightarrow\quad m \text{ times the current due to a single cell.}$$

**Case (ii): If $R \gg \dfrac{r}{m}$, then**

$$\boxed{I = \frac{\mathcal{E}}{R}} \quad\Rightarrow\quad \text{current given by a single cell.}$$

### 8.6 Mixed Grouping of Cells
> In this type of combination, **$n$ identical cells are joined in series to make a row**, and **$m$ such rows are connected in parallel**.

- Total number of cells $= mn$
- Net emf of each row of $n$ cells in series $= n\mathcal{E}$
- Total internal resistance of each row $= nr$

- As $m$ such rows are connected in parallel, the total internal resistance $r'$ of the combination is given by:

$$\frac{1}{r'} = \frac{1}{nr} + \frac{1}{nr} + \dots\ (m\ \text{terms}) = \frac{m}{nr}$$

$$r' = \frac{nr}{m}$$

- Total resistance of circuit $= R + r' = R + \dfrac{nr}{m}$
- The current through the external resistance $R$ is:

$$I = \frac{\text{total emf}}{\text{total resistance}}$$

$$I = \frac{n\mathcal{E}}{R + \dfrac{nr}{m}}$$

$$\boxed{I = \frac{mn\mathcal{E}}{mR + nr}}$$

**Condition for maximum current**
- The current $I$ will be **maximum** if the denominator $(mR + nr)$ is **minimum**.
- Now,

$$mR + nr = \left(\sqrt{mR}\right)^2 + \left(\sqrt{nr}\right)^2$$

$$= \left(\sqrt{mR} - \sqrt{nr}\right)^2 + 2\sqrt{mR}\sqrt{nr}$$

- As a perfect square cannot be negative, $mR + nr$ will be **minimum** if:

$$\sqrt{mR} - \sqrt{nr} = 0$$

$$mR = nr$$

$$\boxed{R = \frac{nr}{m}}$$

- **Result:** External resistance $=$ total internal resistance of the cells.

### 9.1 Heating Effect of Current
> The **phenomenon of the production of heat in a resistor by the flow of an electric current through it** is called the **heating effect of current** or **Joule heating**.

- It is an **irreversible process**: heat is produced whichever way the current flows.
- The electric field speeds up the electrons. They lose this energy to the ions in collisions, so the ions vibrate more and the conductor becomes hot.

### 9.2 Joule's Law of Heating
> It states that the amount of heat $H$ produced in a resistor is:
> 1. Directly proportional to the **square of current** for a given $R$.
> 2. Directly proportional to the **resistance** $R$ for a given $I$.
> 3. Inversely proportional to the resistance $R$ for a given $V$.
> 4. Directly proportional to the **time** $t$ for which the current flows through the resistor.

Mathematically,

$$\boxed{H = VIt \ \text{joule} = I^2Rt \ \text{joule} = \frac{V^2t}{R} \ \text{joule}}$$

or

$$H = \frac{VIt}{4.18}\ \text{cal} = \frac{I^2Rt}{4.18}\ \text{cal} = \frac{V^2t}{4.18R}\ \text{cal}$$

### 9.3 Electric Power
> **Definition:** Electric power is the **rate at which an electric appliance converts electric energy into other forms of energy**. Or, it is the **rate at which work is done by a source of emf in maintaining an electric current through a circuit**.

$$P = \frac{W}{t}$$

$$P = \frac{Vq}{t}$$

$$\boxed{P = VI}$$

or,

$$\boxed{P = I^2R}$$

or,

$$\boxed{P = \frac{V^2}{R}}$$

- **SI unit of power** is the **watt**.

### 9.4 Watt, Kilowatt and kWh
- The power of an appliance is **one watt** if one ampere of current flows through it on applying a potential difference of 1 volt across it.

$$1\ \text{watt} = \frac{1\ \text{joule}}{1\ \text{second}} = 1\ \text{volt} \times 1\ \text{ampere}$$

$$1\ \text{W} = 1\ \text{J s}^{-1} = 1\ \text{V A}$$

- Or, $1\ \text{kilowatt (kW)} = 1000\ \text{W}$

- $1\ \text{kWh} = 1\ \text{unit (Board of Trade unit)}$

$$1\ \text{kWh} = 1000\ \text{W} \times 3600\ \text{s} = 3600000\ \text{W·s}$$

$$1\ \text{kWh} = 3.6\times10^{6}\ \text{W·s}$$

$$\boxed{1\ \text{kWh} = 3.6\times10^{6}\ \text{joule}}$$

### 9.5 Power Rating
> The **power rating** of an electrical appliance is the **electrical energy consumed per second** by the appliance when connected across the **marked voltage of the mains**.

$$P = \frac{V^2}{R}$$

$$P = I^2R$$

$$P = VI$$

### 9.6 Power Consumed by a Series Combination of Appliances

- Resistance of the three given bulbs:

$$R_1 = \frac{V^2}{P_1}, \qquad R_2 = \frac{V^2}{P_2}, \qquad R_3 = \frac{V^2}{P_3}$$

- As the bulbs are connected in series:

$$R = R_1 + R_2 + R_3$$

- If $P$ is the effective power of the combination, then:

$$\frac{V^2}{P} = \frac{V^2}{P_1} + \frac{V^2}{P_2} + \frac{V^2}{P_3}$$

$$\text{or,}\quad \boxed{\frac{1}{P} = \frac{1}{P_1} + \frac{1}{P_2} + \frac{1}{P_3}}$$

- Thus, for a **series combination of appliances**, the reciprocal of the effective power is equal to the sum of the reciprocals of the individual powers of the appliances.
- Clearly, when $N$ bulbs of the same power $P$ are connected in series:

$$\boxed{P_{eff} = \frac{P}{N}}$$

- As the bulbs are connected in series, the current $I$ through each bulb will be **the same**.
- The brightness of the three bulbs will be:

$$P_1' = I^2R_1, \qquad P_2' = I^2R_2, \qquad P_3' = I^2R_3$$

- As $R \propto \dfrac{1}{P}$, the **lowest wattage (power) bulb will have the maximum resistance** and will glow **maximum**.
- The current is the same in all bulbs and $P = I^2R$, so the bulb with the larger resistance uses more power.
  - $R\uparrow$; $P\uparrow$
  - Brightness $\propto$ power used.

### 9.7 Power Consumed by a Parallel Combination of Appliances

- Resistance of the three bulbs:

$$R_1 = \frac{V^2}{P_1}, \qquad R_2 = \frac{V^2}{P_2}, \qquad R_3 = \frac{V^2}{P_3}$$

- As the bulbs are connected in parallel, their effective resistance $R$ is given by:

$$\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}$$

- Multiplying both sides by $V^2$, we get:

$$\frac{V^2}{R} = \frac{V^2}{R_1} + \frac{V^2}{R_2} + \frac{V^2}{R_3}$$

$$\text{or,}\quad \boxed{P = P_1 + P_2 + P_3}$$

- Thus, for a **parallel combination of appliances**, the effective power is equal to the **sum of powers** of the individual appliances.
- If $N$ bulbs are connected in parallel:

$$\boxed{P_{eff} = NP}$$

- The brightness of the three bulbs will be:

$$P_1 = \frac{V^2}{R_1}, \qquad P_2 = \frac{V^2}{R_2}, \qquad P_3 = \frac{V^2}{R_3}$$

- The voltage is the same across all bulbs. The bulb with the **highest power rating** has the **minimum** resistance, so it glows with **maximum brightness**.
- Brightness $\propto$ power used.

### 9.8 Electric Energy
> The **total work done by the source of emf in maintaining an electric current in a circuit for a given time** is called the **electrical energy consumed** in the circuit.

- Electric energy:

$$W = P\cdot t$$

$$= VIt\ \text{joule} = I^2Rt\ \text{joule}$$

- **SI unit of electric energy** is the **joule $(\text{J})$**.

$$1\ \text{joule} = 1\ \text{volt} \times 1\ \text{ampere} \times 1\ \text{second} = 1\ \text{watt} \times 1\ \text{second}$$

### 9.9 Efficiency of a Source of emf

$$\eta = \frac{\text{output power}}{\text{input power}}$$

$$\eta = \frac{VI}{\mathcal{E}I} = \frac{V}{\mathcal{E}} = \frac{R}{R + r}$$

### 9.10 Maximum Power Theorem
> It states that the **output power of a source of emf is maximum when the external resistance in the circuit is equal to the internal resistance of the source**.

- Total current:

$$I = \frac{\text{total emf}}{\text{total resistance}} = \frac{\mathcal{E}}{R + r}$$

- Power output:

$$P = I^2R$$

$$P = \left(\frac{\mathcal{E}}{R + r}\right)^2R$$

$$\boxed{P = \frac{\mathcal{E}^2R}{(R + r)^2}}$$

- The power output will be **maximum when $R = r$**.

$$P = \frac{\mathcal{E}^2 r}{(r + r)^2} = \frac{\mathcal{E}^2 r}{(2r)^2}$$

$$P = \frac{\mathcal{E}^2 r}{4r^2} = \frac{\mathcal{E}^2}{4r}$$

$$\boxed{P_{max} = \frac{\mathcal{E}^2}{4r}}$$

- At maximum power $R = r$, so the efficiency is only $\dfrac{r}{r + r} = 50\%$.

### 10.1 Wheatstone Bridge
> **Definition:** A Wheatstone bridge is an arrangement of four resistances $P$, $Q$, $R$ and $S$ joined to form a quadrilateral $ABCD$, with a **battery between A and C** and a **sensitive galvanometer between B and D**. The resistances are adjusted so that **no current flows through the galvanometer**. The bridge is then said to be **balanced**.

- In the balanced condition:

$$\boxed{\frac{P}{Q} = \frac{R}{S}}$$

- Knowing any three resistances, the fourth can be computed.

### 10.2 Proof of the Balanced Condition
- In loop ABDA, $\Delta V = 0$:

$$I_1P + I_gG - I_2R = 0$$

- In a balanced bridge, $I_g = 0$:

$$I_1P = I_2R \qquad \text{..... (1)}$$

- At B the current $I_g$ goes into the galvanometer, so $Q$ carries $I_1 - I_g$ and $S$ carries $I_2 + I_g$. In loop BCDB:

$$(I_1 - I_g)Q - (I_2 + I_g)S - I_gG = 0$$

- In balance, $I_g = 0$:

$$I_1Q - I_2S = 0$$

$$I_1Q = I_2S \qquad \text{..... (2)}$$

- Divide (1) by (2):

$$\frac{I_1P}{I_1Q} = \frac{I_2R}{I_2S}$$

$$\boxed{\frac{P}{Q} = \frac{R}{S}} \qquad \text{proved.}$$

### 10.3 Problem: Resistance of a Heating Element at a Given Temperature
**Question:** At room temperature $(27.0\,^{\circ}\text{C})$ the resistance of a heating element is $100\ \Omega$. What is the temperature of the element if the resistance is found to be $117\ \Omega$? Given that the temperature coefficient of the material of the resistor is $1.70\times10^{-4}\ ^{\circ}\text{C}^{-1}$.

**Solution**

- Given:
  - $t_1 = 27\,^{\circ}\text{C} = 273 + 27 = 300\ \text{K}$
  - $R_1 = 100\ \Omega$
  - $R_2 = 117\ \Omega$
  - $\alpha = 1.70\times10^{-4}\ ^{\circ}\text{C}^{-1}$
  - $t_2 = ?$

- We know that:

$$\alpha = \frac{R_2 - R_1}{R_1(t_2 - t_1)}$$

$$t_2 - t_1 = \frac{R_2 - R_1}{R_1\times\alpha}$$

$$t_2 - 300 = \frac{117 - 100}{100\times1.70\times10^{-4}}$$

$$t_2 - 300 = \frac{17}{1.70\times10^{-2}} = 1000$$

$$t_2 = 1300\ \text{K} = 1300 - 273$$

$$\boxed{t_2 = 1027\,^{\circ}\text{C}}$$

### 10.4 Problem: Temperature Coefficient of Resistivity of Silver
**Question:** A silver wire has a resistance of $2.1\ \Omega$ at $27.5\,^{\circ}\text{C}$, and a resistance of $2.7\ \Omega$ at $100\,^{\circ}\text{C}$. Determine the temperature coefficient of resistivity of silver.

**Solution**

- Given:
  - $R_1 = 2.1\ \Omega$, $\quad t_1 = 27.5\,^{\circ}\text{C} = 27.5 + 273 = 300.5\ \text{K}$
  - $R_2 = 2.7\ \Omega$, $\quad t_2 = 100\,^{\circ}\text{C} = 100 + 273 = 373\ \text{K}$
  - $\alpha = ?$

- We know that:

$$\alpha = \frac{R_2 - R_1}{R_1(t_2 - t_1)}$$

$$\alpha = \frac{2.7 - 2.1}{2.1(373 - 300.5)}$$

$$\alpha = \frac{0.6}{2.1\times72.5}$$

$$\alpha = \frac{0.6}{152.25}$$

$$\boxed{\alpha = 0.00394\ ^{\circ}\text{C}^{-1}}$$

### 10.5 Problem: Steady Temperature of a Nichrome Heating Element
**Question:** A heating element using nichrome connected to a 230 V supply draws an initial current of 3.2 A, which settles after a few seconds to a steady value of 2.8 A. What is the steady temperature of the heating element if the room temperature is $27.0\,^{\circ}\text{C}$? Temperature coefficient of resistance of nichrome averaged over the temperature range involved is $1.70\times10^{-4}\ ^{\circ}\text{C}^{-1}$.

**Solution**

- Given:
  - $V = 230\ \text{V}$
  - $I_1 = 3.2\ \text{A}$
  - $I_2 = 2.8\ \text{A}$
  - $t_1 = 27\,^{\circ}\text{C} = 300\ \text{K}$
  - $\alpha = 1.70\times10^{-4}\ ^{\circ}\text{C}^{-1}$
  - $t_2 = ?$

- Resistances:

$$R_1 = \frac{V}{I_1} = \frac{230}{3.2}$$

$$R_2 = \frac{V}{I_2} = \frac{230}{2.8}$$

- We know that:

$$\alpha = \frac{R_2 - R_1}{R_1(t_2 - t_1)}$$

$$t_2 - t_1 = \frac{R_2 - R_1}{R_1\times\alpha}$$

$$t_2 - t_1 = \frac{\dfrac{230}{2.8} - \dfrac{230}{3.2}}{\dfrac{230}{3.2}\times1.7\times10^{-4}}$$

$$t_2 - t_1 = \frac{\dfrac{3.2}{2.8} - 1}{1.7\times10^{-4}}$$

$$t_2 - t_1 = \frac{\dfrac{8}{7} - 1}{1.7\times10^{-4}}$$

$$t_2 - t_1 = \frac{1}{7\times1.7\times10^{-4}} = \frac{10^{4}}{11.9}$$

$$t_2 - t_1 = 840$$

$$t_2 = 840 + 300 = 1140\ \text{K}$$

$$\boxed{t_2 = 1140 - 273 = 867\,^{\circ}\text{C}}$$

### 10.6 Problem: Maximum Current from a Storage Battery
**Question:** The storage battery of a car has an emf of 12 V. If the internal resistance of the battery is $0.4\ \Omega$, what is the maximum current that can be drawn from the battery?

**Solution**

- Given:
  - $\mathcal{E} = 12\ \text{V}$
  - $r = 0.4\ \Omega$
  - $I_{max} = ?$

- We know that:

- The current is maximum when the external resistance is zero:

$$I_{max} = \frac{\mathcal{E}}{r} = \frac{12\ \text{V}}{0.4\ \Omega}$$

$$\boxed{I_{max} = 30\ \text{A}}$$

### 10.7 Problem: Resistance and Terminal Voltage of a Battery
**Question:** A battery of emf 10 V and internal resistance $3\ \Omega$ is connected to a resistor. If the current in the circuit is 0.5 A, what is the resistance of the resistor? What is the terminal voltage of the battery when the circuit is closed?

**Solution**

- Given:
  - $\mathcal{E} = 10\ \text{V}$
  - $r = 3\ \Omega$
  - $I = 0.5\ \text{A}$
  - $R = ?$
  - $V = ?$

- We know that:

$$I = \frac{\mathcal{E}}{R + r}$$

$$R = \left(\frac{\mathcal{E}}{I}\right) - r$$

$$= \left(\frac{10}{0.5}\right) - 3 = 20 - 3 = 17\ \Omega$$

- Terminal voltage:

$$V = IR$$

$$= 0.5\ \text{A}\times17\ \Omega$$

$$\boxed{V = 8.5\ \text{V}}$$

### 10.8 Problem: Terminal Voltage of a Storage Battery during Charging
**Question:** A storage battery of emf 8.0 V and internal resistance $0.5\ \Omega$ is being charged by a 120 V DC supply using a series resistor of $15.5\ \Omega$. What is the terminal voltage of the battery during charging? What is the purpose of having a series resistor in the charging circuit?

**Solution**

- Given:
  - $\mathcal{E} = 8\ \text{V}$
  - $r = 0.5\ \Omega$
  - $R = 15.5\ \Omega$
  - Supply voltage $= 120\ \text{V}$
  - $V = ?$

- The supply works against the battery, so net emf $= 120 - 8 = 112\ \text{V}$
- Total resistance $= 15.5 + 0.5 = 16\ \Omega$
- Current:

$$I = \frac{\text{total emf}}{\text{total resistance}} = \frac{112}{16} = 7\ \text{A}$$

- Now,

$$V = \mathcal{E} + Ir \qquad \text{(charging)}$$

$$= 8 + 7\times0.5$$

$$= 8 + 3.5$$

$$\boxed{V = 11.5\ \text{V}}$$

- **Purpose of the series resistor:** it limits the current drawn from the 120 V supply. Without it the current would be dangerously high.
`;
