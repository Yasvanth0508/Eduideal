import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Magnetic Flux",
    icon: "gauss",
    doodle: "lines",
    formulas: [
      {
        name: "Magnetic flux",
        tex: String.raw`\phi=BA\cos\theta`,
      },
      {
        name: "Angle between area vector and B",
        tex: String.raw`\theta=\cos^{-1}\left(\dfrac{\phi}{BA}\right)`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{\phi}{A\cos\theta}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{\phi}{B\cos\theta}`,
      },
      {
        name: "Vector form",
        tex: String.raw`\phi=\vec B\cdot\vec A`,
      },
      {
        name: "Flux in maxwell",
        tex: String.raw`\phi_{CGS}=10^{8}\,\phi_{SI}`,
      },
      {
        name: "Flux in weber",
        tex: String.raw`\phi_{SI}=\dfrac{\phi_{CGS}}{10^{8}}`,
      },
      {
        name: "Dimension",
        tex: String.raw`[ML^2T^{-2}A^{-1}]`,
      },
    ],
  },
  {
    title: "Faraday's Law",
    icon: "coil",
    doodle: "change φ",
    formulas: [
      {
        name: "One turn",
        tex: String.raw`\varepsilon=-\dfrac{d\phi}{dt}`,
      },
      {
        name: "N turns",
        tex: String.raw`\varepsilon=-N\,\dfrac{d\phi}{dt}`,
      },
      {
        name: "Average induced emf",
        tex: String.raw`\varepsilon=\dfrac{\Delta\phi\,N}{\Delta t}`,
      },
      {
        name: "Change of flux",
        tex: String.raw`\Delta\phi=\dfrac{\varepsilon\,\Delta t}{N}`,
      },
      {
        name: "Number of turns",
        tex: String.raw`N=\dfrac{\varepsilon\,\Delta t}{\Delta\phi}`,
      },
      {
        name: "Time taken",
        tex: String.raw`\Delta t=\dfrac{\Delta\phi\,N}{\varepsilon}`,
      },
      {
        name: "From two fluxes",
        tex: String.raw`\varepsilon=-N\,\dfrac{\phi_2-\phi_1}{\Delta t}`,
      },
      {
        name: "Final flux",
        tex: String.raw`\phi_2=\phi_1-\dfrac{\varepsilon\,\Delta t}{N}`,
      },
      {
        name: "Starting flux",
        tex: String.raw`\phi_1=\phi_2+\dfrac{\varepsilon\,\Delta t}{N}`,
      },
      {
        name: "Turns from two fluxes",
        tex: String.raw`N=-\dfrac{\varepsilon\,\Delta t}{\phi_2-\phi_1}`,
      },
      {
        name: "Time from two fluxes",
        tex: String.raw`\Delta t=-\dfrac{N(\phi_2-\phi_1)}{\varepsilon}`,
      },
    ],
  },
  {
    title: "Induced Current",
    icon: "meter",
    doodle: "ε / R",
    formulas: [
      {
        name: "Induced current",
        tex: String.raw`I=\dfrac{\varepsilon}{R}`,
      },
      {
        name: "Induced emf",
        tex: String.raw`\varepsilon=I\,R`,
      },
      {
        name: "Resistance of the circuit",
        tex: String.raw`R=\dfrac{\varepsilon}{I}`,
      },
      {
        name: "Charge that flows",
        tex: String.raw`q=\dfrac{N\,\Delta\phi}{R}`,
      },
      {
        name: "Lenz's law",
        tex: String.raw`\text{the current opposes the change}`,
        wide: true,
      },
    ],
  },
  {
    title: "Moving Wire",
    icon: "loop",
    doodle: "Blv",
    formulas: [
      {
        name: "Motional emf",
        tex: String.raw`\varepsilon=v\,B\,l`,
      },
      {
        name: "Speed of the wire",
        tex: String.raw`v=\dfrac{\varepsilon}{B\,l}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{\varepsilon}{v\,l}`,
      },
      {
        name: "Length of the wire",
        tex: String.raw`l=\dfrac{\varepsilon}{v\,B}`,
      },
      {
        name: "Force to pull it",
        tex: String.raw`F=\dfrac{B^2l^2v}{R}`,
      },
    ],
  },
  {
    title: "Self Induction",
    icon: "coil",
    doodle: "back emf",
    formulas: [
      {
        name: "Flux of the coil",
        tex: String.raw`\phi=I\,L`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{\phi}{L}`,
      },
      {
        name: "Self inductance",
        tex: String.raw`L=\dfrac{\phi}{I}`,
      },
      {
        name: "Back emf",
        tex: String.raw`\varepsilon=-L\,\dfrac{dI}{dt}`,
      },
      {
        name: "Rate of change of current",
        tex: String.raw`\dfrac{dI}{dt}=-\dfrac{\varepsilon}{L}`,
      },
      {
        name: "L from the back emf",
        tex: String.raw`L=\dfrac{-\varepsilon}{dI/dt}`,
      },
      {
        name: "Dimension of L",
        tex: String.raw`[ML^2T^{-2}A^{-2}]`,
      },
    ],
  },
  {
    title: "Long Solenoid",
    icon: "coil",
    doodle: "N²",
    formulas: [
      {
        name: "With a core",
        tex: String.raw`L=\dfrac{\mu_0\mu_rN^{2}A}{l}`,
      },
      {
        name: "Number of turns",
        tex: String.raw`N=\sqrt{\dfrac{Ll}{\mu_0\mu_rA}}`,
      },
      {
        name: "Area of cross-section",
        tex: String.raw`A=\dfrac{Ll}{\mu_0\mu_rN^{2}}`,
      },
      {
        name: "Length",
        tex: String.raw`l=\dfrac{\mu_0\mu_rN^{2}A}{L}`,
      },
      {
        name: "Relative permeability",
        tex: String.raw`\mu_r=\dfrac{Ll}{\mu_0N^{2}A}`,
      },
      {
        name: "Without a core",
        tex: String.raw`L=\dfrac{\mu_0N^{2}A}{l}`,
      },
    ],
  },
  {
    title: "Mutual Induction",
    icon: "transformer",
    doodle: "two coils",
    formulas: [
      {
        name: "Flux of the second coil",
        tex: String.raw`\phi_2=I_1\,M`,
      },
      {
        name: "Primary current",
        tex: String.raw`I_1=\dfrac{\phi_2}{M}`,
      },
      {
        name: "Mutual inductance",
        tex: String.raw`M=\dfrac{\phi_2}{I_1}`,
      },
      {
        name: "Emf in the second coil",
        tex: String.raw`\varepsilon_2=-M\,\dfrac{dI_1}{dt}`,
      },
      {
        name: "Change of primary current",
        tex: String.raw`\dfrac{dI_1}{dt}=-\dfrac{\varepsilon_2}{M}`,
      },
      {
        name: "M from the emf",
        tex: String.raw`M=\dfrac{-\varepsilon_2}{dI_1/dt}`,
      },
    ],
  },
  {
    title: "Two Solenoids",
    icon: "transformer",
    doodle: "N₁N₂",
    formulas: [
      {
        name: "Mutual inductance",
        tex: String.raw`M=\dfrac{\mu_0N_1N_2A}{l}`,
      },
      {
        name: "Primary turns",
        tex: String.raw`N_1=\dfrac{Ml}{\mu_0N_2A}`,
      },
      {
        name: "Secondary turns",
        tex: String.raw`N_2=\dfrac{Ml}{\mu_0N_1A}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{Ml}{\mu_0N_1N_2}`,
      },
      {
        name: "Length",
        tex: String.raw`l=\dfrac{\mu_0N_1N_2A}{M}`,
      },
    ],
  },
  {
    title: "Rotating Rod",
    icon: "circle",
    doodle: "½Bl²ω",
    formulas: [
      {
        name: "Emf across the rod",
        tex: String.raw`\varepsilon=\dfrac{Bl^{2}\omega}{2}`,
      },
      {
        name: "Length of the rod",
        tex: String.raw`l=\sqrt{\dfrac{2\varepsilon}{B\omega}}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{2\varepsilon}{l^{2}\omega}`,
      },
      {
        name: "Angular velocity",
        tex: String.raw`\omega=\dfrac{2\varepsilon}{Bl^{2}}`,
      },
      {
        name: "With the speed of the end",
        tex: String.raw`\varepsilon=\dfrac{Blv}{2}`,
      },
    ],
  },
  {
    title: "Rotating Coil",
    icon: "acwave",
    doodle: "AC",
    formulas: [
      {
        name: "Angular velocity",
        tex: String.raw`\omega=2\pi\nu=\dfrac{2\pi}{T}`,
      },
      {
        name: "Frequency",
        tex: String.raw`\nu=\dfrac{\omega}{2\pi}`,
      },
      {
        name: "Maximum emf",
        tex: String.raw`\varepsilon_0=NBA\omega`,
      },
      {
        name: "ω from the maximum emf",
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
        name: "Area",
        tex: String.raw`A=\dfrac{\varepsilon_0}{\omega\,N\,B}`,
      },
      {
        name: "Emf at the time t",
        tex: String.raw`\varepsilon=\varepsilon_0\sin\omega t`,
      },
      {
        name: "Maximum emf (alternating emf)",
        tex: String.raw`\varepsilon_0=\dfrac{\varepsilon}{\sin(\omega t)}`,
      },
      {
        name: "Flux at time t",
        tex: String.raw`\phi=NBA\cos\omega t`,
      },
      {
        name: "Turns from the flux",
        tex: String.raw`N=\dfrac{\phi}{BA\cos(\omega t)}`,
      },
      {
        name: "B from the flux",
        tex: String.raw`B=\dfrac{\phi}{NA\cos(\omega t)}`,
      },
      {
        name: "Area from the flux",
        tex: String.raw`A=\dfrac{\phi}{NB\cos(\omega t)}`,
      },
    ],
  },
];
