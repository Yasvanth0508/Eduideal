import React from "react";
import dynamic from "next/dynamic";

export interface Model3DItem {
  slug: string;
  title: string;
  formula?: string;
  category?: string;
  description?: string;
  component: React.ComponentType<{ preview?: boolean }>;
}

const d = (fn: () => Promise<{ default: React.ComponentType<{ preview?: boolean }> }>) =>
  dynamic(fn);

export const aldehydesKetonesAcids3DModels: Model3DItem[] = [
  {
    slug: "carbonyl-group-geometry",
    title: "Carbonyl Group Geometry & Polarity",
    formula: "R₂C=O",
    category: "Structure & Bonding",
    description:
      "Explore the trigonal planar sp² geometry, sideways p-orbital overlap, π-electron cloud, and polarity of the carbonyl bond.",
    component: d(() => import("./carbonyl-group-geometry")),
  },
  {
    slug: "methanal-formaldehyde",
    title: "Methanal (Formaldehyde)",
    formula: "HCHO",
    category: "Aldehydes",
    description:
      "The simplest aldehyde featuring completely planar geometry, strong dipole moment without alkyl +I shielding, and Cannizzaro disproportionation.",
    component: d(() => import("./methanal-formaldehyde")),
  },
  {
    slug: "ethanal-acetaldehyde",
    title: "Ethanal (Acetaldehyde)",
    formula: "CH₃CHO",
    category: "Aldehydes",
    description:
      "Structure of ethanal highlighting acidic α-hydrogens, resonance-stabilized enolate ion formation, and initiation of aldol condensation.",
    component: d(() => import("./ethanal-acetaldehyde")),
  },
  {
    slug: "benzaldehyde",
    title: "Benzaldehyde",
    formula: "C₆H₅CHO",
    category: "Aldehydes",
    description:
      "Aromatic aldehyde demonstrating ring–CHO π-conjugation, decreased nucleophilic addition reactivity, and meta-directing electrophilic substitution.",
    component: d(() => import("./benzaldehyde")),
  },
  {
    slug: "propanone-acetone",
    title: "Propanone (Acetone)",
    formula: "CH₃COCH₃",
    category: "Ketones",
    description:
      "Symmetric aliphatic ketone illustrating steric hindrance from two methyl groups and positive iodoform test with 6 reactive α-hydrogens.",
    component: d(() => import("./propanone-acetone")),
  },
  {
    slug: "acetophenone",
    title: "Acetophenone",
    formula: "C₆H₅COCH₃",
    category: "Ketones",
    description:
      "Aromatic methyl ketone synthesized by Friedel–Crafts acylation, displaying mono-acylation selectivity and diagnostic yellow iodoform precipitation.",
    component: d(() => import("./acetophenone")),
  },
  {
    slug: "aldehyde-ketone-steric-comparison",
    title: "Steric Hindrance: Aldehyde vs Ketone",
    formula: "RCHO vs RCOR′",
    category: "Reactivity & Sterics",
    description:
      "Side-by-side comparison showing why aldehydes are more reactive toward nucleophilic addition than ketones due to steric crowding and +I effects.",
    component: d(() => import("./aldehyde-ketone-steric-comparison")),
  },
  {
    slug: "nucleophilic-addition-transition-state",
    title: "Nucleophilic Addition Trajectory (Bürgi–Dunitz)",
    formula: "Nu⁻ → C=O",
    category: "Reaction Mechanisms",
    description:
      "Dynamic 3D simulation of nucleophilic attack along the ~107° Bürgi–Dunitz angle, converting planar sp² carbonyl to tetrahedral sp³ alkoxide.",
    component: d(() => import("./nucleophilic-addition-transition-state")),
  },
  {
    slug: "cyanohydrin-formation",
    title: "Cyanohydrin Formation",
    formula: "RCHO + HCN → RCH(OH)CN",
    category: "Reaction Mechanisms",
    description:
      "Step-by-step nucleophilic addition of CN⁻ onto an aldehyde carbonyl carbon forming a tetrahedral cyanohydrin product.",
    component: d(() => import("./cyanohydrin-formation")),
  },
  {
    slug: "aldol-product-3-hydroxybutanal",
    title: "Aldol Product: 3-Hydroxybutanal",
    formula: "CH₃CH(OH)CH₂CHO",
    category: "Reaction Mechanisms",
    description:
      "3D structure of the aldol product showing the α-carbon, β-hydroxyl group, and thermal dehydration pathway yielding conjugated but-2-enal.",
    component: d(() => import("./aldol-product-3-hydroxybutanal")),
  },
  {
    slug: "iodoform-chI3",
    title: "Iodoform (CHI₃) Structure",
    formula: "CHI₃",
    category: "Chemical Tests",
    description:
      "Trigonal pyramidal structure of yellow crystalline iodoform, haloform cleavage mechanism for methyl ketones, and size comparison with chloroform.",
    component: d(() => import("./iodoform-chI3")),
  },
  {
    slug: "ethanoic-acid-dimer",
    title: "Ethanoic Acid Cyclic Dimer",
    formula: "(CH₃COOH)₂",
    category: "Carboxylic Acids",
    description:
      "8-membered cyclic dimer joined by dual intermolecular O–H···O hydrogen bonds, illustrating anomalous boiling points and dissociation in water.",
    component: d(() => import("./ethanoic-acid-dimer")),
  },
  {
    slug: "carboxylate-resonance",
    title: "Carboxylate Ion Resonance",
    formula: "RCOO⁻",
    category: "Carboxylic Acids",
    description:
      "Interactive view of the two equivalent resonance contributors and the delocalized resonance hybrid with equal C–O bond lengths.",
    component: d(() => import("./carboxylate-resonance")),
  },
  {
    slug: "acetic-acid-vs-phenol-acidity",
    title: "Carboxylate vs Phenoxide Stability",
    formula: "CH₃COO⁻ vs C₆H₅O⁻",
    category: "Carboxylic Acids",
    description:
      "Direct comparison explaining why carboxylic acids are stronger acids than phenols due to charge delocalization onto two electronegative oxygens.",
    component: d(() => import("./acetic-acid-vs-phenol-acidity")),
  },
  {
    slug: "esterification-transition-state",
    title: "Esterification Tetrahedral Intermediate",
    formula: "RCOOH + R′OH ⇌ RCOOR′ + H₂O",
    category: "Carboxylic Acids",
    description:
      "3D pathway of acid-catalyzed Fischer esterification showing the sp³ tetrahedral intermediate before water elimination.",
    component: d(() => import("./esterification-transition-state")),
  },
];

export const aldehydesKetonesAcids3DModelsMap: Record<string, Model3DItem> =
  Object.fromEntries(
    aldehydesKetonesAcids3DModels.map((item) => [item.slug, item])
  );
