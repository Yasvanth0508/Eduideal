import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "double-salt-or-complex": {
    title: "Double Salt and Coordination Compound",
    modes: {
      double: { name: "Double salt: Mohr’s salt", simple: "In the crystal two salts live together. In water everything falls apart into single ions.", technical: "A double salt dissociates completely into simple ions when it dissolves. Fe²⁺ can be found by its usual test.", reaction: "FeSO₄·(NH₄)₂SO₄·6H₂O → Fe²⁺ + 2NH₄⁺ + 2SO₄²⁻ + 6H₂O" },
      complex: { name: "Complex: potassium hexacyanidoferrate(II)", simple: "The iron keeps its six partners, also in water. So the test does not find free iron.", technical: "The complex ion [Fe(CN)₆]⁴⁻ does not dissociate into Fe²⁺ and CN⁻ ions.", reaction: "K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻" },
    },
  },
  "parts-of-complex": {
    title: "Coordination Compound: Parts, Oxidation Number and Name",
    modes: {
      parts: { name: "Parts of a coordination compound", simple: "A metal ion sits in the middle, ligands hold it, and other ions wait outside.", technical: "Central atom and ligands form the coordination sphere in square brackets. Counter ions outside are ionisable.", reaction: "K₄[Fe(CN)₆]" },
      oxidation: { name: "Oxidation number of the central atom", simple: "Take all partners away and look which charge is left on the metal.", technical: "It is the charge of the central atom if every ligand leaves with its shared electron pair.", reaction: "x + 6(−1) = −4 → x = +2" },
      types: { name: "Homoleptic and heteroleptic complexes", simple: "Homoleptic: all ligands are the same. Heteroleptic: there are different ones.", technical: "The words tell whether the metal is bound to one kind or to more kinds of donor groups.", reaction: "[Fe(CN)₆]⁴⁻ and [Co(NH₃)₄Cl₂]⁺" },
      naming: { name: "IUPAC name of a complex", simple: "Say the ligands first, in alphabetical order, then the metal with its oxidation number.", technical: "Prefixes di, tri, tetra give the number of ligands. Cation first, then anion.", reaction: "[Co(NH₃)₄Cl₂]Cl: tetraamminedichloridocobalt(III) chloride" },
    },
  },
  "coordination-shapes": {
    title: "Coordination Number and Shape of Complexes",
    modes: {
      linear: { name: "Linear complex, CN 2", simple: "Two ligands sit on opposite sides.", technical: "sp hybridisation, bond angle 180°.", reaction: "[Ag(NH₃)₂]⁺" },
      tetrahedral: { name: "Tetrahedral complex, CN 4", simple: "Four ligands sit at the corners of a pyramid with three sides.", technical: "sp³ hybridisation, bond angle 109.5°.", reaction: "[NiCl₄]²⁻" },
      square: { name: "Square planar complex, CN 4", simple: "Four ligands lie flat around the metal like the corners of a square.", technical: "dsp² hybridisation, bond angle 90°.", reaction: "[Ni(CN)₄]²⁻" },
      bipyramidal: { name: "Trigonal bipyramidal complex, CN 5", simple: "Three ligands form a belt, one is on top and one below.", technical: "dsp³ hybridisation, angles 120° and 90°.", reaction: "Fe(CO)₅" },
      octahedral: { name: "Octahedral complex, CN 6", simple: "Six ligands sit up, down, left, right, in front and behind.", technical: "d²sp³ or sp³d² hybridisation, all angles 90°.", reaction: "[Co(NH₃)₆]³⁺" },
    },
  },
  "ligand-denticity": {
    title: "Denticity of Ligands and Chelate Rings",
    modes: {
      mono: { name: "Monodentate ligand: NH₃", simple: "Ammonia has one hand for the metal.", technical: "The ligand binds through a single donor atom.", reaction: "NH₃, H₂O, Cl⁻" },
      bi: { name: "Bidentate ligand: ethane-1,2-diamine (en)", simple: "This ligand has two hands and holds the metal like a claw.", technical: "Two donor atoms of one ligand bind the same metal ion and close a chelate ring.", reaction: "H₂N–CH₂–CH₂–NH₂" },
      hexa: { name: "Hexadentate ligand: EDTA⁴⁻", simple: "EDTA grips the metal with six hands at once.", technical: "Two N atoms and four O atoms bind to the metal ion, so five chelate rings form.", reaction: "M²⁺ + EDTA⁴⁻ → [M(EDTA)]²⁻" },
    },
  },
  "ambidentate-ligands": {
    title: "Ambidentate Ligands and Linkage Isomerism",
    modes: {
      nitrite: { name: "Linkage isomers with NO₂⁻", simple: "The same ligand can hold on with its O or with its N. The colour changes.", technical: "NO₂⁻ has two different donor atoms. –ONO is nitrito-O, –NO₂ is nitrito-N.", reaction: "[Co(NH₃)₅(ONO)]²⁺ ⇌ [Co(NH₃)₅(NO₂)]²⁺" },
      thiocyanate: { name: "Linkage isomers with SCN⁻", simple: "Thiocyanate can hold the metal with sulphur or with nitrogen.", technical: "M–SCN is thiocyanato-S and M–NCS is thiocyanato-N.", reaction: "M–SCN and M–NCS" },
    },
  },
  "werner-experiment": {
    title: "Werner’s Theory: Primary and Secondary Valency",
    modes: {
      silver: { name: "Werner’s experiment with AgNO₃", simple: "Silver ions catch only the chloride that is free. Count the white AgCl: 3, 2 or 1.", technical: "Only chloride ions outside the coordination sphere are precipitated as AgCl.", reaction: "CoCl₃·6NH₃ → 3AgCl, CoCl₃·5NH₃ → 2AgCl" },
      valency: { name: "Primary and secondary valency", simple: "One kind of bond is fixed and gives the shape. The other one only balances the charge.", technical: "Primary valency is the oxidation state and is ionisable. Secondary valency is the coordination number and has fixed directions.", reaction: "[Co(NH₃)₅Cl]Cl₂" },
    },
  },
  "effective-atomic-number": {
    title: "Effective Atomic Number (EAN) Rule",
    modes: {
      iron: { name: "EAN of [Fe(CN)₆]⁴⁻", simple: "Count the electrons of the metal and add two for each ligand. 36 is the number of krypton.", technical: "EAN = Z − electrons lost + electrons donated by the ligands.", reaction: "EAN = 26 − 2 + 12 = 36" },
      nickel: { name: "EAN of Ni(CO)₄", simple: "Nickel keeps all its 28 electrons and gets 8 more.", technical: "Ni has oxidation state 0. Four CO ligands donate four pairs.", reaction: "EAN = 28 − 0 + 8 = 36" },
      copper: { name: "EAN of [Cu(NH₃)₄]²⁺: an exception", simple: "Here the sum is 35, but the complex is stable all the same.", technical: "The EAN rule is helpful, but not every stable complex follows it.", reaction: "EAN = 29 − 2 + 8 = 35" },
    },
  },
  "structural-isomers": {
    title: "Structural Isomerism in Complexes",
    modes: {
      ionisation: { name: "Ionisation isomers", simple: "The ion inside changes places with the ion outside.", technical: "Both have the same formula but give different ions in solution.", reaction: "[Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄" },
      coordination: { name: "Coordination isomers", simple: "Two metals exchange their ligands.", technical: "Ligands are interchanged between the cationic and the anionic complex.", reaction: "[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]" },
      solvate: { name: "Solvate (hydrate) isomers", simple: "Water can hold the metal or just sit in the crystal.", technical: "The isomers differ in whether a solvent molecule is bonded to the metal or free in the lattice.", reaction: "[Cr(H₂O)₆]Cl₃ and [Cr(H₂O)₅Cl]Cl₂·H₂O" },
    },
  },
  "geometrical-isomers": {
    title: "Geometrical Isomerism: cis–trans and fac–mer",
    modes: {
      square: { name: "cis and trans in Ma₂b₂", simple: "Equal ligands sit side by side (cis) or opposite each other (trans).", technical: "In a square planar complex the angle between equal ligands is 90° (cis) or 180° (trans).", reaction: "[Pt(NH₃)₂Cl₂]" },
      mabcd: { name: "Three isomers of Mabcd", simple: "Four different ligands: each of the other three can stand opposite to the first one.", technical: "A square planar Mabcd complex has three geometrical isomers.", reaction: "[Pt(NH₃)(Br)(Cl)(py)]" },
      octahedral: { name: "cis and trans in Ma₄b₂", simple: "The two chlorides are neighbours or opposite. The colour tells which one it is.", technical: "In an octahedral complex cis means 90° and trans means 180° between the two b ligands.", reaction: "[Co(NH₃)₄Cl₂]⁺" },
      facmer: { name: "fac and mer in Ma₃b₃", simple: "Three equal ligands sit on one face, or they form a line around the middle.", technical: "Facial: they occupy the corners of one octahedral face. Meridional: they lie in one plane with the metal.", reaction: "[Co(NH₃)₃(NO₂)₃]" },
    },
  },
  "optical-isomers": {
    title: "Optical Isomerism (Enantiomers) in Complexes",
    modes: {
      tris: { name: "Optical isomers of [Co(en)₃]³⁺", simple: "The complex and its mirror image are like a left and a right hand.", technical: "The two forms cannot be superimposed (chiral). They rotate polarised light in opposite directions.", reaction: "d-[Co(en)₃]³⁺ and l-[Co(en)₃]³⁺" },
      cis: { name: "cis-[Co(en)₂Cl₂]⁺ is chiral", simple: "Turn the mirror image as you like: it never fits.", technical: "The cis form has no plane of symmetry, so it is optically active.", reaction: "cis-[Co(en)₂Cl₂]⁺" },
      trans: { name: "trans-[Co(en)₂Cl₂]⁺ is not chiral", simple: "The mirror image fits exactly on the original.", technical: "The trans form has a plane of symmetry, so it is optically inactive.", reaction: "trans-[Co(en)₂Cl₂]⁺" },
    },
  },
  "valence-bond": {
    title: "Valence Bond Theory of Complexes",
    modes: {
      nicl4: { name: "[NiCl₄]²⁻: sp³, tetrahedral", simple: "Chloride is weak, so the electrons stay as they are. Outer orbitals are used.", technical: "No pairing in 3d⁸. One 4s and three 4p orbitals mix to sp³. Two unpaired electrons make it paramagnetic.", reaction: "Ni²⁺ 3d⁸ → sp³" },
      nicn4: { name: "[Ni(CN)₄]²⁻: dsp², square planar", simple: "Cyanide is strong and pushes the electrons together. One d box gets free.", technical: "Pairing empties one 3d orbital. One 3d, one 4s and two 4p orbitals mix to dsp². It is diamagnetic.", reaction: "Ni²⁺ 3d⁸ → dsp²" },
      conh36: { name: "[Co(NH₃)₆]³⁺: d²sp³, inner orbital", simple: "Ammonia makes the six electrons pair up. Two inner d boxes become free.", technical: "3d⁶ pairs into three orbitals. d²sp³ gives an octahedral, diamagnetic inner orbital complex.", reaction: "Co³⁺ 3d⁶ → d²sp³" },
      cof6: { name: "[CoF₆]³⁻: sp³d², outer orbital", simple: "Fluoride is weak. The electrons stay single, so outer d orbitals are needed.", technical: "4s, 4p and two 4d orbitals mix to sp³d². Four unpaired electrons make it strongly paramagnetic.", reaction: "Co³⁺ 3d⁶ → sp³d²" },
    },
  },
  "crystal-field": {
    title: "Crystal Field Theory: Splitting of d Orbitals",
    modes: {
      orbitals: { name: "Shapes of the five d orbitals", simple: "Two orbitals point along the axes, three point between them.", technical: "dx²−y² and dz² form the e_g set. d_xy, d_yz and d_zx form the t₂g set.", reaction: "5 d orbitals: t₂g + e_g" },
      octahedral: { name: "Splitting in an octahedral field", simple: "Six ligands come along the axes. The two orbitals that point at them go up.", technical: "e_g rises by 0.6 Δₒ and t₂g falls by 0.4 Δₒ.", reaction: "E(e_g) − E(t₂g) = Δₒ" },
      tetrahedral: { name: "Splitting in a tetrahedral field", simple: "Now the ligands come between the axes. So the order is upside down.", technical: "t₂ lies above e. The gap is smaller, because there are only four ligands and none points directly at an orbital.", reaction: "Δₜ = (4/9) Δₒ" },
    },
  },
  "spin-states": {
    title: "High Spin and Low Spin Complexes",
    modes: {
      spin: { name: "Weak field and strong field", simple: "If the step up is small, the electron climbs. If it is high, it prefers to pair.", technical: "Δₒ < P gives high spin, Δₒ > P gives low spin (P is the pairing energy).", reaction: "Δₒ against P" },
      series: { name: "Spectrochemical series", simple: "Ligands in a row from weak to strong.", technical: "Ligands are ordered by the size of the crystal field splitting they cause.", reaction: "I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO" },
    },
  },
  "complex-colour": {
    title: "Colour in Coordination Compounds",
    modes: {
      wheel: { name: "Complementary colours", simple: "The complex eats one colour. You see the opposite colour on the wheel.", technical: "A d–d transition absorbs light of one wavelength. The transmitted light has the complementary colour.", reaction: "E = hν = Δₒ" },
      hydrate: { name: "Why CuSO₄·5H₂O is blue", simple: "With water the crystal is blue. Without water it is white.", technical: "Without ligands there is no crystal field splitting, so no d–d transition is possible.", reaction: "CuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O" },
    },
  },
  "metal-carbonyls": {
    title: "Metal Carbonyls and Synergic Bonding",
    modes: {
      synergic: { name: "Synergic bonding in metal carbonyls", simple: "CO gives electrons to the metal, and the metal gives some back. Each gift makes the other one easier.", technical: "σ donation from C to an empty metal orbital and π back donation from a filled metal d orbital into π* of CO.", reaction: "M ⇄ C≡O" },
      simple: { name: "Mononuclear carbonyls", simple: "One metal atom with four, five or six CO molecules.", technical: "Ni(CO)₄ is tetrahedral, Fe(CO)₅ trigonal bipyramidal and Cr(CO)₆ octahedral.", reaction: "Ni(CO)₄, Fe(CO)₅, Cr(CO)₆" },
      double: { name: "Carbonyls with a metal–metal bond", simple: "Two metal atoms hold each other. In cobalt two CO groups form a bridge.", technical: "Mn₂(CO)₁₀ has a Mn–Mn bond. Co₂(CO)₈ has a Co–Co bond with two bridging CO groups.", reaction: "Mn₂(CO)₁₀, Co₂(CO)₈" },
    },
  },
  "complex-stability": {
    title: "Stability Constants and the Chelate Effect",
    modes: {
      steps: { name: "Stepwise stability constants", simple: "The ligands join one after the other. Every next one finds it a little harder.", technical: "Each step has its own constant K. The product of all steps is the overall constant β.", reaction: "β₄ = K₁ × K₂ × K₃ × K₄" },
      chelate: { name: "Chelate effect", simple: "A single ligand can walk away. A ligand with two hands holds on and comes back.", technical: "Chelate rings make complexes more stable, mainly because more particles are set free (entropy).", reaction: "[Ni(en)₃]²⁺ is more stable than [Ni(NH₃)₆]²⁺" },
    },
  },
  "complexes-in-use": {
    title: "Coordination Compounds in Life and Industry",
    modes: {
      haem: { name: "Haemoglobin and chlorophyll", simple: "Iron in the blood carries oxygen. Magnesium in leaves catches light.", technical: "A porphyrin ring binds Fe²⁺ in haem and Mg²⁺ in chlorophyll. O₂ binds reversibly to iron.", reaction: "Hb + O₂ ⇌ HbO₂" },
      mond: { name: "Mond process: refining of nickel", simple: "Nickel flies away as a gas and comes back pure.", technical: "Ni forms volatile Ni(CO)₄ at 330–350 K. It decomposes at 450–470 K to pure metal.", reaction: "Ni + 4CO ⇌ Ni(CO)₄" },
      gold: { name: "Extraction of gold with cyanide", simple: "Cyanide pulls gold out of the rock. Zinc pushes it out of the solution again.", technical: "Gold dissolves as [Au(CN)₂]⁻ in the presence of O₂ and is displaced by zinc.", reaction: "2[Au(CN)₂]⁻ + Zn → 2Au + [Zn(CN)₄]²⁻" },
      cisplatin: { name: "Cisplatin as a cancer drug", simple: "Platinum grips the DNA of a cancer cell. Then the cell cannot copy itself.", technical: "After losing Cl⁻, cis-[Pt(NH₃)₂Cl₂] binds to two neighbouring guanine bases.", reaction: "cis-[Pt(NH₃)₂Cl₂]" },
    },
  },
} satisfies Record<string, ModelAbout>;
