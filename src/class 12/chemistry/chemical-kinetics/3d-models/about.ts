import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "reaction-rate": {
    title: "Rate of Reaction and Half-Life",
    modes: {
      beaker: { name: "Average and instantaneous rate", simple: "The rate tells how fast the reactant disappears and the product appears.", technical: "Average rate is the slope of a chord, instantaneous rate is the slope of the tangent to the concentration–time curve.", reaction: "Rate = −d[R]/dt = +d[P]/dt" },
      half: { name: "First order reaction and half-life", simple: "In each equal time half of the rest reacts: 1, ½, ¼, ⅛.", technical: "For a first order reaction the half-life does not depend on the starting concentration.", reaction: "t½ = 0.693/k" },
    },
  },
  "rate-factors": {
    title: "Factors That Affect the Rate of a Reaction",
    modes: {
      nature: { name: "Nature of the reactants", simple: "Ions react at once when they meet. Molecules must first break their bonds, and this takes time.", technical: "Ionic reactions in solution are nearly instantaneous. Covalent molecules need activation energy to break bonds.", reaction: "Ag⁺ + Cl⁻ → AgCl (fast), H₂ + I₂ → 2HI (slow)" },
      concentration: { name: "Effect of concentration", simple: "More particles in the same room meet more often.", technical: "The collision frequency grows with concentration, so the rate rises (rate law).", reaction: "Rate = k[A]^(x)[B]^(y)" },
      temperature: { name: "Effect of temperature", simple: "Warm particles are faster and hit harder.", technical: "A larger fraction of molecules has at least the activation energy. A rise of 10 K roughly doubles k.", reaction: "k = A e^(−Eₐ/RT)" },
      catalyst: { name: "Effect of a catalyst", simple: "A catalyst opens an easier way over the hill, and it is not used up.", technical: "The catalyst gives a path with lower activation energy. ΔG and the equilibrium constant do not change.", reaction: "Lower Eₐ → larger k" },
      surface: { name: "Effect of surface area", simple: "Small pieces have more outside, so the acid can attack in more places.", technical: "In a heterogeneous reaction only surface particles react. Cutting a solid increases the surface.", reaction: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂" },
      radiation: { name: "Effect of light (photochemical reaction)", simple: "Some reactions need light. In the dark nothing happens.", technical: "Molecules absorb photons, and this energy breaks bonds and starts the reaction.", reaction: "H₂ + Cl₂ → 2HCl (light)" },
    },
  },
  molecularity: {
    title: "Molecularity and the Rate Determining Step",
    modes: {
      intro: { name: "Molecularity of an elementary step", simple: "Count how many particles must meet at the same time.", technical: "Molecularity is the number of reacting species that collide simultaneously in an elementary step: 1, 2 or 3.", reaction: "Molecularity = 1, 2 or 3" },
      uni: { name: "Unimolecular reaction", simple: "One particle falls apart on its own.", technical: "Only one reacting species takes part in the elementary step.", reaction: "NH₄NO₂ → N₂ + 2H₂O" },
      bi: { name: "Bimolecular reaction", simple: "Two particles hit each other and react.", technical: "Two species collide simultaneously. Most elementary steps are bimolecular.", reaction: "2HI → H₂ + I₂" },
      ter: { name: "Trimolecular reaction", simple: "Three particles must meet at the same moment. This is rare.", technical: "Simultaneous collision of three species has a very low probability.", reaction: "2NO + O₂ → 2NO₂" },
      mech: { name: "Rate determining step", simple: "In a chain of steps the slowest one sets the speed, like the slowest walker in a group.", technical: "Decomposition of H₂O₂ with I⁻: the slow bimolecular first step fixes the rate law. IO⁻ is an intermediate.", reaction: "2H₂O₂ → 2H₂O + O₂ (I⁻)" },
    },
  },
  "energy-profile": {
    title: "Energy Profile: Activation Energy and Transition State",
    modes: {
      path: { name: "Reaction pathway of H₂ + I₂", simple: "The molecules must climb a hill before they can change. At the top the old bonds are half broken and the new ones half made.", technical: "The activated complex (transition state) stands at the energy maximum. Eₐ is the energy from the reactants to this maximum.", reaction: "H₂ + I₂ → [H₂I₂]‡ → 2HI" },
    },
  },
  "kinetic-energy": {
    title: "Maxwell–Boltzmann Distribution: Why Heat Speeds Up Reactions",
    modes: {
      gas: { name: "Distribution of kinetic energies", simple: "In a warm gas more molecules are fast. Only the fast ones can react, so heating helps a lot.", technical: "The area of the curve beyond Eₐ is the fraction e^(−Eₐ/RT). For a rise of 10 K it nearly doubles.", reaction: "k = A e^(−Eₐ/RT)" },
    },
  },
  "activation-threshold": {
    title: "Activation Energy and Threshold Energy",
    modes: {
      collision: { name: "Collisions and energy", simple: "Molecules hit each other all the time, but only strong hits change something.", technical: "Only a small fraction of the collisions reaches the threshold energy and gives a product.", reaction: "H₂ + I₂ → 2HI" },
      threshold: { name: "Threshold energy", simple: "This is the smallest energy a hit must have. Below it the molecules only bounce.", technical: "Threshold energy is the minimum energy that colliding molecules must have for an effective collision.", reaction: "E(collision) ≥ E(threshold)" },
      activation: { name: "Activation energy", simple: "The molecules already have some energy. The missing part up to the top is the activation energy.", technical: "Eₐ is the extra energy that the reactants must absorb to reach the threshold energy.", reaction: "Eₐ = E(threshold) − E(reactants)" },
      effective: { name: "Effective and ineffective collision", simple: "The same molecules, the same speed: only the right position gives a product.", technical: "An effective collision needs the threshold energy and the proper orientation.", reaction: "H₂ + I₂ → 2HI" },
      profile: { name: "Energy profile diagram", simple: "The ball shows the energy on the way from H₂ and I₂ to HI.", technical: "The maximum is the activated complex. Eₐ and ΔH are read from the level of the reactants.", reaction: "H₂ + I₂ → [H₂I₂]‡ → 2HI" },
    },
  },
  "collision-theory": {
    title: "Collision Theory of Chemical Reactions",
    modes: {
      intro: { name: "Collision theory", simple: "Molecules must hit each other to react, but most hits fail.", technical: "Reactant molecules are treated as hard spheres. A reaction happens only in effective collisions.", reaction: "A + B → product" },
      frequency: { name: "Collision frequency Z", simple: "More molecules and more heat mean more hits per second.", technical: "Z is the number of collisions per second per unit volume of the reaction mixture.", reaction: "Rate = Z_AB e^(−Eₐ/RT)" },
      effective: { name: "Effective or ineffective collision", simple: "From the wrong side OH⁻ bounces off. From the right side it reacts.", technical: "Only collisions with enough energy and proper orientation form products.", reaction: "CH₃Cl + OH⁻ → CH₃OH + Cl⁻" },
      energy: { name: "Energy barrier", simple: "A slow OH⁻ is not strong enough. A fast one breaks the C–Cl bond.", technical: "If the collision energy is below the threshold energy, no product forms.", reaction: "E(collision) ≥ E(threshold)" },
      orientation: { name: "Proper orientation", simple: "OH⁻ must come from the side opposite to chlorine, where carbon is slightly positive.", technical: "The polar bond Cᵟ⁺–Clᵟ⁻ attracts OH⁻ at carbon. On the chlorine side it is repelled.", reaction: "HO⁻ → Cᵟ⁺–Clᵟ⁻" },
      complete: { name: "Energy and orientation together", simple: "Two green lights are needed: enough energy and the right side.", technical: "The probability (steric) factor P corrects the rate for the orientation.", reaction: "Rate = P·Z_AB·e^(−Eₐ/RT)" },
    },
  },
  catalysts: {
    title: "Catalysis: Positive and Negative Catalysts",
    modes: {
      intro: { name: "How a catalyst works", simple: "The surface holds A and B together until they join. Then it is free for the next pair.", technical: "The catalyst forms an intermediate with the reactants and is regenerated at the end.", reaction: "A + B → AB" },
      none: { name: "Reaction without a catalyst", simple: "The hill is high, so only a few molecules get over it.", technical: "With a large Eₐ only a small fraction of the molecules can react.", reaction: "A + B → AB, Eₐ = 80 kJ mol⁻¹" },
      pos: { name: "Positive catalyst", simple: "It makes the hill lower, so the product forms faster.", technical: "A positive catalyst gives an alternate path with lower activation energy.", reaction: "Eₐ ↓ → rate ↑" },
      neg: { name: "Negative catalyst (inhibitor)", simple: "It makes the hill higher, so the reaction gets slower.", technical: "An inhibitor raises the effective activation energy or removes a reactive intermediate.", reaction: "Eₐ ↑ → rate ↓" },
      compare: { name: "Three hills compared", simple: "The start and the end are the same. Only the height of the hill is different.", technical: "A catalyst changes Eₐ for both directions. ΔH, ΔG and K stay the same.", reaction: "ΔG = ΔH − TΔS" },
    },
  },
} satisfies Record<string, ModelAbout>;
