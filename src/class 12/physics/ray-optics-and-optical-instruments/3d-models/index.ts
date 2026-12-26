import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const rayOptics3DModels: Model3DItem[] = [
  {
    slug: "light-beams",
    poster: "/3d-posters/ray-optics-and-optical-instruments/light-beams.webp",
    title: "Rays and Beams of Light",
    category: "1.1–1.4 · Light",
    formula: "Ray → beam",
    description:
      "Spread a bundle of rays or bring it together, then hide the sun and lose the moon.",
    component: dynamic(() => import("./light-beams")),
  },
  {
    slug: "real-or-virtual",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/real-or-virtual.webp",
    title: "Real Image or Virtual Image?",
    category: "1.5 · Images",
    formula: "Do the rays really meet?",
    description:
      "Catch one image on a screen and find out why the other can never be caught.",
    component: dynamic(() => import("./real-or-virtual")),
  },
  {
    slug: "laser-and-mirror",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/laser-and-mirror.webp",
    title: "Laser and Mirror",
    category: "2.1–2.3 · Reflection",
    formula: "∠i = ∠r",
    description:
      "Turn a laser round a mirror, test both laws and then make the surface rough.",
    component: dynamic(() => import("./laser-and-mirror")),
  },
  {
    slug: "mirror-twin",
    poster: "/3d-posters/ray-optics-and-optical-instruments/mirror-twin.webp",
    title: "Your Twin in the Mirror",
    category: "2.4 · Plane mirror",
    formula: "Image distance = object distance",
    description:
      "A toy meets its mirror twin: same size, same distance, but the other hand is up.",
    component: dynamic(() => import("./mirror-twin")),
  },
  {
    slug: "kaleidoscope",
    poster: "/3d-posters/ray-optics-and-optical-instruments/kaleidoscope.webp",
    title: "Mirrors at an Angle",
    category: "2.5 · Inclined mirrors",
    formula: "n = 360°/θ − 1",
    description:
      "Close two mirrors like a book, count the candles and build a kaleidoscope.",
    component: dynamic(() => import("./kaleidoscope")),
  },
  {
    slug: "mirror-from-sphere",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/mirror-from-sphere.webp",
    title: "Mirrors Cut from a Sphere",
    category: "3.1–3.7 · Spherical mirrors",
    formula: "R = 2f",
    description:
      "Cut both mirrors from one hollow sphere and find their focus and signs.",
    component: dynamic(() => import("./mirror-from-sphere")),
  },
  {
    slug: "mirror-bench",
    poster: "/3d-posters/ray-optics-and-optical-instruments/mirror-bench.webp",
    title: "Mirror Bench",
    category: "4.1–4.5 · Spherical mirrors",
    formula: "1/f = 1/v + 1/u",
    description:
      "Move a candle towards a concave or convex mirror and watch the image jump and turn.",
    component: dynamic(() => import("./mirror-bench")),
  },
  {
    slug: "mirrors-at-work",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/mirrors-at-work.webp",
    title: "Mirrors at Work",
    category: "4.6 · Uses of mirrors",
    formula: "Concave or convex?",
    description:
      "Adjust a head light, cook with sunlight and see more with a rear view mirror.",
    component: dynamic(() => import("./mirrors-at-work")),
  },
  {
    slug: "why-light-bends",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/why-light-bends.webp",
    title: "Why Light Bends",
    category: "1.1, 5.1, 5.4–5.6 · Refraction",
    formula: "μ = c/v",
    description:
      "Watch the crests of a light wave slow down, crowd together and swing round.",
    component: dynamic(() => import("./why-light-bends")),
  },
  {
    slug: "snells-half-disc",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/snells-half-disc.webp",
    title: "Snell's Half Disc",
    category: "5.2–5.5 · Laws of refraction",
    formula: "μ₁ sin i = μ₂ sin r",
    description:
      "Shoot a laser through water, glass and diamond and see sin i / sin r stay constant.",
    component: dynamic(() => import("./snells-half-disc")),
  },
  {
    slug: "glass-slab",
    poster: "/3d-posters/ray-optics-and-optical-instruments/glass-slab.webp",
    title: "Through a Glass Slab",
    category: "6.1–6.4 · Lateral shift",
    formula: "d = t sin(i − r)/cos r",
    description:
      "Follow a ray through one slab or two layers and measure how far it is moved.",
    component: dynamic(() => import("./glass-slab")),
  },
  {
    slug: "raised-fish",
    poster: "/3d-posters/ray-optics-and-optical-instruments/raised-fish.webp",
    title: "The Raised Fish",
    category: "7.1–7.2 · Apparent depth",
    formula: "μ = real depth/apparent depth",
    description:
      "See why a fish looks nearer and make a hidden coin appear with water.",
    component: dynamic(() => import("./raised-fish")),
  },
  {
    slug: "trapped-light",
    poster: "/3d-posters/ray-optics-and-optical-instruments/trapped-light.webp",
    title: "Trapped Light",
    category: "7.3–7.5 · Total internal reflection",
    formula: "sin i_c = 1/μ",
    description:
      "Turn a lamp under water until no light can leave, for each medium and colour.",
    component: dynamic(() => import("./trapped-light")),
  },
  {
    slug: "mirage",
    poster: "/3d-posters/ray-optics-and-optical-instruments/mirage.webp",
    title: "Mirage on a Hot Road",
    category: "7.6 · Mirage",
    formula: "TIR in hot air",
    description:
      "Heat the road and watch the light of a palm tree turn back above the ground.",
    component: dynamic(() => import("./mirage")),
  },
  {
    slug: "diamond-sparkle",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/diamond-sparkle.webp",
    title: "The Sparkling Diamond",
    category: "7.6 · Diamond",
    formula: "i_c = 24.4°",
    description:
      "Follow a ray that is trapped inside a cut diamond and compare it with a glass copy.",
    component: dynamic(() => import("./diamond-sparkle")),
  },
  {
    slug: "prism-mirrors",
    poster: "/3d-posters/ray-optics-and-optical-instruments/prism-mirrors.webp",
    title: "Prisms as Mirrors",
    category: "7.6 · Totally reflecting prisms",
    formula: "45° > i_c",
    description:
      "Turn light by 90° or 180°, flip an image and look through a periscope.",
    component: dynamic(() => import("./prism-mirrors")),
  },
  {
    slug: "light-pipe",
    poster: "/3d-posters/ray-optics-and-optical-instruments/light-pipe.webp",
    title: "The Light Pipe",
    category: "7.6 · Optical fibre",
    formula: "μ_core > μ_cladding",
    description:
      "Guide light through a bent glass fibre and look into a stomach with an endoscope.",
    component: dynamic(() => import("./light-pipe")),
  },
  {
    slug: "curved-surface",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/curved-surface.webp",
    title: "Refraction at a Curved Surface",
    category: "8.1 · Spherical surface",
    formula: "μ₂/v − μ₁/u = (μ₂ − μ₁)/R",
    description: "Let a round glass surface bring the rays of a lamp together.",
    component: dynamic(() => import("./curved-surface")),
  },
  {
    slug: "lens-workshop",
    poster: "/3d-posters/ray-optics-and-optical-instruments/lens-workshop.webp",
    title: "Lens Workshop",
    category: "8.2, 8.3, 8.6 · Lens maker",
    formula: "1/f = (μ − 1)(1/R₁ − 1/R₂)",
    description:
      "Grind every kind of lens, change the glass and dip it into water.",
    component: dynamic(() => import("./lens-workshop")),
  },
  {
    slug: "lens-bench",
    poster: "/3d-posters/ray-optics-and-optical-instruments/lens-bench.webp",
    title: "Lens Bench",
    category: "8.4–8.5 · Lens formula",
    formula: "1/f = 1/v − 1/u",
    description:
      "Move a candle in front of a convex or concave lens and follow its image.",
    component: dynamic(() => import("./lens-bench")),
  },
  {
    slug: "team-of-lenses",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/team-of-lenses.webp",
    title: "Team of Lenses",
    category: "8.6–8.7 · Lenses in contact",
    formula: "P = P₁ + P₂",
    description:
      "Put two lenses together, add their powers and choose the right spectacles.",
    component: dynamic(() => import("./team-of-lenses")),
  },
  {
    slug: "prism-deviation",
    poster:
      "/3d-posters/ray-optics-and-optical-instruments/prism-deviation.webp",
    title: "Prism and Minimum Deviation",
    category: "9.3–9.4 · Prism",
    formula: "δ = i₁ + i₂ − A",
    description:
      "Turn the laser and watch the emergent ray stop at the minimum of the graph.",
    component: dynamic(() => import("./prism-deviation")),
  },
  {
    slug: "rainbow-maker",
    poster: "/3d-posters/ray-optics-and-optical-instruments/rainbow-maker.webp",
    title: "Rainbow Maker",
    category: "9.1–9.6 · Dispersion",
    formula: "μ = A + B/λ²",
    description:
      "Split white light, join it again and send sunlight through a raindrop.",
    component: dynamic(() => import("./rainbow-maker")),
  },
  {
    slug: "microscopes",
    poster: "/3d-posters/ray-optics-and-optical-instruments/microscopes.webp",
    title: "Simple and Compound Microscope",
    category: "10.1–10.2 · Microscopes",
    formula: "M = 1 + D/f",
    description:
      "Look at a beetle through one lens and through two, and see how large it looks.",
    component: dynamic(() => import("./microscopes")),
  },
  {
    slug: "telescope",
    poster: "/3d-posters/ray-optics-and-optical-instruments/telescope.webp",
    title: "Astronomical Telescope",
    category: "10.3 · Telescope",
    formula: "M = f_o/f_e",
    description:
      "Build a telescope for the moon and change its objective and eyepiece.",
    component: dynamic(() => import("./telescope")),
  },
];
