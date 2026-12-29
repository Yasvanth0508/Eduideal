/** 3D experiments opened from each lesson section. */
export const modelLinks: Record<
  string,
  { slug: string; mode?: string; label: string }[]
> = {
  "1.1": [
    { slug: "halide-classes", mode: "carbon", label: "Alkyl and aryl halides" },
  ],
  "1.2": [
    {
      slug: "halide-classes",
      mode: "dihalide",
      label: "Gem and vic dihalides",
    },
  ],
  "1.3": [
    { slug: "halide-classes", mode: "carbon", label: "Five kinds of halide" },
  ],
  "2.1": [
    { slug: "bond-polarity", mode: "dipole", label: "Adding bond dipoles" },
  ],
  "2.2": [{ slug: "bond-polarity", mode: "length", label: "C–X bond lengths" }],
  "2.3": [
    { slug: "bond-polarity", mode: "ring", label: "sp³ and sp² C–Cl bonds" },
  ],
  "3.1": [{ slug: "alcohol-to-halide", mode: "hx", label: "HCl with ZnCl₂" }],
  "3.2": [{ slug: "alcohol-to-halide", mode: "pcl3", label: "PCl₃ swap" }],
  "3.3": [
    { slug: "alcohol-to-halide", mode: "socl2", label: "Thionyl chloride" },
  ],
  "3.4": [
    {
      slug: "radical-chlorination",
      mode: "chain",
      label: "Free radical chain",
    },
  ],
  "3.5": [
    {
      slug: "alkene-addition",
      mode: "markovnikov",
      label: "Markovnikov addition",
    },
    { slug: "alkene-addition", mode: "peroxide", label: "Peroxide effect" },
  ],
  "3.6": [{ slug: "alkene-addition", mode: "bromine", label: "Bromine test" }],
  "3.7": [
    {
      slug: "halogen-exchange",
      mode: "finkelstein",
      label: "Finkelstein reaction",
    },
    { slug: "halogen-exchange", mode: "swarts", label: "Swarts reaction" },
  ],
  "3.8": [
    {
      slug: "halogen-exchange",
      mode: "hunsdiecker",
      label: "Hunsdiecker reaction",
    },
  ],
  "4.1": [
    {
      slug: "haloarene-making",
      mode: "benzene",
      label: "Bromination of benzene",
    },
  ],
  "4.2": [
    { slug: "haloarene-making", mode: "toluene", label: "Ring bromination" },
    {
      slug: "haloarene-making",
      mode: "light",
      label: "Side-chain bromination",
    },
  ],
  "4.3": [
    {
      slug: "haloarene-making",
      mode: "sandmeyer",
      label: "Sandmeyer reaction",
    },
  ],
  "5.3": [
    {
      slug: "halide-properties",
      mode: "halogen",
      label: "Halogen size and boiling point",
    },
    {
      slug: "halide-properties",
      mode: "branching",
      label: "Branching and boiling point",
    },
  ],
  "5.4": [
    { slug: "halide-properties", mode: "packing", label: "Crystal packing" },
  ],
  "5.5": [
    { slug: "halide-properties", mode: "density", label: "Float or sink" },
  ],
  "5.6": [
    { slug: "halide-properties", mode: "density", label: "Layers with water" },
  ],
  "6.1": [
    {
      slug: "sn2-mechanism",
      mode: "attack",
      label: "Nucleophile and leaving group",
    },
  ],
  "6.2": [
    { slug: "ambident-nucleophiles", mode: "kcn", label: "KCN and AgCN" },
    { slug: "ambident-nucleophiles", mode: "kno2", label: "KNO₂ and AgNO₂" },
  ],
  "6.3": [
    { slug: "sn2-mechanism", mode: "attack", label: "Backside attack" },
    {
      slug: "sn2-mechanism",
      mode: "crowding",
      label: "Crowding around carbon",
    },
  ],
  "6.4": [{ slug: "sn1-mechanism", mode: "steps", label: "SN1 in two steps" }],
  "6.5": [
    { slug: "sn1-mechanism", mode: "energy", label: "SN1 and SN2 energy" },
  ],
  "6.6": [{ slug: "chirality", mode: "light", label: "Polarimeter" }],
  "6.7": [
    { slug: "chirality", mode: "chiral", label: "Chiral molecule" },
    { slug: "chirality", mode: "achiral", label: "Achiral molecule" },
  ],
  "6.8": [
    { slug: "sn1-mechanism", mode: "faces", label: "Racemisation" },
    { slug: "sn2-mechanism", mode: "attack", label: "Inversion" },
  ],
  "7.1": [{ slug: "elimination", mode: "e2", label: "β-Elimination" }],
  "7.2": [
    { slug: "elimination", mode: "e2", label: "E2 in one step" },
    { slug: "elimination", mode: "small", label: "Small base" },
    { slug: "elimination", mode: "bulky", label: "Bulky base" },
  ],
  "7.3": [{ slug: "elimination", mode: "e1", label: "E1 in two steps" }],
  "8.1": [
    { slug: "grignard-reagent", mode: "make", label: "Making RMgX" },
    { slug: "grignard-reagent", mode: "water", label: "Reaction with water" },
  ],
  "8.2": [{ slug: "wurtz-coupling", mode: "wurtz", label: "Wurtz reaction" }],
  "9.1": [
    {
      slug: "aryl-nucleophile",
      mode: "resonance",
      label: "Lone pair shared with the ring",
    },
  ],
  "9.2": [
    {
      slug: "aryl-nucleophile",
      mode: "nitro",
      label: "Help from a nitro group",
    },
    { slug: "aryl-nucleophile", mode: "meta", label: "Nitro group at meta" },
    {
      slug: "aryl-nucleophile",
      mode: "conditions",
      label: "Temperature needed",
    },
  ],
  "9.3": [
    {
      slug: "chlorobenzene-substitution",
      mode: "chlorination",
      label: "Halogenation",
    },
    {
      slug: "chlorobenzene-substitution",
      mode: "nitration",
      label: "Nitration",
    },
    {
      slug: "chlorobenzene-substitution",
      mode: "sulphonation",
      label: "Sulphonation",
    },
    {
      slug: "chlorobenzene-substitution",
      mode: "alkylation",
      label: "Friedel–Crafts",
    },
  ],
  "9.4": [
    { slug: "wurtz-coupling", mode: "fittig", label: "Fittig reaction" },
    { slug: "wurtz-coupling", mode: "mixed", label: "Wurtz–Fittig reaction" },
    { slug: "wurtz-coupling", mode: "ullmann", label: "Ullmann reaction" },
  ],
  "10.1": [
    {
      slug: "polyhalogen-compounds",
      mode: "family",
      label: "The polyhalogen family",
    },
  ],
  "10.2": [
    {
      slug: "polyhalogen-compounds",
      mode: "phosgene",
      label: "Chloroform to phosgene",
    },
  ],
  "10.3": [
    {
      slug: "polyhalogen-compounds",
      mode: "family",
      label: "The polyhalogen family",
    },
  ],
  "10.4": [
    {
      slug: "polyhalogen-compounds",
      mode: "family",
      label: "The polyhalogen family",
    },
  ],
  "10.5": [
    { slug: "ozone-depletion", mode: "chain", label: "Ozone chain reaction" },
  ],
};
