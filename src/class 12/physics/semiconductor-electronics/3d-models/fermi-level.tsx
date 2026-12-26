"use client";

import React from "react";
import { clamp, Stage, type Lab } from "../../shared/lab";
import { span, tag } from "../../shared/optics";
import { band, core, hole, SOLID } from "../../shared/solid";

const BOTTOM = 1.75;
const TOP = 3.35;
const WIDE = 5.4;
const COUNT = 8;
const seat = (i: number, n = COUNT) => -WIDE / 2 + (WIDE * (i + 0.5)) / n;

const lab: Lab = {
  title: "Donor Level, Acceptor Level, Fermi Level",
  badge: "0.045 eV instead of 1.1 eV",
  view: { position: [0.3, 3.1, 9.2], target: [0, 2.35, 0] },
  controls: [
    {
      id: "t",
      label: "Temperature",
      unit: "K",
      min: 0,
      max: 300,
      step: 10,
      initial: 0,
    },
  ],
  readouts: (v, mode) => {
    const cold = v.t < 25;
    if (mode === "pure")
      return [
        ["Energy gap of silicon", "1.1 eV"],
        ["Fermi level", "in the middle of the gap"],
        ["Free electrons", cold ? "none" : "very few"],
      ];
    return [
      [
        mode === "n"
          ? "From donor level to conduction band"
          : "From valence band to acceptor level",
        "0.045 eV in Si",
      ],
      ["In germanium", "0.01 eV"],
      [
        "Fermi level",
        mode === "n" ? "near the conduction band" : "near the valence band",
      ],
      [
        "Majority carriers",
        cold ? "not free yet" : mode === "n" ? "electrons" : "holes",
      ],
    ];
  },
  modes: [
    {
      id: "n",
      label: "n-type",
      steps: [
        {
          title: "A new level near the top",
          text: "The donor atoms add an energy level just below the conduction band. At absolute zero their fifth electrons still sit there.",
          equation: "Donor level E_D",
          set: { t: 0 },
        },
        {
          title: "A tiny step up",
          text: "From the donor level the electrons need only 0.045 eV. Room temperature is enough. Nearly all of them jump into the conduction band, and the donors stay behind as positive ions.",
          equation: "0.045 eV ≪ 1.1 eV",
          set: { t: 300 },
        },
        {
          title: "Where is the Fermi level?",
          text: "The Fermi level lies near the conduction band, because this band has many electrons. No holes were made in the valence band by the donors.",
          equation: "n_e ≫ n_h",
          set: { t: 300 },
        },
      ],
      legend: [
        [SOLID.donor, "Donor level and donor ions"],
        [SOLID.electron, "Electrons"],
        ["#C0222E", "Fermi level"],
      ],
      takeaway:
        "In an n-type crystal the electrons start just below the conduction band. So a little heat sets them free.",
    },
    {
      id: "p",
      label: "p-type",
      steps: [
        {
          title: "A new level near the bottom",
          text: "The acceptor atoms add an empty level just above the valence band. At absolute zero it is still empty.",
          equation: "Acceptor level E_A",
          set: { t: 0 },
        },
        {
          title: "Electrons step up, holes appear",
          text: "Electrons of the valence band need only 0.045 eV to reach the acceptor level. They stay there and leave holes in the valence band. The acceptors become negative ions.",
          equation: "Electron up = hole in the valence band",
          set: { t: 300 },
        },
        {
          title: "Where is the Fermi level?",
          text: "Now the Fermi level lies near the valence band. The conduction band is almost empty.",
          equation: "n_h ≫ n_e",
          set: { t: 300 },
        },
      ],
      legend: [
        [SOLID.acceptor, "Acceptor level and acceptor ions"],
        [SOLID.hole, "Holes"],
        [SOLID.electron, "Electrons"],
        ["#C0222E", "Fermi level"],
      ],
      takeaway:
        "In a p-type crystal the holes are made in the valence band. They are the majority carriers.",
    },
    {
      id: "pure",
      label: "Pure crystal",
      steps: [
        {
          title: "Absolute zero",
          text: "The valence band is full and the conduction band is empty. The Fermi level lies in the middle of the gap.",
          set: { t: 0 },
        },
        {
          title: "Room temperature",
          text: "The electrons must climb the whole gap of 1.1 eV. Only very few succeed, and each leaves a hole. So the pure crystal conducts badly.",
          equation: "n_e = n_h",
          set: { t: 300 },
        },
      ],
      legend: [
        [SOLID.valence, "Valence band"],
        [SOLID.conduction, "Conduction band"],
        ["#C0222E", "Fermi level"],
      ],
      takeaway:
        "The Fermi level is the highest occupied level at absolute zero. Doping moves it up or down.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.6, 3);
    band(kit, [0, BOTTOM - 0.5, 0], [WIDE, 1, 1], SOLID.valence);
    band(kit, [0, TOP + 0.42, 0], [WIDE, 0.84, 1], SOLID.conduction);
    kit.label("Conduction band", [-1.75, TOP + 0.42, 0.65], {
      tone: SOLID.conduction,
    });
    kit.label("Valence band", [-1.9, BOTTOM - 1.2, 0.6], {
      tone: SOLID.valence,
    });
    const level = mode === "n" ? TOP - 0.24 : mode === "p" ? BOTTOM + 0.24 : 0;
    const tone = mode === "n" ? SOLID.donor : SOLID.acceptor;
    if (level) {
      for (let i = 0; i < COUNT; i++)
        kit.box([0.46, 0.05, 0.4], kit.material(tone), [seat(i), level, 0.2]);
      kit.label(
        mode === "n"
          ? "Donor level E_D".replace("_D", "ᴅ")
          : "Acceptor level E_A".replace("_A", "ᴀ"),
        [3.45, level + (mode === "n" ? -0.25 : 0.25), 0.4],
        { tone },
      );
    }
    const width = span(kit, "#475569");
    width([-3.05, BOTTOM, 0.4], [-3.05, TOP, 0.4]);
    kit.label("1.1 eV", [-3.45, (BOTTOM + TOP) / 2, 0.4]);
    const small = span(kit, tone);
    if (level)
      small(
        [2.95, mode === "n" ? level : BOTTOM, 0.4],
        [2.95, mode === "n" ? TOP : level, 0.4],
      );
    const fermi = kit.box(
      [WIDE + 0.5, 0.035, 0.9],
      kit.material("#C0222E"),
      [0, 0, 0],
    );
    const fermiName = tag(kit, "Fermi level", "#C0222E");
    const cores = Array.from({ length: COUNT }, (_, i) => {
      const ball = core(kit, mode === "n" ? 1 : -1, 0.13);
      ball.position.set(seat(i), level, 0.48);
      return ball;
    });
    const row = kit.electrons(COUNT * 2);
    const carriers = kit.electrons(COUNT);
    const gaps = Array.from({ length: COUNT }, () => hole(kit, 0.115));
    return ({ t, v, step }) => {
      // The full valence band: two rows of electrons.
      const lifted = (i: number) =>
        clamp((v.t / 300) * (COUNT + 1.5) - ((i * 5) % COUNT));
      row.forEach((ball, i) => {
        const upper = i < COUNT;
        const rise = mode === "p" && upper ? lifted(i) : 0;
        const x = seat(i % COUNT) + 0.02 * Math.sin(t * 4 + i);
        const y = BOTTOM - (upper ? 0.22 : 0.68);
        ball.position.set(x, y + (level + 0.12 - y) * rise, 0.55);
      });
      gaps.forEach((gap, i) => {
        const pure = mode === "pure" && i === 3 && v.t > 200;
        const made = mode === "p" && lifted(i) > 0.7;
        gap.visible = made || pure;
        // Holes wander along the top of the valence band.
        gap.position.set(
          made ? seat(i) + 0.3 * Math.sin(t * 1.1 + i * 2) : seat(i),
          BOTTOM - 0.22 + (made ? 0.05 * Math.sin(t * 2 + i) : 0),
          0.6,
        );
      });
      carriers.forEach((ball, i) => {
        if (mode === "n") {
          const up = lifted(i);
          const step2 = up * up * (3 - 2 * up);
          const x = seat(i);
          const wander = 2.3 * Math.sin(t * 0.7 + i * 1.7);
          const high = TOP + 0.2 + (0.4 * ((i * 3) % 5)) / 5;
          ball.visible = true;
          ball.position.set(
            x + (wander - x) * step2,
            level + 0.13 + (high - level - 0.13) * step2,
            0.55,
          );
        } else {
          ball.visible = mode === "pure" && i === 3 && v.t > 200;
          ball.position.set(1.8 * Math.sin(t * 0.8), TOP + 0.3, 0.55);
        }
      });
      if (mode === "pure") row[3].visible = v.t <= 200;
      cores.forEach(
        (ball, i) => (ball.visible = mode !== "pure" && lifted(i) > 0.7),
      );
      // The true shift with temperature is small, so only its place is shown.
      const place =
        mode === "pure"
          ? (TOP + BOTTOM) / 2
          : mode === "n"
            ? TOP - 0.4
            : BOTTOM + 0.4;
      const shown = mode === "pure" || step === 2;
      fermi.visible = shown;
      fermi.position.y = place;
      fermiName([0.4, place + (mode === "n" ? -0.24 : 0.24), 0.6], shown);
    };
  },
};

export default function FermiLevel() {
  return <Stage lab={lab} />;
}
