/** 3D experiments opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; mode?: string; label: string }[]
> = {
  "1.1": [
    { slug: "alcohol-classes", mode: "count", label: "One, two or three –OH" },
  ],
  "1.2": [
    {
      slug: "alcohol-classes",
      mode: "degree",
      label: "1°, 2° and 3° alcohols",
    },
    {
      slug: "alcohol-classes",
      mode: "position",
      label: "Allylic, benzylic, vinylic, phenol",
    },
  ],
  "1.3": [{ slug: "bond-shape", mode: "ether", label: "Ethers" }],
  "2.4": [
    { slug: "bond-shape", mode: "alcohol", label: "Alcohol" },
    { slug: "bond-shape", mode: "phenol", label: "Phenol" },
    { slug: "bond-shape", mode: "ether", label: "Ether" },
  ],
  "3.1": [
    { slug: "making-alcohols", mode: "acid", label: "Hydration with acid" },
    {
      slug: "making-alcohols",
      mode: "boron",
      label: "Hydroboration–oxidation",
    },
    { slug: "making-alcohols", mode: "mercury", label: "Oxymercuration" },
  ],
  "3.2": [
    {
      slug: "carbonyl-reduction",
      mode: "aldehyde",
      label: "Reducing an aldehyde",
    },
    { slug: "carbonyl-reduction", mode: "ketone", label: "Reducing a ketone" },
    { slug: "carbonyl-reduction", mode: "acid", label: "Reducing acids" },
    { slug: "carbonyl-reduction", mode: "ester", label: "Reducing esters" },
    { slug: "grignard-alcohols", mode: "ethanal", label: "Grignard addition" },
  ],
  "3.3": [
    { slug: "making-alcohols", mode: "halide", label: "R–X with aqueous KOH" },
  ],
  "4.1": [{ slug: "phenol-routes", mode: "dow", label: "Dow’s process" }],
  "4.2": [
    { slug: "phenol-routes", mode: "sulphonic", label: "From sulphonic acid" },
  ],
  "4.3": [
    {
      slug: "phenol-routes",
      mode: "diazonium",
      label: "From the diazonium salt",
    },
  ],
  "4.4": [{ slug: "cumene-process", mode: "cumene", label: "Cumene process" }],
  "4.5": [{ slug: "phenol-routes", mode: "sodalime", label: "Soda lime" }],
  "4.6": [
    {
      slug: "cumene-process",
      mode: "cumene",
      label: "Benzene to phenol by cumene",
    },
  ],
  "5.1": [
    {
      slug: "hydrogen-bonds",
      mode: "boiling",
      label: "Hydrogen bonds and boiling point",
    },
  ],
  "5.2": [
    { slug: "hydrogen-bonds", mode: "water", label: "Alcohols in water" },
  ],
  "6.1": [
    {
      slug: "esterification",
      mode: "chloride",
      label: "Alcohol as a nucleophile",
    },
  ],
  "6.2": [{ slug: "replace-oh", mode: "hx", label: "C–O bond breaks" }],
  "6.3": [
    { slug: "sodium-and-base", mode: "sodium", label: "Reaction with sodium" },
    { slug: "sodium-and-base", mode: "base", label: "Phenol and NaOH" },
  ],
  "6.4": [
    {
      slug: "acid-strength",
      mode: "alkoxide",
      label: "Alkyl groups and acidity",
    },
    { slug: "acid-strength", mode: "ladder", label: "Compare pKₐ" },
  ],
  "6.5": [
    { slug: "acid-strength", mode: "phenoxide", label: "Phenoxide resonance" },
    { slug: "acid-strength", mode: "ladder", label: "Compare pKₐ" },
  ],
  "6.6": [
    { slug: "esterification", mode: "acid", label: "Ester from an acid" },
    {
      slug: "esterification",
      mode: "chloride",
      label: "Ester from an acid chloride",
    },
  ],
  "6.7": [{ slug: "esterification", mode: "aspirin", label: "Making aspirin" }],
  "7.1": [
    { slug: "lucas-test", mode: "tubes", label: "Lucas test" },
    { slug: "replace-oh", mode: "hx", label: "HCl with ZnCl₂" },
  ],
  "7.2": [{ slug: "replace-oh", mode: "pcl3", label: "PCl₃ swap" }],
  "7.3": [
    { slug: "lucas-test", mode: "mechanism", label: "SN1 with a 3° alcohol" },
    { slug: "replace-oh", mode: "socl2", label: "Thionyl chloride" },
  ],
  "7.4": [
    { slug: "dehydration", mode: "steps", label: "Three steps" },
    { slug: "dehydration", mode: "ease", label: "Temperature needed" },
  ],
  "7.5": [
    { slug: "oxidation", mode: "primary", label: "1° alcohol" },
    { slug: "oxidation", mode: "secondary", label: "2° alcohol" },
    { slug: "oxidation", mode: "tertiary", label: "3° alcohol" },
    { slug: "oxidation", mode: "copper", label: "Hot copper" },
  ],
  "8.1": [
    { slug: "phenol-substitution", mode: "nitration", label: "Nitration" },
    {
      slug: "phenol-substitution",
      mode: "bonds",
      label: "Separating o- and p-",
    },
    { slug: "phenol-substitution", mode: "bromine", label: "Bromine water" },
    { slug: "kolbe-reimer", mode: "kolbe", label: "Kolbe’s reaction" },
    { slug: "kolbe-reimer", mode: "reimer", label: "Reimer–Tiemann" },
  ],
  "8.2": [{ slug: "phenol-reactions", mode: "zinc", label: "Zinc dust" }],
  "8.3": [{ slug: "phenol-reactions", mode: "quinone", label: "Benzoquinone" }],
  "8.4": [{ slug: "phenol-reactions", mode: "ferric", label: "FeCl₃ test" }],
  "9.1": [
    {
      slug: "methanol-fermentation",
      mode: "methanol",
      label: "Methanol from CO",
    },
  ],
  "9.2": [
    { slug: "methanol-fermentation", mode: "ethanol", label: "Fermentation" },
  ],
  "9.3": [
    { slug: "iodoform-test", mode: "reaction", label: "How iodoform forms" },
    { slug: "iodoform-test", mode: "tubes", label: "Four alcohols tested" },
  ],
  "10.1": [
    {
      slug: "ether-making",
      mode: "dehydration",
      label: "Dehydration at 413 K",
    },
    { slug: "ether-making", mode: "williamson", label: "Williamson synthesis" },
    { slug: "ether-making", mode: "wrong", label: "Why a 3° halide fails" },
  ],
  "10.2": [
    {
      slug: "hydrogen-bonds",
      mode: "ether",
      label: "Alcohol and ether compared",
    },
  ],
  "10.3": [
    { slug: "ether-cleavage", mode: "sn2", label: "Cleavage by SN2" },
    { slug: "ether-cleavage", mode: "sn1", label: "Cleavage by SN1" },
    { slug: "ether-cleavage", mode: "anisole", label: "Anisole with HI" },
    { slug: "anisole-substitution", mode: "bromination", label: "Bromination" },
    {
      slug: "anisole-substitution",
      mode: "methylation",
      label: "Friedel–Crafts",
    },
    { slug: "anisole-substitution", mode: "nitration", label: "Nitration" },
  ],
};
