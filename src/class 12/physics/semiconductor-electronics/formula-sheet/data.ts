import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Metals to Insulators",
    icon: "bands",
    doodle: "ρ and σ",
    formulas: [
      {
        name: "Resistivity",
        tex: String.raw`\rho=\dfrac{1}{\sigma}`,
      },
      {
        name: "Conductivity",
        tex: String.raw`\sigma=\dfrac{1}{\rho}`,
      },
      {
        name: "Metals",
        tex: String.raw`\rho=10^{-8}\ \text{to}\ 10^{-2}\ \Omega\,\text{m}`,
      },
      {
        name: "Semiconductors",
        tex: String.raw`\rho=10^{-5}\ \text{to}\ 10^{6}\ \Omega\,\text{m}`,
      },
      {
        name: "Insulators",
        tex: String.raw`\rho=10^{11}\ \text{to}\ 10^{19}\ \Omega\,\text{m}`,
      },
    ],
  },
  {
    title: "Energy Bands",
    icon: "bands",
    doodle: "the gap",
    formulas: [
      {
        name: "Energy gap",
        tex: String.raw`E_g=E_C-E_V`,
      },
      {
        name: "Conduction band",
        tex: String.raw`E_C=E_V+E_g`,
      },
      {
        name: "Valence band",
        tex: String.raw`E_V=E_C-E_g`,
      },
      {
        name: "Metal",
        tex: String.raw`E_g\approx0`,
      },
      {
        name: "Semiconductor",
        tex: String.raw`E_g<3\ \text{eV}`,
      },
      {
        name: "Insulator",
        tex: String.raw`E_g>3\ \text{eV}`,
      },
      {
        name: "Ge, Si, diamond",
        tex: String.raw`0.7,\ 1.1,\ 5.4\ \text{eV}`,
      },
    ],
  },
  {
    title: "Pure Semiconductor",
    icon: "chip",
    doodle: "ne = nh",
    formulas: [
      {
        name: "Electrons and holes",
        tex: String.raw`n_e=n_h=n_i`,
      },
      {
        name: "Total current",
        tex: String.raw`I=I_e+I_h`,
      },
      {
        name: "Electron current",
        tex: String.raw`I_e=I-I_h`,
      },
      {
        name: "Hole current",
        tex: String.raw`I_h=I-I_e`,
      },
      {
        name: "Carriers at temperature T",
        tex: String.raw`n/n_{300}=\left(\dfrac{T}{300}\right)^{3/2}e^{\frac{E_g}{2k}\left(\frac{1}{300}-\frac{1}{T}\right)}`,
        wide: true,
      },
    ],
  },
  {
    title: "Doping",
    icon: "chip",
    doodle: "add a bit",
    formulas: [
      {
        name: "Mass action law",
        tex: String.raw`n_e\,n_h=n_i^2`,
      },
      {
        name: "Holes",
        tex: String.raw`n_h=\dfrac{n_i^{2}}{n_e}`,
      },
      {
        name: "Electrons",
        tex: String.raw`n_e=\dfrac{n_i^{2}}{n_h}`,
      },
      {
        name: "Pure crystal",
        tex: String.raw`n_i=\sqrt{n_en_h}`,
      },
      {
        name: "Donor atoms (c in ppm)",
        tex: String.raw`N_D=\dfrac{N\,c}{10^{6}}`,
      },
      {
        name: "Atoms of the crystal",
        tex: String.raw`N=\dfrac{10^{6}N_D}{c}`,
      },
      {
        name: "Doping in ppm",
        tex: String.raw`c=\dfrac{10^{6}N_D}{N}`,
      },
      {
        name: "n-type",
        tex: String.raw`n_e\gg n_h`,
      },
      {
        name: "p-type",
        tex: String.raw`n_h\gg n_e`,
      },
    ],
  },
  {
    title: "Barrier of a Junction",
    icon: "junction",
    doodle: "0.7 V",
    formulas: [
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{V_B}{d}`,
      },
      {
        name: "Barrier potential",
        tex: String.raw`V_B=E\,d`,
      },
      {
        name: "Width",
        tex: String.raw`d=\dfrac{V_B}{E}`,
      },
      {
        name: "Silicon, germanium",
        tex: String.raw`0.7\ \text{V},\ 0.3\ \text{V}`,
      },
    ],
  },
  {
    title: "Forward Bias",
    icon: "diode",
    doodle: "lets pass",
    formulas: [
      {
        name: "Effective barrier",
        tex: String.raw`V_{\text{eff}}=V_B-V`,
      },
      {
        name: "Forward voltage",
        tex: String.raw`V=V_B-V_{\text{eff}}`,
      },
      {
        name: "Barrier",
        tex: String.raw`V_B=V_{\text{eff}}+V`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{V-V_B}{R}`,
      },
      {
        name: "Battery voltage",
        tex: String.raw`V=V_B+IR`,
      },
      {
        name: "Series resistance",
        tex: String.raw`R=\dfrac{V-V_B}{I}`,
      },
      {
        name: "Barrier from the current",
        tex: String.raw`V_B=V-IR`,
      },
    ],
  },
  {
    title: "Reverse Bias",
    icon: "diode",
    doodle: "stops",
    formulas: [
      {
        name: "Effective barrier",
        tex: String.raw`V_{\text{eff}}=V_B+V`,
      },
      {
        name: "Reverse voltage",
        tex: String.raw`V=V_{\text{eff}}-V_B`,
      },
      {
        name: "Barrier",
        tex: String.raw`V_B=V_{\text{eff}}-V`,
      },
      {
        name: "Current",
        tex: String.raw`\text{only a few }\mu\text{A}`,
      },
    ],
  },
  {
    title: "Diode Curve",
    icon: "resonance",
    doodle: "knee",
    formulas: [
      {
        name: "Dynamic resistance",
        tex: String.raw`r_d=\dfrac{\Delta V}{\Delta I}`,
      },
      {
        name: "Change of voltage",
        tex: String.raw`\Delta V=r_d\,\Delta I`,
      },
      {
        name: "Change of current",
        tex: String.raw`\Delta I=\dfrac{\Delta V}{r_d}`,
      },
      {
        name: "Forward (I in mA)",
        tex: String.raw`I=5\,e^{(V-V_k)/0.045}`,
      },
      {
        name: "Reverse, with breakdown",
        tex: String.raw`I=-I_s\left(1+e^{(|V|-V_{br})/0.6}\right)`,
        wide: true,
      },
    ],
  },
  {
    title: "Half Wave Rectifier",
    icon: "acwave",
    doodle: "one half",
    formulas: [
      {
        name: "Output voltage",
        tex: String.raw`V_{out}=\max(0,\ V_m\sin\omega t)`,
      },
      {
        name: "Average voltage",
        tex: String.raw`V_{dc}=\dfrac{V_m}{\pi}`,
      },
      {
        name: "Peak voltage",
        tex: String.raw`V_m=\pi V_{dc}`,
      },
      {
        name: "Best efficiency",
        tex: String.raw`40.6\%`,
      },
      {
        name: "Output frequency",
        tex: String.raw`f_{out}=f`,
      },
    ],
  },
  {
    title: "Full Wave Rectifier",
    icon: "acwave",
    doodle: "both",
    formulas: [
      {
        name: "Output voltage",
        tex: String.raw`V_{out}=\left|V_m\sin\omega t\right|`,
      },
      {
        name: "Average voltage",
        tex: String.raw`V_{dc}=\dfrac{2V_m}{\pi}`,
      },
      {
        name: "Peak voltage",
        tex: String.raw`V_m=\dfrac{\pi V_{dc}}{2}`,
      },
      {
        name: "Best efficiency",
        tex: String.raw`81.2\%`,
      },
      {
        name: "Output frequency",
        tex: String.raw`f_{out}=2f`,
      },
    ],
  },
  {
    title: "Frequency & Efficiency",
    icon: "wave",
    doodle: "out / in",
    formulas: [
      {
        name: "Output frequency",
        tex: String.raw`f_{out}=f\,n`,
      },
      {
        name: "Input frequency",
        tex: String.raw`f=\dfrac{f_{out}}{n}`,
      },
      {
        name: "Pulses in one cycle",
        tex: String.raw`n=\dfrac{f_{out}}{f}`,
      },
      {
        name: "Efficiency",
        tex: String.raw`\eta=\dfrac{P_{dc}}{P_{ac}}\times100\%`,
      },
      {
        name: "DC power",
        tex: String.raw`P_{dc}=\dfrac{\eta\,P_{ac}}{100\,}`,
      },
      {
        name: "AC power",
        tex: String.raw`P_{ac}=\dfrac{100\,P_{dc}}{\eta}`,
      },
    ],
  },
  {
    title: "Capacitor Filter",
    icon: "plates",
    doodle: "smooth",
    formulas: [
      {
        name: "Time constant",
        tex: String.raw`\tau=C\,R_L`,
      },
      {
        name: "Capacitance",
        tex: String.raw`C=\dfrac{\tau}{R_L}`,
      },
      {
        name: "Load resistance",
        tex: String.raw`R_L=\dfrac{\tau}{C}`,
      },
      {
        name: "Voltage between peaks",
        tex: String.raw`V_{out}=V_m\,e^{-t/\tau}`,
      },
      {
        name: "Good filter",
        tex: String.raw`\tau\gg\dfrac{1}{f}`,
      },
    ],
  },
];
