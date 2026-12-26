/** Lesson text. Every value is checked against the NCERT Class 12 Physics textbook. */
export default String.raw`
### 1.1 Representation of an Element

A nucleus is written with the symbol of the element and two numbers:

$$\boxed{^{A}_{Z}\text{X}}$$

| Symbol | Name | Meaning |
|---|---|---|
| $X$ | Element | Chemical symbol, for example C or Au |
| $Z$ | Atomic number | Number of protons |
| $A$ | Mass number | Number of protons + number of neutrons |

- **Atomic number** = number of protons = number of electrons in a neutral atom
- **Mass number** = number of protons + number of neutrons

$$\boxed{N = A - Z}$$

Here $N$ is the **number of neutrons**.

**Example:** The gold nucleus $^{197}_{79}\text{Au}$ has 79 protons and $197 - 79 = 118$ neutrons.

> **Common mistake:** The mass number $A$ is a whole number, because it counts particles. The **atomic mass** is a measured mass in the unit u. It is close to $A$, but not exactly equal to it.

### 1.2 Protons, Neutrons and Nucleons

> **Definition:** A proton or a neutron is called a **nucleon**. A nucleus with mass number $A$ has $A$ nucleons.

| Particle | Charge | Mass |
|---|---|---|
| Proton | $+e$ | $1.00727$ u |
| Neutron | $0$ | $1.00866$ u |
| Electron | $-e$ | $0.00055$ u |

- The nucleus contains more than **99.9 %** of the mass of the atom.
- **James Chadwick** discovered the neutron in **1932**. He bombarded beryllium with alpha particles. A neutral radiation came out, which could knock protons out of light nuclei.
- From the conservation of energy and momentum he found that the new particle has nearly the **same mass as the proton**.
- A free neutron is unstable. It decays into a proton, an electron and an antineutrino. Inside a stable nucleus it does not decay.

### 2.1 Isotopes

> **Definition:** The atoms of an element which have the **same atomic number** but **different mass numbers** are called **isotopes**.

**Examples:**

1. $^{12}_{6}\text{C},\ ^{13}_{6}\text{C},\ ^{14}_{6}\text{C}$
2. $^{16}_{8}\text{O},\ ^{17}_{8}\text{O},\ ^{18}_{8}\text{O}$
3. $^{206}_{82}\text{Pb},\ ^{207}_{82}\text{Pb},\ ^{208}_{82}\text{Pb}$

- Isotopes have the same number of protons and electrons, so their **chemical behaviour is the same**.
- Only the number of neutrons is different.

**Average atomic mass:** Most elements are a mixture of isotopes. Chlorine has 75.4 % atoms of 34.98 u and 24.6 % atoms of 36.98 u.

$$M = \frac{75.4 \times 34.98 + 24.6 \times 36.98}{100} = 35.47\ \text{u}$$

### 2.2 Isotones

> **Definition:** The atoms whose nuclei contain the **same number of neutrons** but different numbers of protons are called **isotones**.

**Example:** $^{12}_{5}\text{B}$ and $^{13}_{6}\text{C}$

| Element | Number of neutrons $(A-Z)$ | Result |
|---|---|---|
| $^{12}_{5}\text{B}$ | $12-5$ | 7 neutrons |
| $^{13}_{6}\text{C}$ | $13-6$ | 7 neutrons |

- Both have 7 neutrons, so they are isotones.
- Another example is $^{198}_{80}\text{Hg}$ and $^{197}_{79}\text{Au}$. Both have 118 neutrons.

### 2.3 Isobars

> **Definition:** The atoms which have the **same mass number** but **different atomic numbers** are called **isobars**.

**Examples:**

- $^{3}_{1}\text{H}$ and $^{3}_{2}\text{He}$
- $^{14}_{6}\text{C}$ and $^{14}_{7}\text{N}$
- $^{7}_{3}\text{Li}$ and $^{7}_{4}\text{Be}$

Isobars are atoms of different elements, so their **chemical behaviour is different**.

> **Remember:** Iso**topes** have the same number of protons, iso**bars** the same mass number, and iso**tones** the same number of neutrons.

### 2.4 Nuclide

> **Definition:** A **nuclide** is one kind of nucleus with a definite number of protons $Z$ and a definite number of neutrons $N$. It is written as $^{A}_{Z}\text{X}$.

In some light nuclides the atomic number is **equal to the number of neutrons**, $Z = N$. Examples are $^{12}_{6}\text{C}$ and $^{16}_{8}\text{O}$.

**Calculation for $^{12}_{6}\text{C}$:**

- Atomic number $Z = 6$
- Mass number $A = 12$
- Number of neutrons $N = 12 - 6 = 6$

So here the atomic number is equal to the number of neutrons.

> **Note:** Every kind of nucleus is a nuclide, not only those with $Z = N$. Gold $^{197}_{79}\text{Au}$ is also a nuclide.

### 3.1 Atomic Mass Unit

> **Definition:** One **atomic mass unit** (1 u or 1 amu) is $\frac{1}{12}$ of the mass of one atom of carbon-12.

$$1\ \text{u} = \frac{1.992647 \times 10^{-26}}{12}\ \text{kg}$$

$$\boxed{1\ \text{u} = 1.660539 \times 10^{-27}\ \text{kg} \approx \frac{5}{3} \times 10^{-24}\ \text{g}}$$

- Atoms are far too light for the kilogram. In the unit u their masses are easy numbers.
- A **mass spectrometer** measures the masses of atoms very accurately.

### 3.2 Size of the Nucleus

- The nucleus is very small compared with the whole atom. Its radius is about $10^{4}$ times smaller.
- If an atom were as large as a **classroom**, its nucleus would be as small as a **pinhead**.
- Nuclear sizes are measured in **femtometres**: $1\ \text{fm} = 10^{-15}\ \text{m}$.
- Experiments show that the **volume of the nucleus is directly proportional to the mass number**.

**Derivation:**

$$V \propto A$$

$$\frac{4}{3}\pi R^{3} \propto A$$

$$R^{3} \propto A$$

$$R \propto A^{1/3}$$

$$\boxed{R = R_0\,A^{1/3}}$$

Where:

- $R$ = radius of the nucleus
- $A$ = mass number
- $R_0$ = constant of proportionality, called the **empirical constant**

$$R_0 = 1.2 \times 10^{-15}\ \text{m} = 1.2\ \text{fm}$$

> **Note:** Some books use $R_0 = 1.1 \times 10^{-15}$ m. The value depends a little on the method of measurement. NCERT uses 1.2 fm.

**Example:** For gold with $A = 197$:

$$R = 1.2 \times 197^{1/3} = 1.2 \times 5.82 = 7.0\ \text{fm}$$

### 4.1 Nuclear Density

A nucleus with mass number $A$ has the mass $mA$. Here $m$ is the average mass of a nucleon.

$$\rho = \frac{mA}{\frac{4}{3}\pi R^{3}}$$

Substituting $R = R_0 A^{1/3}$:

$$\rho = \frac{mA}{\frac{4}{3}\pi R_0^{3} A}$$

$$\boxed{\rho = \frac{3m}{4\pi R_0^{3}}}$$

> **Note:** The mass number $A$ cancels. So nuclear density is **independent of the mass number**. It is nearly the same for all nuclei.

$$\rho \approx 2.3 \times 10^{17}\ \text{kg m}^{-3}$$

- Water has only $10^{3}\ \text{kg m}^{-3}$. Ordinary matter is mostly empty space.
- A **neutron star** has a density comparable to that of a nucleus.

### 4.2 Nuclear Stability

- The stability of a nucleus depends on the **ratio of neutrons to protons**.
- For **light nuclei** ($Z < 20$) a roughly **equal number** of protons and neutrons gives stability. The ratio is about 1 : 1.
- For **heavier nuclei** more neutrons than protons are needed. The ratio increases to about **3 : 2**.

**Why?** All protons repel each other. Extra neutrons add nuclear attraction without adding any repulsion.

> **Note:** Only about 10 % of all known isotopes are stable.

### 4.3 Radioactivity

An unstable nucleus changes by itself and gives out radiation.

> **Definition:** The phenomenon in which an unstable nucleus undergoes a decay is called **radioactivity**. **A. H. Becquerel** discovered it in **1896**.

| Decay | What comes out | Change of the nucleus |
|---|---|---|
| Alpha ($\alpha$) | Helium nucleus $^{4}_{2}\text{He}$ | $Z$ falls by 2, $A$ falls by 4 |
| Beta ($\beta$) | Electron or positron | $Z$ changes by 1, $A$ stays the same |
| Gamma ($\gamma$) | Photon of high energy | $Z$ and $A$ stay the same |

### 5.1 Valley of Stability

Draw the **number of neutrons** $N$ against the **number of protons** $Z$. All stable nuclei lie in a narrow band. This band is called the **valley of stability**.

- For light nuclei the band follows the line $N = Z$.
- For heavy nuclei the band lies **above** the line $N = Z$, because more neutrons are needed.
- Nuclei outside the band have too many neutrons or too many protons. They are **unstable** and decay towards the band.

### 5.2 Nuclear Binding Energy

> **Definition:** The energy needed to separate a nucleus completely into its protons and neutrons is called its **binding energy** ($E_b$).

- The **same energy is released** when the separate nucleons come together and form the nucleus.
- When nucleons form a nucleus, they lose some mass. The lost mass appears as the binding energy.
- A large binding energy means that the nucleus is held together strongly.

> **Common mistake:** Binding energy is not stored inside the nucleus. It is the energy that has already been **given away**.

### 5.3 Mass and Energy

Einstein showed that mass is a form of energy:

$$\boxed{E = mc^{2}}$$

**Example:** Find the energy equivalent of 1 g of a substance.

$$E = 10^{-3} \times (3 \times 10^{8})^{2} = 9 \times 10^{13}\ \text{J}$$

For one atomic mass unit:

$$\boxed{1\ \text{u} = 931.5\ \text{MeV}/c^{2}}$$

### 6.1 Binding Energy per Nucleon

> **Definition:** The **binding energy per nucleon** ($E_{bn}$) is the average energy needed to remove one nucleon from the nucleus.

$$E_{bn} = \frac{\text{Total binding energy}}{\text{Number of nucleons}}$$

$$\boxed{E_{bn} = \frac{E_b}{A}}$$

### 6.2 Binding Energy per Nucleon Curve

> **Important:** The **greater** the binding energy per nucleon, the **more stable** the nucleus.

The curve shows $E_{bn}$ against the mass number $A$.

**1. Initial increase**

- For light nuclei $E_{bn}$ increases sharply with $A$. They become more stable with size.
- There are small peaks at $^{4}\text{He}$, $^{12}\text{C}$ and $^{16}\text{O}$.

**2. Peak stability**

- The curve is highest near $A = 56$, at **iron**. These nuclei are the most stable.
- The maximum is about **8.75 MeV per nucleon**.
- From $A = 30$ to $A = 170$ the curve is nearly flat, at about 8 MeV.

**3. Gradual decrease**

- For heavier nuclei $E_{bn}$ falls slowly. It is about **7.6 MeV** at $A = 238$, because many protons repel each other.

**4. What the curve explains**

- **Fusion** of light nuclei (left of the peak) releases energy, because the new nucleus has a higher $E_{bn}$.
- **Fission** of heavy nuclei (right of the peak) releases energy, because the fragments have a higher $E_{bn}$.

> **Summary:** Nuclear reactions release energy when nuclei move **towards the peak** of the curve.

### 7.1 Expression of Binding Energy

Consider a nucleus $^{A}_{Z}\text{X}$ with the measured mass $M$.

- $m_p$ = mass of a proton
- $m_n$ = mass of a neutron
- Expected mass = $Z m_p + (A-Z) m_n$

> **Definition:** The difference between the mass of the separate nucleons and the measured mass of the nucleus is called the **mass defect** ($\Delta m$).

$$\boxed{\Delta m = [Z m_p + (A-Z) m_n] - M}$$

This mass is converted into binding energy:

$$E_b = \Delta m\,c^{2}$$

$$E_b = \{[Z m_p + (A-Z) m_n] - M\}\,c^{2}$$

If $\Delta m$ is given in u, the binding energy in MeV is:

$$\boxed{E_b = \Delta m \times 931.5\ \text{MeV}}$$

**Example**

**Question:** The nucleus $^{16}_{8}\text{O}$ has the mass 15.99053 u. Find its binding energy.

**Solution:** It has 8 protons and 8 neutrons.

$$8 \times 1.00727 + 8 \times 1.00866 = 16.12744\ \text{u}$$

$$\Delta m = 16.12744 - 15.99053 = 0.13691\ \text{u}$$

$$E_b = 0.13691 \times 931.5 = 127.5\ \text{MeV}$$

$$E_{bn} = \frac{127.5}{16} = 7.97\ \text{MeV}$$

> **Exam tip:** Sometimes the mass of the whole **atom** is given. Then use the mass of the **hydrogen atom** (1.007825 u) in place of $m_p$. The masses of the electrons cancel.

### 7.2 Nuclear Forces

Nuclear forces bind protons and neutrons together inside the nucleus.

- They are the **strongest forces in nature**. They overcome the electric repulsion between the protons.
- They have a **short range**. Beyond a few femtometres they fall rapidly to zero.
- They are **charge independent**. The force is nearly the same between p and p, p and n, and n and n.
- They **do not obey the inverse square law**. There is no simple formula for them.
- They show **saturation**. A nucleon attracts only its near neighbours, so $E_{bn}$ is nearly constant for middle nuclei.

### 7.3 Potential Energy of Two Nucleons

Bring two nucleons closer and closer together. Their potential energy is lowest at a distance $r_0$ of about **0.8 fm**.

- For $r > 0.8$ fm the nuclear force is **attractive**.
- For $r < 0.8$ fm the nuclear force is **strongly repulsive**.

So the nucleons cannot collapse into each other. This is why every nucleus has nearly the same density.

### 8.1 Types of Nuclear Reactions

There are two important types of nuclear reactions which release energy.

**(i) Nuclear Fission**

> **Definition:** The splitting of a **heavy nucleus** into two or more **lighter nuclei**, with the release of a large amount of energy, is called **nuclear fission**.

$$^{235}_{92}\text{U} + ^{1}_{0}\text{n} \rightarrow ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + 3\,^{1}_{0}\text{n} + \text{energy}$$

- About **200 MeV** is released for each uranium nucleus.
- The same reaction can also give other pairs of fragments:

$$^{235}_{92}\text{U} + ^{1}_{0}\text{n} \rightarrow ^{144}_{56}\text{Ba} + ^{89}_{36}\text{Kr} + 3\,^{1}_{0}\text{n}$$

$$^{235}_{92}\text{U} + ^{1}_{0}\text{n} \rightarrow ^{140}_{54}\text{Xe} + ^{94}_{38}\text{Sr} + 2\,^{1}_{0}\text{n}$$

- It is used in nuclear reactors and atomic bombs.

**(ii) Nuclear Fusion**

> **Definition:** The combination of two or more **light nuclei** to form a **heavier nucleus**, with the release of energy, is called **nuclear fusion**.

$$^{2}_{1}\text{H} + ^{3}_{1}\text{H} \rightarrow ^{4}_{2}\text{He} + ^{1}_{0}\text{n} + 17.6\ \text{MeV}$$

- Fusion powers the **sun and the stars**. It is also the basis of hydrogen bombs.
- Both nuclei are positive and repel each other. They need a very high speed, that is a **very high temperature**, to come close enough.

> **Check every reaction:** The sum of the mass numbers and the sum of the atomic numbers are the same on both sides.

### 8.2 Energy Released in a Nuclear Reaction

> **Definition:** The energy released in a nuclear reaction is called its **Q-value**.

$$\boxed{Q = (m_{\text{before}} - m_{\text{after}})\,c^{2}}$$

- If $Q > 0$, the reaction **releases** energy.
- If $Q < 0$, the reaction **needs** energy.

**Estimate for fission:** A nucleus with $A = 240$ breaks into two nuclei with $A = 120$. The binding energy per nucleon rises from 7.6 MeV to 8.5 MeV.

$$Q = 240 \times (8.5 - 7.6) = 216\ \text{MeV}$$

### 8.3 Fusion in the Sun

In the core of the sun hydrogen changes into helium in several steps. This is the **proton-proton cycle**:

$$^{1}_{1}\text{H} + ^{1}_{1}\text{H} \rightarrow ^{2}_{1}\text{H} + e^{+} + \nu + 0.42\ \text{MeV}$$

$$e^{+} + e^{-} \rightarrow \gamma + \gamma + 1.02\ \text{MeV}$$

$$^{2}_{1}\text{H} + ^{1}_{1}\text{H} \rightarrow ^{3}_{2}\text{He} + \gamma + 5.49\ \text{MeV}$$

$$^{3}_{2}\text{He} + ^{3}_{2}\text{He} \rightarrow ^{4}_{2}\text{He} + ^{1}_{1}\text{H} + ^{1}_{1}\text{H} + 12.86\ \text{MeV}$$

The first three steps must happen twice before the fourth step.

> **Result:** Four hydrogen nuclei form one helium nucleus and release **26.7 MeV**.

- The core of the sun has a temperature of about $1.5 \times 10^{7}$ K. Only the fastest protons can fuse.

### 9.1 Energy Comparison

- For the **same mass of fuel**, fusion releases **more energy** than fission.
- A **single** fission releases more energy than a single fusion, because a uranium nucleus has many more nucleons.

| | Fission of $^{235}\text{U}$ | Fusion of $^{2}\text{H}$ and $^{3}\text{H}$ |
|---|---|---|
| One reaction | about 200 MeV | 17.6 MeV |
| Nucleons taking part | 236 | 5 |
| Energy per nucleon | about 0.85 MeV | about 3.5 MeV |
| 1 kg of fuel | about $8 \times 10^{13}$ J | about $3.4 \times 10^{14}$ J |

> **Note:** Burning 1 kg of coal gives only about $10^{7}$ J.

### 9.2 Types of Nuclear Fission

The neutrons from one fission can split more nuclei. This is called a **chain reaction**. There are two types.

**(1) Uncontrolled Fission Reaction**

- The number of neutrons **multiplies again and again** and causes fission in a large amount of material.
- A very large amount of energy is released within a **fraction of a second**.
- **Example:** atom bomb

**(2) Controlled Fission Reaction**

- The number of neutrons is **kept constant**. On average exactly **one** neutron of each fission causes the next fission.
- So we can control the speed of the reaction and the rate of release of energy.
- **Example:** nuclear power plant, which generates electrical energy

### 9.3 Nuclear Reactor

> **Definition:** A **nuclear reactor** is a device in which a **controlled chain reaction** releases nuclear energy. In a power plant this energy is converted into **electrical energy**.

| Part | Work |
|---|---|
| Fuel rods | Contain uranium, in which the fission takes place |
| Moderator | Slows down the neutrons, for example water or graphite |
| Control rods | Absorb neutrons, for example cadmium or boron |
| Coolant | Carries the heat away |
| Shielding | Thick concrete that stops the radiation |

### 10.1 Principle of a Nuclear Reactor

- A nuclear reactor is based on the principle of **controlled fission reaction**.
- **Control rods pushed in:** more neutrons are absorbed and the reaction slows down.
- **Control rods pulled out:** fewer neutrons are absorbed and the reaction becomes faster.

### 10.2 Uses of a Nuclear Reactor

**(1) Electricity generation**

- The controlled fission produces heat.
- The heat changes water into **steam**. The steam drives a **turbine**, which turns a **generator**.

**(2) Research**

- Reactors are a source of **neutrons** for research in physics, chemistry and materials science.
- They help to produce radioactive isotopes for experiments.

**(3) Production of radioisotopes**

- **Medicine:** treatment of cancer and medical imaging
- **Agriculture:** better seeds and the study of fertilisers
- **Industry:** finding leaks and testing materials

### 10.3 Controlled Thermonuclear Fusion

> **Definition:** Fusion which is achieved by raising the **temperature** so that the particles have enough energy to overcome their repulsion is called **thermonuclear fusion**.

- A fusion reactor must heat its fuel to about $10^{8}$ K. At this temperature the fuel is a **plasma**, a mixture of positive ions and electrons.
- **No container** can stand such a temperature. Strong magnetic fields can keep the plasma away from the walls.
- Several countries, including **India**, are working on it. Fusion reactors may one day supply almost unlimited power.
`;
