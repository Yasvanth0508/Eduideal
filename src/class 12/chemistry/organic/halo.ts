import { makeTopic } from "./lesson";
import { haloExperiments } from "./formulas";
import { modelLinks } from "../haloalkanes-haloarenes/3d-models/links";

const sections = `
#### 1.1 Definition

- **Haloalkane (alkyl halide):** a halogen replaces hydrogen on a saturated carbon. Write it as R–X, where X is F, Cl, Br or I.
- **Haloarene (aryl halide):** the halogen is bonded directly to an aromatic ring. Compare C₆H₅Cl with C₆H₅CH₂Cl: only the first is an aryl halide.

#### 1.2 Classification by number of halogen atoms

- **Mono-substituted:** one halogen atom.
- **Di-substituted:**
  - **Gem-dihalide (alkylidene halide):** both halogen atoms on the same carbon, e.g. ethylidene chloride, CH₃CHCl₂.
  - **Vic-dihalide (alkylene halide):** halogen atoms on adjacent carbons, e.g. ethylene chloride, ClCH₂CH₂Cl.
- **Poly-substituted:** three or more halogens, e.g. tri-haloalkane, tri-haloarene, chloroform.

#### 1.3 Classification by hybridisation of the carbon bearing halogen

- **Alkyl halide:** X on an sp³ carbon.
- **Allylic halide:** X on an sp³ carbon attached to an sp² carbon, e.g. 3-bromoprop-1-ene.
- **Benzylic halide:** X on an sp³ carbon attached to a benzene ring, e.g. benzyl bromide.
- **Vinylic halide:** X on an sp² carbon of a C=C double bond, e.g. CH₂=CH–Cl.
- **Aryl halide:** X on a carbon of an aromatic ring, e.g. chlorobenzene.

#### 1.4 Trivial (common) nomenclature

- **n- (normal):** unbranched chain, e.g. n-propyl chloride, n-butyl iodide.
- **iso-:** the chain ends in (CH₃)₂CH–, as in isobutyl bromide.
- **neo-:** a terminal (CH₃)₃C– group, as in neopentyl bromide, (CH₃)₃CCH₂Br.
- **sec-:** halogen on a secondary carbon, as in sec-butyl bromide.

- **tert- (tertiary):** halogen on a tertiary carbon, e.g. tert-butyl bromide, tert-hexyl fluoride.
- **Haloarenes (disubstituted benzene):** named o-, m- or p-, e.g. o-, m- or p-dichlorobenzene.

#### 1.5 IUPAC nomenclature rules

- Choose the parent chain, including the multiple bond if present. Use **fluoro-, chloro-, bromo-** or **iodo-** as prefixes.
- Compare sets of locants in increasing order. Choose the lower number at the **first point of difference**, not the lowest sum. List substituents alphabetically.

- A double or triple bond takes priority over the halogen for numbering.
- Examples: 2-chlorobutane, chloroethene, 2-chlorotoluene, (chloromethyl)benzene, 3-bromo-2-methylbut-1-ene and 1-bromo-2-methylbut-2-ene.

#### 2.1 Polarity of the bond

- Halogens are more electronegative than carbon, so the C–X bond is polar. Carbon becomes δ⁺ and the halogen δ⁻.
- Dipole moment: μ = d × q, where d is the distance between the charges and q is the magnitude of the charge.
- **Methyl halides:** CH₃Cl > CH₃F > CH₃Br > CH₃I. The short C–F bond offsets its higher polarity.
- **Chloromethanes:** CH₃Cl > CH₂Cl₂ > CHCl₃ > CCl₄. Add the bond dipoles as vectors. In tetrahedral CCl₄ they cancel.

#### 2.2 Bond length

- Bond length increases in the order F → Cl → Br → I.
- The size of the halogen outweighs its electronegativity in determining bond length.

#### 2.3 Hybridisation of the carbon in C–X

- In alkyl halides the carbon is sp³. The C–Cl bond length is about 177 pm.
- In haloarenes the carbon is sp². The C–Cl bond length is about 169 pm.
- An sp² carbon has more s-character, is more electronegative, and holds the C–X bonding electron pair more tightly. The C–X bond in haloarenes is therefore shorter and harder to break.

#### 3.1 From alcohols with hydrogen halides (R–OH + HX → R–X + H₂O)

- **Reactivity of HX:** HI > HBr > HCl. Bond dissociation enthalpy falls as bond length increases, so HI is the most reactive.
- **Reactivity of alcohols:** 3° > 2° > 1°.
- **Anhydrous ZnCl₂** helps HCl replace –OH in primary and secondary alcohols by coordinating to oxygen. Example: CH₃CH₂OH + HCl → CH₃CH₂Cl + H₂O.
- **Bromoalkanes:** CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O. HBr can be generated from a bromide and phosphoric acid.
- **Preparation of iodoalkanes:** NaI + H₃PO₄ (95%) → HI + NaH₂PO₄. Then CH₃CH₂OH + HI → CH₃CH₂I + H₂O.
- Conc. H₂SO₄ is not used with NaI because it oxidises I⁻ to I₂.

#### 3.2 From alcohols with phosphorus halides

- CH₃OH + PCl₅ → CH₃Cl + POCl₃ + HCl
- 3CH₃OH + PCl₃ → 3CH₃Cl + H₃PO₃
- Red phosphorus with Cl₂, Br₂ or I₂ gives PCl₃, PBr₃ or PI₃ in situ, which then react with the alcohol.

#### 3.3 From alcohols with thionyl chloride (Darzens method)

- CH₃CH₂OH + SOCl₂ → CH₃CH₂Cl + SO₂↑ + HCl↑
- This method is preferred because the gaseous by-products escape, leaving the pure haloalkane.

#### 3.4 From alkanes by free radical halogenation

- In sunlight propane reacts with chlorine to give mainly **2-chloropropane**, some 1-chloropropane and HCl. The secondary **radical** is more stable than the primary radical.
- Br₂ on 2-methylpropane gives mainly the tertiary bromide.
- **Initiation:** light splits Cl₂ into two Cl• radicals.
- **Propagation:** Cl• + RH → HCl + R•, followed by R• + Cl₂ → RCl + Cl•.
- **Termination:** radicals combine, for example R• + Cl• → RCl.

#### 3.5 From alkenes by addition of HX

- **Markovnikov addition:** for propene with HBr, protonation favours the more stable secondary carbocation. Bromide attack gives mainly 2-bromopropane.
- Carbocations can rearrange. With **peroxides**, HBr adds by a radical pathway instead, giving mainly 1-bromopropane.

#### 3.6 Addition of halogen (test for unsaturation)

- An alkene reacts with Br₂ in CCl₄ and decolourises it (reddish-brown → colourless).
- Alkynes add two molecules of Br₂.

#### 3.7 Halogen exchange

- **Finkelstein reaction:** CH₃CH₂Cl + NaI → NaCl↓ + CH₃CH₂I. NaCl or NaBr precipitates from dry acetone, driving the exchange. Backside attack in SN2 inverts a stereocentre.
- **Swarts reaction** (alkyl fluoride from alkyl chloride or bromide using metallic fluorides such as AgF, SbF₃, Hg₂F₂ or CoF₂): CH₃Br + AgF → CH₃F + AgBr.

#### 3.8 From silver salts of carboxylic acids (decarboxylative halogenation)

- CH₃COOAg + Br₂ →(CCl₄) CH₃Br + CO₂↑ + AgBr.
- **Hunsdiecker reaction:** the carboxyl carbon leaves as CO₂, so the product has one carbon fewer.

#### 4.1 Electrophilic substitution of benzene

- **Bromination:** C₆H₆ + Br₂ → C₆H₅Br + HBr with FeBr₃.
- **Chlorination:** C₆H₆ + Cl₂ → C₆H₅Cl + HCl with FeCl₃.
- The Lewis acid polarises the halogen molecule. The ring attacks its electrophilic end, then loses a proton to restore aromaticity.

#### 4.2 Electrophilic substitution of toluene

- Toluene + Br₂/Fe in the dark gives a mixture of o- and p-bromotoluene.
- In contrast, light favours radical substitution at the **benzylic position**, forming C₆H₅CH₂Br.

#### 4.3 Sandmeyer reaction (from aniline)

- Aniline is diazotised with NaNO₂ + HCl at 0–5 °C to give benzenediazonium chloride.
- **CuCl or CuBr** replaces the diazonium group with Cl or Br and releases N₂. For example, C₆H₅N₂⁺Cl⁻ → C₆H₅Cl + N₂↑ with CuCl.

#### 5.1 State and colour

- Pure alkyl halides are colourless.
- Bromides and iodides develop colour on exposure to light.
- Some volatile halogen compounds have a sweet odour. Never identify them by smelling them.

#### 5.2 Physical state

- CH₃Cl, CH₃Br, CH₃CH₂Cl and chlorofluoromethane (CH₂ClF) are gases at room temperature.
- Higher members are liquids or solids.

#### 5.3 Boiling point

- Alkyl halides generally boil at higher temperatures than the corresponding parent alkanes.
- Polar molecules have dipole–dipole attractions in addition to London dispersion forces.

- Boiling point order with halogen (same alkyl group): RI > RBr > RCl > RF.
- Larger halogens have more polarisable electron clouds and stronger dispersion forces.
- Boiling point order with alkyl group size (same halogen): CH₃X < C₂H₅X < C₃H₇X.
- Reason: more carbons means a larger surface area and stronger intermolecular forces.
- Boiling point decreases with branching in isomers. Example: n-bromobutane > sec-bromobutane > tert-bromobutane.
- Reason: branching reduces surface area, which weakens intermolecular forces.

#### 5.4 Melting point and symmetry

- In dihalobenzenes the boiling points are nearly the same, but the para-isomer has a high melting point.
- Reason: the para-isomer is symmetrical, so it fits well into the crystal lattice.

#### 5.5 Density

- For the same alkyl group, **density** generally rises from chloride to bromide to iodide. Many simple bromo, iodo and polychloro compounds are denser than water.

#### 5.6 Solubility

- Haloalkanes are less soluble in water.
- Attractions between water and haloalkane molecules do not compensate for the energy needed to separate the molecules, particularly the hydrogen-bonded water molecules.

#### 6.1 General features

- Types of reaction: (i) nucleophilic substitution, (ii) elimination, (iii) reaction with metals.
- A **nucleophile** donates an electron pair to carbon. The **leaving group** takes the C–X bonding pair. A better leaving group generally speeds substitution.
- General equation: Nu⁻ + R–X → R–Nu + X⁻.

#### 6.2 Ambident nucleophiles

- An ambident nucleophile has more than one atom able to donate a lone pair to carbon. Examples: CN⁻ and NO₂⁻.
- **Cyanide:**
  - R–X + KCN → R–C≡N + KX. Ionic KCN supplies cyanide, which attacks mainly through carbon to give a **nitrile**.
  - R–X + AgCN → R–N≡C + AgX. In AgCN carbon is bound to silver, so attack through nitrogen gives chiefly an **isocyanide**.
- **Nitrite:** KNO₂ gives mainly R–O–N=O (**alkyl nitrite**, oxygen attack); AgNO₂ gives mainly R–NO₂ (**nitroalkane**, nitrogen attack).

#### 6.3 SN2 mechanism (bimolecular, molecularity = 2)

- Single-step reaction. The nucleophile attacks from the side opposite the leaving group.
- In the **transition state**, the three remaining substituents lie approximately in one plane. Bonds to the incoming and departing groups are both partial. There is no carbocation intermediate.
- **Rate:** r = k[RX][Nu⁻]. Doubling both concentrations multiplies the rate by four.
- Result: inversion of configuration (Walden inversion).
- **Reactivity order:** CH₃–X > 1° > 2° > 3°. Steric hindrance increases, so reactivity decreases.
- **Reactivity by halogen:** R–I > R–Br > R–Cl > R–F. Reason: bond dissociation enthalpy.
- SN2 is favoured by polar aprotic solvents.

#### 6.4 SN1 mechanism (unimolecular)

- Two-step process.
  - Step 1 (slow, rate-determining): R–X → R⁺ + X⁻ in a polar protic solvent (H₂O, CH₃COOH, CH₃OH, C₂H₅OH). The rate depends on the concentration of RX only, so the order is 1.
  - Step 2 (fast): R⁺ + Nu⁻ → R–Nu. The nucleophile participates after the slow step.
- A **polar protic solvent** stabilises the separating ions by solvation. The rate law is r = k[RX].

- **Carbocation stability:** 3° > 2° > 1° > CH₃⁺. Stable carbocations favour SN1.
- The carbocation has a vacant p-orbital, so the nucleophile can attack from either face.
- **Products:** attack on either face of a planar carbocation can give both retention and inversion at a stereocentre. Ion pairing can favour one face.
- **Leaving group:** for the same alkyl group, RI > RBr > RCl > RF.

- Allylic and benzylic halides are very reactive in SN1 because the carbocation is stabilised by resonance.

#### 6.5 Comparison of SN1 and SN2

| Feature | SN2 | SN1 |
| --- | --- | --- |
| Kinetics | Second order | First order |
| Nucleophile | Stronger nucleophiles usually react faster | Not involved in slow step |
| Effect of steric hindrance | Decreases reactivity | Not the main factor |
| Carbocation stability | Not involved | Increases reactivity |
| Steps | Single step | Multistep, with intermediate |
| Solvent | Polar aprotic | Good ionising (polar protic) |
| Stereochemistry | Inversion | Racemisation |
| Rearrangement | Does not occur | Possible |

#### 6.6 Stereochemistry of nucleophilic substitution

- **Optical activity:** plane-polarised light, produced by a Nicol prism, rotates when it passes through a solution of certain compounds. These are optically active. Compounds that do not rotate it are optically inactive.
- The angle of rotation is measured with a polarimeter.
  - Clockwise rotation is dextrorotatory (d-form, or +).
  - Anticlockwise rotation is laevorotatory (l-form, or −).
- **Optical isomers** that are mirror images rotate plane-polarised light equally in opposite directions under identical conditions.

#### 6.7 Molecular asymmetry, chirality and enantiomers

- Louis Pasteur observed that compounds whose crystals are mirror images of each other also have different optical activity.
- He suggested that optical activity arises from different 3D arrangements of atoms.
- Van’t Hoff and Le Bel proposed a tetrahedral arrangement around carbon. A carbon with **four different groups** is a stereocentre.
- A **chiral** molecule cannot be superimposed on its mirror image. Check the whole molecule: internal symmetry can make a molecule with several stereocentres achiral.
- In 2-chlorobutane the groups at C-2 are Cl, H, CH₃ and C₂H₅. In 2-chloropropane two groups are identical, so C-2 is not a stereocentre.
- **Enantiomers** are non-superimposable mirror images. They have identical melting points, boiling points and solubilities in achiral media but opposite optical rotations.

#### 6.8 Stereochemical outcome

- **SN1:** attack from either side can lead to complete or partial racemisation.
- **SN2:** inversion takes place.
- **Retention:** the 3D arrangement of the compound is kept after the reaction.
- **Inversion:** the new group attaches on the opposite side after the reaction.
- **Racemisation:** equal mixing of two enantiomers. The mixture is called a racemic mixture or racemic modification, and it is optically inactive.

#### 7.1 General features

- **β-Elimination** removes a hydrogen on the adjacent β-carbon and a halogen on the α-carbon, forming an alkene. A second elimination from a suitable dihalide can yield an alkyne with a sufficiently strong base.
- Heating with **alcoholic KOH** often favours elimination. Aqueous KOH often favours substitution.

- There are two pathways: E2 and E1.

#### 7.2 E2 reaction (bimolecular)

- The base removes a β-hydrogen as the C–X bond breaks in one step. An anti-periplanar H and X arrangement favours **E2**. Rate = k[RX][base].
- **Saytzeff rule:** the more substituted alkene usually predominates with a small base.
- Examples:

  - 1-bromopropane with alcoholic KOH gives prop-1-ene.
  - 2-bromobutane with alcoholic KOH gives but-1-ene (minor) and but-2-ene (major).
  - With sodium methoxide, tert-butyl bromide gives 2-methylpropene, methanol and NaBr by E2.
- **Bulky base:** compare 2-bromobutane with potassium tert-butoxide, (CH₃)₃CO⁻K⁺, on heating. The bulky group favours the less-substituted alkene, so CH₃CH₂CH=CH₂ is the major product and CH₃CH=CHCH₃ is the minor product.

#### 7.3 E1 reaction (unimolecular)

- Heating in a polar protic solvent with a weak base such as water can favour **E1** over substitution.
- Two steps.
  - Step 1: tert-butyl bromide ionises in aqueous ethanol to give a tertiary carbocation and Br⁻. Ordinary primary carbocations are too unstable for this route.
  - Step 2: the carbocation loses a proton to water, giving the alkene (CH₂=C(CH₃)₂) and H₃O⁺.
- **Rate = k[RX]**. As in SN1, carbocation formation is the slow step. Rearrangements are possible.

#### 8.1 Grignard reagent

- Alkyl chlorides, bromides and iodides react with magnesium in dry ether to form an organometallic compound called a **Grignard reagent**, R–Mg–X.
- Example: CH₃CH₂Br + Mg →(dry ether) CH₃CH₂MgBr.
- The C–Mg bond is covalent and highly polar. The Mg–halogen bond is essentially ionic.
- Grignard reagents are highly reactive towards H⁺-donor compounds. They react with H₂O, alcohols, RNH₂ and similar compounds to give hydrocarbons.
- Example: CH₃MgBr + H₂O → CH₄ + Mg(OH)Br.
- Moisture must be avoided, which is why dry ether is used.

#### 8.2 Wurtz reaction

- Alkyl halides react with sodium in dry ether to give a hydrocarbon with double the number of carbons.
- Use **identical alkyl halides** to obtain a single symmetrical product. Two different halides usually give a mixture of coupling products.
- General equation: 2RX + 2Na → R–R + 2NaX.
- Example: 2CH₃Cl + 2Na → CH₃–CH₃ (ethane) + 2NaCl.

#### 9.1 Low reactivity towards nucleophilic substitution

- Haloarenes do not undergo nucleophilic substitution easily, because they are less reactive towards this mechanism.
- **Reason (i), resonance:** the lone pair on chlorine delocalises into the ring. The C–Cl bond gains partial double-bond character, which makes it harder to break.
- **Reason (ii), hybridisation:** the carbon bearing the halogen is sp², which gives a shorter and stronger C–X bond than sp³ carbon in haloalkanes. Haloarenes are therefore less reactive than haloalkanes towards nucleophiles.
- **Reason (iii), approach:** the ring blocks the backside approach needed for ordinary SN2 displacement at an aromatic carbon.
- **Reason (iv), instability of the phenyl cation:** the phenyl cation formed by losing Cl⁻ is highly unstable, is not conjugated, and cannot show resonance. The SN1 mechanism is therefore ruled out completely.

#### 9.2 Replacement by hydroxyl group

- Chlorobenzene + (i) NaOH, 623 K, 300 atm; (ii) H⁺ → phenol.
- Electron-withdrawing NO₂ at the ortho or para position increases the reactivity of haloarenes.
  - 1-chloro-4-nitrobenzene + (i) NaOH, 443 K; (ii) H⁺ → 4-nitrophenol.
  - 1-chloro-2,4-dinitrobenzene + (i) NaOH, 368 K; (ii) H⁺ → 2,4-dinitrophenol.
  - 2,4,6-trinitrochlorobenzene + warm H₂O → 2,4,6-trinitrophenol (picric acid).
- **Why ortho and para?** A nitro group at either position can delocalise negative charge in the addition intermediate. A meta nitro group lacks this resonance effect.

#### 9.3 Electrophilic substitution reactions

- Halobenzenes react more slowly than benzene with electrophiles.
- In haloarenes both the −I effect and resonance operate, but the −I effect dominates.
- The −I effect decides reactivity, while resonance decides orientation (ortho and para).
- **(i) Halogenation:** chlorobenzene + Cl₂ with anhydrous FeCl₃ gives 1,4-dichlorobenzene (major) and 1,2-dichlorobenzene (minor). The para product is major because of steric hindrance.
- **(ii) Nitration:** chlorobenzene + HNO₃/conc. H₂SO₄ gives 2-nitrochlorobenzene (minor) and 4-nitrochlorobenzene (major).
  - Generation of electrophile: HNO₃ is protonated by H⁺ from H₂SO₄, loses water, and forms the nitronium ion, NO₂⁺.
- **(iii) Sulphonation:** chlorobenzene + conc. H₂SO₄ on heating gives 2-chlorobenzenesulphonic acid (minor) and 4-chlorobenzenesulphonic acid (major).
  - The electrophile is **SO₃** or its protonated form. In concentrated acid: 2H₂SO₄ ⇌ H₃O⁺ + HSO₄⁻ + SO₃.
- **(iv) Friedel–Crafts reaction:** halobenzenes are poor substrates. Where reaction occurs under forcing conditions, the expected orientation is ortho and para.
  - Alkylation: chlorobenzene + CH₃Cl with anhydrous AlCl₃ gives 2-chlorotoluene (minor) and 4-chlorotoluene (major).
  - Acylation: chlorobenzene + CH₃COCl with anhydrous AlCl₃ gives 2-chloroacetophenone (minor) and 4-chloroacetophenone (major).

#### 9.4 Reactions of haloarenes with metals

- **Fittig reaction:** 2 C₆H₅X + 2Na →(dry ether) diphenyl + 2NaX.
- **Wurtz–Fittig reaction:** an aryl halide and an alkyl halide with sodium in dry ether give an alkylbenzene, e.g. toluene from bromobenzene and CH₃Br.
- **Ullmann reaction:** 2C₆H₅I + 2Cu → C₆H₅–C₆H₅ + 2CuI on heating.

#### 10.1 Dichloromethane (methylene chloride), CH₂Cl₂

- Used as a solvent and as a paint remover.
- Also used as a propellant in aerosols, a solvent in drug manufacturing, and a metal cleaning and finishing solvent.
- Harms the central nervous system (CNS).
- Low-level exposure in air can impair vision and hearing.
- High-level exposure causes dizziness, nausea, tingling and numbness in fingers and toes.
- Causes skin burning and mild redness, and can burn the cornea.

#### 10.2 Trichloromethane (chloroform), CHCl₃

- Solvent for fats, alkaloids, iodine and similar substances.
- Once used as a general anaesthetic, chloroform was abandoned because of its toxicity.
- Used for the production of Freon-22 refrigerant.
- Inhalation can cause fatigue, headache and dizziness.
- Chronic exposure damages the liver and kidney and causes sores on the skin.
- In air, light oxidises it to phosgene, which is highly toxic: 2CHCl₃ + O₂ →(light) 2COCl₂ + 2HCl.
- For this reason it is stored in dark-coloured, airtight bottles.

#### 10.3 Triiodomethane (iodoform), CHI₃

- Formerly used as an antiseptic.
- Its antiseptic action was due to the liberation of free I₂, not to the compound itself.
- Because of its bad odour, it has now been replaced by other substances.

#### 10.4 Tetrachloromethane (carbon tetrachloride), CCl₄

- Historically used as a solvent and as a feedstock for refrigerants and aerosol propellants.

- By 1960 it was also used as a cleaning fluid, degreasing agent, spot remover and fire extinguisher.
- Health effects: liver cancer, permanent damage to nerve cells, nausea and dizziness. In severe cases: stupor, coma, unconsciousness and death.
- Contributes to ozone layer depletion.

#### 10.5 Freons

- The CFCs of methane and ethane are collectively known as Freons.
- These stable, easily liquefied compounds were widely used as refrigerants. **Freon-12** (CCl₂F₂) can be made from CCl₄ by halogen exchange.
- CFCs reach the stratosphere, where ultraviolet light releases chlorine radicals. These destroy ozone in a chain reaction.
- Cl• + O₃ → ClO• + O₂; ClO• + O → Cl• + O₂. The regenerated chlorine radical can react again.

#### 10.6 DDT (p,p′-dichlorodiphenyltrichloroethane)

- A chlorinated organic insecticide.
- First prepared in 1874, DDT was found to have insecticidal activity by Paul Müller in **1939**.
- Paul Müller received the Nobel Prize in 1948 in Physiology or Medicine.
- During World War II, DDT was used to control mosquitoes and lice, which threatened soldiers.
- Many insect species now show resistance to DDT, and DDT is toxic to fish.
- Its major problem is its stability and fat solubility. It deposits in the tissues of animals and causes toxicity.
- The United States ordered the cancellation of most uses in 1972.
`;

export const topic = makeTopic(
  "chem-c06",
  "haloalkanes-haloarenes",
  sections,
  haloExperiments,
  modelLinks,
);
