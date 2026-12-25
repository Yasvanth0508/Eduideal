import React from "react";
import {
  Section,
  Box,
  Table,
  Note,
  FormulaStudioButton,
  View3DButton,
  Formula,
} from "./topic-ui";
import { experiments } from "./formulas";

export const transcription =
  '# Electrochemistry\n\n## TOPIC 1: Introduction, Electrolytes and Conductance\n\n#### 1.1 Electrochemistry\n\n- Electrochemistry is the branch of chemistry that deals with:\n  - the production of electricity from the energy released during spontaneous chemical reactions, and\n  - the use of electrical energy to bring about non-spontaneous chemical transformations.\n- Electrolytes are substances that carry a natural positive or negative electrical charge when dissolved in water.\n\n#### 1.2 Conductors and insulators\n\n- Substances that allow electricity to pass through them are conductors. Substances that do not allow electricity to pass are insulators.\n- **Conductance** is the ability of an electrolytic solution to allow electric current to pass through it.\n- Examples of conductors from the notes: metals, graphite and certain minerals.\n\n#### 1.3 Electrolytic conductors (electrolytes)\n\n- Substances that decompose when current is passed through them are called electrolytic conductors or electrolytes.\n- Examples: solutions of acids, bases and salts in water, and fused salts.\n- **Strong electrolyte:** dissociates completely into ions in solution, giving high conductivity.\n  - Examples: HCl, HNO₃, H₂SO₄ (strong acids); NaOH, KOH (strong bases). Most inorganic salts.\n- **Weak electrolyte:** does not fully break into ions, so it conducts weakly.\n  - Examples: CH₃COOH, HCN, H₂CO₃, H₃PO₄ (weak acids); NH₄OH, Ca(OH)₂, Al(OH)₃ (weak bases).\n\n#### 1.4 Degree of ionisation (α)\n\n- The fraction of the total number of electrolyte molecules that ionise in solution.\n- Strong electrolyte: α ≈ 1. Weak electrolyte: α < 1.\n\n#### 1.5 Factors affecting electrolytic conduction\n\n- Nature of the electrolyte.\n- Size of the ions produced and their solvation. The larger the solvated ion, the lower the conductance.\n- Nature of the solvent and its viscosity.\n- Higher concentration of solution gives less conductance.\n- Conduction increases with increasing temperature.\n\n#### 1.6 Factors affecting electronic conduction\n\n- Nature and structure of the metal.\n- Number of valence electrons per atom.\n- Conductance decreases with increasing temperature.\n\n#### 1.7 Resistance and resistivity\n\n- **Resistance (R):** the hindrance offered by a solution to the flow of current. SI unit: ohm (Ω).\n  - R = ρl / A, where ρ is specific resistance, l is the distance between electrodes and A is the cross-sectional area of the electrode.\n- **Specific resistance (resistivity, ρ):** the resistance when the separation between electrodes is 1 cm and the area of cross-section is 1 cm².\n  - ρ = RA / l. SI unit: Ω m.\n\n#### 1.8 Conductance and conductivity\n\n- **Conductance (G):** describes how easily current flows through a conductor. It is the reciprocal of resistance.\n  - G = 1 / R. Unit: ohm⁻¹, mho, or siemens (S).\n- **Conductivity (κ, kappa):** specific conductance. It is the reciprocal of specific resistance.\n  - κ = 1/ρ, or κ = l / (RA), or κ = G × l / A.\n  - Units: ohm⁻¹ cm⁻¹ or S cm⁻¹. SI unit: S m⁻¹.\n\n#### 1.9 Cell constant\n\n- The ratio of the separation (l) between the two electrodes to the area of cross-section (a) of the electrode is the cell constant.\n- Represented by G* or σ: G* = l / A.\n- Conductivity κ = G × G*.\n\n#### 1.10 Measuring conductance: Wheatstone bridge\n\n- Conductance can be found from resistance measurements, or by the Wheatstone bridge method.\n- The bridge has four arms with resistances R₁, R₂, R₃ and R₄. R₁ is a variable resistance and R₂ is the unknown resistance.\n- Balance condition: R₁/R₂ = R₃/R₄, so R₁ = R₂R₃/R₄.\n- Also: κ = l/(RA) = G*/R.\n\n## TOPIC 2: Molar Conductivity, Equivalent Conductivity and Dilution\n\n#### 2.1 Molar conductivity (Λm)\n\n- The conductivity of an electrolyte containing 1 mole of electrolyte, where the electrode separation is 1 cm and the electrodes are so large that the whole solution lies between them.\n- Formula: Λm = κ × 1000 / M, where M is the molarity (mol/L).\n- SI unit: S m² mol⁻¹.\n\n#### 2.2 Equivalent conductivity (Λeq)\n\n- The conductivity of 1 gram equivalent of an electrolyte, under the same electrode conditions.\n- Formula (as written in the notes): Λeq = κ × 100 / N, where N is the normality.\n- Unit: S cm² gm eq⁻¹.\n\n#### 2.3 Relation between Λeq and Λm\n\n- Λeq = κ × 100 / (M × nf) = Λm / nf, where nf is the number of equivalents per mole.\n\n#### 2.4 Effect of dilution\n\n- On dilution, the volume increases and the concentration decreases. Conductivity (κ) decreases, because the number of ions per unit volume falls.\n- On dilution, molar conductivity (Λm) and equivalent conductivity (Λeq) increase, because the degree of dissociation increases and the total number of ions increases.\n\n#### 2.5 Variation of molar conductivity with concentration\n\n- For strong electrolytes, Λm varies with concentration according to: Λm = Λ°m − A√C.\n  - Λm: molar conductivity at concentration C.\n  - Λ°m: limiting molar conductivity.\n  - A: a constant that depends on the nature of the solvent.\n  - C: concentration.\n- Graph (Λm against √c):\n  - Strong electrolyte: a straight line, so Λ°m can be calculated.\n  - Weak electrolyte: a curve, so Λ°m cannot be calculated directly.\n\n## TOPIC 3: Kohlrausch\'s Law and Its Applications\n\n#### 3.1 Statement\n\n- Kohlrausch measured the molar conductivity of several strong electrolytes at infinite dilution. He found that the molar conductivity of an electrolyte at infinite dilution equals the sum of the contributions of its cation and anion.\n- For an electrolyte AₓBᵧ → xA^(y+) + yB^(x−):\n  - Λ°m(AₓBᵧ) = x × λ°m(A^(y+)) + y × λ°m(B^(x−)).\n- Examples:\n  - Λ°m(BaCl₂) = λ°(Ba²⁺) + 2λ°(Cl⁻)\n  - Λ°m(Al₂(SO₄)₃) = 2λ°(Al³⁺) + 3λ°(SO₄²⁻)\n\n#### 3.2 In terms of equivalent conductivity\n\n- The limiting equivalent conductivity of an electrolyte is the sum of the ionic equivalent conductivities:\n  - Λ°eq = λ°eq(cation) + λ°eq(anion).\n- Examples:\n  - Λ°eq(Ca₃(PO₄)₂) = λ°eq(Ca²⁺) + λ°eq(PO₄³⁻)\n  - Λ°eq(BaCl₂) = λ°eq(Ba²⁺) + λ°eq(Cl⁻)\n\n#### 3.3 Applications\n\n**(1) Degree of dissociation of a weak electrolyte**\n\n- α = Λm / Λ°m.\n\n**(2) Dissociation constant of a weak electrolyte**\n\n- For AB ⇌ A⁺ + B⁻: Kc = Cα² / (1 − α).\n\n**(3) Solubility and solubility product of sparingly soluble salts**\n\n- For AₓBᵧ ⇌ xA^(y+) + yB^(x−), with solubility s:\n  - Initial: s; then xs and ys at equilibrium.\n  - Ksp = (xs)ˣ(ys)ʸ = xˣ yʸ s^(x+y).\n- Λm = κ × 1000 / s.\n\n**(4) Finding Λ°m of an electrolyte from others**\n\n- Example: Λ°m(CH₃COOH) = Λ°m(CH₃COONa) + Λ°m(HCl) − Λ°m(NaCl).\n  - Given: CH₃COONa = 91, HCl = 426, NaCl = 126 S cm² mol⁻¹.\n  - Λ°m(CH₃COOH) = 91 + 426 − 126 = 391 S cm² mol⁻¹.\n- Similarly, Λ°m(Ba(OH)₂) = Λ°m(BaCl₂) + 2Λ°m(NaOH) − 2Λ°m(NaCl) = λ°(Ba²⁺) + 2λ°(OH⁻).\n\n## TOPIC 4: Electrochemical Cells\n\n#### 4.1 Definition\n\n- An electrochemical cell is an assembly of two electrodes dipping into the same or different electrolyte solutions. It converts electrical energy into chemical energy, or chemical energy into electrical energy.\n- It is also called a galvanic cell or voltaic cell.\n- The Daniel cell is a galvanic cell that uses the spontaneous reaction between Zn and Cu²⁺ ions to produce an electric current.\n\n#### 4.2 The Daniel cell\n\n- Anode (oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻. The solution has [Zn²⁺] > [SO₄²⁻].\n- Cathode (reduction): Cu²⁺(aq) + 2e⁻ → Cu(s). The solution has [Cu²⁺] < [SO₄²⁻].\n- Electrons flow from the Zn anode to the Cu cathode through the external circuit.\n- Electrolytes: 1 M ZnSO₄ at the anode and 1 M CuSO₄ at the cathode.\n- Net cell reaction: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).\n- Cell representation: Zn(s) | Zn²⁺(aq, 1 M) || Cu²⁺(aq, 1 M) | Cu(s).\n  - The single vertical line is a phase boundary. The double line (||) is the salt bridge.\n\n#### 4.3 Salt bridge\n\n- A U-shaped tube containing a saturated solution of an inert electrolyte such as KCl, NH₄NO₃ or Na₂SO₄, solidified in agar-agar gel.\n- Functions:\n  - maintains electrical neutrality;\n  - completes the inner circuit without mixing the two solutions;\n  - reduces the liquid–liquid junction potential.\n\n#### 4.4 Inert electrolyte\n\n- Electrolytes that do not take part in redox reactions and do not react with the other electrolytes.\n- Examples: KCl, KNO₃, NH₄NO₃.\n- KCl is not used with Ag, Tl (written as Ti in the notes), Pb or Hg electrodes, because a precipitate forms and affects the reaction.\n\n#### 4.5 Cell potential (EMF)\n\n- The cell potential (cell voltage) is the difference between the electrode potentials of the two half-cells.\n- It is the electromotive force (EMF) of the cell when no current is drawn from it.\n- Standard state: 1 atm, 25 °C, 1 M.\n- E°cell = higher potential − lower potential = (E°R)cathode − (E°R)anode.\n- Example from the notes: E°cell of the Daniel cell = 1.1 V.\n- According to IUPAC, the standard electrode potential is taken as the standard reduction potential.\n\n#### 4.6 Standard hydrogen electrode (SHE)\n\n- The standard reference electrode against which all other electrode potentials are measured.\n- Set up by passing pure H₂ gas at 1 atm over a platinised platinum foil, in contact with a solution of H⁺ (more correctly H₃O⁺) of concentration 1 mol L⁻¹.\n- By convention, E°(H⁺/H₂) = 0 V.\n\n## TOPIC 5: Standard Electrode Potential and the Electrochemical Series\n\n#### 5.1 Standard electrode potential (E°)\n\n- When a rod of metal is dipped in a 1 M solution of its own ions at 25 °C, a potential difference is set up between the rod and the solution. This is the standard electrode potential.\n\n#### 5.2 Measurement of E° for Zn\n\n- Cell: Zn | Zn²⁺ (1 M) || H⁺ (1 M) | H₂ (1 atm), Pt.\n- Anode: Zn → Zn²⁺ + 2e⁻. Cathode: 2H⁺ + 2e⁻ → H₂.\n- Cell reaction: Zn(s) + 2H⁺(aq) → Zn²⁺(aq) + H₂(g).\n- E°cell = (E°R)cathode − (E°R)anode = 0 − E°(Zn²⁺/Zn).\n- 0.76 = −E°(Zn²⁺/Zn), so E°(Zn²⁺/Zn) = −0.76 V.\n- Elements above H in the electrochemical series have negative E°R.\n\n#### 5.3 Measurement of E° for Cu\n\n- Cell: H₂ | H⁺ (1 M) || Cu²⁺ (1 M) | Cu.\n- Anode: H₂ → 2H⁺ + 2e⁻. Cathode: Cu²⁺ + 2e⁻ → Cu.\n- Cell reaction: H₂(g) + Cu²⁺(aq) → 2H⁺(aq) + Cu(s).\n- E°cell = E°(Cu²⁺/Cu) − 0, so E°(Cu²⁺/Cu) = +0.34 V.\n- Elements below H in the series have positive E°R.\n\n#### 5.4 Electrochemical series (as given in the notes)\n\n| Symbol | Name | E° (V) |\n| --- | --- | --- |\n| Li | Lithium | −3.05 |\n| K | Potassium | −2.93 |\n| Ba | Barium | −2.90 |\n| Sr | Strontium | −2.89 |\n| Ca | Calcium | −2.87 |\n| Na | Sodium | −2.71 |\n| Mg | Magnesium | −2.37 |\n| Al | Aluminium | −1.66 |\n| Mn | Manganese | −1.18 |\n| Zn | Zinc | −0.76 |\n| Cr | Chromium | −0.74 |\n| Fe | Ferrous (iron) | −0.44 |\n| Ni | Nickel | −0.25 |\n| Sn | Stannous | −0.13 |\n| Pb | Lead | −0.12 |\n| H | Hydrogen | 0.00 |\n| Cu | Copper | +0.34 |\n| I | Iodine | +0.536 |\n| Hg | Mercury | +0.79 |\n| Ag | Silver | +0.80 |\n| Br | Bromine | +1.065 |\n| Pt | Platinum | +1.20 |\n| Cl | Chlorine | +1.36 |\n| Au | Gold | +1.50 |\n| F | Fluorine | +2.87 |\n\n#### 5.5 Characteristics\n\n1. Elements above H have negative E°R.\n2. Elements below H have positive E°R.\n3. H has zero E°R.\n4. From top to bottom, E°R increases. Li has the minimum E°R and F has the maximum.\n5. From top to bottom, reducing power decreases.\n\n#### 5.6 Applications of the electrochemical series\n\n1. **Reactivity of metals:** the tendency to be oxidised decreases from top to bottom, so metal reactivity decreases down the series.\n2. **Displacement of metals from salt solution:** a metal can displace any metal below it from that metal\'s salt solution.\n   - Example: Zn + CuSO₄ → ZnSO₄ + Cu↓. (E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V.)\n3. **Displacement of hydrogen by metals from dilute acids:** any metal above H in the series displaces H₂ from dilute acid.\n   - Example: Zn + 2HCl → ZnCl₂ + H₂.\n4. **Electropositive character and thermal stability of oxides:** as E° increases down the series, the electropositive character of the metal decreases. The thermal stability of metal oxides also decreases from top to bottom.\n5. **Displacement of hydrogen from water:**\n   - (i) Mg and metals below Mg can replace hydrogen in hot water or at high temperature.\n   - (ii) Metals above Mg can replace hydrogen at normal temperature. Example: 2Na + 2H₂O → 2NaOH + H₂.\n6. **Reduction of metals from their oxides by hydrogen:** metals below iron in the series are reduced by hydrogen. Example: CuO + H₂ → Cu + H₂O.\n7. **Reactivity of halogens:** F₂ > Cl₂ > Br₂ > I₂. Example: 2KI + Cl₂ → 2KCl + I₂.\n\n## TOPIC 6: Nernst Equation, EMF and Equilibrium Constant\n\n#### 6.1 Nernst equation for an electrode\n\n- For the reaction Mⁿ⁺ + ne⁻ → M:\n  - E_cell = E°cell − (RT / nF) ln([M] / [Mⁿ⁺]).\n- For a pure solid, liquid or gas at 1 atm, the molar concentration is taken as unity.\n- So E = E° − (RT / nF) ln(1 / [Mⁿ⁺]) = E° − (2.303 RT / nF) log(1 / [Mⁿ⁺]).\n- Putting R = 8.314 J K⁻¹ mol⁻¹, F = 96500 C and T = 298 K gives: E = E° − (0.0591 / n) log(1 / [Mⁿ⁺]).\n\n#### 6.2 Nernst equation for the EMF of a cell (Daniel cell)\n\n- For the half-cells:\n  - E(Zn²⁺/Zn) = E°(Zn²⁺/Zn) + (RT / 2F) ln[Zn²⁺]\n  - E(Cu²⁺/Cu) = E°(Cu²⁺/Cu) + (RT / 2F) ln[Cu²⁺]\n- E_cell = E_cathode − E_anode = E°cell − (RT / 2F) ln([Zn²⁺] / [Cu²⁺]).\n- Reaction quotient: Q = [Zn²⁺] / [Cu²⁺].\n- After substituting values: E_cell = E°cell − (0.0591 / 2) log([Zn²⁺] / [Cu²⁺]).\n\n#### 6.3 Equilibrium constant from the Nernst equation\n\n- At equilibrium, Q = K and E_cell = 0.\n- Substituting into the Nernst equation: E°cell = (RT / nF) ln K.\n- At 298 K: E°cell = (0.0591 / n) log K.\n- The notes write the intermediate step as "2.03 RT / nF log K" (the value should be 2.303).\n\n#### 6.4 Relation between ΔG° and E°cell\n\n- ΔG = ΔG° + RT ln Q, where ΔG is the free energy change at T K and ΔG° is the standard free energy change.\n- At equilibrium, ΔG = 0 and Q = K, so ΔG° = −RT ln K.\n- From E_cell = E°cell − (RT / nF) ln Q, at equilibrium: nF E°cell = RT ln K.\n- Combining these: **ΔG° = −nF E°cell**.\n\n#### 6.5 Worked example: Daniel cell\n\n- ΔG° = −nF E°cell = −2 × 96500 × 1.1 = −212300 J mol⁻¹ = −212.3 kJ mol⁻¹.\n- Maximum work: W_max = −ΔG° = 212.3 kJ mol⁻¹.\n- Equilibrium constant: ΔG° = −RT ln K, so log₁₀K = 37 and K = 10³⁷.\n\n#### 6.6 Note\n\n- ΔG is an additive quantity, but the EMF of a cell is not.\n\n## TOPIC 7: Concentration Cells\n\n#### 7.1 Definition\n\n- Concentration cells are cells in which:\n  - two electrodes are of the same material, but the electrolyte concentrations differ (electrolyte concentration cell), or\n  - the two electrodes have different concentrations and are immersed in the same electrolyte (electrode concentration cell).\n\n#### 7.2 Electrolyte concentration cell (Zn electrodes)\n\n- Cell: Zn | Zn²⁺ (C₁ M) || Zn²⁺ (C₂ M) | Zn, with C₂ > C₁ in the notes.\n- Anode: Zn → Zn²⁺ + 2e⁻ (at the concentration C₁ side).\n- Cathode: Zn²⁺ + 2e⁻ → Zn (at the concentration C₂ side).\n- Overall: Zn²⁺(C₂ M) → Zn²⁺(C₁ M).\n- Since E°cell = 0, E_cell = −(0.06 / n) log Q.\n  - With n = 2: E_cell = −0.03 log(C₁/C₂) = +0.03 log(C₂/C₁).\n\n#### 7.3 Condition for spontaneous reaction\n\n- ΔG = −nF E_cell. For a spontaneous reaction, ΔG < 0, so E_cell > 0.\n- Therefore C₂ > C₁.\n\n#### 7.4 Pressure concentration cell (H₂ electrodes)\n\n- Cell: Pt, H₂(P₁ atm) | H⁺ (1 M) || H⁺ (1 M) | H₂(P₂ atm), Pt. Or: Pt, H₂ (P₁) | HCl | H₂ (P₂), Pt.\n- Anode: H₂(P₁) → 2H⁺ + 2e⁻. Cathode: 2H⁺ + 2e⁻ → H₂(P₂).\n- Cell reaction: H₂(P₁) → H₂(P₂).\n- E_cell = −(0.06 / 2) log(P₂/P₁) = 0.03 log(P₁/P₂).\n- Condition for spontaneous reaction: E_cell > 0, so P₁ > P₂.\n\n## TOPIC 8: Electrolysis, Preferential Discharge and Faraday\'s Laws\n\n#### 8.1 Electrolysis\n\n- Electrolysis is the decomposition of a compound (an electrolyte), in the aqueous or fused (molten) state, by passing a direct electric current. The ions are discharged as neutral atoms at the electrodes.\n- An electrolytic cell is a device that uses electricity to make a chemical reaction happen that would not happen on its own.\n- Example: electrolysis of molten NaCl, with the anode and cathode in the melt.\n- On passing current, positive ions (cations) move towards the cathode and negative ions (anions) move towards the anode.\n- The conversion of ions into neutral species at the electrodes is called **primary change**.\n- The product formed at the electrode from the primary change is called **secondary change**.\n\n#### 8.2 Preferential discharge theory\n\n- **Case 1, cations:** when two different ions are present in the solution, the ion with the higher reduction potential is discharged first.\n- **Case 2, anions:** the ease of discharge (tendency to migrate) increases in the order:\n  - SO₄²⁻ < NO₃⁻ < OH⁻ < Cl⁻ < Br⁻ < I⁻.\n\n#### 8.3 Electrolysis of molten NaCl\n\n- At cathode (primary change): Na⁺ + e⁻ → Na.\n- At anode (primary change): Cl⁻ → ½Cl₂ + e⁻.\n- Products: Na metal is deposited at the cathode, and Cl₂ gas is evolved at the anode.\n\n#### 8.4 Electrolysis of aqueous CuSO₄ (inert electrodes)\n\n- Ions present: CuSO₄ → Cu²⁺ + SO₄²⁻; H₂O → H⁺ + OH⁻.\n- At cathode: the discharge potential of Cu²⁺ is lower than that of H⁺, so Cu²⁺ is discharged in preference to H⁺.\n  - Cu²⁺ + 2e⁻ → Cu. Copper is deposited on the electrode.\n- At anode: between SO₄²⁻ and OH⁻, the discharge potential of OH⁻ is lower, so OH⁻ is discharged.\n  - 4OH⁻ → 4OH + 4e⁻; 4OH → 2H₂O(l) + O₂(g). Oxygen is liberated at the anode.\n\n#### 8.5 Faraday\'s first law of electrolysis\n\n- The amount of a substance deposited or released at an electrode is directly proportional to the total electric charge passed through the electrolyte.\n- w ∝ Q, so w = zQ, where z is the electrochemical equivalent of the substance deposited.\n\n#### 8.6 Electrochemical equivalent\n\n- The electrochemical equivalent of a substance is the mass deposited when a current of 1 ampere is passed for 1 second (1 coulomb of electricity).\n- w = zQ, and z = EW / F, so w = (EW × Q) / F.\n- Number of gram equivalents = w / EW = n × nf.\n- Since Q = it: n × nf = it / F.\n  - n = number of moles.\n  - nf = number of electrons involved in the reaction.\n  - i = current (A).\n  - 1 F = charge of one mole of electrons = N_A × 1.6 × 10⁻¹⁹ = 96500 C.\n\n#### 8.7 Faraday\'s second law of electrolysis\n\n- When the same quantity of electricity is passed through different electrolytes, the masses of the substances deposited or liberated are directly proportional to their chemical equivalent weights.\n- w ∝ EW, and since n × nf is constant when Q is constant, n ∝ 1/nf.\n- Therefore: w₁ / EW₁ = w₂ / EW₂, or n₁ × nf₁ = n₂ × nf₂.\n\n#### 8.8 Current efficiency\n\n- Current efficiency = (I actually used / I total supplied) × 100.\n- It is the extent of the desired electrochemical reaction divided by the theoretical extent of reaction.\n\n## TOPIC 9: Batteries and Fuel Cells\n\n#### 9.1 Batteries\n\n- A number of cells connected in series form a battery.\n- Cells and batteries are classified into two types:\n  - **(A) Primary cells:** the redox reaction occurs only once. The cell becomes dead after some time and cannot be used again. Examples: dry cell and mercury cell.\n  - **(B) Secondary cells:** can be recharged by passing an electric current through them, so they can be used again and again. Examples: lead storage cell, Ni–Cd cell and fuel cell (as written in the notes).\n\n#### 9.2 Dry cell (Leclanché cell, compact form)\n\n- Used in transistors and clocks.\n- Voltage: 1.25 V to 1.50 V.\n- Construction: a zinc container acts as the anode. A graphite rod acts as the cathode. The electrolyte is a paste of NH₄Cl and ZnCl₂. MnO₂ and carbon black are in the paste around the graphite.\n- At anode: Zn(s) → Zn²⁺(aq) + 2e⁻.\n- At cathode: 2MnO₂(s) + 2NH₄⁺(aq) + 2e⁻ → Mn₂O₃(s) + 2NH₃(g) + H₂O.\n- Net cell reaction (as written in the notes): Zn + MnO₂ + NH₄⁺ → MnO(OH) + [Zn(NH₃)₄]²⁺.\n- The NH₃ formed is not liberated. It combines rapidly with Zn²⁺ and Cl⁻ to form the complex salt [Zn(NH₃)₂Cl₂].\n\n#### 9.3 Mercury cell (Ruben–Mallory cell or button cell)\n\n- Used in hearing aids and watches.\n- Voltage: 1.35 V.\n- Anode: Zn(Hg) (zinc amalgam). Cathode: HgO + C.\n- Electrolyte: a paste of HgO and KOH.\n- Reactions as written in the notes:\n  - At the cathode: Zn(Hg) + 2OH⁻ → ZnO + 2e⁻ + H₂O.\n  - At the anode: HgO + 2e⁻ + H₂O → Hg + 2OH⁻.\n- Net cell reaction: Zn(Hg) + HgO → ZnO + Hg.\n\n#### 9.4 Lead storage battery\n\n- Anode: Pb. Cathode: PbO₂. Electrolyte: 38% H₂SO₄.\n- Voltage: 1.8 V to 2.1 V.\n- At anode (oxidation): Pb + SO₄²⁻ → PbSO₄ + 2e⁻.\n- At cathode (reduction): PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O.\n- Net cell reaction: Pb + PbO₂ + 2SO₄²⁻ + 4H⁺ → 2PbSO₄ + 2H₂O.\n- Discharging: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O.\n- Charging: 2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄.\n\n#### 9.5 Ni–Cd cell (nickel–cadmium storage cell)\n\n- Anode: Cd. Cathode: NiO₂ (nickel(IV) oxide). Electrolyte: KOH.\n- Potential of each cell: about 1.4 V.\n- At anode: Cd(s) + 2OH⁻(aq) → Cd(OH)₂(s) + 2e⁻.\n- At cathode: NiO₂(s) + 2H₂O + 2e⁻ → Ni(OH)₂(s) + 2OH⁻(aq).\n- Net cell reaction:\n  - Discharging: Cd + 2NiO₂ + 2H₂O → Cd(OH)₂ + 2Ni(OH)₂.\n  - Charging: Cd(OH)₂ + 2Ni(OH)₂ → Cd + 2NiO₂ + 2H₂O.\n\n#### 9.6 Fuel cell (hydrogen–oxygen)\n\n- Fuel cells convert the energy released during the combustion of fuels such as hydrogen, methane and methanol directly into electrical energy.\n- Construction: porous graphite electrodes. H₂ is fed to the anode, O₂ to the cathode, and the electrolyte is NaOH. Water is produced.\n- Voltage: 0.6 V to 0.7 V.\n- At anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻.\n- At cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻.\n- Net cell reaction: 2H₂ + O₂ → 2H₂O + energy.\n- Advantages (as written in the notes): no pollution, and efficiency is higher than thermal plants.\n\n## TOPIC 10: Corrosion and Its Prevention\n\n#### 10.1 Corrosion\n\n- Corrosion is the slow eating away of a metal by attack from atmospheric gases on its surface. It forms compounds such as oxides, sulphides, carbonates and sulphates.\n- Common example: rusting of iron.\n\n#### 10.2 Electrochemistry of rusting\n\n- At anode: 2Fe → Fe²⁺ + 4e⁻ (as written in the notes).\n- At cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O.\n- Net cell reaction: 2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O.\n- The Fe²⁺ is oxidised further to Fe₂O₃, which forms hydrated rust Fe₂O₃·xH₂O on the surface of the iron.\n\n#### 10.3 Factors promoting corrosion\n\n- More active metals corrode readily.\n- Impurities in the metal enhance the rate of corrosion.\n- Air and moisture accelerate corrosion.\n- Electrolytes increase the rate of corrosion. For example, iron rusts faster in salt water than in pure water.\n\n#### 10.4 Prevention of corrosion\n\n- **Barrier protection:** applying paints, oil, grease, or electroplating, to keep air and moisture away from the metal.\n- **Sacrificial protection:** covering the surface with a layer of a more active metal.\n  - Example: galvanisation, which coats iron with zinc.\n- **Anti-rust solutions** are also used.\n- **Electrical (cathodic) protection:** connecting underground iron pipes to a more active metal such as Mg using an electrical wire.\n\n---\n\n**Notes on the handwriting and chemistry (for checking against the original):**\n\n- **Equivalent conductivity formula, topic 2.2 and 2.3:** the notes write Λeq = κ × 100 / N. For consistency with the molar conductivity formula (κ × 1000), this may be 1000. Kept as written.\n- **Spectator salt for Tl, topic 4.4:** the notes write "Ti" for the electrode in the KCl note. This is probably Tl (thallium). Kept as written.\n- **EMF equation factor, topic 6.3:** the notes write "2.03 RT / nF log K". This should be 2.303. Kept as written.\n- **Dry cell net reaction, topic 9.2:** the notes give Zn + MnO₂ + NH₄⁺ → MnO(OH) + [Zn(NH₃)₄]²⁺. This equation is not balanced. Kept as written.\n- **Mercury cell electrode labels, topic 9.3:** the notes label Zn(Hg) oxidation as "cathode" and HgO reduction as "anode". The usual labels are the reverse. Kept as written.\n- **Fuel cell classed as secondary, topic 9.1:** fuel cells are normally not rechargeable, so they are usually classed differently. Kept as written.\n- **Ni–Cd voltage, topic 9.5:** the notes give about 1.4 V for each cell. Recorded as written.\n- **Iron oxidation, topic 10.2:** the notes write 2Fe → Fe²⁺ + 4e⁻. The balanced half-reaction is Fe → Fe²⁺ + 2e⁻, so the coefficient may be wrong. Kept as written.\n- **Faraday\'s law equation, topic 8.6:** the notes write "w = (Q / EW) × F" in one line and "w = EW × Q / F" in another. The correct form is w = EW × Q / F. Recorded as written in both places.\n';
const corrections: Record<string, string> = {
  "Electrolytes are substances that carry a natural positive or negative electrical charge when dissolved in water.":
    "Electrolytes produce mobile ions that conduct electricity in aqueous solution or in the molten state.",
  "NH₄OH, Ca(OH)₂, Al(OH)₃ (weak bases)": "aqueous ammonia (a weak base)",
  "Higher concentration of solution gives less conductance.":
    "In dilute solutions, conductivity generally increases with electrolyte concentration at fixed temperature.",
  "The conductivity of an electrolyte containing 1 mole":
    "The conductance of a solution containing 1 mole",
  "The conductivity of 1 gram equivalent":
    "The conductance of a solution containing 1 gram equivalent",
  "κ × 100 /": "κ × 1000 /",
  "because the degree of dissociation increases and the total number of ions increases.":
    "because interionic attractions weaken; weak electrolytes also dissociate more.",
  "It is also called a galvanic cell or voltaic cell.":
    "A cell that converts a spontaneous chemical reaction into electrical energy is called a galvanic or voltaic cell.",
  "Daniel cell": "Daniell cell",
  "The solution has [Zn²⁺] > [SO₄²⁻].":
    "Anions from the salt bridge maintain neutrality.",
  "The solution has [Cu²⁺] < [SO₄²⁻].":
    "Cations from the salt bridge maintain neutrality.",
  "1 atm": "1 bar",
  "Standard state: 1 bar, 25 °C, 1 M.":
    "Standard state: unit activities and a standard pressure of 1 bar. Values are commonly tabulated at 25 °C.",
  "For a pure solid, liquid or gas at 1 bar, the molar concentration is taken as unity.":
    "Pure solids and pure liquids have unit activity. For an ideal gas, use the pressure divided by the standard pressure.",
  "E_cell = E°cell − (RT / nF) ln([M] / [Mⁿ⁺])":
    "E = E° − (RT / nF) ln(1 / [Mⁿ⁺])",
  "log₁₀K = 37 and K = 10³⁷": "log₁₀K ≈ 37.2 and K ≈ 1.6 × 10³⁷",
  "Ni–Cd cell and fuel cell": "Ni–Cd cell",
  "At cathode: 2MnO₂(s) + 2NH₄⁺(aq) + 2e⁻ → Mn₂O₃(s) + 2NH₃(g) + H₂O.":
    "At cathode: 2MnO₂ + 2NH₄⁺ + 2e⁻ → 2MnO(OH) + 2NH₃.",
  "Zn + MnO₂ + NH₄⁺ → MnO(OH) + [Zn(NH₃)₄]²⁺":
    "Zn + 2MnO₂ + 2NH₄⁺ → Zn²⁺ + 2MnO(OH) + 2NH₃",
  "a paste of HgO and KOH": "a paste of ZnO and KOH",
  "At the cathode: Zn(Hg)": "At the anode: Zn(Hg)",
  "At the anode: HgO": "At the cathode: HgO",
  "2Fe → Fe²⁺ + 4e⁻": "2Fe → 2Fe²⁺ + 4e⁻",
  "4OH⁻ → 4OH + 4e⁻; 4OH → 2H₂O(l) + O₂(g)": "4OH⁻ → 2H₂O(l) + O₂(g) + 4e⁻",
  "Cd + 2NiO₂ + 2H₂O → Cd(OH)₂ + 2Ni(OH)₂":
    "Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O",
  "Cd(OH)₂ + 2Ni(OH)₂ → Cd + 2NiO₂ + 2H₂O":
    "CdO + 2Ni(OH)₂ + H₂O → Cd + 2Ni(OH)₃",
  "NiO₂ (nickel(IV) oxide)": "Ni(OH)₃ (simplified representation)",
  "Cd(s) + 2OH⁻(aq) → Cd(OH)₂(s) + 2e⁻": "Cd + 2OH⁻ → CdO + H₂O + 2e⁻",
  "NiO₂(s) + 2H₂O + 2e⁻ → Ni(OH)₂(s) + 2OH⁻(aq)":
    "2Ni(OH)₃ + 2e⁻ → 2Ni(OH)₂ + 2OH⁻",
  "about 1.4 V": "about 1.2 V (nominal)",
  "Mg and metals below Mg can replace hydrogen in hot water or at high temperature.":
    "Mg reacts with hot water; metals such as Zn and Fe react with steam.",
  " (written as Ti in the notes)": "",
  " (as written in the notes)": "",
  " (as given in the notes)": "",
  " as written in the notes": "",
  " from the notes": "",
  " in the notes": "",
  "Graph (Λm against √c):": "Variation of Λm with √c:",
  "Formula: Λm = κ × 1000 / M, where M is the molarity (mol/L).":
    "Formula: Λm = κ × 1000 / M, where M is the molarity (mol/L) and κ is in S cm⁻¹. This gives Λm in S cm² mol⁻¹.",
};
const displayed = Object.entries(corrections)
  .reduce(
    (body, [before, after]) => body.replaceAll(before, after),
    transcription.split("\n---")[0].replace(/^- The notes write .*$/gm, ""),
  )
  .replace(/^(\*\*.+\*\*)\n\n- /gm, "$1\n- ");
const chapters = displayed.split(/^## TOPIC /m);
const checks: Record<string, string> = {
  "2.2":
    "For conductivity in S/cm and normality in equivalents per litre, the conversion factor is 1000 cm³ per litre.",
  "5.4":
    "The listed values are rounded reduction potentials for particular redox couples, not properties of isolated elements.",
  "5.6":
    "These trends are thermodynamic guides. Passivation, temperature and competing reactions can change the observed result.",
  "6.1":
    "Concentrations here approximate activities in dilute solutions. Use F in C mol⁻¹.",
  "8.2":
    "Discharge order is not universal. Concentration, electrode material and overpotential also affect the products.",
  "9.1":
    "A fuel cell requires a continuous external supply of reactants. It is not a rechargeable secondary cell.",
};
const keyTerms: Record<string, string[]> = {
  "1.1": ["Electrochemistry", "spontaneous", "non-spontaneous"],
  "1.2": ["conductors", "insulators"],
  "1.3": ["electrolytic conductors", "completely"],
  "1.4": ["fraction", "ionise"],
  "1.5": ["solvation", "viscosity"],
  "1.6": ["valence electrons", "decreases"],
  "1.7": ["hindrance", "ohm"],
  "1.8": ["reciprocal", "siemens"],
  "1.9": ["cell constant", "separation"],
  "1.10": ["Wheatstone bridge", "Balance condition"],
  "2.1": ["1 mole", "molarity"],
  "2.2": ["1 gram equivalent", "normality"],
  "2.3": ["equivalents per mole"],
  "2.4": ["Conductivity", "decreases", "increase"],
  "2.5": ["limiting molar conductivity", "straight line", "curve"],
  "3.1": ["infinite dilution", "sum"],
  "3.2": ["ionic equivalent conductivities"],
  "3.3": ["solubility"],
  "4.1": ["chemical energy", "galvanic cell"],
  "4.2": ["Anode", "Cathode", "phase boundary"],
  "4.3": ["electrical neutrality", "junction potential"],
  "4.4": ["redox reactions", "precipitate"],
  "4.5": ["electromotive force", "no current"],
  "4.6": ["standard reference electrode", "platinised"],
  "5.1": ["standard electrode potential"],
  "5.2": ["−0.76 V"],
  "5.3": ["+0.34 V"],
  "5.4": ["Hydrogen"],
  "5.5": ["reducing power"],
  "5.6": ["thermal stability"],
  "6.1": ["unit activity"],
  "6.2": ["Reaction quotient"],
  "6.3": ["equilibrium"],
  "6.4": ["free energy change"],
  "6.5": ["Maximum work"],
  "6.6": ["additive quantity"],
  "7.1": ["same material", "concentrations differ"],
  "7.2": ["Anode", "Cathode"],
  "7.3": ["spontaneous reaction"],
  "7.4": ["spontaneous reaction"],
  "8.1": ["direct electric current", "cations", "anions"],
  "8.2": ["higher reduction potential"],
  "8.3": ["Na metal", "Cl₂ gas"],
  "8.4": ["Copper", "Oxygen"],
  "8.5": ["directly proportional", "electric charge"],
  "8.6": ["mass deposited", "one mole of electrons"],
  "8.7": ["chemical equivalent weights"],
  "8.8": ["theoretical extent"],
  "9.1": ["series"],
  "9.2": ["zinc container", "graphite rod"],
  "9.3": ["zinc amalgam", "1.35 V"],
  "9.4": ["Discharging", "Charging"],
  "9.5": ["KOH", "nominal"],
  "9.6": ["porous graphite", "Water"],
  "10.1": ["Corrosion", "rusting"],
  "10.2": ["hydrated rust"],
  "10.3": ["Air and moisture", "salt water"],
  "10.4": ["galvanisation"],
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
/** 3D model opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; label: string; mode?: string }
> = {
  "1.3": { slug: "electrolytes", label: "Strong electrolyte", mode: "strong" },
  "1.4": { slug: "electrolytes", label: "Weak electrolyte", mode: "weak" },
  "1.7": { slug: "conductivity-cell", label: "Conductivity cell" },
  "1.9": { slug: "conductivity-cell", label: "Cell constant" },
  "2.4": { slug: "dilution", label: "What dilution does", mode: "strong" },
  "2.5": {
    slug: "dilution",
    label: "Weak electrolyte on dilution",
    mode: "weak",
  },
  "4.2": { slug: "daniell-cell", label: "Daniell cell at work" },
  "4.3": { slug: "daniell-cell", label: "Salt bridge in action" },
  "4.6": {
    slug: "hydrogen-electrode",
    label: "Standard hydrogen electrode",
    mode: "she",
  },
  "5.2": { slug: "hydrogen-electrode", label: "Measuring zinc", mode: "zinc" },
  "5.3": {
    slug: "hydrogen-electrode",
    label: "Measuring copper",
    mode: "copper",
  },
  "5.4": { slug: "series-towers", label: "Electrochemical series towers" },
  "5.6": {
    slug: "metal-displacement",
    label: "Metal displacement",
    mode: "zinc",
  },
  "7.2": { slug: "concentration-cell", label: "Zinc concentration cell" },
  "8.1": { slug: "molten-nacl", label: "Electrolytic cell" },
  "8.3": { slug: "molten-nacl", label: "Electrolysis of molten NaCl" },
  "8.4": { slug: "copper-electrolysis", label: "Electrolysis of CuSO₄" },
  "8.5": { slug: "copper-electrolysis", label: "Faraday’s first law" },
  "9.2": { slug: "dry-cell", label: "Inside a dry cell" },
  "9.4": {
    slug: "lead-storage",
    label: "Lead storage battery",
    mode: "discharge",
  },
  "9.6": { slug: "fuel-cell", label: "Hydrogen–oxygen fuel cell" },
  "10.2": {
    slug: "rusting",
    label: "Rusting under a water drop",
    mode: "bare",
  },
  "10.4": { slug: "rusting", label: "Galvanised iron", mode: "zinc" },
};
export function topic(number: number) {
  const [, ...sections] = chapters[number].trim().split(/^#### /m);
  return function ElectrochemistryTopic() {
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
              {passage(lines.join("\n"), id)}
              {modelLinks[id] && (
                <View3DButton
                  modelSlug={modelLinks[id].slug}
                  mode={modelLinks[id].mode}
                  label={`View 3D · ${modelLinks[id].label}`}
                />
              )}
              {checks[id] && (
                <Note>
                  <strong>Accuracy note: </strong>
                  {checks[id]}
                </Note>
              )}
              {links.map((item) => (
                <div key={item.slug} className="space-y-2">
                  <Formula expression={item.formula} formulaSlug={item.slug} />
                  {item.sections.includes(id) && (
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
