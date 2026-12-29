import React from "react";
import {
  Section,
  Box,
  Table,
  Note,
  FormulaStudioButton,
  View3DButton,
  Formula,
} from "../electrochemistry/topic-ui";
import { experiments } from "./formulas";

const chapters = `# Biomolecules: Structured Notes

Biomolecules are naturally occurring organic compounds present as essential constituents of living organisms in different cells.


## TOPIC 1: Carbohydrates: Definition and Classification

#### 1.1 Definition of carbohydrates

- Carbohydrates are defined as optically active polyhydroxy aldehydes or ketones, or compounds which produce such units on hydrolysis.
- Examples: cellulose, glycogen, starch, glucose, etc.

#### 1.2 Classification: saccharides

- Carbohydrates are also called **saccharides**.
- The word comes from the Greek word **sakcharon**, which means **sugar**.

#### 1.3 Monosaccharides

- Cannot be hydrolysed further (non-hydrolysable).
- Soluble in water.
- Examples: glucose, fructose, galactose, ribose, etc.

#### 1.4 Disaccharides

- On hydrolysis, yield two molecules of monosaccharides.
- Crystalline.
- Soluble in water.
- Sweet in taste.
- Examples: cane sugar (sucrose), maltose, lactose, etc.

#### 1.5 Oligosaccharides

- Yield 2 to 10 monosaccharides on hydrolysis.
- Soluble in water.
- Example: raffinose (trisaccharide)
  - On hydrolysis, raffinose gives glucose + fructose + galactose.

#### 1.6 Polysaccharides

- Produce many monosaccharides on hydrolysis.
- Formed by linking a large number of monosaccharides through **glycosidic linkages**.
- Non-sugars include all polysaccharides.
- Examples: starch, amylose, cellulose, etc.

#### 1.7 Reducing and non-reducing sugars

Sugars (monosaccharides and oligosaccharides) are divided into two groups:

| Feature | Reducing sugar | Non-reducing sugar |
| --- | --- | --- |
| Free group | Has a free anomeric centre that allows ring opening; fructose rearranges in alkali | No free anomeric centre |
| Action on reagents | Reduces Fehling's solution and Tollens' reagent | Does not reduce Fehling's solution or Tollens' reagent |
| Examples | All monosaccharides, maltose, lactose | Sucrose |


## TOPIC 2: Glucose and Fructose

#### 2.1 Glucose: preparation from sucrose (cane sugar)

- Sucrose on hydrolysis with H⁺ gives glucose and fructose.

  C₁₂H₂₂O₁₁ + H₂O →(H⁺) C₆H₁₂O₆ + C₆H₁₂O₆
  (Sucrose) (Glucose) (Fructose)

#### 2.2 Glucose: preparation from starch (commercial method)

- Starch or cellulose is hydrolysed with H⁺ at 393 K and 2–3 atm.

  (C₆H₁₀O₅)ₙ + n H₂O →(H⁺, 393 K, 2–3 atm) n C₆H₁₂O₆
  (Starch or cellulose) (Glucose)

#### 2.3 Glucose: structure and basic facts

- Type: aldohexose; also called dextrose.
- Molecular formula: C₆H₁₂O₆
- Molar mass: 180 g mol⁻¹
- Glucose is the most abundant monosaccharide in nature.

#### 2.4 Glucose: evidence for a straight-chain of six carbons

- On heating with HI (Δ), glucose forms n-hexane.
- This suggests that all six carbon atoms are linked in a straight chain.

  CHO–(CHOH)₄–CH₂OH →(Δ, HI) CH₃–CH₂–CH₂–CH₂–CH₂–CH₃ (n-hexane)

#### 2.5 Glucose: reaction with hydroxylamine and HCN (carbonyl group)

- Glucose reacts with hydroxylamine (H₂N–OH) to form an **oxime**.
- Glucose adds a molecule of hydrogen cyanide (HCN) to give a **cyanohydrin**.
- These reactions confirm the presence of a carbonyl group (>C=O) in glucose.

#### 2.6 Glucose: oxidation with mild oxidant (Br₂ water) gives gluconic acid

- Glucose on oxidation with Br₂ water (mild [O]) gives **gluconic acid** (COOH group at C-1).
- This shows that the carbonyl group present is an **aldehydic group**.

#### 2.7 Glucose: acetylation gives glucose pentaacetate

- Acetylation with acetic anhydride gives **glucose pentaacetate**, which confirms the presence of **five –OH groups**.

  Glucose + 5 (CH₃CO)₂O → Glucose pentaacetate + 5 CH₃COOH

#### 2.8 Glucose: oxidation with HNO₃ gives saccharic acid

- On oxidation with nitric acid (HNO₃), both glucose and gluconic acid give a dicarboxylic acid, **saccharic acid**.
- This indicates the presence of a **primary alcoholic (–OH) group** (–CH₂OH, C-6) in glucose.

#### 2.9 Fischer projection of glucose

- Vertical chain: CHO at top, CH₂OH at bottom.
- Horizontal bonds, from top to bottom: H–OH, HO–H, H–OH, H–OH.
- The configuration is **D-(+)-glucose**.
- Rule: the –OH on the lowest asymmetric carbon (C-5) on the **right** gives the **D** series; on the **left** gives the **L** series.
- Sign of rotation:
  - (+) or d: dextrorotatory
  - (–) or l: laevorotatory

#### 2.10 D and L configuration (glyceraldehyde reference)

- (+)-Glyceraldehyde = D-glyceraldehyde (H–OH on the right in Fischer projection).
- (–)-Glyceraldehyde = L-glyceraldehyde (HO–H on the left in Fischer projection).
- Compounds that can be chemically correlated to D(+)-glyceraldehyde have the **D-configuration**.
- Compounds that can be correlated to L(–)-glyceraldehyde have the **L-configuration**.

#### 2.11 Cyclic structure of glucose: evidence

1. Despite having an aldehyde group, glucose does **not** give Schiff's test and does **not** form the hydrogensulphite addition product with NaHSO₃.
2. Glucose pentaacetate does **not** react with hydroxylamine, which shows the **absence of a free –CHO group**.
3. Glucose exists in **α** and **β** forms.

#### 2.12 Anomers: α-form and β-form

- The α-D-(+)-glucopyranose and β-D-(+)-glucopyranose forms exist in equilibrium with the open-chain structure.
- They differ only in the configuration of the hydroxyl group at **C-1**, called the **anomeric carbon**.
- Such isomers (α-form and β-form) are called **anomers**.

#### 2.13 Haworth projection of glucose

- Pyran ring (six-membered ring with one O atom) is the basis.
- α-D-(+)-glucopyranose and β-D-(+)-glucopyranose are drawn with CH₂OH on the upper side of the ring.
- The two forms are labelled as anomers.

#### 2.14 Fructose: basic facts

- Known as the **sweetest sugar**.
- Ketohexose (a six-carbon sugar with a ketone group).
- Also called **fruit sugar**.
- **Laevorotatory**.
- Belongs to the **D-series**.

#### 2.15 Fructose: Fischer projection

- Top: C=O with CH₂OH above it.
- Horizontal bonds, from top to bottom: HO–H, H–OH, H–OH (C-3, C-4, C-5).
- Bottom: CH₂OH.
- Configuration: **D-(–)-fructose**.

#### 2.16 Fructose: cyclic forms (furanose)

- Fructose exists in equilibrium between α-D-(–)-fructofuranose, open-chain D-(–)-fructose, and β-D-(–)-fructofuranose.
- This five-membered ring is a **furanose**. Fructose also forms six-membered pyranose rings.
- Haworth structures:
  - α-D-(–)-fructofuranose
  - β-D-(–)-fructofuranose


## TOPIC 3: Disaccharides

#### 3.1 Sucrose: nature

- Sucrose is a **non-reducing sugar**.
- Sucrose is dextrorotatory in its original form.

#### 3.2 Sucrose: invert sugar

- Sucrose is dextrorotatory, but after hydrolysis it gives dextrorotatory glucose (+52.5°) and laevorotatory fructose (–92.4°).
- The laevorotation of fructose is greater than the dextrorotation of glucose, so the mixture is **laevorotatory**.
- Thus, hydrolysis of sucrose changes the sign of rotation from **dextro (+)** to **laevo (–)**.
- The product is named **invert sugar**.

#### 3.3 Sucrose: glycosidic linkage

- The two monosaccharides are held together by a **glycosidic linkage** between **C-1 of α-D-glucose** and **C-2 of β-D-fructose** (C₁–C₂).
- Haworth structure: α-D-glucose linked to β-D-fructose through an O bridge between C₁ and C₂.

#### 3.4 Maltose

- Composed of **two D-glucose units, the first with an α linkage**.
- C-1 of one glucose unit (I) is linked to **C-4** of another glucose unit (II) (C₁–C₄ linkage).
- **Reducing sugar**, because a free aldehyde group can be produced.

#### 3.5 Lactose

- Known as **milk sugar**.
- Composed of **β-D-galactose** and **D-glucose**.
- Linkage is between **C-1 of galactose** and **C-4 of glucose** (C₁–C₄ linkage).
- A free aldehyde group may be produced at C-1 of the glucose unit, so it is a **reducing sugar**.


## TOPIC 4: Polysaccharides and Importance of Carbohydrates

#### 4.1 General features of polysaccharides

- Contain a large number of monosaccharide units joined together by glycosidic linkages.

#### 4.2 Starch

- The main **storage polysaccharide** in plants.
- A polymer of **α-glucose**.
- Consists of two components: **amylose** and **amylopectin**.

**Comparison of amylose and amylopectin**

| Feature | Amylose | Amylopectin |
| --- | --- | --- |
| Solubility | Water-soluble component | Insoluble in water |
| Percentage of starch | 15–20% | 80–85% |
| Structure | Long unbranched chain with 200–1000 α-D-(+)-glucose units | Branched-chain polymer of α-D-glucose units |
| Linkage | Held together by C₁–C₄ glycosidic linkage | Chain formed by C₁–C₄ glycosidic linkage; branching occurs by C₁–C₆ glycosidic linkage |

#### 4.3 Cellulose

- Found in **plant cell walls** and also produced by some bacteria.
- The **most abundant organic substance** in the plant kingdom.
- Constitutes the **cell wall** of plants.
- A straight-chain polysaccharide composed only of **β-D-glucose units**.
- Units are joined by glycosidic linkage between **C-1 of one unit and C-4 of the next**.

#### 4.4 Glycogen

- Stored in the animal body as glycogen.
- Called **animal starch** because its structure is similar to amylopectin.
- **Highly branched**.
- Present in the **liver, muscles and brain**.
- When needed, enzymes break glycogen down into glucose.
- Also found in **yeast and fungi**.

#### 4.5 Importance of carbohydrates

- Essential for plants and animals as a source of **energy**.
- Structural material of cells.
- Raw material for the **textile, paper and alcohol industries**.
- Monosaccharides (sugars) are also present in **nucleic acids**.
- Nucleic acids control the **transmission of hereditary effects** from one generation to another.
- Involved in the **biosynthesis of proteins** as well.


## TOPIC 5: Amino Acids

#### 5.1 Proteins: definition and importance

- Proteins are the **most abundant biomolecules** of the living system.
- Required for growth and maintenance of the body.
- All proteins are polymers of **α-amino acids**.
- The word **protein** is derived from the Greek word **proteios**, which means **primary** or **of primary importance**.

#### 5.2 Structure of amino acids

- Contain an **amino group (–NH₂)** and a **carboxyl group (–COOH)**.
- Only **α-amino acids** are obtained on hydrolysis of proteins.
- General structure of an α-amino acid:

  ~~~
          COOH
          |
  NH₂ ——  C  ——  H
          |
          R
  ~~~

#### 5.3 Classification of amino acids (by number of amino and carboxyl groups)

| Type | Relation between groups |
| --- | --- |
| Neutral amino acid | Amino group = carboxyl group |
| Basic amino acid | Amino group > carboxyl group |
| Acidic amino acid | Amino group < carboxyl group |

#### 5.4 Essential and non-essential amino acids

- **Essential amino acids:** cannot be synthesised in the body and must be obtained from food.
- **Non-essential amino acids:** can be synthesised in the body.

| Essential amino acids | Non-essential amino acids |
| --- | --- |
| Leucine | Glycine |
| Valine | Alanine |
| Isoleucine | Glutamic acid |
| Arginine (conditionally essential) | Aspartic acid |
| Lysine | Glutamine |
| Threonine | Asparagine |
| Methionine | Serine |
| Phenylalanine | Cysteine |
| Tryptophan | Tyrosine |
| Histidine | Proline |

#### 5.5 Properties of amino acids

- Colourless.
- Crystalline solids.
- Water-soluble.
- High melting solids.
- Behave like salts.

#### 5.6 Zwitter ion (dipolar ion)

- In aqueous solution, the carboxyl group can lose a proton (H⁺) and the amino group can accept a proton.
- This gives a dipolar ion known as a **zwitter ion**.
- The zwitter ion is neutral overall but contains both positive and negative charges.
- Because of this dipolar nature, amino acids have strong electrostatic interactions with water.
- Halo-acids do **not** show this dipolar nature.

#### 5.7 Amphoteric behaviour

- Amino acids react with both acids and bases, so they show **amphoteric** behaviour.

#### 5.8 Optical activity and configuration

- All α-amino acids are **optically active**, except **glycine** (R = H).
- Most naturally occurring amino acids have the **L-configuration**, represented by writing the –NH₂ group on the **left-hand side** in the Fischer projection.


## TOPIC 6: Peptides and Classification of Proteins

#### 6.1 Peptide linkage and dipeptides

- Two amino acids join together to form a **dipeptide**, with the loss of one water molecule (–H₂O).
- The bond formed between the two amino acids is called a **peptide linkage** (–CO–NH–).
- Example: glycine + alanine gives **glycylalanine (Gly–Ala)**.

  H₂N–CH₂–COOH + H₂N–CH(CH₃)–COOH → H₂N–CH₂–CO–NH–CH(CH₃)–COOH + H₂O
  (Glycine + Alanine) (Glycylalanine, dipeptide)

- A dipeptide has **two amino acids** and **one peptide linkage**.

#### 6.2 Polypeptides and definition of protein

- When the number of amino acids is **more than ten**, the chain is called a **polypeptide**.
- As a rough convention, a polypeptide with **more than 100 amino acid residues** and a **molecular mass higher than 10,000 u** is called a **protein**. Smaller proteins such as insulin are exceptions.

#### 6.3 Classification of proteins based on molecular shape

**(i) Fibrous proteins**
- Formed when polypeptide chains run parallel and are held together by **hydrogen bonds and disulphide bonds**, giving a fibre-like structure.
- Insoluble in water.
- Examples: keratin, myosin, collagen, etc.

**(ii) Globular proteins**
- Formed when polypeptide chains coil around to give a **spherical shape**.
- Soluble in water.
- Examples: insulin, albumin, haemoglobin, etc.


## TOPIC 7: Structure of Proteins, Denaturation and Enzymes

#### 7.1 Primary structure

- Each amino acid is linked with the others in a **specific sequence**.
- This sequence of amino acids is called the **primary structure** of the protein.

#### 7.2 Secondary structure

Two main types:

**α-helix**
- Polypeptide chain forms **intramolecular hydrogen bonds** by twisting into a right-handed helix.
- The –NH group of each amino acid residue is hydrogen-bonded to the C=O of an adjacent turn of the helix.
- Example: keratin in hair and nails.

**β-pleated sheet**
- All peptide chains are stretched to nearly full extension and arranged side by side.
- Held together by **intermolecular hydrogen bonding**.
- Example: silk.

#### 7.3 Tertiary structure

- Represents the **overall folding** of polypeptide chains.
- Stabilised by **H-bonds, disulphide linkages, van der Waals forces and electrostatic forces of attraction**.
- Example: fibrous and globular proteins.

#### 7.4 Quaternary structure

- The spatial arrangement of **two or more polypeptide chains** with respect to each other.

#### 7.5 Denaturation of proteins

- Denaturation is a condition in which the unique **three-dimensional structure** of a protein is disturbed.
- Caused by changes in **temperature, pH** or other chemical activities.
- The hydrogen bonds in the protein are disturbed.
- Examples:
  - Coagulation of egg white on boiling.
  - Curdling of milk.
- **Note:** During denaturation, only the **primary structure remains intact**.

#### 7.6 Enzymes

- Biological catalysts needed to catalyse biochemical reactions.
- Almost all enzymes are **globular proteins**.
- Specific in nature.
- Many names end with the suffix **-ase**.
- Lower the **activation energy**.
- Work at a particular **temperature and pH range**.

| Enzyme | Action |
| --- | --- |
| Maltase | Maltose → 2 glucose molecules |
| Lactase | Lactose → Glucose + Galactose |
| Invertase | Sucrose → Glucose + Fructose |
| Trypsin | Proteins → shorter peptides |


## TOPIC 8: Vitamins

#### 8.1 Definition of vitamins

- Vitamins are a group of **organic compounds** required in **very small amounts** for healthy growth and functioning of the animal organism.
- The body cannot make enough of most vitamins, so dietary sources are important.

#### 8.2 Types of vitamins

| Fat-soluble vitamins | Water-soluble vitamins |
| --- | --- |
| Soluble in fat and oils but insoluble in water | Excess is generally excreted in urine; B₁₂ has substantial body stores |
| Stored in liver and adipose tissue | Regularly included in the diet |
| Vitamins A, D, E and K | Vitamin B complex (B₁, B₂, B₆, B₁₂ etc.) and vitamin C |

#### 8.3 Sources and deficiency diseases

| No. | Vitamin | Source | Deficiency disease |
| --- | --- | --- | --- |
| 1 | Vitamin A | Fish liver oil, carrot, butter and milk | Xerophthalmia, night blindness |
| 2 | Vitamin B₁ (Thiamine) | Yeast, milk, green vegetables, cereals | Beri-beri |
| 3 | Vitamin B₂ (Riboflavin) | Milk, egg white, liver, kidney | Cheilosis, digestive disorder, burning sensation of skin |
| 4 | Vitamin B₆ (Pyridoxine) | Yeast, milk, egg yolk, grams | Convulsions |
| 5 | Vitamin B₁₂ | Meat, fish, egg, curd | Megaloblastic anaemia (pernicious anaemia impairs B₁₂ absorption) |
| 6 | Vitamin C (Ascorbic acid) | Citrus fruit, leafy vegetables | Scurvy |
| 7 | Vitamin D | Sunlight, fish and yolk | Rickets, osteomalacia |
| 8 | Vitamin E | Vegetable oils | Fragile RBCs and muscular weakness |
| 9 | Vitamin K | Green leafy vegetables | Increased blood clotting time |


## TOPIC 9: Nucleic Acids

#### 9.1 Definition and types

- Nucleic acids are long-chain polymers of **nucleotides**, so they are also called **polynucleotides**.
- Two types:
  - Deoxyribonucleic acid (**DNA**)
  - Ribonucleic acid (**RNA**)

#### 9.2 Chemical composition

- Hydrolysis of DNA (or RNA) yields:
  1. A **pentose sugar**
  2. **Phosphoric acid**
  3. **Nitrogen-containing heterocyclic compounds** (bases)
- Sugar in DNA: **β-D-2-deoxyribose**.
- Sugar in RNA: **β-D-ribose**.

#### 9.3 Nitrogen-containing bases

| Class | Bases |
| --- | --- |
| Pyrimidines | Cytosine (C), Thymine (T), Uracil (U) |
| Purines | Adenine (A), Guanine (G) |

- DNA contains four bases: **A, G, C and T**.
- RNA contains **uracil (U)** in place of thymine.

#### 9.4 Structure of nucleic acids

- **Nucleoside** = Sugar + Base. The base joins at the **1′ position** of the sugar.
- **Nucleotide** = Sugar + Base + Phosphate group. The phosphate group is at the **5′ position** of the sugar.
- Nucleotides are joined by a **phosphodiester linkage** between the **5′ and 3′ carbon atoms** of the pentose sugar.

#### 9.5 DNA double helix

- **James Watson and Francis Crick** proposed the double-stranded helix structure for DNA.
- Two nucleic acid chains are wound together by **hydrogen bonds** between pairs of bases.
- Both strands are **complementary** to each other.
- Base-pairing rules:
  - **A forms H-bonds with T**
  - **C forms H-bonds with G**

#### 9.6 RNA structure

- RNA is usually **single-stranded** and can fold back on itself.
- Three types of RNA:
  1. Messenger RNA (mRNA)
  2. Ribosomal RNA (rRNA)
  3. Transfer RNA (tRNA)

#### 9.7 DNA fingerprinting

- **DNA fingerprinting** compares patterns in variable regions of DNA. Standard profiles generally distinguish individuals, except identical twins.
- Most nucleated cells of an individual share the same profile.
- Uses:
  - (a) Identification of animals
  - (b) Paternity issue determination
  - (c) Identification of a dead body
  - (d) Studying relatedness and evolutionary history

#### 9.8 Biological functions of nucleic acids

- DNA is the **chemical basis of heredity** and may be regarded as a **reserve of genetic information**.
- DNA is responsible for **maintaining identity**.
- DNA is capable of **self-replication** during cell division. Identical DNA strands are transferred to daughter cells.
- **Protein synthesis:** the message for the synthesis of a particular protein is present in DNA.


## TOPIC 10: Hormones and Intext Question Solutions

#### 10.1 Hormones

- Chemicals produced by **endocrine glands** that enter the bloodstream and influence and regulate functions.
- Types include:
  - Steroids
  - Polypeptides (insulin and endorphins)
  - Amino acid derivatives (epinephrine and norepinephrine)
- Act as **intercellular messengers**.

#### 10.2 Intext question 14.1: solubility

- Solubility follows the rule **"like dissolves like"**.
- Glucose and sucrose are soluble in water because of extensive **intermolecular H-bonding**.
- Benzene and cyclohexane do **not** form H-bonds with water and are **non-polar**.

#### 10.3 Intext question 14.2: hydrolysis of lactose

- Lactose + H₂O → D-glucose + D-galactose (lactase)

#### 10.4 Intext question 14.3: open-chain glucose and pentaacetate

- Glucose on reaction with 5 (CH₃CO)₂O gives **glucose pentaacetate**, with the loss of 5 CH₃COOH.
- Glucose pentaacetate does **not** form an oxime with NH₂OH.
- This shows that the **aldehyde group is not free**.

#### 10.5 Intext question 14.4: amino acids and zwitter ions

- Amino acids have both acidic and basic groups in the same molecule.
- In aqueous solution, the carboxyl group loses a proton and the amino group accepts a proton, forming a **zwitter ion** (dipolar ion).
- Because of this dipolar behaviour, amino acids have **strong electrostatic interactions** with water.
- Halo-acids do not show this dipolar nature.

#### 10.6 Intext question 14.5: boiling an egg

- When an egg is boiled, the proteins first undergo **denaturation** and then **coagulation**.
- The water present in the egg is absorbed by the coagulated protein through **H-bonding**.

#### 10.7 Intext question 14.6: vitamin C

- Vitamin C is **water-soluble** and has limited body stores.
- It is therefore easily excreted in urine.

#### 10.8 Intext question 14.7: nucleotide hydrolysis

- On hydrolysis, a nucleotide from DNA containing thymine gives:
  - β-D-2-deoxyribose sugar
  - Thymine
  - Phosphoric acid

#### 10.9 Intext question 14.8: RNA base ratios

- In single-stranded RNA, there is **no fixed ratio** between the quantities of the four bases (C, G, A and U) obtained.
- Local A–U and G–C pairs can form, but not every base has a partner.`.split(
  /^## TOPIC /m,
);
function SugarProjection({ fructose }: { fructose: boolean }) {
  return (
    <figure className="rounded-xl border border-neutral-200 p-3 text-center">
      <svg
        viewBox="0 0 200 230"
        className="mx-auto w-48"
        role="img"
        aria-label={
          fructose
            ? "Fischer projection of D-fructose"
            : "Fischer projection of D-glucose"
        }
        textAnchor="middle"
        fontSize="15"
      >
        <text x="100" y="19">
          {fructose ? "CH₂OH" : "CHO"}
        </text>
        <path d="M100 24V205" stroke="#334155" strokeWidth="2" />
        {[true, false, true, true].map((right, i) => (
          <g key={i} transform={`translate(100 ${54 + 38 * i})`}>
            <text x="-82" y="5" fill="#64748b" fontSize="12">
              C{i + 2}
            </text>
            {fructose && !i ? (
              <>
                <path
                  d="M0 -2H35M0 2H35"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <text x="48" y="5">
                  O
                </text>
              </>
            ) : (
              <>
                <path d="M-34 0H34" stroke="#334155" strokeWidth="2" />
                <text x="-48" y="5" fill={right ? "currentColor" : "#b91c32"}>
                  {right ? "H" : "HO"}
                </text>
                <text x="48" y="5" fill={right ? "#b91c32" : "currentColor"}>
                  {right ? "OH" : "H"}
                </text>
              </>
            )}
          </g>
        ))}
        <text x="100" y="222">
          CH₂OH
        </text>
      </svg>
      <figcaption className="text-sm">
        The OH on C-5 points right, placing this sugar in the D series.
      </figcaption>
    </figure>
  );
}
function Anomers() {
  return (
    <div className="flex flex-wrap justify-evenly gap-3 rounded-xl border p-3">
      {[false, true].map((beta) => (
        <figure key={String(beta)} className="text-center">
          <svg
            viewBox="0 0 220 160"
            className="w-52"
            role="img"
            aria-label={
              beta
                ? "Beta: C-1 OH above the ring"
                : "Alpha: C-1 OH below the ring"
            }
            textAnchor="middle"
            fontSize="14"
          >
            <path
              d="M31 80L68 49H140M160 55L188 80L151 111H68Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M68 111H151" stroke="currentColor" strokeWidth="5" />
            <path
              d="M68 49V22M31 80V114M68 111V79M151 111V139"
              stroke="currentColor"
              strokeWidth="2"
            />
            <text x="68" y="16">
              CH₂OH
            </text>
            <text x="151" y="54">
              O
            </text>
            <text x="31" y="129">
              OH
            </text>
            <text x="68" y="74">
              OH
            </text>
            <text x="151" y="154">
              OH
            </text>
            <g fill="#b91c32">
              <text x="203" y="85">
                C1
              </text>
              <path
                d={beta ? "M188 80V45" : "M188 80V114"}
                stroke="#b91c32"
                strokeWidth="2"
              />
              <text x="188" y={beta ? 39 : 129}>
                OH
              </text>
            </g>
          </svg>
          <figcaption>{beta ? "β" : "α"}-D-glucopyranose</figcaption>
        </figure>
      ))}
    </div>
  );
}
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
      if (block.startsWith("  ~~~"))
        return (
          <pre
            key={i}
            className="overflow-auto rounded-lg bg-neutral-50 p-4 text-sm"
          >
            {block.split("\n").slice(1, -1).join("\n")}
          </pre>
        );
      if (block.startsWith("  "))
        return (
          <div
            key={i}
            className="rounded-lg bg-neutral-50 p-3 text-center whitespace-pre-line font-medium"
          >
            {block.trim()}
          </div>
        );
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
/** 3D model opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; label: string; mode?: string }
> = {
  "2.4": {
    slug: "glucose-chain",
    label: "Evidence for the straight chain",
    mode: "glucose",
  },
  "2.7": { slug: "glucose-chain", label: "Five OH groups", mode: "glucose" },
  "2.9": {
    slug: "glucose-chain",
    label: "Fischer structure of glucose",
    mode: "glucose",
  },
  "2.11": {
    slug: "ring-closure",
    label: "Glucose closes into a ring",
    mode: "alpha",
  },
  "2.12": { slug: "ring-closure", label: "α and β anomers", mode: "beta" },
  "2.15": {
    slug: "glucose-chain",
    label: "Fischer structure of fructose",
    mode: "fructose",
  },
  "2.16": { slug: "ring-closure", label: "Fructose ring", mode: "fructose" },
  "3.3": { slug: "disaccharides", label: "Sucrose linkage", mode: "sucrose" },
  "3.4": { slug: "disaccharides", label: "Maltose", mode: "maltose" },
  "3.5": { slug: "disaccharides", label: "Lactose", mode: "lactose" },
  "4.2": {
    slug: "polysaccharides",
    label: "Amylose and amylopectin",
    mode: "amylose",
  },
  "4.3": { slug: "polysaccharides", label: "Cellulose", mode: "cellulose" },
  "4.4": { slug: "polysaccharides", label: "Glycogen", mode: "glycogen" },
  "5.6": { slug: "zwitterion", label: "Zwitter ion and pH" },
  "5.8": {
    slug: "mirror-images",
    label: "Mirror-image amino acids",
    mode: "alanine",
  },
  "6.1": {
    slug: "peptide-bond",
    label: "Making a peptide bond",
    mode: "gly-ala",
  },
  "7.1": {
    slug: "protein-levels",
    label: "From sequence to protein",
    mode: "levels",
  },
  "7.2": { slug: "protein-levels", label: "β-Pleated sheet", mode: "sheet" },
  "7.5": { slug: "denaturation", label: "Boiling an egg" },
  "7.6": { slug: "enzyme-action", label: "How an enzyme works", mode: "fits" },
  "8.2": { slug: "vitamins", label: "Fat-soluble or water-soluble" },
  "9.4": {
    slug: "nucleotide-builder",
    label: "Building a nucleotide",
    mode: "dna",
  },
  "9.5": { slug: "dna-helix", label: "DNA double helix", mode: "helix" },
  "9.6": { slug: "protein-synthesis", label: "Three kinds of RNA at work" },
  "9.8": { slug: "dna-helix", label: "DNA copies itself", mode: "copy" },
  "10.5": { slug: "zwitterion", label: "Zwitter ion and pH" },
  "10.6": { slug: "denaturation", label: "Boiling an egg" },
  "10.8": {
    slug: "nucleotide-builder",
    label: "Parts of a nucleotide",
    mode: "dna",
  },
};
export function topic(number: number) {
  const [, ...sections] = chapters[number].trim().split(/^#### /m);
  return function BiomoleculesTopic() {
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
              chapterId="chem-c10"
              key={id}
              topic={number}
              n={Number(id.split(".")[1])}
              title={title.join(" ")}
            >
              {id === "1.1" && <Note>{chapters[0].split("\n")[2]}</Note>}
              {passage(lines.join("\n"))}
              {(id === "2.9" || id === "2.15") && (
                <SugarProjection fructose={id === "2.15"} />
              )}
              {id === "2.13" && <Anomers />}
              {modelLinks[id] && (
                <View3DButton
                  chapterSlug="biomolecules"
                  modelSlug={modelLinks[id].slug}
                  mode={modelLinks[id].mode}
                  label={`View 3D · ${modelLinks[id].label}`}
                />
              )}
              {links.map((item) => (
                <div key={item.slug} className="space-y-2">
                  <Formula
                    chapterSlug="biomolecules"
                    expression={item.formula}
                    formulaSlug={item.slug}
                  />
                  {item.sections.includes(id) && (
                    <FormulaStudioButton
                      chapterSlug="biomolecules"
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
