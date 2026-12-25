/** 3D experiments opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; mode?: string; label: string }[]
> = {
  "1.1": [{ slug: "d-block-electron-visualizer", label: "d-Block Elements" }],
  "1.2": [
    {
      slug: "transition-or-not",
      mode: "ions",
      label: "Is it a transition element?",
    },
  ],
  "1.3": [
    { slug: "transition-or-not", mode: "ions", label: "Why zinc is not one" },
  ],
  "1.4": [{ slug: "f-block-electron-visualizer", label: "f-Block Elements" }],
  "1.6": [
    {
      slug: "transition-or-not",
      mode: "borrow",
      label: "Cr and Cu exceptions",
    },
  ],
  "2.2": [
    {
      slug: "metallic-bonding",
      mode: "sea",
      label: "Electron sea and d electrons",
    },
  ],
  "2.3": [
    {
      slug: "metallic-bonding",
      mode: "melting",
      label: "Melting points and Mn dip",
    },
  ],
  "2.4": [
    {
      slug: "metallic-bonding",
      mode: "atomise",
      label: "Pull the atoms apart",
    },
  ],
  "3.1": [
    { slug: "atomic-size", mode: "trend", label: "Size across the 3d series" },
  ],
  "3.2": [
    { slug: "atomic-size", mode: "screening", label: "Pull against push" },
  ],
  "3.3": [
    { slug: "lanthanoid-contraction", mode: "twins", label: "4d and 5d twins" },
    {
      slug: "lanthanoid-contraction",
      mode: "shield",
      label: "Why the atom shrinks",
    },
  ],
  "3.4": [{ slug: "atomic-size", mode: "ion", label: "From atom to ion" }],
  "3.5": [
    { slug: "oxidation-states", mode: "map", label: "Map of oxidation states" },
  ],
  "3.6": [
    {
      slug: "ionic-to-covalent",
      mode: "ionic",
      label: "MnCl₂: electrons given",
    },
    {
      slug: "ionic-to-covalent",
      mode: "covalent",
      label: "MnO₄⁻: electrons shared",
    },
  ],
  "3.7": [
    {
      slug: "oxidation-states",
      mode: "manganese",
      label: "Manganese step by step",
    },
  ],
  "4.1": [
    {
      slug: "ionisation-energy",
      mode: "trend",
      label: "First ionisation enthalpy",
    },
  ],
  "4.2": [
    {
      slug: "ionisation-energy",
      mode: "third",
      label: "Half-filled stability",
    },
  ],
  "4.3": [
    { slug: "ionisation-energy", mode: "second", label: "Cu and Zn compared" },
  ],
  "5.1": [
    {
      slug: "electrode-potential",
      mode: "cycle",
      label: "Energy cycle step by step",
    },
  ],
  "5.2": [
    {
      slug: "electrode-potential",
      mode: "values",
      label: "E° of the 3d metals",
    },
  ],
  "5.3": [
    { slug: "metal-in-acid", mode: "surface", label: "At the metal surface" },
  ],
  "5.4": [
    { slug: "metal-in-acid", mode: "acid", label: "Zinc and copper in acid" },
  ],
  "5.5": [
    { slug: "ion-stability", mode: "chromium", label: "Cr²⁺ and Cr³⁺" },
    { slug: "ion-stability", mode: "manganese", label: "Mn³⁺ and Mn²⁺" },
    { slug: "ion-stability", mode: "iron", label: "Fe²⁺ and Fe³⁺" },
    { slug: "ion-stability", mode: "values", label: "Compare E° values" },
  ],
  "5.6": [
    {
      slug: "oxidation-states",
      mode: "map",
      label: "Highest oxidation states",
    },
  ],
  "5.7": [
    { slug: "ionic-to-covalent", mode: "fluorine", label: "Why fluorine?" },
  ],
  "5.8": [
    { slug: "metal-in-acid", mode: "iodide", label: "Cu²⁺ and iodide" },
    { slug: "metal-in-acid", mode: "cuprous", label: "Cu⁺ in water" },
  ],
  "6.1": [{ slug: "magnetism", mode: "spin", label: "Spin and pairing" }],
  "6.4": [
    { slug: "magnetism", mode: "balance", label: "Weigh a sample in a magnet" },
  ],
  "6.5": [{ slug: "magnetism", mode: "balance", label: "Paramagnetic pull" }],
  "6.6": [{ slug: "magnetism", mode: "ferro", label: "Para or ferromagnetic" }],
  "7.1": [{ slug: "colour-of-ions", mode: "light", label: "Light and colour" }],
  "7.2": [
    {
      slug: "colour-of-ions",
      mode: "splitting",
      label: "Splitting of d orbitals",
    },
  ],
  "7.3": [
    {
      slug: "colour-of-ions",
      mode: "ions",
      label: "Coloured and colourless ions",
    },
  ],
  "7.4": [
    { slug: "complex-formation", mode: "donate", label: "Copper and ammonia" },
    {
      slug: "complex-formation",
      mode: "reasons",
      label: "Why d-block metals?",
    },
  ],
  "7.5": [
    { slug: "catalysis", mode: "vanadium", label: "V₂O₅ changes its state" },
    { slug: "catalysis", mode: "iron", label: "Adsorption on iron" },
  ],
  "8.1": [
    { slug: "catalysis", mode: "iron", label: "Haber process" },
    { slug: "catalysis", mode: "vanadium", label: "Contact process" },
  ],
  "8.2": [
    {
      slug: "interstitials-alloys",
      mode: "holes",
      label: "Small atoms in the holes",
    },
  ],
  "8.3": [
    { slug: "interstitials-alloys", mode: "alloy", label: "Mixing two metals" },
  ],
  "8.4": [
    { slug: "oxide-nature", mode: "basic", label: "Why MnO is basic" },
    { slug: "oxide-nature", mode: "acidic", label: "Why Mn₂O₇ is acidic" },
  ],
  "8.5": [
    { slug: "oxide-nature", mode: "chromium", label: "Chromium oxides" },
    { slug: "oxide-nature", mode: "vanadium", label: "Vanadium oxides" },
  ],
  "9.1": [
    {
      slug: "permanganate-making",
      mode: "fusion",
      label: "MnO₂ to green manganate",
    },
    { slug: "permanganate-making", mode: "anode", label: "Green to purple" },
    { slug: "permanganate-making", mode: "ions", label: "Inside the ions" },
    { slug: "permanganate-oxidiser", mode: "inside", label: "KMnO₄ in acid" },
    { slug: "permanganate-oxidiser", mode: "media", label: "Three media" },
    {
      slug: "permanganate-oxidiser",
      mode: "titration",
      label: "Titration with iron",
    },
  ],
  "9.2": [
    { slug: "dichromate", mode: "making", label: "From ore to crystals" },
    { slug: "dichromate", mode: "acid", label: "Chromate and dichromate" },
    { slug: "dichromate", mode: "oxidises", label: "Oxidising iron(II)" },
  ],
  "9.3": [
    { slug: "chromyl-chloride", mode: "test", label: "Chromyl chloride test" },
    { slug: "chromyl-chloride", mode: "molecule", label: "How CrO₂Cl₂ forms" },
  ],
  "9.4": [
    { slug: "chromyl-chloride", mode: "blue", label: "H₂O₂ and blue CrO₅" },
  ],
  "10.1": [
    { slug: "f-block-electron-visualizer", label: "f-Block Elements" },
    { slug: "lanthanoid-contraction", mode: "series", label: "La³⁺ to Lu³⁺" },
    {
      slug: "f-block-behaviour",
      mode: "states",
      label: "Why +3 is the favourite",
    },
  ],
  "10.2": [
    {
      slug: "f-block-behaviour",
      mode: "decay",
      label: "A nucleus breaks down",
    },
    { slug: "f-block-behaviour", mode: "halflife", label: "Half-life" },
  ],
  "10.3": [
    {
      slug: "f-block-behaviour",
      mode: "compare",
      label: "Compare the two series",
    },
  ],
};
