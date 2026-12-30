import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Displacement Current",
    icon: "plates",
    doodle: "gap",
    formulas: [
      {
        name: "Displacement current",
        tex: String.raw`I_D=\varepsilon_0\,\dfrac{d\phi}{dt}`,
      },
      {
        name: "Change of electric flux per second",
        tex: String.raw`\dfrac{d\phi}{dt}=\dfrac{I_D}{\varepsilon_0}`,
      },
      {
        name: "Ampère–Maxwell law",
        tex: String.raw`\oint B\,dl=\mu_0(I+I_D)`,
      },
      {
        name: "Displacement current from B",
        tex: String.raw`I_D=\dfrac{1}{\mu_0}\oint B\,dl-I`,
      },
      {
        name: "Conduction current",
        tex: String.raw`I=\dfrac{1}{\mu_0}\oint B\,dl-I_D`,
      },
    ],
  },
  {
    title: "Maxwell's Equations",
    icon: "gauss",
    doodle: "4 laws",
    formulas: [
      {
        name: "1. Gauss, electric",
        tex: String.raw`\oint_S\vec E\cdot\vec{dS}=\dfrac{q}{\varepsilon_0}`,
      },
      {
        name: "2. Gauss, magnetic",
        tex: String.raw`\oint_S\vec B\cdot\vec{dS}=0`,
      },
      {
        name: "3. Faraday",
        tex: String.raw`\oint\vec E\cdot\vec{dl}=-\dfrac{d\phi_B}{dt}`,
      },
      {
        name: "4. Ampère–Maxwell",
        tex: String.raw`\oint\vec B\cdot\vec{dl}=\mu_0\left(I+\varepsilon_0\dfrac{d\phi_E}{dt}\right)`,
        wide: true,
      },
      {
        name: "Electric flux",
        tex: String.raw`\phi_E=\oint\vec{E}\cdot\vec{dS}=\dfrac{q}{\varepsilon_0}`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\varepsilon_0\phi_E`,
      },
      {
        name: "Emf round the loop",
        tex: String.raw`\oint E\,dl=-\dfrac{\Delta\phi_B}{\Delta t}`,
      },
      {
        name: "Change of magnetic flux",
        tex: String.raw`\Delta\phi_B=-\Delta t\oint E\,dl`,
      },
      {
        name: "Time",
        tex: String.raw`\Delta t=-\dfrac{\Delta\phi_B}{\oint E\,dl}`,
      },
    ],
  },
  {
    title: "The Wave",
    icon: "emwave",
    doodle: "E ⊥ B",
    formulas: [
      {
        name: "Electric field",
        tex: String.raw`E=E_0\sin(kz-\omega t)`,
      },
      {
        name: "Peak electric field",
        tex: String.raw`E_0=\dfrac{E}{\sin(kz-\omega t)}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=B_0\sin(kz-\omega t)`,
      },
      {
        name: "Peak magnetic field",
        tex: String.raw`B_0=\dfrac{B}{\sin(kz-\omega t)}`,
      },
      {
        name: "Direction",
        tex: String.raw`\vec E\times\vec B`,
      },
    ],
  },
  {
    title: "Wave Numbers",
    icon: "wave",
    doodle: "λ and ν",
    formulas: [
      {
        name: "Wave number",
        tex: String.raw`k=\dfrac{2\pi}{\lambda}`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{2\pi}{k}`,
      },
      {
        name: "Angular frequency",
        tex: String.raw`\omega=2\pi\nu`,
      },
      {
        name: "Frequency from ω",
        tex: String.raw`\nu=\dfrac{\omega}{2\pi}`,
      },
      {
        name: "Frequency",
        tex: String.raw`\nu=\dfrac{c}{\lambda}`,
      },
      {
        name: "Wavelength from frequency",
        tex: String.raw`\lambda=\dfrac{c}{\nu}`,
      },
    ],
  },
  {
    title: "Speed",
    icon: "energy",
    doodle: "3 × 10⁸",
    formulas: [
      {
        name: "Speed in free space",
        tex: String.raw`c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}`,
      },
      {
        name: "Permittivity of free space",
        tex: String.raw`\varepsilon_0=\dfrac{1}{\mu_0c^{2}}`,
      },
      {
        name: "Permeability of free space",
        tex: String.raw`\mu_0=\dfrac{1}{\varepsilon_0c^{2}}`,
      },
      {
        name: "Value",
        tex: String.raw`c=3\times10^{8}\ \text{m/s}`,
      },
      {
        name: "In a medium",
        tex: String.raw`v=\dfrac{c}{\sqrt{\mu_r\varepsilon_r}}`,
      },
      {
        name: "Relative permittivity",
        tex: String.raw`\varepsilon_r=\dfrac{1}{\mu_r}\left(\dfrac{c}{v}\right)^{2}`,
      },
      {
        name: "Relative permeability",
        tex: String.raw`\mu_r=\dfrac{1}{\varepsilon_r}\left(\dfrac{c}{v}\right)^{2}`,
      },
      {
        name: "With μ and ε",
        tex: String.raw`v=\dfrac{1}{\sqrt{\mu\varepsilon}}`,
      },
      {
        name: "Permittivity of the medium",
        tex: String.raw`\varepsilon=\dfrac{1}{\mu v^{2}}`,
      },
      {
        name: "Permeability of the medium",
        tex: String.raw`\mu=\dfrac{1}{\varepsilon v^{2}}`,
      },
    ],
  },
  {
    title: "Field Ratio",
    icon: "vectors",
    doodle: "E = cB",
    formulas: [
      {
        name: "Peak magnetic field",
        tex: String.raw`B_0=\dfrac{E_0}{c}`,
      },
      {
        name: "Peak electric field",
        tex: String.raw`E_0=cB_0`,
      },
      {
        name: "Ratio",
        tex: String.raw`c=\dfrac{E_0}{B_0}=\dfrac{E}{B}`,
      },
    ],
  },
  {
    title: "Energy Density",
    icon: "bulb",
    doodle: "half, half",
    formulas: [
      {
        name: "Electric part",
        tex: String.raw`u_E=\dfrac{1}{2}\varepsilon_0E^{2}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\sqrt{\dfrac{2u_E}{\varepsilon_0}}`,
      },
      {
        name: "Magnetic part",
        tex: String.raw`u_m=\dfrac{B^{2}}{2\mu_0}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\sqrt{2\mu_0u_m}`,
      },
      {
        name: "Both are equal",
        tex: String.raw`u_E=u_m`,
      },
      {
        name: "Average energy density",
        tex: String.raw`u_{av}=\dfrac{1}{2}\varepsilon_0E_0^{2}`,
      },
      {
        name: "Peak electric field",
        tex: String.raw`E_0=\sqrt{\dfrac{2u_{av}}{\varepsilon_0}}`,
      },
    ],
  },
  {
    title: "Intensity",
    icon: "sun",
    doodle: "W/m²",
    formulas: [
      {
        name: "Intensity",
        tex: String.raw`I=\dfrac{1}{2}\varepsilon_0cE_0^{2}`,
      },
      {
        name: "Peak electric field",
        tex: String.raw`E_0=\sqrt{\dfrac{2I}{\varepsilon_0c}}`,
      },
      {
        name: "With energy density",
        tex: String.raw`I=u_{av}\,c`,
      },
      {
        name: "Small source",
        tex: String.raw`I=\dfrac{P}{4\pi r^{2}}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\sqrt{\dfrac{P}{4\pi I}}`,
      },
      {
        name: "Power of the source",
        tex: String.raw`P=4\pi r^{2}I`,
      },
    ],
  },
  {
    title: "Momentum & Pressure",
    icon: "sun",
    doodle: "it pushes",
    formulas: [
      {
        name: "Black surface",
        tex: String.raw`p=\dfrac{U}{c}`,
      },
      {
        name: "Energy (black)",
        tex: String.raw`U=pc`,
      },
      {
        name: "Mirror",
        tex: String.raw`p=\dfrac{2U}{c}`,
      },
      {
        name: "Energy (mirror)",
        tex: String.raw`U=\dfrac{pc}{2}`,
      },
      {
        name: "Force",
        tex: String.raw`F=\dfrac{\Delta p}{\Delta t}`,
      },
      {
        name: "Momentum given",
        tex: String.raw`\Delta p=F\,\Delta t`,
      },
      {
        name: "Time",
        tex: String.raw`\Delta t=\dfrac{\Delta p}{F}`,
      },
    ],
  },
  {
    title: "Poynting Vector",
    icon: "vectors",
    doodle: "flow",
    formulas: [
      {
        name: "Vector form",
        tex: String.raw`\vec S=\dfrac{\vec E\times\vec B}{\mu_0}`,
      },
      {
        name: "Energy flow",
        tex: String.raw`S=\dfrac{EB}{\mu_0}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{\mu_0S}{B}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{\mu_0S}{E}`,
      },
    ],
  },
  {
    title: "Spectrum: Wavelength",
    icon: "spectrum",
    doodle: "metres",
    formulas: [
      {
        name: "Radio",
        tex: String.raw`>0.3`,
      },
      {
        name: "Microwave",
        tex: String.raw`10^{-3}\ \text{to}\ 0.3`,
      },
      {
        name: "Infrared",
        tex: String.raw`8\times10^{-7}\ \text{to}\ 10^{-3}`,
      },
      {
        name: "Visible",
        tex: String.raw`4\ \text{to}\ 8\times10^{-7}`,
      },
      {
        name: "Ultraviolet",
        tex: String.raw`6\times10^{-9}\ \text{to}\ 4\times10^{-7}`,
      },
      {
        name: "X-rays",
        tex: String.raw`10^{-13}\ \text{to}\ 3\times10^{-8}`,
      },
      {
        name: "Gamma rays",
        tex: String.raw`<10^{-10}`,
      },
    ],
  },
  {
    title: "Uses",
    icon: "antenna",
    doodle: "learn",
    formulas: [
      {
        name: "Radio",
        tex: String.raw`\text{radio, TV}`,
      },
      {
        name: "Microwave",
        tex: String.raw`\text{oven, radar}`,
      },
      {
        name: "Infrared",
        tex: String.raw`\text{remote, heat}`,
      },
      {
        name: "Visible",
        tex: String.raw`\text{seeing, laser}`,
      },
      {
        name: "Ultraviolet",
        tex: String.raw`\text{kills germs}`,
      },
      {
        name: "X-rays",
        tex: String.raw`\text{broken bones}`,
      },
      {
        name: "Gamma rays",
        tex: String.raw`\text{cancer treatment}`,
      },
      {
        name: "Oven frequency",
        tex: String.raw`2.45\ \text{GHz}`,
      },
    ],
  },
];
