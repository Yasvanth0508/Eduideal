import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Electron Volt",
    icon: "energy",
    doodle: "eV",
    formulas: [
      {
        name: "In joule (W in eV)",
        tex: String.raw`E=1.6\times10^{-19}\,W`,
      },
      {
        name: "In eV (E in joule)",
        tex: String.raw`W=\dfrac{E}{1.6\times10^{-19}\,}`,
      },
      {
        name: "Planck's constant",
        tex: String.raw`h=6.63\times10^{-34}\ \text{J s}`,
      },
      {
        name: "Handy value",
        tex: String.raw`hc=1240\ \text{eV nm}`,
      },
    ],
  },
  {
    title: "Work Function",
    icon: "photon",
    doodle: "escape",
    formulas: [
      {
        name: "Work function",
        tex: String.raw`\phi_0=h\nu_0`,
      },
      {
        name: "Threshold frequency",
        tex: String.raw`\nu_0=\dfrac{\phi_0}{h}`,
      },
      {
        name: "Threshold wavelength",
        tex: String.raw`\lambda_0=\dfrac{hc}{\phi_0}`,
      },
      {
        name: "Caesium, sodium",
        tex: String.raw`2.14\ \text{eV},\ 2.75\ \text{eV}`,
      },
      {
        name: "Platinum",
        tex: String.raw`5.65\ \text{eV}`,
      },
    ],
  },
  {
    title: "Einstein's Equation",
    icon: "photon",
    doodle: "hν splits",
    formulas: [
      {
        name: "The equation",
        tex: String.raw`h\nu=\phi_0+K_{max}`,
      },
      {
        name: "Largest kinetic energy",
        tex: String.raw`K_{max}=h\nu-\phi_0`,
      },
      {
        name: "Frequency from K",
        tex: String.raw`\nu=\dfrac{K_{max}+\phi_0}{h}`,
      },
      {
        name: "Work function",
        tex: String.raw`\phi_0=h\nu-K_{max}`,
      },
      {
        name: "With threshold frequency",
        tex: String.raw`K_{max}=h(\nu-\nu_0)`,
      },
      {
        name: "Frequency from threshold",
        tex: String.raw`\nu=\nu_0+\dfrac{K_{max}}{h}`,
      },
      {
        name: "Threshold from K",
        tex: String.raw`\nu_0=\nu-\dfrac{K_{max}}{h}`,
      },
      {
        name: "With wavelengths",
        tex: String.raw`K_{max}=hc\left(\dfrac{1}{\lambda}-\dfrac{1}{\lambda_0}\right)`,
      },
    ],
  },
  {
    title: "Speed of Electrons",
    icon: "energy",
    doodle: "fastest",
    formulas: [
      {
        name: "Kinetic energy",
        tex: String.raw`K_{max}=\dfrac{1}{2}mv_{max}^{2}`,
      },
      {
        name: "Largest speed",
        tex: String.raw`v_{max}=\sqrt{\dfrac{2K_{max}}{m}}`,
      },
      {
        name: "From the light",
        tex: String.raw`v_{max}=\sqrt{\dfrac{2(h\nu-\phi_0)}{m}}`,
      },
    ],
  },
  {
    title: "Stopping Potential",
    icon: "meter",
    doodle: "eV₀ = K",
    formulas: [
      {
        name: "Energy from stopping potential",
        tex: String.raw`K_{max}=e\,V_0`,
      },
      {
        name: "Stopping potential",
        tex: String.raw`V_0=\dfrac{K_{max}}{e\,}`,
      },
      {
        name: "With frequency",
        tex: String.raw`V_0=\dfrac{h}{e}\nu-\dfrac{\phi_0}{e}`,
      },
      {
        name: "Frequency",
        tex: String.raw`\nu=\dfrac{eV_0+\phi_0}{h}`,
      },
      {
        name: "Work function",
        tex: String.raw`\phi_0=h\nu-eV_0`,
      },
      {
        name: "Same for every intensity",
        tex: String.raw`V_0=\dfrac{h\nu-\phi_0}{e}`,
      },
      {
        name: "Slope of the graph",
        tex: String.raw`\dfrac{h}{e}`,
      },
    ],
  },
  {
    title: "Photocurrent",
    icon: "bulb",
    doodle: "bright",
    formulas: [
      {
        name: "Photocurrent",
        tex: String.raw`I=k\,I_0`,
      },
      {
        name: "Intensity of the light",
        tex: String.raw`I_0=\dfrac{I}{k}`,
      },
      {
        name: "Constant k",
        tex: String.raw`k=\dfrac{I}{I_0}`,
      },
      {
        name: "With plate potential",
        tex: String.raw`I=I_s\left(1-e^{-\left(\frac{V+V_0}{1.5}\right)^{1.3}}\right)`,
      },
      {
        name: "Above the threshold",
        tex: String.raw`I=I_s\ (\nu\geq\nu_0)`,
      },
    ],
  },
  {
    title: "Energy of a Photon",
    icon: "sun",
    doodle: "E = hν",
    formulas: [
      {
        name: "Energy",
        tex: String.raw`E=h\nu`,
      },
      {
        name: "Frequency",
        tex: String.raw`\nu=\dfrac{E}{h\,}`,
      },
      {
        name: "With wavelength",
        tex: String.raw`E=h\nu=\dfrac{hc}{\lambda}`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{hc}{E}`,
      },
      {
        name: "Power of the source",
        tex: String.raw`P=N\,h\nu`,
      },
      {
        name: "Photons per second",
        tex: String.raw`N=\dfrac{P}{h\,\nu}`,
      },
      {
        name: "Frequency from power",
        tex: String.raw`\nu=\dfrac{P}{h\,N}`,
      },
      {
        name: "With wavelength λ",
        tex: String.raw`N=\dfrac{P\lambda}{hc}`,
      },
    ],
  },
  {
    title: "Momentum and Mass",
    icon: "photon",
    doodle: "h/λ",
    formulas: [
      {
        name: "Momentum",
        tex: String.raw`p=\dfrac{h\nu}{c}=\dfrac{h}{\lambda}`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{h}{p}`,
      },
      {
        name: "Mass of a photon",
        tex: String.raw`m=\dfrac{E}{c^2}=\dfrac{h\nu}{c^2}=\dfrac{h}{c\lambda}`,
      },
      {
        name: "Frequency from mass",
        tex: String.raw`\nu=\dfrac{c^{2}m}{h\,}`,
      },
      {
        name: "Mass of a fast particle",
        tex: String.raw`m=\dfrac{m_0}{\sqrt{1-\dfrac{v^2}{c^2}}}`,
      },
      {
        name: "Speed (part of c)",
        tex: String.raw`v/c=\sqrt{1-\left(\dfrac{m_0}{m}\right)^2}`,
      },
      {
        name: "Rest mass",
        tex: String.raw`m_0=m\sqrt{1-(v/c)^2}`,
      },
    ],
  },
  {
    title: "De Broglie Waves",
    icon: "matterwave",
    doodle: "λ = h/p",
    formulas: [
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{h}{mv}`,
      },
      {
        name: "Speed",
        tex: String.raw`v=\dfrac{h}{\lambda\,m}`,
      },
      {
        name: "Mass",
        tex: String.raw`m=\dfrac{h}{\lambda\,v}`,
      },
      {
        name: "With momentum",
        tex: String.raw`\lambda=\dfrac{h}{p}`,
      },
      {
        name: "Momentum",
        tex: String.raw`p=\dfrac{h}{\lambda}`,
      },
      {
        name: "With kinetic energy",
        tex: String.raw`\lambda=\dfrac{h}{\sqrt{2mK}}`,
      },
      {
        name: "Charge after a voltage",
        tex: String.raw`\lambda=\dfrac{h}{\sqrt{2mqV}}`,
      },
      {
        name: "Electron",
        tex: String.raw`\lambda=\dfrac{1.227}{\sqrt V}\ \text{nm}`,
      },
    ],
  },
  {
    title: "Three Cases",
    icon: "levels",
    doodle: "ν and ν₀",
    formulas: [
      {
        name: "Below the threshold",
        tex: String.raw`\nu<\nu_0:\ \text{no electrons}`,
      },
      {
        name: "At the threshold",
        tex: String.raw`\nu=\nu_0:\ K_{max}=0`,
      },
      {
        name: "Above the threshold",
        tex: String.raw`\nu>\nu_0:\ K_{max}>0`,
      },
      {
        name: "Time delay",
        tex: String.raw`\text{none, about }10^{-9}\ \text{s}`,
      },
    ],
  },
];
