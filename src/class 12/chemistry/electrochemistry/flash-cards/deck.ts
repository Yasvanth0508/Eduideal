import type { Deck } from "@/components/flash-cards/deck/types";
import * as art from "./art";

const studio = (formula: string) =>
  `/chemistry/electrochemistry/formula-studio?formula=${formula}`;
const model = (slug: string) =>
  `/chemistry/electrochemistry/3d-models?model=${slug}`;

/** Twenty cards in the order of the chapter. */
export const electrochemistryDeck: Deck = {
  id: "chemistry-electrochemistry",
  title: "Electrochemistry",
  Token: art.Battery,
  cards: [
    {
      id: "electrolytes",
      topic: "Strong and weak electrolytes",
      question: "Salt water or vinegar: which bulb shines brighter?",
      answer: "Salt water. Nearly all of the salt splits into ions.",
      formula: String.raw`\alpha\approx1\ \text{(strong)}\qquad \alpha<1\ \text{(weak)}`,
      notes: [
        {
          key: "Strong",
          text: "NaCl, HCl, NaOH, KCl. They split almost completely.",
        },
        {
          key: "Weak",
          text: "CH₃COOH and NH₃ in water. Only a few molecules split.",
        },
        {
          key: "Heat",
          text: "ions in a solution move faster when hot, so it conducts better. A metal conducts worse.",
        },
      ],
      hint: "In a solution ions carry the current. In a metal electrons do.",
      link: { label: "See it in 3D", href: model("electrolytes") },
      ground: "#0F2C6E",
      ink: "#FFFFFF",
      accent: "#0F2C6E",
      Art: art.TwoBulbs,
    },
    {
      id: "conductivity",
      topic: "Conductance and conductivity",
      question: "Pull the two plates apart. What changes?",
      answer: "The conductance G falls. The conductivity κ stays the same.",
      formula: String.raw`\kappa=G\times\dfrac{l}{A}=\dfrac{G^{*}}{R}`,
      notes: [
        { key: "Conductance", text: "$G=1/R$, in siemens (S)." },
        {
          key: "Cell constant",
          text: String.raw`$G^{*}=l/A$, in $\mathrm{cm^{-1}}$. It is found with a KCl solution of known $\kappa$.`,
        },
        {
          key: "Conductivity",
          text: String.raw`$\kappa$ in $\mathrm{S\,cm^{-1}}$. It belongs to the solution, not to the cell.`,
        },
      ],
      hint: "Use alternating current. Direct current would change the solution.",
      link: { label: "See it in 3D", href: model("conductivity-cell") },
      ground: "#0C7C8C",
      ink: "#FFFFFF",
      accent: "#0C7C8C",
      Art: art.PlatesApart,
    },
    {
      id: "dilution",
      topic: "Effect of dilution",
      question: "Add water to the ions. What rises and what falls?",
      answer: "κ falls, but the molar conductivity rises.",
      formula: String.raw`\Lambda_m=\dfrac{\kappa\times1000}{M}`,
      notes: [
        { key: "Why κ falls", text: "fewer ions are left in each cm³." },
        {
          key: "Why Λₘ rises",
          text: "the ions pull less on each other. A weak electrolyte also splits more.",
        },
        {
          key: "Unit",
          text: String.raw`$\mathrm{S\,cm^2\,mol^{-1}}$, with $\kappa$ in $\mathrm{S\,cm^{-1}}$ and $M$ in mol/L.`,
        },
      ],
      hint: "Give the reason with ions per unit volume for κ and with one mole for Λₘ.",
      link: { label: "See it in 3D", href: model("dilution") },
      ground: "#D6F04A",
      ink: "#1B1B24",
      accent: "#5D7300",
      Art: art.MoreRoom,
    },
    {
      id: "graph",
      topic: "Conductivity graph",
      question: "Which electrolyte gives a straight line?",
      answer: "The strong one. The weak one gives a steep curve.",
      formula: String.raw`\Lambda_m=\Lambda_m^{\circ}-A\sqrt{C}`,
      notes: [
        {
          key: "Straight line",
          text: String.raw`the slope is $-A$ and the intercept is $\Lambda_m^{\circ}$.`,
        },
        {
          key: "Curve",
          text: String.raw`it shoots up at low $C$, so $\Lambda_m^{\circ}$ cannot be read from it.`,
        },
        {
          key: "What A depends on",
          text: "solvent, temperature and the charges of the ions. NaCl and CaCl₂ have different values.",
        },
      ],
      hint: String.raw`Write $\sqrt{C}$ on the x-axis and $\Lambda_m$ on the y-axis. Label both curves.`,
      link: { label: "Try it in the calculator", href: studio("dilution") },
      ground: "#6A1B9A",
      ink: "#FFFFFF",
      accent: "#6A1B9A",
      Art: art.LineAndCurve,
    },
    {
      id: "kohlrausch",
      topic: "Kohlrausch’s law",
      question: "Two ions carry the current. What does each one add?",
      answer: "Its own fixed share, no matter which partner it has.",
      formula: String.raw`\Lambda_m^{\circ}=\nu_+\lambda_+^{\circ}+\nu_-\lambda_-^{\circ}`,
      notes: [
        {
          key: "NaCl",
          text: String.raw`$50.1+76.3=126.4\ \mathrm{S\,cm^2\,mol^{-1}}$.`,
        },
        {
          key: "Count the ions",
          text: String.raw`$\Lambda_m^{\circ}(\mathrm{BaCl_2})=\lambda^{\circ}(\mathrm{Ba^{2+}})+2\lambda^{\circ}(\mathrm{Cl^-})$.`,
        },
        {
          key: "Fastest ion",
          text: "H⁺ is by far the fastest in water, then OH⁻.",
        },
      ],
      hint: "Say “at infinite dilution” in the statement. The law is true only there.",
      link: { label: "Try it in the calculator", href: studio("kohlrausch") },
      ground: "#00695C",
      ink: "#FFFFFF",
      accent: "#00695C",
      Art: art.AddIons,
    },
    {
      id: "weak-acid",
      topic: "Λ° of a weak electrolyte",
      question: "How do we get Λ° of acetic acid without its graph?",
      answer: "Add two strong electrolytes and take a third one away.",
      formula: String.raw`\Lambda^{\circ}_{\mathrm{HAc}}=\Lambda^{\circ}_{\mathrm{NaAc}}+\Lambda^{\circ}_{\mathrm{HCl}}-\Lambda^{\circ}_{\mathrm{NaCl}}`,
      notes: [
        {
          key: "Numbers",
          text: String.raw`$91+426-126=391\ \mathrm{S\,cm^2\,mol^{-1}}$.`,
        },
        {
          key: "Degree of dissociation",
          text: String.raw`$\alpha=\Lambda_m/\Lambda_m^{\circ}$.`,
        },
        {
          key: "Acid constant",
          text: String.raw`$K_a=\dfrac{C\alpha^2}{1-\alpha}$.`,
        },
      ],
      hint: "HAc is short for CH₃COOH. Write the full formula in the exam.",
      link: { label: "Try it in the calculator", href: studio("acetate") },
      ground: "#FFB59E",
      ink: "#1B1B24",
      accent: "#B23A12",
      Art: art.Puzzle,
    },
    {
      id: "daniell",
      topic: "Daniell cell",
      question: "Zinc and copper light a bulb. Who gives the electrons?",
      answer: "Zinc. It is the anode, and copper is the cathode.",
      formula: String.raw`\mathrm{Zn+Cu^{2+}\rightarrow Zn^{2+}+Cu}`,
      notes: [
        {
          key: "Anode (−)",
          text: String.raw`oxidation: $\mathrm{Zn\rightarrow Zn^{2+}+2e^-}$. The zinc rod gets thinner.`,
        },
        {
          key: "Cathode (+)",
          text: String.raw`reduction: $\mathrm{Cu^{2+}+2e^-\rightarrow Cu}$. The copper rod gets thicker.`,
        },
        {
          key: "Written",
          text: String.raw`$\mathrm{Zn\,|\,Zn^{2+}\,||\,Cu^{2+}\,|\,Cu}$, anode on the left.`,
        },
      ],
      hint: "Electrons go from Zn to Cu in the wire. The current goes the other way.",
      link: { label: "See it in 3D", href: model("daniell-cell") },
      ground: "#1B5FD9",
      ink: "#FFFFFF",
      accent: "#1B5FD9",
      Art: art.Daniell,
    },
    {
      id: "salt-bridge",
      topic: "Salt bridge",
      question: "Take the salt bridge out. What happens?",
      answer: "The current stops. The voltage drops to zero.",
      formula: String.raw`\text{K}^+\rightarrow\text{cathode}\qquad\text{Cl}^-\rightarrow\text{anode}`,
      notes: [
        { key: "Job 1", text: "it closes the inner circuit." },
        {
          key: "Job 2",
          text: "it keeps both solutions neutral, so charges do not pile up.",
        },
        {
          key: "Filling",
          text: "KCl, KNO₃ or NH₄NO₃ in agar-agar. No KCl with silver or lead, as a solid would form.",
        },
      ],
      hint: "Two functions are asked: complete the circuit and keep the solutions neutral.",
      link: { label: "See it in 3D", href: model("daniell-cell") },
      ground: "#7A1F3D",
      ink: "#FFFFFF",
      accent: "#7A1F3D",
      Art: art.NoBridge,
    },
    {
      id: "she",
      topic: "Standard hydrogen electrode",
      question: "Which electrode is set to exactly 0 V?",
      answer:
        "The standard hydrogen electrode. All others are measured against it.",
      formula: String.raw`\mathrm{Pt\,|\,H_2(1\,bar)\,|\,H^+(1\,M)}\quad E^{\circ}=0`,
      notes: [
        {
          key: "Set-up",
          text: "H₂ gas at 1 bar bubbles over platinised platinum in 1 M H⁺.",
        },
        {
          key: "Reaction",
          text: String.raw`$\mathrm{2H^++2e^-\rightleftharpoons H_2}$.`,
        },
        {
          key: "Platinum",
          text: "it does not react. It only carries electrons and gives a surface.",
        },
      ],
      hint: "A single electrode cannot be measured alone. Only a difference can.",
      link: { label: "See it in 3D", href: model("hydrogen-electrode") },
      ground: "#B0124F",
      ink: "#FFFFFF",
      accent: "#B0124F",
      Art: art.ZeroPoint,
    },
    {
      id: "cell-potential",
      topic: "Standard cell potential",
      question: "Zinc −0.76 V, copper +0.34 V. What does the cell give?",
      answer: "1.10 V, the step from the anode up to the cathode.",
      formula: String.raw`E^{\circ}_{\text{cell}}=E^{\circ}_{\text{cathode}}-E^{\circ}_{\text{anode}}`,
      notes: [
        {
          key: "Cathode",
          text: "the couple with the higher reduction potential.",
        },
        {
          key: "Works by itself",
          text: String.raw`when $E^{\circ}_{\text{cell}}$ is positive.`,
        },
        {
          key: "Do not multiply",
          text: String.raw`$E^{\circ}$ stays the same when you double the equation.`,
        },
      ],
      hint: "Put both values in as reduction potentials with their signs.",
      link: {
        label: "Try it in the calculator",
        href: studio("cell-potential"),
      },
      ground: "#FFD84D",
      ink: "#1B1B24",
      accent: "#7A5B00",
      Art: art.VoltStep,
    },
    {
      id: "series",
      topic: "Electrochemical series",
      question: "Lithium or fluorine: who gives electrons more easily?",
      answer:
        "Lithium. It has the lowest E° and is the strongest reducing agent.",
      formula: String.raw`\text{low }E^{\circ}\ \Rightarrow\ \text{gives e}^-`,
      notes: [
        { key: "Strongest oxidising agent", text: "fluorine, +2.87 V." },
        {
          key: "With dilute acid",
          text: "metals with a negative E° set hydrogen free. Copper and silver do not.",
        },
        {
          key: "Halogens",
          text: "F₂ > Cl₂ > Br₂ > I₂. Each one pushes out those after it.",
        },
      ],
      hint: "Low E° is the strong reducing agent. Many students mix this up.",
      link: { label: "See it in 3D", href: model("series-towers") },
      ground: "#0B8A5F",
      ink: "#FFFFFF",
      accent: "#0B7A54",
      Art: art.Ladder,
    },
    {
      id: "displacement",
      topic: "Displacement",
      question: "An iron nail in blue copper sulphate. What do you see?",
      answer: "The nail turns copper red and the blue fades.",
      formula: String.raw`\mathrm{Fe+Cu^{2+}\rightarrow Fe^{2+}+Cu}`,
      notes: [
        {
          key: "Why",
          text: String.raw`$E^{\circ}_{\text{cell}}=0.34-(-0.44)=+0.78\ \mathrm V$, so it runs by itself.`,
        },
        {
          key: "Rule",
          text: "a metal pushes out every metal with a higher E° from its salt.",
        },
        {
          key: "Storage",
          text: "do not keep copper sulphate in an iron or zinc pot.",
        },
      ],
      hint: "For “can we store it” questions, work out E° of the cell and look at its sign.",
      link: { label: "See it in 3D", href: model("metal-displacement") },
      ground: "#A8D8FF",
      ink: "#1B1B24",
      accent: "#0A5AA8",
      Art: art.Nail,
    },
    {
      id: "nernst",
      topic: "Nernst equation",
      question: "Copper ions run low. What happens to the voltage?",
      answer: "It drops a little, because Q gets larger.",
      formula: String.raw`E=E^{\circ}-\dfrac{0.059}{n}\log Q\quad(298\ \mathrm K)`,
      notes: [
        {
          key: "Daniell cell",
          text: String.raw`$Q=\dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$ and $n=2$.`,
        },
        { key: "Raise the voltage", text: "more Cu²⁺ or less Zn²⁺." },
        {
          key: "Concentration cell",
          text: String.raw`same electrodes, $E^{\circ}=0$. It gives a voltage only while the concentrations differ.`,
        },
      ],
      hint: "Pure solids and liquids count as 1. Raise each concentration to its coefficient.",
      link: { label: "Try it in the calculator", href: studio("nernst") },
      ground: "#083B5C",
      ink: "#FFFFFF",
      accent: "#0A4F7A",
      Art: art.LowIons,
    },
    {
      id: "gibbs",
      topic: "Gibbs energy and equilibrium",
      question: "When is a battery really dead?",
      answer: "At equilibrium. Then Q = K and the voltage is 0.",
      formula: String.raw`\Delta_rG^{\circ}=-nFE^{\circ}_{\text{cell}}\qquad \log K=\dfrac{nE^{\circ}_{\text{cell}}}{0.059}`,
      notes: [
        {
          key: "Daniell cell",
          text: String.raw`$-2\times96500\times1.10=-212.3\ \mathrm{kJ/mol}$ and $K\approx10^{37}$.`,
        },
        { key: "Runs by itself", text: String.raw`$E>0$ means $\Delta G<0$.` },
        {
          key: "Maximum work",
          text: String.raw`$W_{\max}=nFE_{\text{cell}}$.`,
        },
      ],
      hint: "E is zero at equilibrium, but E° is not zero.",
      link: { label: "Try it in the calculator", href: studio("gibbs") },
      ground: "#B9F0C8",
      ink: "#1B1B24",
      accent: "#12703A",
      Art: art.DeadBattery,
    },
    {
      id: "electrolysis",
      topic: "Electrolysis",
      question: "Send current through melted salt. What comes out?",
      answer: "Sodium at the cathode and chlorine at the anode.",
      formula: String.raw`\mathrm{2NaCl(l)\rightarrow2Na+Cl_2}`,
      notes: [
        {
          key: "Salt water",
          text: "H₂ and Cl₂ come out, and NaOH stays. Water is reduced before Na⁺.",
        },
        {
          key: "CuSO₄, inert electrodes",
          text: "copper at the cathode, oxygen at the anode.",
        },
        {
          key: "CuSO₄, copper electrodes",
          text: "the anode dissolves and pure copper settles on the cathode.",
        },
      ],
      hint: "The cathode is always reduction. In electrolysis it is the negative pole.",
      link: { label: "See it in 3D", href: model("molten-nacl") },
      ground: "#D1340F",
      ink: "#FFFFFF",
      accent: "#C02E0C",
      Art: art.MoltenSalt,
    },
    {
      id: "faraday",
      topic: "Faraday’s laws",
      question: "One mole of electrons each. Which metal weighs most?",
      answer: "Silver. It needs only one electron for each ion.",
      formula: String.raw`w=\dfrac{M\,I\,t}{n\,F}\qquad F=96500\ \mathrm{C/mol}`,
      notes: [
        {
          key: "First law",
          text: String.raw`mass grows with charge, $Q=I\times t$ in seconds.`,
        },
        {
          key: "Second law",
          text: String.raw`for the same charge $\dfrac{w_1}{w_2}=\dfrac{E_1}{E_2}$, with equivalent masses.`,
        },
        { key: "For 1 mol of metal", text: "Ag 1 F, Cu 2 F, Al 3 F." },
      ],
      hint: "Change minutes and hours into seconds before you start.",
      link: { label: "See it in 3D", href: model("copper-electrolysis") },
      ground: "#4B2BB8",
      ink: "#FFFFFF",
      accent: "#4B2BB8",
      Art: art.SameCharge,
    },
    {
      id: "dry-cell",
      topic: "Primary cells",
      question: "What hides inside a torch battery?",
      answer: "A zinc can, a graphite rod and a black mix of MnO₂.",
      formula: String.raw`\mathrm{Zn\rightarrow Zn^{2+}+2e^-}`,
      notes: [
        {
          key: "Cathode",
          text: String.raw`$\mathrm{MnO_2+NH_4^++e^-\rightarrow MnO(OH)+NH_3}$. About 1.5 V.`,
        },
        {
          key: "Mercury cell",
          text: "Zn(Hg) and HgO with KOH, for watches. It stays at 1.35 V.",
        },
        { key: "Primary", text: "used once. It cannot be charged again." },
      ],
      hint: "The mercury cell is steady because no ions change in the overall reaction.",
      link: { label: "See it in 3D", href: model("dry-cell") },
      ground: "#2E3440",
      ink: "#FFFFFF",
      accent: "#2E3440",
      Art: art.InsideCell,
    },
    {
      id: "lead",
      topic: "Lead storage battery",
      question: "A car battery runs down. What covers both plates?",
      answer: "White lead sulphate. Charging turns it back.",
      formula: String.raw`\begin{gathered}\mathrm{Pb+PbO_2+2H_2SO_4}\\\mathrm{\rightarrow2PbSO_4+2H_2O}\end{gathered}`,
      notes: [
        {
          key: "Plates",
          text: "anode Pb, cathode PbO₂, in 38 % sulphuric acid.",
        },
        {
          key: "Voltage",
          text: "about 2 V for each cell. Six cells make 12 V.",
        },
        {
          key: "Secondary",
          text: "it can be charged again. So can the nickel–cadmium cell.",
        },
      ],
      hint: "While it runs down, acid is used up and its density falls.",
      link: { label: "See it in 3D", href: model("lead-storage") },
      ground: "#FFC9DE",
      ink: "#1B1B24",
      accent: "#A81D5C",
      Art: art.LeadPlates,
    },
    {
      id: "fuel-cell",
      topic: "Fuel cell",
      question: "Hydrogen in, oxygen in. What comes out?",
      answer: "Electricity, water and some heat. No smoke.",
      formula: String.raw`\mathrm{2H_2+O_2\rightarrow2H_2O}`,
      notes: [
        {
          key: "Anode",
          text: String.raw`$\mathrm{H_2+2OH^-\rightarrow2H_2O+2e^-}$.`,
        },
        {
          key: "Cathode",
          text: String.raw`$\mathrm{O_2+2H_2O+4e^-\rightarrow4OH^-}$.`,
        },
        {
          key: "Good points",
          text: "about 70 % efficient, clean, and it runs as long as gas flows in. It was used in the Apollo spacecraft.",
        },
      ],
      hint: "Give two advantages: high efficiency and no pollution.",
      link: { label: "See it in 3D", href: model("fuel-cell") },
      ground: "#065A9E",
      ink: "#FFFFFF",
      accent: "#065A9E",
      Art: art.FuelCell,
    },
    {
      id: "rust",
      topic: "Corrosion",
      question: "A drop of water on iron. Where does the rust form?",
      answer: "At the edge, where there is more oxygen.",
      formula: String.raw`\begin{gathered}\mathrm{Fe\rightarrow Fe^{2+}+2e^-}\\\mathrm{O_2+4H^++4e^-\rightarrow2H_2O}\end{gathered}`,
      notes: [
        {
          key: "Rust",
          text: String.raw`hydrated iron(III) oxide, $\mathrm{Fe_2O_3\cdot xH_2O}$.`,
        },
        {
          key: "Faster with",
          text: "salt, acid and impurities. It needs water and oxygen.",
        },
        {
          key: "Stop it",
          text: "paint or grease. Zinc coating protects even when scratched. Magnesium protects pipes.",
        },
      ],
      hint: "Zinc saves iron because its E° is lower, so zinc is oxidised first.",
      link: { label: "See it in 3D", href: model("rusting") },
      ground: "#FFA94D",
      ink: "#1B1B24",
      accent: "#8F4300",
      Art: art.RustDrop,
    },
  ],
};
