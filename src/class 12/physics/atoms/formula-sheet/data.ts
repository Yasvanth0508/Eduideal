import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Atom and Nucleus",
    icon: "atomorbit",
    doodle: "tiny core",
    formulas: [
      {
        name: "Atom to nucleus",
        tex: String.raw`N=\dfrac{D}{d}`,
      },
      {
        name: "Diameter of the atom",
        tex: String.raw`D=N\,d`,
      },
      {
        name: "Diameter of the nucleus",
        tex: String.raw`d=\dfrac{D}{N}`,
      },
      {
        name: "Size of the atom",
        tex: String.raw`10^{-10}\ \text{m}`,
      },
      {
        name: "Size of the nucleus",
        tex: String.raw`10^{-15}\ \text{to}\ 10^{-14}\ \text{m}`,
      },
    ],
  },
  {
    title: "Alpha Scattering",
    icon: "target",
    doodle: "gold foil",
    formulas: [
      {
        name: "Number at the angle θ",
        tex: String.raw`N\propto\dfrac{1}{\sin^4(\theta/2)}`,
      },
      {
        name: "As a power of ten",
        tex: String.raw`\log_{10}N=\log_{10}\dfrac{N_{180}}{\sin^{4}(\theta/2)}`,
        wide: true,
      },
      {
        name: "Closest approach",
        tex: String.raw`\dfrac{1}{2}mv^2=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{2Ze^2}{r_0}`,
      },
      {
        name: "Distance",
        tex: String.raw`r_0=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{2Ze^{2}}{E}`,
      },
      {
        name: "Energy of the α-particle",
        tex: String.raw`E=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{2Ze^{2}}{r_0}`,
      },
      {
        name: "Atomic number",
        tex: String.raw`Z=\dfrac{4\pi\varepsilon_0\,E\,r_0}{2e^{2}}`,
      },
    ],
  },
  {
    title: "Impact Parameter",
    icon: "target",
    doodle: "b and θ",
    formulas: [
      {
        name: "Impact parameter",
        tex: String.raw`b=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Ze^{2}\cot(\theta/2)}{\frac{1}{2}mv^{2}}`,
      },
      {
        name: "Scattering angle",
        tex: String.raw`\theta=2\cot^{-1}\!\left(\dfrac{4\pi\varepsilon_0\,bE}{Ze^{2}}\right)`,
      },
      {
        name: "Energy of the α-particle",
        tex: String.raw`E=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Ze^{2}\cot(\theta/2)}{b}`,
      },
      {
        name: "Atomic number",
        tex: String.raw`Z=\dfrac{4\pi\varepsilon_0\,bE\tan(\theta/2)}{e^{2}}`,
      },
      {
        name: "Impact parameter (scattering angle)",
        tex: String.raw`b=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Ze^{2}\cot(\theta/2)}{E}`,
      },
      {
        name: "Head-on, far away",
        tex: String.raw`b=0:\ 180^\circ,\quad b\ \text{large}:\ 0^\circ`,
        wide: true,
      },
    ],
  },
  {
    title: "Electron in Orbit",
    icon: "circle",
    doodle: "pulled in",
    formulas: [
      {
        name: "Balance",
        tex: String.raw`\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{e^2}{r^2}=\dfrac{mv^2}{r}`,
      },
      {
        name: "Force on the electron",
        tex: String.raw`F=\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{e^{2}}{r^{2}}`,
      },
      {
        name: "Radius from the force",
        tex: String.raw`r=\sqrt{\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{e^{2}}{F}}`,
      },
      {
        name: "Radius from the velocity",
        tex: String.raw`r=\dfrac{e^{2}}{4\pi\varepsilon_0\,mv^{2}}`,
      },
      {
        name: "Velocity of the electron",
        tex: String.raw`v=\dfrac{e}{\sqrt{4\pi\varepsilon_0\,mr}}`,
      },
      {
        name: "Frequency of rotation",
        tex: String.raw`\nu=\dfrac{e}{2\pi\sqrt{4\pi\varepsilon_0\,m\,r^{3}}}`,
      },
      {
        name: "Radius of the path",
        tex: String.raw`r=\left(\dfrac{e^{2}}{16\pi^{3}\varepsilon_0\,m\,\nu^{2}}\right)^{1/3}`,
      },
    ],
  },
  {
    title: "Energy in Orbit",
    icon: "energy",
    doodle: "E < 0",
    formulas: [
      {
        name: "Kinetic energy",
        tex: String.raw`K=\dfrac{e^{2}}{8\pi\varepsilon_0\,r}`,
      },
      {
        name: "Radius from K",
        tex: String.raw`r=\dfrac{e^{2}}{8\pi\varepsilon_0\,K}`,
      },
      {
        name: "Potential energy",
        tex: String.raw`U=-\dfrac{e^{2}}{4\pi\varepsilon_0\,r}`,
      },
      {
        name: "Radius from U",
        tex: String.raw`r=-\dfrac{e^{2}}{4\pi\varepsilon_0\,U}`,
      },
      {
        name: "Total energy",
        tex: String.raw`E=-\dfrac{e^{2}}{8\pi\varepsilon_0\,r}`,
      },
      {
        name: "Radius from E",
        tex: String.raw`r=-\dfrac{e^{2}}{8\pi\varepsilon_0\,E}`,
      },
      {
        name: "All three",
        tex: String.raw`\text{T.E.}=\dfrac{\text{P.E.}}{2}=-\text{K.E.}`,
      },
      {
        name: "Potential from total",
        tex: String.raw`\text{P.E.}=2\times\text{T.E.}`,
      },
    ],
  },
  {
    title: "Bohr's Postulates",
    icon: "atomorbit",
    doodle: "nh / 2π",
    formulas: [
      {
        name: "Angular momentum rule",
        tex: String.raw`mvr=\dfrac{nh}{2\pi}`,
      },
      {
        name: "Angular momentum",
        tex: String.raw`L=\dfrac{hn}{2\pi }`,
      },
      {
        name: "Orbit number",
        tex: String.raw`n=\dfrac{2\pi L}{h}`,
      },
      {
        name: "Quantum jump",
        tex: String.raw`E_2-E_1=h\nu`,
      },
      {
        name: "Frequency of the light",
        tex: String.raw`\nu=\dfrac{E_2-E_1}{h}`,
      },
      {
        name: "Upper level",
        tex: String.raw`E_2=E_1+h\nu`,
      },
      {
        name: "Lower level",
        tex: String.raw`E_1=E_2-h\nu`,
      },
    ],
  },
  {
    title: "Radius and Waves",
    icon: "matterwave",
    doodle: "0.529 Å",
    formulas: [
      {
        name: "Radius of the orbit",
        tex: String.raw`r=0.529\times\dfrac{n^{2}}{Z}\ \text{Å}`,
      },
      {
        name: "Orbit number",
        tex: String.raw`n=\sqrt{\dfrac{rZ}{0.529}}`,
      },
      {
        name: "Atomic number",
        tex: String.raw`Z=0.529\times\dfrac{n^{2}}{r}`,
      },
      {
        name: "Standing wave",
        tex: String.raw`2\pi r=n\lambda`,
      },
      {
        name: "Wavelength of the electron",
        tex: String.raw`\lambda=\dfrac{2\pi r}{n}`,
      },
      {
        name: "Radius from waves",
        tex: String.raw`r=\dfrac{n\lambda}{2\pi}`,
      },
      {
        name: "Number of waves",
        tex: String.raw`n=\dfrac{2\pi r}{\lambda}`,
      },
    ],
  },
  {
    title: "Velocity",
    icon: "energy",
    doodle: "Z / n",
    formulas: [
      {
        name: "Velocity of the electron",
        tex: String.raw`v=2.188\times10^{6}\times\dfrac{Z}{n}\ \text{m/s}`,
        wide: true,
      },
      {
        name: "n (v in 10⁶ m/s)",
        tex: String.raw`n=2.188\times\dfrac{Z}{v}`,
      },
      {
        name: "Z (v in 10⁶ m/s)",
        tex: String.raw`Z=\dfrac{vn}{2.188}`,
      },
      {
        name: "First orbit of hydrogen",
        tex: String.raw`v\approx\dfrac{c}{137}`,
      },
    ],
  },
  {
    title: "Energy Levels",
    icon: "levels",
    doodle: "–13.6 eV",
    formulas: [
      {
        name: "Energy of the electron",
        tex: String.raw`E_n=-13.6\times\dfrac{Z^{2}}{n^{2}}\ \text{eV/atom}`,
        wide: true,
      },
      {
        name: "Orbit number",
        tex: String.raw`n=Z\sqrt{\dfrac{13.6}{-E_n}}`,
      },
      {
        name: "Atomic number",
        tex: String.raw`Z=n\sqrt{\dfrac{-E_n}{13.6}}`,
      },
      {
        name: "From the constants",
        tex: String.raw`E_n=-\dfrac{2\pi^2mK^2Z^2e^4}{n^2h^2}`,
      },
      {
        name: "n = 1, 2, 3",
        tex: String.raw`-13.6,\ -3.40,\ -1.51\ \text{eV}`,
      },
      {
        name: "Ionisation energy",
        tex: String.raw`13.6\,Z^2\ \text{eV}`,
      },
      {
        name: "Excitation energy",
        tex: String.raw`\Delta E=13.6\,Z^{2}\left(1-\dfrac{1}{n^{2}}\right)`,
        wide: true,
      },
      {
        name: "Upper level",
        tex: String.raw`n=\dfrac{1}{\sqrt{1-\frac{\Delta E}{13.6\,Z^{2}}}}`,
      },
    ],
  },
  {
    title: "Spectral Lines",
    icon: "spectrum",
    doodle: "1/λ",
    formulas: [
      {
        name: "Wave number",
        tex: String.raw`\bar\nu=\dfrac{1}{\lambda}=RZ^2\left[\dfrac{1}{n_1^2}-\dfrac{1}{n_2^2}\right]`,
        wide: true,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{1}{R\left[\frac{1}{n_1^{2}}-\frac{1}{n_2^{2}}\right]}`,
      },
      {
        name: "Initial shell",
        tex: String.raw`n_2=\dfrac{1}{\sqrt{\frac{1}{n_1^{2}}-\frac{1}{R\lambda}}}`,
      },
      {
        name: "Final shell",
        tex: String.raw`n_1=\dfrac{1}{\sqrt{\frac{1}{n_2^{2}}+\frac{1}{R\lambda}}}`,
      },
      {
        name: "Number of lines from n",
        tex: String.raw`\dfrac{n(n-1)}{2}`,
      },
    ],
  },
  {
    title: "Lyman: Ultraviolet",
    icon: "spectrum",
    doodle: "to n = 1",
    formulas: [
      {
        name: "Series formula",
        tex: String.raw`\dfrac{1}{\lambda}=R\left[\dfrac{1}{1^2}-\dfrac{1}{n^2}\right]`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{1}{R\left[\frac{1}{1^{2}}-\frac{1}{n^{2}}\right]}`,
      },
      {
        name: "Initial shell",
        tex: String.raw`n=\dfrac{1}{\sqrt{\frac{1}{1^{2}}-\frac{1}{R\lambda}}}`,
      },
    ],
  },
  {
    title: "Balmer: Visible",
    icon: "spectrum",
    doodle: "to n = 2",
    formulas: [
      {
        name: "Series formula",
        tex: String.raw`\dfrac{1}{\lambda}=R\left[\dfrac{1}{2^2}-\dfrac{1}{n^2}\right]`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{1}{R\left[\frac{1}{4}-\frac{1}{n^{2}}\right]}`,
      },
      {
        name: "Initial shell",
        tex: String.raw`n=\dfrac{1}{\sqrt{\frac{1}{4}-\frac{1}{R\lambda}}}`,
      },
    ],
  },
  {
    title: "Paschen: Infrared",
    icon: "spectrum",
    doodle: "to n = 3",
    formulas: [
      {
        name: "Series formula",
        tex: String.raw`\dfrac{1}{\lambda}=R\left[\dfrac{1}{3^2}-\dfrac{1}{n^2}\right]`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{1}{R\left[\frac{1}{3^{2}}-\frac{1}{n^{2}}\right]}`,
      },
      {
        name: "Initial shell",
        tex: String.raw`n=\dfrac{1}{\sqrt{\frac{1}{3^{2}}-\frac{1}{R\lambda}}}`,
      },
    ],
  },
  {
    title: "Brackett: Infrared",
    icon: "spectrum",
    doodle: "to n = 4",
    formulas: [
      {
        name: "Series formula",
        tex: String.raw`\dfrac{1}{\lambda}=R\left[\dfrac{1}{4^2}-\dfrac{1}{n^2}\right]`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{1}{R\left[\frac{1}{4^{2}}-\frac{1}{n^{2}}\right]}`,
      },
      {
        name: "Initial shell",
        tex: String.raw`n=\dfrac{1}{\sqrt{\frac{1}{4^{2}}-\frac{1}{R\lambda}}}`,
      },
    ],
  },
  {
    title: "Pfund: Infrared",
    icon: "spectrum",
    doodle: "to n = 5",
    formulas: [
      {
        name: "Series formula",
        tex: String.raw`\dfrac{1}{\lambda}=R\left[\dfrac{1}{5^2}-\dfrac{1}{n^2}\right]`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\dfrac{1}{R\left[\frac{1}{5^{2}}-\frac{1}{n^{2}}\right]}`,
      },
      {
        name: "Initial shell",
        tex: String.raw`n=\dfrac{1}{\sqrt{\frac{1}{5^{2}}-\frac{1}{R\lambda}}}`,
      },
    ],
  },
  {
    title: "Series Limits",
    icon: "ruler",
    doodle: "n = ∞",
    formulas: [
      {
        name: "Any series",
        tex: String.raw`\lambda_{min}=\dfrac{n_1^2}{R}`,
      },
      {
        name: "Lyman",
        tex: String.raw`912\ \text{Å}`,
      },
      {
        name: "Balmer",
        tex: String.raw`3646\ \text{Å}`,
      },
      {
        name: "Paschen",
        tex: String.raw`8204\ \text{Å}`,
      },
      {
        name: "Brackett",
        tex: String.raw`14584\ \text{Å}`,
      },
      {
        name: "Pfund",
        tex: String.raw`22788\ \text{Å}`,
      },
    ],
  },
];
