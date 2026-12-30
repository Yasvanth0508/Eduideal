import type { SheetBox } from "@/components/formula-sheet/types";

/**
 * Every formula of the chapter: those of the Formula Studio and those that only
 * the lesson has. After a change, run `npm run sheet:pdf` so that the download
 * shows the same.
 */
export const boxes: SheetBox[] = [
  {
    title: "Plane Mirrors",
    icon: "mirror",
    doodle: "i = r",
    formulas: [
      {
        name: "Law of reflection",
        tex: String.raw`\angle i=\angle r`,
      },
      {
        name: "Number of images",
        tex: String.raw`n=\dfrac{360^\circ}{\theta}-1`,
      },
      {
        name: "Angle between the mirrors",
        tex: String.raw`\theta=\dfrac{360^\circ}{n+1}`,
      },
      {
        name: "Plane mirror",
        tex: String.raw`f=\infty,\quad P=0,\quad m=+1`,
        wide: true,
      },
    ],
  },
  {
    title: "Spherical Mirrors",
    icon: "mirror",
    doodle: "R = 2f",
    formulas: [
      {
        name: "Mirror formula",
        tex: String.raw`\dfrac{1}{f}=\dfrac{1}{v}+\dfrac{1}{u}`,
      },
      {
        name: "Focal length",
        tex: String.raw`f=\dfrac{R}{2}`,
      },
      {
        name: "Radius of curvature",
        tex: String.raw`R=2f`,
      },
      {
        name: "Image distance",
        tex: String.raw`v=\dfrac{uf}{u-f}`,
      },
      {
        name: "Object distance",
        tex: String.raw`u=\dfrac{vf}{v-f}`,
      },
      {
        name: "f from u and v",
        tex: String.raw`f=\dfrac{uv}{u+v}`,
      },
    ],
  },
  {
    title: "Size of the Image",
    icon: "ruler",
    doodle: "h' / h",
    formulas: [
      {
        name: "Mirror",
        tex: String.raw`m=\dfrac{h'}{h}=-\dfrac{v}{u}`,
      },
      {
        name: "Image distance (mirror)",
        tex: String.raw`v=-mu`,
      },
      {
        name: "Object distance (mirror)",
        tex: String.raw`u=-\dfrac{v}{m}`,
      },
      {
        name: "Magnification",
        tex: String.raw`m=\dfrac{h'}{h}`,
      },
      {
        name: "Height of the image",
        tex: String.raw`h'=m\,h`,
      },
      {
        name: "Height of the object",
        tex: String.raw`h=\dfrac{h'}{m}`,
      },
      {
        name: "Speed of the image",
        tex: String.raw`v_i=-m^{2}v_o`,
      },
      {
        name: "Size of the magnification",
        tex: String.raw`m=\sqrt{\dfrac{-v_i}{v_o}}`,
      },
      {
        name: "Speed of the object",
        tex: String.raw`v_o=-\dfrac{v_i}{m^{2}}`,
      },
    ],
  },
  {
    title: "Refractive Index",
    icon: "bend",
    doodle: "c / v",
    formulas: [
      {
        name: "Refractive index",
        tex: String.raw`\mu=\dfrac{c}{v}`,
      },
      {
        name: "Speed of light in the medium",
        tex: String.raw`v=\dfrac{c}{\mu}`,
      },
      {
        name: "Medium 2 to medium 1",
        tex: String.raw`{}_1\mu_2=\dfrac{\mu_2}{\mu_1}`,
      },
      {
        name: "Index of medium 2",
        tex: String.raw`\mu_2={}_1\mu_2\,\mu_1`,
      },
      {
        name: "Index of medium 1",
        tex: String.raw`\mu_1=\dfrac{\mu_2}{{}_1\mu_2}`,
      },
      {
        name: "From the speeds",
        tex: String.raw`{}_1\mu_2=\dfrac{v_1}{v_2}`,
      },
      {
        name: "Speed in medium 1",
        tex: String.raw`v_1={}_1\mu_2\,v_2`,
      },
      {
        name: "Speed in medium 2",
        tex: String.raw`v_2=\dfrac{v_1}{{}_1\mu_2}`,
      },
      {
        name: "Wavelength in the medium",
        tex: String.raw`\lambda_m=\dfrac{\lambda}{\mu}`,
      },
      {
        name: "Wavelength in vacuum",
        tex: String.raw`\lambda=\lambda_m\,\mu`,
      },
      {
        name: "Index from wavelengths",
        tex: String.raw`\mu=\dfrac{\lambda}{\lambda_m}`,
      },
    ],
  },
  {
    title: "Snell's Law",
    icon: "bend",
    doodle: "it bends",
    formulas: [
      {
        name: "Snell's law",
        tex: String.raw`\mu_1\sin i=\mu_2\sin r`,
      },
      {
        name: "Angle of refraction",
        tex: String.raw`r=\sin^{-1}\left(\dfrac{\mu_1\sin i}{\mu_2}\right)`,
      },
      {
        name: "Angle of incidence",
        tex: String.raw`i=\sin^{-1}\left(\dfrac{\mu_2\sin r}{\mu_1}\right)`,
      },
      {
        name: "Index of medium 1",
        tex: String.raw`\mu_1=\dfrac{\mu_2\sin r}{\sin i}`,
      },
      {
        name: "Index of medium 2",
        tex: String.raw`\mu_2=\dfrac{\mu_1\sin i}{\sin r}`,
      },
    ],
  },
  {
    title: "Glass Slab",
    icon: "bend",
    doodle: "shift",
    formulas: [
      {
        name: "Angles",
        tex: String.raw`\angle i=\angle e`,
      },
      {
        name: "Lateral shift",
        tex: String.raw`d=\dfrac{t\,\sin(i-r)}{\cos r},\quad \sin r=\dfrac{\sin i}{\mu}`,
        wide: true,
      },
      {
        name: "Thickness of the slab",
        tex: String.raw`t=\dfrac{d}{\sin i\left(1-\frac{\cos i}{\sqrt{\mu^{2}-\sin^{2}i}}\right)}`,
        wide: true,
      },
      {
        name: "Two layers b and c",
        tex: String.raw`{}^{a}\mu_c={}^{a}\mu_b\,{}^{b}\mu_c`,
      },
      {
        name: "Layer b",
        tex: String.raw`{}^{a}\mu_b=\dfrac{{}^{a}\mu_c}{{}^{b}\mu_c}`,
      },
      {
        name: "Layer c to layer b",
        tex: String.raw`{}^{b}\mu_c=\dfrac{{}^{a}\mu_c}{{}^{a}\mu_b}`,
      },
    ],
  },
  {
    title: "Real & Apparent Depth",
    icon: "eye",
    doodle: "raised",
    formulas: [
      {
        name: "Apparent depth",
        tex: String.raw`y=\dfrac{x}{\mu}`,
      },
      {
        name: "Real depth",
        tex: String.raw`x=y\,\mu`,
      },
      {
        name: "Index of the liquid",
        tex: String.raw`\mu=\dfrac{x}{y}`,
      },
      {
        name: "Normal shift",
        tex: String.raw`d=x\left(1-\dfrac{1}{\mu}\right)`,
      },
      {
        name: "Index from the shift",
        tex: String.raw`\mu=\dfrac{x}{x-d}`,
      },
      {
        name: "Depth from the shift",
        tex: String.raw`x=\dfrac{d}{1-\frac{1}{\mu}}`,
      },
    ],
  },
  {
    title: "Critical Angle",
    icon: "bend",
    doodle: "TIR",
    formulas: [
      {
        name: "Critical angle",
        tex: String.raw`i_c=\sin^{-1}\left(\dfrac{\mu_r}{\mu_d}\right)`,
      },
      {
        name: "Denser medium",
        tex: String.raw`\mu_d=\dfrac{\mu_r}{\sin i_c}`,
      },
      {
        name: "Rarer medium",
        tex: String.raw`\mu_r=\mu_d\sin i_c`,
      },
      {
        name: "Rarer medium is air",
        tex: String.raw`\sin i_c=\dfrac{1}{\mu}`,
      },
      {
        name: "Total internal reflection",
        tex: String.raw`i>i_c\ \text{(dense to rare)}`,
      },
      {
        name: "Glass, water, diamond",
        tex: String.raw`41^\circ,\ 49^\circ,\ 24^\circ`,
      },
    ],
  },
  {
    title: "Curved Surface",
    icon: "lens",
    doodle: "one side",
    formulas: [
      {
        name: "Formula",
        tex: String.raw`\dfrac{\mu_2}{v}-\dfrac{\mu_1}{u}=\dfrac{\mu_2-\mu_1}{R}`,
      },
      {
        name: "Image distance",
        tex: String.raw`v=\dfrac{\mu_2}{\frac{\mu_2-\mu_1}{R}+\frac{\mu_1}{u}}`,
      },
      {
        name: "Object distance",
        tex: String.raw`u=\dfrac{\mu_1}{\frac{\mu_2}{v}-\frac{\mu_2-\mu_1}{R}}`,
      },
      {
        name: "Radius of curvature",
        tex: String.raw`R=\dfrac{\mu_2-\mu_1}{\frac{\mu_2}{v}-\frac{\mu_1}{u}}`,
      },
    ],
  },
  {
    title: "Lens Maker's Formula",
    icon: "lens",
    doodle: "R₁, R₂",
    formulas: [
      {
        name: "Formula",
        tex: String.raw`\dfrac{1}{f}=(\mu-1)\left(\dfrac{1}{R_1}-\dfrac{1}{R_2}\right)`,
        wide: true,
      },
      {
        name: "Focal length",
        tex: String.raw`f=\dfrac{1}{(\mu-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)}`,
      },
      {
        name: "Index of the lens",
        tex: String.raw`\mu=1+\dfrac{1}{f\left(\frac{1}{R_1}-\frac{1}{R_2}\right)}`,
      },
      {
        name: "First radius",
        tex: String.raw`R_1=\dfrac{1}{\frac{1}{f(\mu-1)}+\frac{1}{R_2}}`,
      },
      {
        name: "Second radius",
        tex: String.raw`R_2=\dfrac{1}{\frac{1}{R_1}-\frac{1}{f(\mu-1)}}`,
      },
    ],
  },
  {
    title: "Lens Formula",
    icon: "lens",
    doodle: "1/f",
    formulas: [
      {
        name: "Lens formula",
        tex: String.raw`\dfrac{1}{f}=\dfrac{1}{v}-\dfrac{1}{u}`,
      },
      {
        name: "Image distance",
        tex: String.raw`v=\dfrac{uf}{u+f}`,
      },
      {
        name: "Object distance",
        tex: String.raw`u=\dfrac{vf}{f-v}`,
      },
      {
        name: "Focal length",
        tex: String.raw`f=\dfrac{uv}{u-v}`,
      },
      {
        name: "Magnification",
        tex: String.raw`m=\dfrac{h'}{h}=\dfrac{v}{u}`,
      },
      {
        name: "Image distance from m",
        tex: String.raw`v=m\,u`,
      },
      {
        name: "Object distance from m",
        tex: String.raw`u=\dfrac{v}{m}`,
      },
    ],
  },
  {
    title: "Power of Lenses",
    icon: "lens",
    doodle: "dioptre",
    formulas: [
      {
        name: "Power",
        tex: String.raw`P=\dfrac{1}{f}`,
      },
      {
        name: "Focal length",
        tex: String.raw`f=\dfrac{1}{P}`,
      },
      {
        name: "Two lenses",
        tex: String.raw`\dfrac{1}{f}=\dfrac{1}{f_1}+\dfrac{1}{f_2}`,
      },
      {
        name: "Focal length together",
        tex: String.raw`f=\dfrac{f_1f_2}{f_1+f_2}`,
      },
      {
        name: "Focal length of lens 1",
        tex: String.raw`f_1=\dfrac{ff_2}{f_2-f}`,
      },
      {
        name: "Focal length of lens 2",
        tex: String.raw`f_2=\dfrac{ff_1}{f_1-f}`,
      },
      {
        name: "Power together",
        tex: String.raw`P=P_1+P_2`,
      },
      {
        name: "Power of lens 1",
        tex: String.raw`P_1=P-P_2`,
      },
      {
        name: "Power of lens 2",
        tex: String.raw`P_2=P-P_1`,
      },
      {
        name: "Magnification together",
        tex: String.raw`m=m_1m_2`,
      },
    ],
  },
  {
    title: "Prism",
    icon: "spectrum",
    doodle: "δ least",
    formulas: [
      {
        name: "Angle of the prism",
        tex: String.raw`A=r_1+r_2`,
      },
      {
        name: "Angle at the first face",
        tex: String.raw`r_1=A-r_2`,
      },
      {
        name: "Angle at the second face",
        tex: String.raw`r_2=A-r_1`,
      },
      {
        name: "Angle of deviation",
        tex: String.raw`\delta=i_1+i_2-A`,
      },
      {
        name: "Angle of incidence",
        tex: String.raw`i_1=\delta+A-i_2`,
      },
      {
        name: "Angle of emergence",
        tex: String.raw`i_2=\delta+A-i_1`,
      },
      {
        name: "A from the angles",
        tex: String.raw`A=i_1+i_2-\delta`,
      },
      {
        name: "At least deviation",
        tex: String.raw`i_1=i_2,\ r_1=r_2=\dfrac{A}{2}`,
      },
      {
        name: "Refractive index",
        tex: String.raw`\mu=\dfrac{\sin\left(\frac{A+\delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}`,
      },
      {
        name: "Minimum deviation",
        tex: String.raw`\delta_m=2\sin^{-1}\left(\mu\sin\dfrac{A}{2}\right)-A`,
        wide: true,
      },
      {
        name: "A from μ",
        tex: String.raw`A=2\tan^{-1}\left(\dfrac{\sin\frac{\delta_m}{2}}{\mu-\cos\frac{\delta_m}{2}}\right)`,
        wide: true,
      },
      {
        name: "Thin prism",
        tex: String.raw`\delta=A(\mu-1)`,
      },
      {
        name: "A of a thin prism",
        tex: String.raw`A=\dfrac{\delta}{(\mu-1)}`,
      },
      {
        name: "Refractive index minus 1",
        tex: String.raw`(\mu-1)=\dfrac{\delta}{A}`,
      },
    ],
  },
  {
    title: "Dispersion",
    icon: "spectrum",
    doodle: "VIBGYOR",
    formulas: [
      {
        name: "Cauchy's formula",
        tex: String.raw`\mu=A+\dfrac{B}{\lambda^{2}}`,
      },
      {
        name: "Wavelength",
        tex: String.raw`\lambda=\sqrt{\dfrac{B}{\mu-A}}`,
      },
      {
        name: "Constant B",
        tex: String.raw`B=(\mu-A)\lambda^{2}`,
      },
      {
        name: "Angular dispersion",
        tex: String.raw`\theta=\delta_V-\delta_R=A(\mu_V-\mu_R)`,
        wide: true,
      },
      {
        name: "Angle of the prism",
        tex: String.raw`A=\dfrac{\theta}{\mu_V-\mu_R}`,
      },
      {
        name: "Index for violet",
        tex: String.raw`\mu_V=\mu_R+\dfrac{\theta}{A}`,
      },
      {
        name: "Index for red",
        tex: String.raw`\mu_R=\mu_V-\dfrac{\theta}{A}`,
      },
      {
        name: "Dispersive power",
        tex: String.raw`\omega=\dfrac{\mu_V-\mu_R}{\mu-1}`,
      },
      {
        name: "Violet from ω",
        tex: String.raw`\mu_V=\mu_R+\omega(\mu-1)`,
      },
      {
        name: "Red from ω",
        tex: String.raw`\mu_R=\mu_V-\omega(\mu-1)`,
      },
      {
        name: "Yellow (mean)",
        tex: String.raw`\mu=1+\dfrac{\mu_V-\mu_R}{\omega}`,
      },
      {
        name: "From the angles",
        tex: String.raw`\omega=\dfrac{\theta}{\delta}`,
      },
      {
        name: "Dispersion from ω",
        tex: String.raw`\theta=\omega\,\delta`,
      },
      {
        name: "Mean deviation",
        tex: String.raw`\delta=\dfrac{\theta}{\omega}`,
      },
    ],
  },
  {
    title: "Microscopes",
    icon: "microscope",
    doodle: "near",
    formulas: [
      {
        name: "Simple, image at D",
        tex: String.raw`M=1+\dfrac{D}{f}`,
      },
      {
        name: "f (image at D)",
        tex: String.raw`f=\dfrac{D}{M-1}`,
      },
      {
        name: "Simple, image at infinity",
        tex: String.raw`M=\dfrac{D}{f}`,
      },
      {
        name: "f (at infinity)",
        tex: String.raw`f=\dfrac{D}{M}`,
      },
      {
        name: "Compound, image at D",
        tex: String.raw`M=\dfrac{v_o}{u_o}\left(1+\dfrac{D}{f_e}\right)`,
      },
      {
        name: "Eyepiece (at D)",
        tex: String.raw`f_e=\dfrac{D}{\frac{Mu_o}{v_o}-1}`,
      },
      {
        name: "Image distance (at D)",
        tex: String.raw`v_o=\dfrac{Mu_o}{1+\frac{D}{f_e}}`,
      },
      {
        name: "Object distance (at D)",
        tex: String.raw`u_o=\dfrac{v_o}{M}\left(1+\dfrac{D}{f_e}\right)`,
      },
      {
        name: "Compound, at infinity",
        tex: String.raw`M=\dfrac{v_o}{u_o}\times\dfrac{D}{f_e}`,
      },
      {
        name: "Eyepiece (at infinity)",
        tex: String.raw`f_e=\dfrac{v_oD}{u_oM}`,
      },
      {
        name: "Image distance (at infinity)",
        tex: String.raw`v_o=\dfrac{Mu_of_e}{D}`,
      },
      {
        name: "Object distance (at infinity)",
        tex: String.raw`u_o=\dfrac{v_oD}{Mf_e}`,
      },
    ],
  },
  {
    title: "Telescope",
    icon: "telescope",
    doodle: "far",
    formulas: [
      {
        name: "Image at D",
        tex: String.raw`M=\dfrac{f_o}{f_e}\left(1+\dfrac{f_e}{D}\right)`,
      },
      {
        name: "Eyepiece (at D)",
        tex: String.raw`f_e=\dfrac{f_o}{M-\frac{f_o}{D}}`,
      },
      {
        name: "Objective (at D)",
        tex: String.raw`f_o=\dfrac{Mf_e}{1+\frac{f_e}{D}}`,
      },
      {
        name: "Image at infinity",
        tex: String.raw`M=\dfrac{f_o}{f_e}`,
      },
      {
        name: "Objective (at infinity)",
        tex: String.raw`f_o=M\,f_e`,
      },
      {
        name: "Eyepiece (at infinity)",
        tex: String.raw`f_e=\dfrac{f_o}{M}`,
      },
      {
        name: "Length",
        tex: String.raw`L=f_o+f_e`,
      },
      {
        name: "Objective from L",
        tex: String.raw`f_o=L-f_e`,
      },
      {
        name: "Eyepiece from L",
        tex: String.raw`f_e=L-f_o`,
      },
    ],
  },
];
