import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Magnetic Moment",
    icon: "bar",
    doodle: "S to N",
    formulas: [
      {
        name: "Dipole moment",
        tex: String.raw`M=m\times2l`,
      },
      {
        name: "Magnetic length",
        tex: String.raw`2l=\dfrac{M}{m}`,
      },
      {
        name: "Pole strength",
        tex: String.raw`m=\dfrac{M}{2l}`,
      },
      {
        name: "Vector",
        tex: String.raw`\vec M=m\times2\vec l`,
      },
      {
        name: "From the bar length",
        tex: String.raw`2l=\dfrac{5}{6}\,L`,
      },
      {
        name: "Length of the bar",
        tex: String.raw`L=\dfrac{6}{5}\times2l`,
      },
      {
        name: "Moment of a loop",
        tex: String.raw`M=I\,A`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{M}{A}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{M}{I}`,
      },
    ],
  },
  {
    title: "Force Between Poles",
    icon: "magnet",
    doodle: "1/r²",
    formulas: [
      {
        name: "Force",
        tex: String.raw`F=\dfrac{\mu_0}{4\pi}\,\dfrac{m\,m_0}{r^{2}}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\sqrt{\dfrac{\mu_0}{4\pi}\,\dfrac{m\,m_0}{F}}`,
      },
      {
        name: "Pole strength",
        tex: String.raw`m=\dfrac{4\pi}{\mu_0}\,\dfrac{Fr^{2}}{m_0}`,
      },
      {
        name: "Second pole strength",
        tex: String.raw`m_0=\dfrac{4\pi}{\mu_0}\,\dfrac{Fr^{2}}{m}`,
      },
      {
        name: "Field of one pole",
        tex: String.raw`B=\dfrac{\mu_0\,m}{4\pi\,r^{2}}`,
      },
      {
        name: "Distance (one pole)",
        tex: String.raw`r=\sqrt{\dfrac{\mu_0m}{4\pi B}}`,
      },
      {
        name: "Pole strength from B",
        tex: String.raw`m=\dfrac{4\pi r^{2}B}{\mu_0}`,
      },
    ],
  },
  {
    title: "Field on the Axis",
    icon: "bar",
    doodle: "2M",
    formulas: [
      {
        name: "Short magnet",
        tex: String.raw`B=\dfrac{\mu_0}{4\pi}\,\dfrac{2M}{r^{3}}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\left(\dfrac{\mu_0}{4\pi}\,\dfrac{2M}{B}\right)^{1/3}`,
      },
      {
        name: "Magnetic moment",
        tex: String.raw`M=\dfrac{4\pi}{\mu_0}\,\dfrac{Br^{3}}{2}`,
      },
      {
        name: "Long magnet",
        tex: String.raw`B=\dfrac{\mu_0}{4\pi}\,\dfrac{2Mr}{(r^{2}-l^{2})^{2}}`,
      },
      {
        name: "Its moment",
        tex: String.raw`M=\dfrac{4\pi}{\mu_0}\,\dfrac{B(r^{2}-l^{2})^{2}}{2r}`,
      },
    ],
  },
  {
    title: "Field on the Equator",
    icon: "bar",
    doodle: "half",
    formulas: [
      {
        name: "Long magnet",
        tex: String.raw`B=\dfrac{\mu_0}{4\pi}\,\dfrac{M}{(r^{2}+l^{2})^{3/2}}`,
      },
      {
        name: "Magnetic moment",
        tex: String.raw`M=\dfrac{4\pi}{\mu_0}\,B(r^{2}+l^{2})^{3/2}`,
      },
      {
        name: "Short magnet",
        tex: String.raw`B=\dfrac{\mu_0}{4\pi}\,\dfrac{M}{r^{3}}`,
      },
      {
        name: "Compare",
        tex: String.raw`B_{axial}=2\,B_{eq}`,
      },
    ],
  },
  {
    title: "Magnet in a Field",
    icon: "compass",
    doodle: "it turns",
    formulas: [
      {
        name: "Torque",
        tex: String.raw`\tau=MB\sin\theta`,
      },
      {
        name: "Magnetic moment",
        tex: String.raw`M=\dfrac{\tau}{B\sin\theta}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{\tau}{M\sin\theta}`,
      },
      {
        name: "Vector form",
        tex: String.raw`\vec\tau=\vec M\times\vec B`,
      },
      {
        name: "Largest torque (90°)",
        tex: String.raw`\tau=MB`,
      },
    ],
  },
  {
    title: "Energy of a Magnet",
    icon: "energy",
    doodle: "angle",
    formulas: [
      {
        name: "Potential energy",
        tex: String.raw`U=-MB\cos\theta`,
      },
      {
        name: "Angle between M and B",
        tex: String.raw`\theta=\cos^{-1}\left(-\dfrac{U}{MB}\right)`,
      },
      {
        name: "M from energy",
        tex: String.raw`M=-\dfrac{U}{B\cos\theta}`,
      },
      {
        name: "B from energy",
        tex: String.raw`B=-\dfrac{U}{M\cos\theta}`,
      },
      {
        name: "Work",
        tex: String.raw`W=MB(\cos\theta_1-\cos\theta_2)`,
        wide: true,
      },
      {
        name: "M from work",
        tex: String.raw`M=\dfrac{W}{B(\cos\theta_1-\cos\theta_2)}`,
      },
      {
        name: "B from work",
        tex: String.raw`B=\dfrac{W}{M(\cos\theta_1-\cos\theta_2)}`,
      },
      {
        name: "Lowest, highest",
        tex: String.raw`-MB\ (0^\circ),\ +MB\ (180^\circ)`,
        wide: true,
      },
    ],
  },
  {
    title: "Gauss's Law",
    icon: "gauss",
    doodle: "always 0",
    formulas: [
      {
        name: "Magnetic flux",
        tex: String.raw`\phi_m=\oint\vec B\cdot d\vec S=0`,
      },
      {
        name: "Meaning",
        tex: String.raw`\text{no single pole exists}`,
      },
    ],
  },
  {
    title: "Earth's Field",
    icon: "earth",
    doodle: "dip",
    formulas: [
      {
        name: "Horizontal part",
        tex: String.raw`H=R\cos\delta`,
      },
      {
        name: "Angle of dip",
        tex: String.raw`\delta=\cos^{-1}\left(\dfrac{H}{R}\right)`,
      },
      {
        name: "Total field from H",
        tex: String.raw`R=\dfrac{H}{\cos\delta}`,
      },
      {
        name: "Dip from V and H",
        tex: String.raw`\delta=\tan^{-1}\left(\dfrac{V}{H}\right)`,
      },
      {
        name: "Vertical part",
        tex: String.raw`V=H\tan\delta`,
      },
      {
        name: "Horizontal part from V",
        tex: String.raw`H=\dfrac{V}{\tan\delta}`,
      },
      {
        name: "Total field",
        tex: String.raw`R=\sqrt{H^{2}+V^{2}}`,
      },
      {
        name: "Horizontal part from R",
        tex: String.raw`H=\sqrt{R^{2}-V^{2}}`,
      },
      {
        name: "Vertical part from R",
        tex: String.raw`V=\sqrt{R^{2}-H^{2}}`,
      },
      {
        name: "Vertical part from the dip",
        tex: String.raw`V=R\sin\delta`,
      },
    ],
  },
  {
    title: "Permeability",
    icon: "coil",
    doodle: "μ",
    formulas: [
      {
        name: "Permeability",
        tex: String.raw`\mu=\dfrac{B}{H}`,
      },
      {
        name: "Field in the material",
        tex: String.raw`B=\mu\,H`,
      },
      {
        name: "Magnetising intensity H",
        tex: String.raw`H=\dfrac{B}{\mu}`,
      },
      {
        name: "Relative permeability",
        tex: String.raw`\mu_r=\dfrac{B}{B_0}`,
      },
      {
        name: "Field from relative permeability",
        tex: String.raw`B=\mu_rB_0`,
      },
      {
        name: "Field in vacuum",
        tex: String.raw`B_0=\dfrac{B}{\mu_r}`,
      },
      {
        name: "With vacuum",
        tex: String.raw`\mu_r=\dfrac{\mu}{\mu_0}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{F}{q\,v}`,
      },
      {
        name: "Force",
        tex: String.raw`F=B\,q\,v`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{F}{B\,v}`,
      },
      {
        name: "Speed",
        tex: String.raw`v=\dfrac{F}{B\,q}`,
      },
    ],
  },
  {
    title: "H and Magnetisation",
    icon: "magnet",
    doodle: "H, I, B",
    formulas: [
      {
        name: "H of a coil",
        tex: String.raw`H=n\,I`,
      },
      {
        name: "Turns per metre",
        tex: String.raw`n=\dfrac{H}{I}`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{H}{n}`,
      },
      {
        name: "Field in the core",
        tex: String.raw`B=\mu H=\mu_0\mu_rH`,
      },
      {
        name: "H from B",
        tex: String.raw`H=\dfrac{B}{\mu_0\mu_r}`,
      },
      {
        name: "Relative permeability",
        tex: String.raw`\mu_r=\dfrac{B}{\mu_0H}`,
      },
      {
        name: "Magnetisation",
        tex: String.raw`I=\dfrac{M}{V}`,
      },
      {
        name: "Magnetic moment",
        tex: String.raw`M=I\,V`,
      },
      {
        name: "Volume",
        tex: String.raw`V=\dfrac{M}{I}`,
      },
      {
        name: "With pole strength",
        tex: String.raw`I=\dfrac{m}{A}`,
      },
      {
        name: "Total field",
        tex: String.raw`B=\mu_0(H+I)`,
      },
      {
        name: "I from B and H",
        tex: String.raw`I=\dfrac{B}{\mu_0}-H`,
      },
      {
        name: "H from B and I",
        tex: String.raw`H=\dfrac{B}{\mu_0}-I`,
      },
    ],
  },
  {
    title: "Susceptibility",
    icon: "resonance",
    doodle: "χ = I/H",
    formulas: [
      {
        name: "Susceptibility",
        tex: String.raw`\chi_m=\dfrac{I}{H}`,
      },
      {
        name: "Magnetisation",
        tex: String.raw`I=\chi_mH`,
      },
      {
        name: "Magnetising intensity",
        tex: String.raw`H=\dfrac{I}{\chi_m}`,
      },
      {
        name: "Relative permeability",
        tex: String.raw`\mu_r=1+\chi_m`,
      },
      {
        name: "Susceptibility from permeability",
        tex: String.raw`\chi_m=\mu_r-1`,
      },
      {
        name: "Curie's law",
        tex: String.raw`\chi_m=\dfrac{C}{T}`,
      },
      {
        name: "Temperature",
        tex: String.raw`T=\dfrac{C}{\chi_m}`,
      },
      {
        name: "Curie constant",
        tex: String.raw`C=\chi_mT`,
      },
    ],
  },
  {
    title: "Materials and Hysteresis",
    icon: "magnet",
    doodle: "iron",
    formulas: [
      {
        name: "Diamagnetic",
        tex: String.raw`\mu_r<1,\ \chi<0`,
      },
      {
        name: "Paramagnetic",
        tex: String.raw`\mu_r>1,\ \chi>0\ \text{small}`,
      },
      {
        name: "Ferromagnetic",
        tex: String.raw`\mu_r\gg1,\ \chi\gg1`,
      },
      {
        name: "Shape of the loop",
        tex: String.raw`B=B_s\tanh\left(\dfrac{H+H_c}{w}\right)`,
      },
    ],
  },
];
