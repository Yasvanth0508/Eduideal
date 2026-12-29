import { ABOUT } from "./about";
import dynamic from "next/dynamic";
import type { Model3DItem } from "../../aldehydes-ketones-acids/3d-models";

export const halo3DModels: Model3DItem[] = [
  {
    slug: "halide-classes",
    poster: "/3d-posters/haloalkanes-haloarenes/halide-classes.webp",
    title: ABOUT["halide-classes"].title,
    category: "1.1–1.3 · Classification",
    formula: "sp³ or sp² carbon",
    description:
      "See alkyl, allylic, benzylic, vinylic and aryl halides change into one another, then compare gem and vic.",
    component: dynamic(() => import("./halide-classes")),
  },
  {
    slug: "bond-polarity",
    poster: "/3d-posters/haloalkanes-haloarenes/bond-polarity.webp",
    title: ABOUT["bond-polarity"].title,
    category: "2.1–2.3 · Polarity and length",
    formula: "μ = q × d",
    description:
      "Add bond dipoles in 3D and find out why CCl₄ is nonpolar. Compare bond lengths.",
    component: dynamic(() => import("./bond-polarity")),
  },
  {
    slug: "alcohol-to-halide",
    poster: "/3d-posters/haloalkanes-haloarenes/alcohol-to-halide.webp",
    title: ABOUT["alcohol-to-halide"].title,
    category: "3.1–3.3 · Preparation",
    formula: "R–OH → R–X",
    description: "Follow the atoms with HCl and ZnCl₂, PCl₃ and SOCl₂.",
    component: dynamic(() => import("./alcohol-to-halide")),
  },
  {
    slug: "radical-chlorination",
    poster: "/3d-posters/haloalkanes-haloarenes/radical-chlorination.webp",
    title: ABOUT["radical-chlorination"].title,
    category: "3.4 · Preparation",
    formula: "Initiation, propagation, termination",
    description: "Light splits chlorine and a chain reaction begins.",
    component: dynamic(() => import("./radical-chlorination")),
  },
  {
    slug: "alkene-addition",
    poster: "/3d-posters/haloalkanes-haloarenes/alkene-addition.webp",
    title: ABOUT["alkene-addition"].title,
    category: "3.5–3.6 · Preparation",
    formula: "Markovnikov and peroxide",
    description:
      "See why the halogen changes sides with peroxide, and watch bromine lose its colour.",
    component: dynamic(() => import("./alkene-addition")),
  },
  {
    slug: "halogen-exchange",
    poster: "/3d-posters/haloalkanes-haloarenes/halogen-exchange.webp",
    title: ABOUT["halogen-exchange"].title,
    category: "3.7–3.8 · Preparation",
    formula: "Finkelstein, Swarts, Hunsdiecker",
    description: "Swap halogens by SN2 and shorten a carbon chain.",
    component: dynamic(() => import("./halogen-exchange")),
  },
  {
    slug: "haloarene-making",
    poster: "/3d-posters/haloalkanes-haloarenes/haloarene-making.webp",
    title: ABOUT["haloarene-making"].title,
    category: "4.1–4.3 · Preparation",
    formula: "C₆H₆ → C₆H₅Br",
    description:
      "Put a halogen on the ring, on the side chain, or in place of nitrogen.",
    component: dynamic(() => import("./haloarene-making")),
  },
  {
    slug: "halide-properties",
    poster: "/3d-posters/haloalkanes-haloarenes/halide-properties.webp",
    title: ABOUT["halide-properties"].title,
    category: "5.3–5.6 · Properties",
    formula: "RI > RBr > RCl > RF",
    description:
      "Compare boiling points, branching, crystal packing and density.",
    component: dynamic(() => import("./halide-properties")),
  },
  {
    slug: "sn2-mechanism",
    poster: "/3d-posters/haloalkanes-haloarenes/sn2-mechanism.webp",
    title: ABOUT["sn2-mechanism"].title,
    category: "6.1, 6.3 & 6.5 · Mechanism",
    formula: "Rate = k[RX][Nu⁻]",
    description: "Watch the molecule turn inside out like an umbrella.",
    component: dynamic(() => import("./sn2-mechanism")),
  },
  {
    slug: "sn1-mechanism",
    poster: "/3d-posters/haloalkanes-haloarenes/sn1-mechanism.webp",
    title: ABOUT["sn1-mechanism"].title,
    category: "6.4, 6.5 & 6.8 · Mechanism",
    formula: "Rate = k[RX]",
    description: "See the flat carbocation and the attack from both faces.",
    component: dynamic(() => import("./sn1-mechanism")),
  },
  {
    slug: "ambident-nucleophiles",
    poster: "/3d-posters/haloalkanes-haloarenes/ambident-nucleophiles.webp",
    title: ABOUT["ambident-nucleophiles"].title,
    category: "6.2 · Mechanism",
    formula: "KCN or AgCN, KNO₂ or AgNO₂",
    description: "Find out which atom attacks and why the product changes.",
    component: dynamic(() => import("./ambident-nucleophiles")),
  },
  {
    slug: "chirality",
    poster: "/3d-posters/haloalkanes-haloarenes/chirality.webp",
    title: ABOUT["chirality"].title,
    category: "6.6–6.8 · Stereochemistry",
    formula: "Four different groups",
    description:
      "Try to match a molecule with its mirror image, then use a polarimeter.",
    component: dynamic(() => import("./chirality")),
  },
  {
    slug: "elimination",
    poster: "/3d-posters/haloalkanes-haloarenes/elimination.webp",
    title: ABOUT["elimination"].title,
    category: "7.1–7.3 · Mechanism",
    formula: "E2 and E1",
    description:
      "Follow the β-hydrogen, and compare a small base with a bulky one.",
    component: dynamic(() => import("./elimination")),
  },
  {
    slug: "grignard-reagent",
    poster: "/3d-posters/haloalkanes-haloarenes/grignard-reagent.webp",
    title: ABOUT["grignard-reagent"].title,
    category: "8.1 · Metals",
    formula: "R–Mg–X",
    description:
      "Slip magnesium into a C–Br bond and see why water must be kept out.",
    component: dynamic(() => import("./grignard-reagent")),
  },
  {
    slug: "wurtz-coupling",
    poster: "/3d-posters/haloalkanes-haloarenes/wurtz-coupling.webp",
    title: ABOUT["wurtz-coupling"].title,
    category: "8.2 & 9.4 · Metals",
    formula: "Wurtz, Fittig, Ullmann",
    description:
      "Pull off two halogens and join the carbon groups that remain.",
    component: dynamic(() => import("./wurtz-coupling")),
  },
  {
    slug: "aryl-nucleophile",
    poster: "/3d-posters/haloalkanes-haloarenes/aryl-nucleophile.webp",
    title: ABOUT["aryl-nucleophile"].title,
    category: "9.1–9.2 · Haloarenes",
    formula: "Resonance and NO₂",
    description:
      "See the shared lone pair, then how a nitro group opens the way.",
    component: dynamic(() => import("./aryl-nucleophile")),
  },
  {
    slug: "chlorobenzene-substitution",
    poster:
      "/3d-posters/haloalkanes-haloarenes/chlorobenzene-substitution.webp",
    title: ABOUT["chlorobenzene-substitution"].title,
    category: "9.3 · Haloarenes",
    formula: "Ortho and para",
    description: "Compare five substitutions at the ortho and para places.",
    component: dynamic(() => import("./chlorobenzene-substitution")),
  },
  {
    slug: "polyhalogen-compounds",
    poster: "/3d-posters/haloalkanes-haloarenes/polyhalogen-compounds.webp",
    title: ABOUT["polyhalogen-compounds"].title,
    category: "10.1–10.4 · Polyhalogens",
    formula: "CHCl₃ → COCl₂",
    description:
      "Meet the family and see how light turns chloroform into phosgene.",
    component: dynamic(() => import("./polyhalogen-compounds")),
  },
  {
    slug: "ozone-depletion",
    poster: "/3d-posters/haloalkanes-haloarenes/ozone-depletion.webp",
    title: ABOUT["ozone-depletion"].title,
    category: "10.4–10.5 · Polyhalogens",
    formula: "Cl• + O₃ → ClO• + O₂",
    description:
      "Follow one chlorine radical as it breaks ozone again and again.",
    component: dynamic(() => import("./ozone-depletion")),
  },
];
