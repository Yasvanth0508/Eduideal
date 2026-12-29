"use client";

import React from "react";
import { ABOUT } from "./about";
import { Stage } from "../../electrochemistry/3d-models/stage";
import * as THREE from "three";
import { noise, smooth, wrap } from "../../electrochemistry/3d-models/kit";
import { grow } from "../../biomolecules/3d-models/mol";
import { shade } from "../../inorganic/3d-models/orbitals";
import {
  a,
  at,
  ATOM,
  NEW,
  processLab,
  reaction,
} from "../../organic/3d-models/shapes";

const YELLOW = "#E8B90C";
const ORANGE = "#E8641B";
const GREEN = "#3B8F63";

export const lab = processLab({
  title: "Potassium Dichromate",
  badge: "9.2 · ORE, pH AND OXIDATION",
  view: { position: [0.1, 3.3, 9], target: [0, 2.05, 0] },
  modes: [
    reaction({
      id: "making",
      label: "From ore to crystals",
      final: 3,
      atoms: {},
      links: [],
      view: { position: [0.1, 3.9, 9.8], target: [0, 1.85, 0] },
      steps: [
        {
          f: 0,
          title: "Chromite ore",
          text: "FeCr₂O₄ is a black-brown ore. Chromium is in the +3 state.",
        },
        {
          f: 1,
          title: "Roast with alkali in air",
          text: "Oxygen oxidises chromium to +6. Water dissolves the yellow sodium chromate, and solid Fe₂O₃ is filtered off.",
          equation: "4FeCr₂O₄ + 16NaOH + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8H₂O",
        },
        {
          f: 2,
          title: "Add sulphuric acid",
          text: "The yellow solution turns orange as chromate changes to dichromate.",
          equation: "2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O",
        },
        {
          f: 3,
          title: "Add KCl and cool",
          text: "Potassium dichromate is less soluble than the sodium salt, so orange crystals separate.",
          equation: "Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl",
        },
      ],
      legend: [
        ["#3A2E2A", "Chromite ore"],
        [YELLOW, "Sodium chromate"],
        [ORANGE, "Dichromate"],
      ],
      takeaway: "Ore, yellow chromate, orange dichromate, orange crystals.",
      extra(kit) {
        const places = [-3.05, -1.02, 1.02, 3.05];
        const dish = kit.material("#CBD5E1");
        for (const x of [places[0], places[3]])
          kit.cylinder(0.8, 0.12, dish, [x, 0.08, 0], undefined, 0.9);
        for (let i = 0; i < 11; i++) {
          const angle = i * 2.1;
          const far = i ? 0.42 : 0;
          const rock = kit.mesh(
            new THREE.DodecahedronGeometry(0.27),
            kit.material(i % 3 ? "#3A2E2A" : "#55433A", { roughness: 0.8 }),
            [
              places[0] + Math.cos(angle) * far,
              0.34 + (i > 7 ? 0.36 : 0),
              Math.sin(angle) * far,
            ],
          );
          rock.rotation.set(i, i * 2, 0);
        }
        const yellow = kit.beaker(
          [places[1], 0, 0],
          0.8,
          1.85,
          YELLOW,
          1.25,
        ).liquid;
        const orange = kit.beaker(
          [places[2], 0, 0],
          0.8,
          1.85,
          YELLOW,
          1.25,
        ).liquid;
        const crystals = Array.from({ length: 13 }, (_, i) => {
          const angle = i * 2.4;
          const far = i < 1 ? 0 : i < 9 ? 0.45 : 0.2;
          const holder = kit.group([
            places[3] + Math.cos(angle) * far,
            0.26 + (i > 8 ? 0.3 : 0),
            Math.sin(angle) * far,
          ]);
          const gem = kit.box(
            [0.24, 0.4, 0.2],
            kit.material(ORANGE, { roughness: 0.2 }),
            [0, 0, 0],
            holder,
          );
          gem.rotation.set(noise(i) * 1.4, i, noise(i, 3) * 1.4);
          return holder;
        });
        const acid = Array.from({ length: 4 }, () =>
          kit.ion("", "#E2557A", 0.09),
        );
        ["Ore", "Na₂CrO₄", "Na₂Cr₂O₇", "K₂Cr₂O₇"].forEach((name, i) =>
          kit.label(name, [places[i], 0.05, 1.15], {
            tone: ["#3A2E2A", YELLOW, ORANGE, ORANGE][i],
            steps: [0, 1, 2, 3].slice(i),
          }),
        );
        kit.label("H₂SO₄", [places[2] + 0.75, 3.1, 0.2], {
          steps: [2],
          tone: "#E2557A",
        });
        [0, 1, 2].forEach((i) => {
          const from = places[i] + 0.9;
          kit.arrow(
            [from - 0.02, 2.25, 0],
            [from + 0.42, 2.25, 0],
            "#94A3B8",
            0.05,
          );
        });
        return ({ t }, u) => {
          const first = smooth(u, 0.3, 1);
          const second = smooth(u, 1.05, 1.4);
          yellow.setLevel(Math.max(0.02, 1.25 * first));
          yellow.setColor(new THREE.Color(YELLOW), first > 0.02 ? 0.62 : 0.01);
          orange.setLevel(Math.max(0.02, 1.25 * second));
          orange.setColor(
            shade([YELLOW, ORANGE], smooth(u, 1.5, 2)),
            second > 0.02 ? 0.66 : 0.01,
          );
          acid.forEach((drop, i) => {
            const s = wrap(t * 0.7 + i / 4);
            drop.position.set(places[2], 3.2 - s * 1.9, 0);
            grow(drop, u > 1.45 && u < 2.4 ? 1 : 0);
          });
          crystals.forEach((gem, i) =>
            grow(gem, smooth(u, 2.2 + i * 0.03, 2.6 + i * 0.03)),
          );
        };
      },
    }),
    reaction({
      id: "acid",
      label: "Chromate ⇌ dichromate",
      final: 3,
      atoms: {
        C1: a(
          "Cr",
          [at(-1.75, 0), at(-1.55, 0), at(-1.15, 0), at(-1.15, -0.15)],
          { color: YELLOW, r: 0.44 },
        ),
        C2: a("Cr", [at(1.75, 0), at(1.55, 0), at(1.15, 0), at(1.15, -0.15)], {
          color: YELLOW,
          r: 0.44,
        }),
        A: a(
          "O",
          [at(-1.75, 1.2), at(-1.6, 1.2), at(-1.45, 1.15), at(-1.45, 1.02)],
          { r: 0.34 },
        ),
        B: a(
          "O",
          [
            at(-2.95, -0.35),
            at(-2.75, -0.35),
            at(-2.35, -0.3),
            at(-2.35, -0.4),
          ],
          { r: 0.34, charge: "----" },
        ),
        C: a(
          "O",
          [at(-1.75, -1.15), at(-1.6, -1.2), at(-1.3, -1.2), at(-1.3, -1.35)],
          { r: 0.34 },
        ),
        X: a("O", [at(-0.62, 0.3), at(-0.42, 0.35), at(0, 0.45), at(0, 0.35)], {
          r: 0.36,
          color: "#F0762B",
          charge: "-   ",
        }),
        D: a(
          "O",
          [at(1.75, 1.2), at(1.6, 1.2), at(1.45, 1.15), at(1.45, 1.02)],
          { r: 0.34 },
        ),
        E: a(
          "O",
          [at(2.95, -0.35), at(2.75, -0.35), at(2.35, -0.3), at(2.35, -0.4)],
          { r: 0.34, charge: "----" },
        ),
        F: a(
          "O",
          [at(1.75, -1.15), at(1.6, -1.2), at(1.3, -1.2), at(1.3, -1.35)],
          { r: 0.34 },
        ),
        W: a("O", [at(0.62, 0.3), at(0.45, 0.2), at(0.35, 1.35), at(0, 1.68)], {
          r: 0.34,
          color: "#1D9BD1",
          charge: "-   ",
        }),
        Ha: a(
          "H",
          [at(-0.35, 1.75), at(-0.12, 0.98), at(-0.15, 1.6), at(-0.45, 1.4)],
          { r: 0.2, charge: "+   " },
        ),
        Hb: a(
          "H",
          [at(0.35, 1.75), at(0.75, -0.45), at(0.8, 1.6), at(0.45, 1.4)],
          { r: 0.2, charge: "+   " },
        ),
      },
      links: [
        ["C1", "A", "2"],
        ["C1", "B", "1"],
        ["C1", "C", "2"],
        ["C1", "X", "1"],
        ["C2", "D", "2"],
        ["C2", "E", "1"],
        ["C2", "F", "2"],
        ["C2", "W", "11.0"],
        ["X", "Ha", "01.0", NEW],
        ["W", "Hb", "0111", NEW],
        ["W", "Ha", "00.1", NEW],
        ["X", "C2", "00.1", NEW],
      ],
      steps: [
        {
          f: 0,
          title: "Two chromate ions in acid",
          text: "Each yellow chromate ion has one Cr with four O atoms around it. Two H⁺ ions arrive.",
          equation: "2CrO₄²⁻ + 2H⁺",
        },
        {
          f: 1,
          title: "H⁺ joins an oxygen of each ion",
          text: "Each ion now carries an O–H group.",
          equation: "2HCrO₄⁻",
        },
        {
          f: 2,
          title: "A water molecule is squeezed out",
          text: "The orange oxygen of one ion reaches for the chromium of the other. The blue oxygen leaves with both H atoms.",
        },
        {
          f: 3,
          title: "Dichromate ion",
          text: "Two tetrahedra share one corner oxygen. The Cr–O–Cr angle is 126°. The colour has changed to orange.",
          equation: "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O",
        },
      ],
      legend: [
        [YELLOW, "Chromium in chromate"],
        [ORANGE, "Chromium in dichromate"],
        [ATOM.O, "Oxygen"],
        ["#1D9BD1", "Oxygen that leaves"],
        [NEW, "New bond"],
      ],
      takeaway:
        "Acid makes orange dichromate. Alkali turns it back to yellow chromate. Cr stays +6 throughout.",
      labels: [
        ["H₂O", at(0.95, 1.7), [3], "#1D9BD1"],
        ["Shared oxygen", at(0, -0.4), [3], "#F0762B"],
      ],
      extra(_, __, balls) {
        const paints = [balls.C1, balls.C2].map(
          (ball) =>
            (ball.children[0] as THREE.Mesh)
              .material as THREE.MeshMatcapMaterial,
        );
        return (_frame, u) => {
          const now = shade([YELLOW, YELLOW, "#E89314", ORANGE], u);
          paints.forEach((paint) => paint.color.copy(now));
        };
      },
    }),
    reaction({
      id: "oxidises",
      label: "Oxidising iron(II)",
      view: { position: [0.1, 3.5, 10.2], target: [0, 1.85, 0] },
      final: 2,
      atoms: {},
      links: [],
      steps: [
        {
          f: 0,
          title: "Dichromate meets iron(II) in acid",
          text: "Two orange Cr atoms are in the +6 state. Six Fe²⁺ ions stand around them.",
          equation: "Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺",
        },
        {
          f: 1,
          title: "Six electrons move",
          text: "Each Fe²⁺ gives one electron. Each chromium takes three.",
          equation: "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O",
        },
        {
          f: 2,
          title: "Orange turns green",
          text: "Chromium is now +3 and iron is +3. The solution becomes green.",
          equation: "2Cr³⁺ + 6Fe³⁺ + 7H₂O",
        },
      ],
      legend: [
        [ORANGE, "Chromium, +6"],
        [GREEN, "Chromium, +3"],
        ["#7FB69A", "Fe²⁺"],
        ["#C98A2B", "Fe³⁺"],
        ["#FACC15", "Electron"],
      ],
      takeaway:
        "Dichromate also oxidises I⁻ to I₂, H₂S to S and Sn²⁺ to Sn⁴⁺, always gaining six electrons.",
      extra(kit) {
        const { liquid } = kit.beaker([0, 0.05, -0.2], 3, 3.3, ORANGE, 2.9);
        const paint = (color: string) =>
          kit.material(color, { roughness: 0.3 });
        const make = (
          text: string,
          color: string,
          size: number,
          x: number,
          y: number,
        ) => {
          const group = kit.group([x, y, 0.9]);
          const material = paint(color);
          kit.mesh(
            new THREE.SphereGeometry(size, 22, 16),
            material,
            [0, 0, 0],
            group,
          );
          kit.text(
            text,
            size * 1.7,
            "#ffffff",
            [0, 0, 0],
            group,
          ).plane.position.z = size * 1.04;
          return { group, material };
        };
        const chrome = [-0.62, 0.62].map((x) =>
          make("Cr", ORANGE, 0.5, x, 1.85),
        );
        const iron = Array.from({ length: 6 }, (_, i) => {
          const side = i < 3 ? -1 : 1;
          return make(
            "Fe",
            "#7FB69A",
            0.34,
            side * (i % 3 === 1 ? 2.35 : 1.85),
            0.85 + (i % 3) * 1,
          );
        });
        const electrons = iron.map(() =>
          kit.ion("−", "#FACC15", 0.14, undefined, "#713f12"),
        );
        kit.label("Cr +6", [0, 2.75, 1], { steps: [0], tone: ORANGE });
        kit.label("Cr +3", [0, 2.75, 1], { steps: [2], tone: GREEN });
        kit.label("Fe²⁺", [-2.35, 1.3, 1.1], { steps: [0], tone: "#7FB69A" });
        kit.label("Fe³⁺", [-2.35, 1.3, 1.1], { steps: [2], tone: "#C98A2B" });
        return ({ t }, u) => {
          const done = smooth(u, 0.9, 1.8);
          liquid.setColor(shade([ORANGE, GREEN], done), 0.17);
          chrome.forEach(({ group, material }, i) => {
            material.color.copy(shade([ORANGE, GREEN], done));
            group.position.y = 1.85 + 0.04 * Math.sin(t * 1.6 + i * 2);
          });
          iron.forEach(({ group, material }, i) => {
            material.color.copy(
              shade(["#7FB69A", "#C98A2B"], smooth(u, 0.4, 1)),
            );
            const from = group.position;
            const to = chrome[i < 3 ? 0 : 1].group.position;
            const go = smooth(u, 0.15 + (i % 3) * 0.1, 1.15 + (i % 3) * 0.1);
            electrons[i].position.lerpVectors(from, to, 0.22 + go * 0.6);
            electrons[i].position.z += 0.45;
            grow(electrons[i], 1 - smooth(u, 1.3, 1.6));
          });
        };
      },
    }),
  ],
});

export default function Dichromate() {
  return <Stage lab={lab} about={ABOUT["dichromate"]} />;
}
