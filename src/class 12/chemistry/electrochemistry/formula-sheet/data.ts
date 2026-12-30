import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Resistance & Conductance",
    icon: "bulb",
    doodle: "flow!",
    formulas: [
      {
        name: "Resistance",
        tex: String.raw`R=\rho\,\dfrac{l}{A}`,
      },
      {
        name: "Conductance",
        tex: String.raw`G=\dfrac{1}{R}`,
      },
      {
        name: "Resistivity",
        tex: String.raw`\rho=\dfrac{RA}{l}`,
      },
      {
        name: "Resistance from G",
        tex: String.raw`R=\dfrac{1}{G}`,
      },
      {
        name: "Length",
        tex: String.raw`l=\dfrac{RA}{\rho}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{\rho\,l}{R}`,
      },
    ],
  },
  {
    title: "Conductivity & Cell Constant",
    icon: "plates",
    doodle: "l / A",
    formulas: [
      {
        name: "Conductivity",
        tex: String.raw`\kappa=\dfrac{1}{\rho}=G\,\dfrac{l}{A}`,
      },
      {
        name: "Cell constant",
        tex: String.raw`G^*=\dfrac{l}{A}`,
      },
      {
        name: "From resistance",
        tex: String.raw`\kappa=\dfrac{G^*}{R}=G\,G^*`,
      },
      {
        name: "Cell constant from κ",
        tex: String.raw`G^*=\kappa R`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{G^*}{\kappa}`,
      },
      {
        name: "Resistivity",
        tex: String.raw`\rho=\dfrac{1}{\kappa}`,
      },
      {
        name: "Length",
        tex: String.raw`l=G^*A`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{l}{G^*}`,
      },
    ],
  },
  {
    title: "Wheatstone Bridge",
    icon: "wheatstone",
    doodle: "balance",
    formulas: [
      {
        name: "At balance",
        tex: String.raw`\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}`,
      },
      {
        name: "Unknown resistance",
        tex: String.raw`R_2=\dfrac{R_1R_4}{R_3}`,
      },
      {
        name: "First arm",
        tex: String.raw`R_1=\dfrac{R_2R_3}{R_4}`,
      },
      {
        name: "Third arm",
        tex: String.raw`R_3=\dfrac{R_1R_4}{R_2}`,
      },
      {
        name: "Fourth arm",
        tex: String.raw`R_4=\dfrac{R_2R_3}{R_1}`,
      },
    ],
  },
  {
    title: "Molar & Equivalent Conductivity",
    icon: "flask",
    doodle: "1 mole",
    formulas: [
      {
        name: "Molar conductivity",
        tex: String.raw`\Lambda_m=\dfrac{1000\,\kappa}{C}`,
      },
      {
        name: "Equivalent conductivity",
        tex: String.raw`\Lambda_{eq}=\dfrac{1000\,\kappa}{N}`,
      },
      {
        name: "Conductivity from Λm",
        tex: String.raw`\kappa=\dfrac{\Lambda_m\,C}{1000}`,
      },
      {
        name: "Conductivity from Λeq",
        tex: String.raw`\kappa=\dfrac{\Lambda_{eq}\,N}{1000}`,
      },
      {
        name: "Concentration",
        tex: String.raw`C=\dfrac{1000\,\kappa}{\Lambda_m}`,
      },
      {
        name: "Normality",
        tex: String.raw`N=\dfrac{1000\,\kappa}{\Lambda_{eq}}`,
      },
      {
        name: "Both together",
        tex: String.raw`\Lambda_{eq}=\dfrac{\Lambda_m}{n_f}\quad \Lambda_m=n_f\,\Lambda_{eq}`,
      },
      {
        name: "Equivalents per mole",
        tex: String.raw`n_f=\dfrac{\Lambda_m}{\Lambda_{eq}}`,
      },
    ],
  },
  {
    title: "Effect of Dilution",
    icon: "drops",
    doodle: "dilute",
    formulas: [
      {
        name: "Strong electrolyte",
        tex: String.raw`\Lambda_m=\Lambda_m^{\circ}-A\sqrt{C}`,
      },
      {
        name: "Limiting value",
        tex: String.raw`\Lambda_m^{\circ}=\Lambda_m+A\sqrt{C}`,
      },
      {
        name: "Slope constant",
        tex: String.raw`A=\dfrac{\Lambda_m^{\circ}-\Lambda_m}{\sqrt{C}}`,
      },
      {
        name: "Concentration",
        tex: String.raw`C=\left(\dfrac{\Lambda_m^{\circ}-\Lambda_m}{A}\right)^2`,
      },
    ],
  },
  {
    title: "Kohlrausch’s Law",
    icon: "sum",
    doodle: "add ions",
    formulas: [
      {
        name: "Limiting molar conductivity",
        tex: String.raw`\Lambda_m^{\circ}=x\,\lambda_+^{\circ}+y\,\lambda_-^{\circ}`,
      },
      {
        name: "Limiting equivalent",
        tex: String.raw`\Lambda_{eq}^{\circ}=\lambda_+^{\circ}+\lambda_-^{\circ}`,
      },
      {
        name: "Cation share",
        tex: String.raw`\lambda_+^{\circ}=\dfrac{\Lambda_m^{\circ}-y\,\lambda_-^{\circ}}{x}`,
      },
      {
        name: "Anion share",
        tex: String.raw`\lambda_-^{\circ}=\dfrac{\Lambda_m^{\circ}-x\,\lambda_+^{\circ}}{y}`,
      },
      {
        name: "Acetic acid (HAc) from three salts",
        tex: String.raw`\Lambda_{HAc}^{\circ}=\Lambda_{NaAc}^{\circ}+\Lambda_{HCl}^{\circ}-\Lambda_{NaCl}^{\circ}`,
        wide: true,
      },
    ],
  },
  {
    title: "Weak Electrolyte",
    icon: "ions",
    doodle: "splits",
    formulas: [
      {
        name: "Degree of dissociation",
        tex: String.raw`\alpha=\dfrac{\Lambda_m}{\Lambda_m^{\circ}}`,
      },
      {
        name: "Dissociation constant",
        tex: String.raw`K=\dfrac{C\alpha^2}{1-\alpha}`,
      },
      {
        name: "Molar conductivity",
        tex: String.raw`\Lambda_m=\alpha\,\Lambda_m^{\circ}`,
      },
      {
        name: "Limiting value",
        tex: String.raw`\Lambda_m^{\circ}=\dfrac{\Lambda_m}{\alpha}`,
      },
      {
        name: "α from K",
        tex: String.raw`\alpha=\dfrac{2K}{K+\sqrt{K^2+4CK}}`,
      },
      {
        name: "Concentration",
        tex: String.raw`C=\dfrac{K(1-\alpha)}{\alpha^2}`,
      },
    ],
  },
  {
    title: "Solubility Product",
    icon: "crowd",
    doodle: "a bit",
    formulas: [
      {
        name: "For AₓBᵧ, solubility s",
        tex: String.raw`K_{sp}=(xs)^x(ys)^y=x^x\,y^y\,s^{\,x+y}`,
        wide: true,
      },
      {
        name: "Solubility from Ksp",
        tex: String.raw`s=\left(\dfrac{K_{sp}}{x^x\,y^y}\right)^{\frac{1}{x+y}}`,
      },
      {
        name: "Solubility from κ",
        tex: String.raw`s=\dfrac{1000\,\kappa}{\Lambda_m^{\circ}}`,
      },
    ],
  },
  {
    title: "Cell Potential",
    icon: "daniell",
    doodle: "volts!",
    formulas: [
      {
        name: "Standard cell potential",
        tex: String.raw`E_{cell}^{\circ}=E_{cathode}^{\circ}-E_{anode}^{\circ}`,
        wide: true,
      },
      {
        name: "Cathode",
        tex: String.raw`E_{cathode}^{\circ}=E_{cell}^{\circ}+E_{anode}^{\circ}`,
        wide: true,
      },
      {
        name: "Anode",
        tex: String.raw`E_{anode}^{\circ}=E_{cathode}^{\circ}-E_{cell}^{\circ}`,
        wide: true,
      },
      {
        name: "Hydrogen electrode",
        tex: String.raw`E^{\circ}(H^+/H_2)=0\ \mathrm V`,
      },
      {
        name: "Daniell cell",
        tex: String.raw`0.34-(-0.76)=1.10\ \mathrm V`,
      },
    ],
  },
  {
    title: "Nernst Equation",
    icon: "meter",
    doodle: "Q !",
    formulas: [
      {
        name: "Any temperature",
        tex: String.raw`E=E^{\circ}-\dfrac{RT}{nF}\ln Q`,
      },
      {
        name: "At 298 K",
        tex: String.raw`E=E^{\circ}-\dfrac{0.0591}{n}\log Q`,
      },
      {
        name: "Metal electrode",
        tex: String.raw`E=E^{\circ}-\dfrac{0.0591}{n}\log\dfrac{1}{[M^{n+}]}`,
        wide: true,
      },
      {
        name: "Daniell cell",
        tex: String.raw`E=E^{\circ}-\dfrac{0.0591}{2}\log\dfrac{[Zn^{2+}]}{[Cu^{2+}]}`,
        wide: true,
      },
      {
        name: "Standard potential",
        tex: String.raw`E^{\circ}=E+\dfrac{RT}{nF}\ln Q`,
      },
      {
        name: "Reaction quotient",
        tex: String.raw`Q=e^{\,nF(E^{\circ}-E)/(RT)}`,
      },
    ],
  },
  {
    title: "Equilibrium & Gibbs Energy",
    icon: "energy",
    doodle: "work!",
    formulas: [
      {
        name: "E° and K",
        tex: String.raw`E^{\circ}=\dfrac{RT}{nF}\ln K`,
      },
      {
        name: "At 298 K",
        tex: String.raw`E^{\circ}=\dfrac{0.0591}{n}\log K`,
      },
      {
        name: "Equilibrium constant",
        tex: String.raw`K=e^{\,nFE^{\circ}/(RT)}`,
      },
      {
        name: "Gibbs energy",
        tex: String.raw`\Delta G^{\circ}=-nFE^{\circ}`,
      },
      {
        name: "ΔG° and K",
        tex: String.raw`\Delta G^{\circ}=-RT\ln K`,
      },
      {
        name: "Voltage from ΔG",
        tex: String.raw`E=-\dfrac{\Delta G}{nF}`,
      },
      {
        name: "Not standard",
        tex: String.raw`\Delta G=\Delta G^{\circ}+RT\ln Q`,
      },
      {
        name: "Maximum work",
        tex: String.raw`W_{max}=nFE=-\Delta G`,
      },
    ],
  },
  {
    title: "Concentration Cells",
    icon: "twocells",
    doodle: "C2 > C1",
    formulas: [
      {
        name: "Zinc cell",
        tex: String.raw`E=\dfrac{RT}{2F}\ln\dfrac{C_2}{C_1}`,
      },
      {
        name: "Zinc cell at 298 K",
        tex: String.raw`E=\dfrac{0.0591}{2}\log\dfrac{C_2}{C_1}`,
      },
      {
        name: "Cathode side",
        tex: String.raw`C_2=C_1e^{\,2FE/(RT)}`,
      },
      {
        name: "Anode side",
        tex: String.raw`C_1=C_2e^{-2FE/(RT)}`,
      },
      {
        name: "Hydrogen cell",
        tex: String.raw`E=\dfrac{RT}{2F}\ln\dfrac{P_1}{P_2}`,
      },
      {
        name: "Hydrogen cell at 298 K",
        tex: String.raw`E=\dfrac{0.0591}{2}\log\dfrac{P_1}{P_2}`,
      },
      {
        name: "Anode pressure",
        tex: String.raw`P_1=P_2e^{\,2FE/(RT)}`,
      },
      {
        name: "Cathode pressure",
        tex: String.raw`P_2=P_1e^{-2FE/(RT)}`,
      },
    ],
  },
  {
    title: "Faraday’s First Law",
    icon: "plating",
    doodle: "deposit",
    formulas: [
      {
        name: "Charge",
        tex: String.raw`Q=I\,t`,
      },
      {
        name: "Mass deposited",
        tex: String.raw`w=zQ=\dfrac{Q\,EW}{F}`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{Q}{t}`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{Q}{I}`,
      },
      {
        name: "With current and time",
        tex: String.raw`w=\dfrac{EW\times I\,t}{F}`,
      },
      {
        name: "Electrochemical equivalent",
        tex: String.raw`z=\dfrac{w}{Q}=\dfrac{EW}{F}`,
      },
      {
        name: "Charge from mass",
        tex: String.raw`Q=\dfrac{w}{z}=\dfrac{wF}{EW}`,
      },
      {
        name: "Equivalent mass",
        tex: String.raw`EW=\dfrac{wF}{Q}`,
      },
      {
        name: "Moles deposited",
        tex: String.raw`n\times n_f=\dfrac{I\,t}{F}`,
      },
      {
        name: "Faraday constant",
        tex: String.raw`1\,F=96500\ \mathrm{C\,mol^{-1}}`,
      },
    ],
  },
  {
    title: "Second Law & Efficiency",
    icon: "balance",
    doodle: "same Q",
    formulas: [
      {
        name: "Same charge",
        tex: String.raw`\dfrac{w_1}{EW_1}=\dfrac{w_2}{EW_2}`,
      },
      {
        name: "In moles",
        tex: String.raw`n_1\,n_{f1}=n_2\,n_{f2}`,
      },
      {
        name: "Second mass",
        tex: String.raw`w_2=\dfrac{w_1\,EW_2}{EW_1}`,
      },
      {
        name: "First mass",
        tex: String.raw`w_1=\dfrac{w_2\,EW_1}{EW_2}`,
      },
      {
        name: "Second equivalent",
        tex: String.raw`EW_2=\dfrac{w_2\,EW_1}{w_1}`,
      },
      {
        name: "First equivalent",
        tex: String.raw`EW_1=\dfrac{w_1\,EW_2}{w_2}`,
      },
      {
        name: "Current efficiency (%)",
        tex: String.raw`\eta=\dfrac{100\,I_{used}}{I_{total}}`,
      },
      {
        name: "Useful current",
        tex: String.raw`I_{used}=\dfrac{\eta\,I_{total}}{100}`,
      },
      {
        name: "Total current",
        tex: String.raw`I_{total}=\dfrac{100\,I_{used}}{\eta}`,
      },
    ],
  },
  {
    title: "Cells & Batteries",
    icon: "battery",
    doodle: "charge!",
    formulas: [
      {
        name: "Daniell cell",
        tex: String.raw`\mathrm{Zn+Cu^{2+}\to Zn^{2+}+Cu}`,
        wide: true,
      },
      {
        name: "Dry cell",
        tex: String.raw`\begin{aligned}&\mathrm{Zn+2MnO_2+2NH_4^+}\\&\to\mathrm{Zn^{2+}+2MnO(OH)+2NH_3}\end{aligned}`,
        wide: true,
      },
      {
        name: "Mercury cell",
        tex: String.raw`\mathrm{Zn(Hg)+HgO\to ZnO+Hg}`,
        wide: true,
      },
      {
        name: "Lead storage battery",
        tex: String.raw`\mathrm{Pb+PbO_2+2H_2SO_4\rightleftharpoons 2PbSO_4+2H_2O}`,
        wide: true,
      },
      {
        name: "Ni–Cd cell",
        tex: String.raw`\mathrm{Cd+2Ni(OH)_3\rightleftharpoons CdO+2Ni(OH)_2+H_2O}`,
        wide: true,
      },
      {
        name: "Fuel cell",
        tex: String.raw`\mathrm{2H_2+O_2\to 2H_2O}`,
        wide: true,
      },
    ],
  },
  {
    title: "Electrolysis & Rusting",
    icon: "rust",
    doodle: "oh no!",
    formulas: [
      {
        name: "Molten NaCl",
        tex: String.raw`\mathrm{2NaCl\to 2Na+Cl_2}`,
        wide: true,
      },
      {
        name: "CuSO₄, cathode",
        tex: String.raw`\mathrm{Cu^{2+}+2e^-\to Cu}`,
        wide: true,
      },
      {
        name: "CuSO₄, anode (inert)",
        tex: String.raw`\mathrm{4OH^-\to 2H_2O+O_2+4e^-}`,
        wide: true,
      },
      {
        name: "Rusting, anode",
        tex: String.raw`\mathrm{Fe\to Fe^{2+}+2e^-}`,
        wide: true,
      },
      {
        name: "Rusting, cathode",
        tex: String.raw`\mathrm{O_2+4H^++4e^-\to 2H_2O}`,
        wide: true,
      },
      {
        name: "Rust",
        tex: String.raw`\mathrm{Fe_2O_3\cdot xH_2O}`,
        wide: true,
      },
    ],
  },
];
