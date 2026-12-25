import type React from "react";
import dynamic from "next/dynamic";

export interface Model3DItem {
  slug: string;
  title: string;
  formula?: string;
  category?: string;
  description?: string;
  /** Small still picture for the gallery, so browsing loads no 3D code. */
  poster?: string;
  component: React.ComponentType<{ preview?: boolean }>;
}

export const aldehydesKetonesAcids3DModels: Model3DItem[] = [
  {
    slug: "carbonyl-group",
    poster: "/3d-posters/aldehydes-ketones-acids/carbonyl-group.webp",
    title: "The Carbonyl Group",
    category: "Structure",
    formula: "C=O: σ + π",
    description:
      "See the flat sp² carbon, how the π cloud forms, why C=O is polar, and which neighbour makes an aldehyde, ketone or acid.",
    component: dynamic(() => import("./carbonyl-group")),
  },
  {
    slug: "alcohol-oxidation",
    poster: "/3d-posters/aldehydes-ketones-acids/alcohol-oxidation.webp",
    title: "Alcohols to Aldehydes and Ketones",
    category: "Preparation of Aldehydes and Ketones",
    formula: "RCH₂OH → RCHO",
    description:
      "Follow the two hydrogens that leave when a primary or secondary alcohol is oxidised or passed over hot copper.",
    component: dynamic(() => import("./alcohol-oxidation")),
  },
  {
    slug: "hydrocarbon-routes",
    poster: "/3d-posters/aldehydes-ketones-acids/hydrocarbon-routes.webp",
    title: "Carbonyls from Alkenes and Alkynes",
    category: "Preparation of Aldehydes and Ketones",
    formula: "C=C + O₃ → 2 C=O",
    description:
      "Ozone cuts a double bond in two, and water turns propyne into an enol and then propanone.",
    component: dynamic(() => import("./hydrocarbon-routes")),
  },
  {
    slug: "rosenmund-reduction",
    poster: "/3d-posters/aldehydes-ketones-acids/rosenmund-reduction.webp",
    title: "Rosenmund Reduction",
    category: "Preparation of Aldehydes and Ketones",
    formula: "RCOCl + H₂ → RCHO + HCl",
    description:
      "Hydrogen splits on palladium and replaces chlorine. See why BaSO₄ is needed, and how R′₂Cd gives ketones.",
    component: dynamic(() => import("./rosenmund-reduction")),
  },
  {
    slug: "nitrile-routes",
    poster: "/3d-posters/aldehydes-ketones-acids/nitrile-routes.webp",
    title: "Stephen Reaction, DIBAL-H and Nitriles",
    category: "Preparation of Aldehydes and Ketones",
    formula: "RCN → RCHO",
    description:
      "Turn C≡N into C=O with SnCl₂/HCl or a Grignard reagent, and stop an ester at the aldehyde.",
    component: dynamic(() => import("./nitrile-routes")),
  },
  {
    slug: "etard-reaction",
    poster: "/3d-posters/aldehydes-ketones-acids/etard-reaction.webp",
    title: "Etard Reaction and Benzaldehyde",
    category: "Preparation of Aldehydes and Ketones",
    formula: "C₆H₅CH₃ → C₆H₅CHO",
    description:
      "Three ways to benzaldehyde: the chromium complex of Etard, side-chain chlorination and Gattermann–Koch.",
    component: dynamic(() => import("./etard-reaction")),
  },
  {
    slug: "carbonyl-boiling",
    poster: "/3d-posters/aldehydes-ketones-acids/carbonyl-boiling.webp",
    title: "Boiling Points and Hydrogen Bonds",
    category: "Physical Properties",
    formula: "Alkane < aldehyde < alcohol < acid",
    description:
      "Compare six molecules of equal mass, line up C=O dipoles, and join two acids into a dimer.",
    component: dynamic(() => import("./carbonyl-boiling")),
  },
  {
    slug: "nucleophilic-addition",
    poster: "/3d-posters/aldehydes-ketones-acids/nucleophilic-addition.webp",
    title: "Nucleophilic Addition",
    category: "Nucleophilic Addition",
    formula: "Nu⁻ + C=O → Nu–C–O⁻",
    description:
      "Watch the flat carbon turn tetrahedral, and see alkyl groups block the way in ketones.",
    component: dynamic(() => import("./nucleophilic-addition")),
  },
  {
    slug: "carbonyl-additions",
    poster: "/3d-posters/aldehydes-ketones-acids/carbonyl-additions.webp",
    title: "Adding HCN, NaHSO₃ and Water",
    category: "Nucleophilic Addition",
    formula: "R₂C(OH)CN",
    description:
      "Three nucleophiles add to the same carbon and give a cyanohydrin, a bisulphite salt and a hydrate.",
    component: dynamic(() => import("./carbonyl-additions")),
  },
  {
    slug: "grignard-addition",
    poster: "/3d-posters/aldehydes-ketones-acids/grignard-addition.webp",
    title: "Grignard Reagents Add to C=O",
    category: "Nucleophilic Addition",
    formula: "R₂C=O + R′MgX",
    description:
      "Add RMgX to methanal, ethanal and propanone to get primary, secondary and tertiary alcohols.",
    component: dynamic(() => import("./grignard-addition")),
  },
  {
    slug: "acetal-formation",
    poster: "/3d-posters/aldehydes-ketones-acids/acetal-formation.webp",
    title: "Hemiacetals and Acetals",
    category: "Nucleophilic Addition",
    formula: "RCH(OR′)₂",
    description:
      "Two alcohols add one after the other while water leaves, and glycol closes a protecting ring.",
    component: dynamic(() => import("./acetal-formation")),
  },
  {
    slug: "ammonia-derivatives",
    poster: "/3d-posters/aldehydes-ketones-acids/ammonia-derivatives.webp",
    title: "Ammonia Derivatives and 2,4-DNP Test",
    category: "Nucleophilic Addition",
    formula: "R₂C=N–Z",
    description:
      "C=O becomes C=N as water leaves. Compare five products and run the orange 2,4-DNP test.",
    component: dynamic(() => import("./ammonia-derivatives")),
  },
  {
    slug: "carbonyl-reduction",
    poster: "/3d-posters/aldehydes-ketones-acids/carbonyl-reduction.webp",
    title: "Reduction to Alcohols",
    category: "Reduction and Oxidation",
    formula: "RCHO → RCH₂OH",
    description:
      "Hydrogen or hydride adds to C=O in aldehydes, ketones, acids and esters.",
    component: dynamic(() => import("./carbonyl-reduction")),
  },
  {
    slug: "deoxygenation",
    poster: "/3d-posters/aldehydes-ketones-acids/deoxygenation.webp",
    title: "Clemmensen and Wolff–Kishner",
    category: "Reduction and Oxidation",
    formula: "C=O → CH₂",
    description:
      "Two ways to remove oxygen completely: zinc amalgam in acid, or hydrazine and hot KOH.",
    component: dynamic(() => import("./deoxygenation")),
  },
  {
    slug: "aldehyde-tests",
    poster: "/3d-posters/aldehydes-ketones-acids/aldehyde-tests.webp",
    title: "Tollens' and Fehling's Tests",
    category: "Reduction and Oxidation",
    formula: "Ag⁺ → Ag, Cu²⁺ → Cu₂O",
    description:
      "Silver coats one tube and red Cu₂O settles in another. See the electrons behind both tests.",
    component: dynamic(() => import("./aldehyde-tests")),
  },
  {
    slug: "haloform-reaction",
    poster: "/3d-posters/aldehydes-ketones-acids/haloform-reaction.webp",
    title: "Haloform Reaction",
    category: "Reduction and Oxidation",
    formula: "RCOCH₃ → CHI₃",
    description:
      "The CH₃ next to C=O collects three iodines and falls out as yellow iodoform.",
    component: dynamic(() => import("./haloform-reaction")),
  },
  {
    slug: "aldol-condensation",
    poster: "/3d-posters/aldehydes-ketones-acids/aldol-condensation.webp",
    title: "Aldol Reaction and Condensation",
    category: "α-Hydrogen and Ring Reactions",
    formula: "2CH₃CHO → aldol → but-2-enal",
    description:
      "Remove an α-hydrogen, join two molecules, heat out water, and make cinnamaldehyde.",
    component: dynamic(() => import("./aldol-condensation")),
  },
  {
    slug: "cannizzaro",
    poster: "/3d-posters/aldehydes-ketones-acids/cannizzaro.webp",
    title: "Cannizzaro Reaction",
    category: "α-Hydrogen and Ring Reactions",
    formula: "2RCHO → RCOO⁻ + RCH₂OH",
    description:
      "A hydride jumps from one aldehyde to another, so one is oxidised and the other reduced.",
    component: dynamic(() => import("./cannizzaro")),
  },
  {
    slug: "meta-substitution",
    poster: "/3d-posters/aldehydes-ketones-acids/meta-substitution.webp",
    title: "Meta Substitution on the Ring",
    category: "α-Hydrogen and Ring Reactions",
    formula: "m-NO₂C₆H₄CHO",
    description:
      "See why –CHO and –COOH send the newcomer to the meta position.",
    component: dynamic(() => import("./meta-substitution")),
  },
  {
    slug: "making-acids",
    poster: "/3d-posters/aldehydes-ketones-acids/making-acids.webp",
    title: "Preparing Carboxylic Acids",
    category: "Carboxylic Acids",
    formula: "RCN · RMgX + CO₂ · RCOOR′",
    description:
      "Five routes to –COOH, from alkylbenzene, nitrile, Grignard reagent, ester and acid chloride.",
    component: dynamic(() => import("./making-acids")),
  },
  {
    slug: "acid-strength",
    poster: "/3d-posters/aldehydes-ketones-acids/acid-strength.webp",
    title: "Acidity of Carboxylic Acids",
    category: "Carboxylic Acids",
    formula: "RCOOH ⇌ RCOO⁻ + H⁺",
    description:
      "Watch the charge spread over two oxygens, compare pKₐ values and run the NaHCO₃ test.",
    component: dynamic(() => import("./acid-strength")),
  },
  {
    slug: "ester-formation",
    poster: "/3d-posters/aldehydes-ketones-acids/ester-formation.webp",
    title: "Esterification",
    category: "Carboxylic Acids",
    formula: "RCOOH + R′OH ⇌ RCOOR′ + H₂O",
    description: "Track the alcohol oxygen as an ester forms and water leaves.",
    component: dynamic(() => import("./ester-formation")),
  },
  {
    slug: "acid-derivatives",
    poster: "/3d-posters/aldehydes-ketones-acids/acid-derivatives.webp",
    title: "Anhydride, Acid Chloride and Amide",
    category: "Carboxylic Acids",
    formula: "RCOOH → RCOCl",
    description: "Replace –OH three ways and see what leaves each time.",
    component: dynamic(() => import("./acid-derivatives")),
  },
  {
    slug: "acid-reactions",
    poster: "/3d-posters/aldehydes-ketones-acids/acid-reactions.webp",
    title: "Decarboxylation and HVZ Reaction",
    category: "Carboxylic Acids",
    formula: "RCOONa → RH",
    description:
      "Lose a carbon as carbonate, or swap an α-hydrogen for a halogen.",
    component: dynamic(() => import("./acid-reactions")),
  },
];

export const aldehydesKetonesAcids3DModelsMap: Record<string, Model3DItem> =
  Object.fromEntries(
    aldehydesKetonesAcids3DModels.map((item) => [item.slug, item]),
  );

export default aldehydesKetonesAcids3DModels;
