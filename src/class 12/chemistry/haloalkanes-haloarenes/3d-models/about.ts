import type { ModelAbout } from "../../electrochemistry/3d-models/stage";

/** Heading and explanation of every model of this lesson. */
export const ABOUT = {
  "sn2-mechanism": {
    title: "SN2 Reaction: One-Step Substitution with Inversion",
    modes: {
      attack: {
        name: "SN2 mechanism (backside attack)",
        simple:
          "OH⁻ pushes in from the back while bromine leaves at the front. Everything happens in one step, and the molecule turns inside out like an umbrella.",
        technical:
          "Bimolecular nucleophilic substitution. Bond making and bond breaking happen together in one transition state, so the configuration is inverted (Walden inversion).",
        reaction: "HO⁻ + R–Br → [HO···R···Br]⁻ → HO–R + Br⁻",
      },
      crowding: {
        name: "Steric hindrance in SN2",
        simple:
          "OH⁻ needs free space behind the carbon. Every extra CH₃ group blocks the way a little more.",
        technical:
          "The rate falls with the number and size of alkyl groups on the α-carbon: methyl > 1° > 2° > 3°.",
        reaction: "CH₃X > 1° > 2° > 3°",
      },
      energy: {
        name: "Energy profile of SN2",
        simple: "The reaction climbs one hill and rolls down to the products.",
        technical:
          "One transition state and no intermediate. The height of the hill is the activation energy Eₐ.",
        reaction: "Rate = k[RX][Nu⁻]",
      },
    },
  },
  "wurtz-coupling": {
    title: "Wurtz, Wurtz–Fittig, Fittig and Ullmann Reactions",
    modes: {
      wurtz: {
        name: "Wurtz reaction",
        simple:
          "Sodium takes the bromine from two alkyl halides. The two carbon chains that are left join and make one longer chain.",
        technical:
          "Two alkyl halides couple with sodium in dry ether. The product is an alkane with twice the number of carbon atoms.",
        reaction: "2C₂H₅Br + 2Na → C₂H₅–C₂H₅ + 2NaBr",
      },
      mixed: {
        name: "Wurtz–Fittig reaction",
        simple:
          "One partner is a benzene ring, the other one an alkyl group. Sodium takes both halogens, and the group joins the ring.",
        technical:
          "An aryl halide and an alkyl halide couple with sodium in dry ether and give an alkylarene.",
        reaction: "C₆H₅Br + CH₃Br + 2Na → C₆H₅–CH₃ + 2NaBr",
      },
      fittig: {
        name: "Fittig reaction",
        simple:
          "Sodium takes the bromine from two benzene rings. The two rings join directly.",
        technical:
          "Two aryl halides couple with sodium in dry ether and give a biaryl, here biphenyl.",
        reaction: "2C₆H₅Br + 2Na → C₆H₅–C₆H₅ + 2NaBr",
      },
      ullmann: {
        name: "Ullmann reaction",
        simple:
          "The same joining of two rings, but copper powder and heat do the work.",
        technical:
          "Iodobenzene couples on heating with copper and gives biphenyl and copper(I) iodide. The weak C–I bond breaks most easily.",
        reaction: "2C₆H₅I + 2Cu → C₆H₅–C₆H₅ + 2CuI",
      },
    },
  },
} satisfies Record<string, ModelAbout>;
