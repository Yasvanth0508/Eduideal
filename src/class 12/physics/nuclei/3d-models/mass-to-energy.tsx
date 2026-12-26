"use client";

import React from "react";
import * as THREE from "three";
import {
  num,
  scientific,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { NUC } from "../../shared/nuclei";

const COAL = 1e7;
const FISSION = 8.2e13;
const FUSION = 3.4e14;
const LIGHT2 = 9e16;
/** Freight wagon with 100 tonnes of coal. */
const wagons = (grams: number) => (grams * 1e-3 * LIGHT2) / COAL / 1e5;

const lab: Lab = {
  title: "One Gram and a Train of Coal",
  badge: "E = mc²",
  night: "ember",
  view: { position: [0.8, 4.6, 8.8], target: [0.2, 1.75, 0] },
  controls: [
    {
      id: "g",
      label: "Mass changed into energy",
      unit: "g",
      min: 0.1,
      max: 1,
      step: 0.05,
      initial: 1,
      modes: ["gram"],
    },
    {
      id: "k",
      label: "Compare",
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      modes: ["fuel"],
      display: (value) => (value < 0.5 ? "one reaction" : "1 kg of fuel"),
    },
  ],
  readouts: (v, mode) =>
    mode === "gram"
      ? [
          ["Energy E = mc²", `${scientific(v.g * 1e-3 * LIGHT2)} J`],
          [
            "Coal with the same energy",
            `${Math.round((v.g * 1e-3 * LIGHT2) / COAL / 1e3).toLocaleString("en")} tonnes`,
          ],
          ["Wagons of 100 tonnes", num(wagons(v.g), 0)],
        ]
      : v.k < 0.5
        ? [
            ["Burning one carbon atom", "4 eV"],
            ["One fission", "about 200 MeV"],
            ["One fusion (D + T)", "17.6 MeV"],
          ]
        : [
            ["1 kg of coal", "10⁷ J"],
            ["1 kg of uranium-235", "8 × 10¹³ J"],
            ["1 kg of deuterium and tritium", "3.4 × 10¹⁴ J"],
          ],
  modes: [
    {
      id: "gram",
      label: "One gram",
      steps: [
        {
          title: "A tiny piece of mass",
          text: "Suppose one gram of matter changed completely into energy. To get the same energy you would have to burn 90 wagons full of coal!",
          equation: "E = 10⁻³ × (3 × 10⁸)² = 9 × 10¹³ J",
          set: { g: 1 },
        },
        {
          title: "One tenth of a gram",
          text: "Even 0.1 g is equal to 9 wagons. The factor c² is an enormous number, so a small loss of mass gives very much energy.",
          equation: "c² = 9 × 10¹⁶ m²/s²",
          set: { g: 0.1 },
        },
      ],
      legend: [
        [NUC.energy, "Mass that becomes energy"],
        ["#3D4A61", "Coal wagons"],
      ],
      takeaway: "Mass is a form of energy. 1 u = 931.5 MeV/c².",
    },
    {
      id: "fuel",
      label: "Coal, fission, fusion",
      view: { position: [0.6, 3.3, 9], target: [0, 2.1, 0] },
      steps: [
        {
          title: "One reaction",
          text: "One fission of uranium gives about 200 MeV. One fusion of deuterium and tritium gives 17.6 MeV. Burning one carbon atom gives only 4 eV: its column cannot even be seen.",
          set: { k: 0 },
        },
        {
          title: "One kilogram",
          text: "Now take the same mass of fuel. Hydrogen nuclei are very light, so one kilogram holds many more of them. Fusion wins with about 4 times more energy.",
          equation: "3.4 × 10¹⁴ J > 8 × 10¹³ J",
          set: { k: 1 },
        },
      ],
      legend: [
        ["#8391AB", "Coal"],
        [NUC.uranium, "Fission of uranium"],
        [NUC.energy, "Fusion of hydrogen"],
      ],
      takeaway:
        "For the same mass of fuel, fusion releases more energy than fission.",
    },
  ],
  build(kit, mode) {
    if (mode === "fuel") {
      const kinds = [
        {
          x: -2.7,
          color: "#8391AB",
          name: "Coal",
          one: 2e-8,
          kilo: COAL / FUSION,
        },
        {
          x: 0,
          color: NUC.uranium,
          name: "Fission",
          one: 1,
          kilo: FISSION / FUSION,
        },
        { x: 2.7, color: NUC.energy, name: "Fusion", one: 0.088, kilo: 1 },
      ];
      const columns = kinds.map(({ x, color, name }, i) => {
        kit.cylinder(
          0.95,
          0.2,
          kit.metal("#566787"),
          [x, 0.35, 0],
          undefined,
          0.88,
        );
        const fill = kit.cylinder(
          0.52,
          1,
          kit.material(color, { roughness: 0.3, clearcoat: 1 }),
          [x, 1, 0],
        );
        const glass = kit.cylinder(
          0.6,
          3.1,
          kit.material("#BFD8F5", { opacity: 0.14 }),
          [x, 2, 0],
        );
        glass.userData.lift = 1;
        glass.renderOrder = 4;
        const top = kit.halo(color, 1.8);
        top.userData.lift = 0.4;
        kit.label(name, [x, 0.05, 1], { tone: color });
        const tag = kit.group([x, 1, 0]);
        const sparks = Array.from({ length: 6 }, () => kit.halo(color, 0.22));
        return {
          fill,
          top,
          tag,
          sparks,
          text: kit.label("", [0, 0.42, 0], { parent: tag }),
          high: 0.01,
          i,
        };
      });
      const values = [
        ["4 eV", "10⁷ J"],
        ["200 MeV", "8 × 10¹³ J"],
        ["17.6 MeV", "3.4 × 10¹⁴ J"],
      ];
      return ({ t, dt, v }) => {
        const kilo = v.k > 0.5;
        columns.forEach((column, i) => {
          const { x, one, kilo: big } = kinds[i];
          const goal = Math.max(0.012, (kilo ? big : one) * 2.95);
          column.high +=
            (goal - column.high) * Math.min(1, (dt || 0.016) * 3.5);
          column.fill.scale.y = column.high;
          column.fill.position.y = 0.45 + column.high / 2;
          const y = 0.45 + column.high;
          column.top.position.set(x, y, 0);
          column.top.scale.setScalar(
            0.5 + column.high * 0.55 + 0.08 * Math.sin(t * 5 + i),
          );
          column.tag.position.y = y;
          column.text(values[i][kilo ? 1 : 0]);
          column.sparks.forEach((spark, k) => {
            const u = wrap(t * 0.45 + k / 6);
            spark.visible = column.high > 0.1;
            spark.position.set(
              x + Math.sin(k * 2.4 + t) * 0.32,
              y + u * 0.9,
              Math.cos(k * 2.4) * 0.3,
            );
            spark.material.opacity = 1 - u;
          });
        });
      };
    }

    const O: V3 = [0.2, 2.95, 0];
    const stand = kit.metal("#6F82A3");
    kit.cylinder(0.42, 1.1, stand, [O[0], 1.65, 0], undefined, 0.3);
    kit.cylinder(0.62, 0.1, stand, [O[0], 2.24, 0]);
    const nugget = kit.group([O[0], 2.6, 0]);
    const gold = kit.metal(NUC.energy);
    kit.cylinder(0.22, 0.3, gold, [0, 0, 0], nugget, 0.18);
    kit.cylinder(0.07, 0.14, gold, [0, 0.2, 0], nugget, 0.11);
    kit.text("g", 0.3, "#5B3A00", [0, 0, 0.24], nugget);
    const heart = kit.halo(NUC.energy, 2.6, [O[0], 2.65, 0]);
    heart.userData.lift = -0.8;
    const rays = Array.from({ length: 22 }, (_, i) => ({
      light: kit.halo(NUC.energy, 0.24),
      a: i * 2.4,
      y: 1 - (2 * (i + 0.5)) / 22,
    }));
    const weight = kit.label("", [O[0], 3.5, 0], { tone: NUC.energy });

    // Rails wind round the stand; 90 wagons fit on them.
    const track = kit.path(
      Array.from({ length: 90 }, (_, i): V3 => {
        const u = i / 89;
        const a = u * Math.PI * 2 * 2.6 + 0.5;
        const r = 3.75 - u * 2.25;
        return [O[0] + Math.cos(a) * r, 0.2, Math.sin(a) * r * 0.74];
      }),
    );
    for (const [shift, color] of [
      [0.1, "#94A3B8"],
      [-0.1, "#94A3B8"],
    ] as const) {
      const rail = track.getSpacedPoints(150).map((p, i, all) => {
        const q = all[Math.min(150, i + 1)];
        const o = all[Math.max(0, i - 1)];
        const size = Math.hypot(q.x - o.x, q.z - o.z) || 1;
        return new THREE.Vector3(
          p.x - ((q.z - o.z) / size) * shift,
          0.1,
          p.z + ((q.x - o.x) / size) * shift,
        );
      });
      const line = kit.mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail), 200, 0.012, 4),
        new THREE.MeshBasicMaterial({ color }),
      );
      line.userData.lift = -0.5;
    }
    const body = kit.material("#55647F");
    const load = kit.material("#1B2333", { roughness: 0.9 });
    const trainShape = new THREE.BoxGeometry(0.29, 0.15, 0.2);
    const coalShape = new THREE.BoxGeometry(0.23, 0.07, 0.14);
    const cars = new THREE.InstancedMesh(trainShape, body, 90);
    const coal = new THREE.InstancedMesh(coalShape, load, 90);
    for (const mesh of [cars, coal]) {
      mesh.frustumCulled = false;
      kit.root.add(mesh);
    }
    const engine = kit.group([0, 0, 0]);
    kit.box([0.36, 0.2, 0.22], kit.material("#D9363E"), [0, 0.02, 0], engine);
    kit.box(
      [0.14, 0.16, 0.2],
      kit.material("#F4C04E"),
      [-0.09, 0.18, 0],
      engine,
    );
    kit.cylinder(0.035, 0.14, load, [0.1, 0.17, 0], engine);
    const count = kit.label("", [3.1, 1.1, 1.6]);
    const place = new THREE.Object3D();
    const p = new THREE.Vector3();
    const q = new THREE.Vector3();
    let shown = 0;
    return ({ t, dt, v }) => {
      const goal = wagons(v.g);
      shown += (goal - shown) * Math.min(1, (dt || 0.016) * 2.5);
      const total = Math.round(shown);
      const length = track.getLength();
      const head = Math.min(
        0.985,
        0.03 + (total * 0.335) / length + 0.012 * Math.sin(t * 0.5),
      );
      const put = (u: number, y: number) => {
        track.getPointAt(Math.max(0.0005, Math.min(0.995, u)), p);
        track.getPointAt(Math.max(0.001, Math.min(1, u + 0.004)), q);
        place.position.set(p.x, y, p.z);
        place.rotation.set(0, -Math.atan2(q.z - p.z, q.x - p.x), 0);
        place.updateMatrix();
      };
      for (let i = 0; i < 90; i++) {
        const u = head - ((i + 1.15) * 0.335) / length;
        const visible = i < total && u > 0;
        place.scale.setScalar(visible ? 1 : 0.0001);
        put(u, 0.22);
        cars.setMatrixAt(i, place.matrix);
        put(u, 0.32);
        coal.setMatrixAt(i, place.matrix);
      }
      cars.count = coal.count = Math.max(1, total);
      cars.instanceMatrix.needsUpdate = coal.instanceMatrix.needsUpdate = true;
      place.scale.setScalar(1);
      put(head, 0.25);
      engine.position.copy(place.position);
      engine.rotation.copy(place.rotation);
      nugget.scale.setScalar(0.55 + 0.75 * Math.cbrt(v.g));
      heart.scale.setScalar((1.8 + 1.4 * v.g) * (1 + 0.05 * Math.sin(t * 5)));
      rays.forEach(({ light, a, y }, i) => {
        const u = wrap(t * 0.35 + i * 0.137);
        const flat = Math.sqrt(1 - y * y);
        const r = 0.35 + u * (0.9 + 0.9 * v.g);
        light.position.set(
          O[0] + Math.cos(a) * flat * r,
          2.65 + Math.abs(y) * r,
          Math.sin(a) * flat * r,
        );
        light.material.opacity = 1 - u;
      });
      weight(`${num(v.g, 2)} g → ${scientific(v.g * 1e-3 * LIGHT2)} J`);
      count(`= ${total} wagons of coal`);
    };
  },
};

export default function MassToEnergy() {
  return <Stage lab={lab} />;
}
