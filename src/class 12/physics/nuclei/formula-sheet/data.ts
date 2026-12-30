import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "The Nucleus",
    icon: "nucleus",
    doodle: "A = Z + N",
    formulas: [
      {
        name: "Symbol",
        tex: String.raw`{}^{A}_{Z}\text{X}`,
      },
      {
        name: "Number of neutrons",
        tex: String.raw`N=A-Z`,
      },
      {
        name: "Mass number",
        tex: String.raw`A=Z+N`,
      },
      {
        name: "Atomic number",
        tex: String.raw`Z=A-N`,
      },
      {
        name: "Isotopes",
        tex: String.raw`\text{same }Z`,
      },
      {
        name: "Isobars",
        tex: String.raw`\text{same }A`,
      },
      {
        name: "Isotones",
        tex: String.raw`\text{same }N`,
      },
    ],
  },
  {
    title: "Atomic Mass",
    icon: "weigh",
    doodle: "1 u",
    formulas: [
      {
        name: "Atomic mass unit",
        tex: String.raw`1\ \text{u}=\dfrac{1}{12}\ \text{of carbon-12}`,
      },
      {
        name: "In kg (M in u)",
        tex: String.raw`m=1.6605\times10^{-27}\,M`,
      },
      {
        name: "In u (m in kg)",
        tex: String.raw`M=\dfrac{m}{1.6605\times10^{-27}\,}`,
      },
      {
        name: "Average atomic mass",
        tex: String.raw`M=\dfrac{p\,m_1+(100-p)\,m_2}{100}`,
        wide: true,
      },
      {
        name: "Share of the first isotope",
        tex: String.raw`p=100\,\dfrac{m_2-M}{m_2-m_1}`,
      },
      {
        name: "Proton, neutron",
        tex: String.raw`1.00727\ \text{u},\ 1.00866\ \text{u}`,
      },
    ],
  },
  {
    title: "Size of the Nucleus",
    icon: "ruler",
    doodle: "1.2 fm",
    formulas: [
      {
        name: "Radius",
        tex: String.raw`R=R_0\,A^{1/3}`,
      },
      {
        name: "Mass number",
        tex: String.raw`A=\left(\dfrac{R}{R_0}\right)^{3}`,
      },
      {
        name: "Constant",
        tex: String.raw`R_0=\dfrac{R}{A^{1/3}}`,
      },
      {
        name: "Constant value",
        tex: String.raw`R_0=1.2\ \text{fm}=1.2\times10^{-15}\ \text{m}`,
        wide: true,
      },
      {
        name: "Volume",
        tex: String.raw`V=\dfrac{4}{3}\pi R_0^{3}A`,
      },
      {
        name: "A from the volume",
        tex: String.raw`A=\dfrac{3V}{4\pi R_0^{3}}`,
      },
      {
        name: "Constant from V",
        tex: String.raw`R_0=\left(\dfrac{3V}{4\pi A}\right)^{1/3}`,
      },
      {
        name: "Ratio of the radii",
        tex: String.raw`R_1/R_2=\left(\dfrac{A_1}{A_2}\right)^{1/3}`,
      },
      {
        name: "First mass number",
        tex: String.raw`A_1=A_2\left(\dfrac{R_1}{R_2}\right)^{3}`,
      },
      {
        name: "Second mass number",
        tex: String.raw`A_2=A_1\left(\dfrac{R_2}{R_1}\right)^{3}`,
      },
    ],
  },
  {
    title: "Nuclear Density",
    icon: "nucleus",
    doodle: "equal",
    formulas: [
      {
        name: "Nuclear density",
        tex: String.raw`\rho=\dfrac{3m}{4\pi R_0^{3}}`,
      },
      {
        name: "Mass of a nucleon",
        tex: String.raw`m=\dfrac{4}{3}\pi R_0^{3}\rho`,
      },
      {
        name: "Constant",
        tex: String.raw`R_0=\left(\dfrac{3m}{4\pi\rho}\right)^{1/3}`,
      },
      {
        name: "Value",
        tex: String.raw`\rho\approx2.3\times10^{17}\ \text{kg/m}^3`,
      },
      {
        name: "Stable nuclei: neutrons",
        tex: String.raw`N=Z+0.0064Z^{2}`,
      },
      {
        name: "Stable nuclei: protons",
        tex: String.raw`Z=\dfrac{\sqrt{1+0.0256N}-1}{0.0128}`,
      },
    ],
  },
  {
    title: "Radioactive Decay",
    icon: "split",
    doodle: "α β γ",
    formulas: [
      {
        name: "Alpha",
        tex: String.raw`{}^{A}_{Z}\text{X}\to{}^{A-4}_{Z-2}\text{Y}+{}^{4}_{2}\text{He}`,
      },
      {
        name: "Beta minus",
        tex: String.raw`{}^{A}_{Z}\text{X}\to{}^{A}_{Z+1}\text{Y}+e^-+\bar\nu`,
      },
      {
        name: "Beta plus",
        tex: String.raw`{}^{A}_{Z}\text{X}\to{}^{A}_{Z-1}\text{Y}+e^++\nu`,
      },
      {
        name: "Gamma",
        tex: String.raw`\text{only energy leaves}`,
      },
    ],
  },
  {
    title: "Mass and Energy",
    icon: "energy",
    doodle: "E = mc²",
    formulas: [
      {
        name: "Energy",
        tex: String.raw`E=mc^{2}`,
      },
      {
        name: "Mass",
        tex: String.raw`m=\dfrac{E}{c^{2}}`,
      },
      {
        name: "Speed of light",
        tex: String.raw`c=\sqrt{\dfrac{E}{m}}`,
      },
      {
        name: "One mass unit",
        tex: String.raw`1\ \text{u}=931.5\ \text{MeV}`,
      },
    ],
  },
  {
    title: "Binding Energy",
    icon: "nucleus",
    doodle: "Δm",
    formulas: [
      {
        name: "Mass defect",
        tex: String.raw`\Delta m=[Zm_p+(A-Z)m_n]-M`,
        wide: true,
      },
      {
        name: "Mass of the nucleus",
        tex: String.raw`M=[Zm_p+(A-Z)m_n]-\Delta m`,
        wide: true,
      },
      {
        name: "Binding energy",
        tex: String.raw`E_b=\Delta m\times931.5\ \text{MeV}`,
      },
      {
        name: "Mass defect (in u)",
        tex: String.raw`\Delta m=\dfrac{E_b}{931.5\,}`,
      },
      {
        name: "Binding energy per nucleon",
        tex: String.raw`E_{bn}=\dfrac{E_b}{A}`,
      },
      {
        name: "Total binding energy",
        tex: String.raw`E_b=E_{bn}\,A`,
      },
      {
        name: "Mass number",
        tex: String.raw`A=\dfrac{E_b}{E_{bn}}`,
      },
    ],
  },
  {
    title: "Binding Energy Curve",
    icon: "resonance",
    doodle: "iron",
    formulas: [
      {
        name: "Shape of the curve",
        tex: String.raw`E_{bn}=15.75-\dfrac{17.8}{A^{1/3}}-\dfrac{a_CZ^{2}}{A^{4/3}}-\dfrac{23.7(A-2Z)^{2}}{A^{2}}`,
        wide: true,
      },
      {
        name: "Largest, near iron",
        tex: String.raw`8.75\ \text{MeV},\ A=56`,
      },
      {
        name: "Uranium-238",
        tex: String.raw`7.6\ \text{MeV}`,
      },
    ],
  },
  {
    title: "Nuclear Force",
    icon: "charges",
    doodle: "0.8 fm",
    formulas: [
      {
        name: "Potential energy",
        tex: String.raw`V=V_0\left[e^{-4(r-r_0)}-2e^{-2(r-r_0)}\right]`,
        wide: true,
      },
      {
        name: "Attraction",
        tex: String.raw`r>0.8\ \text{fm}`,
      },
      {
        name: "Repulsion",
        tex: String.raw`r<0.8\ \text{fm}`,
      },
    ],
  },
  {
    title: "Energy of a Reaction",
    icon: "scale",
    doodle: "Q-value",
    formulas: [
      {
        name: "Q-value",
        tex: String.raw`Q=(m_{before}-m_{after})\,c^2`,
        wide: true,
      },
      {
        name: "In MeV (mass in u)",
        tex: String.raw`Q=(m_i-m_f)\times931.5`,
      },
      {
        name: "Total mass before",
        tex: String.raw`m_i=m_f+\dfrac{Q}{931.5}`,
      },
      {
        name: "Total mass after",
        tex: String.raw`m_f=m_i-\dfrac{Q}{931.5}`,
      },
      {
        name: "From the curve",
        tex: String.raw`Q=A(E_2-E_1)`,
      },
      {
        name: "Per nucleon after",
        tex: String.raw`E_2=E_1+\dfrac{Q}{A}`,
      },
      {
        name: "Per nucleon before",
        tex: String.raw`E_1=E_2-\dfrac{Q}{A}`,
      },
      {
        name: "Mass number",
        tex: String.raw`A=\dfrac{Q}{E_2-E_1}`,
      },
    ],
  },
  {
    title: "Fission",
    icon: "split",
    doodle: "U-235",
    formulas: [
      {
        name: "Uranium",
        tex: String.raw`{}^{235}_{92}\text{U}+{}^{1}_{0}n\to{}^{144}_{56}\text{Ba}+{}^{89}_{36}\text{Kr}+3\,{}^{1}_{0}n`,
        wide: true,
      },
      {
        name: "Energy",
        tex: String.raw`Q\approx200\ \text{MeV}`,
      },
      {
        name: "Fissions in this generation",
        tex: String.raw`n=k^{g}`,
      },
      {
        name: "Generation",
        tex: String.raw`g=\dfrac{\ln n}{\ln k}`,
      },
      {
        name: "New fissions for each one",
        tex: String.raw`k=n^{1/g}`,
      },
      {
        name: "Steady reactor",
        tex: String.raw`k=1`,
      },
    ],
  },
  {
    title: "Fusion",
    icon: "sun",
    doodle: "stars",
    formulas: [
      {
        name: "Deuterium, tritium",
        tex: String.raw`{}^{2}_{1}\text{H}+{}^{3}_{1}\text{H}\to{}^{4}_{2}\text{He}+{}^{1}_{0}n`,
      },
      {
        name: "Energy of this one",
        tex: String.raw`17.6\ \text{MeV}`,
      },
      {
        name: "In the sun",
        tex: String.raw`4\,{}^{1}_{1}\text{H}\to{}^{4}_{2}\text{He}+2e^++2\nu+26.7\ \text{MeV}`,
        wide: true,
      },
      {
        name: "Barrier (MeV, fm)",
        tex: String.raw`U=\dfrac{1.44\,Z_1\,Z_2}{d}`,
      },
      {
        name: "First protons",
        tex: String.raw`Z_1=\dfrac{U\,d}{1.44\,Z_2}`,
      },
      {
        name: "Second protons",
        tex: String.raw`Z_2=\dfrac{U\,d}{1.44\,Z_1}`,
      },
      {
        name: "Distance",
        tex: String.raw`d=\dfrac{1.44\,Z_1\,Z_2}{U}`,
      },
      {
        name: "Temperature",
        tex: String.raw`T=\dfrac{2K}{3k}`,
      },
      {
        name: "Kinetic energy",
        tex: String.raw`K=\dfrac{3k\,T}{2}`,
      },
    ],
  },
  {
    title: "Energy from Fuel",
    icon: "bulb",
    doodle: "1 kg",
    formulas: [
      {
        name: "From 1 kg (Q in MeV)",
        tex: String.raw`E=\dfrac{9.65\times10^{13}\,Q}{M}`,
      },
      {
        name: "One reaction",
        tex: String.raw`Q=\dfrac{E\,M}{9.65\times10^{13}\,}`,
      },
      {
        name: "Fuel mass (u)",
        tex: String.raw`M=\dfrac{9.65\times10^{13}\,Q}{E}`,
      },
    ],
  },
  {
    title: "Power of a Reactor",
    icon: "bulb",
    doodle: "heat",
    formulas: [
      {
        name: "Power (Q in eV)",
        tex: String.raw`P=\dfrac{\text{energy}}{\text{time}}=1.602\times10^{-19}\,n\,Q`,
        wide: true,
      },
      {
        name: "Fissions per second",
        tex: String.raw`n=\dfrac{P}{1.602\times10^{-19}\,Q}`,
      },
      {
        name: "Energy of one fission",
        tex: String.raw`Q=\dfrac{P}{1.602\times10^{-19}\,n}`,
      },
    ],
  },
];
