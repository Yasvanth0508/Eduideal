import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  electrolytes: {
    title: "Strong, Weak and Non-Electrolytes: Who Conducts?",
    modes: {
      strong: { name: "Strong electrolyte: complete ionisation", simple: "Salt splits completely into charged particles. Many of them can carry the current, so the bulb is bright.", technical: "NaCl dissociates almost completely (α ≈ 1). The free Na⁺ and Cl⁻ ions carry the charge through the solution.", reaction: "NaCl → Na⁺ + Cl⁻" },
      weak: { name: "Weak electrolyte: partial ionisation", simple: "Only a few molecules of acetic acid split. There are few charge carriers, so the bulb is dim.", technical: "Acetic acid ionises only partly (α < 1). Ions and whole molecules are in equilibrium.", reaction: "CH₃COOH ⇌ CH₃COO⁻ + H⁺" },
      none: { name: "Non-electrolyte: no ions", simple: "Sugar dissolves but does not split. Nothing carries charge, so the bulb stays off.", technical: "Glucose dissolves as neutral molecules. Without ions there is no electrolytic conduction.", reaction: "C₆H₁₂O₆(s) → C₆H₁₂O₆(aq)" },
    },
  },
  "conductivity-cell": {
    title: "Conductivity Cell: Resistance, Cell Constant and κ",
    modes: {
      cell: { name: "Measuring conductivity", simple: "Ions have an easy way if the plates are large and close together. The solution itself is good or bad at conducting: this is κ.", technical: "Conductance G depends on the cell shape. Multiply it by the cell constant G* = l/A to get the conductivity κ of the solution.", reaction: "κ = G × l/A = G × G*" },
    },
  },
  dilution: {
    title: "Effect of Dilution on κ and Λₘ",
    modes: {
      strong: { name: "Dilution of a strong electrolyte", simple: "Add water: in every drop there are fewer ions, but each ion can move more freely.", technical: "κ counts the ions in 1 cm³ and falls. Λₘ counts one mole of electrolyte and rises slowly, because the ions attract each other less.", reaction: "Λₘ = κ × 1000/M" },
      weak: { name: "Dilution of a weak electrolyte", simple: "With more water more molecules split into ions. So each mole conducts much better.", technical: "κ falls, but Λₘ rises steeply, because the degree of dissociation α increases on dilution (Ostwald).", reaction: "α = Λₘ/Λₘ°" },
    },
  },
  "daniell-cell": {
    title: "Daniell Cell: How a Galvanic Cell Works",
    modes: {
      cell: { name: "Daniell cell (galvanic cell)", simple: "Zinc gives electrons away, copper ions take them. The electrons must run through the wire, and that is electric current.", technical: "The spontaneous redox reaction is split into two half-cells: oxidation at the zinc anode, reduction at the copper cathode. E°cell is 1.10 V.", reaction: "Zn + Cu²⁺ → Zn²⁺ + Cu" },
    },
  },
  "hydrogen-electrode": {
    title: "Standard Hydrogen Electrode (SHE)",
    modes: {
      she: { name: "Standard hydrogen electrode", simple: "This is the zero point for all electrodes, like sea level for mountains.", technical: "H₂ gas at 1 bar bubbles over platinised platinum in 1 M H⁺. Its potential is defined as zero at all temperatures.", reaction: "2H⁺ + 2e⁻ ⇌ H₂, E° = 0 V" },
      zinc: { name: "E° of zinc against the SHE", simple: "Zinc pushes electrons to the hydrogen side. So zinc is below zero.", technical: "Zinc is oxidised and the SHE is the cathode. From E°cell = 0.76 V follows E°(Zn²⁺/Zn) = −0.76 V.", reaction: "Zn + 2H⁺ → Zn²⁺ + H₂" },
      copper: { name: "E° of copper against the SHE", simple: "Copper ions pull electrons from hydrogen. So copper is above zero.", technical: "Hydrogen is oxidised and copper is the cathode. From E°cell = 0.34 V follows E°(Cu²⁺/Cu) = +0.34 V.", reaction: "H₂ + Cu²⁺ → 2H⁺ + Cu" },
    },
  },
  "series-towers": {
    title: "Electrochemical Series: Standard Electrode Potentials",
    modes: {
      series: { name: "Electrochemical series", simple: "Low towers give electrons away, high towers take them. The difference in height is the voltage.", technical: "Electrodes are arranged by standard reduction potential. A larger E° means a stronger oxidising agent.", reaction: "E°cell = E°cathode − E°anode" },
    },
  },
  "metal-displacement": {
    title: "Metal Displacement Reactions",
    modes: {
      zinc: { name: "Zinc displaces copper", simple: "Zinc gives its electrons to the copper ions. Copper settles on the zinc, and the blue colour fades.", technical: "Zn is oxidised, Cu²⁺ is reduced, because E°(Zn²⁺/Zn) is lower than E°(Cu²⁺/Cu).", reaction: "Zn + Cu²⁺ → Zn²⁺ + Cu" },
      silver: { name: "Copper displaces silver", simple: "Silver ions take electrons from copper. Shiny silver needles grow and the water turns blue.", technical: "One Cu atom gives 2e⁻ to two Ag⁺ ions. The blue colour comes from the new Cu²⁺ ions.", reaction: "Cu + 2Ag⁺ → Cu²⁺ + 2Ag" },
      none: { name: "Copper cannot displace zinc", simple: "Copper holds its electrons too tightly. Nothing happens, however long you wait.", technical: "E°cell would be −1.10 V, so ΔG° is positive and the reaction is not spontaneous.", reaction: "Cu + Zn²⁺ → no reaction" },
    },
  },
  "concentration-cell": {
    title: "Concentration Cell: Voltage from Two Concentrations",
    modes: {
      cell: { name: "Electrolyte concentration cell", simple: "Both sides are zinc, but one side is stronger. Nature wants to make both sides equal, and this drives the electrons.", technical: "E°cell is zero. The Nernst equation gives a voltage only from the ratio of the two Zn²⁺ concentrations.", reaction: "E = (0.0591/2) log(C₂/C₁)" },
    },
  },
  "molten-nacl": {
    title: "Electrolysis of Molten Sodium Chloride",
    modes: {
      melt: { name: "Electrolysis of molten NaCl", simple: "Electricity tears the salt apart. Sodium metal forms on one side and chlorine gas on the other.", technical: "Na⁺ is reduced at the cathode (−) and Cl⁻ is oxidised at the anode (+). Electrical energy drives a non-spontaneous reaction.", reaction: "2NaCl(l) → 2Na(l) + Cl₂(g)" },
    },
  },
  "copper-electrolysis": {
    title: "Electrolysis of Aqueous CuSO₄ and Faraday’s First Law",
    modes: {
      inert: { name: "Electrolysis of CuSO₄ with inert electrodes", simple: "Copper covers the negative rod, oxygen bubbles come from the positive rod. More current or more time gives more copper.", technical: "Cu²⁺ is reduced before H⁺, water (OH⁻) is oxidised before SO₄²⁻. The mass deposited is proportional to the charge.", reaction: "w = Z·I·t, Cu²⁺ + 2e⁻ → Cu" },
    },
  },
  "dry-cell": {
    title: "Dry Cell (Leclanché Cell)",
    modes: {
      cell: { name: "Dry cell: a primary battery", simple: "This is the battery of a torch. The zinc can gives electrons, the black mixture inside takes them.", technical: "Zinc is the anode, graphite with MnO₂ is the cathode, NH₄Cl/ZnCl₂ paste is the electrolyte. The reaction cannot be reversed.", reaction: "Zn → Zn²⁺ + 2e⁻, MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃" },
    },
  },
  "lead-storage": {
    title: "Lead Storage Battery: Discharge and Recharge",
    modes: {
      discharge: { name: "Discharging a lead storage battery", simple: "The car battery gives current. Both plates become white and the acid becomes weaker.", technical: "Pb is oxidised at the anode and PbO₂ is reduced at the cathode. Both form PbSO₄, and H₂SO₄ is used up.", reaction: "Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O" },
      charge: { name: "Recharging a lead storage battery", simple: "A charger pushes the electrons back. The plates and the acid become new again.", technical: "An outside supply reverses the cell reaction. A cell that can be recharged is a secondary cell.", reaction: "2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄" },
    },
  },
  "fuel-cell": {
    title: "Hydrogen–Oxygen Fuel Cell",
    modes: {
      cell: { name: "Fuel cell", simple: "Hydrogen and oxygen flow in, electricity and clean water come out. It works as long as you feed it.", technical: "H₂ is oxidised at the anode and O₂ is reduced at the cathode in alkaline electrolyte. The energy of the fuel becomes electrical energy directly.", reaction: "2H₂ + O₂ → 2H₂O" },
    },
  },
  rusting: {
    title: "Corrosion: Rusting of Iron and Protection by Zinc",
    modes: {
      bare: { name: "Rusting of iron", simple: "A drop of water on iron works like a tiny battery. The iron under the drop dissolves, and rust grows at the edge.", technical: "Fe is oxidised at an anodic spot, and O₂ is reduced with H⁺ at a cathodic spot. Fe²⁺ is oxidised further to hydrated Fe₂O₃.", reaction: "2Fe + O₂ + 4H⁺ → 2Fe²⁺ + 2H₂O" },
      zinc: { name: "Galvanisation: sacrificial protection", simple: "The zinc coat rusts in place of the iron, even if there is a scratch.", technical: "Zinc has the lower reduction potential, so it is the anode. Iron becomes the cathode and is not oxidised.", reaction: "E°(Zn²⁺/Zn) < E°(Fe²⁺/Fe)" },
    },
  },
} satisfies Record<string, ModelAbout>;
