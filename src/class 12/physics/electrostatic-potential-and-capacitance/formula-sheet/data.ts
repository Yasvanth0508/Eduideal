import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Potential",
    icon: "potential",
    doodle: "V = W/q",
    formulas: [
      {
        name: "Potential",
        tex: String.raw`V=\dfrac{W}{q}`,
      },
      {
        name: "Work",
        tex: String.raw`W=V\,q`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{W}{V}`,
      },
      {
        name: "Potential difference",
        tex: String.raw`V_{AB}=V_A-V_B`,
      },
      {
        name: "Potential at A",
        tex: String.raw`V_A=V_{AB}+V_B`,
      },
      {
        name: "Potential at B",
        tex: String.raw`V_B=V_A-V_{AB}`,
      },
      {
        name: "Point charge",
        tex: String.raw`V=\dfrac{1}{4\pi\varepsilon_0}\cdot\dfrac{q}{r}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\dfrac{kq}{V}`,
      },
      {
        name: "Source charge",
        tex: String.raw`q=\dfrac{Vr}{k}`,
      },
      {
        name: "Unit",
        tex: String.raw`1\ \text{V}=1\ \text{J C}^{-1}`,
      },
    ],
  },
  {
    title: "Potential of a Dipole",
    icon: "dipole",
    doodle: "1/r²",
    formulas: [
      {
        name: "On the axis",
        tex: String.raw`V=\dfrac{kp}{x^{2}}`,
      },
      {
        name: "Distance x",
        tex: String.raw`x=\sqrt{\dfrac{kp}{V}}`,
      },
      {
        name: "p from the axis",
        tex: String.raw`p=\dfrac{Vx^{2}}{k}`,
      },
      {
        name: "On the equator",
        tex: String.raw`V=0`,
      },
      {
        name: "In any direction",
        tex: String.raw`V=\dfrac{kp\cos\theta}{r^{2}}`,
      },
      {
        name: "Angle from the dipole moment",
        tex: String.raw`\theta=\cos^{-1}\left(\dfrac{Vr^{2}}{kp}\right)`,
      },
      {
        name: "p in any direction",
        tex: String.raw`p=\dfrac{Vr^{2}}{k\cos\theta}`,
      },
      {
        name: "Distance r",
        tex: String.raw`r=\sqrt{\dfrac{kp\cos\theta}{V}}`,
      },
    ],
  },
  {
    title: "Many Charges & Field",
    icon: "energy",
    doodle: "slope",
    formulas: [
      {
        name: "Total potential",
        tex: String.raw`V=k\sum\dfrac{q_i}{r_i}`,
      },
      {
        name: "First charge",
        tex: String.raw`q_1=r_1\left(\dfrac{V}{k}-\dfrac{q_2}{r_2}-\dfrac{q_3}{r_3}\right)`,
      },
      {
        name: "N charges",
        tex: String.raw`V=k\sum_{i=1}^{N}\dfrac{q_i}{r_i}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=-\dfrac{dV}{dr}`,
      },
      {
        name: "Change of potential",
        tex: String.raw`\Delta V=-E\,\Delta r`,
      },
      {
        name: "Step along the field",
        tex: String.raw`\Delta r=-\dfrac{\Delta V}{E}`,
      },
      {
        name: "Field that changes",
        tex: String.raw`\Delta V=-\int_{r_1}^{r_2}\vec E\cdot d\vec r`,
      },
      {
        name: "Components",
        tex: String.raw`E_x=-\dfrac{\partial V}{\partial x},\ E_y=-\dfrac{\partial V}{\partial y},\ E_z=-\dfrac{\partial V}{\partial z}`,
        wide: true,
      },
    ],
  },
  {
    title: "Charged Spheres",
    icon: "ripples",
    doodle: "in or out",
    formulas: [
      {
        name: "Conducting sphere",
        tex: String.raw`V=\begin{cases}\dfrac{kQ}{R}&r\le R\\[14pt]\dfrac{kQ}{r}&r>R\end{cases}`,
      },
      {
        name: "Its charge",
        tex: String.raw`Q=\begin{cases}\dfrac{VR}{k}&r\le R\\[14pt]\dfrac{Vr}{k}&r>R\end{cases}`,
      },
      {
        name: "Solid insulating sphere",
        tex: String.raw`V=\begin{cases}\dfrac{kQ}{2R}\left(3-\dfrac{r^{2}}{R^{2}}\right)&r\le R\\[14pt]\dfrac{kQ}{r}&r>R\end{cases}`,
        wide: true,
      },
      {
        name: "Its charge (insulating)",
        tex: String.raw`Q=\begin{cases}\dfrac{2VR^{3}}{k\left(3R^{2}-r^{2}\right)}&r\le R\\[14pt]\dfrac{Vr}{k}&r>R\end{cases}`,
        wide: true,
      },
      {
        name: "Centre of the solid sphere",
        tex: String.raw`V_C=\dfrac{3}{2}V_S`,
      },
    ],
  },
  {
    title: "Potential Energy",
    icon: "charges",
    doodle: "pairs",
    formulas: [
      {
        name: "Two charges",
        tex: String.raw`U=\dfrac{kq_1q_2}{r_{12}}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\dfrac{kq_1q_2}{U}`,
      },
      {
        name: "First charge",
        tex: String.raw`q_1=\dfrac{Ur}{kq_2}`,
      },
      {
        name: "Second charge",
        tex: String.raw`q_2=\dfrac{Ur}{kq_1}`,
      },
      {
        name: "Three charges",
        tex: String.raw`U=k\left(\dfrac{q_1q_2}{r_{12}}+\dfrac{q_2q_3}{r_{23}}+\dfrac{q_1q_3}{r_{13}}\right)`,
        wide: true,
      },
      {
        name: "N charges",
        tex: String.raw`U=\dfrac{1}{2}k\sum_{i=1}^{N}\sum_{j\neq i}\dfrac{q_iq_j}{r_{ij}}`,
      },
      {
        name: "Two charges in an outside field",
        tex: String.raw`U=q_1V_1+q_2V_2+\dfrac{kq_1q_2}{r}`,
        wide: true,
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
        name: "Dipole moment",
        tex: String.raw`p=\dfrac{\tau}{E\sin\theta}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{\tau}{p\sin\theta}`,
      },
      {
        name: "Potential energy",
        tex: String.raw`U=-pE\cos\theta`,
      },
      {
        name: "Angle with the field",
        tex: String.raw`\theta=\cos^{-1}\left(-\dfrac{U}{pE}\right)`,
      },
      {
        name: "p from energy",
        tex: String.raw`p=-\dfrac{U}{E\cos\theta}`,
      },
      {
        name: "E from energy",
        tex: String.raw`E=-\dfrac{U}{p\cos\theta}`,
      },
      {
        name: "Work",
        tex: String.raw`W=pE(\cos\theta_1-\cos\theta_2)`,
      },
      {
        name: "p from work",
        tex: String.raw`p=\dfrac{W}{E(\cos\theta_1-\cos\theta_2)}`,
      },
      {
        name: "E from work",
        tex: String.raw`E=\dfrac{W}{p(\cos\theta_1-\cos\theta_2)}`,
      },
      {
        name: "Lowest and highest energy",
        tex: String.raw`-pE\ (0^\circ),\quad+pE\ (180^\circ)`,
      },
    ],
  },
  {
    title: "Capacitance",
    icon: "plates",
    doodle: "Q = CV",
    formulas: [
      {
        name: "Charge",
        tex: String.raw`Q=CV`,
      },
      {
        name: "Potential difference",
        tex: String.raw`V=\dfrac{Q}{C}`,
      },
      {
        name: "Capacitance",
        tex: String.raw`C=\dfrac{Q}{V}`,
      },
      {
        name: "Sphere",
        tex: String.raw`C=4\pi\varepsilon_0\,R`,
      },
      {
        name: "Radius",
        tex: String.raw`R=\dfrac{C}{4\pi\varepsilon_0\,}`,
      },
      {
        name: "Parallel plates",
        tex: String.raw`C=\dfrac{\varepsilon_0A}{d}`,
      },
      {
        name: "Distance between plates",
        tex: String.raw`d=\dfrac{\varepsilon_0A}{C}`,
      },
      {
        name: "Plate area",
        tex: String.raw`A=\dfrac{Cd}{\varepsilon_0}`,
      },
    ],
  },
  {
    title: "Slab in a Capacitor",
    icon: "battery",
    doodle: "K inside",
    formulas: [
      {
        name: "Slab of thickness t",
        tex: String.raw`C=\dfrac{A\varepsilon_0}{\left[(d-t)+\dfrac{t}{K}\right]}`,
      },
      {
        name: "Thickness of the slab",
        tex: String.raw`t=\dfrac{d-\frac{\varepsilon_0A}{C}}{1-\frac{1}{K}}`,
      },
      {
        name: "Distance between plates",
        tex: String.raw`d=\dfrac{\varepsilon_0A}{C}+t-\dfrac{t}{K}`,
      },
      {
        name: "Plate area",
        tex: String.raw`A=\dfrac{C}{\varepsilon_0}\left[(d-t)+\dfrac{t}{K}\right]`,
      },
      {
        name: "Fully filled",
        tex: String.raw`C=\dfrac{K\varepsilon_0A}{d}`,
      },
      {
        name: "Several slabs",
        tex: String.raw`C=\dfrac{\varepsilon_0A}{d-(t_1+t_2+t_3)+\frac{t_1}{K_1}+\frac{t_2}{K_2}+\frac{t_3}{K_3}}`,
        wide: true,
      },
      {
        name: "New capacitance",
        tex: String.raw`C_2=C_1K\dfrac{d_1}{d_2}`,
      },
      {
        name: "Dielectric constant",
        tex: String.raw`K=\dfrac{C_2d_2}{C_1d_1}`,
      },
      {
        name: "Capacitance with air",
        tex: String.raw`C_1=\dfrac{C_2d_2}{Kd_1}`,
      },
      {
        name: "New gap",
        tex: String.raw`d_2=\dfrac{C_1Kd_1}{C_2}`,
      },
    ],
  },
  {
    title: "Series and Parallel",
    icon: "bridge",
    doodle: "join",
    formulas: [
      {
        name: "In series",
        tex: String.raw`\dfrac{1}{C_s}=\dfrac{1}{C_1}+\dfrac{1}{C_2}+\dfrac{1}{C_3}`,
      },
      {
        name: "Total in series",
        tex: String.raw`C_s=\left(\dfrac{1}{C_1}+\dfrac{1}{C_2}+\dfrac{1}{C_3}\right)^{-1}`,
        wide: true,
      },
      {
        name: "One of them (series)",
        tex: String.raw`C_1=\left(\dfrac{1}{C_s}-\dfrac{1}{C_2}-\dfrac{1}{C_3}\right)^{-1}`,
        wide: true,
      },
      {
        name: "Total in parallel",
        tex: String.raw`C_{eq}=C_1+C_2+C_3`,
      },
      {
        name: "One of them (parallel)",
        tex: String.raw`C_1=C_{eq}-C_2-C_3`,
      },
      {
        name: "Same in series, in parallel",
        tex: String.raw`Q\ \text{in series},\quad V\ \text{in parallel}`,
        wide: true,
      },
    ],
  },
  {
    title: "Energy of a Capacitor",
    icon: "lightning",
    doodle: "½CV²",
    formulas: [
      {
        name: "Energy",
        tex: String.raw`U=\dfrac{1}{2}CV^{2}`,
      },
      {
        name: "Potential difference",
        tex: String.raw`V=\sqrt{\dfrac{2U}{C}}`,
      },
      {
        name: "Capacitance from U and V",
        tex: String.raw`C=\dfrac{2U}{V^{2}}`,
      },
      {
        name: "With Q and V",
        tex: String.raw`U=\dfrac{1}{2}QV`,
      },
      {
        name: "With Q and C",
        tex: String.raw`U=\dfrac{Q^{2}}{2C}`,
      },
      {
        name: "Charge",
        tex: String.raw`Q=\sqrt{2UC}`,
      },
      {
        name: "Capacitance from U and Q",
        tex: String.raw`C=\dfrac{Q^{2}}{2U}`,
      },
      {
        name: "Energy density",
        tex: String.raw`u=\dfrac{1}{2}\varepsilon_0E^{2}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\sqrt{\dfrac{2u}{\varepsilon_0}}`,
      },
    ],
  },
  {
    title: "Sharing Charge",
    icon: "loop",
    doodle: "same V",
    formulas: [
      {
        name: "Common potential",
        tex: String.raw`V=\dfrac{C_1V_1+C_2V_2}{C_1+C_2}`,
      },
      {
        name: "First potential",
        tex: String.raw`V_1=\dfrac{V(C_1+C_2)-C_2V_2}{C_1}`,
        wide: true,
      },
      {
        name: "Energy lost",
        tex: String.raw`\Delta U=\dfrac{1}{2}\cdot\dfrac{C_1C_2}{C_1+C_2}(V_1-V_2)^{2}`,
        wide: true,
      },
    ],
  },
  {
    title: "Zero Potential",
    icon: "ruler",
    doodle: "V = 0",
    formulas: [
      {
        name: "Point between the charges",
        tex: String.raw`x=\dfrac{q_1\,d}{q_1+|q_2|}`,
      },
      {
        name: "Distance between the charges",
        tex: String.raw`d=\dfrac{x\,(q_1+|q_2|)}{q_1}`,
      },
      {
        name: "Negative charge",
        tex: String.raw`|q_2|=\dfrac{q_1(d-x)}{x}`,
      },
      {
        name: "Point outside",
        tex: String.raw`x=\dfrac{q_1\,d}{q_1-|q_2|}`,
      },
    ],
  },
  {
    title: "Dielectrics",
    icon: "chip",
    doodle: "K = 1 + χ",
    formulas: [
      {
        name: "Polarisation",
        tex: String.raw`P=\varepsilon_0\chi E`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{P}{\varepsilon_0\,\chi}`,
      },
      {
        name: "Electric susceptibility",
        tex: String.raw`\chi=\dfrac{P}{\varepsilon_0\,E}`,
      },
      {
        name: "Field inside",
        tex: String.raw`E=\dfrac{E_0}{K}`,
      },
      {
        name: "Dielectric constant",
        tex: String.raw`K=\dfrac{E_0}{E}`,
      },
      {
        name: "Applied field",
        tex: String.raw`E_0=KE`,
      },
      {
        name: "K and susceptibility",
        tex: String.raw`K=1+\chi`,
      },
      {
        name: "Susceptibility from K",
        tex: String.raw`\chi=K-1`,
      },
    ],
  },
  {
    title: "Breakdown",
    icon: "lightning",
    doodle: "spark!",
    formulas: [
      {
        name: "Largest voltage",
        tex: String.raw`V_{max}=E_{max}\,d`,
      },
      {
        name: "Thickness",
        tex: String.raw`d=\dfrac{V_{max}}{E_{max}}`,
      },
      {
        name: "Dielectric strength",
        tex: String.raw`E_{max}=\dfrac{V_{max}}{d}`,
      },
      {
        name: "Field inside a conductor",
        tex: String.raw`E=0`,
      },
      {
        name: "At its surface",
        tex: String.raw`E=\dfrac{\sigma}{\varepsilon_0}`,
      },
    ],
  },
];
