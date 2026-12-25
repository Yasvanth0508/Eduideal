import type { ModelLinks } from "../../shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [
    { slug: "flux-net", mode: "tilt", label: "Turn the net" },
    { slug: "flux-net", mode: "size", label: "Net and field" },
  ],
  "1.2": [
    { slug: "magnet-and-coil", mode: "magnet", label: "Magnet and coil" },
  ],
  "2.1": [{ slug: "magnet-and-coil", mode: "coil", label: "Move the coil" }],
  "2.2": [
    { slug: "magnet-and-coil", mode: "magnet", label: "Faraday's experiment" },
  ],
  "3.1": [{ slug: "same-flux-less-time", label: "Slow and fast" }],
  "3.2": [{ slug: "turns-add-up", label: "Add turns" }],
  "4.1": [{ slug: "three-ways", mode: "field", label: "Change the field" }],
  "4.2": [
    { slug: "three-ways", mode: "area", label: "Change the area" },
    { slug: "field-edge", mode: "square", label: "Loop crossing a field" },
  ],
  "4.3": [
    { slug: "sliding-rod", mode: "flux", label: "Rod on rails" },
    { slug: "sliding-rod", mode: "force", label: "Inside the rod" },
  ],
  "4.4": [{ slug: "three-ways", mode: "angle", label: "Change the angle" }],
  "5.1": [
    { slug: "lenz-poles", label: "Lenz's law" },
    { slug: "two-rings", mode: "closed", label: "The ring runs away" },
    { slug: "two-rings", mode: "open", label: "Ring with a cut" },
  ],
  "5.2": [
    { slug: "lenz-poles", mode: "poles", label: "Direction of the current" },
    { slug: "field-edge", mode: "circle", label: "Round loop" },
  ],
  "5.3": [
    { slug: "falling-magnet", mode: "race", label: "Falling magnet" },
    { slug: "falling-magnet", mode: "energy", label: "Where the energy goes" },
    { slug: "sliding-rod", mode: "energy", label: "Work of the hand" },
  ],
  "6.1": [{ slug: "lazy-lamp", label: "Two lamps, one coil" }],
  "6.2": [{ slug: "heavy-current", label: "Key on, key off" }],
  "6.3": [{ slug: "one-henry", mode: "self", label: "Emf and rate of change" }],
  "6.4": [{ slug: "one-henry", mode: "self", label: "One henry" }],
  "7.1": [
    { slug: "build-an-inductor", mode: "build", label: "Change the coil" },
    { slug: "build-an-inductor", mode: "square", label: "Why N squared?" },
  ],
  "8.1": [{ slug: "coil-to-coil", mode: "phone", label: "Wireless charger" }],
  "8.2": [{ slug: "coil-to-coil", mode: "key", label: "Key and galvanometer" }],
  "8.3": [
    { slug: "one-henry", mode: "mutual", label: "Emf in the second coil" },
  ],
  "8.4": [
    { slug: "one-henry", mode: "mutual", label: "One henry for two coils" },
  ],
  "9.1": [{ slug: "coaxial-coils", label: "What decides M?" }],
  "10.1": [
    { slug: "rotating-rod", mode: "speed", label: "Average speed" },
    { slug: "rotating-rod", mode: "sweep", label: "Swept area" },
  ],
  "10.2": [
    { slug: "ac-generator", mode: "hand", label: "One turn, step by step" },
    { slug: "ac-generator", mode: "run", label: "Alternating emf" },
    { slug: "pedal-power", mode: "pedals", label: "Pedal power" },
  ],
};
