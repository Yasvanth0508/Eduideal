"use client";

import React from "react";
import * as THREE from "three";
import {
  ATOM,
  nucleus,
  onRing,
  ring,
  shine,
  spark,
  swarm,
} from "../../shared/atom";
import {
  clamp,
  noise,
  num,
  smooth,
  Stage,
  type Lab,
  type V3,
} from "../../shared/lab";

const raised = (value: number | string) =>
  String(value).replace(
    /[-.\d]/g,
    (c) => "⁻·⁰¹²³⁴⁵⁶⁷⁸⁹"["-.0123456789".indexOf(c)],
  );
const scene = (z: number) =>
  z > -3
    ? "a gold coin"
    : z > -5.5
      ? "a hair"
      : z > -8
        ? "the gold foil"
        : z > -9.6
          ? "a crystal of gold atoms"
          : z > -11
            ? "one gold atom"
            : z > -13.2
              ? "nothing at all"
              : "the nucleus";

const lab: Lab = {
  title: "Zoom into a Gold Atom",
  badge: "10⁻² m → 10⁻¹⁴ m",
  night: "space",
  view: { position: [0.4, 2.7, 9.4], target: [0.3, 2, 0] },
  controls: [
    {
      id: "z",
      label: "Width of the picture",
      min: -14,
      max: -2,
      step: 0.1,
      initial: -2,
      display: (value) => `10${raised(num(value, 1))} m`,
    },
  ],
  readouts: (v) => [
    ["You see", scene(v.z)],
    ["Zoomed in", `10^(${num(-2 - v.z, 1)}) times`],
    ["Atom ÷ nucleus", "about 10 000"],
  ],
  modes: [
    {
      id: "zoom",
      label: "Zoom",
      steps: [
        {
          title: "A gold coin",
          text: "The coin is about 1 cm wide. That is 10^(−2) m. Now we go closer and closer.",
          set: { z: -2 },
        },
        {
          title: "As thin as a hair",
          text: "One hundred times closer. A human hair is about 10^(−4) m thick.",
          set: { z: -4 },
        },
        {
          title: "The foil of the experiment",
          text: "Rutherford's gold foil was only 2 × 10^(−7) m thick. It would take 500 foils to make one hair.",
          set: { z: -6.8 },
        },
        {
          title: "Atoms in rows",
          text: "At 10^(−9) m we see single gold atoms, packed like oranges in a box.",
          set: { z: -9 },
        },
        {
          title: "One atom",
          text: "An atom is about 10^(−10) m wide. The electrons are somewhere in this cloud. The nucleus is only a tiny point.",
          set: { z: -10 },
        },
        {
          title: "Empty space",
          text: "One hundred times closer, and still nothing to see. Most of the atom is empty.",
          set: { z: -12.2 },
        },
        {
          title: "The nucleus",
          text: "Only at 10^(−14) m does the nucleus fill the picture. It holds 79 protons and 118 neutrons and almost the entire mass.",
          set: { z: -14 },
        },
      ],
      legend: [
        [ATOM.gold, "Gold"],
        [ATOM.electron, "Electrons"],
        [ATOM.proton, "Protons"],
        [ATOM.neutron, "Neutrons"],
      ],
      takeaway:
        "Atom: 10^(−10) m. Nucleus: about 10^(−14) m. In between there is only empty space.",
    },
  ],
  build(kit) {
    const middle: V3 = [0, 2.05, 0];
    /** One thing with its true width as a power of ten. */
    const things: {
      group: THREE.Group;
      power: number;
      paints: THREE.Material[];
      strong: number[];
      from: number;
      to: number;
    }[] = [];
    const thing = (power: number, from = 0.06, to = 5.5) => {
      const group = kit.group(middle);
      const entry = {
        group,
        power,
        paints: [] as THREE.Material[],
        strong: [] as number[],
        from,
        to,
      };
      things.push(entry);
      const paint = <T extends THREE.Material>(material: T) => {
        entry.paints.push(material);
        entry.strong.push(material.opacity);
        material.transparent = true;
        return material;
      };
      return { group, paint };
    };

    const coin = thing(-2);
    coin.group.rotation.set(0.25, -0.35, 0);
    const gold = coin.paint(kit.metal(ATOM.gold));
    const disc = kit.mesh(
      new THREE.CylinderGeometry(1.5, 1.5, 0.22, 64),
      gold,
      [0, 0, 0],
      coin.group,
    );
    disc.rotation.x = Math.PI / 2;
    const rim = kit.mesh(
      new THREE.TorusGeometry(1.42, 0.07, 10, 60),
      gold,
      [0, 0, 0.12],
      coin.group,
    );
    rim.userData.lift = 1;
    const face = kit.mesh(
      new THREE.CircleGeometry(1.4, 48),
      coin.paint(shine("#F6C445")),
      [0, 0, 0.115],
      coin.group,
    );
    face.userData.lift = 0.9;
    const { plane } = kit.text("Au", 2.1, "#8A5A00", [0, 0, 0.14], coin.group);
    plane.userData.lift = 1.3;
    // The letters face the camera, so the coin must not cut them.
    plane.material.depthTest = false;
    coin.paint(plane.material);

    const hair = thing(-4);
    hair.group.rotation.z = 0.5;
    const strand = hair.paint(kit.material("#8B5E3C", { roughness: 0.4 }));
    kit.cylinder(0.75, 7, strand, [0, 0, 0], hair.group);
    const scale = hair.paint(kit.material("#6B4226", { roughness: 0.5 }));
    for (let i = 0; i < 9; i++) {
      const cuff = kit.mesh(
        new THREE.TorusGeometry(0.755, 0.025, 6, 30),
        scale,
        [0, -3 + i * 0.75, 0],
        hair.group,
      );
      cuff.rotation.set(Math.PI / 2 + 0.16 * Math.sin(i * 2), 0.1, 0);
      cuff.userData.lift = 0.1;
    }

    const foil = thing(-6.8);
    foil.group.rotation.set(0.1, 0.75, 0);
    const leaf = foil.paint(kit.metal("#FFCB4D"));
    for (let i = 0; i < 9; i++)
      kit.box(
        [0.105, 3.1 + 0.14 * noise(i), 3.1 + 0.14 * noise(i, 2)],
        leaf,
        [(i - 4) * 0.118, 0, 0],
        foil.group,
      );

    const crystal = thing(-9);
    crystal.group.rotation.set(0.35, 0.55, 0);
    const places: V3[] = [];
    for (let x = -2; x <= 2; x++)
      for (let y = -2; y <= 2; y++)
        for (let z = -1; z <= 1; z++)
          places.push([
            (x + 0.5 * Math.abs(y % 2) - 0.2) * 0.62,
            y * 0.54,
            (z + 0.33 * Math.abs(y % 2)) * 0.62,
          ]);
    swarm(
      kit,
      places,
      0.31,
      (i) => (i % 7 === 3 ? "#FFD35E" : ATOM.gold),
      crystal.group,
      crystal.paint(kit.material("#ffffff", { clearcoat: 1 })),
    );

    const atom = thing(-10, 0.03, 60);
    atom.group.rotation.x = 0.3;
    const cloud = kit.material("#6AA8FF", { opacity: 0.17 });
    const fog = kit.mesh(
      new THREE.SphereGeometry(1.5, 30, 20),
      atom.paint(cloud),
      [0, 0, 0],
      atom.group,
    );
    fog.renderOrder = 4;
    const orbits = [0.62, 1, 1.38].map((radius, k) => {
      const holder = kit.group([0, 0, 0], atom.group);
      holder.rotation.set(0.5 * k - 0.4, 0, 0.7 * k - 0.6);
      const line = ring(kit, radius, ATOM.orbit, {
        parent: holder,
        opacity: 0.55,
      });
      atom.paint(line.material);
      const items = Array.from({ length: 2 + k }, () =>
        spark(kit, 0.06, holder),
      );
      return { radius, items };
    });

    const core = thing(-14, 0.01, 60);
    nucleus(kit, 79, 118, 1.4, core.group, 2.8);
    // The nucleus shines through the whole atom, so its place is never lost.
    const beacon = kit.halo("#FF5C50", 0.3, middle);
    beacon.userData.lift = 1;

    // Ladder of powers of ten with a marker.
    const top = 3.75;
    const height = (z: number) => 0.45 + ((z + 14) / 12) * (top - 0.45);
    kit.cylinder(0.025, top - 0.35, shine("#5B7199"), [-3.6, top / 2 + 0.2, 0]);
    const marks: [number, string][] = [
      [-2, "coin 10⁻² m"],
      [-4, "hair 10⁻⁴ m"],
      [-7, "foil 10⁻⁷ m"],
      [-10, "atom 10⁻¹⁰ m"],
      [-14, "nucleus 10⁻¹⁴ m"],
    ];
    for (const [z, name] of marks) {
      kit.box([0.22, 0.03, 0.03], shine("#A8C5F5"), [-3.6, height(z), 0]);
      kit.label(name, [-2.75, height(z), 0]);
    }
    const marker = kit.halo("#FFD75E", 0.5, [-3.6, top, 0.05]);
    const word = kit.label("", [0.6, 4.35, 0], { tone: ATOM.gold });
    return ({ t, v }) => {
      const z = v.z;
      for (const { group, power, paints, strong, from, to } of things) {
        const size = 10 ** clamp(power - z, -6, 6);
        const seen =
          smooth(size, from * 0.6, from * 1.6) *
          (1 - smooth(size, to * 0.4, to));
        group.visible = seen > 0.01;
        group.scale.setScalar(clamp(size, 0.001, 60));
        paints.forEach((paint, i) => (paint.opacity = strong[i] * seen));
      }
      // Inside the atom its cloud is all around us, so it fades to nothing.
      const inside = 10 ** (-10 - z);
      cloud.opacity =
        0.17 * smooth(inside, 0.05, 0.4) * (1 - smooth(inside, 1.4, 4));
      atom.group.visible = inside > 0.05 && inside < 9;
      orbits.forEach(({ radius, items }, k) =>
        items.forEach((item, i) => {
          item.visible = inside < 3;
          item.position.set(
            ...onRing(
              radius,
              t * (2.2 - k * 0.5) + (i * Math.PI * 2) / items.length,
            ),
          );
        }),
      );
      coin.group.rotation.y = -0.35 + 0.25 * Math.sin(t * 0.7);
      foil.group.rotation.y = 0.75 + 0.15 * Math.sin(t * 0.5);
      crystal.group.rotation.y = 0.55 + 0.2 * Math.sin(t * 0.5);
      core.group.rotation.y = t * 0.3;
      const bright = smooth(-z, 9.6, 10) * (1 - smooth(-z, 13.2, 13.8));
      beacon.visible = bright > 0.02;
      beacon.material.opacity = bright;
      beacon.scale.setScalar(0.24 + 0.05 * Math.sin(t * 4));
      marker.position.y = height(z);
      word(
        Math.abs(z - Math.round(z)) < 0.05
          ? `Width of the picture: 10${raised(Math.round(z))} m`
          : z < -11 && z > -13.2
            ? "Empty space. The red point is the nucleus."
            : "",
      );
    };
  },
};

export default function PowersOfTen() {
  return <Stage lab={lab} />;
}
