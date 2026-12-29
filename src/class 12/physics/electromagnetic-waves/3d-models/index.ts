import dynamic from "next/dynamic";
import type { Model3DItem } from "../../../chemistry/aldehydes-ketones-acids/3d-models";

export const waves3DModels: Model3DItem[] = [
  {
    slug: "missing-current",
    poster: "/3d-posters/electromagnetic-waves/missing-current.webp",
    title: "The Missing Current",
    category: "1.1–1.4 · Displacement current",
    formula: "I_D = ε₀ dφ/dt",
    description:
      "Charge a capacitor and find the current that crosses the empty gap.",
    component: dynamic(() => import("./missing-current")),
  },
  {
    slug: "four-laws",
    poster: "/3d-posters/electromagnetic-waves/four-laws.webp",
    title: "Four Laws in Four Pictures",
    category: "2.1–2.4 · Maxwell's equations",
    formula: "E and B make each other",
    description:
      "Each of Maxwell's equations as a small scene that you can change.",
    component: dynamic(() => import("./four-laws")),
  },
  {
    slug: "shake-a-charge",
    poster: "/3d-posters/electromagnetic-waves/shake-a-charge.webp",
    title: "Shake a Charge, Make a Wave",
    category: "3.1, 5.1 · Source of the waves",
    formula: "Acceleration → wave",
    description:
      "Rest, move, jerk or shake a charge and watch kinks run along its field lines.",
    component: dynamic(() => import("./shake-a-charge")),
  },
  {
    slug: "wave-walk",
    poster: "/3d-posters/electromagnetic-waves/wave-walk.webp",
    title: "Walk Along a Light Wave",
    category: "3.2–3.3, 5.2, 10.5 · The wave",
    formula: "E = E₀ sin(kz − ωt)",
    description:
      "The electric and the magnetic field run along together. Find the direction of energy.",
    component: dynamic(() => import("./wave-walk")),
  },
  {
    slug: "send-a-message",
    poster: "/3d-posters/electromagnetic-waves/send-a-message.webp",
    title: "From Antenna to Antenna",
    category: "9.1 · Radio waves",
    formula: "AM and FM",
    description:
      "Shake electrons here and make others dance far away. Then send sound by AM and FM.",
    component: dynamic(() => import("./send-a-message")),
  },
  {
    slug: "speed-race",
    poster: "/3d-posters/electromagnetic-waves/speed-race.webp",
    title: "The Great Light Race",
    category: "4.1–4.3, 5.3, 6.1 · Speed",
    formula: "v = c / √(μ_r ε_r)",
    description: "Light runs through vacuum, water, glass and your own medium.",
    component: dynamic(() => import("./speed-race")),
  },
  {
    slug: "energy-boxes",
    poster: "/3d-posters/electromagnetic-waves/energy-boxes.webp",
    title: "Energy Carried in Boxes",
    category: "6.2–6.3 · Energy density",
    formula: "u_av = ½ε₀E₀²",
    description:
      "Cut a wave into boxes and see two equal shares of energy in each.",
    component: dynamic(() => import("./energy-boxes")),
  },
  {
    slug: "spreading-light",
    poster: "/3d-posters/electromagnetic-waves/spreading-light.webp",
    title: "Why Far Lamps Look Dim",
    category: "6.4 · Intensity",
    formula: "I = P / 4πr²",
    description: "The same light on one, four and nine tiles.",
    component: dynamic(() => import("./spreading-light")),
  },
  {
    slug: "solar-sail",
    poster: "/3d-posters/electromagnetic-waves/solar-sail.webp",
    title: "Sailing on Sunlight",
    category: "5.3, 7.1–7.2 · Momentum of light",
    formula: "p = U/c or 2U/c",
    description: "A black sail races against a mirror, driven only by light.",
    component: dynamic(() => import("./solar-sail")),
  },
  {
    slug: "spectrum-ride",
    poster: "/3d-posters/electromagnetic-waves/spectrum-ride.webp",
    title: "Ride Through the Spectrum",
    category: "8.1–8.3 · Electromagnetic spectrum",
    formula: "ν = c / λ",
    description:
      "Travel from radio waves to gamma rays and see the waves shrink.",
    component: dynamic(() => import("./spectrum-ride")),
  },
  {
    slug: "speed-gun",
    poster: "/3d-posters/electromagnetic-waves/speed-gun.webp",
    title: "How Fast Was That Ball?",
    category: "9.2 · Microwaves",
    formula: "Radar",
    description:
      "Send microwaves to a cricket ball and read its speed from the echo.",
    component: dynamic(() => import("./speed-gun")),
  },
  {
    slug: "see-the-heat",
    poster: "/3d-posters/electromagnetic-waves/see-the-heat.webp",
    title: "Seeing with Heat",
    category: "9.3 · Infrared rays",
    formula: "Warm bodies radiate",
    description:
      "Look through a thermal camera and watch the code of a TV remote.",
    component: dynamic(() => import("./see-the-heat")),
  },
  {
    slug: "laser-in-step",
    poster: "/3d-posters/electromagnetic-waves/laser-in-step.webp",
    title: "Light That Marches in Step",
    category: "9.4 · Visible light",
    formula: "Stimulated emission",
    description:
      "Compare a lamp with a laser, then look inside the laser tube.",
    component: dynamic(() => import("./laser-in-step")),
  },
  {
    slug: "uv-purifier",
    poster: "/3d-posters/electromagnetic-waves/uv-purifier.webp",
    title: "Light That Kills Germs",
    category: "9.5 · Ultraviolet rays",
    formula: "Dose = power × time",
    description: "Clean flowing water with an ultraviolet lamp.",
    component: dynamic(() => import("./uv-purifier")),
  },
  {
    slug: "x-ray-hand",
    poster: "/3d-posters/electromagnetic-waves/x-ray-hand.webp",
    title: "Shadow of the Bones",
    category: "9.6 · X-rays",
    formula: "Bone absorbs more",
    description: "Take an X-ray picture of a hand and of a closed bag.",
    component: dynamic(() => import("./x-ray-hand")),
  },
  {
    slug: "gamma-knife",
    poster: "/3d-posters/electromagnetic-waves/gamma-knife.webp",
    title: "Many Weak Beams, One Strong Point",
    category: "9.7 · Gamma rays",
    formula: "Doses add up",
    description:
      "Aim beams from many sides so that only the tumour gets a strong dose.",
    component: dynamic(() => import("./gamma-knife")),
  },
  {
    slug: "microwave-oven",
    poster: "/3d-posters/electromagnetic-waves/microwave-oven.webp",
    title: "Water Molecules on the Dance Floor",
    category: "10.1–10.4 · Microwave oven",
    formula: "2.45 GHz",
    description:
      "See why water gets hot in the oven and why metal is dangerous.",
    component: dynamic(() => import("./microwave-oven")),
  },
];
