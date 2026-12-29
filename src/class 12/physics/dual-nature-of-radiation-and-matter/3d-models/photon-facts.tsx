"use client";

import React from "react";
import * as THREE from "three";
import {
  clamp,
  INK,
  num,
  plot,
  Stage,
  wrap,
  type Lab,
  type V3,
} from "../../shared/lab";
import { photons } from "../../shared/photons";
import { string } from "../../shared/waves";

const lab: Lab = {
  title: "What Kind of Particle Is a Photon?",
  badge: "p = h/λ, m₀ = 0, no charge",
  night: "neon",
  view: { position: [0.9, 3.3, 9.4], target: [0, 2, 0] },
  controls: [
    {
      id: "V",
      label: "Voltage between the plates",
      unit: "V",
      min: -200,
      max: 200,
      step: 10,
      initial: 0,
      modes: ["field"],
    },
    {
      id: "m",
      label: "Refractive index of the block",
      min: 1,
      max: 2.4,
      step: 0.05,
      initial: 1.5,
      modes: ["speed"],
      display: (value) =>
        value < 1.02
          ? "1, no block"
          : value < 1.4
            ? `${num(value)}, like water`
            : value < 1.9
              ? `${num(value)}, like glass`
              : `${num(value)}, like diamond`,
    },
    {
      id: "b",
      label: "Speed of the electron",
      min: 0,
      max: 0.98,
      step: 0.01,
      initial: 0.3,
      modes: ["mass"],
      display: (value) => `${num(value, 2)} c`,
    },
  ],
  readouts: (v, mode) =>
    mode === "field"
      ? [
          [
            "Electron beam",
            Math.abs(v.V) < 5 ? "straight" : "bent towards plus",
          ],
          ["Light beam", "straight"],
          ["Charge of a photon", "zero"],
        ]
      : mode === "speed"
        ? [
            ["Speed in vacuum", "3.00 × 10⁸ m/s"],
            ["Speed in the block c/μ", `${num(3 / v.m, 2)} × 10⁸ m/s`],
            ["Frequency and energy", "unchanged"],
          ]
        : [
            [
              "Moving mass of the electron",
              `${num(1 / Math.sqrt(1 - v.b ** 2), 2)} m₀`,
            ],
            ["Rest mass of a photon", "0"],
            ["Moving mass of a photon", "hν/c²"],
          ],
  modes: [
    {
      id: "field",
      label: "No charge",
      steps: [
        {
          title: "Two beams",
          text: "A beam of electrons and a beam of light pass between two metal plates. Without voltage both go straight on.",
          set: { V: 0 },
        },
        {
          title: "Switch on the voltage",
          text: "The electrons are negative and bend towards the positive plate. The photons do not care. They have no charge.",
          equation: "photon: q = 0",
          set: { V: 180 },
        },
        {
          title: "Reverse the plates",
          text: "The electrons bend to the other side. The light still goes straight. A magnetic field cannot bend it either.",
          set: { V: -180 },
        },
      ],
      legend: [
        [INK.electron, "Electron"],
        ["#3EE787", "Photon"],
      ],
      takeaway:
        "Electric and magnetic fields do not deflect photons, so photons are electrically neutral.",
    },
    {
      id: "speed",
      label: "Speed",
      steps: [
        {
          title: "Two photons start together",
          text: "The upper photon stays in vacuum. The lower one enters a block of glass and falls behind.",
          equation: "v = c/μ",
          set: { m: 1.5 },
        },
        {
          title: "Without the block",
          text: "Now a green photon and a violet photon race in vacuum. The violet one has more energy, but both arrive together. In vacuum all photons have the same speed.",
          equation: "c = 3 × 10⁸ m/s",
          set: { m: 1 },
        },
        {
          title: "Diamond",
          text: "In diamond the light is even slower. After the block it is as fast as before.",
          set: { m: 2.4 },
        },
      ],
      legend: [
        ["#3EE787", "Green photon"],
        ["#C79BFF", "Violet photon"],
      ],
      takeaway:
        "In vacuum all photons travel with the speed c. In a medium they are slower.",
    },
    {
      id: "mass",
      label: "Mass",
      steps: [
        {
          title: "A slow electron",
          text: "The graph shows the moving mass of an electron. For small speeds it is nearly equal to the rest mass m₀.",
          equation: "m = m₀/√(1 − v²/c²)",
          set: { b: 0.3 },
        },
        {
          title: "Almost as fast as light",
          text: "Close to the speed of light the mass grows without limit. So a body with a rest mass can never reach c.",
          set: { b: 0.96 },
        },
        {
          title: "And the photon?",
          text: "A photon always moves with c in vacuum. This is only possible because its rest mass is zero. Its moving mass comes from its energy.",
          equation: "m = hν/c²",
          set: { b: 0.96 },
        },
      ],
      legend: [
        [INK.current, "Moving mass of a body"],
        [INK.electron, "Electron"],
        ["#3EE787", "Photon"],
      ],
      takeaway: "The rest mass of a photon is zero.",
    },
  ],
  build(kit, mode) {
    kit.shadow(0, 0, 8.4, 3);
    if (mode === "field") {
      const TOP = 3.55;
      const LOW = 0.65;
      const plates = [TOP, LOW].map((y) => {
        const skin = kit.material("#94A3B8");
        kit.box([3.4, 0.12, 1.5], skin, [0.1, y, 0]);
        const marks = [-1.1, 0.1, 1.3].map((x) => ({
          plus: kit.text("+", 0.7, "#FFFFFF", [
            x,
            y + (y > 2 ? 0.26 : -0.26),
            0.6,
          ]).holder,
          minus: kit.text("−", 0.7, "#FFFFFF", [
            x,
            y + (y > 2 ? 0.26 : -0.26),
            0.6,
          ]).holder,
        }));
        return { skin, marks };
      });
      const Y = 2.1;
      const gun = (z: number, tone: string) => {
        const body = kit.cylinder(0.2, 0.8, kit.metal("#7A6BB0"), [
          -3.35,
          Y,
          z,
        ]);
        body.rotation.z = Math.PI / 2;
        const tip = kit.cylinder(0.14, 0.12, kit.material(tone), [-2.9, Y, z]);
        tip.rotation.z = Math.PI / 2;
      };
      gun(0.42, INK.electron);
      gun(-0.42, "#3EE787");
      kit.box(
        [0.1, 3.3, 1.8],
        kit.material("#43356E", { opacity: 0.7 }),
        [3.4, 2.1, 0],
      );
      const spots = [
        kit.halo(INK.electron, 0.5, [3.32, Y, 0.42]),
        kit.halo("#3EE787", 0.5, [3.32, Y, -0.42]),
      ];
      kit.label("Electrons", [-3.3, 1.5, 0.42], { tone: INK.electron });
      kit.label("Light", [-3.3, 2.75, -0.42], { tone: "#3EE787" });
      const balls = kit.electrons(16);
      const rays = photons(kit, 8, { size: 0.5 });
      const bent = (x: number, pull: number) => {
        const inside = clamp(x + 1.6, 0, 3.4);
        const after = Math.max(0, x - 1.8);
        return (pull * inside * inside) / 2 + pull * 3.4 * after;
      };
      return ({ t, v }) => {
        const pull = (v.V / 200) * 0.125;
        plates.forEach(({ skin, marks }, k) => {
          const sign = k ? -v.V : v.V;
          skin.color.set(
            sign > 5 ? "#D9363E" : sign < -5 ? "#2F6FE0" : "#94A3B8",
          );
          marks.forEach(({ plus, minus }) => {
            plus.visible = sign > 5;
            minus.visible = sign < -5;
          });
        });
        balls.forEach((ball, i) => {
          const x = -2.85 + wrap(t * 0.3 + i / 16) * 6.15;
          ball.position.set(x, Y + bent(x, pull), 0.42);
        });
        spots[0].position.y = Y + bent(3.3, pull);
        rays.look(5.7);
        for (let i = 0; i < 8; i++)
          rays.fly(
            i,
            [-2.85, Y, -0.42],
            [3.35, Y, -0.42],
            wrap(t * 0.42 + i / 8),
          );
      };
    }

    if (mode === "speed") {
      const LONG = 3;
      const block = kit.box(
        [LONG, 1.15, 1.2],
        kit.material("#8CC8F8", { opacity: 0.3 }),
        [0, 1.35, 0],
      );
      block.userData.silhouette = true;
      block.userData.lift = 0.8;
      kit.label("Vacuum", [0, 3.65, 0]);
      const word = kit.group([0, 0.52, 0.6]);
      const name = kit.label("", [0, 0, 0], { parent: word });
      const waves = [
        string(kit, "#3EE787", 0.045),
        string(kit, "#3EE787", 0.045),
      ];
      const [green, violet] = ["#3EE787", "#C79BFF"].map(
        (color) => new THREE.MeshBasicMaterial({ color }),
      );
      for (const wave of waves) wave.mesh.material = green;
      const track = (x: number, m: number) =>
        // Travel time from the start to the place x.
        x < -LONG / 2
          ? x + 3.6
          : x < LONG / 2
            ? 3.6 - LONG / 2 + (x + LONG / 2) * m
            : 3.6 - LONG / 2 + LONG * m + x - LONG / 2;
      const flag = kit.label("", [2.7, 2.2, 0], { tone: "#3EE787" });
      // Two tracks between a start and a finish line.
      const rail = new THREE.MeshBasicMaterial({
        color: "#C9A6FF",
        transparent: true,
        opacity: 0.55,
      });
      for (const y of [1.35, 3.05])
        kit.box([7.2, 0.02, 0.02], rail, [0, y, 0]).userData.lift = -0.8;
      const gate = new THREE.MeshBasicMaterial({ color: "#FFB3E6" });
      for (const x of [-3.6, 3.6])
        kit.box([0.04, 2.7, 0.04], gate, [x, 2.2, 0]).userData.lift = -0.7;
      const arrived = [3.05, 1.35].map((y) =>
        kit.halo("#FFFFFF", 1, [3.6, y, 0.05]),
      );
      let clock = 0;
      let shown = -1;
      kit.label("Start", [-3.6, 0.55, 0]);
      kit.label("Finish", [3.6, 0.55, 0]);
      return ({ dt, v, step }) => {
        block.visible = v.m > 1.02;
        name(v.m > 1.02 ? `Block, μ = ${num(v.m, 2)}` : "");
        const free = v.m < 1.02;
        waves[1].mesh.material = free ? violet : green;
        const [first, last] = [track(3.6, 1), track(3.6, v.m)];
        // Every step starts a new race.
        if (step !== shown || clock > last + 3.4) {
          shown = step;
          clock = 0;
        }
        clock += dt * 1.5;
        const now = clock;
        arrived.forEach((light, k) => {
          const since = now - (k ? last : first);
          light.visible = since > 0;
          light.scale.setScalar(0.7 + 0.8 * Math.max(0, 1 - since));
        });
        waves.forEach((wave, k) => {
          const m = k ? v.m : 1;
          const y = k ? 1.35 : 3.05;
          // One packet of light: its waves crowd together in the block.
          const points: V3[] = [];
          for (let i = 0; i <= 240; i++) {
            const x = -3.6 + (i / 240) * 7.2;
            const late = now - track(x, m);
            if (late < 0 || late > 1.3) continue;
            const size = Math.sin((late / 1.3) * Math.PI) * 0.3;
            points.push([
              x,
              y +
                Math.sin((late / 1.3) * Math.PI * (k && free ? 18 : 10)) * size,
              0,
            ]);
          }
          wave.draw(points);
        });
        flag(
          now < first
            ? ""
            : free
              ? "Both arrive together"
              : now < last + 1.3
                ? "The lower one is late"
                : "",
        );
      };
    }

    const chart = plot(
      kit,
      [-3.1, 1.75, -0.2],
      5.6,
      2.15,
      ["Speed v/c", "Moving mass"],
      [0, 1.08],
      [0, 5.4],
    );
    chart.curve(INK.current, 0.045)(
      (x) => 1 / Math.sqrt(1 - x * x),
      "m",
      0.982,
    );
    const [lx] = chart.place(1, 0);
    const wall = kit.box(
      [0.03, 2.15, 0.05],
      kit.material("#3CDDF2"),
      [lx, 1.075, 0],
      chart.group,
    );
    wall.userData.lift = 0.1;
    kit.label("c", [lx, 2.42, 0.1], { parent: chart.group, tone: "#3CDDF2" });
    const dot = chart.dot(INK.electron, 0.13);
    const LANE = 0.7;
    kit.box([7.2, 0.05, 1.3], kit.material("#43356E"), [0, 0.12, 0.4]);
    const ball = kit.ion("−", INK.electron, 0.16, undefined, "#713f12");
    const ray = photons(kit, 1, { size: 0.8 });
    const word = kit.group();
    kit.label("Photon: always c", [0, 0.42, 0], {
      tone: "#3EE787",
      parent: word,
      steps: [2],
    });
    let place = 0;
    return ({ dt, t, v, step }) => {
      place += dt * v.b * 0.42;
      const mass = 1 / Math.sqrt(1 - v.b ** 2);
      ball.position.set(-3.3 + wrap(place) * 6.6, LANE - 0.15, 0.75);
      ball.scale.setScalar(Math.min(2.1, Math.cbrt(mass) ** 1.6));
      dot(v.b, mass);
      ray.look(5.7);
      word.position.set(-3.5 + wrap(t * 0.42) * 7, LANE + 0.1, 0);
      ray.fly(
        0,
        [-3.5, LANE + 0.1, 0],
        [3.5, LANE + 0.1, 0],
        wrap(t * 0.42),
        step === 2,
      );
    };
  },
};

export default function PhotonFacts() {
  return <Stage lab={lab} />;
}
