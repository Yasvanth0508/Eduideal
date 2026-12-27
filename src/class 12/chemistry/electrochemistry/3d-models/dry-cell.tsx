"use client";

import React from "react";
import { ABOUT } from "./about";
import * as THREE from "three";
import { COLORS, smooth, wrap, type Kit, type V3 } from "./kit";
import { Stage, type Lab } from "./stage";

const TAU = Math.PI * 2;
const OPEN = Math.PI / 2;
const cutView = {
  position: [2.3, 3.6, 6.7] as V3,
  target: [0.45, 1.95, 0.3] as V3,
};

export const lab: Lab = {
  title: "Inside a Dry Cell",
  badge: "9.2 · LECLANCHÉ CELL",
  view: { position: [3.2, 4.6, 10.6], target: [0.55, 2.2, 0] },
  controls: [
    {
      id: "apart",
      label: "Pull the layers apart",
      unit: "%",
      min: 0,
      max: 100,
      step: 1,
      initial: 0,
    },
  ],
  readouts: () => [
    ["Voltage", "1.25 – 1.50 V"],
    ["Type", "Primary, not rechargeable"],
    ["Uses", "Clocks, transistors"],
  ],
  modes: [
    {
      id: "cell",
      label: "Cell",
      steps: [
        {
          title: "A quarter cut away",
          text: "The cell is a set of rings. From the outside in: zinc container, moist paste, black mix and a graphite rod in the centre.",
          set: { apart: 0 },
          view: cutView,
        },
        {
          title: "Layer by layer",
          text: "Zinc is both the container and the anode. The paste is NH₄Cl with ZnCl₂. The black mix is MnO₂ with carbon. Graphite is the cathode.",
          set: { apart: 100 },
          view: { position: [1.5, 4.2, 13], target: [0, 1.95, 0] },
        },
        {
          title: "Zinc dissolves at the anode",
          text: "Zinc atoms on the inner wall become Zn²⁺ and leave electrons in the can. The can thins as the cell is used.",
          equation: "Zn → Zn²⁺ + 2e⁻",
          set: { apart: 0 },
          view: cutView,
        },
        {
          title: "Electrons light the bulb",
          text: "Electrons leave from the zinc base, pass through the bulb and enter the graphite rod through the metal cap.",
          set: { apart: 0 },
        },
        {
          title: "MnO₂ takes the electrons",
          text: "Manganese goes from +4 to +3. The ammonia made here is not released. It joins Zn²⁺ as a complex ion.",
          equation: "MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃",
          set: { apart: 0 },
          view: cutView,
        },
      ],
      legend: [
        [COLORS.zinc, "Zinc can, anode"],
        ["#E9DDBB", "NH₄Cl + ZnCl₂ paste"],
        ["#26292E", "MnO₂ + carbon"],
        ["#6B7280", "Graphite rod, cathode"],
        [COLORS.electron, "Electron"],
      ],
      takeaway:
        "Once the zinc or MnO₂ is used up the cell is dead, because the reaction cannot be reversed by charging.",
    },
  ],
  build(kit) {
    /** Thick ring with the front quarter removed and the cut faces closed. */
    const shell = (
      parent: THREE.Object3D,
      inner: number,
      outer: number,
      y0: number,
      y1: number,
      material: THREE.Material,
    ) => {
      const outline = [
        [inner, y0],
        [outer, y0],
        [outer, y1],
        [inner, y1],
        [inner, y0],
      ].map(([r, y]) => new THREE.Vector2(r, y));
      // Lathe angles start at +z and turn towards +x, so the gap faces the viewer.
      kit.mesh(
        new THREE.LatheGeometry(outline, 34, OPEN, TAU - OPEN),
        material,
        [0, 0, 0],
        parent,
      );
      const width = outer - inner;
      const height = y1 - y0;
      const front = kit.mesh(
        new THREE.PlaneGeometry(width, height),
        material,
        [0, (y0 + y1) / 2, (inner + outer) / 2],
        parent,
      );
      front.rotation.y = Math.PI / 2;
      kit.mesh(
        new THREE.PlaneGeometry(width, height),
        material,
        [(inner + outer) / 2, (y0 + y1) / 2, 0],
        parent,
      );
    };
    const solid = (kitRef: Kit, color: string, options = {}) =>
      kitRef.material(color, { side: THREE.DoubleSide, ...options });

    kit.shadow(0, 0, 4, 4);
    const can = kit.group();
    shell(
      can,
      1.16,
      1.28,
      0.25,
      3.35,
      solid(kit, "#9AA7B8", { metalness: 0.75, roughness: 0.36 }),
    );
    shell(
      can,
      0,
      1.28,
      0.12,
      0.25,
      solid(kit, "#9AA7B8", { metalness: 0.75, roughness: 0.36 }),
    );
    const paste = kit.group();
    shell(
      paste,
      0.94,
      1.155,
      0.26,
      3.1,
      solid(kit, "#E9DDBB", { roughness: 0.85 }),
    );
    const mix = kit.group();
    shell(
      mix,
      0.27,
      0.935,
      0.3,
      3.0,
      solid(kit, "#26292E", { roughness: 0.95 }),
    );
    const rod = kit.group();
    kit.cylinder(
      0.26,
      3.35,
      kit.material("#6B7280", { roughness: 0.55, metalness: 0.3 }),
      [0, 2.05, 0],
      rod,
    );
    kit.cylinder(0.34, 0.2, kit.metal("#D4AF6A", 0.25), [0, 3.8, 0], rod);
    const seal = kit.group();
    shell(
      seal,
      0.27,
      1.155,
      3.12,
      3.32,
      solid(kit, "#7A4B2A", { roughness: 0.8 }),
    );

    const circuit = kit.group();
    const bulb = kit.bulb([3.3, 2.75, 0]);
    circuit.add(bulb.group);
    const before = kit.root.children.length;
    const fromCan = kit.wire([
      [0.6, 0.1, -0.3],
      [2.3, 0.1, -0.3],
      [3.9, 0.1, 0],
      [3.9, 2.78, 0],
      [3.48, 2.78, 0],
    ]);
    const toRod = kit.wire([
      [3.12, 2.78, 0],
      [2.5, 2.78, 0],
      [2.5, 4.4, 0],
      [0, 4.4, 0],
      [0, 3.88, 0],
    ]);
    kit.root.children.slice(before).forEach((wire) => circuit.add(wire));
    const flow = [kit.electrons(6, circuit), kit.electrons(6, circuit)];

    const tag = (text: string, parent: THREE.Object3D, y: number) =>
      kit.label(text, [0, y, 0], { parent, steps: [1] });
    tag("Zinc can · anode", can, 3.75);
    tag("Paste · NH₄Cl + ZnCl₂", paste, 3.75);
    tag("MnO₂ + carbon", mix, 3.75);
    tag("Graphite · cathode", rod, 4.3);
    kit.label("Zinc", [2.3, 2.9, 0.6], {
      to: [1.22, 2.6, 0],
      steps: [0, 2, 4],
    });
    kit.label("Paste", [2.3, 2.35, 0.6], {
      to: [1.05, 2.1, 0],
      steps: [0, 2, 4],
    });
    kit.label("MnO₂ + carbon", [2.35, 1.0, 0.9], {
      to: [0.6, 1.0, 0],
      steps: [0, 2, 4],
    });
    kit.label("Graphite rod", [-1.2, 3.95, 0.6], {
      to: [-0.15, 3.55, 0.2],
      steps: [0, 4],
    });

    const atom = kit.ion("Zn", "#C3CCD8", 0.13, undefined, "#1f2937");
    const ion = kit.ion("Zn²⁺", COLORS.zincIon, 0.14);
    const ammonium = kit.ion("NH₄⁺", "#7C6BD6", 0.16);
    const ammonia = kit.ion("NH₃", "#3B82F6", 0.15);
    const manganese = kit.ion("Mn⁴⁺", "#7A3E9D", 0.18);
    const reduced = kit.ion("Mn³⁺", "#C86BB0", 0.18);
    const helper = kit.electron();
    const from = new THREE.Vector3();
    const to = new THREE.Vector3();
    const slide = (object: THREE.Object3D, a: V3, b: V3, u: number) =>
      object.position.lerpVectors(from.set(...a), to.set(...b), smooth(u));

    return ({ t, v, step }) => {
      const apart = smooth(v.apart / 100);
      can.position.x = -3.6 * apart;
      paste.position.x = -1.1 * apart;
      mix.position.x = 1.3 * apart;
      rod.position.x = 3.4 * apart;
      seal.position.y = 1.4 * apart;
      seal.visible = apart < 0.3;
      circuit.visible = apart < 0.02;
      const running = apart < 0.02;
      bulb.set(running ? 0.9 : 0);
      kit.travel(flow[0], fromCan, t * 0.1, running);
      kit.travel(flow[1], toRod, t * 0.1, running);

      // Close-ups sit on the cut face that looks towards +z.
      const u = wrap(t / 4.5);
      const oxidising = running && step === 2;
      atom.visible = oxidising && u < 0.35;
      atom.position.set(1.19, 1.5, 0.08);
      ion.visible = oxidising && u >= 0.35;
      slide(ion, [1.19, 1.5, 0.08], [1.03, 1.75, 0.14], (u - 0.35) / 0.4);

      const reducing = running && step === 4;
      helper.visible = reducing && u < 0.45;
      slide(helper, [0.12, 2.95, 0.28], [0.5, 1.75, 0.16], u / 0.4);
      manganese.visible = reducing && u < 0.45;
      reduced.visible = reducing && u >= 0.45;
      manganese.position.set(0.55, 1.6, 0.1);
      reduced.position.copy(manganese.position);
      ammonium.visible = reducing && u < 0.45;
      slide(ammonium, [1.02, 1.95, 0.12], [0.83, 1.75, 0.12], u / 0.4);
      ammonia.visible = reducing && u >= 0.45;
      slide(ammonia, [0.83, 1.75, 0.12], [1.04, 1.35, 0.14], (u - 0.48) / 0.4);
    };
  },
};

export default function DryCell() {
  return <Stage lab={lab} about={ABOUT["dry-cell"]} />;
}
