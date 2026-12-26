"use client";

import React from "react";
import * as THREE from "three";
import {
  mixColor,
  num,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { NUC, swarm } from "../../shared/nuclei";

const COLD = "#3BA7F0";
const HOT = "#FF6B3D";
const STEAM = "#DCEBFA";

const lab: Lab = {
  title: "Inside a Nuclear Power Plant",
  badge: "Fission → heat → steam → electricity",
  night: "ember",
  view: { position: [0.5, 4.2, 9.6], target: [0.1, 1.85, 0] },
  controls: [
    {
      id: "r",
      label: "Control rods pushed in",
      unit: "%",
      min: 0,
      max: 100,
      step: 5,
      initial: 40,
    },
  ],
  readouts: (v) => {
    const power = 1 - v.r / 100;
    return [
      ["Heat of the reactor", `${num(power * 3000, 0)} MW`],
      ["Electric power", `${num(power * 1000, 0)} MW`],
      ["The turbine", power > 0.02 ? "turns" : "stands still"],
    ];
  },
  modes: [
    {
      id: "plant",
      label: "Power plant",
      steps: [
        {
          title: "From the core to the lamp",
          text: "Follow the heat. Fission heats water in the red pipe. This makes steam, the steam turns the turbine, and the generator lights the town.",
          set: { r: 40 },
        },
        {
          title: "The core",
          text: "Uranium in the fuel rods splits. Water flows between them. It slows down the neutrons (moderator) and carries the heat away (coolant).",
          set: { r: 30 },
          view: { position: [-2.4, 3, 4.9], target: [-2.9, 1.8, 0] },
        },
        {
          title: "Two separate circuits",
          text: "The water from the reactor never touches the turbine. In the steam generator it only gives its heat to a second circuit.",
          set: { r: 40 },
          view: { position: [-0.6, 3.1, 5.4], target: [-0.7, 1.9, 0] },
        },
        {
          title: "Turbine and generator",
          text: "Steam pushes the blades. The turbine and the generator sit on one axle. Then the steam is cooled, becomes water again and goes back.",
          equation: "Heat → motion → electrical energy",
          set: { r: 20 },
          view: { position: [2.3, 3.5, 6.1], target: [1.9, 2.05, 0] },
        },
        {
          title: "Switch it off",
          text: "Push the control rods in completely. They absorb the neutrons and the chain reaction stops.",
          set: { r: 100 },
        },
      ],
      legend: [
        [NUC.uranium, "Fuel rods"],
        ["#39465E", "Control rods"],
        [HOT, "Hot water"],
        [COLD, "Cold water"],
        [STEAM, "Steam"],
      ],
      takeaway:
        "A nuclear reactor uses a controlled chain reaction to produce heat.",
    },
  ],
  build(kit) {
    const steel = kit.metal("#8A9BB5");
    const darkSteel = kit.metal("#5B6B85");
    const concrete = kit.material("#7A879C", {
      roughness: 0.8,
      side: THREE.DoubleSide,
    });
    const X = -3;
    // Shield: a thick concrete wall behind the vessel
    const shield = kit.mesh(
      new THREE.CylinderGeometry(
        1.32,
        1.32,
        3.7,
        26,
        1,
        true,
        Math.PI / 2,
        Math.PI,
      ),
      concrete,
      [X, 1.9, 0],
    );
    shield.userData.lift = -3;
    const roof = kit.mesh(
      new THREE.SphereGeometry(1.32, 24, 8, Math.PI, Math.PI, 0, Math.PI / 2),
      concrete,
      [X, 3.75, 0],
    );
    roof.userData.lift = -3;
    kit.cylinder(1.42, 0.14, darkSteel, [X, 0.07, 0]).userData.lift = -2;
    const water = kit.material(COLD, { opacity: 0.3 });
    const tank = kit.cylinder(0.92, 2.5, water, [X, 1.5, 0]);
    tank.userData.lift = 0.6;
    tank.renderOrder = 3;
    const vessel = kit.cylinder(
      1,
      2.75,
      kit.material("#CFE4FF", { opacity: 0.13 }),
      [X, 1.6, 0],
    );
    vessel.userData.lift = 0.8;
    vessel.renderOrder = 4;
    for (const y of [0.24, 2.97]) {
      const ring = kit.mesh(new THREE.TorusGeometry(1, 0.05, 6, 44), steel, [
        X,
        y,
        0,
      ]);
      ring.rotation.x = Math.PI / 2;
    }
    const heart = kit.halo(NUC.uranium, 2.6, [X, 1.35, 0]);
    heart.userData.lift = 0.5;
    const pellets = kit.material(NUC.uranium);
    const cool = new THREE.Color("#4F7F52");
    const lit = new THREE.Color("#B9FF7A");
    const rods: THREE.Object3D[] = [];
    for (let i = 0; i < 13; i++) {
      const ring = i === 0 ? 0 : i < 5 ? 0.36 : 0.7;
      const a = i < 5 ? (i * Math.PI) / 2 + 0.4 : ((i - 5) * Math.PI) / 4;
      const [x, z] = [X + Math.cos(a) * ring, Math.sin(a) * ring];
      kit.cylinder(0.075, 1.75, pellets, [x, 1.3, z]);
      if (i === 0 || i > 4) continue;
      const b = a + Math.PI / 4;
      const bar = kit.group([X + Math.cos(b) * 0.42, 0, Math.sin(b) * 0.42]);
      kit.cylinder(0.07, 1.8, kit.material("#2B364B"), [0, 0, 0], bar);
      kit.cylinder(0.025, 1.2, steel, [0, 1.4, 0], bar);
      rods.push(bar);
    }
    const neutrons = swarm(kit, 20, 0.045);
    for (let i = 0; i < 20; i++) neutrons.paint(i, NUC.neutron);
    kit.label("Reactor", [X, 5.25, 0], { steps: [0, 4] });
    kit.label("Control rods", [X - 0.2, 3.65, 0.8], {
      steps: [1, 4],
      tone: "#7C8FB0",
    });
    kit.label("Fuel rods", [X - 0.95, 0.95, 0.9], {
      steps: [1],
      tone: NUC.uranium,
    });
    kit.label("Water", [X + 0.95, 1.9, 0.9], { steps: [1], tone: COLD });
    kit.label("Concrete shield", [X - 1, 4.3, 0], { steps: [1] });

    // Steam generator
    const S = -0.75;
    const boiler = kit.cylinder(
      0.62,
      2.5,
      kit.material("#CFE4FF", { opacity: 0.16 }),
      [S, 1.75, 0],
    );
    boiler.userData.lift = 0.8;
    boiler.renderOrder = 4;
    const bath = kit.cylinder(
      0.58,
      1.35,
      kit.material(COLD, { opacity: 0.32 }),
      [S, 1.22, 0],
    );
    bath.userData.lift = 0.5;
    bath.renderOrder = 3;
    for (const y of [0.5, 3]) {
      const ring = kit.mesh(
        new THREE.TorusGeometry(0.62, 0.045, 6, 40),
        steel,
        [S, y, 0],
      );
      ring.rotation.x = Math.PI / 2;
    }
    kit.label("Steam generator", [S, 0.18, 0.8], { steps: [0, 2] });

    const pipe = (points: V3[], color: string, radius = 0.075) => {
      const curve = kit.path(points, 0.12);
      const material = kit.material(color);
      kit.mesh(
        new THREE.TubeGeometry(curve, points.length * 9, radius, 8),
        material,
      );
      return { curve, material };
    };
    const hot = pipe(
      [
        [X + 0.95, 2.45, 0.2],
        [-1.75, 2.45, 0.2],
        [-1.45, 1.85, 0.2],
        [-1.05, 1.8, 0.2],
        [-0.45, 1.65, 0.2],
        [-1.05, 1.4, 0.2],
        [-0.45, 1.2, 0.2],
        [-0.98, 0.95, 0.2],
      ],
      HOT,
    );
    const back = pipe(
      [
        [-0.98, 0.95, 0.2],
        [-1.45, 0.72, 0.2],
        [-1.75, 0.6, 0.2],
        [X + 0.95, 0.6, 0.2],
      ],
      COLD,
    );
    const steam = pipe(
      [
        [S, 3, 0],
        [S, 3.55, 0],
        [0.1, 3.7, 0],
        [0.75, 3.6, 0],
        [1, 2.95, 0],
      ],
      STEAM,
      0.085,
    );
    const feed = pipe(
      [
        [1.65, 0.62, 0],
        [0.8, 0.62, 0],
        [0.2, 0.75, 0],
        [-0.17, 1.02, 0],
      ],
      COLD,
    );

    // Turbine: rings of blades on one axle with the generator
    const T: V3 = [1.45, 2.35, 0];
    const axle = kit.cylinder(0.06, 3, steel, [2.4, T[1], 0]);
    axle.rotation.z = Math.PI / 2;
    const rotor = kit.group(T);
    const blade = kit.metal("#D5E0F0");
    for (let ring = 0; ring < 4; ring++) {
      const reach = 0.36 + ring * 0.11;
      const hub = kit.cylinder(
        0.14,
        0.12,
        darkSteel,
        [(ring - 1.5) * 0.3, 0, 0],
        rotor,
      );
      hub.rotation.z = Math.PI / 2;
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4 + ring * 0.2;
        const fin = kit.box(
          [0.05, reach, 0.13],
          blade,
          [
            (ring - 1.5) * 0.3,
            Math.cos(a) * (0.1 + reach / 2),
            Math.sin(a) * (0.1 + reach / 2),
          ],
          rotor,
        );
        fin.rotation.x = a;
      }
    }
    const casing = kit.mesh(
      new THREE.CylinderGeometry(0.9, 0.55, 1.35, 26, 1, true),
      kit.material("#BFD4EE", { opacity: 0.15, side: THREE.DoubleSide }),
      T,
    );
    casing.rotation.z = -Math.PI / 2;
    casing.userData.lift = 1;
    kit.label("Turbine", [T[0], 3.55, 0.4], { steps: [0, 3] });
    // Condenser
    kit.box(
      [1.3, 0.8, 1],
      kit.material("#4C6FA3", { opacity: 0.55 }),
      [1.6, 0.8, 0],
    ).userData.lift = -0.4;
    for (let i = 0; i < 4; i++) {
      const tube = kit.cylinder(0.04, 1.25, kit.material(COLD), [
        1.6,
        0.6 + i * 0.15,
        0.4,
      ]);
      tube.rotation.z = Math.PI / 2;
    }
    kit.label("Condenser", [1.6, 0.18, 0.8], { steps: [0, 3], tone: COLD });
    // Generator
    const drum = kit.cylinder(0.5, 0.95, kit.material("#C0222E"), [
      3.1,
      T[1],
      0,
    ]);
    drum.rotation.z = Math.PI / 2;
    for (const x of [2.75, 3.1, 3.45]) {
      const coil = kit.mesh(
        new THREE.TorusGeometry(0.52, 0.05, 7, 36),
        kit.metal("#D98A4E"),
        [x, T[1], 0],
      );
      coil.rotation.y = Math.PI / 2;
    }
    kit.box([1.1, 1.45, 0.7], darkSteel, [3.1, 1.12, 0]).userData.lift = -0.4;
    kit.label("Generator", [3.1, 3.2, 0.4], { steps: [0, 3], tone: "#C0222E" });
    // Town
    const homes = [0, 1, 2]
      .map((i) => {
        const x = 4.05 + (i % 2) * 0.32;
        const high = 0.55 + i * 0.22;
        kit.box([0.3, high, 0.3], kit.material("#3D4F74"), [
          x,
          high / 2,
          0.75 - i * 0.55,
        ]);
        return Array.from({ length: 2 + i }, (_, k) => {
          const paint = new THREE.MeshBasicMaterial({ color: "#FFD98A" });
          kit.box([0.16, 0.08, 0.02], paint, [
            x,
            0.17 + k * 0.2,
            0.91 - i * 0.55,
          ]).userData.lift = 0.2;
          return paint;
        });
      })
      .flat();
    const shine = kit.halo("#FFD98A", 1.6, [4.15, 0.6, 0.6]);
    kit.wire(
      [
        [3.6, T[1], 0],
        [4.2, T[1], 0],
        [4.2, 0.8, 0.2],
      ],
      "#D98A4E",
      0.025,
    );

    const drops = (
      curve: THREE.Curve<THREE.Vector3>,
      count: number,
      color: string,
      size: number,
    ) => {
      const items = Array.from({ length: count }, () => {
        const item = kit.halo(color, size);
        item.userData.lift = 0.4;
        return item;
      });
      let phase = 0;
      return (dt: number, speed: number) => {
        phase += dt * speed;
        items.forEach((item, i) =>
          curve.getPointAt(wrap(phase + i / count), item.position),
        );
      };
    };
    const flows = [
      drops(hot.curve, 9, "#FFD0A8", 0.26),
      drops(back.curve, 5, "#BFE6FF", 0.24),
      drops(steam.curve, 8, "#FFFFFF", 0.34),
      drops(feed.curve, 5, "#BFE6FF", 0.24),
    ];
    const bubbles = kit.bubbles(12, "#FFFFFF", 0.06);
    const off = new THREE.Color("#2A3650");
    const on = new THREE.Color("#FFD98A");
    let power = 0.6;
    let spin = 0;
    return ({ t, dt, v }) => {
      const goal = 1 - v.r / 100;
      power += (goal - power) * Math.min(1, (dt || 0.016) * 1.6);
      rods.forEach((rod) => rod.position.setY(3.05 - (v.r / 100) * 1.75));
      pellets.color.copy(cool).lerp(lit, power);
      heart.material.opacity = 0.1 + 0.75 * power;
      heart.scale.setScalar(2.3 + power * 0.8 + 0.1 * Math.sin(t * 7));
      hot.material.color.copy(mixColor(COLD, HOT, 0.12 + power));
      for (let i = 0; i < 20; i++) {
        const u = wrap(t * 0.55 + i * 0.317);
        const a = i * 2.4 + Math.floor(t * 0.55 + i * 0.317) * 1.7;
        const live = i / 20 < power;
        neutrons.put(
          i,
          X + Math.cos(a) * u * 0.85,
          0.65 + ((i * 0.37) % 1) * 1.35 + Math.sin(a * 2) * u * 0.25,
          Math.sin(a) * u * 0.85,
          live ? 1 : 0,
        );
      }
      const speed = 0.02 + power * 0.22;
      flows.forEach((flow, i) =>
        flow(dt, power < 0.03 ? 0 : speed * [1, 1.7, 1.5, 1.6][i]),
      );
      bubbles(t, [S, 1.75, 0], 1, [0.7, 0.2, 0.5], power > 0.04, 0.3 + power);
      spin += dt * power * 13;
      rotor.rotation.x = spin;
      for (const home of homes)
        home.color.copy(off).lerp(on, Math.min(1, power * 1.6));
      shine.material.opacity = 0.75 * Math.min(1, power * 1.4);
    };
  },
};

export default function NuclearReactor() {
  return <Stage lab={lab} />;
}
