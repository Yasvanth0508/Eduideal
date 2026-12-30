import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Magnetic Field",
    icon: "compass",
    doodle: "tesla",
    formulas: [
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{F}{m}`,
      },
      {
        name: "Force on a pole",
        tex: String.raw`F=B\,m`,
      },
      {
        name: "Pole strength",
        tex: String.raw`m=\dfrac{F}{B}`,
      },
      {
        name: "Field in gauss (T in tesla)",
        tex: String.raw`G=10^{4}\,T`,
      },
      {
        name: "Field in tesla (G in gauss)",
        tex: String.raw`T=\dfrac{G}{10^{4}\,}`,
      },
      {
        name: "Constant",
        tex: String.raw`\mu_0=4\pi\times10^{-7}\ \text{T m A}^{-1}`,
      },
      {
        name: "Dimension of B",
        tex: String.raw`[MT^{-2}A^{-1}]`,
      },
      {
        name: "Dimension of μ₀",
        tex: String.raw`[MLT^{-2}A^{-2}]`,
      },
    ],
  },
  {
    title: "Biot–Savart Law",
    icon: "wire",
    doodle: "small dl",
    formulas: [
      {
        name: "Field of the element",
        tex: String.raw`dB=\dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl\sin\theta}{r^{2}}`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{4\pi}{\mu_0}\,\dfrac{dB\,r^{2}}{dl\sin\theta}`,
      },
      {
        name: "Length of the element",
        tex: String.raw`dl=\dfrac{4\pi}{\mu_0}\,\dfrac{dB\,r^{2}}{I\sin\theta}`,
      },
      {
        name: "Distance",
        tex: String.raw`r=\sqrt{\dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl\sin\theta}{dB}}`,
      },
      {
        name: "Vector form",
        tex: String.raw`d\vec B=\dfrac{\mu_0}{4\pi}\cdot\dfrac{I\,(d\vec l\times\vec r)}{r^3}`,
      },
    ],
  },
  {
    title: "Straight Wire",
    icon: "wire",
    doodle: "circles",
    formulas: [
      {
        name: "Wire of finite length",
        tex: String.raw`B=\dfrac{\mu_0}{4\pi}\,\dfrac{I}{a}\left[\sin\phi_1+\sin\phi_2\right]`,
        wide: true,
      },
      {
        name: "Distance",
        tex: String.raw`a=\dfrac{\mu_0}{4\pi}\,\dfrac{I}{B}\left[\sin\phi_1+\sin\phi_2\right]`,
        wide: true,
      },
      {
        name: "Its current",
        tex: String.raw`I=\dfrac{4\pi}{\mu_0}\,\dfrac{Ba}{\sin\phi_1+\sin\phi_2}`,
      },
      {
        name: "Long wire",
        tex: String.raw`B=\dfrac{\mu_0I}{2\pi r}`,
      },
      {
        name: "Distance (long wire)",
        tex: String.raw`r=\dfrac{\mu_0I}{2\pi B}`,
      },
      {
        name: "Current (long wire)",
        tex: String.raw`I=\dfrac{2\pi rB}{\mu_0}`,
      },
    ],
  },
  {
    title: "Current Loop",
    icon: "coil",
    doodle: "centre",
    formulas: [
      {
        name: "Centre of N turns",
        tex: String.raw`B=\dfrac{\mu_0NI}{2r}`,
      },
      {
        name: "Radius",
        tex: String.raw`r=\dfrac{\mu_0NI}{2B}`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{2rB}{\mu_0N}`,
      },
      {
        name: "Centre of one turn",
        tex: String.raw`B=\dfrac{\mu_0I}{2r}`,
      },
      {
        name: "On the axis, radius a",
        tex: String.raw`B=\dfrac{\mu_0Ia^{2}}{2(a^{2}+r^{2})^{3/2}}`,
      },
      {
        name: "Current from the axis field",
        tex: String.raw`I=\dfrac{2B(a^{2}+r^{2})^{3/2}}{\mu_0a^{2}}`,
      },
    ],
  },
  {
    title: "Ampère's Law",
    icon: "circle",
    doodle: "go round",
    formulas: [
      {
        name: "Line integral",
        tex: String.raw`\oint \vec B\cdot d\vec l=\mu_0\,I`,
      },
      {
        name: "Current",
        tex: String.raw`I=\dfrac{\oint \vec B\cdot d\vec l}{\mu_0\,}`,
      },
      {
        name: "Hollow cylinder",
        tex: String.raw`B=\begin{cases}0&r<R\\[14pt]\dfrac{\mu_0I}{2\pi r}&r\ge R\end{cases}`,
      },
      {
        name: "Solid cylinder",
        tex: String.raw`B=\begin{cases}\dfrac{\mu_0Ir}{2\pi R^{2}}&r\le R\\[14pt]\dfrac{\mu_0I}{2\pi r}&r>R\end{cases}`,
      },
      {
        name: "Its current",
        tex: String.raw`I=\begin{cases}\dfrac{2\pi R^{2}B}{\mu_0r}&r\le R\\[14pt]\dfrac{2\pi rB}{\mu_0}&r>R\end{cases}`,
      },
      {
        name: "At the surface",
        tex: String.raw`B=\dfrac{\mu_0I}{2\pi R}`,
      },
    ],
  },
  {
    title: "Solenoid and Toroid",
    icon: "coil",
    doodle: "μ₀ni",
    formulas: [
      {
        name: "Solenoid",
        tex: String.raw`B=\mu_0ni`,
      },
      {
        name: "Current",
        tex: String.raw`i=\dfrac{B}{\mu_0n}`,
      },
      {
        name: "Turns per metre",
        tex: String.raw`n=\dfrac{B}{\mu_0i}`,
      },
      {
        name: "End of a solenoid",
        tex: String.raw`B=\dfrac{1}{2}\mu_0ni`,
      },
      {
        name: "Toroid",
        tex: String.raw`B=\mu_0ni=\dfrac{\mu_0Ni}{2\pi r}`,
      },
      {
        name: "Current in a toroid",
        tex: String.raw`i=\dfrac{2\pi rB}{\mu_0N}`,
      },
      {
        name: "Mean radius",
        tex: String.raw`r=\dfrac{\mu_0Ni}{2\pi B}`,
      },
    ],
  },
  {
    title: "Force on a Charge",
    icon: "circle",
    doodle: "F ⊥ v",
    formulas: [
      {
        name: "Force",
        tex: String.raw`F=qBv\sin\theta`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{F}{Bv\sin\theta}`,
      },
      {
        name: "Speed",
        tex: String.raw`v=\dfrac{F}{qB\sin\theta}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{F}{qv\sin\theta}`,
      },
      {
        name: "Vector form",
        tex: String.raw`\vec F=q(\vec v\times\vec B)`,
      },
      {
        name: "Momentum",
        tex: String.raw`p=\sqrt{2mqV}`,
      },
      {
        name: "Accelerating voltage",
        tex: String.raw`V=\dfrac{p^{2}}{2mq}`,
      },
      {
        name: "Mass",
        tex: String.raw`m=\dfrac{p^{2}}{2qV}`,
      },
      {
        name: "Charge (momentum after a voltage)",
        tex: String.raw`q=\dfrac{p^{2}}{2mV}`,
      },
      {
        name: "With kinetic energy",
        tex: String.raw`p=\sqrt{2mK}`,
      },
    ],
  },
  {
    title: "Lorentz Force",
    icon: "vectors",
    doodle: "E and B",
    formulas: [
      {
        name: "Vector form",
        tex: String.raw`\vec F=q\left[\vec E+(\vec v\times\vec B)\right]`,
      },
      {
        name: "Total force",
        tex: String.raw`F=q(E-vB)`,
      },
      {
        name: "Speed",
        tex: String.raw`v=\dfrac{E-\frac{F}{q}}{B}`,
      },
      {
        name: "Electric field",
        tex: String.raw`E=\dfrac{F}{q}+vB`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{E-\frac{F}{q}}{v}`,
      },
      {
        name: "Selected speed",
        tex: String.raw`v=\dfrac{E}{B}`,
      },
      {
        name: "E for the filter",
        tex: String.raw`E=v\,B`,
      },
      {
        name: "B for the filter",
        tex: String.raw`B=\dfrac{E}{v}`,
      },
    ],
  },
  {
    title: "Circle in a Field",
    icon: "circle",
    doodle: "round",
    formulas: [
      {
        name: "Radius",
        tex: String.raw`r=\dfrac{mv\sin\theta}{qB}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{mv\sin\theta}{qr}`,
      },
      {
        name: "Speed",
        tex: String.raw`v=\dfrac{qBr}{m\sin\theta}`,
      },
      {
        name: "Mass",
        tex: String.raw`m=\dfrac{qBr}{v\sin\theta}`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{mv\sin\theta}{Br}`,
      },
      {
        name: "Time period",
        tex: String.raw`T=\dfrac{2\pi m}{qB}`,
      },
      {
        name: "B from the period",
        tex: String.raw`B=\dfrac{2\pi m}{qT}`,
      },
      {
        name: "m from the period",
        tex: String.raw`m=\dfrac{qBT}{2\pi}`,
      },
      {
        name: "q from the period",
        tex: String.raw`q=\dfrac{2\pi m}{BT}`,
      },
      {
        name: "Frequency",
        tex: String.raw`\nu=\dfrac{qB}{2\pi m}`,
      },
    ],
  },
  {
    title: "Spin and Helix",
    icon: "phasor",
    doodle: "spiral",
    formulas: [
      {
        name: "Angular frequency",
        tex: String.raw`\omega=\dfrac{qB}{m}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{m\omega}{q}`,
      },
      {
        name: "Mass",
        tex: String.raw`m=\dfrac{qB}{\omega}`,
      },
      {
        name: "Charge",
        tex: String.raw`q=\dfrac{m\omega}{B}`,
      },
      {
        name: "Pitch",
        tex: String.raw`p=\dfrac{2\pi mv\cos\theta}{qB}`,
      },
      {
        name: "Angle between v and B",
        tex: String.raw`\theta=\cos^{-1}\left(\dfrac{pqB}{2\pi mv}\right)`,
      },
      {
        name: "Speed",
        tex: String.raw`v=\dfrac{pqB}{2\pi m\cos\theta}`,
      },
      {
        name: "B from the pitch",
        tex: String.raw`B=\dfrac{2\pi mv\cos\theta}{pq}`,
      },
    ],
  },
  {
    title: "Force on a Wire",
    icon: "magnet",
    doodle: "BIL",
    formulas: [
      {
        name: "Force",
        tex: String.raw`F=iBL\sin\theta`,
      },
      {
        name: "Current",
        tex: String.raw`i=\dfrac{F}{BL\sin\theta}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{F}{iL\sin\theta}`,
      },
      {
        name: "Length in the field",
        tex: String.raw`L=\dfrac{F}{iB\sin\theta}`,
      },
      {
        name: "Vector form",
        tex: String.raw`\vec F=i(\vec L\times\vec B)`,
      },
      {
        name: "Force per metre",
        tex: String.raw`f=\dfrac{\mu_0}{2\pi}\,\dfrac{i_1i_2}{r}`,
      },
      {
        name: "Distance of the wires",
        tex: String.raw`r=\dfrac{\mu_0}{2\pi}\,\dfrac{i_1i_2}{f}`,
      },
      {
        name: "First current",
        tex: String.raw`i_1=\dfrac{2\pi}{\mu_0}\,\dfrac{fr}{i_2}`,
      },
      {
        name: "Second current",
        tex: String.raw`i_2=\dfrac{2\pi}{\mu_0}\,\dfrac{fr}{i_1}`,
      },
      {
        name: "Same or opposite currents",
        tex: String.raw`\text{same: attract},\quad\text{opposite: repel}`,
        wide: true,
      },
    ],
  },
  {
    title: "Coil in a Field",
    icon: "loop",
    doodle: "turns",
    formulas: [
      {
        name: "Torque",
        tex: String.raw`\tau=mB\sin\theta=NiAB\sin\theta`,
        wide: true,
      },
      {
        name: "Current",
        tex: String.raw`i=\dfrac{\tau}{NAB\sin\theta}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{\tau}{NiA\sin\theta}`,
      },
      {
        name: "Area",
        tex: String.raw`A=\dfrac{\tau}{NiB\sin\theta}`,
      },
      {
        name: "Vector form",
        tex: String.raw`\vec\tau=\vec m\times\vec B`,
      },
      {
        name: "Magnetic moment",
        tex: String.raw`m=NiA`,
      },
      {
        name: "Current from m",
        tex: String.raw`i=\dfrac{m}{NA}`,
      },
      {
        name: "Area from m",
        tex: String.raw`A=\dfrac{m}{Ni}`,
      },
    ],
  },
  {
    title: "Galvanometer",
    icon: "meter",
    doodle: "φ and i",
    formulas: [
      {
        name: "Deflection",
        tex: String.raw`\phi=\dfrac{NAB}{K}\,i`,
      },
      {
        name: "Current",
        tex: String.raw`i=\dfrac{K\phi}{NAB}`,
      },
      {
        name: "Magnetic field",
        tex: String.raw`B=\dfrac{K\phi}{NAi}`,
      },
      {
        name: "Torsional constant",
        tex: String.raw`K=\dfrac{NABi}{\phi}`,
      },
      {
        name: "Current sensitivity",
        tex: String.raw`S_I=\dfrac{\phi}{i}=\dfrac{NAB}{K}`,
      },
      {
        name: "Voltage sensitivity",
        tex: String.raw`S_V=\dfrac{NAB}{KR}`,
      },
      {
        name: "Resistance of the coil",
        tex: String.raw`R=\dfrac{NAB}{KS_V}`,
      },
      {
        name: "B from sensitivity",
        tex: String.raw`B=\dfrac{S_VKR}{NA}`,
      },
    ],
  },
  {
    title: "Ammeter & Voltmeter",
    icon: "meter",
    doodle: "add R",
    formulas: [
      {
        name: "Shunt (parallel)",
        tex: String.raw`S=\left(\dfrac{i_g}{i-i_g}\right)G`,
      },
      {
        name: "Range of the ammeter",
        tex: String.raw`i=i_g\left(1+\dfrac{G}{S}\right)`,
      },
      {
        name: "G from the shunt",
        tex: String.raw`G=\dfrac{(i-i_g)S}{i_g}`,
      },
      {
        name: "Full-scale current (ammeter)",
        tex: String.raw`i_g=\dfrac{iS}{G+S}`,
      },
      {
        name: "Resistance of the ammeter",
        tex: String.raw`R_A=\dfrac{GS}{G+S}`,
      },
      {
        name: "Shunt from the total",
        tex: String.raw`S=\dfrac{GR_A}{G-R_A}`,
      },
      {
        name: "G from the total",
        tex: String.raw`G=\dfrac{SR_A}{S-R_A}`,
      },
      {
        name: "Voltmeter: series R",
        tex: String.raw`R=\dfrac{V}{i_g}-G`,
      },
      {
        name: "Range of the voltmeter",
        tex: String.raw`V=i_g(R+G)`,
      },
      {
        name: "Full-scale current (voltmeter)",
        tex: String.raw`i_g=\dfrac{V}{R+G}`,
      },
      {
        name: "G for a voltmeter",
        tex: String.raw`G=\dfrac{V}{i_g}-R`,
      },
    ],
  },
];
