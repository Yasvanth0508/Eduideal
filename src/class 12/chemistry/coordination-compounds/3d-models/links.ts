/** 3D experiments opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; mode?: string; label: string }[]
> = {
  "1.1": [
    { slug: "complex-stability", mode: "steps", label: "Ammonia joins copper" },
  ],
  "1.2": [
    { slug: "double-salt-or-complex", mode: "double", label: "Double salt" },
  ],
  "1.3": [
    {
      slug: "double-salt-or-complex",
      mode: "complex",
      label: "Coordination salt",
    },
  ],
  "1.4": [
    {
      slug: "double-salt-or-complex",
      mode: "double",
      label: "Mohr's salt in water",
    },
    {
      slug: "double-salt-or-complex",
      mode: "complex",
      label: "A complex in water",
    },
  ],
  "2.1": [{ slug: "parts-of-complex", mode: "parts", label: "Name the parts" }],
  "2.2": [
    {
      slug: "ligand-denticity",
      mode: "mono",
      label: "A ligand gives its lone pair",
    },
  ],
  "2.3": [
    { slug: "coordination-shapes", mode: "tetrahedral", label: "Tetrahedral" },
    { slug: "coordination-shapes", mode: "square", label: "Square planar" },
    { slug: "coordination-shapes", mode: "octahedral", label: "Octahedral" },
  ],
  "2.4": [
    { slug: "parts-of-complex", mode: "parts", label: "Coordination sphere" },
  ],
  "2.5": [
    {
      slug: "werner-experiment",
      mode: "silver",
      label: "Counter ions and AgNO₃",
    },
  ],
  "2.6": [
    {
      slug: "ligand-denticity",
      mode: "hexa",
      label: "EDTA: coordination number 6",
    },
  ],
  "2.7": [
    {
      slug: "parts-of-complex",
      mode: "oxidation",
      label: "Charge left on the metal",
    },
  ],
  "2.8": [
    { slug: "parts-of-complex", mode: "types", label: "Same or mixed ligands" },
  ],
  "3.2": [
    { slug: "ligand-denticity", mode: "bi", label: "Chelate ring" },
    { slug: "complex-stability", mode: "chelate", label: "Chelate effect" },
  ],
  "3.3": [
    { slug: "ligand-denticity", mode: "mono", label: "Monodentate" },
    { slug: "ligand-denticity", mode: "bi", label: "Bidentate" },
    { slug: "ligand-denticity", mode: "hexa", label: "Hexadentate" },
    { slug: "ambidentate-ligands", mode: "nitrite", label: "Ambidentate NO₂⁻" },
    {
      slug: "ambidentate-ligands",
      mode: "thiocyanate",
      label: "Ambidentate SCN⁻",
    },
  ],
  "3.4": [
    { slug: "ligand-denticity", mode: "bi", label: "How en holds a metal" },
    { slug: "ligand-denticity", mode: "hexa", label: "How EDTA wraps a metal" },
  ],
  "4.1": [
    { slug: "werner-experiment", mode: "silver", label: "Count the AgCl" },
  ],
  "4.2": [
    {
      slug: "werner-experiment",
      mode: "valency",
      label: "Two kinds of valency",
    },
  ],
  "5.1": [
    {
      slug: "effective-atomic-number",
      mode: "iron",
      label: "Count electrons in [Fe(CN)₆]⁴⁻",
    },
  ],
  "5.2": [
    { slug: "effective-atomic-number", mode: "nickel", label: "Ni(CO)₄" },
    { slug: "effective-atomic-number", mode: "copper", label: "[Cu(NH₃)₄]²⁺" },
  ],
  "5.3": [
    {
      slug: "coordination-shapes",
      mode: "linear",
      label: "Coordination number 2",
    },
    {
      slug: "coordination-shapes",
      mode: "octahedral",
      label: "Coordination number 6",
    },
  ],
  "6.1": [
    { slug: "parts-of-complex", mode: "naming", label: "Name it step by step" },
  ],
  "7.2": [
    {
      slug: "structural-isomers",
      mode: "ionisation",
      label: "Ionisation isomers",
    },
    { slug: "ambidentate-ligands", mode: "nitrite", label: "Linkage isomers" },
    {
      slug: "structural-isomers",
      mode: "coordination",
      label: "Coordination isomers",
    },
    { slug: "structural-isomers", mode: "solvate", label: "Solvate isomers" },
  ],
  "7.3": [
    {
      slug: "geometrical-isomers",
      mode: "square",
      label: "Cis and trans, square planar",
    },
    { slug: "geometrical-isomers", mode: "mabcd", label: "Mabcd type" },
    {
      slug: "geometrical-isomers",
      mode: "octahedral",
      label: "Cis and trans, octahedral",
    },
    { slug: "geometrical-isomers", mode: "facmer", label: "Fac and mer" },
    {
      slug: "optical-isomers",
      mode: "tris",
      label: "Optical isomers of [Co(en)₃]³⁺",
    },
    { slug: "optical-isomers", mode: "cis", label: "Cis form is active" },
    { slug: "optical-isomers", mode: "trans", label: "Trans form is not" },
  ],
  "8.3": [
    { slug: "valence-bond", mode: "nicl4", label: "sp³ hybridisation" },
    { slug: "valence-bond", mode: "nicn4", label: "dsp² hybridisation" },
  ],
  "8.5": [
    { slug: "valence-bond", mode: "conh36", label: "[Co(NH₃)₆]³⁺" },
    { slug: "valence-bond", mode: "cof6", label: "[CoF₆]³⁻" },
  ],
  "8.6": [
    { slug: "coordination-shapes", mode: "linear", label: "Linear" },
    {
      slug: "coordination-shapes",
      mode: "bipyramidal",
      label: "Trigonal bipyramidal",
    },
    { slug: "coordination-shapes", mode: "octahedral", label: "Octahedral" },
  ],
  "9.1": [
    { slug: "crystal-field", mode: "orbitals", label: "The five d orbitals" },
  ],
  "9.2": [
    {
      slug: "crystal-field",
      mode: "octahedral",
      label: "Octahedral splitting",
    },
  ],
  "9.3": [
    { slug: "spin-states", mode: "series", label: "Spectrochemical series" },
  ],
  "9.5": [{ slug: "spin-states", mode: "spin", label: "Weak or strong field" }],
  "9.6": [
    {
      slug: "crystal-field",
      mode: "tetrahedral",
      label: "Tetrahedral splitting",
    },
  ],
  "9.7": [
    { slug: "complex-colour", mode: "wheel", label: "Colour wheel" },
    {
      slug: "complex-colour",
      mode: "hydrate",
      label: "Blue vitriol loses its colour",
    },
  ],
  "10.1": [
    {
      slug: "metal-carbonyls",
      mode: "simple",
      label: "Ni, Fe and Cr carbonyls",
    },
    { slug: "metal-carbonyls", mode: "double", label: "Mn₂ and Co₂ carbonyls" },
  ],
  "10.2": [
    { slug: "metal-carbonyls", mode: "synergic", label: "Synergic bonding" },
  ],
  "10.3": [
    { slug: "complex-stability", mode: "steps", label: "Stepwise formation" },
    { slug: "complex-stability", mode: "chelate", label: "Chelate effect" },
  ],
  "10.4": [
    {
      slug: "complexes-in-use",
      mode: "haem",
      label: "Haemoglobin and chlorophyll",
    },
    { slug: "complexes-in-use", mode: "mond", label: "Mond process" },
    { slug: "complexes-in-use", mode: "gold", label: "Extracting gold" },
    { slug: "complexes-in-use", mode: "cisplatin", label: "Cisplatin and DNA" },
  ],
};
