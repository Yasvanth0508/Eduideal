import type { FlashCardGroup } from "@/components/flash-cards";

export const flashCardGroups: FlashCardGroup[] = [
  {
    slug: "position-classification-and-electronic-configuration",
    title: "Position, Classification and Electronic Configuration",
    description:
      "Understand the position, electronic configuration and classification of d- and f-block elements.",
    tone: "sky",
    cards: [
      {
        id: "df-1-1",
        title: "Where are d-block elements located in the periodic table?",
        points: ["Groups 3 to 12, between the s-block and p-block."],
      },
      {
        id: "df-1-2",
        title: "What is the general electronic configuration of d-block elements?",
        points: ["(n−1)d¹–¹⁰ ns⁰–²"],
      },
      {
        id: "df-1-3",
        title: "What are transition elements?",
        points: ["Elements whose atoms or common ions have partially filled d-orbitals."],
      },
      {
        id: "df-1-4",
        title: "Why are Zn, Cd and Hg not considered transition elements?",
        points: ["Their atoms and common ions have completely filled d¹⁰ configurations."],
      },
      {
        id: "df-1-5",
        title: "What are the three transition series?",
        points: ["3d, 4d and 5d series."],
      },
      {
        id: "df-1-6",
        title: "Which elements belong to the 3d transition series?",
        points: ["Scandium (Sc) to Zinc (Zn)."],
      },
      {
        id: "df-1-7",
        title: "What is the general electronic configuration of f-block elements?",
        points: ["(n−2)f¹–¹⁴ (n−1)d⁰–¹ ns²"],
      },
      {
        id: "df-1-8",
        title: "What are inner transition elements?",
        points: ["Elements in which the differentiating electron enters an f-orbital."],
      },
    ],
  },
  {
    slug: "physical-properties-and-periodic-trends",
    title: "Physical Properties and Periodic Trends",
    description:
      "Revise atomic radii, metallic character, melting points, densities, atomisation and ionisation enthalpy.",
    tone: "emerald",
    cards: [
      {
        id: "df-2-1",
        title: "What is the general nature of transition elements?",
        points: ["They are metallic, hard, dense and good conductors."],
      },
      {
        id: "df-2-2",
        title: "How do atomic radii generally vary across a transition series?",
        points: ["They decrease initially, then change only slightly."],
      },
      {
        id: "df-2-3",
        title: "Why do transition elements have high melting points?",
        points: ["Strong metallic bonding due to participation of d and s electrons."],
      },
      {
        id: "df-2-4",
        title: "Which transition metal has an exceptionally high melting point?",
        points: ["Tungsten (W)."],
      },
      {
        id: "df-2-5",
        title: "Why do transition elements generally have high densities?",
        points: ["They have relatively high atomic masses and small atomic volumes."],
      },
      {
        id: "df-2-6",
        title: "Why do transition metals form alloys readily?",
        points: ["Their atomic sizes and crystal structures are often similar."],
      },
      {
        id: "df-2-7",
        title: "Why are transition metals good conductors?",
        points: ["They contain mobile electrons that conduct heat and electricity."],
      },
    ],
  },
  {
    slug: "oxidation-states-and-disproportionation",
    title: "Oxidation States and Disproportionation",
    description:
      "Understand variable oxidation states, Fajan's rule, disproportionation and important examples.",
    tone: "violet",
    cards: [
      {
        id: "df-4-1",
        title: "Why do transition elements exhibit variable oxidation states?",
        points: ["Both ns and (n−1)d electrons can participate in bonding."],
      },
      {
        id: "df-4-2",
        title: "What is the most common oxidation state of transition elements?",
        points: ["+2."],
      },
      {
        id: "df-4-3",
        title: "What is the highest oxidation state shown by manganese?",
        points: ["+7."],
      },
      {
        id: "df-4-4",
        title: "Why is +2 oxidation state common in the first transition series?",
        points: ["Removal of the two 4s electrons produces a relatively stable configuration."],
      },
      {
        id: "df-4-5",
        title: "Which oxidation states are shown by iron?",
        points: ["Commonly +2 and +3."],
      },
      {
        id: "df-4-6",
        title: "Why is Mn²⁺ particularly stable?",
        points: ["It has a half-filled 3d⁵ configuration."],
      },
      {
        id: "df-4-7",
        title: "Why is Cr³⁺ relatively stable?",
        points: ["It has a stable 3d³ configuration."],
      },
      {
        id: "df-4-8",
        title: "Which oxidation state is characteristic of scandium?",
        points: ["+3."],
      },
    ],
  },
  {
    slug: "standard-electrode-potentials-and-redox-stability",
    title: "Standard Electrode Potentials and Redox Stability",
    description:
      "Learn the trends and exceptions in ionisation enthalpy and standard electrode potentials.",
    tone: "amber",
    cards: [
      {
        id: "df-3-1",
        title: "What is ionisation enthalpy?",
        points: ["Energy required to remove an electron from an isolated gaseous atom."],
      },
      {
        id: "df-3-2",
        title: "How does ionisation enthalpy vary across a transition series?",
        points: ["It generally increases gradually with some irregularities."],
      },
      {
        id: "df-3-3",
        title: "Why do transition elements show irregular ionisation enthalpy trends?",
        points: ["Because of the small energy differences between ns and (n−1)d orbitals."],
      },
      {
        id: "df-3-4",
        title: "What does standard electrode potential measure?",
        points: ["The tendency of a species to gain or lose electrons under standard conditions."],
      },
      {
        id: "df-3-5",
        title: "Why is E°(Cu²⁺/Cu) positive?",
        points: [
          "The high enthalpy of atomisation and ionisation are not compensated by hydration enthalpy.",
        ],
      },
      {
        id: "df-3-6",
        title: "What is the standard electrode potential of the standard hydrogen electrode?",
        points: ["0.00 V by definition."],
      },
      {
        id: "df-3-7",
        title: "What does a positive E° value indicate for a reduction reaction?",
        points: ["A greater tendency for reduction under standard conditions."],
      },
    ],
  },
  {
    slug: "magnetism-colour-complexes-catalysis-interstitial-compounds-and-alloys",
    title: "Magnetism, Colour, Complexes, Catalysis & Alloys",
    description:
      "Revise d-d transitions, magnetic behaviour, coordination complexes, catalysis, interstitial compounds and alloys.",
    tone: "rose",
    cards: [
      {
        id: "df-5-1",
        title: "Why are many transition metal ions coloured?",
        points: ["Due to d-d electronic transitions that absorb visible light."],
      },
      {
        id: "df-5-2",
        title: "Why is Sc³⁺ colourless?",
        points: ["It has a d⁰ configuration, so d-d transitions are not possible."],
      },
      {
        id: "df-5-3",
        title: "Why is Zn²⁺ colourless?",
        points: ["It has a completely filled d¹⁰ configuration."],
      },
      {
        id: "df-5-4",
        title: "What is paramagnetism?",
        points: ["Attraction towards a magnetic field due to unpaired electrons."],
      },
      {
        id: "df-5-5",
        title: "What is diamagnetism?",
        points: ["Weak repulsion by a magnetic field due to paired electrons."],
      },
      {
        id: "df-5-6",
        title: "What is the spin-only magnetic moment formula?",
        points: ["μ = √[n(n + 2)] BM, where n is the number of unpaired electrons."],
      },
      {
        id: "df-5-7",
        title: "Why do transition metals form complexes?",
        points: ["Their ions have small sizes, high charges and available orbitals."],
      },
      {
        id: "df-5-8",
        title: "Why are transition metals good catalysts?",
        points: ["They show variable oxidation states and provide surfaces for adsorption."],
      },
      {
        id: "df-5-9",
        title: "Why do transition metals form interstitial compounds?",
        points: ["Small atoms like H, C and N occupy spaces in their metal lattices."],
      },
    ],
  },
  {
    slug: "oxides-and-oxoanions-of-transition-metals",
    title: "Oxides and Oxoanions of Transition Metals",
    description:
      "Review oxide acid–base trends with oxidation state, oxoanions and the chromate–dichromate equilibrium.",
    tone: "orange",
    cards: [
      {
        id: "df-6a-1",
        title: "How does the acidic character of transition metal oxides vary with oxidation state?",
        points: [
          "As oxidation state increases, ionic character decreases and covalent character increases, shifting from basic → amphoteric → acidic.",
        ],
      },
      {
        id: "df-6a-2",
        title: "Classify MnO, MnO₂ and Mn₂O₇ by acid–base nature.",
        points: ["MnO is basic, MnO₂ is amphoteric, and Mn₂O₇ is acidic."],
      },
      {
        id: "df-6a-3",
        title: "What is the order of oxidising power of oxoanions VO₂⁺, Cr₂O₇²⁻ and MnO₄⁻?",
        points: ["VO₂⁺ < Cr₂O₇²⁻ < MnO₄⁻."],
      },
      {
        id: "df-6a-4",
        title: "How does pH affect the chromate–dichromate equilibrium?",
        points: [
          "Lowering pH (adding H⁺) forms orange Cr₂O₇²⁻; raising pH (adding OH⁻) forms yellow CrO₄²⁻.",
        ],
      },
    ],
  },
  {
    slug: "potassium-permanganate",
    title: "Potassium Permanganate (KMnO₄)",
    description:
      "Master preparation from pyrolusite, properties, oxidising behaviour in all media and uses.",
    tone: "violet",
    cards: [
      {
        id: "df-6-1",
        title: "What is the chemical formula of potassium permanganate?",
        points: ["KMnO₄."],
      },
      {
        id: "df-6-2",
        title: "What is the oxidation state of Mn in KMnO₄?",
        points: ["+7."],
      },
      {
        id: "df-6-3",
        title: "What is the colour of KMnO₄ crystals?",
        points: ["Dark purple."],
      },
      {
        id: "df-6-4",
        title: "What is the reduction product of KMnO₄ in acidic medium?",
        points: ["Mn²⁺ ions."],
      },
      {
        id: "df-6-10",
        title: "What is the colour change when acidified KMnO₄ is reduced?",
        points: ["Purple to nearly colourless due to Mn²⁺ formation."],
      },
      {
        id: "df-6-11",
        title: "Which acid is used to acidify KMnO₄ in redox reactions?",
        points: ["Dilute sulphuric acid (H₂SO₄)."],
      },
    ],
  },
  {
    slug: "potassium-dichromate",
    title: "Potassium Dichromate (K₂Cr₂O₇)",
    description:
      "Master preparation from chromite ore, properties, oxidising reactions, tests and uses.",
    tone: "orange",
    cards: [
      {
        id: "df-6-5",
        title: "What is the formula of potassium dichromate?",
        points: ["K₂Cr₂O₇."],
      },
      {
        id: "df-6-6",
        title: "What is the oxidation state of chromium in K₂Cr₂O₇?",
        points: ["+6."],
      },
      {
        id: "df-6-7",
        title: "What is the colour of potassium dichromate?",
        points: ["Orange."],
      },
      {
        id: "df-6-8",
        title: "What is the reduction product of dichromate in acidic medium?",
        points: ["Cr³⁺ ions, which are green."],
      },
      {
        id: "df-6-9",
        title: "What happens when acidified dichromate reacts with Fe²⁺?",
        points: ["Fe²⁺ is oxidised to Fe³⁺ and dichromate is reduced to Cr³⁺."],
      },
    ],
  },
  {
    slug: "the-lanthanoids",
    title: "The Lanthanoids",
    description:
      "Study lanthanoid configuration, oxidation states, contraction and chemical properties.",
    tone: "teal",
    cards: [
      {
        id: "df-7-1",
        title: "Which elements are called lanthanoids?",
        points: ["The 14 elements following lanthanum, from cerium to lutetium."],
      },
      {
        id: "df-7-2",
        title: "What is the general electronic configuration of lanthanoids?",
        points: ["[Xe] 4f¹–¹⁴ 5d⁰–¹ 6s²."],
      },
      {
        id: "df-7-3",
        title: "What is the most common oxidation state of lanthanoids?",
        points: ["+3."],
      },
      {
        id: "df-7-4",
        title: "What is lanthanoid contraction?",
        points: ["The gradual decrease in atomic and ionic radii across the lanthanoid series."],
      },
      {
        id: "df-7-5",
        title: "What causes lanthanoid contraction?",
        points: ["Poor shielding of nuclear charge by 4f electrons."],
      },
      {
        id: "df-7-6",
        title: "Mention one consequence of lanthanoid contraction.",
        points: ["Lanthanoids have very similar sizes, making their separation difficult."],
      },
      {
        id: "df-7-7",
        title: "Why is the +4 oxidation state shown by cerium?",
        points: ["Ce⁴⁺ has a stable 4f⁰ configuration."],
      },
      {
        id: "df-7-8",
        title: "Why do lanthanoid ions often show colour?",
        points: ["Due to electronic transitions within partially filled 4f orbitals."],
      },
      {
        id: "df-7-9",
        title: "Why are La³⁺ and Lu³⁺ generally colourless?",
        points: ["La³⁺ is 4f⁰ and Lu³⁺ is 4f¹⁴."],
      },
    ],
  },
  {
    slug: "the-actinoids-comparison-and-applications",
    title: "The Actinoids, Comparison and Applications",
    description:
      "Explore actinoid properties, lanthanoid–actinoid comparison and industrial applications.",
    tone: "pink",
    cards: [
      {
        id: "df-8-1",
        title: "Which elements are called actinoids?",
        points: ["The 14 elements following actinium, from thorium to lawrencium."],
      },
      {
        id: "df-8-2",
        title: "What is the general electronic configuration of actinoids?",
        points: ["[Rn] 5f¹–¹⁴ 6d⁰–¹ 7s²."],
      },
      {
        id: "df-8-3",
        title: "What is the common characteristic of all actinoids?",
        points: ["All actinoids are radioactive."],
      },
      {
        id: "df-8-4",
        title: "Why do actinoids show more variable oxidation states than lanthanoids?",
        points: ["The 5f, 6d and 7s orbitals have comparable energies."],
      },
      {
        id: "df-8-5",
        title: "What is the most common oxidation state of actinoids?",
        points: ["+3, although several other states are also common."],
      },
      {
        id: "df-8-6",
        title: "What is actinoid contraction?",
        points: ["The gradual decrease in atomic and ionic radii across the actinoid series."],
      },
      {
        id: "df-8-7",
        title: "What causes actinoid contraction?",
        points: ["Poor shielding of nuclear charge by 5f electrons."],
      },
      {
        id: "df-8-8",
        title: "Why are actinoids generally more radioactive than lanthanoids?",
        points: ["Their nuclei are generally less stable."],
      },
      {
        id: "df-8-9",
        title: "Which actinoid is used as nuclear fuel?",
        points: ["Uranium-235."],
      },
      {
        id: "df-9-1",
        title: "Which transition metal is used in stainless steel?",
        points: ["Chromium, along with iron and often nickel."],
      },
      {
        id: "df-9-2",
        title: "Which metal is used as a catalyst in the Haber process?",
        points: ["Iron (Fe)."],
      },
      {
        id: "df-9-3",
        title: "Which metal is used as a catalyst in the Contact process?",
        points: ["Vanadium(V) oxide (V₂O₅)."],
      },
      {
        id: "df-9-4",
        title: "Which transition metal is used in catalytic converters?",
        points: ["Platinum, palladium and rhodium."],
      },
      {
        id: "df-9-5",
        title: "Which lanthanoid is used in lighter flints?",
        points: ["Cerium, commonly in mischmetal."],
      },
      {
        id: "df-9-6",
        title: "What is mischmetal?",
        points: [
          "An alloy containing about 95% lanthanoid metals and 5% iron, with traces of other elements.",
        ],
      },
      {
        id: "df-9-7",
        title: "Which transition metal is used in electric bulb filaments?",
        points: ["Tungsten (W)."],
      },
      {
        id: "df-9-8",
        title: "Why are transition metals used in coinage?",
        points: ["They are hard, durable and resistant to corrosion."],
      },
      {
        id: "df-9-9",
        title: "Which elements are commonly used in permanent magnets?",
        points: ["Some lanthanoids, especially neodymium and samarium."],
      },
    ],
  },
];
