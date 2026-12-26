"use client";

import React from "react";
import * as THREE from "three";
import {
  mixColor,
  noise,
  smooth,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import {
  burst,
  comet,
  NUC,
  nucleus,
  nuclide,
  photon,
  straight,
  swarm,
} from "../../shared/nuclei";

const COBALT = "#6FA8FF";
const TRACER = "#5CF2C8";

const lab: Lab = {
  title: "Neutrons at Work",
  badge: "Research and radioisotopes",
  night: "ember",
  view: { position: [0.6, 3.2, 9], target: [0, 2.05, 0] },
  controls: [
    {
      id: "h",
      label: "Time after the injection",
      unit: "h",
      min: 0,
      max: 24,
      step: 1,
      initial: 2,
      modes: ["scan"],
    },
  ],
  readouts: (v, mode) => {
    if (mode === "make")
      return [
        ["Before", "⁵⁹₂₇Co, stable"],
        ["After", "⁶⁰₂₇Co, radioactive"],
        ["Use", "treatment of cancer"],
      ];
    if (mode === "scan")
      return [
        [
          "Tracer in the thyroid",
          v.h < 2 ? "very little" : v.h < 10 ? "growing" : "collected",
        ],
        ["Radiation used", "gamma rays"],
      ];
    return [
      ["Neutrons are", "neutral, so they go deep into matter"],
      ["The spots show", "the order of the atoms"],
    ];
  },
  modes: [
    {
      id: "make",
      label: "Make a radioisotope",
      steps: [
        {
          title: "Catch a neutron",
          text: "Normal cobalt is put into a reactor. A cobalt nucleus catches one of the many neutrons and becomes the radioactive isotope cobalt-60.",
          equation: "⁵⁹₂₇Co + ¹₀n → ⁶⁰₂₇Co",
        },
        {
          title: "A useful source",
          text: "Cobalt-60 gives out strong gamma rays. Doctors use them against cancer. In agriculture and industry they help to improve seeds and to test metal parts.",
          equation: "⁶⁰Co → ⁶⁰Ni + e⁻ + antineutrino + γ",
        },
      ],
      legend: [
        [NUC.neutron, "Neutrons from the reactor"],
        [NUC.gamma, "Gamma rays"],
      ],
      takeaway:
        "Nuclear reactors produce radioisotopes for medicine, agriculture and industry.",
    },
    {
      id: "scan",
      label: "Look into the body",
      steps: [
        {
          title: "A traveller in the blood",
          text: "The patient gets a tiny amount of radioactive iodine from a reactor. It travels with the blood.",
          set: { h: 1 },
        },
        {
          title: "It collects in the thyroid",
          text: "The thyroid gland in the neck takes up iodine. After some hours the gamma camera sees it glow and shows its shape on the screen.",
          set: { h: 20 },
        },
      ],
      legend: [
        [TRACER, "Radioactive iodine"],
        [NUC.gamma, "Gamma rays"],
      ],
      takeaway: "Radioisotopes make organs visible without an operation.",
    },
    {
      id: "research",
      label: "Look into matter",
      steps: [
        {
          title: "Neutrons as a probe",
          text: "A beam of neutrons from the reactor passes through a crystal. The regular rows of atoms send the neutrons in certain directions only. From the spots scientists find the places of the atoms.",
        },
      ],
      legend: [
        [NUC.neutron, "Neutrons"],
        ["#FFC58A", "Atoms of the crystal"],
      ],
      takeaway:
        "Reactors are a source of neutrons for physics, chemistry and materials science.",
    },
  ],
  build(kit, mode) {
    if (mode === "research") {
      const tube = kit.cylinder(
        0.32,
        1.3,
        kit.metal("#7C8FB0"),
        [-3.55, 2.15, 0],
      );
      tube.rotation.z = Math.PI / 2;
      kit.label("Reactor beam", [-3.45, 2.85, 0]);
      const crystal = kit.group([-0.9, 2.15, 0]);
      const atoms = swarm(kit, 64, 0.1, crystal);
      for (let i = 0; i < 64; i++) {
        atoms.paint(
          i,
          (i + Math.floor(i / 4) + Math.floor(i / 16)) % 2
            ? "#FFC58A"
            : "#7FB2FF",
        );
        atoms.put(
          i,
          ((i % 4) - 1.5) * 0.34,
          ((Math.floor(i / 4) % 4) - 1.5) * 0.34,
          (Math.floor(i / 16) - 1.5) * 0.34,
        );
      }
      kit.label("Crystal", [-0.9, 3.35, 0], { tone: "#FFC58A" });
      const screen = kit.box(
        [0.1, 3.3, 3],
        kit.material("#1B2947"),
        [3.35, 2.15, 0],
      );
      screen.userData.lift = -1;
      kit.label("Detector", [3.35, 4.1, 0]);
      const spots: { at: V3; light: THREE.Sprite; power: number }[] = [];
      for (let y = -2; y <= 2; y++)
        for (let z = -2; z <= 2; z++) {
          if ((y + z) % 2) continue;
          const at: V3 = [3.24, 2.15 + y * 0.66, z * 0.56];
          const power = Math.exp(-(y * y + z * z) * 0.22);
          const light = kit.halo("#9FD4FF", 0.62 * (0.45 + 0.55 * power), at);
          light.userData.lift = 0.5;
          spots.push({ at, light, power });
        }
      const beam = [0, 1, 2, 3].map(() =>
        comet(kit, NUC.neutron, { ball: 0.07, tail: 5 }),
      );
      const out = Array.from({ length: 12 }, () =>
        comet(kit, NUC.neutron, { ball: 0.055, tail: 4 }),
      );
      const glow = spots.map(() => 0.2);
      return ({ t, dt }) => {
        crystal.rotation.y = 0.12 * Math.sin(t * 0.5);
        beam.forEach((fly, i) =>
          fly(
            straight(
              [-2.9, 2.15 + (i % 2 ? 0.09 : -0.09), i > 1 ? 0.12 : -0.12],
              [-1.1, 2.15, 0],
            ),
            wrap(t * 0.6 + i / 4),
          ),
        );
        out.forEach((fly, i) => {
          const run = t * 0.42 + i / 12;
          const target = Math.floor(
            noise(Math.floor(run) * 12 + i, 5) * spots.length,
          );
          const u = wrap(run);
          fly(straight([-0.7, 2.15, 0], spots[target].at), u);
          if (u > 0.95) glow[target] = 1;
        });
        spots.forEach(({ light, power }, i) => {
          glow[i] += (0.35 * power + 0.15 - glow[i]) * Math.min(1, dt * 1.2);
          light.material.opacity = Math.min(1, glow[i] + 0.2);
        });
      };
    }

    if (mode === "scan") {
      const skin = kit.material("#E9B08C", { opacity: 0.3 });
      const X = -1.3;
      const head = kit.mesh(new THREE.SphereGeometry(0.62, 28, 20), skin, [
        X,
        3.65,
        0,
      ]);
      head.scale.set(0.9, 1.08, 0.95);
      head.userData.lift = -1;
      kit.cylinder(0.27, 0.6, skin, [X, 2.88, 0]).userData.lift = -1;
      const chest = kit.mesh(
        new THREE.CapsuleGeometry(0.98, 1.1, 8, 24),
        skin,
        [X, 1.5, 0],
      );
      chest.scale.set(1.12, 1, 0.75);
      chest.userData.lift = -1.4;
      const gland = kit.group([X, 2.82, 0.26]);
      const tissue = kit.material("#B96A5B");
      for (const side of [-1, 1]) {
        const wing = kit.mesh(
          new THREE.SphereGeometry(0.14, 18, 14),
          tissue,
          [side * 0.13, 0.02, 0],
          gland,
        );
        wing.scale.set(0.75, 1.35, 0.7);
        wing.rotation.z = side * -0.28;
        wing.userData.lift = 1;
      }
      const shine = kit.halo(TRACER, 1.1, [0, 0, 0.12], gland);
      shine.userData.lift = 1.2;
      kit.label("Thyroid", [X - 1.05, 3, 0.4], { tone: TRACER });
      // Blood vessels as a closed way through the body
      const ways: V3[][] = [
        [
          [X, 1.55, 0.2],
          [X + 0.1, 2.2, 0.2],
          [X + 0.12, 2.8, 0.2],
          [X + 0.05, 3.5, 0.2],
          [X - 0.12, 3.4, 0.2],
          [X - 0.12, 2.6, 0.2],
          [X - 0.1, 1.9, 0.2],
        ],
        [
          [X, 1.55, 0.2],
          [X + 0.6, 1.9, 0.2],
          [X + 0.72, 1.1, 0.2],
          [X + 0.35, 0.7, 0.2],
          [X, 1.1, 0.2],
        ],
        [
          [X, 1.55, 0.2],
          [X - 0.6, 1.9, 0.2],
          [X - 0.72, 1.1, 0.2],
          [X - 0.35, 0.7, 0.2],
          [X, 1.1, 0.2],
        ],
      ];
      const loops = ways.map((points) => {
        const curve = new THREE.CatmullRomCurve3(
          points.map((p) => new THREE.Vector3(...p)),
          true,
        );
        const line = kit.mesh(
          new THREE.TubeGeometry(curve, 60, 0.022, 5, true),
          new THREE.MeshBasicMaterial({ color: "#E46A6A" }),
        );
        line.userData.lift = 0.4;
        return curve;
      });
      const tracers = Array.from({ length: 27 }, (_, i) => {
        const light = kit.halo(TRACER, 0.22);
        light.userData.lift = 1.1;
        return {
          light,
          curve: loops[i % 3],
          start: noise(i, 4),
          order: noise(i, 8),
          rest: [(noise(i, 1) - 0.5) * 0.42, (noise(i, 2) - 0.5) * 0.3],
        };
      });
      // Gamma camera with its screen
      const arm = kit.metal("#7C8FB0");
      const camera = kit.cylinder(
        0.5,
        0.35,
        arm,
        [0.75, 2.85, 0.4],
        undefined,
        0.42,
      );
      camera.rotation.z = Math.PI / 2;
      kit.cylinder(0.07, 1.9, arm, [1.05, 1.7, 0.3]);
      kit.label("Gamma camera", [0.95, 3.6, 0.4]);
      kit.box([2.1, 1.75, 0.1], kit.material("#0F172A"), [3, 2.4, 0]);
      kit.box([2.24, 1.9, 0.06], arm, [3, 2.4, -0.05]);
      kit.cylinder(0.07, 1.5, arm, [3, 0.75, -0.05]);
      const pixels = Array.from({ length: 13 * 11 }, (_, i) => {
        const [x, y] = [(i % 13) - 6, Math.floor(i / 13) - 5];
        const paint = new THREE.MeshBasicMaterial({ color: "#0F172A" });
        const dot = kit.box([0.14, 0.14, 0.01], paint, [
          3 + x * 0.15,
          2.4 + y * 0.15,
          0.07,
        ]);
        dot.userData.lift = 0.4;
        const wing = (side: number) =>
          Math.exp(
            -(((x - side * 2.4 + side * y * 0.22) / 1.5) ** 2) -
              ((y - 0.2) / 3) ** 2,
          );
        return {
          paint,
          power: Math.min(
            1,
            wing(-1) +
              wing(1) +
              0.5 * Math.exp(-((x / 2.4) ** 2) - ((y + 1.6) / 1) ** 2),
          ),
          i,
        };
      });
      const rays = [0, 1, 2].map(() => photon(kit, NUC.gamma, 0.6));
      const hot = new THREE.Color();
      return ({ t, v }) => {
        const taken = 1 - Math.exp(-v.h / 6);
        for (const { light, curve, start, order, rest } of tracers) {
          curve.getPointAt(wrap(start + t * 0.09), light.position);
          const caught = smooth(taken * 1.15 - order, 0, 0.12);
          light.position.lerp(
            new THREE.Vector3(X + rest[0], 2.84 + rest[1], 0.36),
            caught,
          );
        }
        shine.material.opacity = 0.9 * taken;
        shine.scale.setScalar(0.7 + 0.6 * taken + 0.05 * Math.sin(t * 5));
        tissue.color.copy(mixColor("#B96A5B", TRACER, taken * 0.7));
        rays.forEach((ray, i) => {
          const u = wrap(t * 0.5 + i / 3);
          ray(
            [X + 0.15, 2.85, 0.4],
            [0.55, 2.75 + i * 0.12, 0.4],
            u,
            taken > 0.2 + i * 0.2,
          );
        });
        for (const { paint, power, i } of pixels) {
          const level =
            power *
              taken *
              (0.86 + 0.28 * noise(i + Math.floor(t * 5) * 0.01, 3)) +
            0.05 * noise(i, 6);
          hot
            .copy(mixColor("#0F172A", "#1D6F8F", level * 2.2))
            .lerp(
              mixColor(TRACER, "#FFF7C2", level * 1.6 - 0.6),
              smooth(level, 0.35, 0.8),
            );
          paint.color.copy(hot);
        }
      };
    }

    const O: V3 = [-0.2, 2.2, 0];
    const body = nucleus(kit, 27, 32, { ball: 0.2, at: O, glow: COBALT });
    const extra = swarm(kit, 1, 0.2);
    extra.paint(0, NUC.neutron);
    const flies = Array.from({ length: 7 }, () =>
      comet(kit, NUC.neutron, { ball: 0.12, tail: 6 }),
    );
    const catcher = comet(kit, NUC.neutron, { ball: 0.2 });
    const flash = burst(kit, NUC.energy, 1.2, 12);
    const rays = [0, 1, 2, 3].map(() => photon(kit, NUC.gamma, 1.2));
    const electron = comet(kit, NUC.electron, { ball: 0.1, sign: "−" });
    const word = kit.label("", [O[0], 4.35, 0]);
    return ({ t, step }) => {
      const s = wrap(t * 0.13) * 7.7;
      const make = step === 0;
      const caught = !make || s > 2.4;
      const spot: V3 = [O[0] - body.radius + 0.12, O[1] + 0.1, 0.35];
      flies.forEach((fly, i) => {
        const y = 0.75 + i * 0.5;
        const z = i % 2 ? -1.5 : 1.3;
        fly(
          straight([-4.6, y, z], [4.6, y + 0.2, z]),
          wrap(t * 0.2 + i * 0.29),
          make && Math.abs(y - O[1]) > 0.25,
        );
      });
      catcher(
        straight([-4.4, O[1] + 0.1, 0.35], spot),
        s / 2.4,
        make && !caught,
      );
      extra.put(0, ...spot, caught ? 1 : 0);
      const wild = caught ? 0.03 : 0.01;
      body.shake(t, wild);
      flash(spot, make ? (s - 2.4) / 1.1 : 0);
      body.halo!.material.opacity = caught ? 0.8 : 0.35;
      body.halo!.scale.setScalar(
        body.radius * (caught ? 5.2 + 0.3 * Math.sin(t * 7) : 4),
      );
      rays.forEach((ray, i) => {
        const a = 0.5 + i * 1.57 + Math.floor(t * 0.5 + i / 4) * 0.8;
        ray(
          [O[0] + Math.cos(a) * 1, O[1] + Math.sin(a) * 1, 0.3],
          [O[0] + Math.cos(a) * 4.5, O[1] + Math.sin(a) * 2.6, 0.7],
          wrap(t * 0.5 + i / 4),
          !make,
        );
      });
      electron(
        straight([O[0] + 1, O[1], 0.4], [4.4, O[1] - 1.2, 0.8]),
        wrap(t * 0.28) * 1.6,
        !make,
      );
      word(
        make
          ? caught
            ? `${nuclide(27, 60)}: radioactive`
            : `${nuclide(27, 59)}: stable`
          : "Cobalt-60 sends out gamma rays",
      );
    };
  },
};

export default function NeutronFactory() {
  return <Stage lab={lab} />;
}
