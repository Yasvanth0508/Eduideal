import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the Solutions chapter: all solvers of the Formula Studio and
 * the formulas that only the lesson has. After a change, run
 * `npm run sheet:pdf` so that the download shows the same formulas.
 */
export const solutionsSheet: SheetBox[] = [
  {
    title: "Percentage & Mass",
    icon: "scale",
    doodle: "100 g!",
    formulas: [
      {
        name: "Mass % (w/w)",
        tex: String.raw`\dfrac{\text{mass of solute}}{\text{mass of solution}}\times100`,
      },
      {
        name: "Volume % (V/V)",
        tex: String.raw`\dfrac{\text{volume of solute}}{\text{volume of solution}}\times100`,
      },
      {
        name: "Mass by volume % (w/V)",
        tex: String.raw`\dfrac{\text{mass of solute (g)}}{\text{solution (mL)}}\times100`,
      },
      { name: "Mass fraction", tex: String.raw`X_A=\dfrac{m_A}{m_A+m_B}` },
    ],
  },
  {
    title: "Mole Fraction, ppm & ppb",
    icon: "flask",
    doodle: "tiny!",
    formulas: [
      {
        name: "Mole fraction",
        tex: String.raw`X_A=\dfrac{n_A}{n_{\text{total}}}=\dfrac{n_A}{n_A+n_B}`,
      },
      { name: "Sum of mole fractions", tex: String.raw`X_A+X_B=1` },
      {
        name: "Parts per million (ppm)",
        tex: String.raw`\dfrac{\text{mass of solute}}{\text{mass of solution}}\times10^{6}`,
      },
      {
        name: "Parts per billion (ppb)",
        tex: String.raw`\dfrac{\text{mass of solute}}{\text{mass of solution}}\times10^{9}`,
      },
    ],
  },
  {
    title: "Molarity & Molality",
    icon: "volumetric",
    doodle: "moles",
    formulas: [
      {
        name: "Molarity",
        tex: String.raw`M=\dfrac{\text{moles of solute}}{\text{solution (L)}}`,
      },
      {
        name: "Molality",
        tex: String.raw`m=\dfrac{\text{moles of solute}}{\text{solvent (kg)}}`,
      },
      { name: "Moles from molarity", tex: String.raw`n=M\times V` },
      { name: "Dilution", tex: String.raw`M_1V_1=M_2V_2` },
      {
        name: "Molarity of a mixture",
        tex: String.raw`M=\dfrac{M_1V_1+M_2V_2}{V_1+V_2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Normality & Equivalent Mass",
    icon: "burette",
    doodle: "drip...",
    formulas: [
      {
        name: "Normality",
        tex: String.raw`N=\dfrac{\text{gram equivalents}}{\text{solution (L)}}`,
      },
      {
        name: "Equivalent mass",
        tex: String.raw`E=\dfrac{\text{molar mass}}{\text{valency factor }(X)}`,
      },
      {
        name: "Gram equivalents (mass)",
        tex: String.raw`\dfrac{\text{mass of substance}}{\text{equivalent mass}}`,
      },
      {
        name: "Gram equivalents (moles)",
        tex: String.raw`n\times X`,
      },
      {
        name: "Normality and molarity",
        tex: String.raw`N=M\times X`,
      },
    ],
  },
  {
    title: "Solubility & Henry’s Law",
    icon: "soda",
    doodle: "fizz!",
    formulas: [
      {
        name: "Solubility (S)",
        tex: String.raw`\dfrac{\text{mass of solute}}{\text{mass of solvent}}\times100`,
      },
      { name: "Henry’s law", tex: String.raw`p=K_H\,x` },
      { name: "Henry’s constant", tex: String.raw`K_H=\dfrac{p}{x}` },
      { name: "Mole fraction of gas", tex: String.raw`x=\dfrac{p}{K_H}` },
    ],
  },
  {
    title: "Raoult’s Law",
    icon: "bottles",
    doodle: "A + B",
    formulas: [
      { name: "Partial pressure of A", tex: String.raw`P_A=P_A^{\circ}X_A` },
      { name: "Partial pressure of B", tex: String.raw`P_B=P_B^{\circ}X_B` },
      {
        name: "Total pressure",
        tex: String.raw`P_{\text{total}}=P_A+P_B=P_A^{\circ}+X_B\,(P_B^{\circ}-P_A^{\circ})`,
        wide: true,
      },
      {
        name: "Mole fraction in vapour",
        tex: String.raw`Y_A=\dfrac{P_A}{P_{\text{total}}}\qquad Y_B=\dfrac{P_B}{P_{\text{total}}}`,
        wide: true,
      },
    ],
  },
  {
    title: "Ideal & Non-Ideal Solutions",
    icon: "graph",
    doodle: "A - B",
    formulas: [
      {
        name: "Ideal",
        tex: String.raw`P_A=P_A^{\circ}X_A,\quad \Delta H_{\text{mix}}=0,\quad \Delta V_{\text{mix}}=0`,
        wide: true,
      },
      {
        name: "Positive deviation",
        tex: String.raw`P_A>P_A^{\circ}X_A,\quad \Delta H_{\text{mix}}>0,\quad \Delta V_{\text{mix}}>0`,
        wide: true,
      },
      {
        name: "Negative deviation",
        tex: String.raw`P_A<P_A^{\circ}X_A,\quad \Delta H_{\text{mix}}<0,\quad \Delta V_{\text{mix}}<0`,
        wide: true,
      },
    ],
  },
  {
    title: "Lowering of Vapour Pressure",
    icon: "vapour",
    doodle: "less p",
    formulas: [
      {
        name: "Relative lowering",
        tex: String.raw`\dfrac{P^{\circ}-P}{P^{\circ}}=X_B`,
      },
      {
        name: "In moles",
        tex: String.raw`\dfrac{P^{\circ}-P}{P^{\circ}}=\dfrac{n_B}{n_A+n_B}`,
      },
      {
        name: "Mole ratio form",
        tex: String.raw`\dfrac{P^{\circ}-P}{P}=\dfrac{n_B}{n_A}`,
      },
      {
        name: "With i (dilute solution)",
        tex: String.raw`\dfrac{P^{\circ}-P}{P^{\circ}}=i\,\dfrac{n_B}{n_A}`,
      },
    ],
  },
  {
    title: "Elevation in Boiling Point",
    icon: "boiling",
    doodle: "hot!",
    formulas: [
      { name: "Elevation", tex: String.raw`\Delta T_b=K_b\,m` },
      { name: "With i", tex: String.raw`\Delta T_b=i\,K_b\,m` },
      {
        name: "From masses",
        tex: String.raw`\Delta T_b=\dfrac{K_b\,w_2\times1000}{M_2\,w_1}`,
      },
      {
        name: "Molal elevation constant",
        tex: String.raw`K_b=\dfrac{R\,M_1\,(T_b^{\circ})^{2}}{1000\,\Delta_{\text{vap}}H}`,
      },
      {
        name: "Boiling point of solution",
        tex: String.raw`T_b=T_b^{\circ}+\Delta T_b`,
        wide: true,
      },
    ],
  },
  {
    title: "Depression in Freezing Point",
    icon: "ice",
    doodle: "cold!",
    formulas: [
      { name: "Depression", tex: String.raw`\Delta T_f=K_f\,m` },
      { name: "With i", tex: String.raw`\Delta T_f=i\,K_f\,m` },
      {
        name: "From masses",
        tex: String.raw`\Delta T_f=\dfrac{K_f\,w_2\times1000}{M_2\,w_1}`,
      },
      {
        name: "Molal depression constant",
        tex: String.raw`K_f=\dfrac{R\,M_1\,(T_f^{\circ})^{2}}{1000\,\Delta_{\text{fus}}H}`,
      },
      {
        name: "Freezing point of solution",
        tex: String.raw`T_f=T_f^{\circ}-\Delta T_f`,
        wide: true,
      },
    ],
  },
  {
    title: "Osmotic Pressure",
    icon: "osmosis",
    doodle: "flow",
    formulas: [
      { name: "Osmotic pressure", tex: String.raw`\pi=CRT` },
      { name: "With i", tex: String.raw`\pi=i\,CRT` },
      { name: "From moles", tex: String.raw`\pi=\dfrac{nRT}{V}` },
      { name: "Molar mass", tex: String.raw`M=\dfrac{wRT}{\pi V}` },
      {
        name: "Gas constant and temperature",
        tex: String.raw`R=0.0821\ \mathrm{L\,atm\,mol^{-1}K^{-1}}\quad T(\mathrm K)=T(^{\circ}\mathrm C)+273.15`,
        wide: true,
      },
    ],
  },
  {
    title: "van’t Hoff Factor",
    icon: "ions",
    doodle: "i = 2",
    formulas: [
      {
        name: "From moles",
        tex: String.raw`i=\dfrac{\text{total moles after dissociation or association}}{\text{total moles before dissociation or association}}`,
        wide: true,
      },
      {
        name: "From property",
        tex: String.raw`i=\dfrac{\text{observed property}}{\text{calculated property}}`,
      },
      {
        name: "From molar mass",
        tex: String.raw`i=\dfrac{\text{normal molar mass}}{\text{observed molar mass}}`,
      },
      {
        name: "Dissociation / association / neither",
        tex: String.raw`i>1\qquad i<1\qquad i=1`,
        wide: true,
      },
    ],
  },
];
