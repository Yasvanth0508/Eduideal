import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Electric Current",
    icon: "bulb",
    doodle: "flow",
    formulas: [
      {
        name: "Current",
        tex: String.raw`I=\dfrac{Q}{t}`,
      },
      {
        name: "Charge",
        tex: String.raw`Q=I\,t`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{Q}{I}`,
      },
      {
        name: "From electrons",
        tex: String.raw`I=\dfrac{ne}{t}`,
      },
      {
        name: "Number of electrons",
        tex: String.raw`n=\dfrac{I\,t}{e}`,
      },
      {
        name: "Current from electrons",
        tex: String.raw`I=\dfrac{en}{t}`,
      },
      {
        name: "Time for n electrons",
        tex: String.raw`t=\dfrac{en}{I}`,
      },
      {
        name: "Unit",
        tex: String.raw`1\ \text{A}=1\ \text{C s}^{-1}`,
      },
    ],
  },
  {
    title: "Ohm's Law",
    icon: "resistor",
    doodle: "V = IR",
    formulas: [
      {
        name: "Voltage",
        tex: String.raw`V=I\,R`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{V}{R}`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{V}{I}`,
      },
      {
        name: "Resistance of a wire",
        tex: String.raw`R=\dfrac{\rho l}{A}`,
      },
      {
        name: "Length",
        tex: String.raw`l=\dfrac{R\,A}{\rho}`,
      },
      {
        name: "Resistivity",
        tex: String.raw`\rho=\dfrac{R\,A}{l}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{l\,\rho}{R}`,
      },
    ],
  },
  {
    title: "Density & Conductance",
    icon: "wire",
    doodle: "per area",
    formulas: [
      {
        name: "Current density",
        tex: String.raw`J=\dfrac{I}{A}`,
      },
      {
        name: "Current",
        tex: String.raw`I=J\,A`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{I}{J}`,
      },
      {
        name: "Conductance",
        tex: String.raw`G=\dfrac{1}{R}`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{1}{G}`,
      },
      {
        name: "Conductivity",
        tex: String.raw`\sigma=\dfrac{1}{\rho}`,
      },
      {
        name: "Resistivity",
        tex: String.raw`\rho=\dfrac{1}{\sigma}`,
      },
      {
        name: "Field form",
        tex: String.raw`J=\sigma E=\dfrac{E}{\rho}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=J\,\rho`,
      },
      {
        name: "Resistivity from E and J",
        tex: String.raw`\rho=\dfrac{E}{J}`,
      },
      {
        name: "Vector form",
        tex: String.raw`\vec J=\sigma\vec E`,
      },
    ],
  },
  {
    title: "Colour Code",
    icon: "spectrum",
    doodle: "bands",
    formulas: [
      {
        name: "Three bands a, b, c",
        tex: String.raw`R=(10a+b)\times10^{c}`,
      },
      {
        name: "Digits 0 to 4",
        tex: String.raw`\text{Black, Brown, Red, Orange, Yellow}`,
        wide: true,
      },
      {
        name: "Digits 5 to 9",
        tex: String.raw`\text{Green, Blue, Violet, Grey, White}`,
        wide: true,
      },
      {
        name: "Tolerance",
        tex: String.raw`\text{gold }5\%,\ \text{silver }10\%,\ \text{none }20\%`,
        wide: true,
      },
    ],
  },
  {
    title: "Drift of Electrons",
    icon: "circle",
    doodle: "slow",
    formulas: [
      {
        name: "Drift velocity",
        tex: String.raw`V_d=\dfrac{e\,E\,\tau}{m\,}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{m\,V_d}{e\,\tau}`,
      },
      {
        name: "Relaxation time",
        tex: String.raw`\tau=\dfrac{m\,V_d}{e\,E}`,
      },
      {
        name: "Current",
        tex: String.raw`I=enAV_d`,
      },
      {
        name: "Vd from the current",
        tex: String.raw`V_d=\dfrac{I}{e\,n\,A}`,
      },
      {
        name: "Free electrons per m³",
        tex: String.raw`n=\dfrac{I}{e\,V_d\,A}`,
      },
      {
        name: "Area of the wire",
        tex: String.raw`A=\dfrac{I}{e\,V_d\,n}`,
      },
      {
        name: "Vector",
        tex: String.raw`\vec V_d=-\dfrac{e\vec E\tau}{m}`,
      },
      {
        name: "Density",
        tex: String.raw`J=enV_d`,
      },
    ],
  },
  {
    title: "Mobility",
    icon: "energy",
    doodle: "Vd per E",
    formulas: [
      {
        name: "Mobility",
        tex: String.raw`\mu=\dfrac{V_d}{E}=\dfrac{e\tau}{m}`,
      },
      {
        name: "Relaxation time",
        tex: String.raw`\tau=\dfrac{m\,\mu}{e\,}`,
      },
      {
        name: "Current",
        tex: String.raw`I=enA\mu E`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{I}{e\,\mu\,n\,A}`,
      },
      {
        name: "Mobility from the current",
        tex: String.raw`\mu=\dfrac{I}{e\,E\,n\,A}`,
      },
      {
        name: "Free electrons per m³",
        tex: String.raw`n=\dfrac{I}{e\,E\,\mu\,A}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{I}{e\,E\,\mu\,n}`,
      },
    ],
  },
  {
    title: "Heat Changes Resistance",
    icon: "sun",
    doodle: "hotter",
    formulas: [
      {
        name: "Resistivity of a metal",
        tex: String.raw`\rho=\dfrac{m}{ne^{2}\tau}`,
      },
      {
        name: "Relaxation time",
        tex: String.raw`\tau=\dfrac{m}{ne^{2}\rho}`,
      },
      {
        name: "Free electrons per m³",
        tex: String.raw`n=\dfrac{m}{e^{2}\rho\tau}`,
      },
      {
        name: "Resistance at t",
        tex: String.raw`R_t=R_0(1+\alpha\Delta t)`,
      },
      {
        name: "Temperature rise",
        tex: String.raw`\Delta t=\dfrac{R_t-R_0}{R_0\alpha}`,
      },
      {
        name: "Resistance at start",
        tex: String.raw`R_0=\dfrac{R_t}{1+\alpha\Delta t}`,
      },
      {
        name: "Temperature coefficient",
        tex: String.raw`\alpha=\dfrac{R_t-R_0}{R_0\Delta t}`,
      },
      {
        name: "With resistivity",
        tex: String.raw`\alpha=\dfrac{\rho-\rho_0}{\rho_0(T-T_0)}`,
      },
      {
        name: "Semiconductor",
        tex: String.raw`\rho=\rho_0\,e^{\frac{E_g}{2k}\left(\frac{1}{T}-\frac{1}{300}\right)}`,
      },
    ],
  },
  {
    title: "Not Ohmic",
    icon: "diode",
    doodle: "curved",
    formulas: [
      {
        name: "Diode: current",
        tex: String.raw`I=I_0\left(e^{V/0.052}-1\right)`,
      },
      {
        name: "Diode: voltage",
        tex: String.raw`V=0.052\,\ln\left(1+\dfrac{I}{I_0}\right)`,
      },
      {
        name: "GaAs: current",
        tex: String.raw`I=\dfrac{2I_pVV_p}{V^{2}+V_p^{2}}`,
      },
      {
        name: "GaAs: smaller voltage",
        tex: String.raw`V=\dfrac{V_p\left(I_p-\sqrt{I_p^{2}-I^{2}}\right)}{I}`,
        wide: true,
      },
    ],
  },
  {
    title: "A Real Cell",
    icon: "battery",
    doodle: "lost Ir",
    formulas: [
      {
        name: "Terminal voltage",
        tex: String.raw`V=\mathcal{E}-Ir`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{\mathcal{E}-V}{r}`,
      },
      {
        name: "emf",
        tex: String.raw`\mathcal{E}=V+Ir`,
      },
      {
        name: "Internal resistance",
        tex: String.raw`r=\dfrac{\mathcal{E}-V}{I}`,
      },
      {
        name: "While charging",
        tex: String.raw`V=\mathcal{E}+\dfrac{(V_s-\mathcal{E})\,r}{R+r}`,
      },
      {
        name: "Current in the circuit",
        tex: String.raw`I=\dfrac{\mathcal{E}}{R+r}`,
      },
      {
        name: "External resistance",
        tex: String.raw`R=\dfrac{\mathcal{E}}{I}-r`,
      },
      {
        name: "emf from I",
        tex: String.raw`\mathcal{E}=I(R+r)`,
      },
      {
        name: "r from I",
        tex: String.raw`r=\dfrac{\mathcal{E}}{I}-R`,
      },
      {
        name: "r from E and V",
        tex: String.raw`r=R\left(\dfrac{\mathcal{E}}{V}-1\right)`,
      },
      {
        name: "emf from V",
        tex: String.raw`\mathcal{E}=V\left(1+\dfrac{r}{R}\right)`,
      },
      {
        name: "Largest current",
        tex: String.raw`I_{max}=\dfrac{\mathcal{E}}{r}`,
      },
    ],
  },
  {
    title: "Series and Parallel",
    icon: "bridge",
    doodle: "join",
    formulas: [
      {
        name: "Total in series",
        tex: String.raw`R_s=R_1+R_2+R_3`,
      },
      {
        name: "One of them (series)",
        tex: String.raw`R_1=R_s-R_2-R_3`,
      },
      {
        name: "In parallel",
        tex: String.raw`\dfrac{1}{R_p}=\dfrac{1}{R_1}+\dfrac{1}{R_2}+\dfrac{1}{R_3}`,
      },
      {
        name: "Total in parallel",
        tex: String.raw`R_p=\left(\dfrac{1}{R_1}+\dfrac{1}{R_2}+\dfrac{1}{R_3}\right)^{-1}`,
        wide: true,
      },
      {
        name: "One of them (parallel)",
        tex: String.raw`R_1=\left(\dfrac{1}{R_p}-\dfrac{1}{R_2}-\dfrac{1}{R_3}\right)^{-1}`,
        wide: true,
      },
      {
        name: "Two in parallel",
        tex: String.raw`R_p=\dfrac{R_1R_2}{R_1+R_2}`,
      },
    ],
  },
  {
    title: "Kirchhoff's Laws",
    icon: "loop",
    doodle: "in = out",
    formulas: [
      {
        name: "Junction rule",
        tex: String.raw`\sum I=0`,
      },
      {
        name: "Loop rule",
        tex: String.raw`\sum\mathcal{E}=\sum IR`,
      },
      {
        name: "Cell, – to +",
        tex: String.raw`\Delta V=+\mathcal{E}`,
      },
      {
        name: "Resistor, along I",
        tex: String.raw`\Delta V=-IR`,
      },
    ],
  },
  {
    title: "Groups of Cells",
    icon: "battery",
    doodle: "n and m",
    formulas: [
      {
        name: "Two in parallel: emf",
        tex: String.raw`\mathcal{E}_{eq}=\dfrac{\mathcal{E}_1r_2+\mathcal{E}_2r_1}{r_1+r_2}`,
      },
      {
        name: "Two in parallel: r",
        tex: String.raw`r_{eq}=\dfrac{r_1r_2}{r_1+r_2}`,
      },
      {
        name: "n in series",
        tex: String.raw`I=\dfrac{n\mathcal{E}}{R+nr}`,
      },
      {
        name: "R for n in series",
        tex: String.raw`R=\dfrac{n\mathcal{E}}{I}-nr`,
      },
      {
        name: "m in parallel",
        tex: String.raw`I=\dfrac{m\mathcal{E}}{mR+r}`,
      },
      {
        name: "R for m in parallel",
        tex: String.raw`R=\dfrac{\mathcal{E}}{I}-\dfrac{r}{m}`,
      },
      {
        name: "Mixed",
        tex: String.raw`I=\dfrac{mn\mathcal{E}}{mR+nr}`,
      },
      {
        name: "Mixed: largest current",
        tex: String.raw`R=\dfrac{nr}{m}`,
      },
    ],
  },
  {
    title: "Heat and Power",
    icon: "bulb",
    doodle: "I²Rt",
    formulas: [
      {
        name: "Heat",
        tex: String.raw`H=I^{2}Rt`,
      },
      {
        name: "Current",
        tex: String.raw`I=\sqrt{\dfrac{H}{Rt}}`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{H}{I^{2}t}`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{H}{I^{2}R}`,
      },
      {
        name: "Other forms",
        tex: String.raw`H=VIt=\dfrac{V^2t}{R}`,
      },
      {
        name: "Power",
        tex: String.raw`P=V\,I`,
      },
      {
        name: "Voltage",
        tex: String.raw`V=\dfrac{P}{I}`,
      },
      {
        name: "Current (electric power)",
        tex: String.raw`I=\dfrac{P}{V}`,
      },
      {
        name: "With resistance",
        tex: String.raw`P=I^2R=\dfrac{V^2}{R}`,
      },
    ],
  },
  {
    title: "Appliances & Energy",
    icon: "meter",
    doodle: "kWh",
    formulas: [
      {
        name: "Resistance of a bulb",
        tex: String.raw`R=\dfrac{V^{2}}{P}`,
      },
      {
        name: "Power rating",
        tex: String.raw`P=\dfrac{V^{2}}{R}`,
      },
      {
        name: "Marked voltage",
        tex: String.raw`V=\sqrt{PR}`,
      },
      {
        name: "Energy in kWh",
        tex: String.raw`W=\dfrac{t\,P}{1000\,}`,
      },
      {
        name: "Time in hours",
        tex: String.raw`t=\dfrac{1000\,W}{P}`,
      },
      {
        name: "Power in W",
        tex: String.raw`P=\dfrac{1000\,W}{t}`,
      },
      {
        name: "One unit",
        tex: String.raw`1\ \text{kWh}=3.6\times10^{6}\ \text{J}`,
      },
      {
        name: "Power in series",
        tex: String.raw`P_{series}=\left(\dfrac{1}{P_1}+\dfrac{1}{P_2}+\dfrac{1}{P_3}\right)^{-1}`,
        wide: true,
      },
      {
        name: "Power in parallel",
        tex: String.raw`P=P_1+P_2+P_3`,
      },
      {
        name: "N equal bulbs",
        tex: String.raw`\dfrac{P}{N}\ \text{(series)},\quad NP\ \text{(parallel)}`,
        wide: true,
      },
    ],
  },
  {
    title: "Efficiency & Best Power",
    icon: "resonance",
    doodle: "R = r",
    formulas: [
      {
        name: "Efficiency",
        tex: String.raw`\eta=\dfrac{V}{\mathcal{E}}=\dfrac{R}{R+r}`,
      },
      {
        name: "Output power",
        tex: String.raw`P=\dfrac{\mathcal{E}^{2}R}{(R+r)^{2}}`,
      },
      {
        name: "Largest power, R = r",
        tex: String.raw`P_{max}=\dfrac{\mathcal{E}^2}{4r}`,
      },
    ],
  },
  {
    title: "Wheatstone Bridge",
    icon: "bridge",
    doodle: "balance",
    formulas: [
      {
        name: "Balanced",
        tex: String.raw`\dfrac{P}{Q}=\dfrac{R}{S}`,
      },
      {
        name: "Unknown S",
        tex: String.raw`S=\dfrac{R\,Q}{P}`,
      },
      {
        name: "Arm R",
        tex: String.raw`R=\dfrac{S\,P}{Q}`,
      },
      {
        name: "Arm Q",
        tex: String.raw`Q=\dfrac{S\,P}{R}`,
      },
      {
        name: "Arm P",
        tex: String.raw`P=\dfrac{R\,Q}{S}`,
      },
    ],
  },
];
