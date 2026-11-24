import type { FlashCardGroup } from "@/components/flash-cards";

const t = String.raw;

export const flashCardGroups: FlashCardGroup[] = [
  /* ───────────── 1. Introduction, nomenclature & carbonyl structure ───────────── */
  {
    slug: "introduction-nomenclature-and-structure-of-the-carbonyl-group",
    title: "Carbonyl Structure & Nomenclature",
    description: "Functional groups, common and IUPAC names, carbonyl geometry, polarity and resonance.",
    tone: "sky",
    cards: [
      {
        id: "aka-1-1",
        title: "Identify the Carbonyl Family",
        intro: "Recognise the principal functional groups in this chapter.",
        points: [
          "Aldehyde: R–CHO; the carbonyl carbon is bonded to at least one hydrogen.",
          "Ketone: R–CO–R′; the carbonyl carbon is bonded to two carbon groups.",
          "Carboxylic acid: R–COOH; it contains both C=O and O–H.",
          "Important acid derivatives: acyl halide RCOX, ester RCOOR′, amide RCONH₂ and anhydride (RCO)₂O.",
        ],
        remember: [
          "Aldehyde = terminal –CHO; ketone = internal >C=O.",
          "Do not confuse an ester (–COOR) with a carboxylic acid (–COOH).",
        ],
      },
      {
        id: "aka-1-2",
        title: "IUPAC Naming Rules",
        intro: "Apply the correct suffix and numbering for aldehydes and ketones.",
        points: [
          "Aldehyde: replace the terminal -e of the parent alkane with -al; the –CHO carbon is C-1.",
          "Ketone: replace -e with -one and number the chain from the end nearest the C=O.",
          "Aldehyde attached directly to a ring: use the suffix -carbaldehyde (e.g. cyclohexanecarbaldehyde).",
          "When –CHO has higher priority, a ketone carbonyl is named with the prefix oxo (e.g. 3-oxopentanal).",
          "For multiple aldehyde groups, use -dial, -trial or the appropriate carbaldehyde form.",
        ],
        remember: [
          "Aldehyde carbon is automatically C-1; do not write 1-al.",
          "Benzaldehyde is the retained common name for benzenecarbaldehyde.",
        ],
      },
      {
        id: "aka-1-3",
        title: "Common Names & Aromatic Carbonyls",
        intro: "Know the frequently used common names and aromatic examples.",
        points: [
          "Formic acid → formaldehyde; acetic acid → acetaldehyde; propionic acid → propionaldehyde.",
          "Dimethyl ketone is acetone (propanone).",
          "C₆H₅COCH₃ = acetophenone; C₆H₅COC₆H₅ = benzophenone.",
          "Aromatic aldehydes to recognise: benzaldehyde, vanillin, salicylaldehyde and cinnamaldehyde.",
          "Greek α, β, γ positions are counted outward from the carbonyl carbon in common nomenclature.",
        ],
        remember: [
          "Cinnamaldehyde: C₆H₅CH=CHCHO.",
          "Acetophenone is a methyl ketone and gives the iodoform test.",
        ],
      },
      {
        id: "aka-1-4",
        title: "Geometry and Polarity of C=O",
        intro: "The carbonyl group is planar and strongly polar.",
        points: [
          "Carbonyl carbon is sp²-hybridised; its three σ bonds lie in a trigonal planar arrangement.",
          "Bond angles around carbon are approximately 120°.",
          "The unhybridised 2p orbitals of carbon and oxygen overlap sideways to form the π bond.",
          "Oxygen is more electronegative: carbon is δ⁺ and oxygen is δ⁻.",
          "The carbonyl carbon is electrophilic (Lewis acid); oxygen is nucleophilic/basic (Lewis base).",
        ],
        remember: [
          "A π bond is formed by sideways overlap of unhybridised p orbitals, not hybrid orbitals.",
          "Nucleophiles attack carbon; electrophiles are attracted to oxygen.",
        ],
      },
    ],
  },

  /* ───────────── 2. Preparation of aldehydes and ketones ───────────── */
  {
    slug: "preparation-of-aldehydes-and-ketones",
    title: "Preparation of Aldehydes & Ketones",
    description: "Alcohol oxidation, hydrocarbon routes and named preparations of carbonyl compounds.",
    tone: "emerald",
    cards: [
      {
        id: "aka-2-1",
        title: "Preparation from Alcohols",
        intro: "The product depends on the class of alcohol and the reaction conditions.",
        points: [
          "Primary alcohol → aldehyde with PCC or controlled oxidation in an anhydrous medium.",
          "Primary alcohol → carboxylic acid on strong oxidation with acidified KMnO₄ or K₂Cr₂O₇.",
          "Secondary alcohol → ketone on oxidation.",
          "Passing alcohol vapours over heated copper at 573 K gives aldehydes from 1° alcohols and ketones from 2° alcohols.",
          "Tertiary alcohols do not undergo dehydrogenation; they mainly dehydrate to alkenes over heated copper.",
        ],
        remember: [
          "Use PCC when the desired product is an aldehyde and over-oxidation must be avoided.",
          "Propan-2-ol over Cu at 573 K gives propanone (acetone).",
        ],
      },
      {
        id: "aka-2-2",
        title: "Ozonolysis & Alkyne Hydration",
        intro: "Two hydrocarbon routes that produce aldehydes or ketones.",
        points: [
          "Reductive ozonolysis: alkene + O₃, followed by Zn/H₂O, cleaves C=C into carbonyl compounds.",
          "Propene gives ethanal and methanal on reductive ozonolysis.",
          "Hydration of alkynes with dilute H₂SO₄/HgSO₄ first forms an enol, which tautomerises to a carbonyl compound.",
          "Ethyne gives ethanal; terminal and internal higher alkynes generally give ketones under these conditions.",
          "Propyne gives propanone (acetone).",
        ],
        remember: [
          "Ozonolysis splits the C=C bond; identify the groups attached to each alkene carbon.",
          "Ethyne is the important alkyne exception that gives an aldehyde.",
        ],
      },
      {
        id: "aka-2-3",
        title: "Aldehyde-Specific Named Preparations",
        intro: "Memorise the starting material, reagent and product for each route.",
        points: [
          "Rosenmund: RCOCl + H₂ / Pd–BaSO₄ (poisoned) → RCHO; sulfur or quinoline limits further reduction.",
          "Stephen: RCN → RCH=NH using SnCl₂/HCl; hydrolysis gives RCHO.",
          "DIBAL-H: controlled reduction of nitriles or esters, followed by hydrolysis, gives aldehydes.",
          "Etard: toluene + CrO₂Cl₂ in CS₂, then hydrolysis → benzaldehyde.",
          "Gattermann–Koch: benzene + CO + HCl / anhydrous AlCl₃ and CuCl → benzaldehyde.",
          "Side-chain chlorination: toluene → benzal chloride with Cl₂/hν; hydrolysis gives benzaldehyde.",
        ],
        remember: [
          "Rosenmund starts from an acyl chloride; Stephen starts from a nitrile.",
          "Etard selectively oxidises the benzylic methyl group of toluene to –CHO.",
        ],
      },
      {
        id: "aka-2-4",
        title: "Ketone-Specific Preparations",
        intro: "Three important routes to ketones in the CBSE syllabus.",
        points: [
          "Friedel–Crafts acylation: benzene + RCOCl / anhydrous AlCl₃ → aryl ketone.",
          "Benzene + CH₃COCl / AlCl₃ gives acetophenone.",
          "Nitrile + Grignard reagent in dry ether, followed by hydrolysis, gives a ketone.",
          "Acyl chloride + dialkylcadmium (R₂Cd) gives a ketone without further addition.",
          "Dialkylcadmium is prepared from a Grignard reagent and CdCl₂.",
        ],
        remember: [
          "Friedel–Crafts acylation introduces –COR onto an aromatic ring.",
          "Grignard addition to a nitrile gives a ketone after hydrolysis; it is not the alcohol-forming carbonyl reaction.",
        ],
      },
    ],
  },

  /* ───────────── 3. Physical properties & nucleophilic addition ───────────── */
  {
    slug: "physical-properties-and-reactivity-toward-nucleophilic-addition",
    title: "Physical Properties & Reactivity",
    description: "Boiling points, solubility, carbonyl addition mechanism and aldehyde/ketone reactivity.",
    tone: "teal",
    cards: [
      {
        id: "aka-3-1",
        title: "Boiling Point & Intermolecular Forces",
        intro: "Carbonyl polarity places aldehydes and ketones between ethers and alcohols.",
        points: [
          "Aldehydes and ketones have higher boiling points than hydrocarbons and ethers of comparable molar mass.",
          "Their polar C=O groups produce dipole–dipole attractions.",
          "They boil below alcohols because they cannot form intermolecular hydrogen bonds with themselves.",
          "General order: hydrocarbons < ethers < aldehydes/ketones < alcohols < carboxylic acids.",
          "Carboxylic acids have especially high boiling points because of strong hydrogen-bonded association/dimerisation.",
        ],
        remember: [
          "For similar molar masses: n-butane < ethoxyethane < butanal < butan-1-ol.",
          "Aldehydes/ketones accept hydrogen bonds from water but do not self-associate through O–H bonds.",
        ],
      },
      {
        id: "aka-3-2",
        title: "Solubility & Odour",
        intro: "The carbonyl oxygen interacts with water; the hydrocarbon part limits solubility.",
        points: [
          "Methanal, ethanal and propanone are miscible with water.",
          "The carbonyl oxygen accepts hydrogen bonds from water molecules.",
          "Water solubility decreases as the alkyl chain becomes longer.",
          "Aldehydes and ketones dissolve in many organic solvents such as ether and benzene.",
          "Lower aldehydes often have sharp/pungent odours; many higher or aromatic compounds are fragrant.",
        ],
        remember: [
          "Increasing the non-polar hydrocarbon portion reduces water solubility.",
          "Acetone is miscible with water and is a widely used solvent.",
        ],
      },
      {
        id: "aka-3-3",
        title: "Nucleophilic Addition Mechanism",
        intro: "The electrophilic carbonyl carbon changes from trigonal planar to tetrahedral.",
        points: [
          "Step 1: Nu⁻ attacks the δ⁺ carbonyl carbon, usually from above or below the planar carbonyl plane.",
          "The C=O π electrons shift to oxygen, producing a tetrahedral alkoxide intermediate.",
          "Step 2: the alkoxide is protonated to form the addition product.",
          "Overall, Nu and H add across the C=O bond in a typical addition reaction.",
          "Acid-catalysed additions activate the carbonyl by protonating oxygen before nucleophilic attack.",
        ],
        remember: [
          "Hybridisation at carbon changes sp² → sp³.",
          "The first step in base-promoted nucleophilic addition is commonly the nucleophile's attack.",
        ],
      },
      {
        id: "aka-3-4",
        title: "Why Aldehydes React Faster",
        intro: "Steric hindrance and electronic effects both favour aldehydes.",
        points: [
          "Aldehydes have one alkyl/aryl group and one small hydrogen; ketones have two carbon groups.",
          "The smaller aldehyde has less steric hindrance to nucleophilic attack.",
          "Two +I alkyl groups in ketones reduce the partial positive charge on the carbonyl carbon more strongly.",
          "Electron-withdrawing groups increase carbonyl carbon electrophilicity; electron-donating groups decrease it.",
          "Aromatic conjugation can reduce carbonyl electrophilicity; benzaldehyde is less reactive than comparable aliphatic aldehydes.",
        ],
        remember: [
          "For comparable aliphatic compounds: HCHO > aldehydes > ketones in nucleophilic addition reactivity.",
          "Do not attribute the aldehyde/ketone difference to only one effect: both steric and electronic effects matter.",
        ],
      },
    ],
  },

  /* ───────────── 4. Nucleophilic addition reactions ───────────── */
  {
    slug: "nucleophilic-addition-reactions",
    title: "Nucleophilic Addition Reactions",
    description: "HCN, bisulphite, Grignard, alcohols and nitrogen-containing derivatives.",
    tone: "violet",
    cards: [
      {
        id: "aka-4-1",
        title: "HCN Addition: Cyanohydrins",
        intro: "Cyanide adds to the carbonyl carbon, followed by protonation.",
        points: [
          "A small amount of base generates CN⁻ from HCN; CN⁻ is the attacking nucleophile.",
          "CN⁻ attacks C=O to form an alkoxide, which is then protonated.",
          "Product: cyanohydrin, R₂C(OH)CN.",
          "Hydrolysis of the –CN group gives an α-hydroxy carboxylic acid.",
          "Ethanal cyanohydrin on hydrolysis gives lactic acid (2-hydroxypropanoic acid).",
        ],
        remember: [
          "The carbon chain gains one carbon atom through the –CN group.",
          "Cyanohydrin formation is a nucleophilic addition reaction.",
        ],
      },
      {
        id: "aka-4-2",
        title: "Sodium Bisulphite Addition",
        intro: "Bisulphite adduct formation is useful for separation and purification.",
        points: [
          "Aldehydes and many methyl ketones react with NaHSO₃ to form crystalline addition compounds.",
          "The product has the general form R₂C(OH)SO₃Na.",
          "The equilibrium generally favours adduct formation more for aldehydes than for hindered ketones.",
          "Dilute acid or alkali decomposes the adduct and regenerates the carbonyl compound.",
          "The reaction is used to separate/purify suitable aldehydes and ketones from mixtures.",
        ],
        remember: [
          "Aldehydes usually form bisulphite adducts more readily than ketones.",
          "Methyl ketones can also form bisulphite addition products.",
        ],
      },
      {
        id: "aka-4-3",
        title: "Grignard Addition: Alcohol Class",
        intro: "The carbon group from RMgX becomes attached to the carbonyl carbon.",
        points: [
          "RMgX adds to a carbonyl compound in dry ether to form a magnesium alkoxide.",
          "Acidic work-up (H₃O⁺) protonates the alkoxide to give an alcohol.",
          "HCHO + RMgX → primary alcohol after hydrolysis.",
          "Other aldehydes RCHO + RMgX → secondary alcohol after hydrolysis.",
          "Ketones R₂CO + RMgX → tertiary alcohol after hydrolysis.",
        ],
        remember: [
          "Formaldehyde is the special case that gives a 1° alcohol.",
          "Grignard reagents are destroyed by water; use dry ether before the acidic work-up.",
        ],
      },
      {
        id: "aka-4-4",
        title: "Alcohol Addition: Hemiacetals & Acetals",
        intro: "Alcohols add to aldehydes and ketones under acid catalysis.",
        points: [
          "Aldehyde + one molecule of alcohol ⇌ hemiacetal.",
          "Hemiacetal + another alcohol, in acid, ⇌ acetal + water.",
          "Ketones react with diols such as ethylene glycol to form cyclic ketals.",
          "Acetals/ketals are hydrolysed back to the carbonyl compound in dilute aqueous acid.",
          "They are used as protecting groups for carbonyls during multistep synthesis.",
        ],
        remember: [
          "Hemiacetal has –OH and –OR on the same carbon; acetal has two –OR groups.",
          "Formation is favoured by removing water; hydrolysis reverses the reaction.",
        ],
      },
      {
        id: "aka-4-5",
        title: "Ammonia Derivatives & 2,4-DNP",
        intro: "Primary nitrogen nucleophiles condense with carbonyls, eliminating water.",
        points: [
          "General reaction: >C=O + H₂N–Z → >C=N–Z + H₂O.",
          "NH₂OH gives oximes; NH₂NH₂ gives hydrazones; phenylhydrazine gives phenylhydrazones.",
          "Semicarbazide gives semicarbazones; the terminal –NH₂ attached to –NH– is the nucleophilic site.",
          "2,4-DNP (Brady's reagent) gives yellow/orange/red precipitates with aldehydes and ketones.",
          "The reaction is carried out in a weakly acidic medium: strong acid protonates the nucleophile and suppresses its attack.",
        ],
        remember: [
          "2,4-DNP confirms a carbonyl group but does not distinguish aldehydes from ketones.",
          "In semicarbazide, the amide-like nitrogen lone pairs are delocalised and less nucleophilic.",
        ],
      },
    ],
  },

  /* ───────────── 5. Reduction, oxidation & qualitative tests ───────────── */
  {
    slug: "reduction-oxidation-and-chemical-tests",
    title: "Reduction, Oxidation & Chemical Tests",
    description: "Alcohol formation, deoxygenation, aldehyde oxidation and key CBSE distinguishing tests.",
    tone: "amber",
    cards: [
      {
        id: "aka-5-1",
        title: "Reduction to Alcohols",
        intro: "Hydrogenation and hydride reagents reduce the carbonyl group to –CHOH/–CH₂OH.",
        points: [
          "Aldehyde RCHO → primary alcohol RCH₂OH.",
          "Ketone R₂CO → secondary alcohol R₂CHOH.",
          "Common reagents: H₂/Ni, H₂/Pd, NaBH₄ and LiAlH₄.",
          "NaBH₄ is milder and commonly reduces aldehydes and ketones.",
          "LiAlH₄ is a stronger reducing agent and must be used under anhydrous conditions.",
        ],
        remember: [
          "Reduction adds hydrogen to the carbonyl carbon and oxygen.",
          "A ketone does not become a tertiary alcohol by ordinary carbonyl reduction; it gives a 2° alcohol.",
        ],
      },
      {
        id: "aka-5-2",
        title: "Clemmensen vs Wolff–Kishner",
        intro: "Both replace the carbonyl oxygen with two hydrogen atoms.",
        points: [
          "Clemmensen: >C=O → >CH₂ using Zn(Hg)/concentrated HCl.",
          "Wolff–Kishner: carbonyl → hydrazone with NH₂NH₂, then KOH/ethylene glycol and heat → >CH₂ + N₂.",
          "Clemmensen uses strongly acidic conditions.",
          "Wolff–Kishner uses strongly basic conditions.",
          "Choose the method according to whether the molecule tolerates acid or base.",
        ],
        remember: [
          "Clemmensen = Zn–Hg / conc. HCl (acidic).",
          "Wolff–Kishner = NH₂NH₂ / KOH / heat (basic).",
        ],
      },
      {
        id: "aka-5-3",
        title: "Oxidation of Aldehydes & Ketones",
        intro: "Aldehydes are readily oxidised; ketones resist mild oxidation.",
        points: [
          "Aldehydes RCHO are readily oxidised to carboxylic acids RCOOH.",
          "Even mild oxidising agents such as Tollens' reagent can oxidise aldehydes.",
          "Ketones resist mild oxidation because cleavage of a carbon–carbon bond is required.",
          "Strong oxidation of ketones causes C–C bond cleavage and often gives a mixture of smaller carboxylic acids.",
          "The carbonyl carbon of an aldehyde is oxidised from the aldehyde level to the carboxylic acid level.",
        ],
        remember: [
          "Aldehyde → carboxylic acid; ketone → resistant to mild oxidants.",
          "Do not use Tollens' or Fehling's as ordinary ketone oxidation tests.",
        ],
      },
      {
        id: "aka-5-4",
        title: "Tollens' & Fehling's Tests",
        intro: "Use the precipitate or mirror to identify the type of aldehyde.",
        points: [
          "Tollens' reagent is ammoniacal AgNO₃ containing [Ag(NH₃)₂]⁺; aldehydes reduce Ag⁺ to metallic silver.",
          "Positive Tollens' test: a silver mirror or grey/black silver deposit.",
          "Tollens' test is positive for aliphatic and aromatic aldehydes; ordinary ketones are negative.",
          "Fehling's solution contains alkaline Cu²⁺ complexed with tartrate; aliphatic aldehydes reduce it to brick-red Cu₂O.",
          "Aromatic aldehydes such as benzaldehyde generally do not give Fehling's test; ketones are negative.",
        ],
        remember: [
          "Benzaldehyde: Tollens positive, Fehling negative.",
          "Ethanal: Tollens positive, Fehling positive.",
        ],
      },
      {
        id: "aka-5-5",
        title: "Iodoform (Haloform) Test",
        intro: "The test detects a methyl carbonyl or a group oxidisable to one.",
        points: [
          "Reagent: I₂/NaOH (or sodium hypoiodite, NaOI).",
          "Methyl ketones containing CH₃CO– give a yellow precipitate of CHI₃ (iodoform).",
          "Ethanal (CH₃CHO) is the only aldehyde that gives the iodoform test.",
          "Ethanol and secondary alcohols containing CH₃CH(OH)– also respond because they are oxidised to suitable carbonyl compounds.",
          "Pentan-2-one is positive; pentan-3-one is negative.",
        ],
        remember: [
          "Yellow CHI₃ precipitate = positive iodoform test.",
          "Acetophenone is positive; benzophenone is negative.",
        ],
      },
      {
        id: "aka-5-6",
        title: "Fast Distinguishing-Test Matrix",
        intro: "Match each observation to the structural feature it proves.",
        points: [
          "2,4-DNP positive → aldehyde or ketone (carbonyl present).",
          "Tollens positive → aldehyde (also formic acid and some reducing compounds).",
          "Fehling positive → usually an aliphatic aldehyde; aromatic aldehydes are negative.",
          "Iodoform positive → CH₃CO– or CH₃CH(OH)–; also CH₃CHO and ethanol.",
          "NaHCO₃ effervescence → carboxylic acid; phenols do not normally liberate CO₂.",
          "Benzaldehyde vs benzoic acid: NaHCO₃ gives CO₂ with benzoic acid, not benzaldehyde.",
        ],
        remember: [
          "Propanal vs propanone: Tollens distinguishes them.",
          "Ethanal vs propanal: iodoform distinguishes them.",
          "Acetaldehyde vs benzaldehyde: Fehling's gives red Cu₂O only with acetaldehyde.",
        ],
      },
    ],
  },

  /* ───────────── 6. Alpha hydrogen, aldol, Cannizzaro & aromatic substitution ───────────── */
  {
    slug: "reactions-of-alpha-hydrogen-aldol-cannizzaro-and-electrophilic-substitution",
    title: "Aldol, Cannizzaro & Ring Effects",
    description: "Alpha hydrogen acidity, aldol reactions, Cannizzaro disproportionation and directing effects.",
    tone: "rose",
    cards: [
      {
        id: "aka-6-1",
        title: "Why is α-Hydrogen Acidic?",
        intro: "Removal of an α-hydrogen forms a resonance-stabilised enolate ion.",
        points: [
          "The α-carbon is directly adjacent to the carbonyl carbon.",
          "The carbonyl group withdraws electron density by its –I effect.",
          "Removal of α-H gives an enolate ion whose negative charge is delocalised between α-carbon and oxygen.",
          "Resonance stabilisation makes α-hydrogens more acidic than ordinary alkane hydrogens.",
          "A carbonyl compound needs at least one α-H to undergo the usual aldol reaction.",
        ],
        remember: [
          "α-H is on the carbon next to C=O, not on the carbonyl carbon.",
          "No α-H means no ordinary self-aldol reaction.",
        ],
      },
      {
        id: "aka-6-2",
        title: "Aldol Condensation",
        intro: "Carbonyl compounds with α-H form β-hydroxy carbonyl compounds in dilute base.",
        points: [
          "Two molecules of an aldehyde or ketone containing α-H react in dilute NaOH/KOH.",
          "Base removes α-H to form an enolate; the enolate attacks another carbonyl molecule.",
          "Protonation gives a β-hydroxy aldehyde (aldol) or β-hydroxy ketone (ketol).",
          "On heating, the β-hydroxy compound loses water to form an α,β-unsaturated carbonyl compound.",
          "2 CH₃CHO → 3-hydroxybutanal →(heat) but-2-enal (crotonaldehyde).",
        ],
        remember: [
          "Aldol = β-hydroxy aldehyde; ketol = β-hydroxy ketone.",
          "Dilute base gives addition product; heating commonly promotes dehydration.",
        ],
      },
      {
        id: "aka-6-3",
        title: "Cross-Aldol Condensation",
        intro: "Two different carbonyl compounds can react with each other.",
        points: [
          "If both carbonyl compounds have α-H, self- and crossed-aldol products may form; a mixture of up to four products is possible.",
          "A selective crossed aldol is easier when one reactant has no α-H and can act only as the electrophile.",
          "Benzaldehyde has no α-H, so it cannot form its own enolate.",
          "Benzaldehyde + ethanal in dilute NaOH gives an aldol product that dehydrates to cinnamaldehyde.",
          "Cinnamaldehyde is 3-phenylprop-2-enal: C₆H₅CH=CHCHO.",
        ],
        remember: [
          "A carbonyl compound without α-H can still act as the electrophile in crossed aldol.",
          "Benzaldehyde + ethanal is a standard crossed-aldol example.",
        ],
      },
      {
        id: "aka-6-4",
        title: "Cannizzaro Reaction",
        intro: "Aldehydes without α-H undergo disproportionation in concentrated alkali.",
        points: [
          "Aldehydes with no α-hydrogen react with concentrated (about 50%) NaOH or KOH.",
          "One aldehyde molecule is oxidised to a carboxylate salt; another is reduced to an alcohol.",
          "2 HCHO + NaOH → CH₃OH + HCOONa (balanced form includes the required alkali/water medium).",
          "2 C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa (in concentrated alkali).",
          "The key mechanistic step is hydride transfer from an alkoxide intermediate to a second aldehyde molecule.",
        ],
        remember: [
          "Cannizzaro: aldehyde + no α-H + concentrated alkali.",
          "Aldol and Cannizzaro conditions are a favourite contrast: α-H present vs absent.",
        ],
      },
      {
        id: "aka-6-5",
        title: "Benzaldehyde: Electrophilic Substitution",
        intro: "The –CHO group deactivates the ring and directs new substituents to meta.",
        points: [
          "The –CHO group withdraws electrons by –I and –M effects.",
          "Benzaldehyde is less reactive than benzene toward electrophilic aromatic substitution.",
          "The –CHO group is deactivating and meta-directing.",
          "Nitration gives mainly 3-nitrobenzaldehyde (m-nitrobenzaldehyde).",
          "The –COOH group in benzoic acid is also deactivating and meta-directing.",
        ],
        remember: [
          "–CHO and –COOH are both meta directors.",
          "Do not confuse the meta-directing carbonyl substituents with activating ortho/para directors such as –OH and –NH₂.",
        ],
      },
    ],
  },

  /* ───────────── 7. Carboxylic acid nomenclature, structure & preparation ───────────── */
  {
    slug: "carboxylic-acids-nomenclature-structure-and-methods-of-preparation",
    title: "Carboxylic Acids: Names & Preparation",
    description: "IUPAC names, structure, oxidation, hydrolysis and Grignard carbonation.",
    tone: "orange",
    cards: [
      {
        id: "aka-7-1",
        title: "Carboxylic Acid Nomenclature",
        intro: "The carboxyl carbon is always included as carbon 1.",
        points: [
          "IUPAC: replace the terminal -e of the parent alkane with -oic acid.",
          "The –COOH carbon is C-1 and is included in the parent chain.",
          "Two carboxyl groups use -dioic acid; three use -tricarboxylic acid where appropriate.",
          "HCOOH = methanoic acid (formic acid); CH₃COOH = ethanoic acid (acetic acid).",
          "HOOC–COOH = ethanedioic acid (oxalic acid); HOOC–CH₂–COOH = propanedioic acid (malonic acid).",
          "C₆H₅COOH is benzoic acid (benzenecarboxylic acid); phthalic acid is benzene-1,2-dicarboxylic acid.",
        ],
        remember: [
          "Common names to know: formic, acetic, propionic, butyric, oxalic, malonic, succinic, glutaric and adipic acids.",
          "For a chain acid, the carboxyl carbon is part of the parent chain.",
        ],
      },
      {
        id: "aka-7-2",
        title: "Structure of the Carboxyl Group",
        intro: "The –COOH group is planar and resonance-stabilised.",
        points: [
          "The carboxyl carbon is sp²-hybridised and approximately trigonal planar.",
          "The –COOH group contains a carbonyl and a hydroxyl group attached to the same carbon.",
          "Resonance involving the hydroxyl oxygen lone pair reduces the electrophilic character of the carbonyl carbon.",
          "Carboxylic acids therefore do not normally undergo the same nucleophilic addition reactions as aldehydes and ketones.",
          "Deprotonation gives a carboxylate ion with negative charge delocalised over two oxygen atoms.",
        ],
        remember: [
          "The two C–O bonds in a carboxylate ion are equivalent in the resonance hybrid.",
          "Resonance makes the carboxyl carbon less electrophilic.",
        ],
      },
      {
        id: "aka-7-3",
        title: "Preparation by Oxidation",
        intro: "Oxidation of primary alcohols, aldehydes and alkylbenzenes gives acids.",
        points: [
          "Primary alcohols and aldehydes oxidise to carboxylic acids using acidified KMnO₄ or K₂Cr₂O₇.",
          "Jones reagent (CrO₃/H₂SO₄) is another strong oxidising system.",
          "Alkylbenzene side chains with at least one benzylic hydrogen are oxidised by hot alkaline KMnO₄ to –COOH.",
          "The entire oxidisable side chain is converted to the carboxyl group, regardless of its original length.",
          "Toluene and ethylbenzene give benzoic acid; tert-butylbenzene lacks a benzylic hydrogen and resists this oxidation.",
        ],
        remember: [
          "A benzylic hydrogen is required for side-chain oxidation to benzoic acid.",
          "Oxidation of a primary alcohol is a chain-preserving route to the corresponding acid.",
        ],
      },
      {
        id: "aka-7-4",
        title: "Preparation by Hydrolysis & Grignard",
        intro: "Hydrolysis of nitriles and carbonation of Grignard reagents are key routes.",
        points: [
          "Nitrile RCN on acidic or alkaline hydrolysis gives carboxylic acid (via an amide intermediate).",
          "Amides RCONH₂ also hydrolyse to carboxylic acids under acidic or basic conditions.",
          "Grignard reagent RMgX reacts with CO₂ (dry ice) in dry ether to form RCOOMgX.",
          "Acidic hydrolysis of the magnesium salt gives RCOOH.",
          "Grignard carbonation adds one carbon atom to the original carbon chain.",
          "Acyl halides and anhydrides give carboxylic acids on hydrolysis; esters give acids/alcohols on acidic hydrolysis.",
        ],
        remember: [
          "RMgX + CO₂ then H₃O⁺ → RCOOH (one-carbon chain extension).",
          "Nitrile hydrolysis is a useful conversion: R–CN → R–COOH.",
        ],
      },
    ],
  },

  /* ───────────── 8. Carboxylic acid physical properties & acidity ───────────── */
  {
    slug: "carboxylic-acids-physical-properties-and-acidity",
    title: "Carboxylic Acids: Properties & Acidity",
    description: "Dimerisation, solubility, acid tests, resonance and substituent effects.",
    tone: "pink",
    cards: [
      {
        id: "aka-8-1",
        title: "Boiling Point & Dimerisation",
        intro: "Carboxylic acids associate through two intermolecular hydrogen bonds.",
        points: [
          "Carboxylic acids have higher boiling points than aldehydes, ketones and alcohols of comparable molar mass.",
          "Two acid molecules associate to form a cyclic dimer containing two hydrogen bonds.",
          "Dimerisation is prominent in the vapour phase and in non-polar solvents.",
          "Strong intermolecular association requires more energy to separate molecules, raising the boiling point.",
          "General comparison: aldehydes/ketones < alcohols < carboxylic acids.",
        ],
        remember: [
          "One cyclic carboxylic acid dimer contains TWO hydrogen bonds.",
          "Do not say acids boil higher only because they are polar; dimerisation is the key explanation.",
        ],
      },
      {
        id: "aka-8-2",
        title: "Solubility & Acidic Behaviour",
        intro: "Small acids hydrogen-bond with water and show characteristic acid reactions.",
        points: [
          "Lower aliphatic carboxylic acids (up to about four carbon atoms) are miscible with water.",
          "Solubility decreases as the hydrophobic alkyl chain becomes longer.",
          "Benzoic acid is sparingly soluble in cold water.",
          "Carboxylic acids turn blue litmus red and react with active metals to liberate H₂.",
          "They react with NaOH to form salts and with NaHCO₃ to release CO₂ with brisk effervescence.",
        ],
        remember: [
          "NaHCO₃ test distinguishes carboxylic acids from ordinary phenols.",
          "CO₂ effervescence with bicarbonate is the characteristic observation.",
        ],
      },
      {
        id: "aka-8-3",
        title: "Why Carboxylic Acids Are Acidic",
        intro: "The conjugate base is stabilised by equivalent resonance structures.",
        points: [
          "RCOOH ⇌ RCOO⁻ + H⁺.",
          "The carboxylate ion has two equivalent resonance contributors.",
          "The negative charge is delocalised over two electronegative oxygen atoms.",
          "Carboxylic acids are stronger acids than phenols and alcohols.",
          "The equivalent oxygen-based resonance contributors make the carboxylate ion especially stable.",
        ],
        remember: [
          "Acidity depends on the stability of the conjugate base.",
          "Carboxylate resonance places the charge on oxygen, unlike important phenoxide contributors that place charge on carbon.",
        ],
      },
      {
        id: "aka-8-4",
        title: "Substituent Effects on Acidity",
        intro: "Electron-withdrawing groups stabilise carboxylate; electron donors destabilise it.",
        points: [
          "Electron-withdrawing groups (–NO₂, –CN, –X, –CF₃) increase acid strength by stabilising RCOO⁻ through –I/–M effects.",
          "Electron-donating groups (alkyl, –OCH₃, –NH₂) generally decrease acid strength.",
          "The inductive effect decreases with distance from –COOH; an α-halogen has a stronger effect than a β-halogen.",
          "More electronegative halogens and more halogen substituents generally increase acidity.",
          "Typical order: CH₃COOH < HCOOH < ClCH₂COOH < FCH₂COOH < CF₃COOH.",
          "Benzoic acid is stronger than acetic acid; electron-withdrawing ring substituents such as –NO₂ increase benzoic acid acidity.",
        ],
        remember: [
          "Closer and stronger electron-withdrawing groups → stronger carboxylic acid.",
          "Formic acid is stronger than acetic acid because CH₃ has a +I effect.",
        ],
      },
    ],
  },

  /* ───────────── 9. Carboxylic acid reactions & uses ───────────── */
  {
    slug: "carboxylic-acids-chemical-reactions-and-uses",
    title: "Carboxylic Acids: Reactions & Uses",
    description: "Salt formation, esterification, acid derivatives, reduction, decarboxylation and HVZ.",
    tone: "emerald",
    cards: [
      {
        id: "aka-9-1",
        title: "Reactions of the O–H Bond",
        intro: "The acidic hydrogen is replaced by a metal or removed by a base.",
        points: [
          "With active metals such as Na: 2RCOOH + 2Na → 2RCOONa + H₂.",
          "With NaOH: RCOOH + NaOH → RCOONa + H₂O.",
          "With NaHCO₃: RCOOH + NaHCO₃ → RCOONa + CO₂ + H₂O.",
          "The bicarbonate reaction is used to distinguish carboxylic acids from phenols.",
        ],
        remember: [
          "Acid + NaHCO₃ gives visible CO₂ effervescence.",
          "One mole of carboxylic acid reacts with one mole of NaHCO₃.",
        ],
      },
      {
        id: "aka-9-2",
        title: "Esterification & Acid Derivatives",
        intro: "The –OH group of a carboxylic acid can be replaced through reactions at the acyl carbon.",
        points: [
          "Fischer esterification: RCOOH + R′OH ⇌ RCOOR′ + H₂O, with concentrated H₂SO₄ or HCl gas.",
          "Esterification is reversible; removing water or using excess alcohol favours ester formation.",
          "PCl₅, PCl₃ or SOCl₂ converts carboxylic acids into acyl chlorides.",
          "SOCl₂ is preferred because SO₂ and HCl escape as gases.",
          "Two acid molecules on heating with P₂O₅ can form an acid anhydride.",
          "Acid + NH₃ gives ammonium carboxylate; heating produces an amide.",
        ],
        remember: [
          "SOCl₂ is the preferred reagent for preparing acyl chlorides.",
          "Fischer esterification is acid-catalysed and reversible.",
        ],
      },
      {
        id: "aka-9-3",
        title: "Reduction & Decarboxylation",
        intro: "These reactions respectively form primary alcohols and one-carbon-shorter alkanes.",
        points: [
          "LiAlH₄ in ether reduces RCOOH to RCH₂OH after work-up.",
          "B₂H₆ also reduces carboxylic acids; NaBH₄ normally does not reduce them.",
          "Sodium carboxylate heated with soda lime (NaOH/CaO) gives an alkane with one fewer carbon.",
          "RCOONa + NaOH → RH + Na₂CO₃ on heating with CaO.",
          "The carboxyl carbon is removed as carbonate during soda-lime decarboxylation.",
        ],
        remember: [
          "Soda-lime decarboxylation is a one-carbon step-down reaction.",
          "LiAlH₄: carboxylic acid → primary alcohol.",
        ],
      },
      {
        id: "aka-9-4",
        title: "Hell–Volhard–Zelinsky (HVZ)",
        intro: "HVZ introduces halogen at the α-carbon of a carboxylic acid.",
        points: [
          "Carboxylic acid with at least one α-H reacts with Cl₂ or Br₂ in the presence of red phosphorus.",
          "Hydrolysis of the acyl halide intermediate gives an α-halo carboxylic acid.",
          "General transformation: RCH₂COOH → RCH(X)COOH, where X = Cl or Br.",
          "Formic acid and benzoic acid do not undergo the usual HVZ reaction because they lack an appropriate α-hydrogen.",
          "The reaction is a useful method for α-halogenation of aliphatic carboxylic acids.",
        ],
        remember: [
          "HVZ requires α-H, X₂ and red phosphorus.",
          "The halogen enters the α-position, not the aromatic ring.",
        ],
      },
      {
        id: "aka-9-5",
        title: "Aromatic Acids & Important Uses",
        intro: "The –COOH group affects aromatic substitution and several acids have industrial uses.",
        points: [
          "The –COOH group is deactivating and meta-directing in electrophilic aromatic substitution.",
          "Nitration of benzoic acid gives mainly m-nitrobenzoic acid; bromination gives m-bromobenzoic acid.",
          "Friedel–Crafts reactions generally fail with benzoic acid because the ring is deactivated and –COOH interacts with AlCl₃.",
          "Methanoic acid is used in rubber, textile and leather industries; ethanoic acid is used as a solvent and in vinegar.",
          "Adipic acid is used to manufacture nylon-6,6; sodium benzoate is a food preservative.",
          "Higher fatty acids are used in soaps and detergents.",
        ],
        remember: [
          "–COOH is a meta director and deactivates the benzene ring.",
          "Adipic acid → nylon-6,6.",
        ],
      },
    ],
  },

  /* ───────────── 10. Integrated exam revision & reaction map ───────────── */
  {
    slug: "integrated-problem-solving-identification-of-unknown-compounds-and-name-reaction-master-map",
    title: "Exam Problem-Solving & Name Reactions",
    description: "Reaction recognition, compound identification, formula clues and high-yield conversions.",
    tone: "violet",
    cards: [
      {
        id: "aka-10-1",
        title: "Name-Reaction Master Map: Aldehydes & Ketones",
        intro: "Recall each named reaction from its key reagent and transformation.",
        points: [
          "Rosenmund: RCOCl → RCHO (H₂ / Pd–BaSO₄).",
          "Stephen: RCN → RCHO (SnCl₂/HCl, then hydrolysis).",
          "Etard: Ar–CH₃ → Ar–CHO (CrO₂Cl₂, then hydrolysis).",
          "Gattermann–Koch: Ar–H → Ar–CHO (CO + HCl / AlCl₃, CuCl).",
          "Friedel–Crafts acylation: Ar–H → Ar–COR (RCOCl / AlCl₃).",
          "Clemmensen: >C=O → >CH₂ (Zn–Hg/HCl); Wolff–Kishner: >C=O → >CH₂ (NH₂NH₂/KOH/heat).",
          "Aldol: carbonyl with α-H → β-hydroxy carbonyl; Cannizzaro: aldehyde without α-H → alcohol + carboxylate.",
        ],
        remember: [
          "Learn named reactions as starting material + reagent + product.",
          "Etard is a selective oxidation; Gattermann–Koch is a formylation.",
        ],
      },
      {
        id: "aka-10-2",
        title: "Name-Reaction Master Map: Carboxylic Acids",
        intro: "The key named reaction and transformations of the acid group.",
        points: [
          "Fischer esterification: RCOOH + R′OH ⇌ RCOOR′ + H₂O.",
          "HVZ: α-H acid → α-halo acid (X₂/red P, then hydrolysis).",
          "Soda-lime decarboxylation: RCOONa → RH (one carbon fewer).",
          "Grignard carbonation: RMgX + CO₂, then H₃O⁺ → RCOOH (one carbon more).",
          "Acid chloride formation: RCOOH → RCOCl (SOCl₂/PCl₅/PCl₃).",
          "Oxidation: 1° alcohol or aldehyde → carboxylic acid.",
        ],
        remember: [
          "Grignard + CO₂ adds one carbon; soda lime removes one carbon.",
          "HVZ modifies the α-carbon; esterification modifies the –OH end of the acid.",
        ],
      },
      {
        id: "aka-10-3",
        title: "Unknown Compound: Test-Based Identification",
        intro: "Combine observations instead of relying on one test alone.",
        points: [
          "2,4-DNP positive + Tollens positive → aldehyde is likely.",
          "2,4-DNP positive + Tollens negative → ketone is likely.",
          "Tollens positive + Fehling negative → aromatic aldehyde such as benzaldehyde is likely.",
          "Iodoform positive → methyl ketone, ethanal, ethanol or a CH₃CH(OH)– alcohol.",
          "NaHCO₃ effervescence → carboxylic acid.",
          "Cannizzaro positive → aldehyde with no α-H (under concentrated alkali).",
        ],
        remember: [
          "Use at least two independent clues when identifying an unknown.",
          "A positive 2,4-DNP result alone cannot distinguish aldehydes from ketones.",
        ],
      },
      {
        id: "aka-10-4",
        title: "High-Yield Conversion Logic",
        intro: "Recognise carbon-chain changes and functional-group interconversions.",
        points: [
          "Alcohol oxidation: 1° alcohol → aldehyde (controlled) → acid (strong oxidation); 2° alcohol → ketone.",
          "Carbonyl + RMgX then H₃O⁺ → alcohol; product class depends on the starting carbonyl.",
          "Nitrile hydrolysis: RCN → RCOOH; Grignard + CO₂ also gives RCOOH but adds one carbon.",
          "Soda-lime decarboxylation: RCOONa → RH; the product has one fewer carbon.",
          "Aldehyde oxidation gives acid; carbonyl reduction gives alcohol; Clemmensen/Wolff–Kishner gives hydrocarbon.",
        ],
        remember: [
          "Always count carbon atoms before and after a conversion.",
          "Identify whether a reagent is an oxidant, reducing agent, nucleophile or hydrolysis condition.",
        ],
      },
      {
        id: "aka-10-5",
        title: "Empirical Formula & Molecular Formula",
        intro: "Use percentage composition and molar mass in organic identification questions.",
        points: [
          "Assume 100 g of compound; convert each element's mass percentage into moles.",
          "Divide all mole values by the smallest to obtain the simplest ratio.",
          "Multiply ratios to whole numbers if necessary; this gives the empirical formula.",
          "Empirical formula mass = sum of atomic masses in the empirical formula.",
          "n = molecular molar mass / empirical formula mass; molecular formula = (empirical formula)ₙ.",
          "Example: C 69.77%, H 11.63%, O 18.60% gives mole ratio approximately 5:10:1, so empirical formula C₅H₁₀O.",
        ],
        remember: [
          "Do not treat percentages as atom ratios; convert percentage masses to moles first.",
          "The molecular formula is always an integer multiple of the empirical formula.",
        ],
      },
    ],
  },
];
    