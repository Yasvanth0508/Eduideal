"use client";

import React from "react";
import * as THREE from "three";
import { smooth, Stage, vector, type Lab } from "../../shared/lab";
import { tag } from "../../shared/optics";
import { hole, roam, sheet, SOLID } from "../../shared/solid";

const lab: Lab = {
  title: "Doping Lab",
  badge: "One foreign atom in a million",
  view: { position: [0.2, 2.9, 8.8], target: [0, 2.05, 0] },
  readouts: (_, mode) =>
    mode === "donor"
      ? [
          ["Foreign atom", "arsenic, 5 valence electrons"],
          ["It gives", "1 free electron"],
          ["Energy needed in silicon", "about 0.045 eV"],
          ["Net charge of the crystal", "zero"],
        ]
      : [
          ["Foreign atom", "boron, 3 valence electrons"],
          ["It gives", "1 hole"],
          ["Energy needed in silicon", "about 0.045 eV"],
          ["Net charge of the crystal", "zero"],
        ],
  modes: [
    {
      id: "donor",
      label: "Add arsenic: n-type",
      steps: [
        {
          title: "Pure silicon",
          text: "All atoms share their four valence electrons. At low temperature nothing is free to carry a current.",
        },
        {
          title: "An arsenic atom moves in",
          text: "One silicon atom is replaced by arsenic. It has nearly the same size, so it fits into the crystal. But it brings five valence electrons.",
          equation: "As: valency 5, pentavalent",
        },
        {
          title: "Four bonds, one electron too many",
          text: "Four electrons make the four bonds. The fifth has no partner. It is held only weakly and circles far away from its atom.",
        },
        {
          title: "The fifth electron is free",
          text: "A very small energy is enough to set it free. The arsenic atom is a donor: it gives an electron and stays behind as a fixed positive ion. No hole is made.",
          equation: "Donor → free electron + fixed positive ion",
        },
      ],
      legend: [
        [SOLID.donor, "Arsenic atom (donor)"],
        [SOLID.electron, "Electrons"],
        [SOLID.silicon, "Silicon atoms"],
      ],
      takeaway:
        "Pentavalent atoms (P, As, Sb) make an n-type semiconductor. n stands for negative carriers, not for a negative crystal.",
    },
    {
      id: "acceptor",
      label: "Add boron: p-type",
      steps: [
        {
          title: "Pure silicon",
          text: "We start again with the pure crystal. Each atom has four complete bonds.",
        },
        {
          title: "A boron atom moves in",
          text: "Boron replaces one silicon atom. It has only three valence electrons.",
          equation: "B: valency 3, trivalent",
        },
        {
          title: "One electron is missing",
          text: "Three bonds are complete. In the fourth bond there is only one electron. The empty place is a hole.",
          equation: "Acceptor → hole",
        },
        {
          title: "The hole starts to move",
          text: "An electron of a neighbouring bond jumps into the empty place. The boron atom now has one electron too many and becomes a fixed negative ion. The hole wanders through the crystal.",
          equation: "Acceptor → free hole + fixed negative ion",
        },
      ],
      legend: [
        [SOLID.acceptor, "Boron atom (acceptor)"],
        [SOLID.hole, "Hole"],
        [SOLID.electron, "Electrons"],
        [SOLID.silicon, "Silicon atoms"],
      ],
      takeaway:
        "Trivalent atoms (B, Al, In) make a p-type semiconductor. p stands for positive carriers, the holes.",
    },
  ],
  build(kit, mode) {
    const donor = mode === "donor";
    const tone = donor ? SOLID.donor : SOLID.acceptor;
    const crystal = sheet(kit, 5, 3, 1.25, [0, 2.2]);
    kit.box(
      [6.4, 3.7, 0.06],
      kit.material("#EEF3FA"),
      [0, 2.2, -0.42],
    ).userData.lift = -6;
    const { bonds, atoms, shake } = crystal;
    const home = atoms[2][1];
    const centre = home.position.clone();
    const guest = kit.group();
    const plain = kit.ion(donor ? "As" : "B", tone, 0.29, guest);
    const charged = kit.ion(donor ? "As⁺" : "B⁻", tone, 0.29, guest);
    const ring = kit.mesh(
      new THREE.TorusGeometry(0.42, 0.028, 8, 44),
      kit.material(tone),
      [0, 0, 0],
      guest,
    );
    kit.halo(
      donor ? "#A78BFA" : "#5EEAD4",
      1.5,
      [0, 0, -0.2],
      guest,
    ).userData.lift = -0.5;
    const guestName = tag(kit, donor ? "Arsenic, +5" : "Boron, +3", tone);
    const siteName = tag(
      kit,
      donor ? "Fixed positive ion" : "Fixed negative ion",
      tone,
    );
    const extra = kit.electron();
    extra.scale.setScalar(1.3);
    kit.halo("#FBBF24", 0.55, [0, 0, -0.05], extra);
    const extraName = tag(kit, "Fifth electron", "#CA8A04");
    const gap = hole(kit, 0.145);
    const glow = kit.halo("#F87171", 0.75);
    glow.userData.lift = -0.1;
    const gapName = tag(kit, "Hole", SOLID.hole);
    const jump = vector(kit, "#CA8A04", 0.035);
    const orbit = kit.mesh(
      new THREE.TorusGeometry(0.88, 0.012, 6, 60),
      kit.material("#CA8A04", { opacity: 0.55 }),
      [centre.x, centre.y, 0.3],
    );
    orbit.scale.y = 0.8;
    const find = (c: number, r: number, upright: boolean) =>
      bonds.findIndex(
        (bond) =>
          bond.from[0] === c && bond.from[1] === r && bond.upright === upright,
      );
    // The hole starts beside boron and then travels from bond to bond.
    const route = [
      find(2, 1, false),
      find(3, 1, true),
      find(3, 2, false),
      find(2, 2, false),
      find(1, 2, false),
      find(1, 1, true),
      find(0, 1, false),
      find(0, 0, true),
      find(0, 0, false),
      find(1, 0, false),
    ];
    let clock = 0;
    let before = -1;
    return ({ t, dt, step }) => {
      clock = step === before ? clock + dt : 0;
      before = step;
      shake(t);
      const inside = step === 0 ? 0 : step === 1 ? smooth(clock, 0.3, 2) : 1;
      home.visible = inside < 0.75;
      home.position.set(
        centre.x,
        centre.y - 0.9 * smooth(inside, 0.2, 0.75),
        centre.z - 1.2 * smooth(inside, 0.2, 0.75),
      );
      home.scale.setScalar(1 - 0.7 * smooth(inside, 0.2, 0.75));
      guest.visible = step > 0;
      guest.position.set(
        centre.x + 0.6 * (1 - inside),
        centre.y + 1.95 * (1 - inside),
        1.5 * (1 - inside) + 0.02,
      );
      const ionised = step === 3 && clock > 1;
      plain.visible = !ionised;
      charged.visible = ionised;
      ring.scale.setScalar(1 + 0.06 * Math.sin(t * 3));
      guestName(
        [
          guest.position.x + (step > 1 ? -0.75 : 0.95),
          guest.position.y + (step > 1 ? -0.38 : 0.3),
          guest.position.z + 0.4,
        ],
        step > 0 && !ionised,
      );
      siteName([centre.x - 0.95, centre.y - 0.38, 0.5], ionised);

      extra.visible = donor && step > 0;
      const turn = t * 1.5;
      const near = new THREE.Vector3(
        guest.position.x + 0.88 * Math.cos(turn),
        guest.position.y + 0.7 * Math.sin(turn),
        guest.position.z + 0.32,
      );
      const [x, y] = roam(9, t, [0, 2.2, 0], [5.6, 3.1, 0], 2);
      const away = step === 3 ? smooth(clock, 0.5, 2.2) : 0;
      extra.position.copy(near).lerp(new THREE.Vector3(x, y, 0.42), away);
      extraName(
        [extra.position.x, extra.position.y + 0.32, extra.position.z],
        donor && step > 1,
        away > 0.5 ? "Free electron" : "Fifth electron",
      );
      orbit.visible = donor && step === 2;

      for (const id of route) bonds[id].pair[1].visible = true;
      const missing = !donor && step > 0 && inside > 0.6;
      gap.visible = glow.visible = missing;
      jump([0, 0, 0], [0, 0, 0], false);
      gapName([0, 0], false);
      if (!missing) return;
      let index = 0;
      let part = 0;
      if (step === 3) {
        const beat = (clock * 0.75) % (route.length - 1 + 0.8);
        index = Math.min(route.length - 1, Math.floor(beat));
        part = index < route.length - 1 ? smooth(beat - index, 0.35, 0.95) : 0;
      }
      const here = bonds[route[index]];
      const next = bonds[route[Math.min(route.length - 1, index + 1)]];
      here.pair[1].visible = false;
      const from = next.pair[1].position.clone();
      const to = here.pair[1].position.clone();
      let place = to;
      if (part > 0) {
        next.pair[1].position.lerpVectors(from, to, part);
        next.pair[1].position.z += 0.3 * Math.sin(Math.PI * part);
        place = part > 0.5 ? from : to;
        jump(
          [from.x, from.y + 0.28, 0.35],
          [to.x, to.y + 0.28, 0.35],
          part < 0.97,
        );
      }
      gap.position.set(place.x, place.y, 0.14);
      glow.position.set(place.x, place.y, 0.1);
      gapName([place.x + 0.1, place.y - 0.34, 0.3], true);
    };
  },
};

export default function DopingLab() {
  return <Stage lab={lab} />;
}
