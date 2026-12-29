import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "homogeneous-hetrogeneous": {
    title: "Homogeneous and Heterogeneous Mixtures: One Phase or Two",
    modes: {
      homo: {
        name: "Homogeneous mixture (true solution)",
        simple:
          "Salt mixes so well with water that every drop tastes the same. You cannot see the salt any more.",
        technical:
          "The solute is spread uniformly as ions or molecules. The mixture has one phase and the same composition everywhere.",
        reaction: "Uniform composition → 1 phase",
      },
      hetero: {
        name: "Heterogeneous mixture",
        simple:
          "Oil and water do not mix. The oil always swims on top, and you can see where it begins.",
        technical:
          "The composition is not uniform. Two immiscible liquids form two phases with a boundary between them.",
        reaction: "Different composition → 2 phases",
      },
    },
  },
  "types-of-solutions": {
    title: "Nine Types of Solutions: Solute and Solvent States",
    modes: {
      gas: {
        name: "Gaseous solutions (solvent: gas)",
        simple:
          "A gas can carry another gas, the vapour of a liquid or the vapour of a solid.",
        technical:
          "The solvent is a gas, so the solution is a gas. The solute can be a gas, a liquid or a solid.",
        reaction: "Solute (g, l or s) in gas",
      },
      liquid: {
        name: "Liquid solutions (solvent: liquid)",
        simple:
          "Water can hold air for the fish, alcohol, or sugar. The result always stays liquid.",
        technical:
          "The solvent is a liquid, so the solution is a liquid. The solute particles are spread between the solvent molecules.",
        reaction: "Solute (g, l or s) in liquid",
      },
      solid: {
        name: "Solid solutions (solvent: solid)",
        simple:
          "Even a metal can be a solvent. Other atoms sit inside it, but the piece stays solid.",
        technical:
          "Solute atoms take places in the lattice of the solvent metal or sit in the holes between its atoms.",
        reaction: "Solute (g, l or s) in solid",
      },
    },
  },
  dissolution: {
    title: "Dissolution: How Water Takes a Crystal Apart",
    modes: {
      salt: {
        name: "Dissolution of an ionic solid (hydration)",
        simple:
          "Water molecules pull the salt crystal apart, one ion after the other, and stand around each ion like bodyguards.",
        technical:
          "Ion–dipole attraction overcomes the lattice. The O end of water faces Na⁺, the H end faces Cl⁻. The ions become hydrated.",
        reaction: "NaCl(s) → Na⁺(aq) + Cl⁻(aq)",
      },
      sugar: {
        name: "Dissolution of a molecular solid",
        simple:
          "Sugar also disappears in water. But its molecules stay whole, they only move away from each other.",
        technical:
          "Glucose dissolves as neutral molecules because its –OH groups form hydrogen bonds with water. No ions are formed.",
        reaction: "C₆H₁₂O₆(s) → C₆H₁₂O₆(aq)",
      },
    },
  },
  "saturated-unsaturated": {
    title: "Saturated and Unsaturated Solutions: The Solubility Limit",
    modes: {
      unsat: {
        name: "Unsaturated solution",
        simple: "There is still free room in the water. More salt can dissolve.",
        technical:
          "The solution contains less solute than its solubility at this temperature and pressure.",
        reaction: "Dissolved solute < solubility",
      },
      sat: {
        name: "Saturated solution (dynamic equilibrium)",
        simple:
          "The water is full. Extra salt stays at the bottom. For every ion that leaves the crystal, another one comes back.",
        technical:
          "At equilibrium the rate of dissolution is equal to the rate of crystallisation. The concentration of the solution stays constant.",
        reaction: "Solute(s) + solvent ⇌ solution",
      },
    },
  },
  crystallization: {
    title: "Crystallisation by Cooling and by Evaporation",
    modes: {
      cooling: {
        name: "Crystallisation by cooling",
        simple:
          "Hot water holds more solid than cold water. When it cools down, the extra solid comes out as crystals.",
        technical:
          "The solubility of most solids falls with temperature. The solution becomes supersaturated, and the excess solute joins a lattice.",
        reaction: "Hot solution → crystals + cold saturated solution",
      },
      evaporation: {
        name: "Crystallisation by evaporation",
        simple:
          "The water goes away as vapour, but the solid stays behind. In the end there is not enough water for it.",
        technical:
          "Only the solvent evaporates. The concentration rises until the solution is saturated, and then pure crystals grow.",
        reaction: "Solution → crystals + water vapour",
      },
    },
  },
  "carbonated-beverage": {
    title: "Henry’s Law in a Soda Bottle: Dissolved CO₂",
    modes: {
      bottle: {
        name: "Carbonated drink: opening the bottle",
        simple:
          "In the closed bottle the gas is pressed into the drink. When you open it, the pressure falls and the gas runs out as bubbles.",
        technical:
          "The solubility of CO₂ falls with its partial pressure, x = p/K_H. After opening, the excess CO₂ leaves the liquid.",
        reaction: "p = K_H · x",
      },
      piston: {
        name: "Henry’s law",
        simple:
          "Press twice as hard, and twice as much gas goes into the liquid.",
        technical:
          "At constant temperature the partial pressure of a gas above a solution is proportional to its mole fraction in the solution.",
        reaction: "p = K_H · x",
      },
    },
  },
  "scuba-divers": {
    title: "Henry’s Law for Scuba Divers: The Bends",
    modes: {
      air: {
        name: "Decompression sickness (the bends)",
        simple:
          "Deep in the sea the pressure pushes nitrogen into the blood. If the diver comes up too fast, it comes out as bubbles, like in a soda bottle.",
        technical:
          "p(N₂) rises with depth, so more N₂ dissolves (x = p/K_H). At low pressure the excess N₂ forms bubbles that block capillaries.",
        reaction: "Pressure ↑ → dissolved N₂ ↑",
      },
      helium: {
        name: "Air diluted with helium",
        simple:
          "Divers breathe a mixture with less nitrogen. So fewer bubbles can form on the way up.",
        technical:
          "Tanks hold 11.7 % He, 56.2 % N₂ and 32.1 % O₂. Helium is much less soluble in blood than nitrogen.",
        reaction: "11.7 % He + 56.2 % N₂ + 32.1 % O₂",
      },
    },
  },
  "mountain-climbing-anoxia": {
    title: "Henry’s Law on High Mountains: Anoxia",
    modes: {
      climb: {
        name: "Anoxia: too little oxygen in the blood",
        simple:
          "High on a mountain every breath holds less oxygen. The climber feels weak and cannot think clearly.",
        technical:
          "The partial pressure of O₂ falls with altitude. By Henry’s law less O₂ dissolves, so its concentration in blood and tissues is low.",
        reaction: "p(O₂) ↓ → dissolved O₂ ↓",
      },
    },
  },
  "osmosis-reverse-osmosis": {
    title: "Osmosis and Reverse Osmosis through a Semipermeable Membrane",
    modes: {
      osmosis: {
        name: "Osmosis",
        simple:
          "The membrane has tiny holes. Water fits through, salt does not. Water goes to the salty side and lifts it up.",
        technical:
          "Solvent flows through the semipermeable membrane from the dilute to the concentrated solution. The pressure that just stops it is the osmotic pressure π.",
        reaction: "π = CRT",
      },
      reverse: {
        name: "Reverse osmosis (desalination)",
        simple:
          "Press hard on the salt water. Then the water goes back through the membrane, and the salt stays behind: you get drinking water.",
        technical:
          "If the applied pressure is larger than the osmotic pressure, the solvent flows from the concentrated solution to the pure side.",
        reaction: "Applied pressure p > π",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
