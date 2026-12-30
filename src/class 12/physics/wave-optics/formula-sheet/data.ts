import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Huygens' Principle",
    icon: "ripples",
    doodle: "wavelets",
    formulas: [
      {
        name: "Radius of the wavelet",
        tex: String.raw`r=vt=\dfrac{ct}{\mu}`,
      },
      {
        name: "Time",
        tex: String.raw`t=\dfrac{r\,\mu}{c\,}`,
      },
      {
        name: "Index of the medium",
        tex: String.raw`\mu=\dfrac{c\,t}{r}`,
      },
      {
        name: "Reflection: late end",
        tex: String.raw`BC=AC\sin i`,
      },
      {
        name: "Angle of incidence",
        tex: String.raw`i=\sin^{-1}\left(\dfrac{BC}{AC}\right)`,
      },
      {
        name: "Distance on the mirror",
        tex: String.raw`AC=\dfrac{BC}{\sin i}`,
      },
      {
        name: "Reflection",
        tex: String.raw`\angle i=\angle r`,
      },
    ],
  },
  {
    title: "Refraction by Waves",
    icon: "bend",
    doodle: "v₁, v₂",
    formulas: [
      {
        name: "Snell's law",
        tex: String.raw`\dfrac{\sin i}{\sin r}=\dfrac{v_1}{v_2}=\dfrac{\mu_2}{\mu_1}`,
      },
      {
        name: "Angle of refraction",
        tex: String.raw`r=\sin^{-1}\left(\dfrac{v_2\sin i}{v_1}\right)`,
      },
      {
        name: "Angle of incidence",
        tex: String.raw`i=\sin^{-1}\left(\dfrac{v_1\sin r}{v_2}\right)`,
      },
      {
        name: "Speed in medium 1",
        tex: String.raw`v_1=\dfrac{v_2\sin i}{\sin r}`,
      },
      {
        name: "Speed in medium 2",
        tex: String.raw`v_2=\dfrac{v_1\sin r}{\sin i}`,
      },
      {
        name: "Wavelength in medium 2",
        tex: String.raw`\lambda_2=\dfrac{v_2\,\lambda_1}{v_1}`,
      },
      {
        name: "Speed 2 from wavelengths",
        tex: String.raw`v_2=\dfrac{\lambda_2\,v_1}{\lambda_1}`,
      },
      {
        name: "Wavelength in medium 1",
        tex: String.raw`\lambda_1=\dfrac{\lambda_2\,v_1}{v_2}`,
      },
      {
        name: "Speed 1 from wavelengths",
        tex: String.raw`v_1=\dfrac{v_2\,\lambda_1}{\lambda_2}`,
      },
    ],
  },
  {
    title: "Path, Time and Phase",
    icon: "wave",
    doodle: "2π = λ",
    formulas: [
      {
        name: "Path difference",
        tex: String.raw`\Delta=\dfrac{\lambda}{2\pi}\times\phi`,
      },
      {
        name: "Phase difference",
        tex: String.raw`\phi=\dfrac{2\pi\,\Delta}{\lambda}`,
      },
      {
        name: "Wavelength of the light",
        tex: String.raw`\lambda=\dfrac{2\pi\,\Delta}{\phi}`,
      },
      {
        name: "Time difference",
        tex: String.raw`\Delta t=\dfrac{\phi\,T}{2\pi\,}`,
      },
      {
        name: "Phase from time",
        tex: String.raw`\phi=\dfrac{2\pi\,\Delta t}{T}`,
      },
      {
        name: "Time period",
        tex: String.raw`T=\dfrac{2\pi\,\Delta t}{\phi}`,
      },
    ],
  },
  {
    title: "Adding Two Waves",
    icon: "vectors",
    doodle: "a and b",
    formulas: [
      {
        name: "Resultant amplitude",
        tex: String.raw`R=\sqrt{a^2+b^2+2ab\cos\phi}`,
        wide: true,
      },
      {
        name: "Phase difference",
        tex: String.raw`\phi=\cos^{-1}\left(\dfrac{R^2-a^2-b^2}{2ab}\right)`,
        wide: true,
      },
      {
        name: "Direction",
        tex: String.raw`\theta=\tan^{-1}\left(\dfrac{b\sin\phi}{a+b\cos\phi}\right)`,
      },
      {
        name: "Second amplitude",
        tex: String.raw`b=\dfrac{a\sin\theta}{\sin(\phi-\theta)}`,
      },
      {
        name: "Largest, smallest",
        tex: String.raw`R_{max}=a+b,\quad R_{min}=a-b`,
        wide: true,
      },
    ],
  },
  {
    title: "Intensity",
    icon: "sun",
    doodle: "I ∝ a²",
    formulas: [
      {
        name: "Resultant intensity",
        tex: String.raw`I_R=I_1+I_2+2\sqrt{I_1I_2}\,\cos\phi`,
        wide: true,
      },
      {
        name: "Phase difference",
        tex: String.raw`\phi=\cos^{-1}\left(\dfrac{I_R-I_1-I_2}{2\sqrt{I_1I_2}}\right)`,
        wide: true,
      },
      {
        name: "Two equal waves",
        tex: String.raw`I=4I_0\cos^2\dfrac{\phi}{2}`,
      },
      {
        name: "Phase (equal waves)",
        tex: String.raw`\phi=2\cos^{-1}\sqrt{\dfrac{I}{4I_0}}`,
      },
      {
        name: "Intensity of one wave",
        tex: String.raw`I_0=\dfrac{I}{4\cos^2\frac{\phi}{2}}`,
      },
      {
        name: "Largest",
        tex: String.raw`I_{max}=(\sqrt{I_1}+\sqrt{I_2})^2`,
      },
      {
        name: "Smallest",
        tex: String.raw`I_{min}=(\sqrt{I_1}-\sqrt{I_2})^2`,
      },
    ],
  },
  {
    title: "Bright or Dark",
    icon: "slits",
    doodle: "n = 1, 2",
    formulas: [
      {
        name: "Bright: phase",
        tex: String.raw`\phi=2n\pi`,
      },
      {
        name: "Bright: path",
        tex: String.raw`\Delta=n\lambda`,
      },
      {
        name: "Dark: phase",
        tex: String.raw`\phi=(2n-1)\pi`,
      },
      {
        name: "Dark: path",
        tex: String.raw`\Delta=(2n-1)\dfrac{\lambda}{2}`,
      },
    ],
  },
  {
    title: "Double Slit: Fringes",
    icon: "slits",
    doodle: "Young",
    formulas: [
      {
        name: "Path difference",
        tex: String.raw`\Delta=\dfrac{x\,d}{D}`,
      },
      {
        name: "Height on the screen",
        tex: String.raw`x=\dfrac{\Delta\,D}{d}`,
      },
      {
        name: "Distance between the slits",
        tex: String.raw`d=\dfrac{\Delta\,D}{x}`,
      },
      {
        name: "Distance of the screen",
        tex: String.raw`D=\dfrac{x\,d}{\Delta}`,
      },
      {
        name: "Bright fringe",
        tex: String.raw`x_n=\dfrac{n\lambda D}{d}`,
      },
      {
        name: "Its number",
        tex: String.raw`n=\dfrac{x_n\,d}{\lambda\,D}`,
      },
      {
        name: "λ from a bright fringe",
        tex: String.raw`\lambda=\dfrac{x_n\,d}{n\,D}`,
      },
      {
        name: "D from a bright fringe",
        tex: String.raw`D=\dfrac{x_n\,d}{n\,\lambda}`,
      },
      {
        name: "d from a bright fringe",
        tex: String.raw`d=\dfrac{n\,\lambda\,D}{x_n}`,
      },
    ],
  },
  {
    title: "Dark Fringes",
    icon: "slits",
    doodle: "between",
    formulas: [
      {
        name: "Dark fringe",
        tex: String.raw`x_n=(2n-1)\dfrac{\lambda D}{2d}`,
      },
      {
        name: "Its number",
        tex: String.raw`n=\dfrac{x_nd}{\lambda D}+\dfrac{1}{2}`,
      },
      {
        name: "Wavelength of the light",
        tex: String.raw`\lambda=\dfrac{2x_nd}{(2n-1)D}`,
      },
      {
        name: "Distance of the screen",
        tex: String.raw`D=\dfrac{2x_nd}{(2n-1)\lambda}`,
      },
      {
        name: "Distance between the slits",
        tex: String.raw`d=(2n-1)\dfrac{\lambda D}{2x_n}`,
      },
    ],
  },
  {
    title: "Fringe Width",
    icon: "ruler",
    doodle: "β",
    formulas: [
      {
        name: "Fringe width",
        tex: String.raw`\beta=\dfrac{\lambda D}{d}`,
      },
      {
        name: "Wavelength of the light",
        tex: String.raw`\lambda=\dfrac{\beta\,d}{D}`,
      },
      {
        name: "Distance of the screen",
        tex: String.raw`D=\dfrac{\beta\,d}{\lambda}`,
      },
      {
        name: "Distance between the slits",
        tex: String.raw`d=\dfrac{\lambda\,D}{\beta}`,
      },
      {
        name: "Angular width",
        tex: String.raw`\theta=\dfrac{\lambda}{d}`,
      },
      {
        name: "In a liquid",
        tex: String.raw`\beta'=\dfrac{\beta}{\mu}`,
      },
    ],
  },
  {
    title: "Brightness of Fringes",
    icon: "sun",
    doodle: "cos²",
    formulas: [
      {
        name: "Along the screen (max = 1)",
        tex: String.raw`I=\cos^2\dfrac{\pi xd}{\lambda D}`,
      },
      {
        name: "From the path difference",
        tex: String.raw`I=I_{max}\cos^2\dfrac{\pi x}{\lambda}`,
      },
      {
        name: "Path difference",
        tex: String.raw`x=\dfrac{\lambda}{\pi}\cos^{-1}\sqrt{\dfrac{I}{I_{max}}}`,
      },
      {
        name: "Intensity of a bright fringe",
        tex: String.raw`I_{max}=\dfrac{I}{\cos^2\frac{\pi x}{\lambda}}`,
      },
      {
        name: "Ratio of the intensities",
        tex: String.raw`K=\dfrac{I_{max}}{I_{min}}=\left(\dfrac{r+1}{r-1}\right)^2`,
      },
      {
        name: "Ratio of the amplitudes a/b",
        tex: String.raw`r=\dfrac{\sqrt{K}+1}{\sqrt{K}-1}`,
      },
      {
        name: "From the slit widths",
        tex: String.raw`r=\sqrt{\dfrac{\omega_1}{\omega_2}}`,
      },
      {
        name: "Width of the first slit",
        tex: String.raw`\omega_1=r^2\omega_2`,
      },
      {
        name: "Width of the second slit",
        tex: String.raw`\omega_2=\dfrac{\omega_1}{r^2}`,
      },
    ],
  },
  {
    title: "Single Slit: Dark",
    icon: "ripples",
    doodle: "nλ",
    formulas: [
      {
        name: "Dark points",
        tex: String.raw`a\sin\theta=n\lambda`,
      },
      {
        name: "Path difference",
        tex: String.raw`BN=a\sin\theta`,
      },
      {
        name: "Direction on the screen",
        tex: String.raw`\theta=\sin^{-1}\left(\dfrac{BN}{a}\right)`,
      },
      {
        name: "Width of the slit",
        tex: String.raw`a=\dfrac{BN}{\sin\theta}`,
      },
      {
        name: "Direction of the dark point",
        tex: String.raw`\theta=\sin^{-1}\left(\dfrac{n\lambda}{a}\right)`,
      },
      {
        name: "Slit width (dark)",
        tex: String.raw`a=\dfrac{n\lambda}{\sin\theta}`,
      },
      {
        name: "Its number",
        tex: String.raw`n=\dfrac{a\sin\theta}{\lambda}`,
      },
      {
        name: "Wavelength of the light",
        tex: String.raw`\lambda=\dfrac{a\sin\theta}{n}`,
      },
    ],
  },
  {
    title: "Single Slit: Bright",
    icon: "ripples",
    doodle: "(n + ½)λ",
    formulas: [
      {
        name: "Side maxima",
        tex: String.raw`a\sin\theta=(2n+1)\dfrac{\lambda}{2}`,
      },
      {
        name: "Direction of the bright point",
        tex: String.raw`\theta=\sin^{-1}\left(\dfrac{(2n+1)\lambda}{2a}\right)`,
      },
      {
        name: "Width of the slit",
        tex: String.raw`a=\dfrac{(2n+1)\lambda}{2\sin\theta}`,
      },
      {
        name: "Its number",
        tex: String.raw`n=\dfrac{a\sin\theta}{\lambda}-\dfrac{1}{2}`,
      },
      {
        name: "Wavelength of the light",
        tex: String.raw`\lambda=\dfrac{2a\sin\theta}{2n+1}`,
      },
      {
        name: "Brightness (max = 1)",
        tex: String.raw`I=\left(\dfrac{\sin\alpha}{\alpha}\right)^2`,
      },
      {
        name: "with",
        tex: String.raw`\alpha=\dfrac{\pi a\sin\theta}{\lambda}`,
      },
    ],
  },
  {
    title: "Central Maximum",
    icon: "slits",
    doodle: "2 times",
    formulas: [
      {
        name: "Width",
        tex: String.raw`\omega=\dfrac{2\lambda D}{a}`,
      },
      {
        name: "Wavelength of the light",
        tex: String.raw`\lambda=\dfrac{\omega\,a}{2D}`,
      },
      {
        name: "Distance of the screen",
        tex: String.raw`D=\dfrac{\omega\,a}{2\lambda}`,
      },
      {
        name: "Width of the slit",
        tex: String.raw`a=\dfrac{2\lambda\,D}{\omega}`,
      },
      {
        name: "Angular width",
        tex: String.raw`2\theta=\dfrac{2\lambda}{a}`,
      },
      {
        name: "λ from the angle",
        tex: String.raw`\lambda=\dfrac{2\theta\,a}{2}`,
      },
      {
        name: "Slit from the angle",
        tex: String.raw`a=\dfrac{2\lambda}{2\theta}`,
      },
    ],
  },
  {
    title: "Compare",
    icon: "polaroid",
    doodle: "differ",
    formulas: [
      {
        name: "Interference: bands",
        tex: String.raw`\text{all equal width}`,
      },
      {
        name: "Diffraction: bands",
        tex: String.raw`\text{middle one is double}`,
      },
      {
        name: "Interference: bright",
        tex: String.raw`\text{all equally bright}`,
      },
      {
        name: "Diffraction: bright",
        tex: String.raw`\text{gets weaker outwards}`,
      },
    ],
  },
];
