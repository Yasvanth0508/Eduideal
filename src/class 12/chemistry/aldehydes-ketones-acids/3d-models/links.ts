/** 3D experiments opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; mode?: string; label: string }[]
> = {
  "1.1": [
    {
      slug: "carbonyl-group",
      mode: "family",
      label: "Aldehyde, ketone and acid",
    },
  ],
  "1.2": [
    { slug: "carbonyl-group", mode: "family", label: "How a ketone differs" },
  ],
  "1.4": [
    {
      slug: "carbonyl-group",
      mode: "derivatives",
      label: "Halide, amide, ester, anhydride",
    },
  ],
  "3.1": [
    { slug: "carbonyl-group", mode: "shape", label: "Flat shape and π bond" },
  ],
  "3.2": [
    { slug: "carbonyl-group", mode: "polarity", label: "Why C=O is polar" },
  ],
  "4.1": [
    {
      slug: "alcohol-oxidation",
      mode: "primary",
      label: "1° alcohol to aldehyde",
    },
    {
      slug: "alcohol-oxidation",
      mode: "secondary",
      label: "2° alcohol to ketone",
    },
  ],
  "4.2": [
    {
      slug: "alcohol-oxidation",
      mode: "copper",
      label: "Alcohol vapour over hot copper",
    },
  ],
  "4.3": [
    { slug: "hydrocarbon-routes", mode: "ozonolysis", label: "Ozone cuts C=C" },
  ],
  "4.4": [
    {
      slug: "hydrocarbon-routes",
      mode: "propyne",
      label: "Propyne to propanone",
    },
  ],
  "4.5": [
    {
      slug: "rosenmund-reduction",
      mode: "reduction",
      label: "Rosenmund reduction",
    },
    { slug: "rosenmund-reduction", mode: "poison", label: "Why BaSO₄?" },
  ],
  "4.6": [
    { slug: "nitrile-routes", mode: "stephen", label: "Stephen reaction" },
    { slug: "nitrile-routes", mode: "dibal", label: "DIBAL-H" },
  ],
  "4.7": [
    { slug: "etard-reaction", mode: "etard", label: "Etard reaction" },
    {
      slug: "etard-reaction",
      mode: "chlorination",
      label: "Side-chain chlorination",
    },
  ],
  "4.8": [
    {
      slug: "etard-reaction",
      mode: "gattermann",
      label: "Gattermann–Koch reaction",
    },
  ],
  "4.9": [
    {
      slug: "rosenmund-reduction",
      mode: "cadmium",
      label: "Ketones with R′₂Cd",
    },
    {
      slug: "nitrile-routes",
      mode: "grignard",
      label: "Ketone from a nitrile",
    },
  ],
  "5.2": [
    {
      slug: "carbonyl-boiling",
      mode: "boiling",
      label: "Compare boiling points",
    },
    { slug: "carbonyl-boiling", mode: "dipole", label: "C=O dipoles attract" },
  ],
  "5.3": [
    { slug: "carbonyl-boiling", mode: "water", label: "Mixing with water" },
  ],
  "6.1": [
    {
      slug: "nucleophilic-addition",
      mode: "mechanism",
      label: "Nucleophilic addition",
    },
  ],
  "6.2": [
    {
      slug: "nucleophilic-addition",
      mode: "crowding",
      label: "Aldehyde or ketone?",
    },
    {
      slug: "nucleophilic-addition",
      mode: "order",
      label: "Order of reactivity",
    },
  ],
  "6.3": [
    {
      slug: "carbonyl-additions",
      mode: "hcn",
      label: "HCN gives a cyanohydrin",
    },
  ],
  "6.4": [
    {
      slug: "carbonyl-additions",
      mode: "bisulphite",
      label: "NaHSO₃ addition",
    },
  ],
  "6.5": [
    {
      slug: "grignard-addition",
      mode: "methanal",
      label: "Methanal: 1° alcohol",
    },
    {
      slug: "grignard-addition",
      mode: "ethanal",
      label: "Ethanal: 2° alcohol",
    },
    {
      slug: "grignard-addition",
      mode: "propanone",
      label: "Propanone: 3° alcohol",
    },
  ],
  "6.6": [
    {
      slug: "acetal-formation",
      mode: "acetal",
      label: "Hemiacetal and acetal",
    },
    { slug: "acetal-formation", mode: "cyclic", label: "Ring with glycol" },
  ],
  "6.7": [
    {
      slug: "ammonia-derivatives",
      mode: "mechanism",
      label: "C=O becomes C=N",
    },
    { slug: "ammonia-derivatives", mode: "products", label: "Five products" },
    { slug: "ammonia-derivatives", mode: "dnp", label: "2,4-DNP test" },
  ],
  "6.8": [
    { slug: "carbonyl-additions", mode: "water", label: "Water adds to C=O" },
  ],
  "7.1": [
    {
      slug: "carbonyl-reduction",
      mode: "aldehyde",
      label: "Aldehyde to 1° alcohol",
    },
    {
      slug: "carbonyl-reduction",
      mode: "ketone",
      label: "Ketone to 2° alcohol",
    },
  ],
  "7.2": [
    {
      slug: "deoxygenation",
      mode: "clemmensen",
      label: "Clemmensen reduction",
    },
    { slug: "deoxygenation", mode: "wolff", label: "Wolff–Kishner reduction" },
  ],
  "7.3": [
    {
      slug: "aldehyde-tests",
      mode: "electrons",
      label: "How an aldehyde is oxidised",
    },
  ],
  "7.4": [{ slug: "aldehyde-tests", mode: "tollens", label: "Silver mirror" }],
  "7.5": [{ slug: "aldehyde-tests", mode: "fehling", label: "Fehling's test" }],
  "7.6": [
    { slug: "haloform-reaction", mode: "reaction", label: "Haloform reaction" },
    { slug: "haloform-reaction", mode: "tubes", label: "Iodoform test" },
  ],
  "8.1": [
    {
      slug: "aldol-condensation",
      mode: "enolate",
      label: "α-Hydrogen and enolate",
    },
  ],
  "8.2": [
    { slug: "aldol-condensation", mode: "aldol", label: "Aldol addition" },
    { slug: "aldol-condensation", mode: "heat", label: "Heat: lose water" },
  ],
  "8.3": [
    {
      slug: "aldol-condensation",
      mode: "crossed",
      label: "Making cinnamaldehyde",
    },
  ],
  "8.4": [
    {
      slug: "cannizzaro",
      mode: "benzaldehyde",
      label: "Hydride jump in benzaldehyde",
    },
    { slug: "cannizzaro", mode: "methanal", label: "Cannizzaro with methanal" },
  ],
  "8.5": [
    {
      slug: "meta-substitution",
      mode: "aldehyde",
      label: "Nitration of benzaldehyde",
    },
  ],
  "9.4": [
    { slug: "acid-strength", mode: "resonance", label: "Two equal C–O bonds" },
  ],
  "9.5": [
    { slug: "making-acids", mode: "alkylbenzene", label: "From alkylbenzene" },
    { slug: "making-acids", mode: "nitrile", label: "From a nitrile" },
    { slug: "making-acids", mode: "grignard", label: "From RMgX and CO₂" },
    { slug: "making-acids", mode: "chloride", label: "From an acid chloride" },
    { slug: "making-acids", mode: "ester", label: "From an ester" },
  ],
  "10.1": [{ slug: "carbonyl-boiling", mode: "dimer", label: "Acid dimer" }],
  "10.2": [
    { slug: "acid-strength", mode: "ionise", label: "Losing H⁺ in water" },
    { slug: "acid-strength", mode: "bicarbonate", label: "NaHCO₃ test" },
  ],
  "10.3": [
    { slug: "acid-strength", mode: "strength", label: "Effect of groups" },
  ],
  "10.4": [
    { slug: "acid-derivatives", mode: "anhydride", label: "Acid anhydride" },
    { slug: "ester-formation", mode: "acid", label: "Esterification" },
    { slug: "acid-derivatives", mode: "chloride", label: "Acid chloride" },
    { slug: "acid-derivatives", mode: "amide", label: "Amide" },
  ],
  "10.5": [
    { slug: "carbonyl-reduction", mode: "acid", label: "Acid to alcohol" },
    {
      slug: "acid-reactions",
      mode: "decarboxylation",
      label: "Decarboxylation",
    },
    { slug: "acid-reactions", mode: "hvz", label: "HVZ reaction" },
  ],
  "10.6": [
    {
      slug: "meta-substitution",
      mode: "acid",
      label: "Nitration of benzoic acid",
    },
    {
      slug: "meta-substitution",
      mode: "bromine",
      label: "Bromination of benzoic acid",
    },
  ],
};
