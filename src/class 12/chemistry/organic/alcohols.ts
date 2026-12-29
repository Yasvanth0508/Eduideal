import { makeTopic } from "./lesson";
import { alcoholsExperiments } from "./formulas";
import { modelLinks } from "../alcohols-phenols-ethers/3d-models/links";

const sections = `
#### 1.1 Classification by number of –OH groups
- **Alcohols (R–OH):** the –OH group is attached to a saturated carbon atom.
- **Phenols (Ar–OH):** the –OH group is attached directly to an aromatic ring.
- **Ethers (R–O–R′):** oxygen connects two alkyl or aryl groups. Compare ethanol, CH₃CH₂OH, with its isomer dimethyl ether, CH₃OCH₃.

| Type | Definition | Example |
| --- | --- | --- |
| Monohydric | Only one –OH group | CH₃–OH, phenol |
| Dihydric | Contains two –OH groups | Ethane-1,2-diol, catechol |
| Trihydric | Three –OH groups | Glycerol, pyrogallol |

Alcohols with several –OH groups are called **polyhydric alcohols**.

#### 1.2 Classification of monohydric alcohols by the carbon bearing –OH

**(i) Compounds containing C(sp³)–OH bond**
- **(a) Primary (1°):** the –OH carbon is attached to one other carbon. Example: CH₃–CH₂–OH.
- **Secondary (2°):** the –OH carbon is attached to two other carbons. Example: CH₃–CH(OH)–CH₃.
- **Tertiary (3°):** the –OH carbon is attached to three other carbons. Example: (CH₃)₃C–OH.
- **(b) Allylic alcohol:** the –OH group is attached to an sp³ carbon, which is attached to an sp² carbon (C=C). Example: CH₂=CH–CH₂–OH.
  - 1° allylic alcohol: =C–C(H)(H)–OH
  - 2° allylic alcohol: =C–C(H)(R)–OH
  - 3° allylic alcohol: =C–C(R)(R)–OH
- **(c) Benzylic alcohol:** the –OH group is attached to an sp³ carbon, which is attached to a benzene ring (sp² carbon).
  - 1° benzylic alcohol: C₆H₅–CH₂–OH
  - 2° benzylic alcohol: C₆H₅–CH(R)–OH
  - 3° benzylic alcohol: C₆H₅–C(R)(R)–OH
  - Here R = alkyl or aryl.

**(ii) Compounds containing sp² hybridised carbon**
- **(a) Vinylic alcohol:** –C=C–OH (the –OH is on an sp² carbon of a C=C bond).
- **(b) Phenols:** –OH is attached directly to an sp² carbon of the benzene ring.

#### 1.3 Classification of ethers

- **Symmetrical (simple) ethers:** R–O–R′, where R = R′. Examples: CH₃–O–CH₃, CH₃CH₂–O–CH₂CH₃, diphenyl ether.
- **Unsymmetrical (mixed) ethers:** R–O–R′, where R ≠ R′. Examples: CH₃–O–C₂H₅, C₆H₅–O–CH₂CH₃.

#### 2.1 Alcohols: nomenclature

- **IUPAC name:** choose the longest chain containing the –OH carbon. Give the –OH group the lowest possible locant and use the suffix **-ol**. For several groups use **-diol** or **-triol**.
- **Common name:** alkyl group + alcohol.

| Structure | IUPAC name | Common name |
| --- | --- | --- |
| CH₃–OH | Methanol | Methyl alcohol |
| CH₃–CH₂–CH₂–OH | Propan-1-ol | n-Propyl alcohol |
| CH₃–CH(OH)–CH₃ | Propan-2-ol | Isopropyl alcohol |
| CH₃–CH₂–CH₂–CH₂–OH | Butan-1-ol | n-Butyl alcohol |
| CH₃–CH(OH)–CH₂–CH₃ | Butan-2-ol | sec-Butyl alcohol |
| (CH₃)₂CH–CH₂–OH | 2-Methylpropan-1-ol | Isobutyl alcohol |
| (CH₃)₃C–OH | 2-Methylpropan-2-ol | tert-Butyl alcohol |
| HO–CH₂–CH₂–OH | Ethane-1,2-diol | Ethylene glycol |
| CH₂(OH)–CH(OH)–CH₂(OH) | Propane-1,2,3-triol | Glycerol |

- **Cyclic alcohols:** named with the prefix **cyclo** and numbering that gives the –OH group **C-1**.
  - Cyclohexanol
  - 2-Methylcyclopentanol

#### 2.2 Phenols: nomenclature

- Phenol is also known as **carbolic acid**.

| Structure | Common name | IUPAC name |
| --- | --- | --- |
| C₆H₅–OH | Phenol | Phenol |
| o-Cresol (2-methylphenol) | o-Cresol | 2-Methylphenol |
| m-Cresol | m-Cresol | 3-Methylphenol |
| p-Cresol | p-Cresol | 4-Methylphenol |
| Catechol (1,2-dihydroxybenzene) | Catechol | Benzene-1,2-diol |
| Resorcinol (1,3-dihydroxybenzene) | Resorcinol | Benzene-1,3-diol |
| Hydroquinone (1,4-dihydroxybenzene) | Hydroquinone (or quinol) | Benzene-1,4-diol |
| 1,2,3-Trihydroxybenzene | Pyrogallol | Benzene-1,2,3-triol |
| 2,4,6-Trinitrophenol | Picric acid | 2,4,6-Trinitrophenol |

#### 2.3 Ethers: nomenclature

- **IUPAC name:** alkoxy + alkane. The smaller alkyl group is the alkoxy substituent, and the longer chain is the parent alkane.
- **Common name:**
  - Same alkyl groups: **dialkyl ether** (e.g., diethyl ether).
  - Different alkyl groups: **alkyl + alkyl + ether**, with the alkyl groups written **alphabetically** (e.g., ethyl methyl ether).

| Structure | Common name | IUPAC name |
| --- | --- | --- |
| CH₃–O–CH₃ | Dimethyl ether | Methoxymethane |
| C₂H₅–O–C₂H₅ | Diethyl ether | Ethoxyethane |
| CH₃–O–CH₂CH₂CH₃ | Methyl propyl ether | 1-Methoxypropane |
| C₆H₅–O–CH₃ | Methyl phenyl ether (anisole) | Methoxybenzene |
| C₆H₅–O–CH₂CH₃ | Ethyl phenyl ether | Ethoxybenzene |
| C₆H₅–O–(CH₂)₆CH₃ | Heptyl phenyl ether | 1-Phenoxyheptane |
| CH₃–O–CH(CH₃)–CH₃ | Methyl isopropyl ether | 2-Methoxypropane |
| C₆H₅–O–CH₂CH₂CH(CH₃)–CH₃ | Phenyl isopentyl ether | 1-(3-Methylbutoxy)benzene |
| CH₃–O–CH₂–CH₂–O–CH₃ | — | 1,2-Dimethoxyethane |

- **Alkoxycycloalkane:** 2-ethoxy-1,1-dimethylcyclohexane. Oxygen is outside the ring. In a cyclic ether such as oxirane, oxygen is part of the ring.
- **Epoxides (three-membered cyclic ethers):**
  - 2,3-Epoxybutane
  - Epoxyethane (also called oxirane)
  - 1,2-Epoxypropane (or 2-methyloxirane)

#### 2.4 Structure of the functional group

**Alcohol (–OH)**
- The carbon bearing –OH is **sp³ hybridised**. Oxygen has two bonds and two lone pairs. The electron-pair arrangement is approximately tetrahedral, but C–O–H is **bent**. Bond lengths and angles below are representative values.
- C–O bond length: **142 pm**. O–H bond length: **96 pm**.
- Bond angle C–O–H: **108.9°**. The ideal tetrahedral angle is 109.5°, but the actual angle is smaller because of repulsion between the lone pairs on oxygen and between the lone pair–bond pair interactions of the O–H and C–O bonds.

**Phenol**
- The C–O carbon is **sp² hybridised**.
- C–O bond length: **136 pm** (shorter than in alcohols, 142 pm).
- **Reasons for the shorter bond:**
  1. The C atom is sp², which is more electronegative than sp³, so the bond length decreases.
  2. Resonance gives a **partial double bond** character to the C–O bond.
- Bond angle C–O–H: **109°**.

**Ether**
- The C–O–C bond angle is **111.7°**. This is larger than the ideal tetrahedral angle, because the bulky groups repel each other.
- C–O bond length: **141 pm**.

#### 3.1 From alkenes

**(i) Acid-catalysed hydration**
- Markovnikov's rule and rearrangement can occur.
- C=C + H₂O →(H⁺) –C(OH)–C–, with the OH going to the more substituted carbon (Markovnikov orientation).
- Example: CH₃CH=CH₂ + H₂O ⇌(H⁺) CH₃–CH(OH)–CH₃ (propan-2-ol)
- **Mechanism (three steps):**
  1. **Protonation of the alkene** by electrophilic attack of H₃O⁺, forming a **carbocation** (H₂O + H⁺ → H₃O⁺).
  2. **Nucleophilic attack** of water on the carbocation.
  3. **Deprotonation** to form the alcohol (H₃O⁺ is released).

**(ii) Hydroboration–oxidation**
- Boron attaches preferentially to the less substituted carbon. Alkaline peroxide replaces the C–B bond with C–OH, giving the **anti-Markovnikov** alcohol. H and OH add to the same face.
- H₂C=C(CH₃)₂ →(1) BH₃·THF, (2) H₂O₂, NaOH → (CH₃)₂CH–CH₂OH (2-methylpropan-1-ol)

**(iii) Oxymercuration–demercuration**
- Follows **Markovnikov's rule**. **No rearrangement** occurs.
- H₂C=C(CH₃)₂ →(1) Hg(OAc)₂, H₂O; (2) NaBH₄ → (CH₃)₂C(OH)–CH₃ (2-methylpropan-2-ol)

#### 3.2 From carbonyl compounds

**(a) Reduction of aldehydes and ketones**
- Reducing agents: **H₂ with Pt, Pd or Ni**, or a hydride such as **LiAlH₄** or **NaBH₄** followed by work-up.
- Aldehyde: R–CHO + H₂ →(Pd/Pt/Ni) R–CH₂OH (**1° alcohol**)
- Ketone: R–CO–R′ →(NaBH₄, then H₂O) R–CH(OH)–R′ (**2° alcohol**)

**(b) Reduction of carboxylic acids and esters**
- R–COOH →(LiAlH₄, then H₂O) R–CH₂OH
- Esters: RCOOR′ + 2H₂ →(catalyst) RCH₂OH + R′OH. LiAlH₄ followed by hydrolysis also gives these alcohols.
- **Reagent choice:** NaBH₄ normally reduces aldehydes and ketones but not simple esters or carboxylic acids.

- Carboxylic acid → ester: RCOOH + R′OH →(H⁺, –H₂O) RCOOR′

**(c) From Grignard reagents**
- The carbonyl carbon is δ⁺. The nucleophilic carbon of RMgX adds to it in dry ether, forming an **alkoxide**.
- R′R″C=O + RMgX → R′R″C(R)OMgX. Only then add water: R′R″C(R)OMgX + H₂O → R′R″C(R)OH + Mg(OH)X.

- Products:
  - **Formaldehyde** + RMgX → **1° alcohol** (always). Example: HCHO + CH₃MgCl → CH₃CH₂OH after hydrolysis.
  - **Aldehyde** (R ≠ H) + RMgX → **2° alcohol**. Example: RCHO + CH₃MgBr → R–CH(OH)–CH₃.
  - **Ketone** + RMgX → **3° alcohol**. Example: propanone + CH₃MgBr gives (CH₃)₃COH after hydrolysis.

#### 3.3 From haloalkanes

- R–X + aq. KOH → R–OH + KX

#### 4.1 Dow’s process

- Phenol was first prepared from **coal tar** in the early 19th century.
- It is also known as **carbolic acid**.
- C₆H₅Cl + 2NaOH →(623 K, 300 atm) H₂O + NaCl + C₆H₅O⁻Na⁺
- Acidification (H⁺) gives C₆H₅OH.
- Chlorobenzene resists ordinary nucleophilic substitution. Its short C–Cl bond has partial double-bond character, so harsh conditions are required.

#### 4.2 From benzenesulphonic acid

- Benzene + oleum (H₂S₂O₇) → benzenesulphonic acid (C₆H₅SO₃H)
- Fusion with NaOH, then acidification with HCl → phenol.

#### 4.3 From aniline (benzene diazonium halides)

- C₆H₅NH₂ + NaNO₂ + 2HCl →(273–278 K) C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O
- Warm H₂O → phenol + HCl + N₂

#### 4.4 From cumene (cumene process)

- Isopropylbenzene (cumene) + O₂ → cumene hydroperoxide
- Acidic cleavage of cumene hydroperoxide gives **phenol + acetone** in a 1:1 mole ratio.

#### 4.5 Distillation of phenolic acids with soda lime

- Sodium salicylate loses the carboxyl carbon on heating with soda lime. Overall: HOC₆H₄COONa + NaOH → C₆H₅OH + Na₂CO₃.
- In excess base the phenol forms sodium phenoxide. Acidification releases free phenol.

#### 4.6 From benzene

- Direct oxidation is difficult to control because phenol oxidises more readily than benzene. A practical route is **benzene → cumene → cumene hydroperoxide → phenol + acetone**.

**Summary of important processes for phenols:** Cumene process, distillation of phenolic acids with soda lime, Dow's process, and hydrolysis of diazonium salts.

#### 5.1 Boiling point

- Boiling point **increases** with molecular mass, because the number of carbon atoms increases van der Waals forces and surface area.
- **Branching decreases** boiling point, because branching reduces surface area.
- Alcohols and phenols have **higher boiling points** than haloalkanes, haloarenes, hydrocarbons and ethers of comparable mass.
- Examples:
  - CH₃CH₂OH (ethanol, M = 46): **351 K**
  - CH₃CH₂CH₃ (propane, M = 44): **231 K**

  - Methoxymethane (CH₃OCH₃, M = 46): **248 K**
- **Reason:** alcohols and phenols form **intermolecular hydrogen bonds** (R–O···H–O–R).

#### 5.2 Solubility

- Lower alcohols (low molecular mass) are **easily soluble in water in any proportion**, due to **H-bonding**.
- As the number of carbon atoms increases, the alkyl or aryl (R) group becomes **hydrophobic**, so solubility in water **decreases**.

#### 6.1 Alcohols as nucleophiles

- A lone pair on oxygen attacks an electrophile. Loss of H⁺ then cleaves the **O–H bond** while the original C–O bond stays intact. Esterification is one example.

#### 6.2 Alcohols as electrophiles

- Protonation converts –OH into a better leaving group, H₂O. A nucleophile can then replace it at carbon by **C–O cleavage** (Topic 7).

#### 6.3 Acidic nature of alcohols and phenols

**Reaction with metals (Na, K, Al)**
- 2R–O–H + 2Na → 2R–O⁻Na⁺ (**sodium alkoxide**) + H₂↑
- 6(CH₃)₃C–OH + 2Al → 2[(CH₃)₃C–O]₃Al (**aluminium tert-butoxide**) + 3H₂↑
- 2C₆H₅OH + 2Na → 2C₆H₅O⁻Na⁺ (**sodium phenoxide**) + H₂↑

**Reaction with aqueous NaOH (phenols only)**
- C₆H₅OH + NaOH → C₆H₅O⁻Na⁺ (sodium phenoxide) + H₂O

**Brønsted acid–base behaviour**
- Alcohols and phenols **donate H⁺** to a strong base, so they behave as **Brønsted acids**.
- R–O–H + :B⁻ → R–O⁻ (conjugate base) + HB (conjugate acid)

#### 6.4 Acidity of alcohols

- Alkyl groups donate electron density by the **+I effect**. Larger alkyl groups also hinder solvation of the alkoxide. Both effects can destabilise the conjugate base in water.
- A common trend for simple alcohols in water is **primary > secondary > tertiary** in acidity.
- **Compare approximate pKₐ values** on the same concentration scale: phenol 10, methanol 15.5, water 15.7 and ethanol 15.9. Methanol and water are close in acidity.
- Ethanol is slightly less acidic than water, so ethoxide is a stronger base than hydroxide.
- Alcohols also act as **Brønsted bases**: ROH + H⁺ ⇌ ROH₂⁺.

#### 6.5 Acidity of phenols

- Phenols are **stronger acids** than alcohols and water.
- **Resonance:** the phenoxide ion spreads its negative charge over oxygen and the ortho and para ring positions. Delocalisation in neutral phenol requires charge separation. Deprotonation therefore benefits phenol more than a simple alcohol.
- The –OH group in phenol is attached to an **sp² carbon**, which is more electronegative. This draws electron density away from oxygen, so the O–H bond is more polar and releases H⁺ more easily.
- Phenoxide ions are **more stable** than alkoxide ions.
- **Electron-withdrawing groups** increase the acidity of phenol (lower pKₐ).
- **Electron-donating groups** added to the ring increase electron density on the ring, reduce the polarity of the O–H bond, and decrease acidity.
- **Acid strength and solution acidity:**
  - Kₐ measures the tendency of an acid to donate a proton. Solution pH depends on both acid strength and concentration.

  - **Higher Kₐ → higher acidity.** **Higher pKₐ → lower acidity.**

#### 6.6 Esterification

- **Reaction with carboxylic acid (acid catalyst):**
  - R′OH + RCOOH ⇌(H⁺) H₂O + RCOOR′ (ester)
  - The reaction is reversible. **Remove water** or use an excess of one reactant to favour ester formation.

- **Reaction with acid anhydride:**
  - R′OH + (RCO)₂O → RCOOR′ + RCOOH
- **Reaction with acid chloride (pyridine as base):**
  - R′OH + RCOCl → HCl + RCOOR′
  - Pyridine is a **base** and is used to neutralise the HCl formed.
  - Examples: benzoyl chloride (C₆H₅COCl) and ethanoyl chloride (CH₃COCl).

#### 6.7 Acetylation and aspirin

- **Acetylation:** introduction of an acetyl group (CH₃–CO–).
- Salicylic acid + acetic anhydride (CH₃CO)₂O → **acetylsalicylic acid (aspirin)** + CH₃COOH (ethanoic acid)
- **Aspirin uses:** pain killer, anti-inflammatory, and reduces fever.

#### 7.1 Reaction with hydrogen halides (HX)

- R–OH + HX → R–X + H₂O (**alkyl halide**)
- X = Cl, Br, I.

**Lucas test**
- **Lucas reagent:** a mixture of concentrated HCl and ZnCl₂.
- For simple, soluble aliphatic alcohols at room temperature, insoluble alkyl chloride causes **turbidity**. Allylic and benzylic alcohols can react atypically fast.

| Alcohol type | Result with Lucas reagent |
| --- | --- |
| 1° alcohol | **No immediate turbidity** at room temperature. |
| 2° alcohol | RX (2° alkyl halide). **Turbidity appears after a few minutes.** |
| 3° alcohol | RX (3° alkyl halide). **Instant turbidity.** |

#### 7.2 Reaction with phosphorus halides

- PCl₃ + 3ROH → 3R–Cl + H₃PO₃
- ROH + PCl₅ → RCl + HCl + POCl₃

#### 7.3 Summary of substitution reactions of alcohols

| Reagent | Products | Mechanism |
| --- | --- | --- |
| HX | RX + H₂O | SN1 / SN2 |
| PX₃ | 3RX + H₃PO₃ from 3ROH | Usually SN2 for primary alcohols |
| PCl₅ | RCl + POCl₃ + HCl | Substitution |
| SOCl₂ alone | RCl + SO₂↑ + HCl↑ | Retention possible via SNi |
| SOCl₂ / pyridine | RCl + SO₂ + pyridinium chloride | Often SN2 |

- **Mechanism choice with HX:** primary alcohols usually react by SN2, tertiary by SN1. For secondary alcohols the reagent and conditions matter.

#### 7.4 Dehydration (β-elimination)

- **Type:** β-elimination reaction.
- **Saytzeff's rule** applies.
- Protic acids such as H₂SO₄ and H₃PO₄ catalyse dehydration.
- General reaction: –C–C– (with OH) →(H⁺, heat) C=C + H₂O
- **Mechanism:** protonation gives –OH₂⁺. Secondary and tertiary substrates often lose water to give a carbocation and then lose a β-proton. With ethanol, water leaves as the β-proton is removed, avoiding a free primary carbocation.
- Order of ease of formation of carbocations: **3° > 2° > 1°**. Therefore, **3° alcohols are most reactive** towards dehydration.
- **Examples:**
  - Ethanol + conc. H₂SO₄ at **443 K** → CH₂=CH₂ + H₂O
  - 2-Propanol + 85% H₃PO₄ at **440 K** → CH₃–CH=CH₂ + H₂O
  - 2-Methylpropan-2-ol + 20% H₃PO₄ at **358 K** → CH₃–C(=CH₂)–CH₃ + H₂O (2-methylpropene)
- **Note:** Secondary and tertiary alcohols are dehydrated under **milder conditions**.

#### 7.5 Oxidation

- Oxidation to a carbonyl group removes one hydrogen from oxygen and one from the carbon bearing –OH. Catalytic **dehydrogenation** releases the two hydrogens as H₂.
- H–C–O–H → C=O (bonds broken: O–H and C–H)

**General oxidation pattern**
- **Primary alcohol:** Alcohol →(PCC) aldehyde →(acidified K₂Cr₂O₇) carboxylic acid
  - The step from alcohol to aldehyde uses a weak oxidising agent. The step from aldehyde to carboxylic acid uses a **strong oxidising agent**.
- **Secondary alcohol:** Alcohol → **ketone**
- **Tertiary alcohol:** resists mild oxidation. Vigorous oxidation can cleave C–C bonds.

**Weak and strong oxidising agents**

| Controlled oxidation to an aldehyde | Further oxidation to a carboxylic acid |
| --- | --- |
| Pyridinium chlorochromate (PCC) | Acidified K₂Cr₂O₇ |
| Collins’ reagent | Acidified KMnO₄ or Jones reagent |

Fehling’s solution and Tollens’ reagent test for aldehydes. They are not standard reagents for converting simple primary alcohols to aldehydes.

**Examples**
- R–CH₂OH →(PCC) R–CHO (aldehyde) →(acidified K₂Cr₂O₇) R–COOH (carboxylic acid)
- R–CH(OH)–CH₃ →(CrO₃) R–CO–CH₃ (ketone)

**Why tertiary alcohols do not oxidise**
- Tertiary alcohols have **no C–H** on the carbon bearing –OH, so they cannot give an aldehyde or ketone by normal oxidation.
- Under extreme conditions (high temperature, high pressure, strong oxidising agent), a 3° alcohol breaks into smaller units and gives smaller carboxylic acids.

**Catalytic dehydrogenation with Cu at 573 K**
- CH₃CH₂OH → CH₃CHO + H₂ (**aldehyde**)
- CH₃CH(OH)CH₃ → CH₃COCH₃ + H₂ (**ketone**)
- (CH₃)₃COH → (CH₃)₂C=CH₂ + H₂O (**alkene**, by dehydration instead)

#### 8.1 Electrophilic aromatic substitution

- The –OH group is **highly activating** and **ortho/para directing**.
- Charge density increases at the **ortho and para positions**, so electrophiles (E⁺) attack there.

**(a) Nitration**
- **Dilute HNO₃:** a mixture of **o-nitrophenol** and **p-nitrophenol** is formed.
  - o-Nitrophenol has **intramolecular H-bonding** between the –OH and –NO₂ groups.
  - p-Nitrophenol has **intermolecular H-bonding**.
  - The ortho isomer associates less strongly with other molecules and is **steam volatile**. Steam distillation separates it from the para isomer.
- **Concentrated HNO₃:** gives **2,4,6-trinitrophenol (picric acid)**.
- **Modern method:**
  - Phenol + conc. H₂SO₄ → phenol-2,4-disulphonic acid
  - Phenol-2,4-disulphonic acid + conc. HNO₃ → **picric acid**

**(b) Halogenation**
- Lewis acids such as FeBr₃, FeCl₃ or AlCl₃ are **not required** for phenol, because the –OH group already makes the ring very active.
- Phenol + Br₂ in CS₂ (solvent) → o-bromophenol + p-bromophenol
- With **bromine water**, phenol gives a **white precipitate of 2,4,6-tribromophenol**.
  - C₆H₅OH + 3Br₂ → 2,4,6-tribromophenol (white ppt) + 3HBr

**(c) Kolbe's reaction**
- Phenol + aq. NaOH → sodium phenoxide
- Sodium phenoxide + CO₂ (1) then H⁺ (2) → **salicylic acid (major product)**

**(d) Reimer–Tiemann reaction**
- Phenol + aq. NaOH + CHCl₃ → intermediate (ortho-CHCl₂ phenoxide), then with NaOH → sodium salicylaldehyde, then H₂O → **salicylaldehyde (2-hydroxybenzaldehyde)**
- The electrophile is **dichlorocarbene (:CCl₂)**.

#### 8.2 Reaction with zinc dust

- C₆H₅OH + Zn → ZnO + C₆H₆ (**benzene**)
- Phenol is reduced back to benzene.

#### 8.3 Oxidation

- Phenol + Na₂Cr₂O₇ / H₂SO₄ → **benzoquinone**.

#### 8.4 FeCl₃ test (for phenols)

- Phenol gives a **characteristic purple colour** with FeCl₃.
- A simplified complex formation equation is Fe³⁺ + 6C₆H₅O⁻ ⇌ [Fe(OC₆H₅)₆]³⁻. The colour depends on the phenol and pH.
- Ordinary aliphatic alcohols give no violet colour. Acetate salts can give a red solution with neutral FeCl₃ and a brown precipitate on boiling.

#### 9.1 Methanol (CH₃OH)

- **Common name:** wood spirit.
- **Traditional method:** destructive distillation of wood.
- **High-pressure synthesis:** catalytic hydrogenation of carbon monoxide with a **ZnO–Cr₂O₃** catalyst.
  - CO + 2H₂ →(ZnO–Cr₂O₃, 200–300 atm, 573–673 K) CH₃OH
- **Properties:**
  - Colourless liquid.
  - Boiling point: **337 K**.
  - **Highly poisonous.**
- **Toxicity:**
  - Small amounts can lead to **blindness**.
  - Large amounts can be **fatal**.
- **Uses:**
  - Used as a **solvent** in paints and varnishes.
  - Primarily used for making **formaldehyde**.

#### 9.2 Ethanol (C₂H₅OH)

- **Production by fermentation** (the oldest method), using sugars from molasses, sugarcane or fruits.
  - **Step 1:** sugar is converted into glucose and fructose by the enzyme **invertase**.
    - C₁₂H₂₂O₁₁ + H₂O →(invertase) C₆H₁₂O₆ + C₆H₁₂O₆
  - **Step 2:** glucose and fructose are fermented by the enzyme **zymase** (found in yeast) to give ethanol and CO₂. This process is **anaerobic** (occurs without air).
    - C₆H₁₂O₆ →(zymase) 2C₂H₅OH + 2CO₂
  - **Fermentation slows** as ethanol accumulates, often near 14% for ordinary yeast. In air, acetic acid bacteria can oxidise ethanol to ethanoic acid.
- **Modern method (large scale):** hydration of ethene.
- **Properties:**
  - Colourless liquid.
  - Boiling point: **351 K**.
- **Uses:**
  - As a solvent in the paint industry.
  - In the preparation of various carbon compounds.

**Physiological effects**
- Acts on the **central nervous system**.
- Moderate amounts impair judgement and lower inhibitions.
- Higher doses can cause nausea and loss of consciousness.
- Very high concentrations can be fatal by interfering with respiration.

**Denatured alcohol**
- Commercial alcohol is made **unsuitable for drinking** by adding substances such as **copper sulphate** (to give it colour) and **pyridine** (which has a foul smell).

#### 9.3 Iodoform test (identification of certain alcohols and carbonyl compounds)

| Positive iodoform test | Negative iodoform test |
| --- | --- |
| CH₃CH₂OH (ethanol) | CH₃OH (methanol) |
| CH₃–CH(OH)–CH₃ (propan-2-ol) | CH₃CH₂CH₂OH (propan-1-ol) |

| CH₃–CH(OH)–CH₂CH₂CH₃ (pentan-2-ol) | CH₃CH₂–CH(OH)–CH₂CH₃ (pentan-3-ol) |
| C₆H₅–CH(OH)–CH₃ (1-phenylethanol) | C₆H₅–CH₂–CH₂OH (2-phenylethanol) |

- **Yellow precipitate:** iodine and alkali give CHI₃ with methyl ketones and ethanal. Ethanol and secondary alcohols containing CH₃–CH(OH)–R also respond because they oxidise to these carbonyl compounds.
- RCOCH₃ + 3I₂ + 4NaOH → RCOONa + CHI₃↓ + 3NaI + 3H₂O.
- **Mechanism:** three successive iodinations give RCOCI₃. Hydroxide then cleaves it to give carboxylate and iodoform.

#### 10.1 Preparation of ethers

**(1) By dehydration of alcohols**
- Alcohols dehydrate in the presence of **protic acids** such as H₂SO₄ and H₃PO₄.
- **413 K with H₂SO₄:** 2C₂H₅OH → C₂H₅–O–C₂H₅ + H₂O (diethyl ether, intermolecular dehydration).
- **443 K with H₂SO₄:** C₂H₅OH → CH₂=CH₂ + H₂O (ethene, intramolecular dehydration).

- **Why 2° or 3° ethers are not formed this way:** the reaction follows the **SN2 pathway**, and bulky alkyl groups cause **steric hindrance**.
- **If a 2° or 3° alcohol is used**, the reaction follows the **elimination pathway** and produces an **alkene**, because of the bulky groups.
- **SN2 mechanism for diethyl ether:**
  1. Protonation of ethanol: CH₃CH₂–O–H + H⁺ → CH₃CH₂–O⁺H₂
  2. A second ethanol molecule attacks the primary carbon **as water leaves**, forming (C₂H₅)₂OH⁺. No free ethyl carbocation forms.
  3. Deprotonation gives diethyl ether and regenerates the acid.

**(2) Williamson synthesis**
- Prepares **symmetrical and unsymmetrical ethers**, as well as **1°, 2° and 3° ethers**.
- Follows the **SN2 pathway**: an alkoxide ion (R–O⁻) attacks a **1° alkyl halide**.
- Reaction: R–O⁻Na⁺ + R′–X → NaX + R–O–R′
- **The alkyl halide should be primary.** The alkoxide can be 1°, 2° or 3°.
- Example: sodium tert-butoxide + CH₃Br → 2-methoxy-2-methylpropane
  - Methyl bromide is unhindered, so even this bulky alkoxide can displace bromide.

- Example: CH₃CH₂–O⁻Na⁺ + (CH₃)₃C–Br → NaBr + CH₃CH₂OH + (CH₃)₂C=CH₂ (2-methylpropene)
  - The alkoxide is a **strong base**, so with a tertiary halide it removes a β-hydrogen and forms the alkene.
- **Secondary halides** may give competing substitution and elimination. Tertiary halides favour elimination with a strong base.

#### 10.2 Physical properties of ethers

**Physical state**
- Dimethyl ether and ethyl methyl ether are **gases** at room temperature.
- Other lower ethers are **colourless, volatile liquids** with a pleasant, characteristic ether-like smell.

**Polarity**
- The C–O–C bond angle is **bent** (about **111.7°**), not linear.
- The C–O bonds are polar, and their dipoles do not cancel because of the bent structure. Ethers therefore have a **small net dipole moment**.
- Ethers are **weakly polar** compounds.

**Boiling point**
- Ethers have **much lower boiling points** than isomeric alcohols (alcohols with the same molecular formula).
- **Reason:** alcohols form strong intermolecular H-bonds with each other, while ethers cannot. A large amount of energy is needed to break these H-bonds.
- Ethers have boiling points **comparable to alkanes** of similar molecular mass, because their intermolecular forces (van der Waals) are of similar strength.
- **Example:** butan-1-ol (b.p. **390 K**) and ethoxyethane (b.p. **307.6 K**) are isomers, but the alcohol has a much higher boiling point.

**Solubility**
- Lower ethers (like diethyl ether) are soluble in water to a similar extent as the corresponding alcohols (like butan-1-ol).
- **Reason:** the oxygen atom in the ether has lone pairs and can form H-bonds with water molecules.
- As the size of the alkyl groups increases, solubility in water **decreases rapidly**.

#### 10.3 Chemical reactions of ethers

**(1) Cleavage of C–O bond in ethers**
- R–O–R + HX → R–OH + RX
- R–OH + HX → RX + H₂O
- C–O bond is **difficult to break**, so extreme conditions are needed: high temperature and high concentration of HX.
- Order of reactivity of HX: **HI > HBr > HCl**
- With aryl alkyl ethers, the C–O bond at the **alkyl** side breaks. The **phenol** formed is not converted further (the reaction stops after phenol formation).
  - C₆H₅–O–R + HX → C₆H₅OH + RX
- **Example:** CH₃–O–CH₃ + HI → CH₃OH + CH₃I, then CH₃OH + HI → CH₃I + H₂O
- **Unsymmetrical ether:** CH₃–O–CH₂CH₃ + HI → CH₃I + CH₃CH₂OH with one equivalent of HI.
  - **Reason:** the reaction follows **SN2**, so I⁻ attacks the **carbon with least steric hindrance**, which is the methyl carbon.
- **Mechanism (SN2, primary or methyl group present):**
  - Step I: protonation of the ether oxygen, then I⁻ attacks the less hindered carbon, giving CH₃I + CH₃CH₂OH.
  - Step II: CH₃CH₂OH + HI → CH₃CH₂I + H₂O.
- **Tertiary alkyl group:** cleavage of protonated methyl tert-butyl ether can follow SN1.
  - Step I: protonation and a slow step gives a carbocation, CH₃–C⁺(CH₃)₂, plus CH₃OH.
  - Step II: the carbocation reacts with I⁻ to give CH₃–C(CH₃)₂–I (first product).
  - Step III: CH₃OH + HI → CH₃I + H₂O (second product).

**(2) Electrophilic substitution reactions of anisole (methoxybenzene)**
- The –OCH₃ group is **ortho/para directing** and **activating**. Electron density increases at the ortho and para positions, so the electrophile (E⁺) attacks there.

**(i) Halogenation**
- Anisole + Br₂ in ethanoic acid → **p-bromoanisole (major)** + **o-bromoanisole (minor)**

**(ii) Friedel–Crafts alkylation and acylation**
- Anisole + CH₃Cl / AlCl₃ / CS₂ → **p-methylanisole (major)** + o-methylanisole (minor)
- Anisole + CH₃COCl / AlCl₃ / CS₂ → **p-methoxyacetophenone (major)** (4-methoxyacetophenone) + o-methoxyacetophenone (minor)

**(iii) Nitration**
- Anisole + conc. H₂SO₄ / conc. HNO₃ → **o-nitroanisole (minor)** + **p-nitroanisole (major)**
`;

export const topic = makeTopic(
  "chem-c07",
  "alcohols-phenols-ethers",
  sections,
  alcoholsExperiments,
  modelLinks,
);
