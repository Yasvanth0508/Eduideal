/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Basis of Classification

On the basis of the relative values of **electrical conductivity** ($\sigma$) and **resistivity** ($\rho$), solids are broadly classified as metals, semiconductors and insulators.

$$\boxed{\rho = \frac{1}{\sigma}}$$

### 1.2 Metals

- Metals have very **low resistivity** (or high conductivity).

$$\rho \sim 10^{-2} - 10^{-8}\ \Omega\,\text{m}$$

$$\sigma \sim 10^{2} - 10^{8}\ \text{S m}^{-1}$$

### 1.3 Semiconductors

- Semiconductors have a resistivity or conductivity **intermediate** to metals and insulators.

$$\rho \sim 10^{-5} - 10^{6}\ \Omega\,\text{m}$$

$$\sigma \sim 10^{5} - 10^{-6}\ \text{S m}^{-1}$$

### 1.4 Insulators

- Insulators have **high resistivity** (or low conductivity).

$$\rho \sim 10^{11} - 10^{19}\ \Omega\,\text{m}$$

$$\sigma \sim 10^{-11} - 10^{-19}\ \text{S m}^{-1}$$

> **Note:** These values show only the order of magnitude. Some materials lie outside these ranges.

### 2.1 Energy Bands

In a single atom every electron has a definite energy level. In a solid the atoms are very close together, and the electrons of the same orbit have slightly **different energy levels**.

> **Definition:** The group of these closely spaced energy levels is known as an **energy band**.

### 2.2 Valence Band

> **Definition:** The energy band which contains the energy levels of the **valence electrons** is known as the **valence band**.

- At absolute zero it is the **highest band that is filled** with electrons in a semiconductor.
- Its highest energy level is marked $E_V$.

### 2.3 Conduction Band

Some valence electrons gain energy, break away from their bonds and become **free electrons** which conduct current. They are known as **conduction electrons**. In a semiconductor this happens even at room temperature.

> **Definition:** The energy band which contains the energy levels of these free electrons is known as the **conduction band**. It lies above the valence band.

- Its lowest energy level is marked $E_C$.

### 2.4 Energy Gap

> **Definition:** The gap between the top of the valence band and the bottom of the conduction band is called the **energy gap** or **energy band gap** ($E_g$).

$$\boxed{E_g = E_C - E_V}$$

- No electron can have an energy inside this gap in a pure crystal.
- To become free, a valence electron must receive at least the energy $E_g$.

### 3.1 Position of the Energy Bands

The energy of the electrons increases upwards. The valence band lies below, the conduction band lies above, and the energy gap is between them. The size of the gap decides whether a solid is a metal, a semiconductor or an insulator.

### 3.2 Metals

- The conduction band and the valence band **overlap**, or the conduction band is partly filled.

$$E_g \approx 0$$

- Many electrons are free to move, so metals conduct very well.
- **Examples:** Cu, Ag, Al

### 3.3 Insulators

- The valence band is full, the conduction band is empty, and the energy gap is **large**.

$$E_g > 3\ \text{eV}$$

- The heat at room temperature cannot lift electrons across this gap.
- **Examples:** rubber, wood, plastic, diamond ($E_g = 5.4$ eV)

### 3.4 Semiconductors

- The energy gap is **small**.

$$E_g < 3\ \text{eV}$$

- At room temperature some electrons gain enough energy to cross the gap.
- **Examples:** Ge, Si

> **Note:** At very low temperature a pure semiconductor does not conduct. When the temperature increases, it **starts conducting**, and its resistance decreases.

### 4.1 Classification on the Basis of Purity

On the basis of purity, semiconductors are of two types:

1. **Intrinsic** semiconductor (pure)
2. **Extrinsic** semiconductor (with added impurity)

### 4.2 Intrinsic Semiconductor

> **Definition:** A **pure** semiconductor is known as an **intrinsic semiconductor**.

- **Examples:** pure Ge, pure Si
- Number of free electrons = number of holes:

$$\boxed{n_e = n_h = n_i}$$

Here $n_i$ is the **intrinsic carrier concentration**.

- The net charge of the crystal is **zero**.
- Electrons and holes carry the current in **equal numbers**. So there are no majority or minority carriers.
- The total current is the sum of the electron current and the hole current:

$$I = I_e + I_h$$

- They have **low conductivity** at room temperature.

### 4.3 Crystal of a Pure Semiconductor

- Every Si or Ge atom has **four valence electrons**. It shares them with its four neighbours and forms four **covalent bonds**.
- At absolute zero all bonds are complete, and there are no free electrons. The crystal behaves like an insulator.
- When the temperature rises, some bonds **break**. Each broken bond gives one **free electron** and leaves an empty place called a **hole**.

> **Definition:** A **hole** is the vacancy left by an electron in a bond. It behaves like a particle with a **positive charge** $+e$.

- An electron of a neighbouring bond can jump into the hole. Then the hole appears at the neighbour's place. In this way holes move through the crystal.
- In an electric field, free electrons move towards the positive terminal and holes towards the negative terminal.

### 4.4 Energy Band Diagram of an Intrinsic Semiconductor

At absolute zero the valence band is completely filled and the conduction band is empty. At a higher temperature some electrons are in the conduction band, and the **same number of holes** is in the valence band.

- $E_g = 0.72$ eV for Ge
- $E_g = 1.1$ eV for Si

### 5.1 Extrinsic Semiconductor

> **Definition:** A semiconductor made by **adding a suitable impurity** to a pure semiconductor is called an **extrinsic semiconductor**.

- Its conductivity is **much higher** than that of the pure semiconductor.

These are of two types:

1. **p-type** semiconductor
2. **n-type** semiconductor

### 5.2 Crystal of a Doped Semiconductor

**With a pentavalent atom (As, Sb, P):** Four of its five valence electrons form bonds with the four Si neighbours. The fifth electron is only weakly bound and becomes free very easily. The atom is called a **donor**, because it **gives one free electron**.

**With a trivalent atom (B, Al, In):** Its three valence electrons form three bonds. In the fourth bond one electron is missing. The atom is called an **acceptor**, because it **creates a hole** which can accept an electron.

### 5.3 Doping

> **Definition:** The process of adding a **small amount of a suitable impurity** to a pure semiconductor to increase its conductivity is called **doping**.

- The added atoms are called **dopants**. Only a few atoms in one million are replaced.
- The dopant atom should have nearly the **same size** as the atoms of the semiconductor, so that the crystal is not distorted.
- In thermal equilibrium the number of electrons and holes always follows the rule:

$$\boxed{n_e\,n_h = n_i^{2}}$$

**Example**

**Question:** A pure Si crystal has $5 \times 10^{28}$ atoms per m³. It is doped with 1 ppm of pentavalent As. Find the number of electrons and holes. Given $n_i = 1.5 \times 10^{16}\ \text{m}^{-3}$.

**Solution:** One atom in one million is a donor.

$$n_e \approx N_D = \frac{5 \times 10^{28}}{10^{6}} = 5 \times 10^{22}\ \text{m}^{-3}$$

$$n_h = \frac{n_i^{2}}{n_e} = \frac{2.25 \times 10^{32}}{5 \times 10^{22}} = 4.5 \times 10^{9}\ \text{m}^{-3}$$

### 5.4 Fermi Level

> **Definition:** The **highest energy level that is occupied** by electrons at **absolute zero** temperature is known as the **Fermi level**.

- In a pure semiconductor the Fermi level lies near the **middle** of the energy gap.
- In an **n-type** semiconductor it lies nearer to the **conduction band**.
- In a **p-type** semiconductor it lies nearer to the **valence band**.

### 6.1 P-type Semiconductor

> **Definition:** When a **trivalent** impurity is added to a pure semiconductor, the semiconductor so formed is known as a **p-type semiconductor**.

- It is also known as an **acceptor type** semiconductor.
- The impurity atoms form an **acceptor level** ($E_A$) slightly **above the valence band**.
- An electron of the valence band needs only a very small energy to jump to this level. It leaves a hole behind.

The energy needed to create a hole is about:

- $0.045$ eV in Si, instead of $1.1$ eV
- $0.01$ eV in Ge, instead of $0.72$ eV

**Properties:**

- Number of holes $\gg$ number of electrons, $n_h \gg n_e$.
- **Majority** charge carriers are **holes**. Minority charge carriers are electrons.
- The net charge of the crystal is **zero**.
- **Examples:** Si doped with Al, Ge doped with In

### 6.2 N-type Semiconductor

> **Definition:** When a **pentavalent** impurity is added to a pure semiconductor, the semiconductor so formed is known as an **n-type semiconductor**.

- It is also known as a **donor type** semiconductor.
- The impurity atoms form a **donor level** ($E_D$) slightly **below the conduction band**.
- An electron of this level needs only a very small energy to jump into the conduction band.

The energy needed to set the fifth electron free is about:

- $0.045$ eV in Si
- $0.01$ eV in Ge

**Properties:**

- Number of electrons $\gg$ number of holes, $n_e \gg n_h$.
- **Majority** charge carriers are **electrons**. Minority charge carriers are holes.
- The net charge of the crystal is **zero**.
- **Examples:** Si doped with P, Ge doped with Sb

> **Note:** With the same amount of doping, a p-type semiconductor conducts **less** than an n-type semiconductor, because holes move more slowly than free electrons.

### 7.1 P-N Junction

> **Definition:** The boundary between a **p-type** and an **n-type** region in **one single crystal** is called a **p-n junction**.

A p-n junction cannot be made by pressing two pieces together, because their surfaces never touch at every atom. A part of a p-type wafer is changed into n-type by adding donor atoms.

### 7.2 Formation of Depletion Region

The p-side has many holes and the n-side has many free electrons. Due to this difference in concentration:

- **holes diffuse** from the p-side to the n-side (p → n), and
- **electrons diffuse** from the n-side to the p-side (n → p).

Near the junction electrons and holes meet and recombine. The fixed ions are left behind:

- **negative** acceptor ions on the **p-side**
- **positive** donor ions on the **n-side**

> **Definition:** This space charge region on both sides of the junction is known as the **depletion region**.

- The depletion region has **no free charge carriers**.
- Its width is about one-tenth of a micrometre, that is about $10^{-7}$ m.
- The ions produce an electric field from the n-side to the p-side. This field pushes minority carriers across the junction. This motion is called **drift**.
- In equilibrium the **diffusion current is equal to the drift current**, so there is no net current.

### 7.3 Potential Barrier

> **Definition:** The potential difference developed across the depletion region is called the **potential barrier** or **barrier potential** ($V_B$).

- It **stops further diffusion** of the majority carriers from both sides.
- Its value depends on the material: about **0.7 V for Si** and **0.3 V for Ge**.
- The electric field in a depletion region of width $d$ is:

$$\boxed{E = \frac{V_B}{d}}$$

### 7.4 Unbiased P-N Junction Diode

A p-n junction with metal contacts at both ends is called a **p-n junction diode**. It has two terminals. Without a battery it is **unbiased**, and no current flows.

**Symbol:** A triangle and a bar. The triangle points from the p-side to the n-side. This is the direction of the conventional current in forward bias.

### 8.1 Biasing

> **Definition:** Connecting a p-n junction diode to a **battery** is called **biasing**.

### 8.2 Forward Biasing of P-N Junction Diode

The **positive terminal** of the battery is connected to the **p-side** and the **negative terminal** to the **n-side**.

Think of the barrier as a **hill** in the middle of the junction.

1. The battery pushes from both sides against the barrier and makes the hill **lower**.
2. The depletion region becomes **narrower**.
3. If the voltage is greater than the barrier potential, electrons from the n-side cross easily to the p-side, and holes from the p-side cross easily to the n-side.
4. This movement of charges is a **large current** through the diode.

The height of the barrier becomes:

$$\boxed{V_{\text{eff}} = V_B - V}$$

**Case I: if $V < V_B$**

- Most holes and electrons are not able to cross the depletion region.
- Only a very small current flows, so we say that the diode does **not conduct**.

**Case II: if $V \geq V_B$**

- Holes and electrons are able to cross the depletion region, and a **large current** flows, usually some mA.
- The diode **conducts**. The rest of the voltage drops across the series resistance $R$:

$$\boxed{I = \frac{V - V_B}{R}}$$

> **Note:** In forward bias the **resistance of the diode is small**.

### 8.3 Reverse Biasing of P-N Junction Diode

The **positive terminal** of the battery is connected to the **n-side** and the **negative terminal** to the **p-side**.

- The battery **pulls** electrons and holes **away from the junction**.
- The depletion region becomes **wider** and the barrier becomes higher:

$$\boxed{V_{\text{eff}} = V_B + V}$$

- The majority carriers cannot cross. Only a **tiny current** (some μA) flows due to the **minority carriers**.

> **Note:** In reverse bias the **resistance of the diode is very large**.

### 9.1 V-I Characteristic Graph

> **Definition:** The graph between the **voltage across a diode** and the **current through it** is called its **V-I characteristic**.

- Forward voltage and forward current (in mA) are drawn in the positive direction.
- Reverse voltage and reverse current (in μA) are drawn in the negative direction.
- The leakage current of a small diode is less than about 20 μA for silicon and 50 μA for germanium.

### 9.2 Description of the V-I Characteristic

**1. Forward Bias**

- At first the current is very small.
- When the forward voltage becomes greater than the barrier potential (about 0.7 V for Si, 0.3 V for Ge), the current increases **exponentially**.

> **Definition:** The forward voltage beyond which the current increases rapidly is called the **knee voltage**, threshold voltage or cut-in voltage.

**2. Reverse Bias**

- A very small current, called the **reverse saturation current** ($I_s$), flows due to the minority carriers.
- This current is almost **independent of the reverse voltage** until the breakdown voltage is reached.

> **Definition:** The reverse voltage at which the current increases **abruptly** is called the **reverse breakdown voltage** ($V_{br}$).

**3. Breakdown Region**

- Beyond the breakdown voltage the current increases sharply even for a small increase in voltage.
- This can **damage the diode** if the current is not limited.

**Dynamic resistance:** The ratio of a small change in voltage to the small change in current is called the **dynamic resistance** of the diode.

$$\boxed{r_d = \frac{\Delta V}{\Delta I}}$$

> **Summary:** The diode allows a large current only when it is **forward biased above the knee voltage**.

### 10.1 Rectifier

> **Definition:** A device which converts **alternating current into direct current** is called a **rectifier**.

**Principle:** A p-n junction diode conducts in **forward bias** and does not conduct in **reverse bias**. So it lets the current flow in one direction only.

### 10.2 Types of Rectifier

1. **Half wave** rectifier
2. **Full wave** rectifier

### 10.3 Half Wave Rectifier

> **Definition:** A rectifier which gives an output only for **one half cycle** of the input is called a **half wave rectifier**.

**Construction:** The AC supply is connected to the primary coil of a transformer. **One diode** and the load resistance $R_L$ are connected in series with the secondary coil AB.

**Working:**

- In the **positive half cycle** end A is positive. The diode is forward biased, and current flows through $R_L$. The output voltage follows the input voltage.
- In the **negative half cycle** end A is negative. The diode is reverse biased and blocks the current. The output voltage is zero.

**Output:** a series of positive half cycles with gaps between them, called **pulsating DC**. For an ideal diode the average output voltage is:

$$\boxed{V_{dc} = \frac{V_m}{\pi}}$$

- **Advantages:** simple circuit, low cost
- **Disadvantages:** low efficiency, pulsating output with gaps

### 10.4 Full Wave Rectifier

> **Definition:** A rectifier which gives an output for **both half cycles** of the input is called a **full wave rectifier**.

**Construction:** The secondary coil of the transformer has a **centre tap**. **Two diodes** $D_1$ and $D_2$ are connected to its ends A and B. The load resistance $R_L$ is connected between the common end of the diodes and the centre tap.

**Working:**

- In the **positive half cycle** end A is positive and end B is negative with respect to the centre tap. $D_1$ is forward biased and conducts. $D_2$ is reverse biased and blocks.
- In the **negative half cycle** end A is negative and end B is positive. Now $D_2$ conducts and $D_1$ blocks.
- In both half cycles the current flows through $R_L$ in the **same direction**.

For ideal diodes the average output voltage is:

$$\boxed{V_{dc} = \frac{2V_m}{\pi}}$$

Here $V_m$ is the peak voltage between one end of the coil and the centre tap.

**Frequency of the output** for an input of frequency $f$:

- Half wave rectifier: $f_{out} = f$
- Full wave rectifier: $f_{out} = 2f$

**Advantages over the half wave rectifier:**

- Higher efficiency
- Higher DC output voltage
- No gaps in the output

**Disadvantage:** more components are required.

### 10.5 Efficiency and Filtering

> **Definition:** The ratio of the **DC power in the load** to the **AC power taken from the supply** is called the **efficiency** of a rectifier.

- Maximum efficiency of the half wave rectifier: **40.6%**
- Maximum efficiency of the full wave rectifier: **81.2%**

**Filter:** The pulsating DC can be changed into nearly **steady DC** by a filter circuit.

- A **capacitor** is connected **parallel** to the load. It is charged when the voltage rises and gives its charge to the load when the voltage falls.
- An **inductor** can be connected in **series** with the load.
- The voltage falls slowly when the **time constant** $\tau = R_L C$ is large. So a filter uses a large capacitor.

$$\boxed{\tau = R_L C}$$
`;
