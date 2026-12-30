import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Alternating EMF",
    icon: "acwave",
    doodle: "sin ωt",
    formulas: [
      {
        name: "Emf at the time t",
        tex: String.raw`\varepsilon=\varepsilon_0\sin\omega t`,
      },
      {
        name: "Peak emf",
        tex: String.raw`\varepsilon_0=\dfrac{\varepsilon}{\sin(\omega t)}`,
      },
      {
        name: "Current at the time t",
        tex: String.raw`I=I_0\sin\omega t`,
      },
      {
        name: "Peak current",
        tex: String.raw`I_0=\dfrac{I}{\sin(\omega t)}`,
      },
      {
        name: "DC: current",
        tex: String.raw`I=\dfrac{V}{R}`,
      },
      {
        name: "DC: voltage",
        tex: String.raw`V=IR`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{V}{I}`,
      },
      {
        name: "Time period",
        tex: String.raw`T=\dfrac{1}{f}`,
      },
      {
        name: "Frequency",
        tex: String.raw`f=\dfrac{1}{T}`,
      },
      {
        name: "Angular frequency",
        tex: String.raw`\omega=2\pi f`,
      },
      {
        name: "Frequency from ω",
        tex: String.raw`f=\dfrac{\omega}{2\pi}`,
      },
    ],
  },
  {
    title: "Mean Value",
    icon: "wave",
    doodle: "63.7%",
    formulas: [
      {
        name: "Mean current",
        tex: String.raw`I_m=\dfrac{2I_0}{\pi}`,
      },
      {
        name: "Peak current",
        tex: String.raw`I_0=\dfrac{\pi I_m}{2}`,
      },
      {
        name: "Mean emf",
        tex: String.raw`\varepsilon_m=\dfrac{2\varepsilon_0}{\pi}`,
      },
      {
        name: "Peak emf",
        tex: String.raw`\varepsilon_0=\dfrac{\pi\varepsilon_m}{2}`,
      },
      {
        name: "Charge in half a cycle",
        tex: String.raw`q=\dfrac{2I_0}{\omega}`,
      },
      {
        name: "Angular frequency",
        tex: String.raw`\omega=\dfrac{2I_0}{q}`,
      },
      {
        name: "Peak current from the charge",
        tex: String.raw`I_0=\dfrac{q\,\omega}{2}`,
      },
      {
        name: "Full cycle",
        tex: String.raw`\text{mean}=0`,
      },
      {
        name: "In percent",
        tex: String.raw`I_m=0.637\,I_0`,
      },
    ],
  },
  {
    title: "RMS Value",
    icon: "sun",
    doodle: "70.7%",
    formulas: [
      {
        name: "RMS current",
        tex: String.raw`I_{RMS}=\dfrac{I_0}{\sqrt{2}}`,
      },
      {
        name: "Peak current",
        tex: String.raw`I_0=\sqrt{2}\,I_{RMS}`,
      },
      {
        name: "RMS emf",
        tex: String.raw`\varepsilon_{RMS}=\dfrac{\varepsilon_0}{\sqrt{2}}`,
      },
      {
        name: "Peak emf",
        tex: String.raw`\varepsilon_0=\sqrt{2}\,\varepsilon_{RMS}`,
      },
      {
        name: "Heat in the time T",
        tex: String.raw`H=\dfrac{I_0^{2}RT}{2}`,
      },
      {
        name: "Peak current from the heat",
        tex: String.raw`I_0=\sqrt{\dfrac{2H}{RT}}`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{2H}{I_0^{2}T}`,
      },
      {
        name: "Time",
        tex: String.raw`T=\dfrac{2H}{I_0^{2}R}`,
      },
      {
        name: "Power at the time t",
        tex: String.raw`P=I_0^{2}R\sin^{2}(\omega t)`,
      },
      {
        name: "In percent",
        tex: String.raw`I_{RMS}=0.707\,I_0`,
      },
    ],
  },
  {
    title: "R Only: in Step",
    icon: "resistor",
    doodle: "φ = 0",
    formulas: [
      {
        name: "Current at the time t",
        tex: String.raw`I=\dfrac{\varepsilon_0\sin\omega t}{R}`,
      },
      {
        name: "Peak emf",
        tex: String.raw`\varepsilon_0=\dfrac{IR}{\sin(\omega t)}`,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\dfrac{\varepsilon_0\sin(\omega t)}{I}`,
      },
      {
        name: "Phase",
        tex: String.raw`\phi=0^\circ`,
      },
    ],
  },
  {
    title: "C Only: Current Leads",
    icon: "plates",
    doodle: "leads",
    formulas: [
      {
        name: "Current at the time t",
        tex: String.raw`I=\omega C\varepsilon_0\cos\omega t`,
      },
      {
        name: "Peak emf",
        tex: String.raw`\varepsilon_0=\dfrac{I}{\omega C\cos(\omega t)}`,
      },
      {
        name: "Capacitance",
        tex: String.raw`C=\dfrac{I}{\omega\varepsilon_0\cos(\omega t)}`,
      },
      {
        name: "Current with phase",
        tex: String.raw`I=I_0\sin\left(\omega t+\dfrac{\pi}{2}\right)`,
      },
    ],
  },
  {
    title: "L Only: Current Lags",
    icon: "coil",
    doodle: "lags",
    formulas: [
      {
        name: "Current at the time t",
        tex: String.raw`I=-\dfrac{\varepsilon_0}{\omega L}\cos\omega t`,
      },
      {
        name: "Peak emf",
        tex: String.raw`\varepsilon_0=-\dfrac{\omega LI}{\cos(\omega t)}`,
      },
      {
        name: "Self inductance",
        tex: String.raw`L=-\dfrac{\varepsilon_0\cos(\omega t)}{\omega I}`,
      },
      {
        name: "Current with phase",
        tex: String.raw`I=I_0\sin\left(\omega t-\dfrac{\pi}{2}\right)`,
      },
    ],
  },
  {
    title: "Reactance",
    icon: "coil",
    doodle: "ohm",
    formulas: [
      {
        name: "With ω",
        tex: String.raw`X_L=\omega L,\quad X_C=\dfrac{1}{\omega C}`,
      },
      {
        name: "Inductive reactance",
        tex: String.raw`X_L=2\pi fL`,
      },
      {
        name: "Frequency from L",
        tex: String.raw`f=\dfrac{X_L}{2\pi L}`,
      },
      {
        name: "Self inductance",
        tex: String.raw`L=\dfrac{X_L}{2\pi f}`,
      },
      {
        name: "Capacitive reactance",
        tex: String.raw`X_C=\dfrac{1}{2\pi fC}`,
      },
      {
        name: "Frequency from C",
        tex: String.raw`f=\dfrac{1}{2\pi X_CC}`,
      },
      {
        name: "Capacitance",
        tex: String.raw`C=\dfrac{1}{2\pi fX_C}`,
      },
    ],
  },
  {
    title: "LCR Circuit",
    icon: "phasor",
    doodle: "triangle",
    formulas: [
      {
        name: "Impedance",
        tex: String.raw`Z=\sqrt{(X_L-X_C)^{2}+R^{2}}`,
        wide: true,
      },
      {
        name: "Resistance",
        tex: String.raw`R=\sqrt{Z^{2}-(X_L-X_C)^{2}}`,
        wide: true,
      },
      {
        name: "Phase difference",
        tex: String.raw`\phi=\tan^{-1}\left(\dfrac{X_L-X_C}{R}\right)`,
      },
      {
        name: "XL from φ",
        tex: String.raw`X_L=X_C+R\tan\phi`,
      },
      {
        name: "XC from φ",
        tex: String.raw`X_C=X_L-R\tan\phi`,
      },
      {
        name: "R from φ",
        tex: String.raw`R=\dfrac{X_L-X_C}{\tan\phi}`,
      },
      {
        name: "Power factor",
        tex: String.raw`\cos\phi=\dfrac{R}{Z}`,
      },
      {
        name: "Z from cos φ",
        tex: String.raw`Z=\dfrac{R}{\cos\phi}`,
      },
      {
        name: "R from cos φ",
        tex: String.raw`R=Z\cos\phi`,
      },
      {
        name: "Total voltage",
        tex: String.raw`V=\sqrt{(V_L-V_C)^{2}+V_R^{2}}`,
      },
      {
        name: "Voltage across R",
        tex: String.raw`V_R=\sqrt{V^{2}-(V_L-V_C)^{2}}`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{V}{Z}`,
      },
      {
        name: "Voltage",
        tex: String.raw`V=I\,Z`,
      },
      {
        name: "Z from V and I",
        tex: String.raw`Z=\dfrac{V}{I}`,
      },
    ],
  },
  {
    title: "R–L and R–C",
    icon: "phasor",
    doodle: "R and X",
    formulas: [
      {
        name: "R–L impedance",
        tex: String.raw`Z=\sqrt{X_L^{2}+R^{2}}`,
      },
      {
        name: "XL of R–L",
        tex: String.raw`X_L=\sqrt{Z^{2}-R^{2}}`,
      },
      {
        name: "R of R–L",
        tex: String.raw`R=\sqrt{Z^{2}-X_L^{2}}`,
      },
      {
        name: "R–C impedance",
        tex: String.raw`Z=\sqrt{X_C^{2}+R^{2}}`,
      },
      {
        name: "XC of R–C",
        tex: String.raw`X_C=\sqrt{Z^{2}-R^{2}}`,
      },
      {
        name: "R of R–C",
        tex: String.raw`R=\sqrt{Z^{2}-X_C^{2}}`,
      },
      {
        name: "Phase R–L, R–C",
        tex: String.raw`\tan\phi=\dfrac{X_L}{R},\quad\tan\phi=\dfrac{X_C}{R}`,
        wide: true,
      },
    ],
  },
  {
    title: "Resonance",
    icon: "resonance",
    doodle: "XL = XC",
    formulas: [
      {
        name: "Condition",
        tex: String.raw`X_L=X_C,\quad Z=R`,
      },
      {
        name: "Resonance frequency",
        tex: String.raw`f=\dfrac{1}{2\pi\sqrt{LC}}`,
      },
      {
        name: "Capacitance",
        tex: String.raw`C=\dfrac{1}{(2\pi f)^{2}L}`,
      },
      {
        name: "Self inductance",
        tex: String.raw`L=\dfrac{1}{(2\pi f)^{2}C}`,
      },
      {
        name: "Current at any frequency",
        tex: String.raw`I=\dfrac{V}{\sqrt{\left(2\pi fL-\frac{1}{2\pi fC}\right)^{2}+R^{2}}}`,
        wide: true,
      },
      {
        name: "Voltage at any frequency",
        tex: String.raw`V=I\sqrt{\left(2\pi fL-\dfrac{1}{2\pi fC}\right)^{2}+R^{2}}`,
        wide: true,
      },
      {
        name: "Quality factor",
        tex: String.raw`Q=\dfrac{1}{R}\sqrt{\dfrac{L}{C}}`,
      },
      {
        name: "R from Q",
        tex: String.raw`R=\dfrac{1}{Q}\sqrt{\dfrac{L}{C}}`,
      },
      {
        name: "L from Q",
        tex: String.raw`L=Q^{2}R^{2}C`,
      },
      {
        name: "C from Q",
        tex: String.raw`C=\dfrac{L}{Q^{2}R^{2}}`,
      },
    ],
  },
  {
    title: "Power",
    icon: "bulb",
    doodle: "cos φ",
    formulas: [
      {
        name: "Average power",
        tex: String.raw`P=\varepsilon_{RMS}\,I_{RMS}\cos\phi`,
      },
      {
        name: "Phase difference",
        tex: String.raw`\phi=\cos^{-1}\left(\dfrac{P}{\varepsilon_{RMS}I_{RMS}}\right)`,
      },
      {
        name: "RMS emf",
        tex: String.raw`\varepsilon_{RMS}=\dfrac{P}{I_{RMS}\cos\phi}`,
      },
      {
        name: "RMS current",
        tex: String.raw`I_{RMS}=\dfrac{P}{\varepsilon_{RMS}\cos\phi}`,
      },
      {
        name: "With peak values",
        tex: String.raw`P=\dfrac{\varepsilon_0I_0\cos\phi}{2}`,
      },
      {
        name: "L only or C only",
        tex: String.raw`P=0`,
      },
      {
        name: "Wattless current",
        tex: String.raw`I_{RMS}\sin\phi`,
      },
      {
        name: "Energy in a coil",
        tex: String.raw`U=\dfrac{1}{2}LI^{2}`,
      },
      {
        name: "Current from the energy",
        tex: String.raw`I=\sqrt{\dfrac{2U}{L}}`,
      },
      {
        name: "L from the energy",
        tex: String.raw`L=\dfrac{2U}{I^{2}}`,
      },
    ],
  },
  {
    title: "LC Oscillations",
    icon: "wave",
    doodle: "swing",
    formulas: [
      {
        name: "Equation",
        tex: String.raw`\dfrac{d^2q}{dt^2}+\dfrac{q}{LC}=0`,
      },
      {
        name: "Angular frequency",
        tex: String.raw`\omega=\dfrac{1}{\sqrt{LC}}`,
      },
      {
        name: "Capacitance",
        tex: String.raw`C=\dfrac{1}{\omega^{2}L}`,
      },
      {
        name: "Self inductance",
        tex: String.raw`L=\dfrac{1}{\omega^{2}C}`,
      },
      {
        name: "Voltage of the capacitor",
        tex: String.raw`V=\dfrac{q}{C}`,
      },
      {
        name: "Charge",
        tex: String.raw`q=V\,C`,
      },
      {
        name: "C from q and V",
        tex: String.raw`C=\dfrac{q}{V}`,
      },
      {
        name: "No energy loss",
        tex: String.raw`q=q_0\cos(\omega t)`,
      },
      {
        name: "Charge at the start",
        tex: String.raw`q_0=\dfrac{q}{\cos(\omega t)}`,
      },
      {
        name: "With energy loss",
        tex: String.raw`q=q_0\,e^{-bt}\cos(\omega t)`,
      },
    ],
  },
  {
    title: "Transformer",
    icon: "transformer",
    doodle: "step up",
    formulas: [
      {
        name: "Ratio",
        tex: String.raw`\dfrac{\varepsilon_S}{\varepsilon_P}=\dfrac{N_S}{N_P}=\dfrac{I_P}{I_S}`,
      },
      {
        name: "Secondary emf",
        tex: String.raw`\varepsilon_S=\varepsilon_P\,\dfrac{N_S}{N_P}`,
      },
      {
        name: "Secondary turns",
        tex: String.raw`N_S=N_P\,\dfrac{\varepsilon_S}{\varepsilon_P}`,
      },
      {
        name: "Primary emf",
        tex: String.raw`\varepsilon_P=\varepsilon_S\,\dfrac{N_P}{N_S}`,
      },
      {
        name: "Primary turns",
        tex: String.raw`N_P=N_S\,\dfrac{\varepsilon_P}{\varepsilon_S}`,
      },
      {
        name: "Secondary current",
        tex: String.raw`I_S=I_P\,\dfrac{N_P}{N_S}`,
      },
      {
        name: "Secondary turns from I",
        tex: String.raw`N_S=N_P\,\dfrac{I_P}{I_S}`,
      },
      {
        name: "Primary current",
        tex: String.raw`I_P=I_S\,\dfrac{N_S}{N_P}`,
      },
      {
        name: "Primary turns from I",
        tex: String.raw`N_P=N_S\,\dfrac{I_S}{I_P}`,
      },
    ],
  },
  {
    title: "Efficiency",
    icon: "transformer",
    doodle: "out / in",
    formulas: [
      {
        name: "Efficiency",
        tex: String.raw`\eta=\dfrac{\varepsilon_SI_S}{\varepsilon_PI_P}\times100`,
      },
      {
        name: "Secondary current",
        tex: String.raw`I_S=\dfrac{\eta\,\varepsilon_PI_P}{100\,\varepsilon_S}`,
      },
      {
        name: "Secondary emf",
        tex: String.raw`\varepsilon_S=\dfrac{\eta\,\varepsilon_PI_P}{100\,I_S}`,
      },
      {
        name: "Primary emf",
        tex: String.raw`\varepsilon_P=\dfrac{100\,\varepsilon_SI_S}{\eta\,I_P}`,
      },
      {
        name: "Primary current",
        tex: String.raw`I_P=\dfrac{100\,\varepsilon_SI_S}{\eta\,\varepsilon_P}`,
      },
      {
        name: "Ideal transformer",
        tex: String.raw`\eta=100\%`,
      },
    ],
  },
  {
    title: "AC Generator",
    icon: "loop",
    doodle: "NBAω",
    formulas: [
      {
        name: "Emf",
        tex: String.raw`\varepsilon=NBA\omega\sin\omega t`,
      },
      {
        name: "Maximum emf",
        tex: String.raw`\varepsilon_0=NBA\omega`,
      },
      {
        name: "Angular velocity",
        tex: String.raw`\omega=\dfrac{\varepsilon_0}{N\,B\,A}`,
      },
      {
        name: "Number of turns",
        tex: String.raw`N=\dfrac{\varepsilon_0}{\omega\,B\,A}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{\varepsilon_0}{\omega\,N\,A}`,
      },
      {
        name: "Area of the coil",
        tex: String.raw`A=\dfrac{\varepsilon_0}{\omega\,N\,B}`,
      },
    ],
  },
  {
    title: "Choke Coil",
    icon: "coil",
    doodle: "no heat",
    formulas: [
      {
        name: "Current",
        tex: String.raw`I=\dfrac{\varepsilon}{X_L}=\dfrac{\varepsilon}{\omega L}`,
      },
      {
        name: "Self inductance",
        tex: String.raw`L=\dfrac{\varepsilon}{\omega I}`,
      },
      {
        name: "RMS emf",
        tex: String.raw`\varepsilon=I\omega L`,
      },
      {
        name: "Angular frequency",
        tex: String.raw`\omega=\dfrac{\varepsilon}{LI}`,
      },
      {
        name: "Power factor",
        tex: String.raw`\cos\phi=\dfrac{R}{\sqrt{R^2+\omega^2L^2}}\approx0`,
        wide: true,
      },
    ],
  },
];
