import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Electric Charge",
    icon: "charges",
    doodle: "q = ne",
    formulas: [
      {
        name: "Charge",
        tex: String.raw`Q=I\,t`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{Q}{I}`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{Q}{t}`,
      },
      {
        name: "Quantisation",
        tex: String.raw`q=ne`,
      },
      {
        name: "Number of electrons",
        tex: String.raw`n=\dfrac{q}{e\,}`,
      },
      {
        name: "Total charge",
        tex: String.raw`q=q_1+q_2+\dots+q_n`,
      },
      {
        name: "Basic charge",
        tex: String.raw`e=1.6\times10^{-19}\ \text{C}`,
      },
      {
        name: "Electrons in 1 C",
        tex: String.raw`6.25\times10^{18}`,
      },
    ],
  },
  {
    title: "Units of Charge",
    icon: "ruler",
    doodle: "coulomb",
    formulas: [
      {
        name: "Coulomb and esu",
        tex: String.raw`1\ \text{C}=3\times10^{9}\ \text{stat coulomb}`,
        wide: true,
      },
      {
        name: "In stat coulomb (q in nC)",
        tex: String.raw`Q=3\,q`,
      },
      {
        name: "In nC (Q in stat coulomb)",
        tex: String.raw`q=\dfrac{Q}{3\,}`,
      },
      {
        name: "Milli, micro, nano",
        tex: String.raw`10^{-3},\ 10^{-6},\ 10^{-9}\ \text{C}`,
      },
      {
        name: "Dimension",
        tex: String.raw`[AT]`,
      },
    ],
  },
  {
    title: "Coulomb's Law",
    icon: "lightning",
    doodle: "1/r²",
    formulas: [
      {
        name: "Force in vacuum",
        tex: String.raw`F=\dfrac{1}{4\pi\varepsilon_0}\cdot\dfrac{|q_1q_2|}{r^2}`,
      },
      {
        name: "Force",
        tex: String.raw`F=\dfrac{k\,|q_1 q_2|}{r^2}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\sqrt{\dfrac{k\,q_1q_2}{F}}`,
      },
      {
        name: "First charge",
        tex: String.raw`q_1=\dfrac{F\,r^2}{k\,q_2}`,
      },
      {
        name: "Second charge",
        tex: String.raw`q_2=\dfrac{F\,r^2}{k\,q_1}`,
      },
      {
        name: "Constant",
        tex: String.raw`k=\dfrac{1}{4\pi\varepsilon_0}=9\times10^{9}\ \text{N m}^2\,\text{C}^{-2}`,
        wide: true,
      },
      {
        name: "Permittivity",
        tex: String.raw`\varepsilon_0=8.854\times10^{-12}\ \text{C}^2\,\text{N}^{-1}\,\text{m}^{-2}`,
        wide: true,
      },
      {
        name: "Vector form",
        tex: String.raw`\vec F_{21}=\dfrac{1}{4\pi\varepsilon_0}\cdot\dfrac{q_1q_2}{r_{21}^2}\,\hat r_{21}`,
      },
      {
        name: "Newton's third law",
        tex: String.raw`\vec F_{12}=-\vec F_{21}`,
      },
    ],
  },
  {
    title: "Force in a Medium",
    icon: "bulb",
    doodle: "K times",
    formulas: [
      {
        name: "Force in the medium",
        tex: String.raw`F_m=\dfrac{F_0}{K}`,
      },
      {
        name: "Force in vacuum",
        tex: String.raw`F_0=F_m\,K`,
      },
      {
        name: "Dielectric constant",
        tex: String.raw`K=\dfrac{F_0}{F_m}`,
      },
      {
        name: "Permittivity",
        tex: String.raw`\varepsilon=K\varepsilon_0`,
      },
      {
        name: "K from permittivity",
        tex: String.raw`K=\dfrac{\varepsilon}{\varepsilon_0\,}`,
      },
      {
        name: "All together",
        tex: String.raw`K=\varepsilon_r=\dfrac{\varepsilon}{\varepsilon_0}=\dfrac{F_0}{F_m}`,
      },
      {
        name: "Air, water, metal",
        tex: String.raw`K=1.00054,\ 80,\ \infty`,
      },
      {
        name: "Electric and gravity",
        tex: String.raw`\dfrac{F_e}{F_g}=\dfrac{e^2}{4\pi\varepsilon_0\,G\,m_pm_e}=2.4\times10^{39}`,
        wide: true,
      },
    ],
  },
  {
    title: "Adding Forces",
    icon: "vectors",
    doodle: "add up",
    formulas: [
      {
        name: "Resultant force",
        tex: String.raw`F=\sqrt{F_1^2+F_2^2+2F_1F_2\cos\theta}`,
        wide: true,
      },
      {
        name: "Angle between the forces",
        tex: String.raw`\theta=\cos^{-1}\left(\dfrac{F^2-F_1^2-F_2^2}{2F_1F_2}\right)`,
        wide: true,
      },
      {
        name: "Superposition",
        tex: String.raw`\vec F_1=\vec F_{12}+\vec F_{13}+\dots+\vec F_{1N}`,
        wide: true,
      },
      {
        name: "Many charges",
        tex: String.raw`\vec F_1=\dfrac{q_1}{4\pi\varepsilon_0}\sum_{i=2}^{N}\dfrac{q_i}{r_{1i}^2}\,\hat r_{1i}`,
      },
    ],
  },
  {
    title: "Electric Field",
    icon: "fieldlines",
    doodle: "E = F/q",
    formulas: [
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{F}{q_0}`,
      },
      {
        name: "Force on the test charge",
        tex: String.raw`F=E\,q_0`,
      },
      {
        name: "Test charge",
        tex: String.raw`q_0=\dfrac{F}{E}`,
      },
      {
        name: "Field of a point charge",
        tex: String.raw`E=\dfrac{1}{4\pi\varepsilon_0}\cdot\dfrac{q}{r^2}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\sqrt{\dfrac{k\,q}{E}}`,
      },
      {
        name: "Source charge",
        tex: String.raw`q=\dfrac{E\,r^2}{k}`,
      },
      {
        name: "The same with k",
        tex: String.raw`E=\dfrac{k\,q}{r^2}`,
      },
      {
        name: "Many charges",
        tex: String.raw`\vec E=\dfrac{1}{4\pi\varepsilon_0}\sum_{i=1}^{n}\dfrac{q_i}{r_{iP}^2}\,\hat r_{iP}`,
      },
    ],
  },
  {
    title: "Charge Density",
    icon: "wire",
    doodle: "spread",
    formulas: [
      {
        name: "Linear charge density",
        tex: String.raw`\lambda=\dfrac{q}{l}`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\lambda\,l`,
      },
      {
        name: "Length of the wire",
        tex: String.raw`l=\dfrac{q}{\lambda}`,
      },
      {
        name: "Surface charge density",
        tex: String.raw`\sigma=\dfrac{q}{4\pi R^2}`,
      },
      {
        name: "Radius of the sphere",
        tex: String.raw`R=\sqrt{\dfrac{q}{4\pi\sigma}}`,
      },
      {
        name: "Charge of a sphere",
        tex: String.raw`q=4\pi R^2\sigma`,
      },
      {
        name: "Small pieces",
        tex: String.raw`dq=\lambda\,dl=\sigma\,dS=\rho\,dV`,
      },
      {
        name: "Volume density (sphere)",
        tex: String.raw`\rho=\dfrac{q}{\dfrac{4}{3}\pi R^3}`,
      },
      {
        name: "Field of a charged body",
        tex: String.raw`\vec E=\dfrac{1}{4\pi\varepsilon_0}\int\dfrac{dq}{r^2}\,\hat r`,
      },
      {
        name: "Force on a charge",
        tex: String.raw`\vec F=\dfrac{q_0}{4\pi\varepsilon_0}\int\dfrac{dq}{r^2}\,\hat r`,
      },
    ],
  },
  {
    title: "Electric Dipole",
    icon: "dipole",
    doodle: "– to +",
    formulas: [
      {
        name: "Vector",
        tex: String.raw`\vec p=q\times2\vec a`,
      },
      {
        name: "Dipole moment",
        tex: String.raw`p=2a\,q`,
      },
      {
        name: "Distance of the charges",
        tex: String.raw`2a=\dfrac{p}{q}`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{p}{2a}`,
      },
      {
        name: "Field on the axis",
        tex: String.raw`E=\dfrac{2kp\,r}{(r^2-a^2)^2}`,
      },
      {
        name: "p from the axis",
        tex: String.raw`p=\dfrac{E\,(r^2-a^2)^2}{2k\,r}`,
      },
      {
        name: "Axis, far away",
        tex: String.raw`\vec E_{axial}=\dfrac{2k\vec p}{r^3}`,
      },
      {
        name: "Field on the equator",
        tex: String.raw`E=\dfrac{kp}{(r^2+a^2)^{3/2}}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\sqrt{\left(\dfrac{kp}{E}\right)^{2/3}-a^2}`,
      },
      {
        name: "p from the equator",
        tex: String.raw`p=\dfrac{E\,(r^2+a^2)^{3/2}}{k}`,
      },
      {
        name: "Equator, far away",
        tex: String.raw`\vec E_{eq}=-\dfrac{k\vec p}{r^3}`,
      },
      {
        name: "Compare",
        tex: String.raw`E_{axial}=2\,E_{eq}`,
      },
    ],
  },
  {
    title: "Dipole in a Field",
    icon: "compass",
    doodle: "it turns",
    formulas: [
      {
        name: "Torque",
        tex: String.raw`\tau=pE\sin\theta`,
      },
      {
        name: "Angle between p and E",
        tex: String.raw`\theta=\sin^{-1}\left(\dfrac{\tau}{pE}\right)`,
      },
      {
        name: "Dipole moment",
        tex: String.raw`p=\dfrac{\tau}{E\sin\theta}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{\tau}{p\sin\theta}`,
      },
      {
        name: "Vector",
        tex: String.raw`\vec\tau=\vec p\times\vec E`,
      },
      {
        name: "Net force (uniform field)",
        tex: String.raw`q\vec E-q\vec E=0`,
      },
      {
        name: "Stable, unstable",
        tex: String.raw`\theta=0^\circ,\quad\theta=180^\circ`,
      },
    ],
  },
  {
    title: "Flux and Gauss's Law",
    icon: "gauss",
    doodle: "lines",
    formulas: [
      {
        name: "Electric flux",
        tex: String.raw`\phi_E=\vec E\cdot\vec A=EA\cos\theta`,
      },
      {
        name: "Angle between field and area vector",
        tex: String.raw`\theta=\cos^{-1}\left(\dfrac{\phi_E}{EA}\right)`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{\phi_E}{A\cos\theta}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{\phi_E}{E\cos\theta}`,
      },
      {
        name: "Gauss's theorem",
        tex: String.raw`\phi_E=\oint_S \vec E\cdot d\vec S=\dfrac{q}{\varepsilon_0}`,
      },
      {
        name: "Enclosed charge",
        tex: String.raw`q=\varepsilon_0\,\phi_E`,
      },
      {
        name: "Area vector",
        tex: String.raw`d\vec S=dS\,\hat n`,
      },
    ],
  },
  {
    title: "Wire and Sheets",
    icon: "plates",
    doodle: "+ and –",
    formulas: [
      {
        name: "Long wire",
        tex: String.raw`E=\dfrac{\lambda}{2\pi\varepsilon_0\,r}`,
      },
      {
        name: "Linear charge density",
        tex: String.raw`\lambda=2\pi\varepsilon_0\,E\,r`,
      },
      {
        name: "Distance from the wire",
        tex: String.raw`r=\dfrac{\lambda}{2\pi\varepsilon_0\,E}`,
      },
      {
        name: "One sheet",
        tex: String.raw`E=\dfrac{\sigma}{2\varepsilon_0}`,
      },
      {
        name: "Surface charge density",
        tex: String.raw`\sigma=2\varepsilon_0E`,
      },
      {
        name: "Between two sheets",
        tex: String.raw`E=\dfrac{\sigma_1-\sigma_2}{2\varepsilon_0}`,
      },
      {
        name: "Density of sheet 2",
        tex: String.raw`\sigma_2=\sigma_1-2\varepsilon_0E`,
      },
      {
        name: "Density of sheet 1",
        tex: String.raw`\sigma_1=\sigma_2+2\varepsilon_0E`,
      },
      {
        name: "Outside two sheets",
        tex: String.raw`E=\dfrac{\sigma_1+\sigma_2}{2\varepsilon_0}`,
      },
      {
        name: "Between +σ and –σ",
        tex: String.raw`E=\dfrac{\sigma}{\varepsilon_0}`,
      },
    ],
  },
  {
    title: "Shell and Sphere",
    icon: "ripples",
    doodle: "R and r",
    formulas: [
      {
        name: "Outside a shell or sphere",
        tex: String.raw`E=\dfrac{kq}{r^2}\ (r\geq R)`,
      },
      {
        name: "At the surface of a shell",
        tex: String.raw`E=\dfrac{kq}{R^2}=\dfrac{\sigma}{\varepsilon_0}`,
      },
      {
        name: "Inside a shell",
        tex: String.raw`E=0\ (r<R)`,
      },
      {
        name: "Inside a solid sphere",
        tex: String.raw`E=\dfrac{kq\,r}{R^3}\ (r\leq R)`,
      },
      {
        name: "The same with density",
        tex: String.raw`E=\dfrac{\rho r}{3\varepsilon_0}`,
      },
      {
        name: "Distance from the centre",
        tex: String.raw`r=\dfrac{3\varepsilon_0E}{\rho}`,
      },
      {
        name: "Volume density",
        tex: String.raw`\rho=\dfrac{3\varepsilon_0E}{r}`,
      },
    ],
  },
];
