import React from "react";
import {
  Section,
  Box,
  Table,
  Note,
  FormulaStudioButton,
  Formula,
  View3DButton,
} from "../electrochemistry/topic-ui";
import { experiments } from "./formulas";

const chapters = `# Amines: Structured Notes

Amines can be considered as derivatives of ammonia, obtained by replacement of one, two or all three hydrogen atoms by alkyl and/or aryl groups.


## TOPIC 1: Structure and Classification of Amines

#### 1.1 Basic structure

- Amines are derivatives of ammonia (NH₃).
- Nitrogen in simple alkylamines is **sp³ hybridised**.
- The electron-pair geometry around this nitrogen is **tetrahedral**.
- The molecular shape around nitrogen is **pyramidal**.
- The fourth orbital of nitrogen in these amines contains an **unshared pair of electrons**.
- Because of this lone pair, the bond angle is **less than 109.5°**. (It is 108° in trimethylamine.)

#### 1.2 Classification of amines

| Type | Definition | General formula | Example |
| --- | --- | --- | --- |
| Primary (1°) | One H atom of ammonia is replaced by an alkyl or aryl group | R–NH₂ | R–NH₂, C₆H₅–NH₂ |
| Secondary (2°) | Two H atoms of ammonia are replaced by alkyl or aryl groups | R–NH–R | Ar–NH–Ar |
| Tertiary (3°) | Three H atoms of ammonia are replaced by alkyl or aryl groups | R₃N (R–N(R)–R) | Ar–N(Ar)–Ar |

#### 1.3 Stepwise progression from ammonia

NH₃ → R–NH₂ (1°, primary) → R–NH–R (2°, secondary) → R₃N (3°, tertiary)


## TOPIC 2: Nomenclature of Amines

#### 2.1 Primary amines

- Common name: **alkylamines**
- IUPAC name: **alkanamines**

| Structure | Common name | IUPAC name |
| --- | --- | --- |
| CH₃–CH(NH₂)–CH₃ | Isopropylamine | Propan-2-amine |
| CH₃–NH₂ | Methylamine | Methanamine |
| CH₃–CH₂–NH₂ | Ethylamine | Ethanamine |
| (CH₃)₂CH–CH₂–NH₂ | — | 2-Methylpropan-1-amine |
| C₆H₅–NH₂ | Aniline | Benzenamine (or aniline) |
| C₆H₅–CH₂–NH₂ | Benzylamine | Phenylmethanamine |

#### 2.2 Secondary amines

Secondary amines are of two types:

**(a) Simple 2° amine (R–NH–R)**
- Common name: **dialkylamine**
- IUPAC name: **N-alkylalkanamine**

**(b) Mixed 2° amine (R–NH–R′)**
- Common name: **alkyl alkylamine**
- IUPAC name: **N-alkylalkanamine**, where the smaller alkyl group (fewer carbon atoms) is written as the N-substituent.

| Structure | Common name | IUPAC name |
| --- | --- | --- |
| CH₃–NH–CH₃ | Dimethylamine | N-Methylmethanamine |
| CH₃–NH–C₂H₅ | Ethylmethylamine | N-Methylethanamine |
| CH₃–CH₂–CH₂–NH–CH₂–CH₃ | Ethylpropylamine | N-Ethylpropan-1-amine |
| C₆H₅–NH–CH₃ | Methylaniline | N-Methylbenzenamine |

#### 2.3 Tertiary amines

| Structure | Common name | IUPAC name |
| --- | --- | --- |
| (CH₃)₃N | Trimethylamine | N,N-Dimethylmethanamine |
| C₆H₅–N(CH₃)₂ | N,N-Dimethylaniline | N,N-Dimethylaniline |
| (C₆H₅)₃N | Triphenylamine | N,N-Diphenylbenzenamine |
| C₆H₅–N(CH₃)(C₂H₅) | N-Ethyl-N-methylaniline | N-Ethyl-N-methylbenzenamine |

#### 2.4 Substituted aniline

- 4-Bromoaniline (common name: **p-bromoaniline**), IUPAC name: **4-bromobenzenamine** or **4-bromoaniline**.


## TOPIC 3: Methods of Preparation

#### 3.1 Reduction of nitro compounds

- Nitro compounds are reduced to amines by:
  - Passing hydrogen gas in the presence of **Ni, Pd or Pt**, or
  - Reduction with a metal in acidic medium.
- Example (nitrobenzene → aniline):
  - C₆H₅NO₂ + 3H₂ →(Pd) C₆H₅NH₂ + 2H₂O
- **Preferred method: Fe/HCl**
  - Fe + 2HCl → FeCl₂ + H₂
  - FeCl₂ + 2H₂O ⇌ Fe(OH)₂ + 2HCl (simplified hydrolysis)
  - HCl is regenerated during the reaction, so only a catalytic amount is needed.

#### 3.2 Reduction of nitriles

- Nitriles are reduced to amines by:
  - LiAlH₄ or Na/C₂H₅OH (ethanolic sodium), or
  - H₂/Ni (catalytic hydrogenation).
- Reduction **retains the nitrile carbon**. The extra carbon enters earlier when an alkyl halide is converted into a nitrile.
- Example: CH₃–C≡N + 2H₂ →(Ni) CH₃–CH₂–NH₂ (ethanamine)

#### 3.3 Reduction of amides

- LiAlH₄ reduces the amide carbonyl to a methylene group.
- Example: CH₃–CO–NH₂ + 4[H] → CH₃–CH₂–NH₂ + H₂O

#### 3.4 Ammonolysis (Hofmann's ammonolysis)

- An alkyl halide (R–X) reacts with an **alcoholic solution of ammonia**. The halogen atom is replaced by the –NH₂ group. This cleavage of R–X by ammonia is called **ammonolysis**.
- Reaction sequence:
  - R–X + NH₃ → R–NH₂ (1° amine) + HX
  - R–NH₂ + R–X → R₂NH (2° amine) + HX
  - R₂NH + R–X → R₃N (3° amine) + HX
  - R₃N + R–X → R₄N⁺X⁻ (quaternary ammonium salt)
- Reactivity order of alkyl halides: **RI > RBr > RCl**
- To obtain RNH₂ as the major product, use **ammonia in excess**.
- **Drawback:** a mixture of 1°, 2°, 3° amines and quaternary salts is obtained.

#### 3.5 Hofmann bromamide reaction (degradation)

- Primary amines are prepared by treating an amide with Br₂ and KOH or NaOH.
- Example: CH₃–CO–NH₂ + Br₂ + 4KOH → CH₃–NH₂ + K₂CO₃ + 2KBr + 2H₂O
- **Note:** The amine produced has **one carbon atom less** than the parent amide.

#### 3.6 Gabriel phthalimide reaction

- Phthalimide is treated with ethanolic KOH (–H₂O) to form potassium phthalimide.
- This reacts with R–X (–KX) to form **N-alkylphthalimide**.
- On hydrolysis with aqueous NaOH (2NaOH), it gives **sodium phthalate** and **R–NH₂ (1° amine)**.
- **Note:**
  - Used for the preparation of **1° amines**.
  - Only **aliphatic amines** are prepared this way, because nucleophilic substitution is not feasible on aromatic halides.

#### 3.7 Reduction of isocyanides (carbylamines)

- Isocyanides (carbylamines) are reduced with H₂/Pt or LiAlH₄ to give **2° amines**.
- Example: CH₃–CH₂–N≡C →(H₂/Pt or LiAlH₄) CH₃–CH₂–NH–CH₃ (2° amine)


## TOPIC 4: Physical Properties of Amines

#### 4.1 Appearance and odour

- **Lower amines** are colourless gases with a **fishy odour**. They develop colour on oxidation.
- **Higher amines** are colourless liquids or solids.

#### 4.2 Solubility in water

- **Lower amines** are soluble in water because they form **hydrogen bonds** with water molecules.
- Water solubility generally falls for **higher amines** because the alkyl part increases in size.
- Hydrogen bonds can run in either direction: N–H···O and O–H···N hydrogen bonding between amine and water molecules.

#### 4.3 Boiling points

- Boiling points of amines are comparatively **high** because of **intermolecular hydrogen bonding**.
- Typical order for comparable isomeric amines:
  - **1° amine > 2° amine > 3° amine**
- Reason: tertiary amines **cannot donate H-bonds to one another** because they have no N–H bond.

#### 4.4 Solubility compared with alcohols

- Some amines are **less soluble than comparable alcohols** because of the difference in **electronegativity** (N is less electronegative than O, so N–H···O bonds are weaker than O–H···O bonds).


## TOPIC 5: Basic Nature of Amines

#### 5.1 Lewis base behaviour

- Because of the lone pair of electrons on nitrogen, amines show basic nature. They behave as **Lewis bases** (lone-pair donors).
- Reaction with an acid gives a salt:
  - R–NH₂ + HX → R–NH₃⁺X⁻ (salt)
  - C₆H₅–NH₂ + HX → C₆H₅–NH₃⁺X⁻ (anilinium salt)

#### 5.2 Regeneration of amine from its salt

- Treating the salt with a base regenerates the amine:
  - R–NH₃⁺X⁻ + NaOH → NaX + H₂O + R–NH₂

#### 5.3 Solubility and separation

- A neutral amine can dissolve in an organic solvent such as ether. Dilute acid converts it to an **ionic ammonium salt**, which favours the aqueous layer.
- A neutral organic impurity remains in the organic layer. Adding base to the aqueous layer regenerates the free amine.

#### 5.4 Basic strength: K_b and pK_b

- R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻
- The base dissociation constant **Kᵦ** measures the extent of proton acceptance. The activity of liquid water is included in the constant.
- A **larger Kᵦ** means a **smaller pKᵦ** and a stronger base. A drop of one pKᵦ unit means a tenfold increase in Kᵦ.

#### 5.5 Basicity order of common amines

- **Aliphatic amines > NH₃ > Aromatic amines**


## TOPIC 6: Factors Affecting Basicity of Amines

#### 6.1 +I effect (gas phase)

Basicity reflects the balance of **inductive effects**, **solvation** and **steric hindrance**.

- Electron-releasing alkyl groups (–R) increase the electron density on nitrogen, making it a better electron-pair donor. Basicity therefore increases.
- Order in the gas phase:
  - NH₃ < 1° amine < 2° amine < 3° amine (increasing basicity)
  - Basicity increases with the number of alkyl groups.

#### 6.2 Solvation effect (aqueous phase)

- In aqueous medium, solvation also contributes to basicity, and **solvation can outweigh the +I effect**.
- The ammonium ion formed by a 1° amine has **three N–H hydrogens**, so it forms up to **three N–H hydrogen bonds** with water. This makes it more stable.
- Order due to solvation: **1° > 2° > 3°**
- The larger the ion, the lower the solvation, the less stable the ion, and the lower the basicity.

#### 6.3 Steric hindrance

- Alkyl groups crowd the nitrogen and hinder the approach of protons and solvent molecules.
- Accessibility of nitrogen in comparable alkylamines: **1° > 2° > 3°**

#### 6.4 Basic strength of methylamines

- NH₃ < (CH₃)₃N < CH₃NH₂ < (CH₃)₂NH
- **Overall order in aqueous medium: 2° > 1° > 3° > NH₃**

#### 6.5 Basic strength of ethylamines

- NH₃ < C₂H₅–NH₂ < (C₂H₅)₃N < (C₂H₅)₂NH
- **Overall order: 2° > 3° > 1° > NH₃**

#### 6.6 Aryl amine vs ammonia (NH₃ > aniline)

- In aniline, the lone pair on nitrogen is **delocalised into the benzene ring** (electron-withdrawing resonance). It is therefore less available to donate an electron pair to a proton (H⁺).
- Resonance structures show the lone pair moving into the ring at the ortho and para positions.
- Protonation removes this lone pair from conjugation. The neutral amine therefore gains resonance stabilisation that its conjugate acid lacks. Aniline is **less basic** than ammonia.


## TOPIC 7: Reactions Involving Alkyl and Acyl Groups

#### 7.1 Alkylation (addition of alkyl group)

- 1° amine: R–NH₂ + X–R′ → R–NH–R′ + HX
- 2° amine: R–NH–R′ + X–R″ → R–N(R′)–R″ + HX

#### 7.2 Menshutkin reaction (quaternary ammonium salt)

- A 3° amine reacts with an alkyl halide (R–X) to give a **quaternary ammonium salt**, releasing a halide ion.
- R₂–N(R₃)–R₁ + R–X → R–N⁺(R₁)(R₂)(R₃) X⁻ (quaternary salt)

#### 7.3 Acylation

- Primary and secondary amines react with **acyl chloride, anhydride or ester** to form an **amide**. This is called **acylation**.
- Example: C₂H₅–NH₂ + Cl–CO–CH₃ → C₂H₅–NH–CO–CH₃ + HCl
  - Product: N-ethylethanamide.
- With a 2° amine (C₂H₅)₂NH + CH₃COCl → N,N-diethylethanamide + HCl.
- Aniline with ethanoic anhydride:
  - C₆H₅–NH₂ + (CH₃CO)₂O → C₆H₅–NH–CO–CH₃ (N-phenylethanamide, acetanilide) + CH₃COOH
- **Distinguishing test:** 3° amines do **not** show this reaction because they have **no replaceable H**.

#### 7.4 Benzoylation

- Amines react with **benzoyl chloride (C₆H₅COCl)** to give N-substituted benzamide.
- Example: CH₃–NH₂ (methanamine) + C₆H₅COCl → C₆H₅–CO–NH–CH₃ (N-methylbenzamide) + HCl


## TOPIC 8: Distinguishing Tests for Amines

#### 8.1 Carbylamine reaction (isocyanide test) for 1° amines

- On heating a 1° amine with chloroform (CHCl₃) and ethanolic KOH, a **foul-smelling isocyanide (carbylamine)** forms.
- Equation: R–NH₂ + CHCl₃ + 3KOH →(Δ) 3KCl + 3H₂O + R–N≡C
- Used as a **test for 1° amines**, because only 1° amines show this reaction. 2° and 3° amines do not.

#### 8.2 Reaction with nitrous acid (HNO₂)

- Nitrous acid is freshly prepared **in situ**: NaNO₂ + HCl → NaCl + HNO₂

**(i) Aliphatic amines**
- R–NH₂ + NaNO₂ + 2HCl →(0–5 °C) R–N₂⁺Cl⁻ + NaCl + 2H₂O (unstable diazonium intermediate)
- The diazonium salt then reacts with H⁺/OH⁻ (water):
  - R–N₂⁺Cl⁻ + H–OH → N₂↑ + HCl + R–OH (alcohol)

**(ii) Aromatic amines**
- C₆H₅–NH₂ + NaNO₂ + 2HCl →(273–278 K) C₆H₅–N₂⁺Cl⁻ + NaCl + 2H₂O
- Benzenediazonium chloride + H–OH → C₆H₅–OH (phenol) + N₂↑ + HCl

#### 8.3 Reaction with aryl sulphonyl chloride (Hinsberg test)

- **Hinsberg reagent:** benzenesulphonyl chloride (C₆H₅SO₂Cl), also known as **Hinsberg's reagent**.
- Used to distinguish **1°, 2° and 3° amines**.

**(i) 1° amine**
- C₂H₅–NH₂ + Cl–SO₂–C₆H₅ → C₂H₅–NH–SO₂–C₆H₅ + HCl
- Product: **N-ethylbenzenesulphonamide**
- It is **acidic and soluble in alkali** because it still has an N–H hydrogen.

**(ii) 2° amine**
- (C₂H₅)₂NH + Cl–SO₂–C₆H₅ → (C₂H₅)₂N–SO₂–C₆H₅ + HCl
- Product: **N,N-diethylbenzenesulphonamide**
- It is **not acidic and insoluble in alkali** because it has no N–H hydrogen.

**(iii) 3° amine**
- Does not react, because it has **no available H**. So the Hinsberg test distinguishes 1° and 2° amines from 3° amines.


## TOPIC 9: Electrophilic Substitution Reactions of Aniline

#### 9.1 Directing effect and activation

- The –NH₂ group in aniline is an **ortho and para directing group** and is **highly activating**, because electron density increases at the ortho and para positions of the benzene ring.
- Because of this high reactivity, substitution occurs at the ortho and para positions, and sometimes more than once.

#### 9.2 Bromination

- Aniline reacts with bromine water to give a **white precipitate** of **2,4,6-tribromoaniline**.
- C₆H₅NH₂ + 3Br₂ →(H₂O) 2,4,6-tribromoaniline (white ppt) + 3HBr

#### 9.3 Protection of –NH₂ group (acetylation)

- To prepare a **monosubstituted** aniline derivative, the –NH₂ group is first protected by acetylation.
- Steps:
  1. Acetylation with acetic anhydride in pyridine: C₆H₅NH₂ → C₆H₅NH–CO–CH₃ (acetanilide) + CH₃COOH
  2. Substitution on the protected ring (for example, bromination)
  3. Hydrolysis with H₃O⁺ / OH⁻ to regenerate the substituted amine.
- Example: acetanilide → p-bromoacetanilide → p-bromoaniline (on hydrolysis)

#### 9.4 Nitration

- **Generation of electrophile:** HNO₃ + H₂SO₄ → NO₂⁺ (nitronium ion) + H₂O + HSO₄⁻
- **Direct nitration of aniline (HNO₃ + H₂SO₄):**
  - o-Nitroaniline: about **2%**
  - p-Nitroaniline: about **51%** (major product)
  - m-Nitroaniline: about **47%**
- Reason for meta product: HNO₃ and H₂SO₄ are strong acids and release H⁺. Aniline is **protonated** to form the **anilinium ion (–NH₃⁺)**, which is **meta directing**. So a meta derivative is also formed.
- **Controlled nitration (with protection):**
  - Protect –NH₂ by acetylation → acetanilide
  - Nitrate with HNO₃ + H₂SO₄ → p-nitroacetanilide (major)
  - Hydrolyse (H⁺/OH⁻) → **p-nitroaniline** as the major product.

#### 9.5 Sulphonation

- Aniline + H₂SO₄ → anilinium hydrogen sulphate (C₆H₅NH₃⁺ HSO₄⁻)
- On heating (rearrangement, –H₂O) → **p-aminobenzenesulphonic acid**.
- This exists as a **zwitter ion** (inner salt) with NH₃⁺ and SO₃⁻ groups.

#### 9.6 Mechanism of sulphonation

- **Generation of electrophile (SO₃H⁺):**
  - H–O–SO₃H + H–O–SO₃H → HSO₄⁻ + H–O⁺(H)–SO₃H
  - H–O⁺(H)–SO₃H + H₂O → SO₃H⁺ (electrophile) + H₃O⁺
- Acetylated aniline (acetanilide) reacts with SO₃H⁺ in conc. H₂SO₄ to give the sulphonated acetanilide.
- Acidic or alkaline hydrolysis removes the acetyl group and gives p-aminobenzenesulphonic acid, which exists as the zwitter ion.

#### 9.7 Summary: directing effects

| Compound | Directing effect |
| --- | --- |
| Aniline (–NH₂) | Ortho and para directing |
| Nitrobenzene (–NO₂) | Meta directing |


## TOPIC 10: Diazonium Salts

#### 10.1 Definition and general formula

- Diazonium salts have the general formula **RN₂⁺X⁻**
  - R = aryl group (Ar) or alkyl group
  - X⁻ = Cl⁻, Br⁻, HSO₄⁻, BF₄⁻, etc.
- Examples:
  - Benzenediazonium chloride: C₆H₅N₂⁺Cl⁻
  - Benzenediazonium hydrogen sulphate: C₆H₅N₂⁺HSO₄⁻

#### 10.2 Stability

- **Alkyl diazonium salts** are highly unstable.
- **Aryl diazonium salts** are stable for a short time at **low temperature**, due to **resonance** that delocalises the positive charge into the ring.

#### 10.3 Preparation: diazotisation

- Benzenediazonium chloride is prepared by reacting aniline with nitrous acid at low temperature:
  - C₆H₅NH₂ + NaNO₂ + 2HCl →(273–278 K) C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O
- This reaction is called **diazotisation**.

#### 10.4 Physical properties

- Colourless crystalline solid.
- Readily soluble in water.
- Stable in cold water but reacts with hot water.
- Decomposes easily in dry state, because **N₂ is a strong leaving group**.
- **Benzenediazonium fluoroborate** (C₆H₅N₂⁺BF₄⁻) is **insoluble in water** and more stable than the chloride. Dry diazonium salts can be hazardous.

#### 10.5 Chemical properties: removal of N₂ (replacement reactions)

Because the diazonium group is a good leaving group, it is substituted by Cl⁻, Br⁻, I⁻, CN⁻, etc. The N₂ escapes as a gas.

**(i) Sandmeyer reaction**
- Cl⁻, Br⁻ and CN⁻ are introduced into the benzene ring in the presence of **Cu(I)**.
- C₆H₅N₂⁺Cl⁻ →(CuCl/HCl ) C₆H₅Cl + N₂
- C₆H₅N₂⁺Cl⁻ →(CuBr/HBr ) C₆H₅Br + N₂
- C₆H₅N₂⁺Cl⁻ →(CuCN/KCN ) C₆H₅CN + N₂

**(ii) Gattermann reaction**
- Cl⁻ and Br⁻ are introduced by treating the diazonium salt with the corresponding halogen acid in the presence of **copper powder**.
- C₆H₅N₂⁺Cl⁻ →(Cu powder/HCl ) C₆H₅Cl + N₂
- C₆H₅N₂⁺Cl⁻ →(Cu powder/HBr ) C₆H₅Br + N₂

- **Note:** The Sandmeyer reaction gives a **better yield** than the Gattermann reaction.

**(iii) Replacement by iodide ion**
- C₆H₅N₂⁺X⁻ + KI → C₆H₅I + KX + N₂

**(iv) Balz–Schiemann reaction (replacement by fluoride ion)**
- C₆H₅N₂⁺BF₄⁻ →(Δ) C₆H₅F + BF₃ + N₂

**(v) Replacement by H (deamination)**
- C₆H₅N₂⁺Cl⁻ + H₃PO₂ (phosphinic acid) + H₂O → C₆H₆ + N₂ + H₃PO₃ + HCl
- C₆H₅N₂⁺Cl⁻ + CH₃CH₂OH (ethanol) → C₆H₆ + N₂ + CH₃CHO + HCl

**(vi) Replacement by –OH group**
- C₆H₅N₂⁺Cl⁻ + H₂O (on warming) → C₆H₅OH (phenol) + N₂ + HCl

**(vii) Replacement by –NO₂ group**
- C₆H₅N₂⁺Cl⁻ + HBF₄ → C₆H₅N₂⁺BF₄⁻ + HCl
- C₆H₅N₂⁺BF₄⁻ + NaNO₂ / Cu, Δ → C₆H₅NO₂ (nitrobenzene) + N₂ + NaBF₄

#### 10.6 Chemical properties: retention of the diazo group

**Coupling reaction (dye test for primary aromatic amines)**
- In azo coupling the two nitrogen atoms are retained in the **–N=N–** bridge. Coupling usually occurs at the para position if it is free.
- With **phenol in alkaline medium**, benzenediazonium chloride gives **p-hydroxyazobenzene** (orange dye).
  - C₆H₅N₂⁺Cl⁻ + C₆H₅OH + NaOH → C₆H₅–N=N–C₆H₄–OH + NaCl + H₂O
- With **aniline in mildly acidic medium**, it gives **p-aminoazobenzene** (yellow dye).
  - C₆H₅N₂⁺Cl⁻ + C₆H₅NH₂ → C₆H₅–N=N–C₆H₄–NH₂ + HCl`.split(/^## TOPIC /m);
function passage(body: string) {
  function inline(text: string) {
    return text
      .split(/(\*\*.*?\*\*)/)
      .map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          part
        ),
      );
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
      if (heading && lines.length === 1)
        return (
          <h3 key={i} className="font-semibold">
            {heading}
          </h3>
        );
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
export const modelLinks: Record<
  string,
  { slug: string; mode: string; label: string }[]
> = {
  "1.1": [{ slug: "amine-types", mode: "types", label: "Shape of an amine" }],
  "1.2": [
    { slug: "amine-types", mode: "types", label: "1°, 2° and 3° amines" },
  ],
  "1.3": [
    { slug: "amine-types", mode: "types", label: "From ammonia to 3° amine" },
  ],
  "3.1": [
    {
      slug: "nitro-reduction",
      mode: "palladium",
      label: "Reduction on palladium",
    },
    { slug: "nitro-reduction", mode: "iron", label: "Fe and HCl cycle" },
  ],
  "3.2": [{ slug: "carbon-count", mode: "nitrile", label: "Nitrile to amine" }],
  "3.3": [{ slug: "carbon-count", mode: "amide", label: "Amide to amine" }],
  "3.4": [
    { slug: "ammonolysis", mode: "steps", label: "The four steps" },
    { slug: "ammonolysis", mode: "excess", label: "Excess ammonia" },
  ],
  "3.5": [
    {
      slug: "hofmann-bromamide",
      mode: "ethanamide",
      label: "Hofmann bromamide reaction",
    },
  ],
  "3.6": [
    { slug: "gabriel-synthesis", mode: "gabriel", label: "Gabriel synthesis" },
  ],
  "3.7": [
    {
      slug: "carbon-count",
      mode: "isocyanide",
      label: "Isocyanide to 2° amine",
    },
  ],
  "4.2": [
    { slug: "hydrogen-bonding", mode: "water", label: "Amines in water" },
  ],
  "4.3": [
    {
      slug: "hydrogen-bonding",
      mode: "boiling",
      label: "Hydrogen bonds and boiling points",
    },
  ],
  "4.4": [
    { slug: "hydrogen-bonding", mode: "water", label: "Amines in water" },
  ],
  "5.1": [{ slug: "basic-nature", mode: "salt", label: "Salt formation" }],
  "5.2": [
    { slug: "basic-nature", mode: "salt", label: "Getting the amine back" },
  ],
  "5.3": [
    { slug: "basic-nature", mode: "separate", label: "Separating funnel" },
  ],
  "5.4": [
    { slug: "basic-strength", mode: "methyl", label: "Compare basic strength" },
  ],
  "5.5": [
    { slug: "aniline-resonance", mode: "proton", label: "Aniline and ammonia" },
  ],
  "6.1": [{ slug: "basic-strength", mode: "gas", label: "Gas phase order" }],
  "6.2": [
    {
      slug: "basic-strength",
      mode: "solvation",
      label: "Solvation of ammonium ions",
    },
  ],
  "6.3": [
    {
      slug: "basic-strength",
      mode: "solvation",
      label: "Crowding around nitrogen",
    },
  ],
  "6.4": [{ slug: "basic-strength", mode: "methyl", label: "Methylamines" }],
  "6.5": [{ slug: "basic-strength", mode: "ethyl", label: "Ethylamines" }],
  "6.6": [
    {
      slug: "aniline-resonance",
      mode: "resonance",
      label: "Lone pair in the ring",
    },
    { slug: "aniline-resonance", mode: "proton", label: "Aniline and ammonia" },
  ],
  "7.1": [{ slug: "ammonolysis", mode: "steps", label: "Alkylation steps" }],
  "7.2": [{ slug: "ammonolysis", mode: "steps", label: "Quaternary salt" }],
  "7.3": [
    { slug: "acylation", mode: "ethanoyl", label: "Acylation" },
    {
      slug: "acylation",
      mode: "tertiary",
      label: "Why 3° amines do not react",
    },
  ],
  "7.4": [{ slug: "acylation", mode: "benzoyl", label: "Benzoylation" }],
  "8.1": [
    { slug: "carbylamine-test", mode: "primary", label: "1° amine" },
    { slug: "carbylamine-test", mode: "secondary", label: "2° amine" },
  ],
  "8.2": [
    { slug: "nitrous-acid", mode: "alkyl", label: "Aliphatic amine" },
    { slug: "nitrous-acid", mode: "aryl", label: "Aromatic amine" },
  ],
  "8.3": [
    { slug: "hinsberg-test", mode: "primary", label: "1° amine" },
    { slug: "hinsberg-test", mode: "secondary", label: "2° amine" },
    { slug: "hinsberg-test", mode: "tertiary", label: "3° amine" },
  ],
  "9.1": [
    {
      slug: "aniline-resonance",
      mode: "resonance",
      label: "Electron-rich ortho and para",
    },
  ],
  "9.2": [
    { slug: "aniline-bromination", mode: "direct", label: "Bromine water" },
  ],
  "9.3": [
    {
      slug: "aniline-bromination",
      mode: "protected",
      label: "Protection of –NH₂",
    },
  ],
  "9.4": [
    { slug: "aniline-nitration", mode: "direct", label: "Direct nitration" },
    { slug: "aniline-nitration", mode: "protected", label: "Protected route" },
  ],
  "9.5": [{ slug: "sulphonation", mode: "zwitterion", label: "Zwitter ion" }],
  "9.6": [
    { slug: "sulphonation", mode: "zwitterion", label: "Sulphonation steps" },
  ],
  "9.7": [
    {
      slug: "aniline-nitration",
      mode: "direct",
      label: "Ortho–para and meta directing",
    },
  ],
  "10.1": [
    { slug: "nitrous-acid", mode: "aryl", label: "Making a diazonium salt" },
  ],
  "10.2": [
    { slug: "nitrous-acid", mode: "alkyl", label: "Alkyl: breaks down" },
    { slug: "nitrous-acid", mode: "aryl", label: "Aryl: stable when cold" },
  ],
  "10.3": [{ slug: "nitrous-acid", mode: "aryl", label: "Diazotisation" }],
  "10.4": [
    {
      slug: "diazonium-reactions",
      mode: "hydroxy",
      label: "Reaction with warm water",
    },
  ],
  "10.5": [
    {
      slug: "diazonium-reactions",
      mode: "chloro",
      label: "Sandmeyer reaction",
    },
    { slug: "diazonium-reactions", mode: "iodo", label: "Replacement by –I" },
    {
      slug: "diazonium-reactions",
      mode: "fluoro",
      label: "Balz–Schiemann reaction",
    },
    { slug: "diazonium-reactions", mode: "hydro", label: "Replacement by –H" },
    {
      slug: "diazonium-reactions",
      mode: "hydroxy",
      label: "Replacement by –OH",
    },
    {
      slug: "diazonium-reactions",
      mode: "nitro",
      label: "Replacement by –NO₂",
    },
  ],
  "10.6": [
    { slug: "azo-coupling", mode: "phenol", label: "Orange dye" },
    { slug: "azo-coupling", mode: "aniline", label: "Yellow dye" },
  ],
};
export function topic(number: number) {
  const [, ...sections] = chapters[number].trim().split(/^#### /m);
  return function AminesTopic() {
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
              chapterId="chem-c09"
              key={id}
              topic={number}
              n={Number(id.split(".")[1])}
              title={title.join(" ")}
            >
              {id === "1.1" && <Note>{chapters[0].split("\n")[2]}</Note>}
              {passage(lines.join("\n"))}
              {id === "8.3" && (
                <Table
                  head={["Amine", "Sulphonamide", "Behaviour in alkali"]}
                  rows={[
                    ["Primary", "One N–H remains", "Soluble as a salt"],
                    ["Secondary", "No N–H remains", "Insoluble"],
                    [
                      "Tertiary",
                      "No sulphonamide",
                      "Free amine dissolves in dilute acid",
                    ],
                  ]}
                />
              )}
              {modelLinks[id]?.map((link) => (
                <View3DButton
                  key={`${link.slug}-${link.mode}`}
                  chapterSlug="amines"
                  modelSlug={link.slug}
                  mode={link.mode}
                  label={`View 3D · ${link.label}`}
                />
              ))}
              {links.map((item) => (
                <div key={item.slug} className="space-y-2">
                  <Formula
                    chapterSlug="amines"
                    expression={item.formula}
                    formulaSlug={item.slug}
                  />
                  {item.sections.includes(id) && (
                    <FormulaStudioButton
                      chapterSlug="amines"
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
