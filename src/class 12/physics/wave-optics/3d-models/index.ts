import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const waveOptics3DModels: Model3DItem[] = [
  {
    slug: "stone-in-a-pond",
    poster: "/3d-posters/wave-optics/stone-in-a-pond.webp",
    title: "Ripples in a Quiet Pond",
    category: "1.1 · Wavefront",
    formula: "Same distance → same phase",
    description:
      "Let four ducks ride on one ring of water and see what a wavefront really is.",
    component: dynamic(() => import("./stone-in-a-pond")),
  },
  {
    slug: "three-wavefronts",
    poster: "/3d-posters/wave-optics/three-wavefronts.webp",
    title: "Sphere, Cylinder, Plane",
    category: "1.2–1.5 · Types of wavefront",
    formula: "Source → shape",
    description:
      "Light a point, a line and a very far lamp and compare the wavefronts they make.",
    component: dynamic(() => import("./three-wavefronts")),
  },
  {
    slug: "lens-delays-light",
    poster: "/3d-posters/wave-optics/lens-delays-light.webp",
    title: "The Lens That Delays Light",
    category: "2.1–2.3, 5.4 · Rays and lenses",
    formula: "Plane → spherical",
    description:
      "Send flat waves through a convex lens, a concave lens and a prism.",
    component: dynamic(() => import("./lens-delays-light")),
  },
  {
    slug: "huygens-wavelets",
    poster: "/3d-posters/wave-optics/huygens-wavelets.webp",
    title: "Huygens' Wavelet Machine",
    category: "3.1–3.4 · Huygens principle",
    formula: "r = ct",
    description:
      "Turn every point of a wavefront into a new source and build the next wavefront.",
    component: dynamic(() => import("./huygens-wavelets")),
  },
  {
    slug: "wavefront-hits-mirror",
    poster: "/3d-posters/wave-optics/wavefront-hits-mirror.webp",
    title: "A Wavefront Hits a Mirror",
    category: "4.1–4.2 · Law of reflection",
    formula: "BC = AD → i = r",
    description:
      "Watch wavelets grow from the mirror and prove the law of reflection with two triangles.",
    component: dynamic(() => import("./wavefront-hits-mirror")),
  },
  {
    slug: "mirrors-shape-waves",
    poster: "/3d-posters/wave-optics/mirrors-shape-waves.webp",
    title: "Mirrors That Shape Waves",
    category: "4.3–4.5 · Mirrors",
    formula: "Plane → plane or spherical",
    description:
      "See how flat, hollow and bulging mirrors return the same plane wavefront.",
    component: dynamic(() => import("./mirrors-shape-waves")),
  },
  {
    slug: "wavefront-enters-glass",
    poster: "/3d-posters/wave-optics/wavefront-enters-glass.webp",
    title: "A Wavefront Enters Glass",
    category: "5.1–5.3 · Snell's law",
    formula: "sin i / sin r = v₁/v₂",
    description:
      "Slow down one end of a wavefront, derive Snell's law and reach total reflection.",
    component: dynamic(() => import("./wavefront-enters-glass")),
  },
  {
    slug: "lamps-in-step",
    poster: "/3d-posters/wave-optics/lamps-in-step.webp",
    title: "Two Lamps in Step",
    category: "6.1–6.3 · Coherent sources",
    formula: "Constant phase difference",
    description:
      "Compare two coherent sources with two real lamps, whose fringes wash out.",
    component: dynamic(() => import("./lamps-in-step")),
  },
  {
    slug: "phase-wheels",
    poster: "/3d-posters/wave-optics/phase-wheels.webp",
    title: "Phase Wheels",
    category: "6.4–6.7 · Phase, path and time",
    formula: "Δ = λ/2π × φ",
    description:
      "Turn one wheel behind the other and read phase, path and time difference.",
    component: dynamic(() => import("./phase-wheels")),
  },
  {
    slug: "waves-add-up",
    poster: "/3d-posters/wave-optics/waves-add-up.webp",
    title: "Waves Add Up",
    category: "7.1–7.2 · Superposition",
    formula: "y = y₁ + y₂",
    description:
      "Add two waves point by point, then let two pulses run through each other.",
    component: dynamic(() => import("./waves-add-up")),
  },
  {
    slug: "amplitude-arrows",
    poster: "/3d-posters/wave-optics/amplitude-arrows.webp",
    title: "Arrows for Amplitudes",
    category: "7.3–7.6 · Amplitude and intensity",
    formula: "R² = a² + b² + 2ab cos φ",
    description:
      "Add amplitudes like vectors and see why light plus light can be dark.",
    component: dynamic(() => import("./amplitude-arrows")),
  },
  {
    slug: "light-is-shared",
    poster: "/3d-posters/wave-optics/light-is-shared.webp",
    title: "Light Is Shared, Not Lost",
    category: "8.1 · Energy in interference",
    formula: "Average = 2I₀",
    description:
      "Move light from dark places to bright places without losing any energy.",
    component: dynamic(() => import("./light-is-shared")),
  },
  {
    slug: "quiet-headphones",
    poster: "/3d-posters/wave-optics/quiet-headphones.webp",
    title: "Headphones That Make Silence",
    category: "8.2–8.3 · Types of interference",
    formula: "Sound + sound = silence",
    description:
      "Cancel the noise of an aeroplane with its opposite sound, then double it.",
    component: dynamic(() => import("./quiet-headphones")),
  },
  {
    slug: "youngs-bench",
    poster: "/3d-posters/wave-optics/youngs-bench.webp",
    title: "Young's Double Slit Bench",
    category: "9.1–9.3, 9.6, 9.12, 9.17 · YDSE",
    formula: "β = λD/d",
    description:
      "Build the famous experiment, then change colour, slits and screen.",
    component: dynamic(() => import("./youngs-bench")),
  },
  {
    slug: "crest-meets-crest",
    poster: "/3d-posters/wave-optics/crest-meets-crest.webp",
    title: "Where Crest Meets Crest",
    category: "9.4–9.5 · Superposition of wavefronts",
    formula: "In step → bright",
    description:
      "Follow the points where crests meet crests and see them run into the fringes.",
    component: dynamic(() => import("./crest-meets-crest")),
  },
  {
    slug: "two-paths-to-p",
    poster: "/3d-posters/wave-optics/two-paths-to-p.webp",
    title: "Two Paths to One Point",
    category: "9.7–9.11 · Path difference",
    formula: "BP − AP = xd/D",
    description:
      "Move a point up the screen and count the extra wavelengths of the lower path.",
    component: dynamic(() => import("./two-paths-to-p")),
  },
  {
    slug: "fringe-mountains",
    poster: "/3d-posters/wave-optics/fringe-mountains.webp",
    title: "Mountains of Light",
    category: "9.13–9.16 · Intensity of fringes",
    formula: "I = 4I₀ cos²(φ/2)",
    description:
      "Walk with a light meter over the fringes and make one slit wider than the other.",
    component: dynamic(() => import("./fringe-mountains")),
  },
  {
    slug: "round-the-corner",
    poster: "/3d-posters/wave-optics/round-the-corner.webp",
    title: "Waves Go Round the Corner",
    category: "10.1 · Diffraction",
    formula: "a ≤ λ → strong bending",
    description:
      "Close a harbour gate and learn why we hear round corners but cannot see round them.",
    component: dynamic(() => import("./round-the-corner")),
  },
  {
    slug: "slit-in-parts",
    poster: "/3d-posters/wave-optics/slit-in-parts.webp",
    title: "Cut the Slit into Parts",
    category: "10.2–10.4 · Single slit",
    formula: "a sin θ = nλ → dark",
    description:
      "Divide one slit into halves and thirds and find out which parts cancel.",
    component: dynamic(() => import("./slit-in-parts")),
  },
  {
    slug: "narrow-slit-wide-band",
    poster: "/3d-posters/wave-optics/narrow-slit-wide-band.webp",
    title: "Narrow Slit, Wide Band",
    category: "10.5–10.8 · Central maximum",
    formula: "ω = 2λD/a",
    description:
      "Squeeze a laser beam through a slit and compare it with a double slit.",
    component: dynamic(() => import("./narrow-slit-wide-band")),
  },
];
