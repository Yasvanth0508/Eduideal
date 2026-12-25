import React from "react";
import {
  Section,
  Box,
  Table,
  Note,
  View3DButton,
  FormulaStudioButton,
  Formula,
} from "./topic-ui";
import { experiments } from "./formulas";

// Keep the transcription separate from annotations and calculated expressions.
export const transcription = `# Chemical Kinetics

> Transcribed from the 22-page handwritten notes in \`chemical_kinetics.pdf\`. Diagrams and graphs are described in brackets. Items that may be copying errors in the original are marked **[check]** and listed at the end.

---

## TOPIC 1: Introduction and Rate of Reaction

#### 1.1 Chemical kinetics

- The branch of chemistry which deals with the study of speed or rate of chemical reactions, the factors affecting the rate of reaction, and the mechanism by which the reaction proceeds, is known as chemical kinetics.

#### 1.2 Rate of reaction

- The rate of reaction is the change in the concentration of any one of the reactants or products per unit time.
- Reaction: R → P
- Rate of reaction = −Δ[R]/Δt = +Δ[P]/Δt

#### 1.3 Significance of negative and positive sign

- The rate of reaction is always positive.
- The minus sign along with the first term is used to show that the concentration of reactant is decreasing.
- The plus sign along with the second term is used to show that the concentration of product is increasing.

#### 1.4 Unit of rate

- Unit: M time⁻¹ or atm time⁻¹
- That is, mol L⁻¹ s⁻¹.

---

## TOPIC 2: Average and Instantaneous Rate

#### 2.1 Average rate of reaction

- Average rate of reaction is the change in concentration of any reactant or product per unit time over a specified interval of time.
- Rate (average) = −Δ[R]/Δt = +Δ[P]/Δt

#### 2.2 Instantaneous rate of reaction

- Instantaneous rate of reaction, that is, the rate of reaction at any instant of time, is the rate of change of concentration of any one reactant or product at a particular instant of time.
- Rate (instantaneous) = −d[R]/dt = +d[P]/dt, as Δt → 0.

#### 2.3 Graphical representation

**Graph 1: reactant concentration decreasing with time**
- [Graph: concentration on the vertical axis, time on the horizontal axis. Curve starts at C₀ and decreases. Points C₁ at t₁ and C₂ at t₂ are marked with dashed lines, with C₁ > C₂.]
- Instantaneous rate = −d[R]/dt = slope of tangent.
- Average rate = −Δ[R]/Δt = −(C₂ − C₁)/(t₂ − t₁)
- C₁ > C₂

**Graph 2: product concentration increasing with time**
- [Graph: concentration on the vertical axis, time on the horizontal axis. Curve starts at the origin and increases. Points C₁ at t₁ and C₂ at t₂ are marked, with C₂ > C₁.]
- Instantaneous rate = +d[P]/dt = slope of tangent.
- Average rate = +Δ[P]/Δt = (C₂ − C₁)/(t₂ − t₁)
- C₂ > C₁

#### 2.4 Rate of reaction for a general equation

- General reaction: αA + βB → γC + δD
- Rate of reaction = −d[A]/(α dt) = −d[B]/(β dt) = d[C]/(γ dt) = d[D]/(δ dt)
- The equation must be balanced.
- The coefficient is divided into the rate of change of each species, as shown above.

#### 2.5 Rates of disappearance and appearance

- Rate of disappearance of A = −d[A]/dt
- Rate of disappearance of B = −d[B]/dt
- Rate of disappearance of C = +d[C]/dt **[check: the notes label this as "disappearance"; C is a product, so this should be appearance]**
- Rate of appearance of D = +d[D]/dt

---

## TOPIC 3: Factors Influencing Rate of Reaction

#### 3.1 Nature of reactant

- Different amounts of energy are required for breaking different bonds, and different amounts of energy are released in the formation of bonds.

#### 3.2 Concentration

- The greater the reactant's concentration, the faster the reaction.

#### 3.3 Temperature

- The rate of reaction increases on increasing the temperature.

#### 3.4 Presence of catalyst

- A catalyst generally increases the speed of a reaction without being consumed in the reaction.

#### 3.5 Surface area of reactant

- The greater the surface area, the faster the reaction.

#### 3.6 Presence of radiation

- The rate of some reactions increases with increase in the intensity of light.

---

## TOPIC 4: Rate Law, Rate Constant and Order of Reaction

#### 4.1 Rate law

- The rate law states that the rate of a chemical reaction is directly proportional to the product of the concentrations of the reactants, each raised to some power. This power may or may not be equal to the respective stoichiometric coefficient.
- For αA + βB → γC + δD:
  - Rate ∝ [A]ˣ[B]ʸ
  - Rate = K[A]ˣ[B]ʸ
- Where:
  - K = rate constant, or specific reaction rate.
  - x = order with respect to A.
  - y = order with respect to B.
  - x + y = overall order of reaction.

#### 4.2 Rate constant (K)

- The rate constant may be defined as the rate of reaction when the molar concentration of each reactant is taken as unity. That is why the rate constant is also called the specific reaction rate.

#### 4.3 Characteristics of rate constant

1. The rate constant is a measure of the rate of reaction.
2. Each reaction has a definite value of K at a particular temperature.
3. The value of the rate constant for the same reaction changes with temperature.
4. The value of K does not depend on the concentration of reactants.
5. The unit of the rate constant depends on the order of reaction.

#### 4.4 Unit of K

- Rate = K[A]ˣ[B]ʸ
- M s⁻¹ = K(M)^(x+y)
- Writing n = x + y: M s⁻¹ = K(M)ⁿ
- K = (M s⁻¹)/Mⁿ = M^(1−n) s⁻¹ = K

#### 4.5 Order of reaction

- The sum of the exponents to which the molar concentrations in the rate law equation are raised to express the observed rate of reaction is called the order of reaction.
- For rate = K[A]ˣ[B]ʸ, the overall order of reaction = x + y.

#### 4.6 Difference between rate of reaction and reaction rate constant

| Rate of reaction | Reaction rate constant |
| --- | --- |
| 1. It is the change in concentration of a reactant or product per unit time. | 1. It is a constant of proportionality in the rate law equation. It is equal to the rate of reaction when the molar concentration of each reactant is unity. |
| 2. The rate of reaction at any instant of time depends upon the molar concentration of reactants at that time. | 2. It does not depend upon the concentration of reactants. |
| 3. The unit is always M s⁻¹. | 3. The unit depends on the order of reaction. |

---

## TOPIC 5: Molecularity of Reaction

#### 5.1 Definition

- The number of reacting species (atoms, ions or molecules) taking part in an elementary reaction, which must collide simultaneously in order to bring about a chemical reaction, is called the molecularity of the reaction.

#### 5.2 Types of reaction on the basis of molecularity

**(1) Unimolecular reaction**
- Involves one reacting species.
- Example: decomposition of ammonium nitrite.
- NH₄NO₂ →(Δ) N₂ + 2H₂O

**(2) Bimolecular reaction**
- Involves simultaneous collision between two species.
- Example: dissociation of hydrogen iodide.
- 2HI → H₂ + I₂

**(3) Trimolecular or termolecular reaction**
- Involves simultaneous collision between three reacting species.
- Example: 2NO + O₂ → 2NO₂

**Note:** the probability of more than three molecules reacting together is very small, so molecularity greater than three is very rare.

#### 5.3 Rate determining step

- ★ The overall rate of reaction is controlled by the slowest step in a reaction, called the **rate determining step**.
- Example: 2H₂O₂ →(I⁻, alkaline medium) 2H₂O + O₂

#### 5.4 Worked example: decomposition of H₂O₂ catalysed by I⁻

- Rate = −d[H₂O₂]/dt = K[H₂O₂][I⁻]
- The reaction is first order with respect to both H₂O₂ and I⁻.
- Mechanism:
  1. H₂O₂ + I⁻ → H₂O + IO⁻ (slow)
  2. H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast)
- Step 1 (slow) is the rate determining step.
- Both steps are bimolecular elementary reactions.
- IO⁻ is the hypoiodite ion and is an intermediate.
- Molecularity = 2
- Order = 2nd order reaction.

#### 5.5 Difference between order and molecularity

| Order of reaction | Molecularity of reaction |
| --- | --- |
| Sum of powers of concentration of reactants in the rate equation. | Sum of the number of species participating in an elementary reaction. |
| Based on experimental value. | Theoretical concept. |
| It can be positive, negative, zero and fractional. | It can only be a whole number, like 1, 2, 3, etc. |
| Applicable for both elementary and complex reactions. | Applicable for elementary reactions only. |
| Order of reaction is given by the slowest step. | Molecularity of the slowest step is the same as the order of the overall reaction. |
| It has an effect of temperature and pressure. | No effect of pressure and temperature. |

---

## TOPIC 6: Zero Order Reaction

#### 6.1 Integrated rate equation

- Reaction: R → P
- Rate = −d[R]/dt = K[R]⁰
- Rate is independent of the concentration of reactant.
- d[R]/dt = −K
- d[R] = −K dt ... (1)
- Integrating equation (1) on both sides: ∫d[R] = ∫−K dt
- [R] = −Kt + C ... (2)
- Initially, at t = 0, the concentration is [R₀] (initial concentration).
- [R₀] = C ... (3)
- Substituting equation (3) in equation (2): [R] = −Kt + [R₀]
- Kt = [R₀] − [R]
- **K = ([R₀] − [R])/t**
- Where [R] is the concentration of reactant at any time.

#### 6.2 Graph of zero order reaction

- In a zero order reaction, rate of reaction is independent of the concentration of the reactant.
- From above: [R] = [R₀] − Kt, which has the form y = mx + c.
- [Graph: [R] on the vertical axis, t on the horizontal axis. The line starts at [R₀] on the vertical axis and slopes downward with slope m = −K.]
- Rate = K[R]⁰ = K
- Rate ∝ K.
- Because rate is independent of the concentration of reactant:
- [Graph: rate on the vertical axis and concentration on the horizontal axis. A horizontal line is drawn.]

#### 6.3 Half life of zero order reaction

- **Half life** of a reaction is the time period in which the chemical reaction is half completed or finished.
- For a zero order reaction, R → P:
  - At t = 0, concentration = [R₀]
  - At t = t½, concentration = [R₀]/2
- From Kt = [R₀] − [R]: t = ([R₀] − [R])/K
- t½ = ([R₀] − [R₀]/2)/K
- **t½ = [R₀]/(2K)**, where [R₀] is the initial concentration.
- Comparing: t½ ∝ [R₀]
- [Graph: t½ on the vertical axis and [R₀] on the horizontal axis. A straight line passes through the origin with slope = ½K.]

#### 6.4 Examples of zero order reactions

1. Reactions in which a reactant is in excess. Example: substrate + enzyme → product (substrate in excess).
2. H₂ + Cl₂ →(hν) 2HCl (photochemical reaction).
3. N₂O →(Δ) N₂ + ½O₂
4. NH₃ →(Mo) N₂ + 3H₂
5. 2HI →(Au) H₂ + I₂
6. CH₃COCH₃ + I₂ →(H⁺) HI + CH₂ICOCH₃

---

## TOPIC 7: First Order Reaction

#### 7.1 Definition

- A first order reaction is one in which the rate of reaction depends on the concentration of only one reactant.

#### 7.2 Integrated rate equation

- Reaction: A → P
- At t = 0, concentration = a, and x = 0.
- At t = t, concentration = (a − x).
- Rate = −dx/dt = K[A]
- −dx/dt = K(a − x) ... (1)
- ∫dx/(a − x) = ∫−K dt
- Integrating on both sides: ln(a − x) = −Kt + C ... (2)
- Initially, t = 0 and x = 0, so ln(a) = C ... (3)
- ln(a − x) = −Kt + ln a ... (4)
- Kt = ln(a) − ln(a − x)
- Kt = ln [a/(a − x)]
- Since ln = 2.303 log₁₀:
- Kt = 2.303 log₁₀ [a/(a − x)]
- **K = (2.303/t) log₁₀ [a/(a − x)]**
- Where [a] and [a − x] are the initial and final concentrations respectively.

#### 7.3 Graph of first order reaction

- Comparing equation (4) with y = mx + c:
- [Graph: ln(a − x) on the vertical axis and t on the horizontal axis. The line starts at ln(a) on the vertical axis and has slope = −K.]
- log₁₀ [a/(a − x)] = Kt/2.303 + log₁₀ [a] (rearranged form)
- K = (2.303/t) log₁₀ [a/(a − x)]
- log₁₀ [a/(a − x)] = (K/2.303) × t
- [Graph: log₁₀ [a/(a − x)] on the vertical axis and t on the horizontal axis. A straight line passes through the origin with slope = K/2.303.]

#### 7.4 Half life of first order reaction

- For A → P:
  - At t = 0, concentration = a.
  - At t = t½, concentration = a − a/2, with x = a/2.
- t = (2.303/K) log₁₀ [a/(a − x)]
- t½ = (2.303/K) log₁₀ [a/(a/2)]
- t½ = (2.303/K) log₁₀ 2
- **t½ = 0.693/K**

#### 7.5 Examples of first order reactions

1. C₂H₄ + H₂ (excess) →(Pt/Pd/Ni) C₂H₆
2. N₂O₅ →(Δ) 2NO₂ + ½O₂
3. ²²⁶₈₆Ra → ²²²₈₄Rn + ⁴₂He (all radioactive decay).
4. NH₄NO₂ →(Δ) N₂ + 2H₂O

---

## TOPIC 8: Pseudo First Order Reaction and Temperature Dependence of Rate

#### 8.1 Pseudo unimolecular or pseudo first order reaction

- Sometimes, in a reaction or in an intermediate step or rate determining step, more than one reacting species is observed, but the order of reaction remains one.

**Example 1: hydrolysis of an ester**
- CH₃COOC₂H₅ + H₂O (excess) →(H⁺) CH₃COOH + C₂H₅OH (ester)
- Rate = K′[CH₃COOC₂H₅][H₂O]
- K′[H₂O] = K
- Therefore rate = K[CH₃COOC₂H₅]
- Here molecularity = 2, but order = 1.

**Example 2: hydrolysis of sucrose (sugarcane)**
- C₁₂H₂₂O₁₁ + H₂O (excess) →(H⁺) C₆H₁₂O₆ + C₆H₁₂O₆ (glucose and fructose)
- Rate = K′[C₁₂H₂₂O₁₁][H₂O]
- K′[H₂O] = K
- Therefore rate = K[C₁₂H₂₂O₁₁]
- Molecularity = 2, but order = 1.

**Example 3: acetic anhydride with ethanol**
- CH₃–CO–O–CO–CH₃ + 2C₂H₅OH (excess) → 2CH₃COOC₂H₅ + H₂O
- Rate = K′[(CH₃CO)₂O][C₂H₅OH][C₂H₅OH]
- K = K′[C₂H₅OH][C₂H₅OH]
- Therefore rate = K[(CH₃CO)₂O]
- Molecularity = 3, but order = 1.
- So these are all examples of pseudo first order reactions.

#### 8.2 Temperature dependence of rate of reaction

- Consider the example: 2N₂O₅ → 2N₂O₄ + O₂
- At 0°C, the reaction takes 10 days.
- At 25°C, the reaction takes 5 hours.
- At 50°C, the reaction takes 12 minutes.
- The rate of a chemical reaction is temperature dependent, and generally it increases with increase in temperature.
- ★ With an increase in temperature by 10°C, the rate of reaction doubles.

---

## TOPIC 9: Arrhenius Equation, Activation Energy, Threshold Energy and Collision Theory

#### 9.1 Arrhenius equation

- Arrhenius explained the effect of temperature on the rate of reaction.
- **K = A e^(−Eₐ/RT)**
- A is the Arrhenius constant, also called the free exponential factor or frequency factor, because it gives the frequency of binary collisions of reacting molecules per second per litre.
- Eₐ is the energy of activation.
- R is the gas constant.
- T is the absolute temperature.
- A and Eₐ are collectively called the **Arrhenius parameters**.
- The factor e^(−Eₐ/RT) gives the fraction of molecules, N_E/N_T, having energy equal to or greater than the activation energy.
- N_T is the total number of molecules.
- N_E is the number of molecules that have kinetic energy equal to or greater than the activation energy.

#### 9.2 Energy profile diagram

- [Diagram: potential energy on the vertical axis and reaction coordinate on the horizontal axis. Reactants start at a lower level and rise to a peak labelled Eₐ above the reactant level. The product level (2HI) is below the reactants by ΔH. Threshold energy is marked as the total height from the lower level to the peak.]
- Example reaction: H₂ + I₂ → [H···I intermediate, highly unstable and high energy] → 2HI
- **Threshold energy = Activation energy + Energy possessed by reactants.**

#### 9.3 Effect of temperature on kinetic energy distribution

- [Graph: fraction of molecules (N_E/N_T) on the vertical axis and kinetic energy on the horizontal axis. Two curves are drawn: one at temperature t and one at t + 10°C. Eₐ is marked on the horizontal axis.]
- Initially, at temperature t, the gas has a lower most probable value of kinetic energy, and a lesser number of gas molecules possess the activation energy needed to carry the reaction forward and form product.
- When the temperature becomes t + 10°C, the most probable kinetic energy of the gas molecules increases comparatively, and a large number of gas molecules occupy Eₐ.
- Therefore a large number of product molecules are formed.
- Therefore the rate of reaction increases when the temperature is increased by 10°C.
- The peak of the curve corresponds to the most probable kinetic energy.

#### 9.4 Activation energy

- ★ Activation energy is the energy given or required by the reactant to reach the threshold point so that the intermediate can be formed and product formation takes place.

#### 9.5 Threshold energy

- ★ Threshold energy is the minimum energy required by reactants to cause effective collision.

#### 9.6 Deriving the temperature form of the Arrhenius equation

- K = A e^(−Eₐ/RT)
- ln K = −Eₐ/RT + ln A
- log₁₀ K = log₁₀ A − Eₐ/(2.303 RT)
- At temperature T₁: log₁₀ K₁ = log₁₀ A − Eₐ/(2.303 RT₁) ... (1)
- At temperature T₂: log₁₀ K₂ = log₁₀ A − Eₐ/(2.303 RT₂) ... (2)
- Subtracting (1) from (2): log₁₀ K₂ − log₁₀ K₁ = (Eₐ/(2.303 R)) [1/T₁ − 1/T₂]
- log₁₀ (K₂/K₁) = (Eₐ/(2.303 R)) [(T₂ − T₁)/(T₁T₂)]
- **log₁₀ (K₂/K₁) = (Eₐ/(2.303 R)) [(T₂ − T₁)/(T₁T₂)]**

#### 9.7 Collision theory

- Reactants are considered as hard spheres. When the hard spheres collide with each other with suitable kinetic energy, they form an intermediate, which is followed by product.
- ★ The number of particles that collide per second in a given volume is called the **collision frequency (Z)**.
- ★ In the gaseous phase, for a binary collision per system, Z is in the range of 10²⁵ to 10²⁸.
- ★ If after collision the particles are able to form product, then the collision is effective. Therefore the reaction takes a very short time, and vice versa.

#### 9.8 Factors affecting effective collision

**(1) Energy barrier**
- For an effective collision, the reactants must have threshold energy.
- Energy below threshold energy → no effective collision.
- Energy above threshold energy → effective collision.

**(2) Orientation barrier**
- Example: H–C(δ⁺)–Cl(δ⁻) + OH⁻. If the OH⁻ approaches from the side of the carbon that carries the Cl, there is repulsion and no product forms.
- Example: Cl(δ⁻)–C(δ⁺)–H + OH⁻. If OH⁻ approaches the hydrogen side, there is attraction. This gives an intermediate, Cl···C···OH, with three H atoms on the carbon. It then forms H–C–OH + Cl⁻.

#### 9.9 Rate equation from collision theory

- Rate = Z_AB e^(−Eₐ/RT), where Z_AB is the collision factor.
- Rate = P Z_AB e^(−Eₐ/RT), where P is the probability (steric) factor.

---

## TOPIC 10: Effect of Catalyst on Rate of Reaction

#### 10.1 Catalyst

- A catalyst is a substance that increases or decreases the rate of a reaction without participating chemically in the reaction.
- ★ A catalyst never interferes with ΔG of a reaction. It does not start or stop the reaction.

#### 10.2 Free energy and spontaneity

- ΔG = 0: no reaction.
- ΔG = +ve: non-spontaneous reaction.
- ΔG = −ve: spontaneous reaction.
- ΔG = ΔH − TΔS

#### 10.3 Example: catalysed decomposition of H₂O₂

- 2H₂O₂ →(I⁻) 2H₂O + O₂↑
- Step 1: H₂O₂ + I⁻ → H₂O + OI⁻ **[check: step 1 is written as OI⁻ here, but as IO⁻ in Topic 5]**
- Step 2: H₂O₂ + IO⁻ → H₂O + O₂ + I⁻
- Overall: 2H₂O₂ → 2H₂O + O₂

#### 10.4 Positive catalyst

- Positive catalysts are those that decrease the activation energy (Eₐ) of the reactant.
- Because a lower activation energy can be reached earlier and more quickly, the rate of reaction increases.
- [Diagram: energy profile of A + B → AB. The reactant level is E_R and the product level is E_P. The curve with the catalyst has a lower peak, marked Eₐ, than the uncatalysed curve.]

#### 10.5 Negative catalyst

- Negative catalysts are those that increase the activation energy (Eₐ) of the reaction.
- Because a higher activation energy must be reached, more slowly, and the rate of reaction (R.O.R.) decreases.
- [Diagram: energy profile with a higher peak after catalysis, marked "Eₐ after catalyst", above the uncatalysed peak. Reactant level E_R and product level E_P are shown.]

---

## Transcription notes: items to check against the original PDF

1. **p. 2 (rate of disappearance):** the notes label the rate of C as "disappearance". C is a product, so the label is probably "appearance".
2. **p. 4 (rate of concentration):** the factor on concentration is written as "greater the reactant's concentration, foster the reaction". The phrase "foster" is as written.
3. **p. 8 (rate-determining step):** step 2 products are written as H₂O + I⁻ + O₂. The arrangement is as written.
4. **p. 12 (examples):** the reaction N₂O → N₂ + ½O₂ is written as N₂O with Δ, as written.
5. **p. 14 (radioactive decay):** the product of ²²⁶Ra decay is written as "R" with mass number 222 and atomic number 84. The element is radon (Rn).
6. **p. 14 (first order graph label):** the graph line is labelled "slope = K/2.303", as written.
7. **p. 15 (ester example):** the reaction is written as CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH, as written.
8. **p. 19 (collision theory):** the hard-sphere model is written as "hard sphere", as written.
9. **p. 20 (orientation barrier):** the diagram is drawn with the reactants and intermediate. The attraction and repulsion labels are as written.
10. **p. 21 (step 1 of catalysis):** written as H₂O₂ + I⁻ → H₂O + OI⁻, which differs from the IO⁻ in Topic 5.
11. **p. 10 (zero order):** the concentration graph is labelled "rate vs conc.", as written.
`;
const chapters = transcription.trim().split(/\n---\s*\n/);
const checks: Record<string, string> = {
  "2.3":
    "The reactant tangent slopes down. Its negative slope gives the positive disappearance rate.",
  "2.5": "C and D appear; A and B disappear.",
  "3.2":
    "Increasing concentration increases rate for positive order, not for zero order.",
  "5.4":
    "This expression measures peroxide disappearance. Divide by two for the stoichiometrically normalised reaction rate.",
  "5.5":
    "Overall order is experimental. It need not equal the molecularity of the slow step when intermediates are involved.",
  "6.3": "The slope is the reciprocal of twice K, not half of K.",
  "6.4":
    "The balanced ammonia equation is 2NH₃ → N₂ + 3H₂. Zero order requires specified conditions; excess alone does not establish it.",
  "7.1":
    "First order means that the exponents in the observed rate law sum to one.",
  "7.2":
    "Here x is the amount consumed per unit volume and increases with time. Use the positive sign for dx/dt and integrate dx/(a − x) = K dt.",
  "7.3": "The log ratio starts at zero. Do not add a log₁₀(a) intercept to it.",
  "7.5":
    "The correct atomic numbers are 88 for radium and 86 for radon: ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He.",
  "8.1":
    "Treat the excess reactant as effectively constant. Molecularity applies only to elementary steps, not to an overall equation.",
  "8.2": "Doubling per 10 K is a rule of thumb, not a universal law.",
  "9.1":
    "A is the pre-exponential factor. It has the units of the rate constant, not necessarily those of collision frequency.",
  "9.2":
    "The peak represents a transition state. Measure activation energy from the reactant level, not the product level.",
  "9.8": "Sufficient energy alone is not enough. Orientation also matters.",
  "10.1":
    "A catalyst participates in the mechanism and is regenerated overall. It does not change the equilibrium constant.",
  "10.2":
    "Zero reaction Gibbs energy means equilibrium, not that molecular reactions stop.",
  "10.5":
    "Inhibitor is the preferred term. The higher barrier is an illustrative model, not a general mechanism of inhibition.",
};
// Emphasise key phrases once per section, without editing the source text.
const keyTerms: Record<string, string[]> = {
  "1.1": ["chemical kinetics", "speed or rate"],
  "1.2": ["rate of reaction", "change in the concentration", "per unit time"],
  "1.3": [
    "always positive",
    "minus sign",
    "decreasing",
    "plus sign",
    "increasing",
  ],
  "1.4": ["mol L⁻¹ s⁻¹"],
  "2.1": ["Average rate of reaction", "specified interval of time"],
  "2.2": ["Instantaneous rate of reaction", "particular instant of time"],
  "2.3": ["slope of tangent", "C₁ > C₂", "C₂ > C₁"],
  "2.4": ["balanced", "coefficient"],
  "2.5": ["disappearance", "appearance"],
  "3.1": ["breaking different bonds", "formation of bonds"],
  "3.2": ["concentration"],
  "3.3": ["temperature"],
  "3.4": ["catalyst", "without being consumed"],
  "3.5": ["surface area"],
  "3.6": ["intensity of light"],
  "4.1": [
    "rate law",
    "directly proportional",
    "stoichiometric coefficient",
    "rate constant",
    "overall order of reaction",
  ],
  "4.2": ["rate constant", "unity", "specific reaction rate"],
  "4.3": ["particular temperature", "does not depend", "order of reaction"],
  "4.4": ["n = x + y"],
  "4.5": ["sum of the exponents", "order of reaction"],
  "4.6": ["constant of proportionality", "depends upon", "does not depend"],
  "5.1": ["number of reacting species", "elementary reaction", "molecularity"],
  "5.2": ["one reacting species", "two species", "three reacting species"],
  "5.3": ["slowest step"],
  "5.4": [
    "first order",
    "rate determining step",
    "bimolecular",
    "intermediate",
  ],
  "5.5": ["experimental value", "Theoretical concept", "whole number"],
  "6.1": ["independent of the concentration", "initial concentration"],
  "6.2": ["zero order reaction", "independent"],
  "6.3": ["half completed"],
  "6.4": ["substrate in excess", "photochemical reaction"],
  "7.1": ["first order reaction", "only one reactant"],
  "7.2": ["initial and final concentrations"],
  "7.3": ["rearranged form"],
  "7.4": ["t½ = 0.693/K"],
  "7.5": ["radioactive decay"],
  "8.1": ["order of reaction remains one", "pseudo first order reactions"],
  "8.2": ["temperature dependent", "10°C", "doubles"],
  "9.1": [
    "Arrhenius constant",
    "frequency factor",
    "energy of activation",
    "gas constant",
    "absolute temperature",
  ],
  "9.2": ["highly unstable", "high energy"],
  "9.3": ["most probable kinetic energy", "activation energy", "peak"],
  "9.4": ["Activation energy", "threshold point"],
  "9.5": ["Threshold energy", "effective collision"],
  "9.6": ["temperature T₁", "temperature T₂"],
  "9.7": ["hard spheres", "suitable kinetic energy"],
  "9.8": ["threshold energy", "repulsion", "attraction"],
  "9.9": ["collision factor", "probability (steric) factor"],
  "10.1": ["catalyst", "never interferes"],
  "10.2": ["non-spontaneous reaction", "spontaneous reaction"],
  "10.3": ["Step 1", "Step 2", "Overall"],
  "10.4": ["Positive catalysts", "decrease the activation energy"],
  "10.5": ["Negative catalysts", "increase the activation energy"],
};

function passage(body: string, id: string) {
  const pending = new Set(keyTerms[id]);
  function inline(text: string) {
    const fragments: React.ReactNode[] = [];
    for (const part of text.split(/(\*\*.*?\*\*|`[^`]+`)/)) {
      if (part.startsWith("**")) {
        fragments.push(
          <strong key={fragments.length}>{part.slice(2, -2)}</strong>,
        );
        continue;
      }
      let rest = part;
      while (rest) {
        const term = Array.from(pending)
          .filter((word) => rest.includes(word))
          .sort((a, b) => rest.indexOf(a) - rest.indexOf(b))[0];
        if (!term) {
          fragments.push(rest);
          break;
        }
        const start = rest.indexOf(term);
        fragments.push(
          rest.slice(0, start),
          <strong key={fragments.length}>{term}</strong>,
        );
        pending.delete(term);
        rest = rest.slice(start + term.length);
      }
    }
    return fragments;
  }
  return body
    .trim()
    .split(/\n\n+/)
    .map((block, i) => {
      const lines = block.split("\n");
      if (block.startsWith("|")) {
        const cells = lines
          .filter((_, index) => index !== 1)
          .map((row) =>
            row
              .split("|")
              .slice(1, -1)
              .map((cell) => inline(cell.trim())),
          );
        return <Table key={i} head={cells[0]} rows={cells.slice(1)} />;
      }
      const heading = lines[0].match(/^\*\*(.+)\*\*$/)?.[1];
      if (heading) lines.shift();
      const clean = (line: string) =>
        line
          .replace(/\s*\*\*\[check:.*?\]\*\*/g, "")
          .replace("Rate of disappearance of C", "Rate of appearance of C")
          .trim()
          .replace(/^(?:- |\d+\. )/, "");
      const groups: { line: string; children: string[] }[] = [];
      for (const line of lines) {
        if (!line.trim()) continue;
        if (line.startsWith("  ") && groups.length)
          groups[groups.length - 1].children.push(line);
        else groups.push({ line, children: [] });
      }
      const ordered = /^\d+\. /.test(lines[0] ?? "");
      const content = groups.map(({ line, children }, j) => {
        const Nested = children[0]?.trim().match(/^\d+\. /) ? "ol" : "ul";
        const text = clean(line);
        const value = inline(text);
        if (groups.length === 1 && !ordered && !children.length)
          return text.startsWith("★") || text.startsWith("**Note:") ? (
            <Note key={j}>{value}</Note>
          ) : (
            <p key={j}>{value}</p>
          );
        return (
          <li key={j}>
            {value}
            {children.length > 0 && (
              <Nested
                className={`${Nested === "ol" ? "list-decimal" : "list-disc"} mt-1.5 space-y-1 pl-5`}
              >
                {children.map((child, k) => (
                  <li key={k}>{inline(clean(child))}</li>
                ))}
              </Nested>
            )}
          </li>
        );
      });
      const list = ordered ? (
        <ol className="list-decimal space-y-1 pl-5">{content}</ol>
      ) : groups.length > 1 || groups[0]?.children.length ? (
        <ul className="list-disc space-y-1.5 pl-5">{content}</ul>
      ) : (
        content
      );
      return heading ? (
        <Box key={i} title={heading} tone="muted">
          {list}
        </Box>
      ) : (
        <React.Fragment key={i}>{list}</React.Fragment>
      );
    });
}
export const modelLinks: Record<
  string,
  { slug: string; mode?: string; label: string }[]
> = {
  "1.2": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "Reactant and product concentrations",
    },
  ],
  "1.3": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "Reactant and product concentrations",
    },
  ],
  "1.4": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "Reactant and product concentrations",
    },
  ],
  "2.1": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "Reactant and product concentrations",
    },
  ],
  "2.3": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "Reactant and product concentrations",
    },
  ],
  "2.5": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "Reactant and product concentrations",
    },
  ],
  "3.1": [
    { slug: "rate-factors", mode: "nature", label: "Nature of reactants" },
  ],
  "3.2": [
    { slug: "rate-factors", mode: "concentration", label: "Concentration" },
  ],
  "3.3": [{ slug: "rate-factors", mode: "temperature", label: "Temperature" }],
  "3.4": [{ slug: "rate-factors", mode: "catalyst", label: "Catalyst" }],
  "3.5": [{ slug: "rate-factors", mode: "surface", label: "Surface area" }],
  "3.6": [{ slug: "rate-factors", mode: "radiation", label: "Radiation" }],
  "5.1": [{ slug: "molecularity", mode: "intro", label: "Molecularity" }],
  "5.5": [{ slug: "molecularity", mode: "intro", label: "Molecularity" }],
  "5.2": [
    { slug: "molecularity", mode: "uni", label: "Unimolecular" },
    { slug: "molecularity", mode: "bi", label: "Bimolecular" },
    { slug: "molecularity", mode: "ter", label: "Trimolecular" },
  ],
  "5.3": [
    {
      slug: "molecularity",
      mode: "mech",
      label: "Rate-determining step in peroxide decomposition",
    },
  ],
  "5.4": [
    {
      slug: "molecularity",
      mode: "mech",
      label: "Rate-determining step in peroxide decomposition",
    },
  ],
  "10.3": [
    {
      slug: "molecularity",
      mode: "mech",
      label: "Rate-determining step in peroxide decomposition",
    },
  ],
  "7.1": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "First-order concentration changes",
    },
  ],
  "7.3": [
    {
      slug: "reaction-rate",
      mode: "beaker",
      label: "First-order concentration changes",
    },
  ],
  "8.2": [{ slug: "rate-factors", mode: "temperature", label: "Temperature" }],
  "9.2": [
    { slug: "energy-profile", label: "Reaction pathway" },
    {
      slug: "activation-threshold",
      mode: "profile",
      label: "Energy profile diagram",
    },
  ],
  "9.3": [{ slug: "kinetic-energy", label: "Molecular motion" }],
  "9.4": [
    {
      slug: "activation-threshold",
      mode: "activation",
      label: "Activation energy",
    },
  ],
  "9.5": [
    {
      slug: "activation-threshold",
      mode: "threshold",
      label: "Threshold energy",
    },
  ],
  "9.7": [
    { slug: "collision-theory", mode: "intro", label: "Collision theory" },
  ],
  "9.8": [
    { slug: "collision-theory", mode: "energy", label: "Energy barrier" },
    {
      slug: "collision-theory",
      mode: "orientation",
      label: "Orientation barrier",
    },
  ],
  "9.9": [
    {
      slug: "collision-theory",
      mode: "frequency",
      label: "Collision frequency",
    },
  ],
  "10.1": [{ slug: "catalysts", mode: "intro", label: "Catalysts" }],
  "10.2": [
    { slug: "catalysts", mode: "compare", label: "Compare energy profiles" },
  ],
  "10.4": [{ slug: "catalysts", mode: "pos", label: "Positive catalyst" }],
  "10.5": [{ slug: "catalysts", mode: "neg", label: "Negative catalyst" }],
};
export function topic(number: number) {
  const [, ...sections] = chapters[number].trim().split(/^#### /m);
  return function KineticsTopic() {
    return (
      <article className="w-full text-neutral-900 [overflow-wrap:anywhere]">
        {sections.map((section) => {
          const [header, ...lines] = section.split("\n");
          const [id, ...title] = header.split(" ");
          const links = experiments.filter((item) =>
            item.sections.includes(id),
          );
          return (
            <Section
              key={id}
              topic={number}
              n={Number(id.split(".")[1])}
              title={title.join(" ")}
            >
              {passage(
                lines
                  .filter(
                    (line) =>
                      !/^\s*-?\s*\[(Graph|Diagram):/.test(line) &&
                      !/^\*\*Graph \d+:/.test(line),
                  )
                  .join("\n"),
                id,
              )}
              {modelLinks[id]?.map((link) => (
                <View3DButton
                  key={`${link.slug}-${link.mode}`}
                  modelSlug={link.slug}
                  mode={link.mode}
                  label={`View 3D · ${link.label}`}
                />
              ))}
              {checks[id] && (
                <Note>
                  <strong>Accuracy note: </strong>
                  {checks[id]}
                </Note>
              )}
              {links.map((item) => (
                <div key={item.slug} className="space-y-2">
                  <Formula expression={item.formula} formulaSlug={item.slug} />
                  {lines.some((line) => /\[(Graph|Diagram):/.test(line)) && (
                    <FormulaStudioButton
                      formulaSlug={item.slug}
                      eq="graph"
                      label={`View graph · ${item.graph}`}
                    />
                  )}
                </div>
              ))}
            </Section>
          );
        })}
      </article>
    );
  };
}
